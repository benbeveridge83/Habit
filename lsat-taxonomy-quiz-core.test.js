const test = require('node:test');
const assert = require('node:assert/strict');

const {
  normalizeQuestionType,
  questionTypeLabels,
  compareSelection,
  scoreAttempt,
  validateTaxonomyEntry
} = require('./lsat-taxonomy-quiz-core.js');

const completeTaxonomy = {
  questionType: { answers: ['Weaken'], explanation: 'The prompt asks what most weakens the argument.' },
  logicalForce: { answers: ['Inductive'], explanation: 'The premises make the conclusion probable, not necessary.' },
  supportStructure: { answers: ['Linked'], explanation: 'The observations work together.' },
  reasoningFamily: { answers: ['Causal', 'Comparative'], explanation: 'It compares treatments and attributes the result to treatment.' },
  evidenceType: { answers: ['Observational'], explanation: 'The groups selected their treatments.' },
  conclusionType: { answers: ['Causal', 'Comparative'], explanation: 'One treatment is said to produce a better result.' },
  vulnerability: { answers: ['Selection bias / non-comparable groups'], explanation: 'The groups may have differed before treatment.' }
};

test('topic fallback prevents categorized production questions from becoming Unclassified', () => {
  assert.equal(normalizeQuestionType('Logical Flaw'), 'Flaw');
  assert.deepEqual(questionTypeLabels({ topic: 'Logical Flaw', categories: [[], [], [], [], []] }), ['Flaw']);
});

test('authored taxonomy question type takes priority over a generic imported topic', () => {
  assert.deepEqual(questionTypeLabels({ topic: 'Logical Reasoning', taxonomy: completeTaxonomy }), ['Weaken']);
});

test('specific imported question types normalize into stable filter labels', () => {
  assert.equal(normalizeQuestionType('Weaken the Argument'), 'Weaken');
  assert.equal(normalizeQuestionType('Strengthen the Argument'), 'Strengthen');
  assert.equal(normalizeQuestionType('Parallel Reasoning (Logical Flaw)'), 'Parallel Flaw');
  assert.equal(normalizeQuestionType('Inference EXCEPT (Formal Logic)'), 'Inference EXCEPT');
});

test('multi-value answers compare as unordered, case-insensitive sets', () => {
  assert.equal(compareSelection(['comparative', 'CAUSAL'], ['Causal', 'Comparative']), true);
  assert.equal(compareSelection(['Causal'], ['Causal', 'Comparative']), false);
});

test('unanswered dimensions score incorrect without changing the authored taxonomy', () => {
  const result = scoreAttempt({ selections: { questionType: ['Weaken'] } }, completeTaxonomy);
  assert.equal(result.correct, 1);
  assert.equal(result.total, 7);
  assert.equal(result.percent, 14);
  assert.equal(result.byDimension.logicalForce.correct, false);
  assert.deepEqual(completeTaxonomy.logicalForce.answers, ['Inductive']);
});

test('complete entries validate and missing explanations are rejected', () => {
  assert.deepEqual(validateTaxonomyEntry(completeTaxonomy), { valid: true, errors: [] });
  const broken = JSON.parse(JSON.stringify(completeTaxonomy));
  broken.evidenceType.explanation = '';
  const result = validateTaxonomyEntry(broken);
  assert.equal(result.valid, false);
  assert.match(result.errors.join('\n'), /evidenceType explanation/i);
});

