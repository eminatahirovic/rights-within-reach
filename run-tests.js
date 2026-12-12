#!/usr/bin/env node
/* RIGHTS WITHIN REACH automated test runner. Usage: node tests/run-tests.js [--md report.md] [--json report.json]
   Expected results are hand-written in core.js (SCREEN_TESTS, ECON_TESTS, WF_TESTS). Exit code 1 if any test fails. */
const path = require('path'), fs = require('fs');
const RU = require(path.join(__dirname, 'core.js'));
const rows = RU.runAll();
const show = o => Object.keys(o || {}).map(k => k + ': ' + (Array.isArray(o[k]) ? (o[k].join(', ') || '-') : typeof o[k] === 'object' && o[k] ? JSON.stringify(o[k]) : String(o[k]))).join('; ');
let pass = 0;
rows.forEach(r => { if (r.pass) pass++; console.log((r.pass ? 'PASS ' : 'FAIL ') + r.id.padEnd(4) + ' [' + r.cat + '] ' + r.desc + (r.pass ? '' : '\n      expected ' + show(r.expected) + '\n      actual   ' + show(r.actual))); });
console.log(`\n${pass} passed, ${rows.length - pass} failed, ${rows.length} total (core ${RU.VERSION})`);
const a = process.argv, mi = a.indexOf('--md'), ji = a.indexOf('--json');
if (mi > 0) fs.writeFileSync(a[mi + 1], '# RIGHTS WITHIN REACH test report\n\n| ID | Category | Test | Expected | Actual | Result |\n|---|---|---|---|---|---|\n' + rows.map(r => `| ${r.id} | ${r.cat} | ${r.desc} | ${show(r.expected)} | ${show(r.actual)} | ${r.pass ? 'PASS' : 'FAIL'} |`).join('\n') + `\n\n${pass}/${rows.length} passed\n`);
if (ji > 0) fs.writeFileSync(a[ji + 1], JSON.stringify(rows, null, 1));
process.exit(pass === rows.length ? 0 : 1);
