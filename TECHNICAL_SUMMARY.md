# RIGHTS WITHIN REACH – Technical Summary

Prototype version 3.0.0 · generated 2026-12-12 · pilot municipalities: Breza and Vareš (Zenica-Doboj Canton, Bosnia and Herzegovina)

Prepared for the Mozilla Foundation Fellowship 2027–2028 application. Every statement below describes the prototype as it exists. Planned functionality is listed separately and is not claimed as complete.

## 1. Prototype overview

A browser-based working prototype of a community-owned rights navigation service for two mining-affected municipalities. It covers social rights (assistance, child and family benefits, care, health insurance), free legal aid and environmental rights (access to environmental information, participation in public consultations on mines and permits, reporting pollution to the inspection).

Modules: **For residents** (plain-language answers in Bosnian or English, topic browsing, copyable document checklists, referral to a person, assisted mode for workers, larger text), **Household check** (screening and preliminary plan), **Digital Twin** (editable rules and legal verification workflow), **Clinic** (nine-stage case management), **Economics**, **Recovery Index** and **Institutions** dashboard. All rights data and all households are synthetic.

## 2. How AI is used

The For residents view has an AI answer layer: a resident's question is sent to a large language model together with the knowledge-base records for the chosen municipality. The model is instructed to answer only from those records, in plain language, never to decide eligibility, never to ask for personal data, and to point to a person for complex, urgent or out-of-scope questions. The answer names the records it used; the interface then shows those records as checklists. Voice input (dictation) and read-aloud are offered when the platform provides them. In this public demo the AI layer is switched off and the view uses keyword search over the knowledge base. Eligibility in the Household check is always computed by the rule engine, never by AI.

## 3. System architecture

