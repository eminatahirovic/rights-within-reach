# RIGHTS WITHIN REACH test report

| ID | Category | Test | Expected | Actual | Result |
|---|---|---|---|---|---|
| T01 | positive | Two parents, two children, no work, low income | eligible: BR-CA, BR-HEAT | eligible: BR-CA, BR-HEAT; uncertain: -; conflicts: - | PASS |
| T02 | positive | Older person living alone, uninsured | eligible: BR-HEAT, BR-HI, BR-SA | eligible: BR-HEAT, BR-HI, BR-SA; uncertain: -; conflicts: - | PASS |
| T03 | positive | Working family, one member needs care | eligible: BR-CARE; amounts: {"BR-CARE":120} | eligible: BR-CARE; uncertain: -; conflicts: -; amounts: {"BR-CARE":120} | PASS |
| T04 | existing | New baby and job loss; already receives child allowance | eligible: BR-EMG, BR-HEAT, BR-MAT, BR-SA; conflicts: BR-MAT|BR-SA | eligible: BR-EMG, BR-HEAT, BR-MAT, BR-SA; uncertain: -; conflicts: BR-MAT|BR-SA | PASS |
| T05 | negative | Single earner above all thresholds | eligible: - | eligible: -; uncertain: -; conflicts: - | PASS |
| T06 | composition | Single parent after separation (separation is not an emergency trigger) | eligible: VA-CA, VA-HEAT; amounts: {"VA-CA":80} | eligible: VA-CA, VA-HEAT; uncertain: -; conflicts: -; amounts: {"VA-CA":80} | PASS |
| T07 | positive | Couple, serious illness, uninsured, care needs | eligible: VA-CARE, VA-EMG, VA-HEAT, VA-HI, VA-SA | eligible: VA-CARE, VA-EMG, VA-HEAT, VA-HI, VA-SA; uncertain: -; conflicts: - | PASS |
| T08 | composition | Working family with three children (per-child amount) | eligible: VA-CA, VA-HEAT; amounts: {"VA-CA":120} | eligible: VA-CA, VA-HEAT; uncertain: -; conflicts: -; amounts: {"VA-CA":120} | PASS |
| T09 | negative | Young person leaving care (no specific entitlement in the synthetic set) | eligible: VA-HEAT, VA-HI | eligible: VA-HEAT, VA-HI; uncertain: -; conflicts: - | PASS |
| T10 | existing | New baby; already receives assistance and child allowance | eligible: VA-HEAT, VA-MAT; conflicts: VA-MAT|VA-SA | eligible: VA-HEAT, VA-MAT; uncertain: -; conflicts: VA-MAT|VA-SA | PASS |
| T11 | positive | Family of four after job loss, just above the assistance limit | eligible: BR-CA, BR-EMG, BR-HEAT; amounts: {"BR-CA":100} | eligible: BR-CA, BR-EMG, BR-HEAT; uncertain: -; conflicts: -; amounts: {"BR-CA":100} | PASS |
| T12 | negative | Widowed pensioner above thresholds | eligible: - | eligible: -; uncertain: -; conflicts: - | PASS |
| T13 | positive | Working couple, one member needs care | eligible: BR-CARE | eligible: BR-CARE; uncertain: -; conflicts: - | PASS |
| T14 | composition | Three adults and one child, uninsured | eligible: BR-CA, BR-HEAT, BR-HI | eligible: BR-CA, BR-HEAT, BR-HI; uncertain: -; conflicts: - | PASS |
| T15 | existing | Single mother with newborn; already gets heating support | eligible: BR-CA, BR-MAT, BR-SA; conflicts: BR-MAT|BR-SA | eligible: BR-CA, BR-MAT, BR-SA; uncertain: -; conflicts: BR-MAT|BR-SA | PASS |
| T16 | boundary | Income exactly at the assistance threshold (250) | eligible: BR-HEAT, BR-SA | eligible: BR-HEAT, BR-SA; uncertain: -; conflicts: - | PASS |
| T17 | missing | Income not known | eligible: -; uncertain: BR-HEAT, BR-SA | eligible: -; uncertain: BR-HEAT, BR-SA; conflicts: - | PASS |
| T18 | missing | Employment status not known | eligible: VA-HEAT; uncertain: VA-SA | eligible: VA-HEAT; uncertain: VA-SA; conflicts: - | PASS |
| T19 | missing | Health insurance status not known | eligible: -; uncertain: BR-HI | eligible: -; uncertain: BR-HI; conflicts: - | PASS |
| T20 | invalid | Negative income is rejected | errors: income | errors: income | PASS |
| T21 | invalid | Zero adults is rejected | errors: adults | errors: adults | PASS |
| T22 | invalid | Unknown municipality code is rejected | errors: jur | errors: jur | PASS |
| T23 | conflict | Eligible for two mutually exclusive benefits | eligible: BR-CA, BR-HEAT, BR-MAT, BR-SA; conflicts: BR-MAT|BR-SA | eligible: BR-CA, BR-HEAT, BR-MAT, BR-SA; uncertain: -; conflicts: BR-MAT|BR-SA | PASS |
| T24 | conflict | New benefit conflicts with one already received | eligible: BR-CA, BR-HEAT, BR-SA; conflicts: BR-MAT|BR-SA | eligible: BR-CA, BR-HEAT, BR-SA; uncertain: -; conflicts: BR-MAT|BR-SA | PASS |
| T25 | boundary | Income one mark above the assistance threshold (251) | eligible: BR-HEAT | eligible: BR-HEAT; uncertain: -; conflicts: - | PASS |
| T26 | boundary | Per capita income exactly at the child allowance threshold (300) | eligible: VA-CA; amounts: {"VA-CA":40} | eligible: VA-CA; uncertain: -; conflicts: -; amounts: {"VA-CA":40} | PASS |
| T27 | boundary | Equivalised income exactly at the heating threshold (400) | eligible: BR-HEAT | eligible: BR-HEAT; uncertain: -; conflicts: - | PASS |
| T28 | jurisdiction | Same household in Vareš (assistance limit 230) | eligible: VA-CA, VA-HEAT | eligible: VA-CA, VA-HEAT; uncertain: -; conflicts: - | PASS |
| T29 | jurisdiction | Same household in Breza (assistance limit 250) | eligible: BR-CA, BR-HEAT, BR-SA | eligible: BR-CA, BR-HEAT, BR-SA; uncertain: -; conflicts: - | PASS |
| T30 | composition | Two members need care (per-individual amount) | eligible: BR-CARE; amounts: {"BR-CARE":240} | eligible: BR-CARE; uncertain: -; conflicts: -; amounts: {"BR-CARE":240} | PASS |
| T31 | composition | Large household: four adults, five children | eligible: BR-CA, BR-HEAT; amounts: {"BR-CA":250} | eligible: BR-CA, BR-HEAT; uncertain: -; conflicts: -; amounts: {"BR-CA":250} | PASS |
| T32 | dates | Screening date before the rules took effect | eligible: -; notInForce: 11 | eligible: -; uncertain: -; conflicts: -; notInForce: 11 | PASS |
| T33 | invalid | Income entered as text is rejected | errors: income | errors: income | PASS |
| T34 | missing | Number of members needing care not known | eligible: -; uncertain: VA-CARE | eligible: -; uncertain: VA-CARE; conflicts: - | PASS |
| T35 | environment | Household next to a mine, worried and already harmed by pollution | eligible: VA-ENVINFO, VA-ENVPART, VA-ENVREP | eligible: VA-ENVINFO, VA-ENVPART, VA-ENVREP; uncertain: -; conflicts: - | PASS |
| T36 | environment | Worried about pollution only | eligible: BR-ENVINFO | eligible: BR-ENVINFO; uncertain: -; conflicts: - | PASS |
| T37 | legal | Low-income person with a legal problem gets free legal aid | eligible: BR-HEAT, BR-LEGAL | eligible: BR-HEAT, BR-LEGAL; uncertain: -; conflicts: - | PASS |
| T38 | boundary | Legal aid: income one mark above the Vareš limit (381) | eligible: - | eligible: -; uncertain: -; conflicts: - | PASS |
| T39 | missing | Not known whether the household lives near a mine | eligible: -; uncertain: VA-ENVPART | eligible: -; uncertain: VA-ENVPART; conflicts: - | PASS |
| T40 | missing | Legal problem but income not known | eligible: -; uncertain: BR-HEAT, BR-LEGAL | eligible: -; uncertain: BR-HEAT, BR-LEGAL; conflicts: - | PASS |
| E01 | economics | T04 screening values: recurring vs one-off kept apart | monthlyRecurring: 280; annualRecurring: 3360; oneOff: 500; nonCash: 0; firstYear: 3860 | monthlyRecurring: 280; annualRecurring: 3360; oneOff: 500; nonCash: 0; firstYear: 3860 | PASS |
| E02 | economics | T07 screening values with a non-cash benefit | monthlyRecurring: 270; annualRecurring: 3240; oneOff: 400; nonCash: 1; firstYear: 3640 | monthlyRecurring: 270; annualRecurring: 3240; oneOff: 400; nonCash: 1; firstYear: 3640 | PASS |
| E03 | economics | Case economics: actual vs verified, net gain, poverty gap (one-off excluded from annualised income) | paidMonthly: 180; paidOneOff: 200; verMonthly: 280; netMonthly: 150; netAnnualRecurring: 1800; pctIncrease: 0.375; eqBefore: 222.22; eqAfter: 305.56; gapBefore: 304.29; gapAfter: 220.95 | paidMonthly: 180; paidOneOff: 200; verMonthly: 280; netMonthly: 150; netAnnualRecurring: 1800; pctIncrease: 0.38; eqBefore: 222.22; eqAfter: 305.56; gapBefore: 304.29; gapAfter: 220.95 | PASS |
| E04 | economics | Equivalence scales for 2 adults and 2 children | oecdm: 2.1; oecd: 2.7; sqrt: 2; pc: 4 | oecdm: 2.1; oecd: 2.7; sqrt: 2; pc: 4 | PASS |
| E05 | economics | Programme cost ratios and base-case scenario | perScreened: 118.75; perSuccessful: 395.83; perUSD: 2.11 | perScreened: 118.75; perSuccessful: 395.83; perUSD: 2.11 | PASS |
| W01 | workflow | Full path identified → payment verified; case stage reaches "Payment verified" | allOk: true; finalStage: paid; caseStage: paid | allOk: true; finalStage: paid; caseStage: paid | PASS |
| W02 | workflow | Skipping legal verification is refused | ok: false; error: invalid-transition:identified>apply | ok: false; error: invalid-transition:identified>apply | PASS |
| W03 | workflow | Journalism cannot view cases or act on them; economics cannot verify eligibility | journView: false; journPay: false; econVerify: false; lawVerify: true | journView: false; journPay: false; econVerify: false; lawVerify: true | PASS |
| W04 | workflow | Follow-up cannot close while a payment is pending | pending: false; done: true | pending: false; done: true | PASS |
| W05 | workflow | Payment needs an amount and evidence | noEvidence: evidence-required; noAmount: amount-required | noEvidence: evidence-required; noAmount: amount-required | PASS |
| W06 | legal | Synthetic record cannot jump to "Legally verified"; complete pending record can | fromSynthetic: true; completePending: 0 | fromSynthetic: true; completePending: 0 | PASS |

51/51 passed
