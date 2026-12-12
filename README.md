# Rights Within Reach – working prototype

*Community-owned rights navigation for Breza and Vareš (Zenica-Doboj Canton, Bosnia and Herzegovina).*
Prototype for the Mozilla Foundation Fellowship 2027–2028 application.

**All rights data and all households are synthetic. Nothing here is legally verified. Do not enter real personal data.**

## What it does

- **For residents:** ask a question in your own words (Bosnian or English) or choose a topic: money and social assistance, children and family, care and disability, health insurance, free legal aid, or environment, mining and health. Each answer shows what may apply, what to bring (a checklist you can copy), where to go, the steps, and when to talk to a person. Includes an assisted mode for social workers and community focal points, and a larger-text option.
- **Household check:** a full screening questionnaire with "don't know" answers that produces a preliminary plan (eligible, uncertain with the missing facts named, not eligible with reasons).
- **Digital Twin:** every rule, threshold and document list is editable without code, and a record can only become "Legally verified" with an official source, article, dates and a named reviewer.
- **Clinic, Economics, Index, Institutions:** case management and indicators for the professional team.

## How AI is used

The For residents view has an AI answer layer: the question is sent, together with the knowledge base for the chosen municipality, to a large language model. The model is told to answer only from that knowledge base, in plain language, never to decide eligibility and never to ask for personal data. It must also point to a person for anything complex or urgent. **In this public demo the AI layer is switched off**, and the view uses keyword search over the knowledge base. Eligibility in the Household check is always computed by the rule engine, never by AI.

## Run it

No installation or build step is needed. Open `index.html` in a modern browser, or publish the folder with GitHub Pages or any static web server.

## Test

```
node run-tests.js --md TEST_REPORT.md
```

51 automated tests with hand-written expected results. The exit code is 0 when every test passes.

## Files

| File | Content |
|---|---|
| `index.html` | The complete app in one file (open it in any browser; this is what GitHub Pages serves) |
| `core.js` | Rules engine, legal verification workflow, case workflow, economics, indicators, demo data, tests (same code as inside index.html) |
| `ui.js` | Interface for the nine views, English and Bosnian (same code as inside index.html) |
| `entitlements.json` | Synthetic rights records (22: 11 per municipality) |
| `test-households.json` | Test households and hand-written expected results |
| `demo-cases.json` | Seeded synthetic demo cases |
| `default-config.json` | Economics configuration |
| `run-tests.js` | Test runner (Node.js 16+) |
| `TECHNICAL_SUMMARY.md` | Technical summary, limitations and the plan for the fellowship year |
| `TEST_REPORT.md` | Latest test report |
| `screen-*.png` | Screenshots |

## Status

Not yet done: legal verification of real rights, real institution contacts, evaluation of AI answer accuracy, authentication, and field testing with residents. See `TECHNICAL_SUMMARY.md`.

## Licence

To be released under an open-source licence (to be chosen, e.g. MIT or AGPL-3.0) with the open rights dataset under CC BY 4.0.