- **Core library** (`core.js`, global `RU`): pure functions with no interface code: rights records, household validation and facts, three-valued rule evaluation, explanations, conflicts, amount bases, effective dates, legal status workflow, case workflow and permissions, economics, indicators, seeded demo data and the test suite. Runs unchanged in browsers and in Node.
- **Interface** (`ui.js`): plain JavaScript rendering escaped HTML per view; English and Bosnian; hash routing (#citizen, #engine, #twin, #clinic, #economics, #index, #institutions, #tests, #docs).
- **Page** (`index.html`): layout and styles; loads the two scripts. No build step, framework or package dependency.
- **Data layering**: built-in defaults plus per-record saved overrides; saved records are never promoted to "Legally verified" on load.

## 4. Data model

| Entity | Fields |
|---|---|
| Right (entitlement) | id, jur, code, domain (money / family / care / health / legal / env), name{en,bs}, legalBasis{en,bs}, rules{all[],any[]}, incomeThreshold, amount, amountBasis, frequency (monthly / one-off / non-cash), financing, institution, documents[], procedure[], appeal, conflictsWith[], effectiveFrom, effectiveTo, status, legalSource, article, verifiedDate, reviewer, statusLog[] |
| Rule condition | {f: field, op: lt / lte / gt / gte / eq / neq, v: number or boolean} |
| Household (synthetic) | jur, adults, children, income (null = unknown), careCount, employedAny, elderly, disabled, healthInsured, housing, legalIssue, envConcern, nearMining, pollutionHarm (each true / false / null = unknown), events{}, receiving[], barriers[] |
| Case | id, jur, created, hh, items[], conflicts[], assigned, deadline, tasks[], notes[], referrals[], follow-ups |

## 5. Existing functional capabilities (completed and tested)

- Resident view with plain-language AI answers grounded in the knowledge base (AI layer, off in the public demo), keyword search, six topic areas, copyable checklists, referral panel, assisted mode and larger text.
- Household questionnaire with "don't know" answers, input validation and a screening date, including legal and environmental questions.
- Three result categories: potentially eligible, uncertain (missing items named), not eligible (reason for every failed condition); plus not in force and already received.
- Conflicts between benefits; amounts per household, child or person.
- Rule builder and JSON import/export: rules, thresholds, amounts and dates change without code changes.
- Legal verification workflow: "Legally verified" requires an official source, article, effective date, verification date and reviewer; editing a verified rule moves it to "Requires updating".
- Nine-stage case workflow with document checklists, appeals, evidence, deadlines, tasks between disciplines and referrals.
- Economics, Recovery Index and institutional dashboard computed from case records; anonymised exports.
- 51 automated tests.

## 6. Rules methodology

Each right holds an "all" list and an optional "any" list of conditions on household facts. Evaluation is three-valued: true, false or unknown when a fact is missing. Any false "all" condition gives **not eligible**; otherwise any unknown gives **uncertain**; otherwise **eligible**. Every result is preliminary until legal verification.

Current rules (synthetic):

### Breza (Zenica-Doboj Canton, FBiH)

| ID | Entitlement | All of | Any of | Amount | Basis | Financing | Status |
|---|---|---|---|---|---|---|---|
| BR-SA | Cash social assistance | eqIncome lte 250; employedAny eq false | — | 180 BAM monthly | household | guaranteed | Synthetic demonstration data |
| BR-CA | Child allowance | children gte 1; pcIncome lte 350 | — | 50 BAM monthly | perChild | guaranteed | Synthetic demonstration data |
| BR-CARE | Care and assistance allowance | careCount gte 1 | — | 120 BAM monthly | perIndividual | guaranteed | Synthetic demonstration data |
| BR-HEAT | Heating and energy support | eqIncome lte 400 | — | 200 BAM one-off | household | capped | Synthetic demonstration data |
| BR-HI | Health insurance coverage | healthInsured eq false | — | non-cash | household | guaranteed | Synthetic demonstration data |
| BR-EMG | One-off emergency assistance | eqIncome lte 350 | jobLoss eq true; death eq true; illness eq true | 300 BAM one-off | household | capped | Synthetic demonstration data |
| BR-MAT | Maternity allowance for unemployed mothers | birth eq true; employedAny eq false | — | 100 BAM monthly | household | guaranteed | Synthetic demonstration data |
| BR-LEGAL | Free legal aid | legalIssue eq true; eqIncome lte 400 | — | non-cash | household | guaranteed | Synthetic demonstration data |
| BR-ENVINFO | Right to environmental information | envConcern eq true | — | non-cash | household | guaranteed | Synthetic demonstration data |
| BR-ENVPART | Take part in public consultations on mines and permits | nearMining eq true | — | non-cash | household | guaranteed | Synthetic demonstration data |
| BR-ENVREP | Report pollution and request an inspection | pollutionHarm eq true | — | non-cash | household | guaranteed | Synthetic demonstration data |

### Vareš (Zenica-Doboj Canton, FBiH)

| ID | Entitlement | All of | Any of | Amount | Basis | Financing | Status |
|---|---|---|---|---|---|---|---|
| VA-SA | Cash social assistance | eqIncome lte 230; employedAny eq false | — | 160 BAM monthly | household | capped | Synthetic demonstration data |
| VA-CA | Child allowance | children gte 1; pcIncome lte 300 | — | 40 BAM monthly | perChild | capped | Synthetic demonstration data |
| VA-CARE | Care and assistance allowance | careCount gte 1 | — | 110 BAM monthly | perIndividual | guaranteed | Synthetic demonstration data |
| VA-HEAT | Heating and energy support | eqIncome lte 380 | — | 150 BAM one-off | household | capped | Synthetic demonstration data |
| VA-HI | Health insurance coverage | healthInsured eq false | — | non-cash | household | guaranteed | Synthetic demonstration data |
| VA-EMG | One-off emergency assistance | eqIncome lte 320 | jobLoss eq true; death eq true; illness eq true | 250 BAM one-off | household | capped | Synthetic demonstration data |
| VA-MAT | Maternity allowance for unemployed mothers | birth eq true; employedAny eq false | — | 90 BAM monthly | household | capped | Synthetic demonstration data |
| VA-LEGAL | Free legal aid | legalIssue eq true; eqIncome lte 380 | — | non-cash | household | guaranteed | Synthetic demonstration data |
| VA-ENVINFO | Right to environmental information | envConcern eq true | — | non-cash | household | guaranteed | Synthetic demonstration data |
| VA-ENVPART | Take part in public consultations on mines and permits | nearMining eq true | — | non-cash | household | guaranteed | Synthetic demonstration data |
| VA-ENVREP | Report pollution and request an inspection | pollutionHarm eq true | — | non-cash | household | guaranteed | Synthetic demonstration data |

## 7. Screenshots

- For residents: plain-language answers, topics, document checklist and referral to a person: `screen-citizen.png`
- Household check: questionnaire with uncertain answers and live plan: `screen-engine.png`
- Digital Twin: rule builder and legal verification workflow: `screen-twin.png`
- Clinic: nine-stage case workflow, document checklist and tasks: `screen-clinic.png`
- Economics: potential vs verified vs paid, poverty gap: `screen-economics.png`
- Institutional dashboard: comparative indicators: `screen-institutions.png`
- Automated test report: `screen-tests.png`

## 8. Automated test results

Run 12/12/2026, 11:57:22 on the default database: **51 passed, 0 failed, 51 total.** Expected results are written by hand in the test definitions; they are not produced by the logic under test. Run `node run-tests.js` for the same suite outside the browser.

| ID | Test | Result |
|---|---|---|
| T01 | Two parents, two children, no work, low income | PASS |
| T02 | Older person living alone, uninsured | PASS |
| T03 | Working family, one member needs care | PASS |
| T04 | New baby and job loss; already receives child allowance | PASS |
| T05 | Single earner above all thresholds | PASS |
| T06 | Single parent after separation (separation is not an emergency trigger) | PASS |
| T07 | Couple, serious illness, uninsured, care needs | PASS |
| T08 | Working family with three children (per-child amount) | PASS |
| T09 | Young person leaving care (no specific entitlement in the synthetic set) | PASS |
| T10 | New baby; already receives assistance and child allowance | PASS |
| T11 | Family of four after job loss, just above the assistance limit | PASS |
| T12 | Widowed pensioner above thresholds | PASS |
| T13 | Working couple, one member needs care | PASS |
| T14 | Three adults and one child, uninsured | PASS |
| T15 | Single mother with newborn; already gets heating support | PASS |
| T16 | Income exactly at the assistance threshold (250) | PASS |
| T17 | Income not known | PASS |
| T18 | Employment status not known | PASS |
| T19 | Health insurance status not known | PASS |
| T20 | Negative income is rejected | PASS |
| T21 | Zero adults is rejected | PASS |
| T22 | Unknown municipality code is rejected | PASS |
| T23 | Eligible for two mutually exclusive benefits | PASS |
| T24 | New benefit conflicts with one already received | PASS |
| T25 | Income one mark above the assistance threshold (251) | PASS |
| T26 | Per capita income exactly at the child allowance threshold (300) | PASS |
| T27 | Equivalised income exactly at the heating threshold (400) | PASS |
| T28 | Same household in Vareš (assistance limit 230) | PASS |
| T29 | Same household in Breza (assistance limit 250) | PASS |
| T30 | Two members need care (per-individual amount) | PASS |
| T31 | Large household: four adults, five children | PASS |
| T32 | Screening date before the rules took effect | PASS |
| T33 | Income entered as text is rejected | PASS |
| T34 | Number of members needing care not known | PASS |
| T35 | Household next to a mine, worried and already harmed by pollution | PASS |
| T36 | Worried about pollution only | PASS |
| T37 | Low-income person with a legal problem gets free legal aid | PASS |
| T38 | Legal aid: income one mark above the Vareš limit (381) | PASS |
| T39 | Not known whether the household lives near a mine | PASS |
| T40 | Legal problem but income not known | PASS |
| E01 | T04 screening values: recurring vs one-off kept apart | PASS |
| E02 | T07 screening values with a non-cash benefit | PASS |
| E03 | Case economics: actual vs verified, net gain, poverty gap (one-off excluded from annualised income) | PASS |
| E04 | Equivalence scales for 2 adults and 2 children | PASS |
| E05 | Programme cost ratios and base-case scenario | PASS |
| W01 | Full path identified → payment verified; case stage reaches "Payment verified" | PASS |
| W02 | Skipping legal verification is refused | PASS |
| W03 | Journalism cannot view cases or act on them; economics cannot verify eligibility | PASS |
| W04 | Follow-up cannot close while a payment is pending | PASS |
| W05 | Payment needs an amount and evidence | PASS |
| W06 | Synthetic record cannot jump to "Legally verified"; complete pending record can | PASS |

## 9. Known limitations

- All legal bases, thresholds, amounts, documents, deadlines, institutions and conflict rules are synthetic. No record is legally verified.
- No real resident has used the tool yet; no field or usability testing has been done.
- AI answers have not yet been evaluated against lawyer-verified answers; the local-language test set is planned.
- Contacts for real institutions in Breza and Vareš are not yet entered.
- The case workflow uses payment-oriented stage names; for non-cash rights (legal aid, environmental rights) "paid" means "delivered".

## 10. Security and privacy

- No authentication, no server-side access control and no audit log; workspace roles are simulated.
- When the AI layer is on, a resident's question and the municipality's knowledge base are sent to an AI model. The interface asks residents not to type names, ID numbers or addresses. No household screening data are sent to AI.
- The prototype must not hold real personal data and says so on every page.

## 11. Source code and dependencies

Files: index.html (complete app), core.js, ui.js, entitlements.json, test-households.json, demo-cases.json, default-config.json, run-tests.js, README.md. Plain HTML, CSS and JavaScript (ES2018). No npm packages, no build step. Optional services (shared database, AI answers, dictation, read-aloud) are connected only when a hosting platform provides them; the page works without them. Tests: Node.js 16 or later.

## 12. Plan for the fellowship year

| Quarter | Technical work |
|---|---|
| Q1 Jun–Aug 2027 | Legal verification of the first procedures for Breza and Vareš with lawyers; co-design with residents; hosting on European infrastructure; privacy and safety rules; real contacts |
| Q2 Sep–Nov 2027 | Version 1: assisted mode for focal points, easy-read answers, voice input; local-language test set; first public accuracy audit of AI answers |
| Q3 Dec 2027–Feb 2028 | Community pilot with 100–150 residents; monthly accuracy log; up to eight procedures |
| Q4 Mar–May 2028 | Documented evaluation; open-source release of code, open rights dataset, test set and replication kit; handover to local partners |

## 13. Completed versus planned

**Completed in the prototype:** items in section 5.

**Planned, not yet implemented:** legal verification of real rights; real institution contacts; evaluation of AI answer accuracy and the open accuracy log; AI layer hosted on European infrastructure with a self-hosted or open model; authentication and server-side access control; audit trail; field and usability testing.
