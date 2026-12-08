(function (root, factory) {
  const core = typeof module === 'object' && module.exports ? require('./lsat-taxonomy-quiz-core.js') : root.HabitLSATTaxonomyQuizCore;
  const data = typeof module === 'object' && module.exports ? require('./lsat-taxonomy-data.js') : root.HabitLSATTaxonomyData;
  const api = factory(core, data);
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.HabitLSATTaxonomyQuiz = api;
})(typeof window !== 'undefined' ? window : globalThis, function (core, data) {
  'use strict';

  const multiDimensions = new Set(['reasoningFamily', 'evidenceType', 'conclusionType']);
  const esc = value => String(value == null ? '' : value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);
  const taxonomyFor = question => question?.taxonomy || data?.byQuestionId?.[question?.id] || null;

  function attemptFor(question) {
    if (!question.taxonomyAttempt || typeof question.taxonomyAttempt !== 'object') {
      question.taxonomyAttempt = { selections:{}, checked:false, score:null, checkedAt:null };
    }
    if (!question.taxonomyAttempt.selections || typeof question.taxonomyAttempt.selections !== 'object') {
      question.taxonomyAttempt.selections = {};
    }
    return question.taxonomyAttempt;
  }

  function selectedValues(question, dimension) {
    const values = question?.taxonomyAttempt?.selections?.[dimension];
    return Array.isArray(values) ? values : [];
  }

  function optionMarkup(question, dimension, option, checked) {
    const type = multiDimensions.has(dimension) ? 'checkbox' : 'radio';
    const name = `taxonomy-${question.id}-${dimension}`;
    return `<label class="lsat-taxonomy-option"><input type="${type}" name="${esc(name)}" data-taxonomy-dimension="${dimension}" value="${esc(option)}" ${checked?'checked ':''}${question.taxonomyAttempt?.checked?'disabled ':''}><span>${esc(option)}</span></label>`;
  }

  function resultMarkup(question, taxonomy, dimension) {
    if (!question.taxonomyAttempt?.checked) return '';
    const result = question.taxonomyAttempt.score?.byDimension?.[dimension];
    const authored = taxonomy[dimension];
    return `<div class="lsat-taxonomy-result ${result?.correct?'correct':'incorrect'}"><strong>${result?.correct?'Correct':'Review this classification'}</strong><div>Correct answer: <b>${esc(authored.answers.join(' + '))}</b></div><p>${esc(authored.explanation)}</p></div>`;
  }

  function render(question) {
    const taxonomy = taxonomyFor(question);
    if (!taxonomy) return '<div class="lsat-taxonomy-unavailable">Taxonomy quiz is not available for this question yet.</div>';
    const attempt = question.taxonomyAttempt || { selections:{}, checked:false, score:null };
    const score = attempt.checked && attempt.score ? ` · ${attempt.score.correct} of ${attempt.score.total} correct` : '';
    const sections = core.DIMENSIONS.map(dimension => {
      const selected = new Set(selectedValues(question, dimension));
      const options = data.dimensionOptions[dimension] || [];
      return `<fieldset class="lsat-taxonomy-dimension"><legend>${esc(data.dimensionLabels[dimension])}${multiDimensions.has(dimension)?'<small>Select all that apply</small>':''}</legend><div class="lsat-taxonomy-options">${options.map(option=>optionMarkup(question,dimension,option,selected.has(option))).join('')}</div>${resultMarkup(question,taxonomy,dimension)}</fieldset>`;
    }).join('');
    const button = attempt.checked
      ? '<button type="button" data-taxonomy-action="retry">Try Taxonomy Again</button>'
      : '<button type="button" class="primary" data-taxonomy-action="check">Check Taxonomy</button>';
    return `<details class="lsat-taxonomy-quiz"><summary>Taxonomy Quiz${score}</summary><div class="lsat-taxonomy-intro">Classify the argument first. My taxonomy and explanations stay hidden until you check your work.</div>${sections}<div class="lsat-taxonomy-actions">${button}</div></details>`;
  }

  function handleChange(event, question, persist) {
    const input = event?.target;
    const dimension = input?.dataset?.taxonomyDimension;
    if (!dimension || !core.DIMENSIONS.includes(dimension)) return false;
    const attempt = attemptFor(question);
    if (attempt.checked) return false;
    const value = String(input.value || '').trim();
    if (!value) return false;
    if (multiDimensions.has(dimension)) {
      const values = new Set(selectedValues(question, dimension));
      if (input.checked) values.add(value); else values.delete(value);
      attempt.selections[dimension] = [...values];
    } else if (input.checked !== false) {
      attempt.selections[dimension] = [value];
    }
    if (typeof persist === 'function') persist();
    return true;
  }

  function handleClick(event, question, persist) {
    const button = event?.target?.closest?.('[data-taxonomy-action]');
    if (!button) return false;
    const action = button.dataset.taxonomyAction;
    if (action === 'check') {
      const taxonomy = taxonomyFor(question);
      if (!taxonomy) return false;
      const attempt = attemptFor(question);
      attempt.score = core.scoreAttempt(attempt, taxonomy);
      attempt.checked = true;
      attempt.checkedAt = new Date().toISOString();
    } else if (action === 'retry') {
      question.taxonomyAttempt = { selections:{}, checked:false, score:null, checkedAt:null };
    } else return false;
    if (typeof persist === 'function') persist();
    return true;
  }

  return { render, handleClick, handleChange, taxonomyFor };
});

