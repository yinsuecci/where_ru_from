import test from 'node:test';
import assert from 'node:assert/strict';
import { fork } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync,mkdtempSync,rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { seedQuestions,names } from './seed.js';
import { buildQuestion, chooseWithGain, codes, getPriorWeightsForProvince, LIKELIHOOD_TEMP, PRIOR_PEOPLE, withNoneOption } from './model.js';

test('live HTTP, feedback learning and restart', {timeout:30000}, async t => {
  const root = fileURLToPath(new URL('../.temp/',import.meta.url));
  mkdirSync(root,{recursive:true});
  const dir = mkdtempSync(join(root,'api-test-')), path = join(dir,'game.sqlite');
  let child,base;
  async function start() {
    child = fork(new URL('./server.js',import.meta.url),[],{
      env:{...process.env,PORT:'0',HOST:'127.0.0.1',DB_PATH:path}
    });
    const port = await new Promise((resolve,reject) => {
      child.once('message',m => resolve(m.port));
      child.once('exit',code => reject(Error('Server exited: '+code)));
      child.once('error',reject);
    });
    base = 'http://127.0.0.1:'+port+'/api';
  }
  async function stop() {
    if (!child || !child.connected) return;
    const exited = once(child,'exit');
    child.send('stop');
    assert.equal((await exited)[0],0);
    child = null;
  }
  t.after(async () => { await stop(); rmSync(dir,{recursive:true,force:true}); });
  async function req(route,input,status=200) {
    const response = await fetch(base+route,input === undefined ? {} : {
      method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(input)
    });
    const data = await response.json();
    assert.equal(response.status,status,JSON.stringify(data));
    return data;
  }
  await start();
  assert.deepEqual(await req('/health'),{status:'ok',mode:'live'});
  assert.deepEqual(await req('/stats'),{totalSessions:0,completedSessions:0,hitRate:0,questionCount:seedQuestions.length,totalDataUpdates:0});
  assert.equal(seedQuestions.length, 129);
  // Ensure zero explicit province/city names in question text or option labels
  const placeRe = /(北京|天津|河北|山西|内蒙|辽宁|吉林|黑龙江|上海|江苏|浙江|安徽|福建|江西|山东|河南|湖北|湖南|广东|广西|海南|重庆|四川|贵州|云南|西藏|陕西|甘肃|青海|宁夏|新疆|香港|澳门|台湾|东北|广式|苏式|云腿|阳澄湖|西湖|宁波|绍兴|长沙|桂林|吐鲁番|锦州|崂山|汉口|天府|珠江|缙云|温州|台州|衡水|龙口|潮汕|单县)/;
  for (const def of seedQuestions) {
    assert.ok(!placeRe.test(def.text), 'Place name in text: ' + def.id + ' ' + def.text);
    for (const opt of def.options) {
      assert.ok(!placeRe.test(opt.label), 'Place name in option: ' + def.id + ' ' + opt.label);
    }
  }
  // Verify Stage-2 JS vs ZJ tie-breaker: after 4 stealth answers, when JS and ZJ are 50/50, dynamic selector picks a JS/ZJ discriminator!
  const testBank = new Map(seedQuestions.map(d => [d.id, buildQuestion(d, new Map())]));
  const jsZjPosterior = codes.map(c => (c === 'JS' || c === 'ZJ' ? 0.5 : 0));
  const fourDummy = [
    { questionId: 'q_doufunao', category: 'food' },
    { questionId: 'q_winter_heat', category: 'climate' },
    { questionId: 'q_grandma_name', category: 'dialect' },
    { questionId: 'q_direction', category: 'memory' },
  ];
  const tieBreaker = chooseWithGain(testBank, jsZjPosterior, fourDummy);
  assert.ok(tieBreaker && tieBreaker.question.dto.id.startsWith('q_js_zj_'), 'Expected JS/ZJ tie-breaker, got: ' + tieBreaker?.question.dto.id);
  const seenQIds = new Set();
  for (const def of seedQuestions) {
    assert.ok(!seenQIds.has(def.id), 'Duplicate question id: ' + def.id);
    seenQIds.add(def.id);
    const seenOIds = new Set();
    for (const opt of def.options) {
      assert.ok(!seenOIds.has(opt.id), 'Duplicate option id: ' + def.id + '/' + opt.id);
      seenOIds.add(opt.id);
      for (const code of [...(opt.strong ?? []), ...(opt.medium ?? [])]) {
        assert.ok(Object.hasOwn(names, code), 'Invalid province code: ' + code + ' in ' + def.id);
      }
    }
    for (const code of Object.keys(names)) {
      const priorSum = getPriorWeightsForProvince(def, code).reduce((a, b) => a + b, 0);
      assert.ok(Math.abs(priorSum - PRIOR_PEOPLE) < 1e-9);
    }
  }
  const cors = await fetch(base+'/sessions',{method:'OPTIONS',headers:{Origin:'http://localhost:5173'}});
  assert.equal(cors.status,204);
  assert.equal(cors.headers.get('access-control-allow-origin'),'*');
  const s = await req('/sessions',{}), route = '/sessions/'+s.sessionId;
  assert.equal(s.questionIndex,1);
  assert.equal(s.confidence,1/34);
  const answers = new Map();
  let q = s.question, result;
  await req(route+'/answer',{questionId:q.id,optionId:'missing'},400);
  await req(route+'/feedback',{actualProvinceCode:'GX',isCorrect:false},409);
  while (q) {
    assert.ok(!answers.has(q.id) && answers.size<s.maxQuestions);
    assert.deepEqual(Object.keys(q.options[0]).sort(),['id','label']);
    const optionId = q.options[0].id;
    answers.set(q.id,optionId);
    result = await req(route+'/answer',{questionId:q.id,optionId});
    assert.equal(result.confidence,result.topCandidates[0].probability);
    if (result.status==='guess') break;
    assert.equal(result.status,'question');
    assert.equal(result.questionIndex,answers.size+1);
    q = result.nextQuestion;
  }
  assert.equal(result.questionIndex,answers.size);
  const actual = result.guess.provinceCode, payload = {actualProvinceCode:actual,isCorrect:true};
  const receipt = await req(route+'/feedback',payload);
  assert.equal(receipt.updatedAnswerCount,answers.size);
  assert.equal(receipt.summary.rankOfActual,1);
  assert.deepEqual(receipt.summary.decisiveClues,result.decisiveClues);
  const contribution = await req('/questions',{category:'dialect',text:'家乡管玉米叫什么？',
    options:[{label:'玉米'},{label:'苞谷'}],authorProvinceCode:'YN'},201);
  assert.equal(contribution.status,'accepted');
  await stop();
  const db = new DatabaseSync(path,{readOnly:true});
  try {
    const learned = db.prepare('SELECT * FROM option_province_counts').all();
    assert.equal(learned.length,answers.size);
    for (const r of learned) {
      assert.equal(r.optionId,answers.get(r.questionId));
      assert.equal(r.province,actual);
      assert.equal(r.count,1);
    }
    assert.equal(db.prepare('SELECT count FROM province_priors WHERE province=?').get(actual).count,1);
    assert.equal(JSON.parse(db.prepare('SELECT definition FROM contributions WHERE id=?').get(contribution.id).definition).authorProvinceCode,'YN');
  } finally { db.close(); }
  await start();
  assert.deepEqual(await req(route+'/feedback',payload),receipt);
  assert.deepEqual(await req('/stats'),{totalSessions:1,completedSessions:1,hitRate:1,questionCount:seedQuestions.length+1,totalDataUpdates:1});
  const admin = await req('/admin/overview');
  assert.equal(admin.summary.completedSessions, 1);
  assert.equal(admin.questions.length, seedQuestions.length + 1);
  const fresh = await req('/sessions',{});
  assert.equal(fresh.topCandidates[0].provinceCode, actual);
  const expectedPrior = Math.pow(2, 0.25) / (Math.pow(2, 0.25) + 33);
  assert.ok(Math.abs(fresh.confidence - expectedPrior) < 1e-12);
  const first = fresh.question, def = withNoneOption(seedQuestions.find(x => x.id===first.id) ?? first);
  assert.equal(first.options[first.options.length - 1].label, '以上均没有');
  const optionId = answers.get(first.id) ?? first.options[0].id;
  const masses = Object.keys(names).map(code => {
    const priors = getPriorWeightsForProvince(def, code);
    const weights = def.options.map((o, idx) => priors[idx] + Number(code===actual && answers.get(first.id)===o.id));
    const lik = weights[def.options.findIndex(o=>o.id===optionId)] / weights.reduce((a,b)=>a+b);
    return (code === actual ? Math.pow(2, 0.25) : 1) * Math.pow(lik, LIKELIHOOD_TEMP);
  });
  const after = await req('/sessions/'+fresh.sessionId+'/answer',{questionId:first.id,optionId});
  const total = masses.reduce((a,b)=>a+b);
  for (const c of after.topCandidates) assert.ok(Math.abs(c.probability-masses[Object.keys(names).indexOf(c.provinceCode)]/total)<1e-12);
  // Test DELETE /api/admin/contributions/:id
  const delRes = await fetch(base + '/admin/contributions/' + encodeURIComponent(contribution.id), { method: 'DELETE' });
  assert.equal(delRes.status, 200);
  const afterDelStats = await req('/stats');
  assert.equal(afterDelStats.questionCount, seedQuestions.length);
  t.diagnostic('Verified '+answers.size+' learned answer counts, persisted prior, restart and posterior.');
});
