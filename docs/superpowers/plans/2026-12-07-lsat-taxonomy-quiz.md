# LSAT Taxonomy Quiz Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Repair the LSAT question-type filter and add a saved, scored taxonomy quiz with authored classifications for every PrepTest 55 and 56 Logical Reasoning question.

**Architecture:** Add a pure taxonomy core for normalization and scoring, a separate authored-data module keyed by stable question ID, and a small UI module mounted by the existing LSAT practice screen. Extend the existing question JSON only with user attempt state; enrich the Supabase import rows with authored taxonomy while preserving existing answers and notes.

**Tech Stack:** Vanilla JavaScript, HTML/CSS, Node built-in test runner/assertions, Supabase JSONB, GitHub Pages.

**Spec:** `docs/superpowers/specs/2026-12-07-lsat-taxonomy-quiz-design.md`

## Global Constraints

- Preserve the existing answer-choice workflow and free-form notes.
- Keep authored answers hidden until the learner presses Check Taxonomy.
- Support Android-width mobile screens and the fixed bottom navigation.
- Allow multiple correct values where an argument legitimately has multiple classifications.
- Do not introduce new package dependencies.
- Use the existing stable PrepTest question IDs and existing Supabase ownership/RLS model.

## Review Focus

- Existing questions with only `topic` and no authored taxonomy must still appear under a meaningful filter type.
- A taxonomy dimension with multiple correct values must compare as an unordered set, not by selection order.
- Unanswered dimensions must score incorrect without revealing authored answers before Check.
- Previously saved attempts must survive reloading and switching PrepTests.
- Custom questions without authored taxonomy must keep working without a broken or empty quiz panel.

---

### Task 1: Taxonomy core and filter normalization

**Files:**
- Create: `lsat-taxonomy-quiz-core.js`
- Create: `lsat-taxonomy-quiz-core.test.js`

**Interfaces:**
- Produces: `normalizeQuestionType(topic, taxonomy)`, `questionTypeLabels(question)`, `compareSelection(selected, accepted)`, `scoreAttempt(attempt, taxonomy)`, and `validateTaxonomyEntry(entry)`.

- [ ] **Step 1: Write failing tests for topic fallback, normalized filter labels, unordered multi-value comparison, unanswered dimensions, and complete-entry validation.**
- [ ] **Step 2: Run `node --test lsat-taxonomy-quiz-core.test.js` and verify failures because the core does not exist.**
- [ ] **Step 3: Implement the pure core API in `lsat-taxonomy-quiz-core.js` with no DOM or storage dependencies.**
- [ ] **Step 4: Run the core tests and verify they pass.**
- [ ] **Step 5: Commit the core and tests.**

### Task 2: Authored taxonomy data for PrepTests 55 and 56

**Files:**
- Create: `lsat-taxonomy-data.js`
- Create: `lsat-taxonomy-data.test.js`

**Interfaces:**
- Consumes: `validateTaxonomyEntry(entry)`.
- Produces: `HabitLSATTaxonomyData.byQuestionId` with one entry per PT55 sections 1/3 and PT56 sections 2/3 question.

- [ ] **Step 1: Export the 100 LR question records from `habit_lsat_imports` for analysis without altering them.**
- [ ] **Step 2: Write a failing completeness test asserting exactly 100 stable IDs, all seven dimensions, valid option values, and nonempty rationales.**
- [ ] **Step 3: Author structured taxonomy entries from each full stimulus and question stem, preserving specific LSAT task subtype labels.**
- [ ] **Step 4: Run `node --test lsat-taxonomy-data.test.js` and correct every missing or invalid entry.**
- [ ] **Step 5: Commit the authored data and validation test.**

### Task 3: Taxonomy quiz UI and saved attempts

**Files:**
- Create: `lsat-taxonomy-quiz.js`
- Create: `lsat-taxonomy-quiz.css`
- Create: `lsat-taxonomy-quiz-ui.test.js`
- Modify: `lsat-practice.js`
- Modify: `index.html`

**Interfaces:**
- Consumes: taxonomy core and `HabitLSATTaxonomyData.byQuestionId`.
- Produces: `HabitLSATTaxonomyQuiz.render(question)`, `HabitLSATTaxonomyQuiz.handleClick(event, question, persist)`, and `HabitLSATTaxonomyQuiz.handleChange(event, question, persist)`.
- Stores learner state at `question.taxonomyAttempt = { selections, checked, score, checkedAt }`.

- [ ] **Step 1: Write failing tests for collapsed state, hidden answers, selectable single/multi dimensions, checked feedback, Try Again, and unavailable-taxonomy fallback.**
- [ ] **Step 2: Run `node --test lsat-taxonomy-quiz-ui.test.js` and verify failures.**
- [ ] **Step 3: Implement the quiz renderer and event handlers as a focused module.**
- [ ] **Step 4: Mount the quiz below the LSAT answer workflow, route clicks/changes through the existing delegated handlers, and load the new CSS/JS in dependency order.**
- [ ] **Step 5: Add mobile styles for full-width controls, wrapping chips, readable feedback, and bottom-navigation clearance.**
- [ ] **Step 6: Run the UI and core tests and verify they pass.**
- [ ] **Step 7: Commit the UI integration.**

### Task 4: Repair and extend the question-type filter

**Files:**
- Modify: `lsat-practice.js`
- Modify: `lsat-taxonomy-quiz-core.test.js`

**Interfaces:**
- Consumes: `questionTypeLabels(question)`.
- Produces: filter options and matching based on authored taxonomy with `topic` fallback.

- [ ] **Step 1: Add a regression test representing the current production record: `topic='Logical Flaw'` with empty `categories[0]` must produce the Logical Flaw filter.**
- [ ] **Step 2: Run the regression and confirm the old category-only behavior fails.**
- [ ] **Step 3: Replace category-only filter extraction with the taxonomy core helper while preserving custom category compatibility.**
- [ ] **Step 4: Run all taxonomy and existing project tests.**
- [ ] **Step 5: Commit the filter repair.**

### Task 5: Persist authored taxonomy and deploy

**Files:**
- Modify: Supabase `public.habit_lsat_imports.question` JSONB for the user's 100 LR rows.
- Modify: `index.html` cache-busting versions if not already updated.

**Interfaces:**
- Consumes: the validated authored taxonomy data keyed by `question_id`.
- Produces: enriched question JSON retaining every preexisting field.

- [ ] **Step 1: Update only the `taxonomy` property of the 100 matching JSONB rows and verify the affected-row count is exactly 100.**
- [ ] **Step 2: Query the rows back and validate completeness, question-type distribution, and preservation of answer/stem fields.**
- [ ] **Step 3: Run the full Node test suite and a syntax check for every changed JavaScript file.**
- [ ] **Step 4: Merge the feature branch to `main` and verify the GitHub Pages deployment succeeds.**
- [ ] **Step 5: Open the live app at desktop and Android-width viewports; verify filter choices, hidden taxonomy answers, scoring, reload persistence, and bottom-navigation spacing.**
