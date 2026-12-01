import { names } from './seed.js';

export const codes = Object.keys(names);
export const PRIOR_PEOPLE = 10;
export const CONTRIB_PRIOR_PEOPLE = 2;
export const NONE_OPTION_ID = 'opt_none_of_above';
export const LIKELIHOOD_TEMP = 0.78;

// Obvious signature-dish / slogan questions held back during the first 4 stealth questions
const DIRECT_QUESTION_IDS = new Set([
  'q_breakfast',
  'q_slang_word',
  'q_bbq_style',
  'q_snack_street',
  'q_local_soda',
  'q_js_zj_food_pair',
  'q_js_zj_snack',
]);

export const sum = xs => xs.reduce((a, b) => a + b, 0);
export function normalize(xs) {
  const total = sum(xs);
  return xs.map(x => x / total);
}

/**
 * Ensures every question has a final "以上均没有" option (without duplicating).
 */
export function withNoneOption(def) {
  const alreadyHas = def.options.some(o => o.id === NONE_OPTION_ID || o.label === '以上均没有');
  if (alreadyHas) return def;
  return {
    ...def,
    options: [
      ...def.options,
      { id: NONE_OPTION_ID, label: '以上均没有', shortTag: '以上均没有', isFallbackNone: true },
    ],
  };
}

/**
 * Computes Gemini's built-in cultural prior weights for a given (question, province),
 * normalized so the sum across all options equals exactly 10.0 virtual people
 * (or 2.0 for untrained user-contributed questions so they learn quickly).
 */
export function getPriorWeightsForProvince(rawDef, code) {
  const def = withNoneOption(rawDef);
  const hasPrior = def.options.some(o => (o.strong && o.strong.length) || (o.medium && o.medium.length));
  if (!hasPrior) {
    const each = CONTRIB_PRIOR_PEOPLE / def.options.length;
    return def.options.map(() => each);
  }
  const hasStrongMatch = def.options.some(o => !o.isFallbackNone && o.strong?.includes(code));
  const raw = def.options.map(o => {
    if (o.isFallbackNone) return hasStrongMatch ? 0.5 : 4.5;
    return o.strong?.includes(code) ? 10.5 : o.medium?.includes(code) ? 3.5 : 0.6;
  });
  const rawSum = sum(raw);
  return raw.map(v => (v / rawSum) * PRIOR_PEOPLE);
}

// rows[province][option] contains the Dirichlet-Bayesian likelihood:
// (10-person Gemini prior + real learned user counts) normalized per province.
export function buildQuestion(rawDef, learned) {
  const def = withNoneOption(rawDef);
  const rows = codes.map(code => {
    const priors = getPriorWeightsForProvince(def, code);
    const weights = def.options.map((o, idx) =>
      priors[idx] + (learned.get([def.id, o.id, code].join(':')) ?? 0)
    );
    return normalize(weights);
  });
  const dto = {
    id: def.id,
    category: def.category,
    categoryLabel: def.categoryLabel,
    text: def.text,
    options: def.options.map(({ id, label }) => ({ id, label })),
  };
  return { dto, rows, options: def.options, pairTargets: def.pairTargets ?? null };
}

/**
 * Two-stage dynamic question selector:
 * - Stage 1 (Q1–Q4): Penalizes obvious signature-dish/slogan questions (0.42x) so the quiz
 *   starts with subtle, surprising lifestyle/climate/architecture cues. Randomizes within top-6
 *   on Q1 and top-2 on Q2–Q3 for replay variety.
 * - Stage 2 (Q5+): Lifts penalty and boosts targeted neighbor-pair tie-breakers (1.28x)
 *   whenever any two provinces in `pairTargets` both have posterior probability >= 0.16.
 */
export function chooseWithGain(bank, posterior, answers) {
  const used = new Set(answers.map(a => a.questionId));
  const lastCategory = answers.length > 0 ? answers[answers.length - 1].category : null;
  const isEarlyStealth = answers.length < 4;
  const codeToIdx = new Map(codes.map((c, i) => [c, i]));
  const scored = [];

  for (const q of bank.values()) {
    if (used.has(q.dto.id)) continue;
    let gain = 0;
    for (let o = 0; o < q.options.length; o++) {
      const marginal = sum(posterior.map((p, i) => p * q.rows[i][o]));
      if (marginal <= 1e-12) continue;
      for (let i = 0; i < codes.length; i++) {
        const likelihood = q.rows[i][o];
        if (posterior[i] > 1e-12 && likelihood > 1e-12) {
          gain += posterior[i] * likelihood * Math.log2(likelihood / marginal);
        }
      }
    }
    const diversityFactor = lastCategory && q.dto.category === lastCategory ? 0.90 : 1.0;
    const isDirect = DIRECT_QUESTION_IDS.has(q.dto.id) || Boolean(q.pairTargets);
    const stealthFactor = isEarlyStealth && isDirect ? 0.42 : 1.0;
    const targets = q.pairTargets ?? (q.dto.id.startsWith('q_js_zj_') ? ['JS', 'ZJ'] : null);
    let pairBoost = 1.0;
    if (!isEarlyStealth && targets) {
      let activeCount = 0;
      for (const t of targets) {
        const idx = codeToIdx.get(t);
        if (idx !== undefined && posterior[idx] >= 0.16) activeCount += 1;
      }
      if (activeCount >= 2) pairBoost = 1.28;
    }
    scored.push({ q, gain, score: gain * diversityFactor * stealthFactor * pairBoost });
  }

  if (scored.length === 0) return null;
  scored.sort((a, b) => b.score - a.score);

  if (answers.length === 0) {
    const pool = scored.slice(0, Math.min(6, scored.length));
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return { question: pick.q, gain: pick.gain };
  }
  if (answers.length <= 2) {
    const pool = scored.slice(0, Math.min(2, scored.length));
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return { question: pick.q, gain: pick.gain };
  }

  return { question: scored[0].q, gain: scored[0].gain };
}

export function rank(state) {
  return codes.map((provinceCode, i) => {
    const a = strongest(state, i)[0];
    return {
      provinceCode,
      provinceName: names[provinceCode],
      probability: state.p[i],
      ...(a ? { clueBadge: a.badge } : {}),
    };
  }).sort((a, b) => b.probability - a.probability);
}

function strongest(state, i) {
  return state.answers.filter(a => a.lift[i] > 1 + 1e-10).sort((a, b) => b.lift[i] - a.lift[i]);
}

export function clues(state, code) {
  const i = codes.indexOf(code);
  return strongest(state, i).slice(0, 4).map(a => ({
    questionId: a.questionId,
    questionText: a.text,
    optionLabel: a.label,
    impactNote: '提高了对' + names[code] + '的预测概率',
    strength: a.lift[i] >= 2 ? 'high' : 'medium',
  }));
}
