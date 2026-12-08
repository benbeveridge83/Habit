(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.HabitLSATTaxonomyQuizCore = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const DIMENSIONS = [
    'questionType',
    'logicalForce',
    'supportStructure',
    'reasoningFamily',
    'evidenceType',
    'conclusionType',
    'vulnerability'
  ];

  const TYPE_ALIASES = new Map([
    ['logical flaw', 'Flaw'],
    ['flaw', 'Flaw'],
    ['weaken the argument', 'Weaken'],
    ['weaken', 'Weaken'],
    ['strengthen the argument', 'Strengthen'],
    ['strengthen', 'Strengthen'],
    ['strengthen/weaken', 'Strengthen/Weaken'],
    ['assumption', 'Assumption'],
    ['assumption (formal logic)', 'Assumption'],
    ['necessary assumption', 'Necessary Assumption'],
    ['sufficient assumption', 'Sufficient Assumption'],
    ['inference', 'Inference'],
    ['must be true / inference', 'Inference'],
    ['inference except (formal logic)', 'Inference EXCEPT'],
    ['parallel reasoning (logical flaw)', 'Parallel Flaw'],
    ['parallel flaw', 'Parallel Flaw'],
    ['parallel reasoning (formal logic)', 'Parallel Reasoning'],
    ['parallel reasoning', 'Parallel Reasoning'],
    ['method of argument', 'Method of Reasoning'],
    ['method of reasoning', 'Method of Reasoning'],
    ['role of a statement', 'Role of Statement'],
    ['main point', 'Main Point'],
    ['paradox', 'Resolve Paradox'],
    ['resolve paradox', 'Resolve Paradox'],
    ['principle', 'Principle'],
    ['principle (all except)', 'Principle EXCEPT'],
    ['principle (parallel)', 'Parallel Principle'],
    ['point of disagreement', 'Point of Disagreement']
  ]);

  const clean = value => String(value == null ? '' : value).trim();
  const key = value => clean(value).toLocaleLowerCase();
  const unique = values => [...new Set((Array.isArray(values) ? values : [values]).map(clean).filter(Boolean))];

  function normalizeQuestionType(topic, taxonomy) {
    const authored = unique(taxonomy?.questionType?.answers);
    if (authored.length) return authored[0];
    const value = clean(topic);
    if (!value || key(value) === 'logical reasoning') return 'Unclassified';
    return TYPE_ALIASES.get(key(value)) || value;
  }

  function questionTypeLabels(question) {
    const authored = unique(question?.taxonomy?.questionType?.answers);
    if (authored.length) return authored;
    const saved = unique((question?.categories?.[0] || []).map(item => item?.title));
    if (saved.length) return saved.map(value => normalizeQuestionType(value));
    return [normalizeQuestionType(question?.topic)];
  }

  function normalizedSet(values) {
    return unique(values).map(key).sort();
  }

  function compareSelection(selected, accepted) {
    const left = normalizedSet(selected);
    const right = normalizedSet(accepted);
    return left.length === right.length && left.every((value, index) => value === right[index]);
  }

  function scoreAttempt(attempt, taxonomy) {
    const byDimension = {};
    let correct = 0;
    for (const dimension of DIMENSIONS) {
      const selected = unique(attempt?.selections?.[dimension]);
      const accepted = unique(taxonomy?.[dimension]?.answers);
      const isCorrect = accepted.length > 0 && compareSelection(selected, accepted);
      if (isCorrect) correct++;
      byDimension[dimension] = { correct: isCorrect, selected, accepted };
    }
    const total = DIMENSIONS.length;
    return { correct, total, percent: Math.round((correct / total) * 100), byDimension };
  }

  function validateTaxonomyEntry(entry) {
    const errors = [];
    for (const dimension of DIMENSIONS) {
      const value = entry?.[dimension];
      if (!value || !unique(value.answers).length) errors.push(dimension + ' answers are required');
      if (!clean(value?.explanation)) errors.push(dimension + ' explanation is required');
    }
    return { valid: errors.length === 0, errors };
  }

  return {
    DIMENSIONS: [...DIMENSIONS],
    normalizeQuestionType,
    questionTypeLabels,
    compareSelection,
    scoreAttempt,
    validateTaxonomyEntry
  };
});

