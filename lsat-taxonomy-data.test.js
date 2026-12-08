const test = require('node:test');
const assert = require('node:assert/strict');
const { validateTaxonomyEntry } = require('./lsat-taxonomy-quiz-core.js');
const { byQuestionId, dimensionOptions } = require('./lsat-taxonomy-data.js');

const expectedIds = [];
for (const [testNumber, sections] of [['55', ['1', '3']], ['56', ['2', '3']]]) {
  for (const section of sections) {
    for (let question = 1; question <= 25; question++) {
      expectedIds.push(`preptest${testNumber}-s${section}-q${question}`);
    }
  }
}

test('authored taxonomy covers exactly the 100 requested Logical Reasoning questions', () => {
  assert.deepEqual(Object.keys(byQuestionId).sort(), expectedIds.sort());
});

test('every taxonomy entry is complete and uses selectable vocabulary', () => {
  for (const [questionId, taxonomy] of Object.entries(byQuestionId)) {
    const validation = validateTaxonomyEntry(taxonomy);
    assert.equal(validation.valid, true, `${questionId}: ${validation.errors.join('; ')}`);
    for (const [dimension, value] of Object.entries(taxonomy)) {
      assert.ok(Array.isArray(dimensionOptions[dimension]), `${questionId}: unknown dimension ${dimension}`);
      for (const answer of value.answers) {
        assert.ok(dimensionOptions[dimension].includes(answer), `${questionId}: ${dimension} option ${answer} is not selectable`);
      }
    }
  }
});

test('each explanation teaches why its label applies instead of repeating the label', () => {
  for (const [questionId, taxonomy] of Object.entries(byQuestionId)) {
    for (const [dimension, value] of Object.entries(taxonomy)) {
      assert.ok(value.explanation.trim().length >= 24, `${questionId}: ${dimension} explanation is too thin`);
      assert.notEqual(value.explanation.trim().toLocaleLowerCase(), value.answers.join(', ').toLocaleLowerCase(), `${questionId}: ${dimension} merely repeats its answer`);
    }
  }
});

test('the print-versus-web method question identifies analogy without falsely calling it defective', () => {
  assert.deepEqual(
    byQuestionId['preptest56-s3-q6'].vulnerability.answers,
    ['No principal flaw; identify the argument structure']
  );
});

