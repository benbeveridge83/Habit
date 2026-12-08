(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  if (root) root.HabitLSATTaxonomyData = api;
})(typeof window !== 'undefined' ? window : globalThis, function () {
  'use strict';

  const dimensionLabels = {
    questionType: 'LSAT question type', logicalForce: 'Logical force', supportStructure: 'Support structure',
    reasoningFamily: 'Reasoning family', evidenceType: 'Evidence type', conclusionType: 'Conclusion type',
    vulnerability: 'Primary vulnerability or inference focus'
  };

  const dimensionOptions = {
    questionType: ['Flaw','Parallel Flaw','Necessary Assumption','Sufficient Assumption','Weaken','Strengthen','Resolve Paradox','Must Be True','Inference EXCEPT','Must Be False / EXCEPT','Main Conclusion','Role of Statement','Method of Reasoning','Principle Justify','Principle Application','Principle EXCEPT','Parallel Principle','Parallel Reasoning','Point of Agreement','Point of Disagreement','Complete the Argument'],
    logicalForce: ['Deductive','Inductive','Abductive','Mixed'],
    supportStructure: ['Linked','Convergent/Parallel','Serial','Hybrid'],
    reasoningFamily: ['Causal','Comparative','Conditional','Categorical','Analogical','Statistical','Generalization','Principle application','Definition/classification','Authority/source','Formal logic','Explanatory','Predictive','Evaluative','Practical reasoning','Relational/ordering'],
    evidenceType: ['Observational','Experimental','Statistical','Testimonial/authority','Analogy','Example/case','Conditional rules','Definition/principle','Historical record','Textual facts','Scientific facts','Hypothetical','Dialogue/claims'],
    conclusionType: ['Descriptive','Causal','Comparative','Evaluative','Predictive','Prescriptive','Explanatory','Classificatory','Conditional'],
    vulnerability: ['Alternative cause / confounding','Selection bias / non-comparable groups','Correlation versus causation','Causal direction reversed','Unrepresentative sample / hasty generalization','Necessary versus sufficient condition','Faulty analogy','Composition / division','Source attack / ad hominem','Absence of evidence','Overlooked possibility','Scope shift / overgeneralization','Intent versus consequence','False dilemma','Measurement mismatch','Timing / prediction gap','Value or principle bridge','Relevance gap','Self-reference / contradiction','No principal flaw; derive the supported inference','No principal flaw; identify the argument structure','No principal flaw; apply the stated rule','No principal flaw; resolve the discrepancy']
  };

  const whyQuestion = {
    'Flaw':'The task is to identify the precise defect in the stimulus reasoning.',
    'Parallel Flaw':'The task is to match both the original conclusion pattern and its logical defect.',
    'Necessary Assumption':'The credited statement must be required; negating it would damage the argument.',
    'Sufficient Assumption':'The credited statement supplies enough missing support to make the conclusion follow.',
    'Weaken':'The credited statement reduces the support the premises provide for the conclusion.',
    'Strengthen':'The credited statement increases the support the premises provide for the conclusion.',
    'Resolve Paradox':'The credited statement explains how the apparently conflicting facts can both be true.',
    'Must Be True':'The credited statement is the inference best supported by the supplied information.',
    'Inference EXCEPT':'Four choices follow from the rules; the credited choice is the one not forced by them.',
    'Must Be False / EXCEPT':'The task tests which option cannot coexist with all of the supplied information.',
    'Main Conclusion':'The task is to distinguish the author’s ultimate claim from premises and intermediate claims.',
    'Role of Statement':'The task asks how the identified proposition functions inside the argument.',
    'Method of Reasoning':'The task asks for an abstract description of the move from premises to conclusion.',
    'Principle Justify':'The credited principle bridges the stated facts to the argument’s judgment or recommendation.',
    'Principle Application':'The credited case instantiates the rule or definition expressed in the stimulus.',
    'Principle EXCEPT':'All but one choice illustrate a generalization supported by the described cases.',
    'Parallel Principle':'The credited argument applies the same practical rule in a new setting.',
    'Parallel Reasoning':'The credited argument reproduces the original logical form rather than merely its subject matter.',
    'Point of Agreement':'The credited statement is accepted, expressly or implicitly, by both speakers.',
    'Point of Disagreement':'The speakers take opposing positions on the credited proposition.',
    'Complete the Argument':'The credited completion supplies the fact that makes the stated conclusion most strongly supported.'
  };
  const whyForce = {
    Deductive:'The reasoning depends on what must follow if the rules or premises are accepted.',
    Inductive:'The premises make the conclusion more likely but do not guarantee it.',
    Abductive:'The reasoning seeks the explanation that best reconciles the observed facts.',
    Mixed:'The stimulus combines a rule-based step with a probability or explanatory step.'
  };
  const whySupport = {
    Linked:'The central premises must work together; neither supplies the intended support alone.',
    'Convergent/Parallel':'Separate considerations independently point toward the same conclusion.',
    Serial:'An intermediate conclusion becomes support for the argument’s final conclusion.',
    Hybrid:'The stimulus combines linked premises with either parallel support or an intermediate conclusion.'
  };
  const whyFamily = {
    Causal:'The reasoning attributes, tests, predicts, or explains a cause-and-effect relationship.',
    Comparative:'The reasoning evaluates two groups, methods, conditions, or outcomes against one another.',
    Conditional:'The reasoning turns on if–then, only-if, necessary, or sufficient relationships.',
    Categorical:'The reasoning relates classes by inclusion, exclusion, or overlap.',
    Analogical:'The reasoning transfers a judgment or expectation between allegedly similar cases.',
    Statistical:'The reasoning relies on frequencies, proportions, samples, or comparative rates.',
    Generalization:'The reasoning moves from cases or a subgroup to a broader claim.',
    'Principle application':'The reasoning applies or seeks a general rule connecting the facts to a judgment.',
    'Definition/classification':'The reasoning applies a definition or decides what category something belongs to.',
    'Authority/source':'The credibility or reliability of a speaker, source, or record is central.',
    'Formal logic':'The reasoning is governed by an abstract valid or invalid logical form.',
    Explanatory:'The reasoning offers or evaluates an explanation of an observed phenomenon.',
    Predictive:'The reasoning projects from present or past information to an expected outcome.',
    Evaluative:'The conclusion assesses merit, effectiveness, rationality, morality, or quality.',
    'Practical reasoning':'The reasoning recommends an action by connecting means, risks, costs, or goals.',
    'Relational/ordering':'The inference depends on relationships, ordering, roles, or structured constraints.'
  };
  const whyEvidence = {
    Observational:'The evidence reports what occurred without controlled assignment of relevant conditions.',
    Experimental:'The evidence comes from a study that deliberately varies or compares conditions.',
    Statistical:'The evidence consists of rates, frequencies, quantities, or group-level patterns.',
    'Testimonial/authority':'The stimulus relies on a person, publication, expert, or institutional assertion.',
    Analogy:'The evidentiary move depends on similarity between two cases.',
    'Example/case':'A particular case or set of cases is used to support a broader point.',
    'Conditional rules':'The supplied evidence includes necessary, sufficient, or if–then constraints.',
    'Definition/principle':'A definition, norm, or general rule supplies the governing standard.',
    'Historical record':'The evidence concerns events, practices, or trends over time.',
    'Textual facts':'The inference is drawn from propositions supplied directly in the passage.',
    'Scientific facts':'The evidence reports scientific mechanisms, findings, or natural properties.',
    Hypothetical:'An imagined case is used to test or support the reasoning.',
    'Dialogue/claims':'The evidence consists of positions exchanged by two or more speakers.'
  };
  const whyConclusion = {
    Descriptive:'The conclusion states what is true or most likely true about the facts.',
    Causal:'The conclusion says that one condition produces, prevents, or explains another.',
    Comparative:'The conclusion ranks or contrasts two alternatives, groups, or outcomes.',
    Evaluative:'The conclusion judges quality, effectiveness, rationality, fairness, or merit.',
    Predictive:'The conclusion states what is likely to happen later or under stated conditions.',
    Prescriptive:'The conclusion recommends, requires, or forbids an action.',
    Explanatory:'The conclusion identifies why an observed event or pattern occurred.',
    Classificatory:'The conclusion places something inside or outside a category.',
    Conditional:'The conclusion states a relationship that holds only under specified conditions.'
  };
  const describe = (values, map) => values.map(value => map[value]).filter(Boolean).join(' ');
  const arr = value => Array.isArray(value) ? value : [value];
  function make(questionType, logicalForce, supportStructure, reasoningFamily, evidenceType, conclusionType, vulnerability, focus) {
    const families=arr(reasoningFamily), evidence=arr(evidenceType), conclusions=arr(conclusionType);
    return {
      questionType:{answers:arr(questionType),explanation:whyQuestion[questionType]},
      logicalForce:{answers:arr(logicalForce),explanation:whyForce[logicalForce]},
      supportStructure:{answers:arr(supportStructure),explanation:whySupport[supportStructure]},
      reasoningFamily:{answers:families,explanation:describe(families,whyFamily)},
      evidenceType:{answers:evidence,explanation:describe(evidence,whyEvidence)},
      conclusionType:{answers:conclusions,explanation:describe(conclusions,whyConclusion)},
      vulnerability:{answers:arr(vulnerability),explanation:focus}
    };
  }

  const rows = [
    ['preptest55-s1-q1','Parallel Flaw','Inductive','Linked',['Authority/source','Evaluative'],['Example/case','Testimonial/authority'],'Evaluative','Source attack / ad hominem','The response attacks the critic for similar errors instead of addressing whether the criticism itself is correct.'],
    ['preptest55-s1-q2','Necessary Assumption','Inductive','Linked',['Comparative','Practical reasoning'],['Observational','Textual facts'],'Prescriptive','Value or principle bridge','The recommendation requires plumper beans to improve the dish enough to matter when quality is prioritized.'],
    ['preptest55-s1-q3','Method of Reasoning','Inductive','Linked',['Analogical','Evaluative'],['Analogy','Example/case'],'Evaluative','No principal flaw; identify the argument structure','The argument condemns direct-mail waste by comparing it with equivalent waste that would be judged unconscionable elsewhere.'],
    ['preptest55-s1-q4','Sufficient Assumption','Inductive','Linked',['Causal','Comparative'],['Observational','Textual facts'],'Descriptive','Relevance gap','The missing bridge is that filtration efficiency materially affects cleaning performance, so motor power alone cannot predict it.'],
    ['preptest55-s1-q5','Must Be True','Inductive','Convergent/Parallel',['Causal','Explanatory'],['Scientific facts','Historical record'],'Descriptive','No principal flaw; derive the supported inference','The passage expressly gives food-gathering as an advantage that bipedalism would have conferred even in forests.'],
    ['preptest55-s1-q6','Principle Justify','Inductive','Linked',['Principle application','Practical reasoning'],['Definition/principle','Hypothetical'],'Prescriptive','Value or principle bridge','The needed rule permits instruction only when students can meet the cognitive challenge without being driven away from the subject.'],
    ['preptest55-s1-q7','Weaken','Inductive','Linked',['Causal','Statistical'],['Historical record','Statistical'],'Causal','Alternative cause / confounding','Technological changes could have reduced injuries independently of the workplace-safety legislation.'],
    ['preptest55-s1-q8','Must Be True','Inductive','Convergent/Parallel',['Predictive','Practical reasoning'],['Testimonial/authority','Historical record'],'Descriptive','No principal flaw; derive the supported inference','The economist’s claims directly support that restoring the former crop would benefit farmers and the broader economy.'],
    ['preptest55-s1-q9','Weaken','Inductive','Linked',['Causal','Predictive'],['Observational','Scientific facts'],'Predictive','Timing / prediction gap','If the electrical change occurs at highly variable intervals before earthquakes, it cannot tell officials exactly when to evacuate.'],
    ['preptest55-s1-q10','Must Be True','Inductive','Serial',['Comparative','Practical reasoning'],['Historical record','Example/case'],'Descriptive','No principal flaw; derive the supported inference','The fax example supports limited cooperation among competitors when compatibility determines every product’s usefulness.'],
    ['preptest55-s1-q11','Principle Application','Inductive','Linked',['Analogical','Principle application'],['Analogy','Experimental'],'Evaluative','No principal flaw; apply the stated rule','The matching case embeds criticism of one person within a broader cooperative effort, reducing defensiveness and improving results.'],
    ['preptest55-s1-q12','Necessary Assumption','Inductive','Serial',['Conditional','Generalization'],['Textual facts','Conditional rules'],'Evaluative','Relevance gap','The conclusion needs focusing on the author to prevent the emotional engagement required for a highest-quality novel.'],
    ['preptest55-s1-q13','Resolve Paradox','Abductive','Linked',['Causal','Statistical'],['Statistical','Testimonial/authority'],'Explanatory','No principal flaw; resolve the discrepancy','Advertisers can rationally target younger viewers if they believe older consumers spend more but rarely change established buying habits.'],
    ['preptest55-s1-q14','Flaw','Inductive','Convergent/Parallel',['Evaluative','Practical reasoning'],['Hypothetical','Textual facts'],'Prescriptive','Value or principle bridge','The moralist counts the costs of acquiring a taste but ignores the possible benefits after the taste is acquired.'],
    ['preptest55-s1-q15','Must Be True','Deductive','Linked',['Conditional','Statistical'],['Conditional rules','Textual facts'],'Descriptive','No principal flaw; derive the supported inference','Readings occur almost every Wednesday and every reading day has half-priced coffee, so most Wednesdays have the discount.'],
    ['preptest55-s1-q16','Principle Application','Deductive','Linked',['Definition/classification','Formal logic'],['Definition/principle','Example/case'],'Classificatory','No principal flaw; apply the stated rule','Ellis acts from a specific motivation, so the philosopher’s definition classifies the action as intentional despite failure.'],
    ['preptest55-s1-q17','Necessary Assumption','Inductive','Linked',['Analogical','Definition/classification'],['Analogy','Example/case'],'Descriptive','Faulty analogy','The analogy works only if repeatedly using and studying the fruit already amounts to having some idea of what it is.'],
    ['preptest55-s1-q18','Main Conclusion','Inductive','Serial',['Evaluative','Definition/classification'],['Textual facts','Definition/principle'],'Evaluative','No principal flaw; identify the argument structure','The discussion distinguishes ordinary criticism from premature judgment to defend the wisdom of avoiding judgmentalness.'],
    ['preptest55-s1-q19','Role of Statement','Inductive','Serial',['Evaluative','Comparative'],['Example/case','Textual facts'],['Comparative','Evaluative'],'No principal flaw; identify the argument structure','The claim is qualified by the conclusion that superiority must be assessed relative to the artist’s purposes.'],
    ['preptest55-s1-q20','Flaw','Inductive','Linked',['Causal','Generalization'],['Historical record','Scientific facts'],'Causal','Absence of evidence','Failure to demonstrate mammalian parthenogenesis does not establish that chromosomes make it impossible.'],
    ['preptest55-s1-q21','Principle Justify','Deductive','Serial',['Conditional','Practical reasoning'],['Conditional rules','Textual facts'],'Prescriptive','Value or principle bridge','The recommendation requires a rule that anyone valuing a show should take an action necessary to keep it from cancellation.'],
    ['preptest55-s1-q22','Weaken','Inductive','Serial',['Causal','Statistical'],['Observational','Statistical'],'Causal','Causal direction reversed','A physiological condition could cause both high blood pressure and irritability, reversing or confounding the proposed psychological cause.'],
    ['preptest55-s1-q23','Strengthen','Inductive','Linked',['Generalization','Predictive'],['Example/case','Statistical'],'Predictive','Unrepresentative sample / hasty generalization','Evidence that most users print longer reading material makes the classroom case more representative of computer-delivered books generally.'],
    ['preptest55-s1-q24','Flaw','Inductive','Linked',['Causal','Statistical'],['Observational','Statistical'],['Causal','Predictive'],'Correlation versus causation','The observed traits may occur among people who lose no weight, so the diet features do not guarantee that they caused weight loss.'],
    ['preptest55-s1-q25','Inference EXCEPT','Deductive','Linked',['Categorical','Formal logic'],['Conditional rules','Textual facts'],'Descriptive','No principal flaw; derive the supported inference','The credited choice reverses the stated requirement: influence is necessary for greatness, not sufficient for originality or greatness.'],

    ['preptest55-s3-q1','Resolve Paradox','Abductive','Linked','Explanatory',['Historical record','Textual facts'],'Explanatory','No principal flaw; resolve the discrepancy','Socrates’s views and interests could have changed between the early portrayal and the later portrayals.'],
    ['preptest55-s3-q2','Flaw','Inductive','Linked',['Conditional','Evaluative'],['Textual facts','Dialogue/claims'],'Evaluative','Necessary versus sufficient condition','Failing to praise the foundation does not establish that the work contains material harmful to its reputation.'],
    ['preptest55-s3-q3','Complete the Argument','Inductive','Linked',['Causal','Comparative'],['Textual facts','Statistical'],'Causal','Value or principle bridge','The completion distinguishes immediate social pressure from health harms that are generally not immediate when successful quitting occurs.'],
    ['preptest55-s3-q4','Weaken','Inductive','Linked',['Causal','Practical reasoning'],['Dialogue/claims','Hypothetical'],'Prescriptive','Overlooked possibility','Reducing client loads could improve working conditions and itself solve the asserted recruiting obstacle.'],
    ['preptest55-s3-q5','Must Be True','Deductive','Linked',['Causal','Definition/classification'],['Scientific facts','Textual facts'],'Descriptive','No principal flaw; derive the supported inference','Because the tentacles detect electric fields from suitable prey and worms and insects are named prey, both produce detectable fields.'],
    ['preptest55-s3-q6','Principle EXCEPT','Inductive','Hybrid',['Causal','Generalization'],['Example/case','Observational'],'Descriptive','No principal flaw; derive the supported inference','The cases show reinforcement of intended behavior, not an unintended influence contrary to the child’s goal.'],
    ['preptest55-s3-q7','Role of Statement','Inductive','Serial',['Causal','Analogical'],['Experimental','Scientific facts'],'Evaluative','No principal flaw; identify the argument structure','The rat result is acknowledged and then shown insufficient to establish safety for humans.'],
    ['preptest55-s3-q8','Necessary Assumption','Deductive','Linked',['Conditional','Practical reasoning'],['Hypothetical','Textual facts'],'Prescriptive','False dilemma','The manager considers only “most” or “few” customers, so the argument requires those possibilities to exhaust the demand levels.'],
    ['preptest55-s3-q9','Weaken','Inductive','Linked',['Causal','Comparative'],['Observational','Statistical'],['Causal','Comparative'],'Selection bias / non-comparable groups','People choosing pills may have had more severe insomnia before treatment, so the groups are not comparable at baseline.'],
    ['preptest55-s3-q10','Sufficient Assumption','Deductive','Linked',['Conditional','Principle application'],['Dialogue/claims','Definition/principle'],'Prescriptive','Value or principle bridge','A rule excluding testimony unless both parties are recognized makes the witness’s admitted failure sufficient for exclusion.'],
    ['preptest55-s3-q11','Flaw','Inductive','Linked',['Analogical','Causal'],['Scientific facts','Textual facts'],'Causal','Faulty analogy','Other species adapting without brain changes does not show that ice ages could not have affected human evolution differently.'],
    ['preptest55-s3-q12','Must Be True','Inductive','Linked',['Causal','Statistical'],['Historical record','Statistical'],'Descriptive','No principal flaw; derive the supported inference','Book titles and sales rose after television appeared, so television availability does not invariably reduce publication or sales.'],
    ['preptest55-s3-q13','Main Conclusion','Inductive','Serial',['Authority/source','Evaluative'],['Testimonial/authority','Scientific facts'],'Descriptive','No principal flaw; identify the argument structure','The research finding supports the botanist’s ultimate conclusion that the common danger belief is mistaken.'],
    ['preptest55-s3-q14','Strengthen','Inductive','Linked',['Statistical','Definition/classification'],['Historical record','Statistical'],'Classificatory','No principal flaw; derive the supported inference','If nondwellings usually used imported stone, the unusual quartz and granite make this building more likely to be a nondwelling.'],
    ['preptest55-s3-q15','Parallel Reasoning','Deductive','Serial',['Conditional','Formal logic'],['Conditional rules','Textual facts'],'Predictive','No principal flaw; identify the argument structure','Both arguments show that a required conjunction cannot occur because satisfying one required condition triggers the negation of another.'],
    ['preptest55-s3-q16','Must Be True','Inductive','Serial',['Causal','Statistical'],['Observational','Statistical'],'Comparative','No principal flaw; derive the supported inference','Universal coverage of rare threats and selective coverage of common threats leads attention-based estimates to overstate rare risks.'],
    ['preptest55-s3-q17','Principle Justify','Deductive','Linked',['Principle application','Evaluative'],['Definition/principle','Example/case'],'Prescriptive','Value or principle bridge','The governing rule converts a buyer’s reasonable assumption about included property into a seller’s duty to give notice.'],
    ['preptest55-s3-q18','Flaw','Inductive','Linked',['Analogical','Causal'],['Analogy','Example/case'],'Causal','Scope shift / overgeneralization','Structured play could improve cognition in ways other than creativity and resourcefulness, the limited outcomes addressed by the analogy.'],
    ['preptest55-s3-q19','Necessary Assumption','Inductive','Serial',['Conditional','Predictive'],['Definition/principle','Textual facts'],'Predictive','Overlooked possibility','Endless regulatory expansion requires recurring complaints about genuinely unanticipated problems rather than permanent completion.'],
    ['preptest55-s3-q20','Main Conclusion','Inductive','Linked',['Statistical','Generalization'],['Scientific facts','Statistical'],'Descriptive','No principal flaw; identify the argument structure','Bacterial diversity defeats the intermediate condition needed to generalize one type’s hibernation pattern to most types.'],
    ['preptest55-s3-q21','Sufficient Assumption','Deductive','Serial',['Conditional','Formal logic'],['Conditional rules','Textual facts'],'Predictive','Relevance gap','The missing rule links failure to complete every reading assignment with inability to earn a high course grade.'],
    ['preptest55-s3-q22','Weaken','Inductive','Linked',['Causal','Comparative'],['Experimental','Statistical'],'Causal','Measurement mismatch','The study measured body weight, while the conclusion concerns body fat; differing water retention could explain the weight difference.'],
    ['preptest55-s3-q23','Parallel Flaw','Inductive','Linked',['Analogical','Definition/classification'],['Analogy','Example/case'],'Classificatory','Necessary versus sufficient condition','Sharing a feature with computers does not establish that minds are computers, just as interdependence does not make communities organisms.'],
    ['preptest55-s3-q24','Necessary Assumption','Deductive','Serial',['Conditional','Evaluative'],['Definition/principle','Conditional rules'],'Evaluative','Relevance gap','The argument needs objective evaluation to depend on discussing aesthetic value, which in turn requires agreement about interpretation.'],
    ['preptest55-s3-q25','Flaw','Inductive','Linked',['Explanatory','Evaluative'],['Textual facts','Hypothetical'],'Evaluative','Relevance gap','Showing that one possible rationale for a belief is insufficient does not refute the belief itself or every other rationale.'],

    ['preptest56-s2-q1','Flaw','Inductive','Linked',['Statistical','Comparative'],['Observational','Statistical'],'Comparative','Selection bias / non-comparable groups','Daytime attacks are not comparable with nighttime attacks unless the very different numbers of exposed swimmers are considered.'],
    ['preptest56-s2-q2','Point of Agreement','Inductive','Linked',['Causal','Practical reasoning'],['Dialogue/claims','Textual facts'],'Prescriptive','No principal flaw; identify the argument structure','Both speakers presuppose that potential offenders can choose differently when incentives or opportunities change.'],
    ['preptest56-s2-q3','Weaken','Inductive','Linked',['Generalization','Predictive'],['Example/case','Historical record'],'Descriptive','Unrepresentative sample / hasty generalization','One president’s entry-level history does not establish advancement opportunities for ordinary unskilled workers, especially if managers are hired externally.'],
    ['preptest56-s2-q4','Necessary Assumption','Inductive','Serial',['Causal','Generalization'],['Scientific facts','Observational'],'Predictive','Overlooked possibility','Excluding only other yellow warblers leaves the conclusion unsupported unless no other bird competes for the same food.'],
    ['preptest56-s2-q5','Flaw','Inductive','Linked',['Analogical','Practical reasoning'],['Analogy','Dialogue/claims'],'Prescriptive','Faulty analogy','Chinh treats television producers like autonomous fine artists even though television is expressly made for a viewing market.'],
    ['preptest56-s2-q6','Necessary Assumption','Inductive','Linked',['Causal','Comparative'],['Scientific facts','Textual facts'],'Prescriptive','Relevance gap','The recommendation requires fresh produce to supply more protective potassium than canned or frozen produce.'],
    ['preptest56-s2-q7','Parallel Flaw','Inductive','Serial',['Causal','Evaluative'],['Example/case','Textual facts'],'Causal','Intent versus consequence','An intended action has an unintended result, but the argument incorrectly transfers intention from the action to that result.'],
    ['preptest56-s2-q8','Weaken','Inductive','Linked',['Causal','Explanatory'],['Scientific facts','Historical record'],'Causal','Alternative cause / confounding','A geological source north of the boulder would undermine the glacier’s asserted southward transportation route.'],
    ['preptest56-s2-q9','Role of Statement','Deductive','Linked',['Conditional','Formal logic'],['Dialogue/claims','Conditional rules'],'Prescriptive','No principal flaw; identify the argument structure','Craig accepts being lost, thereby denying Rifka’s implicit premise and reaching the opposite practical conclusion.'],
    ['preptest56-s2-q10','Sufficient Assumption','Deductive','Linked',['Categorical','Formal logic'],['Textual facts','Conditional rules'],'Classificatory','Relevance gap','If moral qualities stay fixed in satire and romance but must change in comedy and tragedy, the categories cannot overlap.'],
    ['preptest56-s2-q11','Method of Reasoning','Deductive','Serial',['Formal logic','Evaluative'],['Dialogue/claims','Conditional rules'],'Evaluative','Self-reference / contradiction','Frank applies Lance’s universal claim to itself and derives an exception that contradicts that same claim.'],
    ['preptest56-s2-q12','Flaw','Inductive','Linked',['Evaluative','Generalization'],['Statistical','Observational'],'Evaluative','Scope shift / overgeneralization','Failure to reach every isolated resident does not show that the subsidy failed to help many rural residents or achieve its purpose substantially.'],
    ['preptest56-s2-q13','Resolve Paradox','Abductive','Linked',['Causal','Statistical'],['Statistical','Observational'],'Explanatory','No principal flaw; resolve the discrepancy','Retirees may also associate Monday with demanding projects, producing Monday stress even without employment.'],
    ['preptest56-s2-q14','Strengthen','Inductive','Linked',['Causal','Statistical'],['Experimental','Statistical'],'Causal','Causal direction reversed','Evidence that overconfidence preceded earlier startup attempts supports overconfidence as a cause rather than a result of entrepreneurship.'],
    ['preptest56-s2-q15','Flaw','Deductive','Linked',['Conditional','Formal logic'],['Conditional rules','Textual facts'],'Predictive','Necessary versus sufficient condition','Director support is required for approval but is not enough to guarantee that Agnes’s proposal will be approved.'],
    ['preptest56-s2-q16','Principle Justify','Deductive','Serial',['Principle application','Evaluative'],['Definition/principle','Example/case'],['Evaluative','Prescriptive'],'Value or principle bridge','The principle makes it unethical to encourage conduct that risks damaging personal relationships.'],
    ['preptest56-s2-q17','Point of Disagreement','Inductive','Linked',['Principle application','Evaluative'],['Dialogue/claims','Definition/principle'],'Prescriptive','No principal flaw; identify the argument structure','Glen endorses cultivating virtue as law’s primary role, while Sara rejects the government judgment that role would require.'],
    ['preptest56-s2-q18','Parallel Principle','Inductive','Linked',['Analogical','Practical reasoning'],['Example/case','Analogy'],'Prescriptive','No principal flaw; apply the stated rule','Both arguments reject an immediate benefit when diverting resources now produces greater long-term cost.'],
    ['preptest56-s2-q19','Must Be True','Deductive','Linked',['Categorical','Formal logic'],['Textual facts','Conditional rules'],'Descriptive','No principal flaw; derive the supported inference','Some physics students take art, and no literature student takes physics, so those students take art without literature.'],
    ['preptest56-s2-q20','Necessary Assumption','Deductive','Linked',['Principle application','Evaluative'],['Definition/principle','Textual facts'],'Prescriptive','Value or principle bridge','The recommendation needs a rule forbidding therapists from using a format that makes high-quality help unlikely.'],
    ['preptest56-s2-q21','Point of Disagreement','Inductive','Linked',['Evaluative','Principle application'],['Dialogue/claims','Definition/principle'],'Evaluative','No principal flaw; identify the argument structure','Tania denies that good criticism can be unbiased, while Monique says the best critics shed their biases.'],
    ['preptest56-s2-q22','Resolve Paradox','Abductive','Linked',['Explanatory','Definition/classification'],['Textual facts','Example/case'],'Explanatory','No principal flaw; resolve the discrepancy','Dissents can pursue literary expression because, unlike majority decisions, they do not substantially determine the law.'],
    ['preptest56-s2-q23','Must Be True','Deductive','Serial',['Conditional','Causal'],['Conditional rules','Scientific facts'],'Predictive','No principal flaw; derive the supported inference','If preservation ensures survival but extinction occurs without conservation intervention, intervention is necessary to secure the habitat.'],
    ['preptest56-s2-q24','Strengthen','Inductive','Serial',['Statistical','Generalization'],['Historical record','Statistical'],'Descriptive','No principal flaw; derive the supported inference','If most seals were attached to documents opened in the period, most would have been recast, making surviving seals a small fraction of originals.'],
    ['preptest56-s2-q25','Role of Statement','Inductive','Serial',['Causal','Practical reasoning'],['Scientific facts','Textual facts'],'Evaluative','No principal flaw; identify the argument structure','The increasing insecticide requirement is explained by resistance and directly supports the conclusion that use is counterproductive.'],

    ['preptest56-s3-q1','Flaw','Inductive','Linked',['Authority/source','Evaluative'],['Testimonial/authority','Example/case'],'Descriptive','Source attack / ad hominem','Pliny’s false claims on other subjects do not establish that his independently testable rainbow claim is false.'],
    ['preptest56-s3-q2','Must Be True','Inductive','Convergent/Parallel',['Comparative','Predictive'],['Testimonial/authority','Textual facts'],['Comparative','Predictive'],'No principal flaw; derive the supported inference','The shareholder contrasts proven operations with a volatile food industry, supporting greater loss risk there than in pharmaceuticals.'],
    ['preptest56-s3-q3','Principle Justify','Deductive','Linked',['Principle application','Evaluative'],['Dialogue/claims','Definition/principle'],'Prescriptive','Value or principle bridge','Once bias concerns are answered, a principle making expertise the primary qualification justifies excluding the inexperienced judge.'],
    ['preptest56-s3-q4','Flaw','Inductive','Linked',['Causal','Definition/classification'],['Experimental','Textual facts'],'Causal','Composition / division','Ingredients that are ineffective separately may interact effectively when combined in the complete product.'],
    ['preptest56-s3-q5','Main Conclusion','Inductive','Convergent/Parallel',['Practical reasoning','Causal'],['Scientific facts','Hypothetical'],'Prescriptive','No principal flaw; identify the argument structure','The possible soil depletion and attraction of other pests support the ultimate recommendation to be cautious about the weed practice.'],
    ['preptest56-s3-q6','Method of Reasoning','Inductive','Linked',['Analogical','Predictive'],['Analogy','Observational'],'Predictive','No principal flaw; identify the argument structure','The executive uses directly measured website response to estimate response to analogous print advertisements where direct evidence is unavailable.'],
    ['preptest56-s3-q7','Resolve Paradox','Abductive','Linked',['Causal','Explanatory'],['Historical record','Observational'],'Explanatory','No principal flaw; resolve the discrepancy','Coyotes may have protected plover indirectly by suppressing wild cats that preyed heavily on the birds.'],
    ['preptest56-s3-q8','Strengthen','Inductive','Serial',['Causal','Practical reasoning'],['Textual facts','Statistical'],'Predictive','Relevance gap','If morale is normally the dominant factor in these decisions, the smaller morale cost of layoffs predicts that companies will choose layoffs.'],
    ['preptest56-s3-q9','Necessary Assumption','Inductive','Serial',['Comparative','Evaluative'],['Historical record','Textual facts'],'Evaluative','Value or principle bridge','Calling the reduced growth in variety detrimental assumes consumers would benefit from more readily available variety.'],
    ['preptest56-s3-q10','Flaw','Inductive','Linked',['Comparative','Evaluative'],['Statistical','Observational'],'Evaluative','Relevance gap','Equal merchandise sales refute low popularity only if the comparison series are themselves popularly appealing.'],
    ['preptest56-s3-q11','Must Be True','Inductive','Linked',['Causal','Comparative'],['Scientific facts','Historical record'],'Comparative','No principal flaw; derive the supported inference','Older sunscreens blocked sunburn-causing UV-B but not wrinkle-causing UV-A, so users then lacked a wrinkle advantage from sunscreen.'],
    ['preptest56-s3-q12','Principle Justify','Deductive','Serial',['Principle application','Generalization'],['Scientific facts','Definition/principle'],'Prescriptive','Scope shift / overgeneralization','The recommendation from competitive sports to all sports needs a rule extending avoidance from a risky subset to the entire activity type.'],
    ['preptest56-s3-q13','Strengthen','Inductive','Linked',['Causal','Definition/classification'],['Scientific facts','Observational'],'Classificatory','Relevance gap','Following the more heavily marked food-return routes would show that pheromone strength actually conveys food-location information to other caterpillars.'],
    ['preptest56-s3-q14','Parallel Flaw','Inductive','Linked',['Causal','Generalization'],['Example/case','Textual facts'],'Predictive','Necessary versus sufficient condition','A factor that often helps produce success is treated as necessary, so its absence is wrongly used to predict failure.'],
    ['preptest56-s3-q15','Must Be True','Inductive','Serial',['Causal','Generalization'],['Historical record','Textual facts'],'Causal','No principal flaw; derive the supported inference','The new emphasis obscures broad parallels, and the passage explicitly says this has reduced our ability to learn from history.'],
    ['preptest56-s3-q16','Sufficient Assumption','Deductive','Serial',['Conditional','Formal logic'],['Conditional rules','Definition/principle'],'Evaluative','Relevance gap','Adding that isolated people cannot be happy completes the chain from lack of trust to lack of happiness.'],
    ['preptest56-s3-q17','Flaw','Inductive','Linked',['Causal','Statistical'],['Historical record','Observational'],'Causal','Correlation versus causation','The one surviving epic is musical, but that correlation does not establish musical performance as the main cause of survival.'],
    ['preptest56-s3-q18','Necessary Assumption','Inductive','Serial',['Causal','Predictive'],['Textual facts','Observational'],'Predictive','Relevance gap','The proposal needs emotional connection to affect how much potential donors contribute.'],
    ['preptest56-s3-q19','Main Conclusion','Inductive','Serial',['Analogical','Evaluative'],['Hypothetical','Dialogue/claims'],'Evaluative','No principal flaw; identify the argument structure','The tablet comparison and value ordering are intermediate support for Leslie’s ultimate judgment that the treasure quest is irrational.'],
    ['preptest56-s3-q20','Weaken','Inductive','Linked',['Statistical','Generalization'],['Experimental','Statistical'],'Evaluative','Scope shift / overgeneralization','A lower heart-disease rate does not show greater overall health if high vitamin C reduces resistance to other common diseases.'],
    ['preptest56-s3-q21','Flaw','Inductive','Serial',['Causal','Explanatory'],['Historical record','Textual facts'],'Explanatory','Relevance gap','Popularity beginning in 1995 may explain later spread but does not explain what caused the initial revival that George asked about.'],
    ['preptest56-s3-q22','Must Be False / EXCEPT','Deductive','Linked',['Conditional','Categorical'],['Textual facts','Conditional rules'],'Descriptive','No principal flaw; derive the supported inference','The credited option conflicts with the requirement that different environments present unique daily challenges.'],
    ['preptest56-s3-q23','Principle Application','Deductive','Linked',['Conditional','Definition/classification'],['Definition/principle','Example/case'],'Classificatory','No principal flaw; apply the stated rule','Still air plus high humidity satisfies the oppressive rule even though the temperature later drops below the threshold.'],
    ['preptest56-s3-q24','Parallel Reasoning','Inductive','Serial',['Predictive','Generalization'],['Historical record','Example/case'],'Predictive','Timing / prediction gap','Both arguments project a repeated past pattern into the next case without a change that would defeat the trend.'],
    ['preptest56-s3-q25','Necessary Assumption','Deductive','Linked',['Conditional','Categorical'],['Textual facts','Definition/principle'],'Descriptive','Relevance gap','The chef can rely on the market-raised premise only if the mussels being used actually came from a seafood market.']
  ];

  const byQuestionId = Object.fromEntries(rows.map(([id, ...args]) => [id, make(...args)]));
  return { byQuestionId, dimensionLabels, dimensionOptions };
});

