# LSAT Taxonomy Quiz Design

Date: 2026-12-07

## Intent

Turn the existing PrepTest 55 and 56 Logical Reasoning library into a second-layer classification exercise. The learner should classify an argument before seeing the authored taxonomy, then compare answers and learn why each label applies.

## Goals

- Repair the question-type filter so the 100 LR questions no longer appear as Unclassified.
- Normalize existing question-type labels into useful filter groups while preserving more specific subtype labels.
- Add a collapsed, mobile-friendly Taxonomy Quiz to every LR question.
- Save the learner's selections, checked state, per-dimension results, and score.
- Provide authored taxonomy and short explanations for all 100 LR questions in PrepTests 55 and 56.
- Keep taxonomy answers hidden until Check Taxonomy is pressed.

## Non-goals

- Do not change LSAT answer keys or the existing answer-choice workflow.
- Do not replace the existing free-form Categorize & Analyze notes.
- Do not treat every taxonomy dimension as mutually exclusive when multiple labels legitimately apply.

## Approach selected

Use one expandable taxonomy panel beneath each problem. Each classification dimension uses compact selectable controls. Checking evaluates each dimension independently, reveals the authored answer and explanation, and shows a total score.

Alternatives considered:
1. Step-by-step tutor: more guided but tap-heavy.
2. Side-by-side worksheet: useful for review but too crowded on mobile.
3. Selected single-panel quiz: best fit for the existing Android-oriented screen and preserves whole-argument analysis before reveal.

## Classification dimensions

1. LSAT question type
2. Logical force: deductive, inductive, abductive, or mixed
3. Support structure: linked, convergent/parallel, serial, or hybrid
4. Reasoning family/form: causal, conditional, categorical, analogy, statistical, relational, principle application, explanatory, etc.
5. Evidence type: observational, experimental, testimonial, authority, example/case, textual, statistical, hypothetical, etc.
6. Conclusion type: descriptive, causal, comparative, evaluative, predictive, prescriptive, explanatory, classificatory
7. Primary vulnerability or assumption

Dimensions may be single-select or multi-select according to the nature of the classification. The authored taxonomy is stored as structured question data with a short rationale per dimension.

## Data and filter behavior

- The current filter bug exists because the cards display `question.topic`, while the filter reads empty `question.categories[0]`.
- The filter will derive normalized question types from the authored taxonomy, falling back to `question.topic` for custom or not-yet-taxonomized questions.
- User attempts are stored separately from the authored answer so checking cannot overwrite the reference taxonomy.
- Existing Supabase rows will be enriched in place for the same question IDs; RLS and ownership remain unchanged.

## UI behavior

- Closed state: “Taxonomy Quiz” plus the latest score if previously checked.
- Open state before checking: classification choices and Check Taxonomy.
- Checked state: green/red result per dimension, authored answer, short explanation, total score, and Try Again.
- Controls must remain usable at narrow Android widths and must not interfere with the fixed bottom navigation.

## Verification

- Unit tests for type normalization, scoring, multi-answer comparison, and hidden-answer behavior.
- Regression test proving existing `topic` values populate the filter.
- Data validation proving every PT55/PT56 LR question has a complete authored taxonomy.
- Browser verification at mobile and desktop widths.
