import { DatabaseSync } from 'node:sqlite';
import { randomUUID } from 'node:crypto';
import { mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { names, seedQuestions } from './seed.js';
import { buildQuestion, chooseWithGain, clues, codes, getPriorWeightsForProvince, LIKELIHOOD_TEMP, normalize, rank, sum, withNoneOption } from './model.js';

export function check(condition, status, message) {
  if (!condition) throw Object.assign(new Error(message), { status });
}
const categories = { food:'饮食', dialect:'方言', climate:'气候', habit:'习惯', festival:'节庆', memory:'日常' };
const maxQuestions = 14;

export function openGame(path) {
  mkdirSync(dirname(path), { recursive:true });
  const db = new DatabaseSync(path);
  db.exec(`
    PRAGMA journal_mode=WAL;
    CREATE TABLE IF NOT EXISTS sessions(id TEXT PRIMARY KEY, state TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS feedback(sessionId TEXT PRIMARY KEY, actual TEXT NOT NULL, correct INTEGER NOT NULL, receipt TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS option_province_counts(questionId TEXT, optionId TEXT, province TEXT, count INTEGER NOT NULL, PRIMARY KEY(questionId,optionId,province));
    CREATE TABLE IF NOT EXISTS province_priors(province TEXT PRIMARY KEY, count INTEGER NOT NULL);
    CREATE TABLE IF NOT EXISTS contributions(id TEXT PRIMARY KEY, definition TEXT NOT NULL);
  `);
  let cache;
  function bank() {
    if (cache) return cache;
    const learned = new Map(db.prepare('SELECT * FROM option_province_counts').all()
      .map(r => [[r.questionId,r.optionId,r.province].join(':'), r.count]));
    const defs = [...seedQuestions, ...db.prepare('SELECT definition FROM contributions').all().map(r => JSON.parse(r.definition))];
    return cache = new Map(defs.map(d => [d.id, buildQuestion(d, learned)]));
  }
  function load(id) {
    const row = db.prepare('SELECT state FROM sessions WHERE id=?').get(id);
    check(row,404,'会话不存在');
    return JSON.parse(row.state);
  }
  function report(s, ranking) {
    return { sessionId:s.id, maxQuestions, confidence:ranking[0].probability, topCandidates:ranking.slice(0,6) };
  }
  return {
    close: () => db.close(),
    stats() {
      return db.prepare(`SELECT (SELECT COUNT(*) FROM sessions) AS totalSessions,
        COUNT(*) AS completedSessions, COALESCE(AVG(correct),0) AS hitRate,
        ? + (SELECT COUNT(*) FROM contributions) AS questionCount, COUNT(*) AS totalDataUpdates FROM feedback`).get(seedQuestions.length);
    },
    create() {
      // Gentle fourth-root damped prior (1 + count)^0.25:
      // compresses 30:1 traffic skew down to ~2.3:1 so small provinces stay accurate
      // while high-population provinces keep a mild natural prior edge.
      const counts = new Map(db.prepare('SELECT * FROM province_priors').all().map(r => [r.province, r.count]));
      const p = normalize(codes.map(c => Math.pow(1 + (counts.get(c) ?? 0), 0.25)));
      const questions = bank();
      // Occasionally pilot an untrained contribution; identical rows otherwise give it zero gain.
      const cold = [...questions.values()].filter(q => q.dto.id.startsWith('q_user_') &&
        q.rows.every(row => row.every((x,i) => x === q.rows[0][i])));
      const q = cold.length && Math.random() < 0.08
        ? cold[Math.floor(Math.random()*cold.length)]
        : chooseWithGain(questions,p,[])?.question;
      const s = { id:'sess_'+randomUUID(), p, answers:[], current:q.dto.id };
      db.prepare('INSERT INTO sessions VALUES(?,?)').run(s.id,JSON.stringify(s));
      return { ...report(s,rank(s)), questionIndex:1, question:q.dto };
    },
    answer(id,{ questionId, optionId }) {
      const s = load(id);
      check(typeof questionId === 'string' && typeof optionId === 'string',400,'需要题目和选项编号');
      check(s.current === questionId,409,'不是当前待答题目');
      const q = bank().get(questionId);
      const o = q.options.findIndex(x => x.id === optionId);
      check(o >= 0,400,'无效选项');
      // Temperature-calibrated Bayesian update (likelihood ** LIKELIHOOD_TEMP)
      // prevents overconfident early guesses from correlated questions.
      const damped = q.rows.map(r => Math.pow(r[o], LIKELIHOOD_TEMP));
      const joint = s.p.map((p,i) => p * damped[i]);
      const marginal = sum(joint);
      const opt = q.options[o];
      s.answers.push({
        questionId, optionId, category:q.dto.category, text:q.dto.text, label:opt.label,
        badge:opt.shortTag ?? opt.label, lift:damped.map(d => d / marginal)
      });
      s.p = normalize(joint);
      const r = rank(s), n = s.answers.length, confidence = r[0].probability;
      const margin = confidence - (r[1]?.probability ?? 0);
      const uniqueCategories = new Set(s.answers.map(a => a.category)).size;
      const candidate = chooseWithGain(bank(), s.p, s.answers);
      // Precision-controlled stopping: require multi-category evidence (>=3 categories & n>=6)
      // before high-confidence early stop, while capping fatigue at maxQuestions=14.
      const stop =
        !candidate ||
        n >= maxQuestions ||
        (n >= 6 && uniqueCategories >= 3 && confidence >= 0.90) ||
        (n >= 7 && uniqueCategories >= 3 && confidence >= 0.84 && margin >= 0.60) ||
        (n >= 9 && confidence >= 0.78 && margin >= 0.45) ||
        (n >= 11 && (confidence >= 0.68 || candidate.gain < 0.08));
      const next = !stop ? candidate.question : null;
      s.current = next ? next.dto.id : null;
      db.prepare('UPDATE sessions SET state=? WHERE id=?').run(JSON.stringify(s),id);
      return { ...report(s,r), ...(next ? {status:'question',questionIndex:n+1,nextQuestion:next.dto}
        : {status:'guess',questionIndex:n,guess:r[0],decisiveClues:clues(s,r[0].provinceCode)}) };
    },
    feedback(id,{ actualProvinceCode:actual, isCorrect }) {
      const s = load(id);
      check(!s.current,409,'请先完成本局作答');
      check(codes.includes(actual) && typeof isCorrect === 'boolean',400,'反馈格式不正确');
      const r = rank(s), guess = r[0];
      check(isCorrect === (guess.provinceCode === actual),400,'猜测结果与真实省份不一致');
      const old = db.prepare('SELECT * FROM feedback WHERE sessionId=?').get(id);
      if (old) {
        check(old.actual === actual,409,'本局已提交其他反馈');
        return JSON.parse(old.receipt);
      }
      const result = { updated:true, updatedAnswerCount:s.answers.length, summary:{
        sessionId:id, guessedProvinceCode:guess.provinceCode, guessedProvinceName:guess.provinceName,
        actualProvinceCode:actual, actualProvinceName:names[actual], isCorrect,
        rankOfActual:r.findIndex(x => x.provinceCode === actual)+1, totalQuestions:s.answers.length,
        confidence:guess.probability, provinceDistribution:r.slice(0,5), decisiveClues:clues(s,guess.provinceCode)
      }};
      db.exec('BEGIN IMMEDIATE');
      try {
        const increment = db.prepare('INSERT INTO option_province_counts VALUES(?,?,?,1) ON CONFLICT DO UPDATE SET count=count+1');
        for (const a of s.answers) increment.run(a.questionId,a.optionId,actual);
        db.prepare('INSERT INTO province_priors VALUES(?,1) ON CONFLICT DO UPDATE SET count=count+1').run(actual);
        db.prepare('INSERT INTO feedback VALUES(?,?,?,?)').run(id,actual,Number(isCorrect),JSON.stringify(result));
        db.exec('COMMIT');
      } catch (err) { db.exec('ROLLBACK'); throw err; }
      cache = null;
      return result;
    },
    contribute({ category,text,options,authorProvinceCode }) {
      check(typeof category === 'string' && Object.hasOwn(categories,category) && typeof text === 'string' && text.trim(),400,'题目或分类无效');
      check(authorProvinceCode === undefined || codes.includes(authorProvinceCode),400,'省份编码无效');
      check(Array.isArray(options) && options.length >= 2 && options.every(o => typeof o?.label === 'string' && o.label.trim()),400,'至少需要两个非空选项');
      const labels = options.map(o => o.label.trim());
      check(new Set(labels).size === labels.length,400,'选项不能重复');
      const id = 'q_user_'+randomUUID();
      const definition = { id,category,categoryLabel:categories[category],text:text.trim(),authorProvinceCode,
        options:labels.map((label,i) => ({id:'opt_'+(i+1),label})) };
      db.prepare('INSERT INTO contributions VALUES(?,?)').run(id,JSON.stringify(definition));
      cache = null;
      return {id,status:'accepted',message:'感谢贡献！新题目已加入题库。'};
    },
    deleteContribution(id) {
      check(typeof id === 'string' && id.startsWith('q_user_'), 400, '只能删除用户贡献题');
      const existing = db.prepare('SELECT id FROM contributions WHERE id=?').get(id);
      check(existing, 404, '贡献题不存在');
      db.exec('BEGIN IMMEDIATE');
      try {
        db.prepare('DELETE FROM contributions WHERE id=?').run(id);
        db.prepare('DELETE FROM option_province_counts WHERE questionId=?').run(id);
        db.exec('COMMIT');
      } catch (err) { db.exec('ROLLBACK'); throw err; }
      cache = null;
      return { deleted: true, id };
    },
    adminOverview() {
      const statsRow = this.stats();
      const learnedRows = db.prepare('SELECT questionId, optionId, province, count FROM option_province_counts').all();
      const learnedMap = new Map(learnedRows.map(r => [[r.questionId,r.optionId,r.province].join(':'), r.count]));
      const totalLearnedSamples = learnedRows.reduce((acc, r) => acc + r.count, 0);

      const priorRows = db.prepare('SELECT province, count FROM province_priors').all();
      const priorMap = new Map(priorRows.map(r => [r.province, r.count]));

      const feedbackRows = db.prepare('SELECT rowid, sessionId, actual, correct, receipt FROM feedback ORDER BY rowid DESC').all();
      const provinceAgg = new Map(codes.map(code => [code, {
        code, name: names[code], priorCount: 1 + (priorMap.get(code) ?? 0),
        learnedPrior: priorMap.get(code) ?? 0, actualCount: 0, guessedCount: 0, hitCount: 0, hitRate: 0
      }]));

      let sumQuestions = 0;
      let hitCount = 0;
      const recentFeedback = [];

      for (const row of feedbackRows) {
        let parsed;
        try { parsed = JSON.parse(row.receipt)?.summary; } catch { parsed = null; }
        const actual = row.actual;
        const guessed = parsed?.guessedProvinceCode ?? actual;
        const isCorrect = Boolean(row.correct);
        const totalQuestions = parsed?.totalQuestions ?? 0;
        const confidence = parsed?.confidence ?? 0;
        const rankOfActual = parsed?.rankOfActual ?? (isCorrect ? 1 : 0);

        sumQuestions += totalQuestions;
        if (isCorrect) hitCount += 1;

        const actualEntry = provinceAgg.get(actual);
        if (actualEntry) {
          actualEntry.actualCount += 1;
          if (isCorrect) actualEntry.hitCount += 1;
        }
        const guessedEntry = provinceAgg.get(guessed);
        if (guessedEntry) {
          guessedEntry.guessedCount += 1;
        }

        if (recentFeedback.length < 30) {
          recentFeedback.push({
            sessionId: row.sessionId,
            guessedProvinceCode: guessed,
            guessedProvinceName: names[guessed] ?? guessed,
            actualProvinceCode: actual,
            actualProvinceName: names[actual] ?? actual,
            isCorrect,
            rankOfActual,
            totalQuestions,
            confidence,
          });
        }
      }

      const provinceStats = [...provinceAgg.values()].map(p => ({
        ...p,
        hitRate: p.actualCount > 0 ? p.hitCount / p.actualCount : 0,
      })).sort((a, b) => (b.actualCount - a.actualCount) || (b.guessedCount - a.guessedCount) || a.code.localeCompare(b.code));

      const contribRows = db.prepare('SELECT id, definition FROM contributions ORDER BY rowid DESC').all();
      const contribDefs = contribRows.map(r => JSON.parse(r.definition));
      const allDefs = [...seedQuestions.map(d => ({ ...d, isContributed: false })), ...contribDefs.map(d => ({ ...d, isContributed: true }))];
      const builtBank = bank();

      const questions = allDefs.map(rawDef => {
        const def = withNoneOption(rawDef);
        const built = builtBank.get(def.id);
        let qTotalLearned = 0;
        const priorsByCode = new Map(codes.map(code => [code, getPriorWeightsForProvince(def, code)]));
        const options = def.options.map((opt, optIdx) => {
          let optLearned = 0;
          const provinces = codes.map((code, pIdx) => {
            const baseWeight = Number(priorsByCode.get(code)[optIdx].toFixed(2));
            const learnedCount = learnedMap.get([def.id, opt.id, code].join(':')) ?? 0;
            optLearned += learnedCount;
            const totalWeight = Number((baseWeight + learnedCount).toFixed(2));
            const probability = built ? Number((built.rows[pIdx][optIdx]).toFixed(4)) : 0;
            return { code, name: names[code], baseWeight, learnedCount, totalWeight, probability };
          });
          qTotalLearned += optLearned;
          return { id: opt.id, label: opt.label, totalLearned: optLearned, provinces };
        });
        return {
          id: def.id,
          category: def.category,
          categoryLabel: def.categoryLabel,
          text: def.text,
          isContributed: def.isContributed,
          authorProvinceCode: def.authorProvinceCode ?? null,
          totalLearned: qTotalLearned,
          options,
        };
      });

      const completed = statsRow.completedSessions;
      return {
        summary: {
          totalSessions: statsRow.totalSessions,
          completedSessions: completed,
          hitCount,
          missCount: Math.max(0, completed - hitCount),
          hitRate: statsRow.hitRate,
          avgQuestions: completed > 0 ? Number((sumQuestions / completed).toFixed(1)) : 0,
          questionCount: statsRow.questionCount,
          contributionCount: contribDefs.length,
          totalLearnedSamples,
        },
        provinceStats,
        recentFeedback,
        questions,
      };
    }
  };
}
