const test = require('node:test');
const assert = require('node:assert/strict');

const Quiz = require('./lsat-taxonomy-quiz.js');

function changeEvent(dimension, value, checked = true, type = 'checkbox') {
  return { target: { dataset: { taxonomyDimension: dimension }, value, checked, type } };
}

function clickEvent(action) {
  return { target: { closest: selector => selector === '[data-taxonomy-action]' ? { dataset: { taxonomyAction: action } } : null } };
}

test('available taxonomy renders collapsed and hides authored answers before checking', () => {
  const html = Quiz.render({ id: 'preptest55-s3-q9' });
  assert.match(html, /<details class="lsat-taxonomy-quiz">/);
  assert.match(html, />Taxonomy Quiz</);
  assert.doesNotMatch(html, /Correct answer:/);
  assert.doesNotMatch(html, /People choosing pills may have had more severe insomnia/);
});

test('single-select and multi-select changes are saved independently', () => {
  const question = { id: 'preptest55-s3-q9' };
  let persists = 0;
  Quiz.handleChange(changeEvent('logicalForce', 'Inductive', true, 'radio'), question, () => persists++);
  Quiz.handleChange(changeEvent('reasoningFamily', 'Causal'), question, () => persists++);
  Quiz.handleChange(changeEvent('reasoningFamily', 'Comparative'), question, () => persists++);
  Quiz.handleChange(changeEvent('reasoningFamily', 'Causal', false), question, () => persists++);
  assert.deepEqual(question.taxonomyAttempt.selections.logicalForce, ['Inductive']);
  assert.deepEqual(question.taxonomyAttempt.selections.reasoningFamily, ['Comparative']);
  assert.equal(persists, 4);
});

test('checking stores a seven-dimension score and reveals per-dimension feedback', () => {
  const question = { id: 'preptest55-s3-q9', taxonomyAttempt: { selections: {
    questionType:['Weaken'], logicalForce:['Inductive'], supportStructure:['Linked'],
    reasoningFamily:['Comparative','Causal'], evidenceType:['Statistical','Observational'],
    conclusionType:['Comparative','Causal'], vulnerability:['Selection bias / non-comparable groups']
  } } };
  Quiz.handleClick(clickEvent('check'), question, () => {});
  assert.equal(question.taxonomyAttempt.checked, true);
  assert.equal(question.taxonomyAttempt.score.correct, 7);
  const html = Quiz.render(question);
  assert.match(html, /7 of 7 correct/);
  assert.match(html, /Correct answer:/);
  assert.match(html, /People choosing pills may have had more severe insomnia/);
  assert.match(html, /data-taxonomy-action="retry"/);
});

test('Try Again clears selections and hides feedback', () => {
  const question = { id: 'preptest55-s3-q9', taxonomyAttempt: { selections: { logicalForce:['Deductive'] }, checked:true, score:{correct:0,total:7,percent:0} } };
  Quiz.handleClick(clickEvent('retry'), question, () => {});
  assert.deepEqual(question.taxonomyAttempt.selections, {});
  assert.equal(question.taxonomyAttempt.checked, false);
  assert.doesNotMatch(Quiz.render(question), /Correct answer:/);
});

test('custom questions without authored taxonomy get a quiet fallback instead of broken controls', () => {
  const html = Quiz.render({ id: 'custom-question' });
  assert.match(html, /Taxonomy quiz is not available for this question yet/);
  assert.doesNotMatch(html, /data-taxonomy-action="check"/);
});

