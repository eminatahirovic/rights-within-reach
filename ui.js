/* RIGHTS WITHIN REACH — interface (version 3, Breza and Vareš). Depends on core.js (global RU). */
{
'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const esc = v => String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const today = () => RU.ymd(new Date());
const fmt = (n, d = 0) => n == null || !isFinite(n) ? '–' : Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
const pct = n => n == null || !isFinite(n) ? '–' : Math.round(n * 100) + '%';
const clone = o => JSON.parse(JSON.stringify(o));

/* ---------------- Language ---------------- */
const D = {
  en: {
    tagline: 'Community-owned rights navigation · Breza and Vareš pilot · Mozilla Foundation Fellowship 2027–2028 prototype', lang: 'Language', role: 'Workspace',
    proto: 'Prototype. All rights data are synthetic and not legally verified. All households are synthetic. Do not enter real personal information. Workspace permissions are simulated in this browser and are not secure access control.',
    nav: { citizen: 'For residents', engine: 'Household check', twin: 'Digital Twin', clinic: 'Clinic', economics: 'Economics', index: 'Recovery Index', institutions: 'Institutions', tests: 'Tests', docs: 'Documentation' },
    roles: { coord: 'Coordinator', law: 'Law', social: 'Social work', econ: 'Economics', journ: 'Journalism' },
    syncDb: 'Saved to shared store', syncLocal: 'Saved in this browser only', syncMem: 'Not saved (session only)', syncLoad: 'Connecting…',
    engineT: 'Household screening', engineP: 'Answer what is known; leave the rest as "Don\'t know". The preliminary plan updates as you type. Every result must be verified by a lawyer.',
    muni: 'Municipality', adults: 'Adults (18+)', children: 'Children under 18', income: 'Total monthly household income (BAM)', incomePh: 'Leave blank if not known', care: 'Members needing care of another person', sdate: 'Screening date', preset: 'Load synthetic test household',
    work: 'Work and status', circ: 'Health, disability and housing', events: 'Life events in the last 12 months', receiving: 'Benefits already received', barriers: 'Barriers met so far',
    yes: 'Yes', no: 'No', dk: "Don't know", housing: 'Housing', own: 'Owner', rent: 'Renting', insecure: 'Insecure or at risk',
    planT: 'Preliminary Rights Recovery Plan', elig: 'Potentially eligible', unc: 'Insufficient information or uncertain', conf: 'Possible conflicts', notElig: 'Not eligible, with reasons', nif: 'Not in force on the screening date', already: 'Already received',
    pre: 'Preliminary · needs legal verification', met: 'Conditions met', docs: 'Required documents', steps: 'Application steps', inst: 'Responsible institution', appeal: 'Appeal', missing: 'Missing',
    openCase: 'Open case in the clinic', none: 'No unclaimed entitlement found on these answers. A professional review can still check for missed pathways.',
    ruleOnly: 'All eligibility logic is rule-based and configurable in the Digital Twin. AI is planned only for the For residents view, to explain the knowledge base in plain language; it never decides eligibility.',
    eIncome: 'Existing household income', eMon: 'Potential recurring / month', eAnn: 'Annualised recurring', eOne: 'One-off assistance', eNon: 'Non-cash benefits', eFirst: 'Total potential first-year value', ePct: 'Increase in monthly income',
    monthly: 'month', 'one-off': 'one-off', 'non-cash': 'non-cash', annual: 'year',
    errs: { jur: 'Choose a valid municipality.', adults: 'Adults must be a whole number from 1 to 20.', children: 'Children must be a whole number from 0 to 20.', income: 'Income must be a number of 0 or more, or left blank.', careCount: 'Members needing care must be between 0 and the household size.' },
    twinT: 'Digital Twin of Public Entitlements', twinP: 'One module per jurisdiction. A record becomes "Legally verified" only through the verification workflow, with an official source, article, effective date, verification date and reviewer.',
    all: 'All', save: 'Save', reset: 'Reset to default', add: 'Add entitlement', del: 'Delete', cancel: 'Close',
    clinicT: 'Interdisciplinary Rights Recovery Clinic', clinicP: 'Each household case moves through nine stages, from screening to follow-up. Every step is recorded with its date and discipline.',
    journNote: 'Journalism workspace: anonymised and aggregated information only. Individual cases are not accessible.',
    econT: 'Rights Recovery Economics', econP: 'Potential, professionally verified and actually paid values are kept apart. One-off payments are never added to annualised recurring income.',
    indexT: 'Rights Recovery Index', indexP: 'Five dimensions, with each stage of the entitlement chain counted separately. Derived from case records.',
    instT: 'Institutional dashboard', instP: 'Anonymised comparison of the two pilot municipalities. Every figure is computed from the stored case records at the moment you open this view.',
    testsT: 'Automated test report', testsP: 'Expected results are written by hand in the test file, not produced by the screening logic.',
    docsT: 'Technical evidence package', docsP: 'Technical documentation for the Mozilla Foundation Fellowship application. Completed and planned functionality are listed separately. Documentation is in English.',
    czT: 'Know your rights in Breza and Vareš', czP: 'Plain answers about social, legal and environmental rights: what may apply to you, what to bring, where to go, and when to ask a person.',
    envLegal: 'Legal problems and environment'
  },
  bs: {
    tagline: 'Prava na dohvat ruke za zajednicu · pilot Breza i Vareš · prototip za Mozilla Foundation Fellowship 2027–2028', lang: 'Jezik', role: 'Radni prostor',
    proto: 'Prototip. Svi podaci o pravima su sintetički i pravno neprovjereni. Sva domaćinstva su sintetička. Ne unosite stvarne lične podatke. Ovlasti radnih prostora su simulirane u pregledniku i nisu sigurna kontrola pristupa.',
    nav: { citizen: 'Za građane', engine: 'Procjena domaćinstva', twin: 'Digitalni blizanac', clinic: 'Klinika', economics: 'Ekonomija', index: 'Indeks', institutions: 'Institucije', tests: 'Testovi', docs: 'Dokumentacija' },
    roles: { coord: 'Koordinator', law: 'Pravo', social: 'Socijalni rad', econ: 'Ekonomija', journ: 'Novinarstvo' },
    syncDb: 'Sačuvano u zajedničkoj bazi', syncLocal: 'Sačuvano samo u ovom pregledniku', syncMem: 'Nije sačuvano (samo ova sesija)', syncLoad: 'Povezivanje…',
    engineT: 'Procjena domaćinstva', engineP: 'Odgovorite na ono što je poznato, ostalo ostavite kao "Ne zna se". Plan se ažurira dok kucate. Svaki rezultat mora potvrditi pravnik.',
    muni: 'Općina / grad', adults: 'Odrasli (18+)', children: 'Djeca do 18 godina', income: 'Ukupni mjesečni prihod domaćinstva (KM)', incomePh: 'Ostavite prazno ako nije poznato', care: 'Članovi kojima treba njega drugog lica', sdate: 'Datum procjene', preset: 'Učitaj sintetičko test domaćinstvo',
    work: 'Rad i status', circ: 'Zdravlje, invaliditet i stanovanje', events: 'Životni događaji u zadnjih 12 mjeseci', receiving: 'Davanja koja već prima', barriers: 'Dosadašnje prepreke',
    yes: 'Da', no: 'Ne', dk: 'Ne zna se', housing: 'Stanovanje', own: 'Vlasnik', rent: 'Podstanar', insecure: 'Nesigurno ili ugroženo',
    planT: 'Preliminarni plan ostvarivanja prava', elig: 'Potencijalno ima pravo', unc: 'Nedovoljno podataka ili neizvjesno', conf: 'Mogući sukobi prava', notElig: 'Nema pravo, uz razloge', nif: 'Nije na snazi na datum procjene', already: 'Već prima',
    pre: 'Preliminarno · potrebna pravna provjera', met: 'Ispunjeni uslovi', docs: 'Potrebni dokumenti', steps: 'Koraci', inst: 'Nadležna institucija', appeal: 'Žalba', missing: 'Nedostaje',
    openCase: 'Otvori predmet u klinici', none: 'Na osnovu ovih odgovora nije pronađeno neostvareno pravo. Stručna provjera ipak može otkriti propuštene mogućnosti.',
    ruleOnly: 'Sva logika je zasnovana na pravilima koja se uređuju u Digitalnom blizancu. AI je planiran samo za prikaz Za građane, da bazu prava objasni jednostavnim jezikom; nikad ne odlučuje o pravu.',
    eIncome: 'Postojeći prihod domaćinstva', eMon: 'Potencijalno redovno / mjesečno', eAnn: 'Redovno, godišnje', eOne: 'Jednokratna pomoć', eNon: 'Nenovčana prava', eFirst: 'Ukupna potencijalna vrijednost prve godine', ePct: 'Povećanje mjesečnog prihoda',
    monthly: 'mjesečno', 'one-off': 'jednokratno', 'non-cash': 'nenovčano', annual: 'godišnje',
    errs: { jur: 'Odaberite ispravnu općinu.', adults: 'Broj odraslih mora biti cijeli broj od 1 do 20.', children: 'Broj djece mora biti cijeli broj od 0 do 20.', income: 'Prihod mora biti broj 0 ili veći, ili prazno.', careCount: 'Broj članova kojima treba njega mora biti između 0 i broja članova.' },
    twinT: 'Digitalni blizanac javnih prava', twinP: 'Jedan modul po nadležnosti. Zapis postaje "Pravno provjereno" samo kroz postupak provjere, sa službenim izvorom, članom, datumom stupanja na snagu, datumom provjere i odgovornom osobom.',
    all: 'Sve', save: 'Sačuvaj', reset: 'Vrati izvorno', add: 'Dodaj pravo', del: 'Obriši', cancel: 'Zatvori',
    clinicT: 'Interdisciplinarna klinika za ostvarivanje prava', clinicP: 'Svaki predmet prolazi devet faza, od procjene do praćenja. Svaki korak se bilježi s datumom i disciplinom.',
    journNote: 'Radni prostor novinarstva: samo anonimizirani i zbirni podaci. Pojedinačni predmeti nisu dostupni.',
    econT: 'Ekonomija ostvarivanja prava', econP: 'Potencijalne, stručno provjerene i stvarno isplaćene vrijednosti su odvojene. Jednokratne isplate se nikad ne dodaju godišnjem redovnom prihodu.',
    indexT: 'Indeks ostvarivanja prava', indexP: 'Pet dimenzija, uz odvojeno brojanje svake faze lanca. Izračunato iz zapisa predmeta.',
    instT: 'Institucionalni pregled', instP: 'Anonimizirano poređenje dvije pilot općine. Svaka brojka se računa iz sačuvanih zapisa predmeta u trenutku otvaranja.',
    testsT: 'Automatski izvještaj o testovima', testsP: 'Očekivani rezultati su ručno upisani u datoteku testova, a ne izračunati logikom koja se testira.',
    docsT: 'Tehnički paket dokaza', docsP: 'Tehnička dokumentacija za prijavu na Mozilla Foundation Fellowship. Urađeno i planirano su odvojeni. Dokumentacija je na engleskom.',
    czT: 'Upoznajte svoja prava u Brezi i Varešu', czP: 'Jednostavni odgovori o socijalnim, pravnim i okolišnim pravima: šta vam može pripadati, šta ponijeti, gdje se obratiti i kada tražiti razgovor s osobom.',
    envLegal: 'Pravni problemi i okoliš'
  }
};
const S = { cz: { jur: 'BR', topic: null, q: '', answer: '', aiState: '', hits: [], big: false, assisted: false }, lang: 'en', role: 'coord', view: 'citizen', ents: [], cases: [], cfg: null, twinJur: 'BR', twinSel: null, twinStatus: 'all', caseSel: null, caseJur: 'all', caseStageF: 'all', econCase: null, ixJur: 'all', instDemo: true, hh: null, sdate: null, store: 'mem', flash: '' };
const t = k => { let v = D[S.lang]; for (const x of k.split('.')) v = v && v[x]; return v == null ? k : v; };
const L = o => o && typeof o === 'object' ? (o[S.lang] || o.en || '') : (o || '');
const bs = () => S.lang === 'bs';
const JN = id => (RU.JURS.find(j => j.id === id) || {}).name || id;
const can = p => RU.can(S.role, p);

/* ---------------- Storage: defaults + saved overrides, with migration ---------------- */
const DEF_ENTS = RU.defaultEntitlements();
const LKEY = 'rwr_v3';
let saved = { ents: {}, cases: {}, cfg: null }, db = null, downloads = null;
function migrateSaved() {
  Object.keys(saved.ents).forEach(k => saved.ents[k] = RU.migrateEntitlement(saved.ents[k]));
  Object.keys(saved.cases).forEach(k => saved.cases[k] = RU.migrateCase(saved.cases[k]));
  if (saved.cfg) saved.cfg = RU.migrateCfg(saved.cfg);
}
function loadLocal() { try { const x = JSON.parse(localStorage.getItem(LKEY) || 'null'); if (x) saved = Object.assign(saved, x); migrateSaved(); S.store = 'local'; } catch (e) { S.store = 'mem'; } }
function writeLocal() { try { localStorage.setItem(LKEY, JSON.stringify(saved)); if (S.store !== 'db') S.store = 'local'; } catch (e) { } }
function rebuild() {
  const ents = DEF_ENTS.map(e => saved.ents[e.id] || e);
  Object.keys(saved.ents).forEach(id => { if (!DEF_ENTS.some(e => e.id === id)) ents.push(saved.ents[id]); });
  S.ents = clone(ents);
  const demo = RU.demoCases(DEF_ENTS, new Date(2026, 11, 8));
  const cases = demo.map(c => saved.cases[c.id] || c);
  Object.keys(saved.cases).forEach(id => { if (!demo.some(c => c.id === id)) cases.push(saved.cases[id]); });
  S.cases = cases.filter(c => !c.deleted);
  S.cfg = Object.assign(clone(RU.DEFAULT_CFG), saved.cfg || {});
}
function persist(kind, obj) {
  if (kind === 'cfg') saved.cfg = clone(obj); else saved[kind][obj.id] = clone(obj);
  writeLocal();
  if (db) db.doc(kind === 'cfg' ? 'cfg/main' : kind + '/' + obj.id).set(clone(obj)).then(() => { S.store = 'db'; syncChip(); }).catch(() => { S.store = 'local'; syncChip(); });
  rebuild(); syncChip();
}
async function connectDb() {
  try {
    const d = null; if (!d) { syncChip(); return; }
    const timer = new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 10000));
    const read = async name => { const snap = await d.collection(name).get(); const o = {}; snap.docs.forEach(s => { const v = s.data(); if (v && v.id) o[v.id] = clone(v); }); return o; };
    const [ents, cases, cfgs] = await Promise.race([Promise.all([read('ents'), read('cases'), read('cfg')]), timer]);
    db = d; saved.ents = Object.assign({}, saved.ents, ents); saved.cases = Object.assign({}, saved.cases, cases);
    const cm = Object.values(cfgs)[0]; if (cm) saved.cfg = cm;
    migrateSaved(); S.store = 'db'; rebuild(); render();
  } catch (e) { syncChip(); }
}

function syncChip() { $('#sync').textContent = S.store === 'db' ? t('syncDb') : S.store === 'local' ? t('syncLocal') : t('syncMem'); }
async function saveFile(name, type, data, msgEl) {
  if (downloads) { try { await downloads.save({ filename: name, data: data instanceof Blob ? data : new Blob([data], { type }) }); if (msgEl) msgEl.textContent = name + ' ✓'; return true; } catch (e) { if (msgEl) msgEl.textContent = bs() ? 'Preuzimanje odbijeno ili nedostupno.' : 'Download declined or unavailable.'; return false; } }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(data instanceof Blob ? data : new Blob([data], { type })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); if (msgEl) msgEl.textContent = name; return true; } catch (e) { if (msgEl) msgEl.textContent = 'Download not available here.'; return false; }
}

/* ---------------- Shell ---------------- */
const VIEWS = ['citizen', 'engine', 'twin', 'clinic', 'economics', 'index', 'institutions', 'tests', 'docs'];
function shell() {
  document.documentElement.lang = S.lang;
  $('#tagline').textContent = t('tagline'); $('#lblLang').textContent = t('lang'); $('#lblRole').textContent = t('role'); $('#proto').textContent = t('proto');
  $('#roleSel').innerHTML = Object.keys(D.en.roles).map(r => `<option value="${r}"${r === S.role ? ' selected' : ''}>${esc(t('roles.' + r))}</option>`).join('');
  $('#langSel').value = S.lang;
  $('#nav').innerHTML = VIEWS.map(v => `<a href="#${v}"${v === S.view ? ' aria-current="page"' : ''}>${esc(t('nav.' + v))}</a>`).join('');
  syncChip();
}
const after = {};
function render() {
  shell();
  const f = { citizen: vCitizen, engine: vEngine, twin: vTwin, clinic: vClinic, economics: vEcon, index: vIndex, institutions: vInst, tests: vTests, docs: vDocs }[S.view] || vEngine;
  $('#view').innerHTML = f();
  after[S.view] && after[S.view]();
}
function head(tk, pk) { return `<div class="vh"><div><h2>${esc(t(tk))}</h2></div><p>${esc(t(pk))}</p></div>`; }
const STC = { synthetic: 's-syn', research: 's-pen', pending: 's-pen', verified: 's-ver', update: 's-bad', expired: 's-bad' };
const statusChip = s => `<span class="chip ${STC[s] || 's-syn'}">${esc(L(RU.STATUS_L[s] || RU.STATUS_L.synthetic))}</span>`;
const freqTxt = e => t(e.frequency);
const ruleTxt = c => { const f = RU.FIELDS[c.f]; const n = f ? L(f) : c.f; const op = { lt: '<', lte: '≤', gt: '>', gte: '≥', eq: '=', neq: '≠' }[c.op] || c.op; return typeof c.v === 'boolean' ? (c.v === (c.op !== 'neq') ? n : (bs() ? 'Nije: ' : 'Not: ') + n.toLowerCase()) : `${n} ${op} ${c.v}`; };
const amtTxt = (e, a) => e.frequency === 'non-cash' ? t('non-cash') : a == null ? (bs() ? 'iznos zavisi od nepoznatog podatka' : 'amount depends on missing data') : `${fmt(a)} KM / ${freqTxt(e)}${e.durationMonths ? ` · ${e.durationMonths} ${bs() ? 'mj.' : 'mo.'}` : ''}`;
const basisTxt = e => e.amountBasis === 'perChild' ? (bs() ? 'po djetetu' : 'per child') : e.amountBasis === 'perIndividual' ? (bs() ? 'po osobi: ' : 'per eligible person: ') + L(RU.FIELDS[e.countField] || { en: e.countField }).toLowerCase() : (bs() ? 'po domaćinstvu' : 'per household');


/* ---------------- 0. For residents (citizen view) ---------------- */
const TOPICS = {
  money: { en: 'Money and social assistance', bs: 'Novac i socijalna pomoć', d: { en: 'Low income, job loss, heating', bs: 'Nizak prihod, gubitak posla, ogrjev' } },
  family: { en: 'Children and family', bs: 'Djeca i porodica', d: { en: 'Child allowance, new baby', bs: 'Dječiji dodatak, rođenje djeteta' } },
  care: { en: 'Care and disability', bs: 'Njega i invaliditet', d: { en: 'Someone needs help every day', bs: 'Nekome treba svakodnevna pomoć' } },
  health: { en: 'Health insurance', bs: 'Zdravstveno osiguranje', d: { en: 'No health card', bs: 'Nema zdravstvenu knjižicu' } },
  legal: { en: 'Free legal aid', bs: 'Besplatna pravna pomoć', d: { en: 'A dispute, a decision, a court letter', bs: 'Spor, rješenje, sudski dopis' } },
  env: { en: 'Environment, mining and health', bs: 'Okoliš, rudnici i zdravlje', d: { en: 'Dust, water, noise, new mines', bs: 'Prašina, voda, buka, novi rudnici' } }
};
const TR = { /* Bosnian for document and step texts kept in English in the rules */
  'ID card': 'Lična karta', 'Household composition certificate': 'Uvjerenje o zajedničkom domaćinstvu', 'Income statements for all members': 'Potvrde o prihodima za sve članove', 'Unemployment registration certificate': 'Potvrda sa biroa za zapošljavanje',
  'Collect documents': 'Prikupite dokumente', 'Submit written request to the centre for social work': 'Predajte pisani zahtjev centru za socijalni rad', 'Home visit and assessment': 'Kućna posjeta i procjena', 'Written decision': 'Pisano rješenje', 'Monthly payment': 'Mjesečna isplata',
  'Birth certificates of children': 'Izvodi iz matične knjige rođenih za djecu', 'Household income statements': 'Potvrde o prihodima domaćinstva', 'School enrolment certificate (children over 15)': 'Potvrda o školovanju (djeca starija od 15)',
  'Submit request': 'Predajte zahtjev', 'Income check': 'Provjera prihoda', 'Medical documentation': 'Medicinska dokumentacija', 'Assessment by the disability commission': 'Nalaz i mišljenje komisije',
  'Collect medical documentation': 'Prikupite medicinsku dokumentaciju', 'Commission assessment': 'Procjena komisije', 'Recent utility bill': 'Nedavni račun za struju ili grijanje',
  'Watch for the annual public call': 'Pratite godišnji javni poziv', 'Submit application within the call deadline': 'Predajte prijavu u roku poziva', 'Ranking list': 'Rang-lista', 'One-off payment': 'Jednokratna isplata',
  'Unemployment registration or social protection decision': 'Potvrda sa biroa ili rješenje o socijalnoj zaštiti', 'Register with the employment service or centre for social work': 'Prijavite se na biro ili u centar za socijalni rad', 'Request insurance registration': 'Zatražite prijavu na zdravstveno osiguranje', 'Health card issued': 'Izdaje se zdravstvena knjižica',
  'Proof of the life event (termination, death certificate or medical record)': 'Dokaz o događaju (otkaz, smrtni list ili medicinski nalaz)', 'Submit request soon after the event': 'Predajte zahtjev što prije nakon događaja', 'Assessment': 'Procjena',
  'Birth certificate of the child': 'Izvod iz matične knjige rođenih za dijete', 'Submit request within the legal deadline after birth': 'Predajte zahtjev u zakonskom roku nakon poroda', 'Monthly payment for a fixed period': 'Mjesečna isplata u određenom periodu',
  'Any letters, decisions or court papers about the problem': 'Svi dopisi, rješenja ili sudski papiri o problemu', 'Contact the free legal aid office': 'Javite se uredu za besplatnu pravnu pomoć', 'Short interview about the problem': 'Kratak razgovor o problemu', 'Decision on legal aid': 'Odluka o pravnoj pomoći', 'Lawyer assigned': 'Dodjeljuje se pravnik',
  'Written request naming the information sought (air or water measurements, permits, monitoring reports)': 'Pisani zahtjev u kojem navodite šta tražite (mjerenja zraka ili vode, dozvole, izvještaji o praćenju)',
  'Write a short request: what you want to know and where': 'Napišite kratak zahtjev: šta želite znati i za koje mjesto', 'Submit it to the authority (in person or by post)': 'Predajte ga nadležnom organu (lično ili poštom)', 'Wait for the reply within the legal deadline': 'Sačekajte odgovor u zakonskom roku', 'If refused or no reply, complain': 'Ako odbiju ili ne odgovore, uložite žalbu',
  'Name and address': 'Ime i adresa', 'Written comment or objection about the project': 'Pisani komentar ili primjedba na projekat', 'Watch for the public notice of the consultation': 'Pratite javni oglas o raspravi', 'Read the project documents (environmental impact study)': 'Pročitajte dokumente projekta (studiju uticaja na okoliš)', 'Attend the public hearing or send written comments by the deadline': 'Dođite na javnu raspravu ili pošaljite pisane primjedbe u roku', 'Ask to be informed of the decision': 'Tražite da vas obavijeste o odluci',
  'Description of the problem (dust, water, noise, cracks in houses)': 'Opis problema (prašina, voda, buka, pukotine na kućama)', 'Date, place and photos if available': 'Datum, mjesto i fotografije ako ih imate', 'Record what happened, when and where': 'Zapišite šta se desilo, kada i gdje', 'Submit a report to the inspection': 'Predajte prijavu inspekciji', 'Ask for written information on the inspection result': 'Tražite pisanu informaciju o rezultatu inspekcije', 'If there is damage, ask free legal aid about compensation': 'Ako ima štete, pitajte besplatnu pravnu pomoć o naknadi'
};
const tr = s => bs() ? (TR[s] || s) : s;
const KW = { SA: 'pomoc novac socijal prihod siromas money assistance income poor', CA: 'dijete djeca djecij skol child children allowance', CARE: 'njega invalid nepokret krevet bolest pomoc drugog care disab bedridden', HEAT: 'ogrjev grijanj drva struja zima heating wood electricity winter', HI: 'zdravstv osiguranj knjizic doktor ljekar bolnic health insurance doctor', EMG: 'jednokrat hitno smrt otkaz poplav emergency death job lost', MAT: 'beba porod majka trudn rodila baby birth mother maternity pregnant', LEGAL: 'advokat pravn sud zalb tuzb ugovor nasljed spor lawyer legal court appeal dispute', ENVINFO: 'zagad zrak voda prasin mjeren rudnik informacij okolis pollution air water dust measure information environment', ENVPART: 'rasprav dozvol rudnik projekat istrazivanj jalovist hearing permit mine project consultation', ENVREP: 'prijav inspekc steta pukotin buka prasin prijaviti report inspection damage cracks noise' };
const fold = s => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');
const CAP = { sample: null, dict: null, tts: null };
let czAbort = null, czMicOn = false;
function czMicLabel() { const m = $('#czMic'); if (m) { m.setAttribute('aria-pressed', czMicOn); m.textContent = czMicOn ? (bs() ? '■ Zaustavi' : '■ Stop') : '🎤 ' + (bs() ? 'Govori' : 'Speak'); } }
/* AI layer (LLM answers, dictation, read-aloud) is connected here when a backend is available; off in the public demo. */
function czEnts(jur) { return S.ents.filter(e => e.jur === jur && !e.deleted && e.status !== 'expired'); }
function czMatch(q, jur) { const w = fold(q).split(/[^a-z0-9]+/).filter(x => x.length > 2); return czEnts(jur).map(e => ({ e, n: w.filter(x => (KW[e.code] || '').split(' ').some(k => x.startsWith(k) || k.startsWith(x))).length })).filter(x => x.n).sort((a, b) => b.n - a.n).map(x => x.e); }
function czCard(e) {
  const conds = (e.rules.all || []).map(ruleTxt).concat((e.rules.any || []).length ? [(bs() ? 'Jedno od: ' : 'One of: ') + e.rules.any.map(ruleTxt).join(' / ')] : []);
  return `<article class="ent cz" data-cz="${esc(e.id)}"><header><h4>${esc(L(e.name))}</h4><span class="amt">${e.frequency === 'non-cash' ? '' : esc(amtTxt(e, e.amountBasis === 'household' ? e.amount : null).replace(/^amount depends.*|^iznos zavisi.*/, bs() ? 'iznos zavisi od domaćinstva' : 'amount depends on the household'))}</span></header>
  <p class="small" style="margin:6px 0"><b>${bs() ? 'Ko može dobiti (primjer, nije provjereno):' : 'Who can get it (example, not verified):'}</b> ${conds.map(esc).join(' · ') || (bs() ? 'svako' : 'anyone')}</p>
  <div class="czcols"><div><b class="small">${bs() ? 'Šta ponijeti' : 'What to bring'}</b><ul class="chk">${e.documents.map(d => `<li><label><input type="checkbox"> ${esc(tr(d))}</label></li>`).join('')}</ul></div>
  <div><b class="small">${bs() ? 'Gdje se obratiti' : 'Where to go'}</b><p class="small" style="margin:4px 0 8px">${esc(L(e.institution))}</p><b class="small">${bs() ? 'Koraci' : 'Steps'}</b><ol>${e.procedure.map(d => `<li>${esc(tr(d))}</li>`).join('')}</ol></div></div>
  <div class="btns" style="margin-top:8px"><button class="btn" type="button" data-copy="${esc(e.id)}">${bs() ? 'Kopiraj listu' : 'Copy checklist'}</button><button class="btn" type="button" data-human>${bs() ? 'Trebam razgovor s osobom' : 'I need to talk to a person'}</button>${statusChip(e.status)}</div></article>`;
}
function vCitizen() {
  const c = S.cz, jur = c.jur, list = c.topic ? czEnts(jur).filter(e => e.domain === c.topic) : [];
  const hits = c.hits || [];
  return `<div class="czwrap${c.big ? ' big' : ''}">` + head('czT', 'czP') + `
  <div class="btns" style="margin-bottom:12px"><div class="tabs" style="margin:0">${RU.JURS.map(j => `<button type="button" data-czj="${j.id}" aria-pressed="${j.id === jur}">${esc(j.name)}</button>`).join('')}</div>
  <label class="cb"><input type="checkbox" id="czBig"${c.big ? ' checked' : ''}> ${bs() ? 'Veća slova' : 'Larger text'}</label>
  <label class="cb"><input type="checkbox" id="czAs"${c.assisted ? ' checked' : ''}> ${bs() ? 'Asistirani način (radnik pomaže građaninu)' : 'Assisted mode (a worker helps the resident)'}</label></div>
  ${c.assisted ? `<div class="warnbox" style="margin-bottom:12px"><b>${bs() ? 'Asistirani način' : 'Assisted mode'}</b><p class="small" style="margin:4px 0 0">${bs() ? 'Koristite zajedno s osobom, na šalteru ili u kućnoj posjeti. Pitajte je svojim riječima, ne upisujte ime, JMBG ni adresu. Na kraju kopirajte listu dokumenata. Za detaljnu procjenu cijelog domaćinstva otvorite ' : 'Use it together with the person, at the counter or during a home visit. Ask in their words and do not type names, ID numbers or addresses. Copy the document checklist at the end. For a full household check open '}<a href="#engine">${esc(t('nav.engine'))}</a>.</p></div>` : ''}
  <section class="panel czask"><h3>${bs() ? 'Pitajte svojim riječima' : 'Ask in your own words'}</h3>
  <div class="askrow"><textarea id="czQ" rows="3" placeholder="${esc(bs() ? 'Npr. „Moj muž leži u krevetu, a ja ga njegujem. Imamo li pravo na neku pomoć?“ ili „Prašina iz rudnika ulazi u kuću, kome da se žalim?“' : 'E.g. "My husband is bedridden and I care for him. Can we get any help?" or "Dust from the mine comes into our house. Who can I complain to?"')}">${esc(c.q || '')}</textarea>
  <div class="btns">${CAP.dict ? `<button class="btn" type="button" id="czMic" aria-pressed="false">🎤 ${bs() ? 'Govori' : 'Speak'}</button>` : ''}<button class="btn pri" type="button" id="czGo">${bs() ? 'Pitaj' : 'Ask'}</button></div></div>
  <p class="small muted" style="margin:6px 0 0">${CAP.sample ? (bs() ? 'Odgovor piše AI isključivo iz provjerene baze prava ove općine. U ovoj demo verziji pitanje se šalje AI modelu, zato ne upisujte lične podatke.' : 'The answer is written by AI only from this municipality\'s rights knowledge base. In this demo the question is sent to an AI model, so do not type personal data.') : (bs() ? 'U ovoj javnoj demo verziji AI odgovori su isključeni: prikazuje se pretraga po provjerenoj bazi prava.' : 'In this public demo AI answers are switched off: it shows search over the rights knowledge base.')}</p>
  <div id="czA" class="czans"${c.answer || c.aiState ? '' : ' hidden'}><div id="czAT" class="cztext"></div><div class="btns" id="czAB"${c.answer && !c.aiState ? '' : ' hidden'}>${CAP.tts ? `<button class="btn" type="button" id="czRead">🔊 ${bs() ? 'Pročitaj naglas' : 'Read aloud'}</button>` : ''}</div></div>
  ${hits.length ? `<div class="plan" style="margin-top:12px">${hits.map(id => S.ents.find(e => e.id === id)).filter(Boolean).map(czCard).join('')}</div>` : (c.searched && !CAP.sample ? `<p class="empty">${bs() ? 'Nismo prepoznali temu. Odaberite oblast ispod ili razgovarajte s osobom.' : 'We did not recognise the topic. Choose an area below or talk to a person.'}</p>` : '')}
  </section>
  <h3 style="margin:22px 0 10px">${bs() ? 'Ili odaberite oblast' : 'Or choose an area'}</h3>
  <div class="tiles">${Object.keys(TOPICS).map(k => `<button type="button" class="tile${k === 'env' ? ' envt' : ''}" data-czt="${k}" aria-pressed="${k === c.topic}"><b>${esc(L(TOPICS[k]))}</b><span>${esc(L(TOPICS[k].d))}</span></button>`).join('')}</div>
  ${c.topic ? `<div class="plan" style="margin-top:14px">${list.map(czCard).join('') || `<p class="empty">–</p>`}</div>` : ''}
  <section class="panel" id="czHuman" style="margin-top:18px"><h3>${bs() ? 'Razgovarajte s osobom' : 'Talk to a person'} · ${esc(JN(jur))}</h3>
  <ul class="small"><li><b>${bs() ? 'Centar za socijalni rad' : 'Centre for Social Work'}</b>: ${bs() ? 'socijalna pomoć, njega, djeca' : 'assistance, care, children'}</li><li><b>${bs() ? 'Kontakt osoba u mjesnoj zajednici' : 'Focal point in your local community office'}</b>: ${bs() ? 'pomoć pri popunjavanju i asistirani način' : 'help filling in forms, assisted mode'}</li><li><b>${bs() ? 'Besplatna pravna pomoć' : 'Free legal aid'}</b>: ${bs() ? 'žalbe, sporovi, naknada štete' : 'appeals, disputes, compensation'}</li><li><b>${bs() ? 'Inspekcija za okoliš' : 'Environmental inspection'}</b>: ${bs() ? 'zagađenje i šteta od rudnika' : 'pollution and mining damage'}</li></ul>
  <p class="small muted">${bs() ? 'Adrese i telefoni dodaju se nakon potvrde s partnerima u općinama Breza i Vareš. Uz pristanak osobe, slučaj se može uputiti u kliniku.' : 'Addresses and phone numbers will be added once confirmed with partners in Breza and Vareš. With the person\'s consent, the case can be referred to the clinic.'}</p></section>
  <p class="small muted" style="margin-top:12px">${bs() ? 'Sve informacije su sintetički primjeri za prototip i nisu pravno provjerene. Alat ne odlučuje o pravima: daje informacije, a o svakom pravu odlučuje nadležna institucija.' : 'All information is a synthetic example for the prototype and is not legally verified. The tool does not decide anyone\'s rights: it informs, and the competent institution decides.'}</p></div>`;
}
function czPrompt(q, jur) {
  const kb = czEnts(jur).map(e => ({ id: e.id, name: e.name.bs + ' / ' + e.name.en, who: (e.rules.all || []).map(c => c.f + ' ' + c.op + ' ' + c.v).join('; ') + ((e.rules.any || []).length ? '; any of: ' + e.rules.any.map(c => c.f).join(', ') : ''), institution: e.institution.bs, documents: e.documents.map(tr0), steps: e.procedure.map(tr0), appeal: e.appeal.bs, status: e.status }));
  function tr0(s) { return S.lang === 'bs' ? (TR[s] || s) : s; }
  return `You are "Rights Within Reach", a public rights information assistant for residents of ${JN(jur)} (Zenica-Doboj Canton, Bosnia and Herzegovina), many of them older people, people with disabilities and people with low literacy.
Use ONLY the knowledge base below. Do not use outside knowledge about laws, amounts or deadlines. The knowledge base is SYNTHETIC demonstration data and not legally verified; say once, briefly, that the information must be checked.
Rules: never decide whether the person is eligible; say what they MAY be entitled to and what decides it. Never ask for or repeat names, ID numbers or addresses. If the question is outside the knowledge base, or involves violence, an urgent health risk or a court deadline, say so and point to a person (centre for social work, free legal aid or the environmental inspection). If the person mentions immediate danger, tell them to call 122 (police) or 124 (ambulance).
Write in ${S.lang === 'bs' ? 'Bosnian (ijekavica), plain everyday words' : 'plain English'}, short sentences, at most 150 words: 1) what may apply, 2) what to bring, 3) where to go, 4) when to ask a person.
On the very last line write only: IDS: followed by the ids of the knowledge-base entries you used, comma-separated (or IDS: none).

Knowledge base (JSON):
${JSON.stringify(kb)}

Resident's question:
${q}`;
}
after.citizen = () => {
  const c = S.cz;
  const at = $('#czAT'); if (at) at.textContent = c.aiState === 'busy' && !c.answer ? (bs() ? 'Razmišljam…' : 'Thinking…') : c.answer;
  $$('[data-czj]').forEach(b => b.addEventListener('click', () => { c.jur = b.dataset.czj; c.hits = []; c.answer = ''; c.searched = false; render(); }));
  $$('[data-czt]').forEach(b => b.addEventListener('click', () => { c.topic = c.topic === b.dataset.czt ? null : b.dataset.czt; render(); }));
  $('#czBig').addEventListener('change', e => { c.big = e.target.checked; render(); });
  $('#czAs').addEventListener('change', e => { c.assisted = e.target.checked; render(); });
  $('#czQ').addEventListener('input', e => { c.q = e.target.value; });
  $$('[data-human]').forEach(b => b.addEventListener('click', () => $('#czHuman').scrollIntoView({ behavior: 'smooth' })));
  $$('[data-copy]').forEach(b => b.addEventListener('click', () => { const e = S.ents.find(x => x.id === b.dataset.copy); if (!e) return;
    const txt = [L(e.name) + ' · ' + JN(e.jur), '', (bs() ? 'Šta ponijeti:' : 'What to bring:'), ...e.documents.map(d => '[ ] ' + tr(d)), '', (bs() ? 'Gdje se obratiti: ' : 'Where to go: ') + L(e.institution), '', (bs() ? 'Koraci:' : 'Steps:'), ...e.procedure.map((d, i) => (i + 1) + '. ' + tr(d)), '', bs() ? 'Sintetički primjer, nije pravno provjereno.' : 'Synthetic example, not legally verified.'].join('\n');
    const old = b.textContent; Promise.resolve().then(() => navigator.clipboard.writeText(txt)).then(() => { b.textContent = bs() ? 'Kopirano ✓' : 'Copied ✓'; }, () => { b.textContent = bs() ? 'Kopiranje nije uspjelo' : 'Copy failed'; }).then(() => setTimeout(() => { b.textContent = old; }, 1800)); }));
  const mic = $('#czMic');
  if (mic && CAP.dict) { czMicLabel(); mic.addEventListener('click', () => { if (czMicOn) CAP.dict.stop().catch(() => { }); else CAP.dict.start().catch(e => { if (e && e.code === 'not_granted') { CAP.dict = null; const m = $('#czMic'); if (m) m.hidden = true; } }); }); }
  const rd = $('#czRead'); rd && rd.addEventListener('click', () => { CAP.tts.speak(c.answer.slice(0, 2000), { language: S.lang === 'bs' ? 'bs' : 'en' }).catch(() => { }); });
  $('#czGo').addEventListener('click', async () => {
    const q = (c.q || '').trim(); if (!q) { $('#czQ').focus(); return; }
    c.searched = true; c.hits = czMatch(q, c.jur).slice(0, 3).map(e => e.id);
    if (!CAP.sample) { c.answer = ''; render(); return; }
    if (czAbort) czAbort.abort(); czAbort = new AbortController();
    c.answer = ''; c.aiState = 'busy'; render();
    const show = txt => { c.answer = txt.replace(/\n?\s*IDS:.*$/s, '').trim(); const a = $('#czAT'); if (a) a.textContent = c.answer || (bs() ? 'Razmišljam…' : 'Thinking…'); };
    try {
      const r = await CAP.sample(czPrompt(q, c.jur), { signal: czAbort.signal, cache: false, onText: ({ text }) => show(text) });
      const m = /IDS:\s*(.*)$/s.exec(r.text || ''); show(r.text || '');
      const ids = m ? m[1].split(/[,\s]+/).map(x => x.trim()).filter(x => czEnts(c.jur).some(e => e.id === x)) : [];
      if (ids.length) c.hits = ids.slice(0, 4);
    } catch (e) { c.answer = e && e.code === 'rate_limited' ? (bs() ? 'Previše pitanja odjednom. Pokušajte za minut.' : 'Too many questions at once. Try again in a minute.') : (bs() ? 'AI odgovor trenutno nije dostupan. Ispod su rezultati pretrage.' : 'The AI answer is not available right now. Search results are below.'); if (e && e.code === 'not_granted') CAP.sample = null; }
    c.aiState = ''; render();
  });
};

/* ---------------- 1. Engine ---------------- */
const BAR_L = { didNotKnow: { en: 'Did not know about the benefit', bs: 'Nije znao/la za pravo' }, complex: { en: 'Procedure too complex', bs: 'Postupak previše složen' }, docCost: { en: 'Cost of documents', bs: 'Trošak dokumenata' }, distance: { en: 'Distance to the office', bs: 'Udaljenost od ureda' }, distrust: { en: 'Stigma or distrust', bs: 'Stigma ili nepovjerenje' }, prevRejected: { en: 'Rejected before', bs: 'Ranije odbijen/a' } };
function blankHH(jur) { return { jur: jur || 'BR', legalIssue: false, envConcern: true, nearMining: true, pollutionHarm: null, adults: 2, children: 1, income: 420, employedAny: false, unemployedRegistered: true, elderly: false, disabled: false, careCount: 0, healthInsured: true, housing: 'rent', events: { jobLoss: true }, receiving: [], barriers: ['didNotKnow', 'complex'] }; }
function vEngine() {
  const h = S.hh;
  const tri = (k, v) => `<label class="f"><span>${esc(L(RU.FIELDS[k]))}</span><select data-k="${k}">${[['true', t('yes')], ['false', t('no')], ['null', t('dk')]].map(([val, lab]) => `<option value="${val}"${String(v === undefined ? (k === 'healthInsured') : v) === val ? ' selected' : ''}>${esc(lab)}</option>`).join('')}</select></label>`;
  const recv = S.ents.filter(e => e.jur === h.jur && !e.deleted && e.status !== 'expired').map(e => `<label class="cb"><input type="checkbox" data-recv="${esc(e.id)}"${(h.receiving || []).includes(e.id) ? ' checked' : ''}>${esc(L(e.name))}</label>`).join('');
  return head('engineT', 'engineP') + `<div class="grid2"><form class="panel" id="hhForm" autocomplete="off" novalidate>
  <div class="row2"><label class="f"><span>${esc(t('preset'))}</span><select id="preset"><option value="">—</option>${RU.SCREEN_TESTS.map(x => `<option value="${x.id}">${x.id} · ${esc(JN(x.hh.jur))} · ${esc(x.desc)}</option>`).join('')}</select></label>
  <label class="f"><span>${esc(t('sdate'))}</span><input type="date" id="q_date" value="${esc(S.sdate)}"></label></div>
  <div class="row2"><label class="f"><span>${esc(t('muni'))}</span><select id="q_jur">${RU.JURS.map(j => `<option value="${j.id}"${j.id === h.jur ? ' selected' : ''}>${esc(j.name)} · ${esc(L(j.area))}</option>`).join('')}</select></label>
  <label class="f"><span>${esc(t('adults'))}</span><input type="number" min="1" max="20" step="1" id="q_adults" value="${esc(h.adults)}"></label>
  <label class="f"><span>${esc(t('children'))}</span><input type="number" min="0" max="20" step="1" id="q_children" value="${esc(h.children)}"></label></div>
  <div class="row2"><label class="f"><span>${esc(t('income'))}</span><input type="number" min="0" step="10" id="q_income" placeholder="${esc(t('incomePh'))}" value="${h.income == null ? '' : esc(h.income)}"></label>
  <label class="f"><span>${esc(t('care'))}</span><input type="number" min="0" step="1" id="q_care" placeholder="${esc(t('dk'))}" value="${h.careCount == null ? '' : esc(h.careCount)}"></label></div>
  <fieldset class="fs"><legend>${esc(t('work'))}</legend><div class="row2">${tri('employedAny', h.employedAny)}${tri('unemployedRegistered', h.unemployedRegistered)}</div></fieldset>
  <fieldset class="fs"><legend>${esc(t('circ'))}</legend><div class="row2">${tri('elderly', h.elderly)}${tri('disabled', h.disabled)}${tri('healthInsured', h.healthInsured)}
  <label class="f"><span>${esc(t('housing'))}</span><select id="q_housing">${['own', 'rent', 'insecure'].map(x => `<option value="${x}"${h.housing === x ? ' selected' : ''}>${esc(t(x))}</option>`).join('')}</select></label></div></fieldset>
  <fieldset class="fs"><legend>${esc(t('envLegal'))}</legend><div class="row2">${tri('legalIssue', h.legalIssue)}${tri('envConcern', h.envConcern)}${tri('nearMining', h.nearMining)}${tri('pollutionHarm', h.pollutionHarm)}</div></fieldset>
  <fieldset class="fs"><legend>${esc(t('events'))}</legend><div class="cbs">${['jobLoss', 'birth', 'death', 'illness', 'separation', 'leavingCare'].map(k => `<label class="cb"><input type="checkbox" data-ev="${k}"${(h.events || {})[k] ? ' checked' : ''}>${esc(L(RU.FIELDS[k]))}</label>`).join('')}</div></fieldset>
  <fieldset class="fs"><legend>${esc(t('receiving'))}</legend><div class="cbs">${recv}</div></fieldset>
  <fieldset class="fs"><legend>${esc(t('barriers'))}</legend><div class="cbs">${RU.BARRIERS.map(b => `<label class="cb"><input type="checkbox" data-bar="${b}"${(h.barriers || []).includes(b) ? ' checked' : ''}>${esc(L(BAR_L[b]))}</label>`).join('')}</div></fieldset>
  <div class="mbar"><span id="mbarT"></span><button type="button" id="mbarB">${bs() ? 'Vidi plan' : 'See plan'}</button></div>
  </form><section id="planOut" class="plan" aria-live="polite"></section></div>`;
}
const numOrNull = v => v === '' ? null : Number(v);
function readHH() {
  const f = $('#hhForm'); if (!f) return;
  const h = S.hh, nj = $('#q_jur').value;
  if (nj !== h.jur) { h.jur = nj; h.receiving = []; }
  S.sdate = $('#q_date').value || today();
  h.adults = Number($('#q_adults').value); h.children = Number($('#q_children').value);
  h.income = numOrNull($('#q_income').value); h.careCount = numOrNull($('#q_care').value); delete h.needsCare;
  h.housing = $('#q_housing').value;
  f.querySelectorAll('select[data-k]').forEach(i => h[i.dataset.k] = i.value === 'null' ? null : i.value === 'true');
  h.events = {}; f.querySelectorAll('[data-ev]').forEach(i => { if (i.checked) h.events[i.dataset.ev] = true; });
  h.receiving = []; f.querySelectorAll('[data-recv]').forEach(i => { if (i.checked) h.receiving.push(i.dataset.recv); });
  h.barriers = []; f.querySelectorAll('[data-bar]').forEach(i => { if (i.checked) h.barriers.push(i.dataset.bar); });
}
function entCard(r, kind) {
  const e = r.ent;
  const conds = [...r.eval.all, ...r.eval.any.filter(x => x.ok !== false)];
  return `<article class="ent${kind === 'unc' ? ' unc' : ''}"><header><h4>${esc(L(e.name))}</h4><span class="amt">${esc(amtTxt(e, r.amount))}</span></header>
  <div class="btns" style="margin-top:6px"><span class="chip s-pre">${esc(t('pre'))}</span>${statusChip(e.status)}<span class="chip s-pen">${esc(basisTxt(e))}</span></div>
  <div class="cond">${conds.map(x => `<span class="${x.ok === false ? 'no' : x.ok === null ? 'q' : ''}">${x.ok === null ? '? ' : ''}${esc(ruleTxt(x.c))}</span>`).join('')}</div>
  ${kind === 'unc' ? `<p class="small" style="margin:6px 0 0"><b>${esc(t('missing'))}:</b> ${RU.reasons(r.eval, S.lang).map(esc).join(' ')}</p>` : ''}
  <details><summary>${esc(t('inst'))}, ${esc(t('docs')).toLowerCase()}, ${esc(t('steps')).toLowerCase()}</summary>
  <p class="small"><b>${esc(t('inst'))}:</b> ${esc(L(e.institution))}</p><b class="small">${esc(t('docs'))}</b><ul>${e.documents.map(d => `<li>${esc(tr(d))}</li>`).join('')}</ul>
  <b class="small">${esc(t('steps'))}</b><ol>${e.procedure.map(d => `<li>${esc(tr(d))}</li>`).join('')}</ol><p class="small"><b>${esc(t('appeal'))}:</b> ${esc(L(e.appeal))}</p>
  <p class="small muted">${esc(L(e.legalBasis))}${e.legalSource ? ' · ' + esc(e.legalSource) + (e.article ? ', ' + esc(e.article) : '') : ''} · ${bs() ? 'na snazi od' : 'in force from'} ${esc(e.effectiveFrom || '–')}</p></details></article>`;
}
function planHTML() {
  const sc = RU.screen(S.hh, S.ents, { date: S.sdate });
  if (sc.errors.length) return `<div class="panel"><h3>${bs() ? 'Provjerite unos' : 'Check the answers'}</h3><ul class="err">${sc.errors.map(k => `<li>${esc(t('errs.' + k))}</li>`).join('')}</ul></div>`;
  const fx = sc.facts, ec = sc.econ, ename = id => { const e = S.ents.find(x => x.id === id); return e ? L(e.name) : id; };
  const fig = (v, l, k) => `<div class="fig1${k ? ' ' + k : ''}"><b class="num">${v}</b><span>${esc(l)}</span></div>`;
  return `<div class="hero"><div><b>${sc.eligible.length}</b><span>${esc(t('elig')).toLowerCase()}${sc.uncertain.length ? ` · +${sc.uncertain.length} ${bs() ? 'neizvjesno' : 'uncertain'}` : ''}</span></div><div><b class="num">${fmt(ec.firstYear)} KM</b><span>${esc(t('eFirst'))}</span></div></div>
  <div class="facts">${fig(fx.income == null ? '?' : fmt(ec.income) + ' KM', t('eIncome'))}${fig(fmt(ec.monthlyRecurring) + ' KM', t('eMon'))}${fig(fmt(ec.annualRecurring) + ' KM', t('eAnn'))}${fig(fmt(ec.oneOff) + ' KM', t('eOne'))}${fig(ec.nonCash, t('eNon'))}${fig(pct(ec.pctIncrease), t('ePct'))}</div>
  <p class="small muted" style="margin:0">${fx.size} ${bs() ? 'članova' : 'members'} · ${bs() ? 'skala' : 'scale'} ${fx.eqScale.toFixed(1)} · ${bs() ? 'ekv. prihod' : 'equivalised'} ${fx.eqIncome == null ? '?' : fmt(fx.eqIncome) + ' KM'} · ${bs() ? 'po članu' : 'per capita'} ${fx.pcIncome == null ? '?' : fmt(fx.pcIncome) + ' KM'} · ${bs() ? 'iznosi su sintetički' : 'amounts are synthetic'}</p>
  ${sc.conflicts.length ? `<div class="warnbox"><b>${esc(t('conf'))}</b><ul>${sc.conflicts.map(c => `<li>${esc(ename(c.a))} ↔ ${esc(ename(c.b))}${c.withReceived ? (bs() ? ' (već prima)' : ' (already received)') : ''}. ${esc(L(c.note) || '')}</li>`).join('')}</ul></div>` : ''}
  <h3 style="font-size:18px">${esc(t('planT'))} · ${esc(JN(S.hh.jur))}</h3>
  ${sc.eligible.length ? sc.eligible.map(r => entCard(r)).join('') : `<p class="empty">${esc(t('none'))}</p>`}
  ${sc.uncertain.length ? `<h3 style="font-size:16px">${esc(t('unc'))} (${sc.uncertain.length})</h3>` + sc.uncertain.map(r => entCard(r, 'unc')).join('') : ''}
  ${sc.already.length ? `<p class="small"><b>${esc(t('already'))}:</b> ${sc.already.map(r => esc(L(r.ent.name))).join(', ')}</p>` : ''}
  ${sc.ineligible.length ? `<details class="small" open><summary><b>${esc(t('notElig'))} (${sc.ineligible.length})</b></summary><ul>${sc.ineligible.map(r => `<li><b>${esc(L(r.ent.name))}:</b> ${RU.reasons(r.eval, S.lang).map(esc).join(' ')}</li>`).join('')}</ul></details>` : ''}
  ${sc.notInForce.length ? `<p class="small"><b>${esc(t('nif'))}:</b> ${sc.notInForce.map(r => esc(L(r.ent.name)) + ' (' + esc(r.ent.effectiveFrom) + (r.ent.effectiveTo ? '–' + esc(r.ent.effectiveTo) : '') + ')').join(', ')}</p>` : ''}
  <div class="btns"><button class="btn pri" type="button" id="openCase"${can('screen') && (sc.eligible.length + sc.uncertain.length) ? '' : ' disabled'}>${esc(t('openCase'))}</button></div>
  <p class="small muted">${esc(t('ruleOnly'))}</p>`;
}
after.engine = () => {
  const out = $('#planOut');
  const bar = () => { const sc = RU.screen(S.hh, S.ents, { date: S.sdate }); $('#mbarT').textContent = sc.errors.length ? '!' : sc.eligible.length + ' · ' + fmt(sc.econ.firstYear) + ' KM'; };
  const upd = () => { readHH(); out.innerHTML = planHTML(); bindOpen(); bar(); };
  out.innerHTML = planHTML(); bindOpen(); bar();
  $('#hhForm').addEventListener('input', upd);
  $('#hhForm').addEventListener('change', e => { if (e.target.id === 'q_jur') { readHH(); render(); return; } if (e.target.id !== 'preset') upd(); });
  $('#mbarB').addEventListener('click', () => out.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  $('#preset').addEventListener('change', e => { const x = RU.SCREEN_TESTS.find(z => z.id === e.target.value); if (!x) return; S.hh = Object.assign({ housing: 'rent', barriers: [] }, clone(x.hh)); if (x.date) S.sdate = x.date; render(); });
  function bindOpen() { const b = $('#openCase'); b && b.addEventListener('click', () => {
    const sc = RU.screen(S.hh, S.ents, { date: S.sdate }); let n = S.cases.filter(c => c.jur === S.hh.jur).length + 101, id = 'RU-' + S.hh.jur + '-' + n;
    while (S.cases.some(c => c.id === id)) id = 'RU-' + S.hh.jur + '-' + (++n);
    const mk = (p, unc) => ({ entId: p.ent.id, stage: 'identified', uncertain: !!unc, dates: { identified: today() }, amountPaid: null, evidence: '', rejectReason: '', docsHave: [] });
    const c = { id, demo: false, jur: S.hh.jur, created: today(), screenedOn: S.sdate, hh: clone(S.hh), items: sc.eligible.map(p => mk(p)).concat(sc.uncertain.map(p => mk(p, true))),
      conflicts: sc.conflicts.map(x => x.key), assigned: 'law', deadline: RU.ymd(new Date(Date.now() + 30 * 864e5)), notes: [], referrals: [], tasks: [], reductions: 0, followups: {}, followupDone: false };
    persist('cases', c); S.caseSel = id; S.caseJur = 'all'; S.caseStageF = 'all'; location.hash = 'clinic';
  }); }
};

/* ---------------- 2. Digital Twin ---------------- */
function vTwin() {
  const list = S.ents.filter(e => e.jur === S.twinJur && !e.deleted && (S.twinStatus === 'all' || e.status === S.twinStatus));
  const sel = S.ents.find(e => e.id === S.twinSel);
  const counts = RU.STATUSES.map(s => [s, S.ents.filter(e => e.jur === S.twinJur && !e.deleted && e.status === s).length]);
  return head('twinT', 'twinP') + `<div class="tabs">${RU.JURS.map(j => `<button type="button" data-tj="${j.id}" aria-pressed="${j.id === S.twinJur}">${esc(j.name)} · ${esc(L(j.area))}</button>`).join('')}</div>
  <div class="tabs"><button type="button" data-ts="all" aria-pressed="${S.twinStatus === 'all'}">${esc(t('all'))}</button>${counts.map(([s, n]) => `<button type="button" data-ts="${s}" aria-pressed="${S.twinStatus === s}">${esc(L(RU.STATUS_L[s]))} · ${n}</button>`).join('')}</div>
  <div class="grid2" style="grid-template-columns:minmax(0,5fr) minmax(0,7fr)"><div><div class="tw"><table><thead><tr><th>${bs() ? 'Pravo' : 'Entitlement'}</th><th class="r">KM</th><th>Status</th></tr></thead><tbody>
  ${list.map(e => `<tr class="click${e.id === S.twinSel ? ' sel' : ''}" data-te="${esc(e.id)}" tabindex="0"><td><b>${esc(L(e.name))}</b><br><span class="small muted">${esc(e.id)} · ${esc(freqTxt(e))} · ${esc(basisTxt(e))} · ${e.financing === 'capped' ? (bs() ? 'ograničeno budžetom' : 'budget-capped') : (bs() ? 'zagarantovano' : 'guaranteed')}</span></td><td class="r num">${e.frequency === 'non-cash' ? '–' : fmt(e.amount)}</td><td>${statusChip(e.status)}</td></tr>`).join('') || `<tr><td colspan="3" class="muted">–</td></tr>`}
  </tbody></table></div><div class="btns" style="margin-top:10px"><button class="btn" type="button" id="addEnt"${can('editTwin') ? '' : ' disabled'}>${esc(t('add'))}</button><button class="btn" type="button" id="modExp">${bs() ? 'Izvezi pravila modula (JSON)' : 'Export module rules (JSON)'}</button><button class="btn" type="button" id="modImpB"${can('editTwin') ? '' : ' disabled'}>${bs() ? 'Uvezi pravila' : 'Import rules'}</button></div>
  <div id="modBox" hidden><label class="f"><span>${bs() ? 'JSON pravila za ovaj modul: [{"id": "...", "rules": {...}, "incomeThreshold": n, "amount": n, "effectiveFrom": "YYYY-MM-DD"}]' : 'Rule set JSON for this module: [{"id": "...", "rules": {...}, "incomeThreshold": n, "amount": n, "effectiveFrom": "YYYY-MM-DD"}]'}</span><textarea id="modTxt" rows="8"></textarea></label><div class="btns"><button class="btn pri" type="button" id="modImp"${can('editTwin') ? '' : ' disabled'}>${bs() ? 'Primijeni uvoz' : 'Apply import'}</button><button class="btn" type="button" id="modCopy">Copy</button></div><p id="modMsg" class="small"></p></div>
  ${can('editTwin') ? '' : `<p class="small muted">${bs() ? 'Uređivanje je dostupno koordinatoru i pravnom timu.' : 'Editing is available to the coordinator and the law team.'}</p>`}</div>
  <div id="entEd">${sel ? entEditor(sel) : `<p class="empty">${bs() ? 'Odaberite pravo za pregled i uređivanje.' : 'Select an entitlement to view and edit it.'}</p>`}</div></div>`;
}
function ruleRow(c, g, i) {
  const ro = can('editTwin') ? '' : ' disabled'; const f = RU.FIELDS[c.f] || { type: 'num' };
  return `<div class="rrow" data-g="${g}" data-i="${i}"><select class="rf" aria-label="Field"${ro}>${Object.keys(RU.FIELDS).map(k => `<option value="${k}"${k === c.f ? ' selected' : ''}>${esc(L(RU.FIELDS[k]))}</option>`).join('')}</select>
  <select class="ro" aria-label="Operator"${ro}>${RU.OPS.map(o => `<option${o === c.op ? ' selected' : ''}>${o}</option>`).join('')}</select>
  ${f.type === 'bool' ? `<select class="rv" aria-label="Value"${ro}><option value="true"${c.v === true ? ' selected' : ''}>true</option><option value="false"${c.v === false ? ' selected' : ''}>false</option></select>` : `<input class="rv" type="number" step="any" aria-label="Value" value="${esc(c.v)}"${ro}>`}
  <button class="btn" type="button" data-rdel aria-label="Remove condition"${ro}>×</button></div>`;
}
function entEditor(e) {
  const ro = can('editTwin') ? '' : ' disabled';
  const inp = (id, lab, val, type = 'text') => `<label class="f"><span>${esc(lab)}</span><input type="${type}" id="${id}" value="${esc(val == null ? '' : val)}"${ro}></label>`;
  const next = RU.STATUS_NEXT[e.status] || [];
  const peers = S.ents.filter(x => x.jur === e.jur && x.id !== e.id && !x.deleted);
  return `<form class="panel" id="entForm"><h3>${esc(L(e.name))} <span class="small muted">${esc(e.id)} · ${esc(JN(e.jur))}</span></h3>
  <div class="btns" style="margin-bottom:10px">${statusChip(e.status)}</div>
  <div class="row2">${inp('e_nen', 'Name (EN)', e.name.en)}${inp('e_nbs', 'Naziv (BS)', e.name.bs)}</div>
  <h4 class="sub">${bs() ? 'Iznos' : 'Amount'}</h4>
  <div class="row2">${inp('e_amt', 'Amount (BAM)', e.amount, 'number')}<label class="f"><span>Frequency</span><select id="e_freq"${ro}>${['monthly', 'one-off', 'annual', 'non-cash'].map(x => `<option${x === e.frequency ? ' selected' : ''}>${x}</option>`).join('')}</select></label>${inp('e_dur', 'Duration (months, blank = open)', e.durationMonths, 'number')}</div>
  <div class="row2"><label class="f"><span>Amount basis</span><select id="e_ab"${ro}>${[['household', 'Per household'], ['perChild', 'Per child'], ['perIndividual', 'Per eligible individual']].map(([v, l]) => `<option value="${v}"${v === e.amountBasis ? ' selected' : ''}>${l}</option>`).join('')}</select></label>
  <label class="f"><span>Count field (per individual)</span><select id="e_cf"${ro}>${Object.keys(RU.FIELDS).filter(k => RU.FIELDS[k].type === 'num' && !/Income|income/.test(k)).map(k => `<option value="${k}"${k === (e.countField || 'careCount') ? ' selected' : ''}>${esc(L(RU.FIELDS[k]))}</option>`).join('')}</select></label>
  <label class="f"><span>Financing</span><select id="e_fin"${ro}>${['guaranteed', 'capped'].map(x => `<option${x === e.financing ? ' selected' : ''}>${x}</option>`).join('')}</select></label></div>
  <h4 class="sub">${bs() ? 'Pravila (uređuju se bez izmjene koda)' : 'Eligibility rules (edited without changing code)'}</h4>
  <p class="small muted" style="margin:0 0 6px">${bs() ? 'Svi uslovi iz grupe "sve" moraju važiti; iz grupe "bar jedan" mora važiti barem jedan. Nepoznat podatak daje rezultat "neizvjesno".' : 'All conditions in "all" must hold; at least one in "any" must hold. A missing answer gives "uncertain".'}</p>
  <div id="rb"><b class="small">all</b>${(e.rules.all || []).map((c, i) => ruleRow(c, 'all', i)).join('')}<button class="btn" type="button" data-radd="all"${ro}>+ all</button>
  <b class="small" style="display:block;margin-top:8px">any</b>${(e.rules.any || []).map((c, i) => ruleRow(c, 'any', i)).join('')}<button class="btn" type="button" data-radd="any"${ro}>+ any</button></div>
  <div class="row2" style="margin-top:10px">${inp('e_thr', 'Reference threshold (BAM, for display)', e.incomeThreshold, 'number')}<label class="f"><span>Threshold basis</span><select id="e_tb"${ro}>${['per equivalent adult', 'per capita', 'household', 'none'].map(x => `<option${x === e.thresholdBasis ? ' selected' : ''}>${x}</option>`).join('')}</select></label>
  ${inp('e_ef', 'Effective from', e.effectiveFrom, 'date')}${inp('e_et', 'Effective to (blank = open)', e.effectiveTo, 'date')}</div>
  <fieldset class="fs"><legend>${bs() ? 'Ne može se primati uz' : 'Conflicts with (mutually exclusive)'}</legend><div class="cbs">${peers.map(p => `<label class="cb"><input type="checkbox" data-cw="${esc(p.id)}"${(e.conflictsWith || []).includes(p.id) ? ' checked' : ''}${ro}>${esc(L(p.name))}</label>`).join('')}</div></fieldset>
  <h4 class="sub">${bs() ? 'Postupak' : 'Procedure'}</h4>
  <div class="row2">${inp('e_inen', 'Institution (EN)', e.institution.en)}${inp('e_inbs', 'Institucija (BS)', e.institution.bs)}</div>
  <label class="f"><span>Required documents (one per line)</span><textarea id="e_docs"${ro}>${esc(e.documents.join('\n'))}</textarea></label>
  <label class="f"><span>Application procedure (one step per line)</span><textarea id="e_proc"${ro}>${esc(e.procedure.join('\n'))}</textarea></label>
  <div class="row2">${inp('e_apen', 'Appeal (EN)', e.appeal.en)}${inp('e_apbs', 'Žalba (BS)', e.appeal.bs)}</div>
  <h4 class="sub">${bs() ? 'Pravna provjera' : 'Legal verification'}</h4>
  <div class="row2">${inp('e_lben', 'Legal basis (EN)', e.legalBasis.en)}${inp('e_lbbs', 'Pravni osnov (BS)', e.legalBasis.bs)}</div>
  <div class="row2">${inp('e_src', 'Official legal source (e.g. Official Gazette no. / year)', e.legalSource)}${inp('e_art', 'Article number', e.article)}<label class="f"><span>Applicable jurisdiction</span><input type="text" value="${esc(JN(e.jur) + ' · ' + L((RU.JURS.find(j => j.id === e.jur) || {}).area))}" disabled></label></div>
  <div class="row2">${inp('e_vd', 'Verification date', e.verifiedDate, 'date')}${inp('e_rev', 'Responsible reviewer', e.reviewer)}
  <label class="f"><span>${bs() ? 'Promijeni status u' : 'Change status to'}</span><select id="e_st"${ro}><option value="${e.status}">${esc(L(RU.STATUS_L[e.status]))} (${bs() ? 'bez promjene' : 'no change'})</option>${next.map(s => `<option value="${s}">${esc(L(RU.STATUS_L[s]))}</option>`).join('')}</select></label></div>
  ${(e.statusLog || []).length ? `<details class="small"><summary><b>${bs() ? 'Historija statusa' : 'Status history'}</b></summary><ul>${e.statusLog.map(l => `<li>${esc(l.d)} · ${esc(l.from)} → ${esc(l.to)} · ${esc(l.by)}${l.note ? ' · ' + esc(l.note) : ''}</li>`).join('')}</ul></details>` : ''}
  <p id="entErr" class="err" role="alert"></p>
  <div class="btns"><button class="btn pri" type="submit"${ro}>${esc(t('save'))}</button>${DEF_ENTS.some(d => d.id === e.id) ? `<button class="btn" type="button" id="entReset"${ro}>${esc(t('reset'))}</button>` : ''}<button class="btn warn" type="button" id="entDel"${ro}>${esc(t('del'))}</button><button class="btn" type="button" id="entClose">${esc(t('cancel'))}</button></div></form>`;
}
function validRules(r) {
  if (!r || typeof r !== 'object' || !Array.isArray(r.all) || (r.any && !Array.isArray(r.any))) return 'Rules need an "all" list and an optional "any" list.';
  for (const c of [...r.all, ...(r.any || [])]) {
    if (!RU.FIELDS[c.f]) return 'Unknown field: ' + c.f;
    if (!RU.OPS.includes(c.op)) return 'Unknown operator: ' + c.op;
    if (RU.FIELDS[c.f].type === 'bool' && typeof c.v !== 'boolean') return c.f + ' needs true or false';
    if (RU.FIELDS[c.f].type === 'num' && (typeof c.v !== 'number' || !isFinite(c.v))) return c.f + ' needs a number';
  }
  return '';
}
const ERRTXT = f => ({ 'missing:legalSource': 'official legal source', 'missing:article': 'article number', 'missing:effectiveFrom': 'effective date', 'missing:verifiedDate': 'verification date', 'missing:reviewer': 'responsible reviewer', 'placeholder:legalBasis': 'actual legal basis (the synthetic placeholder is still there)' }[f] || f);
function readRules() {
  const r = { all: [], any: [] };
  $$('#rb .rrow').forEach(row => { const f = row.querySelector('.rf').value, op = row.querySelector('.ro').value, vi = row.querySelector('.rv'); const v = RU.FIELDS[f].type === 'bool' ? vi.value === 'true' : (vi.value === '' ? NaN : Number(vi.value)); r[row.dataset.g].push({ f, op, v }); });
  return r;
}
after.twin = () => {
  $$('[data-tj]').forEach(b => b.addEventListener('click', () => { S.twinJur = b.dataset.tj; S.twinSel = null; render(); }));
  $$('[data-ts]').forEach(b => b.addEventListener('click', () => { S.twinStatus = b.dataset.ts; render(); }));
  $$('[data-te]').forEach(r => { const go = () => { S.twinSel = r.dataset.te; render(); }; r.addEventListener('click', go); r.addEventListener('keydown', ev => { if (ev.key === 'Enter') go(); }); });
  const box = $('#modBox'), txt = $('#modTxt'), mm = $('#modMsg');
  $('#modExp').addEventListener('click', () => { box.hidden = false; txt.value = JSON.stringify(S.ents.filter(e => e.jur === S.twinJur && !e.deleted).map(e => ({ id: e.id, rules: e.rules, incomeThreshold: e.incomeThreshold, amount: e.amount, amountBasis: e.amountBasis, countField: e.countField, effectiveFrom: e.effectiveFrom, effectiveTo: e.effectiveTo, conflictsWith: e.conflictsWith })), null, 1); mm.textContent = ''; });
  $('#modImpB').addEventListener('click', () => { box.hidden = false; txt.value = ''; txt.focus(); });
  $('#modCopy').addEventListener('click', async () => { try { await navigator.clipboard.writeText(txt.value); mm.textContent = 'Copied.'; } catch (e) { txt.select(); } });
  $('#modImp').addEventListener('click', () => {
    let arr; try { arr = JSON.parse(txt.value); } catch (e) { mm.textContent = 'Not valid JSON.'; mm.className = 'err'; return; }
    if (!Array.isArray(arr)) { mm.textContent = 'Expected a list.'; mm.className = 'err'; return; }
    let n = 0; const errs = [];
    arr.forEach(x => { const e = S.ents.find(z => z.id === x.id && z.jur === S.twinJur); if (!e) { errs.push(x.id + ': not in this module'); return; } if (x.rules) { const v = validRules(x.rules); if (v) { errs.push(x.id + ': ' + v); return; } }
      const u = clone(e); ['rules', 'incomeThreshold', 'amount', 'amountBasis', 'countField', 'effectiveFrom', 'effectiveTo', 'conflictsWith'].forEach(k => { if (x[k] !== undefined) u[k] = x[k]; });
      if (u.status === 'verified') { u.statusLog = (u.statusLog || []).concat({ d: today(), from: 'verified', to: 'update', by: S.role, note: 'Rules changed by import' }); u.status = 'update'; }
      persist('ents', u); n++; });
    mm.className = errs.length ? 'err' : 'okm'; mm.textContent = n + ' updated' + (errs.length ? '. ' + errs.join('; ') : '.');
  });
  const add = $('#addEnt'); add && add.addEventListener('click', () => {
    const id = S.twinJur + '-NEW' + Date.now().toString(36).slice(-4).toUpperCase();
    const e = Object.assign(clone(DEF_ENTS.find(d => d.id === S.twinJur + '-EMG')), { id, code: 'NEW', name: { en: 'New entitlement', bs: 'Novo pravo' }, amount: 0, rules: { all: [{ f: 'eqIncome', op: 'lte', v: 200 }], any: [] }, incomeThreshold: 200, conflictsWith: [], conflictNote: null, status: 'synthetic', statusLog: [] });
    persist('ents', e); S.twinSel = id; render();
  });
  const f = $('#entForm'); if (!f) return;
  const cur = () => S.ents.find(e => e.id === S.twinSel);
  $('#entClose').addEventListener('click', () => { S.twinSel = null; render(); });
  const rs = $('#entReset'); rs && rs.addEventListener('click', () => { const d = DEF_ENTS.find(x => x.id === S.twinSel); persist('ents', d); render(); });
  $('#entDel').addEventListener('click', () => { const e = clone(cur()); e.deleted = true; persist('ents', e); S.twinSel = null; render(); });
  // rule builder: add/remove rows without losing other edits
  const redraw = r => { const e = clone(cur()); e.rules = r; $('#rb').outerHTML = `<div id="rb">${new DOMParser().parseFromString(entEditor(e), 'text/html').querySelector('#rb').innerHTML}</div>`; bindRb(); };
  const bindRb = () => {
    $$('[data-radd]').forEach(b => b.addEventListener('click', () => { const r = readRules(); r[b.dataset.radd].push({ f: 'eqIncome', op: 'lte', v: 0 }); redraw(r); }));
    $$('[data-rdel]').forEach(b => b.addEventListener('click', () => { const row = b.closest('.rrow'); const r = readRules(); r[row.dataset.g].splice(+row.dataset.i, 1); redraw(r); }));
    $$('#rb .rf').forEach(s => s.addEventListener('change', () => { const r = readRules(); const row = s.closest('.rrow'); const c = r[row.dataset.g][+row.dataset.i]; c.v = RU.FIELDS[c.f].type === 'bool' ? true : 0; if (RU.FIELDS[c.f].type === 'bool') c.op = 'eq'; redraw(r); }));
  };
  bindRb();
  f.addEventListener('submit', ev => {
    ev.preventDefault(); const e = clone(cur()), err = $('#entErr'), v = id => $('#' + id).value.trim();
    const rules = readRules(); const ve = validRules(rules); if (ve) { err.textContent = ve; return; }
    const before = JSON.stringify([e.rules, e.amount, e.incomeThreshold, e.effectiveFrom, e.effectiveTo, e.amountBasis]);
    Object.assign(e, { name: { en: v('e_nen'), bs: v('e_nbs') }, legalBasis: { en: v('e_lben'), bs: v('e_lbbs') }, amount: Math.max(0, +v('e_amt') || 0), frequency: v('e_freq'),
      durationMonths: v('e_dur') ? Math.max(1, Math.round(+v('e_dur'))) : null, incomeThreshold: v('e_thr') === '' ? null : +v('e_thr'), thresholdBasis: v('e_tb'), financing: v('e_fin'),
      amountBasis: v('e_ab'), countField: v('e_ab') === 'perIndividual' ? v('e_cf') : null, rules, effectiveFrom: v('e_ef') || null, effectiveTo: v('e_et') || null,
      conflictsWith: $$('[data-cw]').filter(i => i.checked).map(i => i.dataset.cw), institution: { en: v('e_inen'), bs: v('e_inbs') },
      documents: v('e_docs').split('\n').map(s => s.trim()).filter(Boolean), procedure: v('e_proc').split('\n').map(s => s.trim()).filter(Boolean),
      appeal: { en: v('e_apen'), bs: v('e_apbs') }, legalSource: v('e_src'), article: v('e_art'), verifiedDate: v('e_vd'), reviewer: v('e_rev') });
    e.recurring = e.frequency === 'monthly';
    if (e.effectiveFrom && e.effectiveTo && e.effectiveTo < e.effectiveFrom) { err.textContent = 'Effective to is before effective from.'; return; }
    let to = v('e_st');
    if (e.status === 'verified' && to === 'verified' && before !== JSON.stringify([e.rules, e.amount, e.incomeThreshold, e.effectiveFrom, e.effectiveTo, e.amountBasis])) to = 'update';
    if (to !== e.status) {
      const ce = RU.checkStatusChange(e, to);
      if (ce.length) { err.textContent = (bs() ? 'Status se ne može promijeniti. Nedostaje: ' : 'Status cannot change. Missing: ') + ce.map(ERRTXT).join(', ') + '.'; return; }
      e.statusLog = (e.statusLog || []).concat({ d: today(), from: e.status, to, by: t('roles.' + S.role) + (e.reviewer ? ' / ' + e.reviewer : ''), note: to === 'update' ? 'Rule or amount edited after verification' : '' });
      e.status = to;
    }
    persist('ents', e); render();
  });
};

/* ---------------- 3. Clinic ---------------- */
const IST = { identified: { en: 'Identified', bs: 'Utvrđeno' }, verified: { en: 'Legally verified', bs: 'Pravno provjereno' }, docs: { en: 'Documents collected', bs: 'Dokumenti prikupljeni' }, applied: { en: 'Application submitted', bs: 'Zahtjev podnesen' }, pending: { en: 'Approved · payment pending', bs: 'Odobreno · isplata u toku' }, paid: { en: 'Payment verified', bs: 'Isplata provjerena' }, rejected: { en: 'Rejected', bs: 'Odbijeno' }, 'not-eligible': { en: 'Not eligible', bs: 'Nema pravo' } };
const caseLadder = c => { const k = RU.caseStage(c); return `<div class="ladder big">${RU.CASE_STAGES.map((s, i) => `<i class="${i <= k ? 'on' : ''}" title="${esc(L(RU.CASE_STAGE_L[s]))}">${i + 1}. ${esc(L(RU.CASE_STAGE_L[s]))}</i>`).join('')}</div>`; };
function aggPanel(cases) {
  const ix = RU.indicators(cases, S.ents, S.cfg), f = ix.funnel, max = Math.max(1, f.identified);
  const bars = (obj, lab, c) => { const m = Math.max(1, ...Object.values(obj)); return Object.keys(obj).sort((a, b) => obj[b] - obj[a]).map(k => `<div class="bar"><span>${esc(lab ? L(lab[k]) || k : k)}</span><span class="track"><i class="${c || ''}" style="width:${Math.round(100 * obj[k] / m)}%"></i></span><span class="num">${obj[k]}</span></div>`).join(''); };
  const rows = [['identified', IST.identified], ['verified', IST.verified], ['docs', IST.docs], ['applied', IST.applied], ['approved', { en: 'Approved', bs: 'Odobreno' }], ['paid', IST.paid]];
  return `<div class="grid3"><div class="panel"><h3>${bs() ? 'Lanac ostvarivanja' : 'Entitlement chain'}</h3>${rows.map(([k, l]) => `<div class="bar"><span>${esc(L(l))}</span><span class="track"><i style="width:${Math.round(100 * f[k] / max)}%"></i></span><span class="num">${f[k]}</span></div>`).join('')}<div class="bar"><span>${esc(L(IST.rejected))}</span><span class="track"><i class="c" style="width:${Math.round(100 * f.rejected / max)}%"></i></span><span class="num">${f.rejected}</span></div></div>
  <div class="panel"><h3>${bs() ? 'Razlozi odbijanja' : 'Reasons for rejection'}</h3>${bars(ix.reasons, null, 'c') || '<p class="muted">–</p>'}</div>
  <div class="panel"><h3>${bs() ? 'Prijavljene prepreke' : 'Reported barriers'}</h3>${bars(ix.barriers, BAR_L)}</div></div>`;
}
function myTasks() {
  const list = []; S.cases.forEach(c => (c.tasks || []).forEach(tk => { if (!tk.done && (tk.to === S.role || S.role === 'coord')) list.push({ c, tk }); }));
  list.sort((a, b) => (a.tk.due || '').localeCompare(b.tk.due || ''));
  return list;
}
function vClinic() {
  if (!can('viewCases')) return head('clinicT', 'clinicP') + `<p class="chip s-pre" style="white-space:normal;border-radius:10px;padding:9px 14px;font-size:14px;margin:0 0 16px">${esc(t('journNote'))}</p>` + aggPanel(S.cases);
  const td = today();
  const list = S.cases.filter(c => S.caseJur === 'all' || c.jur === S.caseJur).filter(c => S.caseStageF === 'all' || RU.CASE_STAGES[RU.caseStage(c)] === S.caseStageF)
    .filter(c => S.role === 'coord' || c.assigned === S.role || !c.demo || (c.tasks || []).some(tk => tk.to === S.role && !tk.done));
  const sel = S.cases.find(c => c.id === S.caseSel), mt = myTasks();
  return head('clinicT', 'clinicP') + `<div class="tabs"><button type="button" data-cj="all" aria-pressed="${S.caseJur === 'all'}">${esc(t('all'))}</button>${RU.JURS.map(j => `<button type="button" data-cj="${j.id}" aria-pressed="${S.caseJur === j.id}">${esc(j.name)}</button>`).join('')}
  <select id="stF" aria-label="Stage" style="width:auto;min-height:36px"><option value="all">${bs() ? 'Sve faze' : 'All stages'}</option>${RU.CASE_STAGES.map((s, i) => `<option value="${s}"${S.caseStageF === s ? ' selected' : ''}>${i + 1}. ${esc(L(RU.CASE_STAGE_L[s]))}</option>`).join('')}</select></div>
  <div class="grid2"><div>
  <section class="panel" style="margin-bottom:12px"><h3 style="font-size:16px">${bs() ? 'Moji zadaci' : 'My tasks'} · ${esc(t('roles.' + S.role))} (${mt.length})</h3>${mt.slice(0, 6).map(x => `<p class="small" style="margin:4px 0"><a href="#clinic" data-goc="${esc(x.c.id)}">${esc(x.c.id)}</a> · ${esc(x.tk.text)} · <span class="num ${x.tk.due && x.tk.due < td ? 'err' : ''}">${esc(x.tk.due || '')}</span></p>`).join('') || '<p class="small muted">–</p>'}</section>
  <p class="small muted">${S.role === 'coord' ? (bs() ? 'Svi predmeti' : 'All cases') : (bs() ? 'Predmeti vaše discipline, novi predmeti i predmeti sa zadatkom za vas' : 'Cases assigned to your discipline, new cases, and cases with a task for you')} · ${list.length}</p>
  <div class="tw" style="max-height:600px;overflow-y:auto"><table><thead><tr><th>${bs() ? 'Predmet' : 'Case'}</th><th>${bs() ? 'Faza' : 'Stage'}</th><th>${bs() ? 'Rok' : 'Deadline'}</th></tr></thead><tbody>
  ${list.map(c => { const k = RU.caseStage(c), open = k < 8; const late = c.deadline && c.deadline < td && k < 7; return `<tr class="click${c.id === S.caseSel ? ' sel' : ''}" data-cs="${esc(c.id)}" tabindex="0"><td><b>${esc(c.id)}</b><br><span class="small muted">${esc(JN(c.jur))} · ${esc(t('roles.' + c.assigned))}${c.demo ? ' · demo' : ''}</span></td><td class="small">${k + 1}/9 ${esc(L(RU.CASE_STAGE_L[RU.CASE_STAGES[k]]))}</td><td class="num">${late && open ? `<span class="chip s-bad">${esc(c.deadline)}</span>` : esc(c.deadline || '–')}</td></tr>`; }).join('') || `<tr><td colspan="3" class="muted">–</td></tr>`}
  </tbody></table></div></div><div>${sel ? caseDetail(sel) : `<p class="empty">${bs() ? 'Odaberite predmet.' : 'Select a case.'}</p>`}</div></div>`;
}
function caseDetail(c) {
  const byId = Object.fromEntries(S.ents.map(e => [e.id, e])), fx = RU.facts(c.hh), td = today();
  const b = (a, i, lab, cls) => `<button class="btn${cls ? ' ' + cls : ''}" type="button" data-act="${a}" data-i="${i}"${can(a) ? '' : ' disabled'} title="${can(a) ? '' : (bs() ? 'Nije dozvoljeno ovom radnom prostoru' : 'Not permitted for this workspace')}">${esc(lab)}</button>`;
  const act = (it, i) => {
    const e = byId[it.entId] || { documents: [], frequency: 'non-cash' };
    switch (it.stage) {
      case 'identified': return b('verify', i, bs() ? 'Pravno potvrđeno' : 'Legally confirmed', 'pri') + b('notEligible', i, bs() ? 'Nema pravo' : 'Not eligible');
      case 'verified': { const have = it.docsHave || []; const allIn = e.documents.every(d => have.includes(d)); return `<div class="cbs" style="width:100%">${e.documents.map(d => `<label class="cb"><input type="checkbox" data-doc="${i}" value="${esc(d)}"${have.includes(d) ? ' checked' : ''}${can('docs') ? '' : ' disabled'}>${esc(d)}</label>`).join('')}</div>` + `<button class="btn pri" type="button" data-act="docs" data-i="${i}"${can('docs') && allIn ? '' : ' disabled'}>${bs() ? 'Dokumenti prikupljeni' : 'Documents collected'}</button>`; }
      case 'docs': return b('apply', i, bs() ? 'Zahtjev podnesen' : 'Application submitted', 'pri');
      case 'applied': return b('approve', i, bs() ? 'Rješenje: odobreno' : 'Decision: approved', 'pri') + `<select data-rr="${i}" aria-label="Reason" style="width:auto"${can('reject') ? '' : ' disabled'}>${RU.REJECT.map(r => `<option>${esc(r)}</option>`).join('')}</select>` + b('reject', i, bs() ? 'Rješenje: odbijeno' : 'Decision: rejected', 'warn');
      case 'pending': return `<input type="number" min="0" data-pa="${i}" value="${RU.amountFor(e, fx) || 0}" aria-label="Amount paid" style="max-width:110px"${can('pay') ? '' : ' disabled'}><select data-pe="${i}" aria-label="Evidence" style="width:auto"${can('pay') ? '' : ' disabled'}><option>Bank statement</option><option>Payment decision and receipt</option><option>Postal payment slip</option><option>Health card issued</option></select>` + b('pay', i, bs() ? 'Isplata provjerena' : 'Payment verified', 'pri');
      case 'rejected': return b('appeal', i, bs() ? 'Žalba podnesena' : 'Appeal lodged');
      default: return '';
    }
  };
  const k = RU.caseStage(c), fu = RU.canCompleteFollowup(c);
  return `<section class="panel"><h3>${esc(c.id)} · ${esc(JN(c.jur))}</h3>
  <p class="small muted">${bs() ? 'Otvoren' : 'Opened'} ${esc(c.created)} · ${fx.adults} ${bs() ? 'odraslih' : 'adults'}, ${fx.children} ${bs() ? 'djece' : 'children'} · ${fx.income == null ? '?' : fmt(fx.income)} KM / ${bs() ? 'mj.' : 'month'} · ${bs() ? 'sintetičko domaćinstvo' : 'synthetic household'}</p>
  ${caseLadder(c)}
  ${(c.conflicts || []).length ? `<div class="warnbox small"><b>${esc(t('conf'))}:</b> ${c.conflicts.map(esc).join(', ')}</div>` : ''}
  <div class="row2" style="margin-top:10px"><label class="f"><span>${bs() ? 'Vodi predmet' : 'Lead discipline'}</span><select id="c_as"${can('verify') ? '' : ' disabled'}>${['law', 'social', 'econ'].map(r => `<option value="${r}"${r === c.assigned ? ' selected' : ''}>${esc(t('roles.' + r))}</option>`).join('')}</select></label>
  <label class="f"><span>${bs() ? 'Rok' : 'Deadline'}</span><input type="date" id="c_dl" value="${esc(c.deadline || '')}"${can('note') ? '' : ' disabled'}></label>
  <label class="f"><span>${bs() ? 'Praćenje 6 mj.' : 'Follow-up 6 months'}</span><input type="date" id="c_m6" value="${esc((c.followups || {}).m6 || '')}"${can('followup') ? '' : ' disabled'}></label>
  <label class="f"><span>${bs() ? 'Praćenje 12 mj.' : 'Follow-up 12 months'}</span><input type="date" id="c_m12" value="${esc((c.followups || {}).m12 || '')}"${can('followup') ? '' : ' disabled'}></label></div>
  <div style="display:grid;gap:10px;margin:8px 0 14px">${c.items.map((it, i) => { const e = byId[it.entId]; return `<div class="ent${it.uncertain && it.stage === 'identified' ? ' unc' : ''}"><header><h4>${esc(e ? L(e.name) : it.entId)}</h4><span class="chip ${it.stage === 'rejected' || it.stage === 'not-eligible' ? 's-bad' : it.stage === 'paid' ? 's-ok' : 's-pre'}">${esc(L(IST[it.stage] || { en: it.stage }))}</span></header>
  ${it.uncertain && it.stage === 'identified' ? `<p class="small" style="margin:4px 0">${bs() ? 'Neizvjesno pri procjeni: nedostajali su podaci. Pravnik mora utvrditi.' : 'Uncertain at screening: information was missing. The lawyer must establish eligibility.'}</p>` : ''}
  <p class="small muted" style="margin:4px 0 6px">${Object.keys(it.dates || {}).map(d => esc(d) + ' ' + esc(it.dates[d])).join(' · ')}${it.amountPaid != null ? ` · <b>${fmt(it.amountPaid)} KM</b> (${esc(it.evidence)})` : ''}${it.rejectReason ? ` · ${esc(it.rejectReason)}` : ''}</p><div class="btns">${act(it, i)}</div></div>`; }).join('') || `<p class="muted">–</p>`}</div>
  <div class="btns" style="margin-bottom:14px"><button class="btn${fu && k < 8 ? ' pri' : ''}" type="button" id="c_fu"${can('followup') && fu && k < 8 && c.items.length ? '' : ' disabled'}>${k === 8 ? (bs() ? 'Praćenje završeno' : 'Follow-up completed') + ' ' + esc((c.followups || {}).done || '') : (bs() ? 'Završi praćenje' : 'Complete follow-up')}</button><span class="small muted">${fu ? '' : (bs() ? 'Moguće kad su sva prava isplaćena ili odbijena.' : 'Possible once every entitlement is paid or rejected.')}</span></div>
  <div class="grid3" style="grid-template-columns:repeat(auto-fit,minmax(min(100%,240px),1fr))">
  <div><h3 style="font-size:16px">${bs() ? 'Zadaci između disciplina' : 'Tasks between disciplines'}</h3>${(c.tasks || []).map((tk, i) => `<label class="cb small"><input type="checkbox" data-tk="${i}"${tk.done ? ' checked' : ''}${tk.to === S.role || S.role === 'coord' ? '' : ' disabled'}><span><b>${esc(t('roles.' + tk.from))} → ${esc(t('roles.' + tk.to))}</b> · ${esc(tk.text)}${tk.due ? ' · ' + esc(tk.due) : ''}</span></label>`).join('') || '<p class="small muted">–</p>'}
  <div class="row2"><label class="f"><span>${bs() ? 'Za' : 'To'}</span><select id="tk_to"${can('task') ? '' : ' disabled'}>${['law', 'social', 'econ'].map(r => `<option value="${r}">${esc(t('roles.' + r))}</option>`).join('')}</select></label><label class="f"><span>${bs() ? 'Rok' : 'Due'}</span><input type="date" id="tk_due"${can('task') ? '' : ' disabled'}></label></div>
  <label class="f"><span>${bs() ? 'Zadatak (bez ličnih podataka)' : 'Task (no personal data)'}</span><input type="text" id="tk_txt"${can('task') ? '' : ' disabled'}></label><button class="btn" type="button" id="tk_add"${can('task') ? '' : ' disabled'}>${bs() ? 'Dodijeli' : 'Assign task'}</button></div>
  <div><h3 style="font-size:16px">${bs() ? 'Bilješke' : 'Notes'}</h3>${(c.notes || []).map(n => `<p class="small"><b>${esc(t('roles.' + n.role))}</b> · ${esc(n.d)}<br>${esc(n.text)}</p>`).join('') || '<p class="small muted">–</p>'}
  <label class="f"><span>${bs() ? 'Nova bilješka (bez ličnih podataka)' : 'New note (no personal data)'}</span><input type="text" id="c_note"${can('note') ? '' : ' disabled'}></label><button class="btn" type="button" id="c_addnote"${can('note') ? '' : ' disabled'}>${bs() ? 'Dodaj' : 'Add note'}</button></div>
  <div><h3 style="font-size:16px">${bs() ? 'Uputnice' : 'Referrals'}</h3>${(c.referrals || []).map(r => `<p class="small">${esc(r.d)} · ${esc(r.to)}</p>`).join('') || '<p class="small muted">–</p>'}
  <label class="f"><span>${bs() ? 'Uputi na' : 'Refer to'}</span><select id="c_ref"${can('refer') ? '' : ' disabled'}><option>Psychosocial support provider</option><option>Employment service</option><option>Housing support</option><option>Health centre</option><option>Free legal aid office</option></select></label><button class="btn" type="button" id="c_addref"${can('refer') ? '' : ' disabled'}>${bs() ? 'Dodaj uputnicu' : 'Add referral'}</button>
  <label class="f" style="margin-top:12px"><span>${bs() ? 'Smanjenje drugih davanja (KM/mj.)' : 'Reduction in other benefits (BAM/month)'}</span><input type="number" min="0" id="c_red" value="${esc(c.reductions || 0)}"${can('reduce') ? '' : ' disabled'}></label></div></div>
  <p id="c_err" class="err" role="alert"></p></section>`;
}
after.clinic = () => {
  $$('[data-cj]').forEach(b => b.addEventListener('click', () => { S.caseJur = b.dataset.cj; render(); }));
  const sf = $('#stF'); sf && sf.addEventListener('change', () => { S.caseStageF = sf.value; render(); });
  $$('[data-goc]').forEach(a => a.addEventListener('click', ev => { ev.preventDefault(); S.caseSel = a.dataset.goc; render(); }));
  $$('[data-cs]').forEach(r => { const go = () => { S.caseSel = r.dataset.cs; render(); }; r.addEventListener('click', go); r.addEventListener('keydown', ev => { if (ev.key === 'Enter') go(); }); });
  const c0 = S.cases.find(c => c.id === S.caseSel); if (!c0 || !can('viewCases')) return;
  const c = clone(c0), td = today(), save = () => { persist('cases', c); render(); };
  $$('[data-act]').forEach(btn => btn.addEventListener('click', () => {
    const i = +btn.dataset.i, a = btn.dataset.act, pl = {};
    if (a === 'reject') pl.reason = $(`[data-rr="${i}"]`).value;
    if (a === 'pay') { pl.amount = Number($(`[data-pa="${i}"]`).value); pl.evidence = $(`[data-pe="${i}"]`).value; }
    const r = RU.transition(c.items[i], a, pl, td, S.role);
    if (!r.ok) { $('#c_err').textContent = r.error; return; }
    c.items[i] = r.item;
    if (a === 'appeal') (c.notes = c.notes || []).push({ d: td, role: S.role, text: 'Appeal lodged against rejection: ' + (r.item.appealOf || '') });
    save();
  }));
  $$('[data-doc]').forEach(cb => cb.addEventListener('change', () => { const it = c.items[+cb.dataset.doc]; it.docsHave = $$(`[data-doc="${cb.dataset.doc}"]`).filter(x => x.checked).map(x => x.value); save(); }));
  const bindVal = (id, fn) => { const el = $('#' + id); el && el.addEventListener('change', () => { fn(el.value); save(); }); };
  bindVal('c_as', v => c.assigned = v); bindVal('c_dl', v => c.deadline = v); bindVal('c_red', v => c.reductions = Math.max(0, +v || 0));
  bindVal('c_m6', v => (c.followups = c.followups || {}).m6 = v); bindVal('c_m12', v => (c.followups = c.followups || {}).m12 = v);
  $('#c_fu').addEventListener('click', () => { if (!RU.canCompleteFollowup(c) || !can('followup')) return; c.followupDone = true; (c.followups = c.followups || {}).done = td; save(); });
  $('#c_addnote').addEventListener('click', () => { const v = $('#c_note').value.trim(); if (!v) return; (c.notes = c.notes || []).push({ d: td, role: S.role, text: v }); save(); });
  $('#c_addref').addEventListener('click', () => { (c.referrals = c.referrals || []).push({ d: td, to: $('#c_ref').value, by: S.role }); save(); });
  $('#tk_add').addEventListener('click', () => { const v = $('#tk_txt').value.trim(); if (!v) return; (c.tasks = c.tasks || []).push({ id: 't' + Date.now().toString(36), from: S.role, to: $('#tk_to').value, text: v, due: $('#tk_due').value, done: false }); save(); });
  $$('[data-tk]').forEach(cb => cb.addEventListener('change', () => { c.tasks[+cb.dataset.tk].done = cb.checked; save(); }));
};

/* ---------------- 4. Economics ---------------- */
function vEcon() {
  const cfg = S.cfg, P = RU.programEcon(S.cases, S.ents, cfg), line = RU.povertyLine(cfg);
  const succ = P.rows.filter(r => r.e.successful).sort((a, b) => a.e.eqBefore - b.e.eqBefore);
  const mx = Math.max(line * 1.4, ...succ.map(r => r.e.eqAfter)), pos = v => Math.min(100, 100 * v / mx).toFixed(1);
  const sel = can('viewCases') ? (S.cases.find(c => c.id === S.econCase) || succ[0] && succ[0].c) : null;
  const ce = sel ? RU.caseEcon(sel, S.ents, cfg) : null, ro = can('editCfg') ? '' : ' disabled';
  const row = (lab, v, note, cls) => `<tr${cls ? ` class="${cls}"` : ''}><td>${esc(lab)}${note ? `<br><span class="small muted">${esc(note)}</span>` : ''}</td><td class="r num">${v}</td></tr>`;
  const grp = l => `<tr class="grp"><td colspan="2">${esc(l)}</td></tr>`;
  return head('econT', 'econP') + `<div class="kpis">
  <div class="kpi"><b>${P.screened}</b><span>${bs() ? 'domaćinstava procijenjeno' : 'households screened'}</span></div>
  <div class="kpi"><b>${P.successful}</b><span>${bs() ? 'uspješnih (redovna novčana isplata)' : 'successful (recurring cash paid)'} · ${pct(P.successRate)}</span></div>
  <div class="kpi"><b class="num">${fmt(P.paidAnnualRecurring)} KM</b><span>${bs() ? 'redovne isplate, godišnje' : 'recurring payments, annualised'}</span></div>
  <div class="kpi"><b class="num">${fmt(P.paidOneOff)} KM</b><span>${bs() ? 'jednokratne isplate (odvojeno)' : 'one-off payments (separate)'}</span></div>
  <div class="kpi"><b class="num">$${fmt(P.costPerSuccessful)}</b><span>${bs() ? 'trošak po uspješnom domaćinstvu' : 'cost per successful household'}</span></div></div>
  <div class="grid2"><section class="panel"><h3>${bs() ? 'Ekvivalentni prihod prije i poslije' : 'Equivalised income before and after'}</h3>
  <p class="small muted">${bs() ? 'Siva tačka: prije. Zelena: poslije provjerenih redovnih isplata, umanjeno za gubitak drugih davanja. Crvena linija' : 'Grey: before. Green: after verified recurring payments, net of lost benefits. Red line'}: ${fmt(line, 2)} KM, ${esc(RU.SCALES[cfg.scale] ? L(RU.SCALES[cfg.scale]) : cfg.scale)}. ${P.liftedOut} ${bs() ? 'domaćinstava prešlo liniju' : 'households crossed the line'}.</p>
  <div>${succ.map(r => `<div class="dbrow"><span ${can('viewCases') ? `class="click" data-ec="${esc(r.c.id)}" role="button" tabindex="0"` : ''}>${can('viewCases') ? esc(r.c.id.replace('RU-', '')) : esc(JN(r.c.jur))}</span><div class="db"><span class="pl" style="left:${pos(line)}%"></span><span class="ln" style="left:${pos(r.e.eqBefore)}%;width:${Math.max(0, pos(r.e.eqAfter) - pos(r.e.eqBefore)).toFixed(1)}%"></span><span class="a" style="left:${pos(r.e.eqBefore)}%"></span><span class="b" style="left:${pos(r.e.eqAfter)}%"></span></div><span class="num">${r.e.eqAfter >= r.e.eqBefore ? '+' : ''}${fmt(r.e.eqAfter - r.e.eqBefore)} KM</span></div>`).join('') || '<p class="empty">–</p>'}</div></section>
  <section class="panel">${ce ? `<h3>${bs() ? 'Procjena predmeta' : 'Case assessment'} · ${esc(sel.id)}</h3><div class="tw"><table><tbody>
  ${row(t('eIncome'), fmt(ce.baseline) + ' KM')}
  ${grp(bs() ? 'Potencijalno (projekcija, nije provjereno)' : 'Potential (projection, not verified)')}
  ${row(t('eMon'), fmt(ce.potMonthly) + ' KM')}${row(t('eAnn'), fmt(ce.potAnnualRecurring) + ' KM', bs() ? 'uz ograničeno trajanje gdje postoji' : 'respects fixed durations')}${row(t('eOne'), fmt(ce.potOneOff) + ' KM')}${row(t('eNon'), ce.potNonCash)}${row(t('eFirst'), fmt(ce.potFirstYear) + ' KM', bs() ? 'redovno godišnje + jednokratno' : 'annualised recurring + one-off')}
  ${grp(bs() ? 'Stručno provjereno' : 'Professionally verified')}
  ${row(bs() ? 'Provjerena redovna davanja / mj.' : 'Verified recurring / month', fmt(ce.verMonthly) + ' KM')}${row(bs() ? 'Provjerena jednokratna' : 'Verified one-off', fmt(ce.verOneOff) + ' KM')}
  ${grp(bs() ? 'Stvarno isplaćeno (dokaz o isplati)' : 'Actually received (payment evidence)')}
  ${row(bs() ? 'Redovne isplate / mj.' : 'Recurring payments / month', fmt(ce.paidMonthly) + ' KM')}${row(bs() ? 'Jednokratne isplate' : 'One-off payments', fmt(ce.paidOneOff) + ' KM', bs() ? 'nisu uključene u godišnji redovni prihod' : 'not included in annualised recurring income')}${row(bs() ? 'Smanjenje drugih davanja / mj.' : 'Reduction in other benefits / month', '−' + fmt(ce.reductions) + ' KM')}
  ${row(bs() ? 'Neto dobitak / mj.' : 'Net household gain / month', fmt(ce.netMonthly) + ' KM', '', 'hl')}${row(bs() ? 'Neto redovni dobitak, godišnje' : 'Net recurring gain, annualised', fmt(ce.netAnnualRecurring) + ' KM', '', 'hl')}${row(t('ePct'), pct(ce.pctIncrease), '', 'hl')}
  ${grp(bs() ? 'Siromaštvo' : 'Poverty')}
  ${row(bs() ? 'Ekvivalentni prihod prije → poslije' : 'Equivalised income before → after', fmt(ce.eqBefore) + ' → ' + fmt(ce.eqAfter) + ' KM', (bs() ? 'skala ' : 'scale ') + ce.eqScale.toFixed(2))}${row(bs() ? 'Jaz siromaštva prije → poslije' : 'Poverty gap before → after', fmt(ce.gapBefore) + ' → ' + fmt(ce.gapAfter) + ' KM')}
  </tbody></table></div>` : `<p class="empty">${esc(t('journNote'))}</p>`}</section></div>
  <div class="grid2" style="margin-top:20px"><form class="panel" id="cfgForm"><h3>${bs() ? 'Postavke ekonomije' : 'Economics settings'}</h3>
  <div class="row2"><label class="f"><span>${bs() ? 'Ekvivalentna skala' : 'Equivalence scale'}</span><select id="g_sc"${ro}>${Object.keys(RU.SCALES).map(k => `<option value="${k}"${k === cfg.scale ? ' selected' : ''}>${esc(L(RU.SCALES[k]))}</option>`).join('')}</select></label><label class="f"><span>KM / USD</span><input type="number" step="0.01" id="g_fx" value="${cfg.fx}"${ro}></label></div>
  <b class="small">${bs() ? 'Linije siromaštva (KM/mj. po ekv. odraslom)' : 'Poverty thresholds (BAM/month per equivalent adult)'}</b>
  ${cfg.povertyLines.map((l, i) => `<div class="rrow" style="grid-template-columns:auto minmax(0,1fr) 120px"><input type="radio" name="pl" value="${esc(l.id)}"${l.id === cfg.povertyLineId ? ' checked' : ''} aria-label="Active"${ro}><input type="text" data-pll="${i}" value="${esc(l.label)}" aria-label="Label"${ro}><input type="number" step="0.01" data-plv="${i}" value="${esc(l.value)}" aria-label="Value"${ro}></div>`).join('')}
  <button class="btn" type="button" id="plAdd"${ro}>+ ${bs() ? 'linija' : 'threshold'}</button>
  <div class="row2" style="margin-top:10px"><label class="f"><span>${bs() ? 'Budžet (USD)' : 'Pilot budget (USD)'}</span><input type="number" id="g_b" value="${cfg.budgetUSD}"${ro}></label><label class="f"><span>${bs() ? 'Planirano procijeniti' : 'Planned households screened'}</span><input type="number" id="g_ps" value="${cfg.plannedScreened}"${ro}></label></div>
  <p class="small muted">${bs() ? 'Linija ABS 2021/22 se zasniva na potrošnji, pa je poređenje s prihodom ilustrativno. Pravila prava uvijek koriste vlastitu (sintetičku) OECD-modificiranu skalu; ova postavka mijenja samo analizu blagostanja.' : 'The HBS 2021/22 line is consumption-based, so comparison with income is illustrative. Eligibility rules always use their own (synthetic) OECD-modified scale; this setting changes the welfare analysis only.'}</p>
  <button class="btn pri" type="submit"${ro}>${esc(t('save'))}</button>${can('editCfg') ? '' : `<p class="small muted">${bs() ? 'Postavke mijenjaju ekonomija i koordinator.' : 'Settings are changed by Economics and the coordinator.'}</p>`}</form>
  <section class="panel"><h3>${bs() ? 'Scenariji (bruto, godišnje)' : 'Scenarios (gross, annualised)'}</h3><div class="tw"><table><thead><tr><th>${bs() ? 'Scenarij' : 'Scenario'}</th><th class="r">${bs() ? 'Uspješnih' : 'Successful'}</th><th class="r">KM/${bs() ? 'god.' : 'yr'}</th><th class="r">${bs() ? 'Ukupno KM' : 'Total BAM'}</th><th class="r">$/USD</th><th class="r">$/${bs() ? 'uspj.' : 'success'}</th></tr></thead><tbody>
  ${cfg.scenarios.map((s, i) => { const r = RU.scenario(s, cfg); return `<tr><td>${esc({ conservative: bs() ? 'Konzervativni' : 'Conservative', base: bs() ? 'Osnovni' : 'Base case', high: bs() ? 'Viši učinak' : 'Higher-performance' }[s.id] || s.id)}<br><span class="small muted">${pct(r.successRate)} ${bs() ? 'procijenjenih' : 'of screened'}</span></td><td class="r"><input type="number" data-ss="${i}" value="${s.successful}" style="max-width:90px"${ro}></td><td class="r"><input type="number" data-sa="${i}" value="${s.annualBAM}" style="max-width:90px"${ro}></td><td class="r num">${fmt(r.aggBAM)}</td><td class="r num">${fmt(r.perUSD, 2)}</td><td class="r num">${fmt(r.perSuccessful)}</td></tr>`; }).join('')}
  </tbody></table></div><p class="small muted">${bs() ? 'Bruto transferi nisu neto ekonomska vrijednost: svaka isplata je i javni rashod. Neto vrijednost zavisi od toga koliko bi domaćinstava ostvarilo pravo i bez podrške, što će mjeriti Faza 2.' : 'Gross transfers are not net economic value: every payment is also public expenditure. Net value depends on how many households would have claimed without support, which Stage 2 will measure.'}</p></section></div>`;
}
after.economics = () => {
  $$('[data-ec]').forEach(x => { const go = () => { S.econCase = x.dataset.ec; render(); }; x.addEventListener('click', go); x.addEventListener('keydown', ev => { if (ev.key === 'Enter') go(); }); });
  const f = $('#cfgForm'); if (!f || !can('editCfg')) return;
  const read = () => { const c = clone(S.cfg); c.scale = $('#g_sc').value; c.fx = Math.max(0.01, +$('#g_fx').value || 1.8); c.budgetUSD = Math.max(1, +$('#g_b').value || 1); c.plannedScreened = Math.max(1, +$('#g_ps').value || 1);
    $$('[data-pll]').forEach(i => c.povertyLines[+i.dataset.pll].label = i.value); $$('[data-plv]').forEach(i => c.povertyLines[+i.dataset.plv].value = Math.max(0, +i.value || 0));
    const r = $('input[name=pl]:checked'); if (r) c.povertyLineId = r.value;
    $$('[data-ss]').forEach(i => c.scenarios[+i.dataset.ss].successful = Math.max(1, +i.value || 1)); $$('[data-sa]').forEach(i => c.scenarios[+i.dataset.sa].annualBAM = Math.max(0, +i.value || 0)); return c; };
  f.addEventListener('submit', ev => { ev.preventDefault(); persist('cfg', read()); render(); });
  $$('[data-ss],[data-sa]').forEach(i => i.addEventListener('change', () => { persist('cfg', read()); render(); }));
  $('#plAdd').addEventListener('click', () => { const c = read(); c.povertyLines.push({ id: 'l' + Date.now().toString(36), label: 'New threshold', value: 0 }); persist('cfg', c); render(); });
};

/* ---------------- 5. Index ---------------- */
function vIndex() {
  const cases = S.cases.filter(c => S.ixJur === 'all' || c.jur === S.ixJur), ix = RU.indicators(cases, S.ents, S.cfg), f = ix.funnel, max = Math.max(1, f.identified);
  const dim = (n, title, items) => `<section class="panel"><h3>${n}. ${esc(title)}</h3>${items.map(([v, l]) => `<div class="kpi" style="border-top-width:1px"><b class="num">${v}</b><span>${esc(l)}</span></div>`).join('')}</section>`;
  const chain = [['identified', bs() ? 'Potencijalna prava (procjena)' : 'Potential entitlements (screening)'], ['verified', bs() ? 'Pravno provjereno' : 'Professionally verified eligibility'], ['docs', bs() ? 'Dokumenti prikupljeni' : 'Documents collected'], ['applied', bs() ? 'Podneseni zahtjevi' : 'Applications submitted'], ['approved', bs() ? 'Odobreno' : 'Approved'], ['paid', bs() ? 'Stvarne isplate (dokaz)' : 'Actual payments (evidence)']];
  return head('indexT', 'indexP') + `<div class="tabs"><button type="button" data-ij="all" aria-pressed="${S.ixJur === 'all'}">${esc(t('all'))}</button>${RU.JURS.map(j => `<button type="button" data-ij="${j.id}" aria-pressed="${S.ixJur === j.id}">${esc(j.name)}</button>`).join('')}</div>
  <section class="panel" style="margin-bottom:16px"><h3>${bs() ? 'Lanac: svaka faza posebno' : 'The chain, each stage counted separately'}</h3>
  ${chain.map(([k, l]) => `<div class="bar" style="grid-template-columns:minmax(120px,260px) minmax(0,1fr) max-content"><span>${esc(l)}</span><span class="track"><i style="width:${Math.round(100 * f[k] / max)}%"></i></span><span class="num">${f[k]}</span></div>`).join('')}
  <p class="small muted">${f.notEligible} ${bs() ? 'nije potvrđeno pri pravnoj provjeri' : 'not confirmed at legal verification'} · ${f.rejected} ${bs() ? 'odbijeno' : 'rejected'} · ${f.pending} ${bs() ? 'čeka isplatu' : 'awaiting payment'}</p></section>
  <div class="grid3">
  ${dim(1, bs() ? 'Jaz u pravima' : 'Entitlement gap', [[fmt(ix.potentialMonthly) + ' KM', bs() ? 'potencijalno redovno mjesečno' : 'potential recurring per month'], [fmt(ix.paidMonthly) + ' KM', bs() ? 'stvarno isplaćeno mjesečno' : 'actually paid per month'], [pct(ix.recoveredShare), bs() ? 'jaza zatvoreno' : 'of the gap closed']])}
  ${dim(2, bs() ? 'Povrat prihoda' : 'Income recovery', [[fmt(ix.paidAnnualRecurring) + ' KM', bs() ? 'redovno, godišnje, bruto' : 'recurring, annualised, gross'], [fmt(ix.netAnnualRecurring) + ' KM', bs() ? 'neto nakon gubitka drugih davanja' : 'net of lost benefits'], [fmt(ix.paidOneOff) + ' KM', bs() ? 'jednokratno (odvojeno)' : 'one-off (separate)']])}
  ${dim(3, bs() ? 'Administrativna dostupnost' : 'Administrative accessibility', [[ix.avgDays == null ? '–' : fmt(ix.avgDays) + (bs() ? ' dana' : ' days'), bs() ? 'prosjek od utvrđivanja do isplate' : 'average from identification to payment'], [fmt(ix.avgDocs, 1), bs() ? 'dokumenata po zahtjevu' : 'documents per claim'], [pct(ix.approvalRate), bs() ? 'odobreno od donesenih rješenja' : 'of decisions approved']])}
  ${dim(4, bs() ? 'Ekonomska efikasnost' : 'Economic efficiency', [['$' + fmt(ix.costPerScreened, 2), bs() ? 'po procijenjenom domaćinstvu' : 'per household screened'], ['$' + fmt(ix.costPerSuccessful), bs() ? 'po uspješnom domaćinstvu' : 'per successful household'], ['$' + fmt(ix.grossPerUSD, 2), bs() ? 'bruto isplata po dolaru' : 'gross paid per dollar']])}
  ${dim(5, bs() ? 'Fiskalni i institucionalni učinak' : 'Fiscal and institutional impact', [[fmt(ix.fiscal.totalAnnual) + ' KM', bs() ? 'dodatni javni rashod godišnje' : 'added public expenditure per year'], [fmt(ix.fiscal.guaranteedAnnual) + ' KM', bs() ? 'zakonom zagarantovana prava' : 'legally guaranteed benefits'], [fmt(ix.fiscal.cappedAnnual) + ' KM', bs() ? 'ograničena budžetom (rizik istiskivanja)' : 'budget-capped (displacement risk)']])}
  </div><p class="small muted" style="margin-top:12px">${bs() ? 'Indeks je višedimenzionalni okvir, ne sastavljeni rezultat. Svi podaci su sintetički.' : 'The Index is a multidimensional framework, not a composite score. All data are synthetic.'}</p>`;
}
after.index = () => $$('[data-ij]').forEach(b => b.addEventListener('click', () => { S.ixJur = b.dataset.ij; render(); }));

/* ---------------- 6. Institutions ---------------- */
function jurStats() {
  const pool = S.cases.filter(c => S.instDemo || !c.demo);
  return RU.JURS.map(j => { const cs = pool.filter(c => c.jur === j.id), ix = RU.indicators(cs, S.ents, S.cfg); const top = Object.keys(ix.barriers).sort((a, b) => ix.barriers[b] - ix.barriers[a])[0]; return { j, cs, ix, top }; });
}
const IND = [
  ['screened', { en: 'Households screened', bs: 'Procijenjena domaćinstva' }, s => fmt(s.ix.funnel.screened), s => s.ix.funnel.screened],
  ['identified', { en: 'Potentially unclaimed entitlements', bs: 'Potencijalno neostvarena prava' }, s => fmt(s.ix.funnel.identified), s => s.ix.funnel.identified],
  ['verified', { en: 'Professionally verified eligibility', bs: 'Stručno potvrđeno pravo' }, s => fmt(s.ix.funnel.verified), s => s.ix.funnel.verified],
  ['applied', { en: 'Applications submitted', bs: 'Podneseni zahtjevi' }, s => fmt(s.ix.funnel.applied), s => s.ix.funnel.applied],
  ['approved', { en: 'Approved applications', bs: 'Odobreni zahtjevi' }, s => fmt(s.ix.funnel.approved), s => s.ix.funnel.approved],
  ['paid', { en: 'Actual payments received', bs: 'Primljene isplate' }, s => fmt(s.ix.funnel.paid), s => s.ix.funnel.paid],
  ['rec', { en: 'Annualised recurring income gains (BAM)', bs: 'Godišnji redovni prihod (KM)' }, s => fmt(s.ix.paidAnnualRecurring), s => s.ix.paidAnnualRecurring],
  ['one', { en: 'One-off payments (BAM)', bs: 'Jednokratne isplate (KM)' }, s => fmt(s.ix.paidOneOff), s => s.ix.paidOneOff],
  ['days', { en: 'Average processing time (days)', bs: 'Prosječno trajanje (dana)' }, s => s.ix.avgDays == null ? '–' : fmt(s.ix.avgDays), s => s.ix.avgDays || 0],
  ['bar', { en: 'Most reported administrative barrier', bs: 'Najčešća administrativna prepreka' }, s => s.top ? L(BAR_L[s.top]) : '–', null],
  ['cps', { en: 'Cost per household screened (USD)', bs: 'Trošak po procijenjenom domaćinstvu (USD)' }, s => fmt(s.ix.costPerScreened, 2), s => s.ix.costPerScreened],
  ['cpsu', { en: 'Cost per successful household (USD)', bs: 'Trošak po uspješnom domaćinstvu (USD)' }, s => fmt(s.ix.costPerSuccessful), s => s.ix.costPerSuccessful || 0]
];
function vInst() {
  const st = jurStats();
  const mini = (k, lab, f, g) => { const mx = Math.max(1e-9, ...st.map(g)); return `<div class="panel"><h3 style="font-size:15px">${esc(lab)}</h3>${st.map(s => `<div class="bar" style="grid-template-columns:80px minmax(0,1fr) max-content"><span>${esc(s.j.name)}</span><span class="track"><i style="width:${Math.round(100 * g(s) / mx)}%"></i></span><span class="num">${f(s)}</span></div>`).join('')}</div>`; };
  return head('instT', 'instP') + `<label class="cb" style="margin-bottom:10px"><input type="checkbox" id="instDemo"${S.instDemo ? ' checked' : ''}>${bs() ? 'Uključi sintetičke demo predmete' : 'Include synthetic demo cases'} (${S.cases.filter(c => c.demo).length}) · ${bs() ? 'predmeti uneseni kroz aplikaciju' : 'cases entered through the app'}: ${S.cases.filter(c => !c.demo).length}</label>
  <div class="tw" style="margin-bottom:16px"><table><thead><tr><th></th>${st.map(s => `<th class="r">${esc(s.j.name)}<br><span class="small">${esc(L(s.j.area))}</span></th>`).join('')}</tr></thead><tbody>
  ${IND.map(([k, l, f]) => `<tr><td>${esc(L(l))}</td>${st.map(s => `<td class="r${k === 'bar' ? '' : ' num'}">${esc(f(s))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
  <div class="grid3">${mini('rec', bs() ? 'Godišnji redovni prihod (KM)' : 'Annualised recurring gains (BAM)', s => fmt(s.ix.paidAnnualRecurring), s => s.ix.paidAnnualRecurring)}${mini('days', bs() ? 'Prosječno trajanje (dana)' : 'Average processing time (days)', s => s.ix.avgDays == null ? '–' : fmt(s.ix.avgDays), s => s.ix.avgDays || 0)}${mini('cpsu', bs() ? 'USD po uspješnom domaćinstvu' : 'USD per successful household', s => fmt(s.ix.costPerSuccessful), s => s.ix.costPerSuccessful || 0)}</div>
  <h3 style="margin:22px 0 8px">${bs() ? 'Administrativne prepreke i odbijanja' : 'Administrative barriers and rejections'}</h3>${aggPanel(S.cases.filter(c => S.instDemo || !c.demo))}
  <section class="panel" style="margin-top:16px"><h3>${bs() ? 'Izvoz anonimiziranih izvještaja' : 'Export anonymised reports'}</h3><p class="small muted">${bs() ? 'Bez ID-ova predmeta, bilješki i tačnih prihoda; prihod je u rasponima.' : 'No case IDs, notes or exact incomes; income is banded.'}</p>
  <div class="btns"><button class="btn" type="button" data-ex="agg">CSV · ${bs() ? 'po lokaciji' : 'by jurisdiction'}</button><button class="btn" type="button" data-ex="rows">CSV · ${bs() ? 'anonimizirani redovi' : 'anonymised rows'}</button><button class="btn" type="button" data-ex="json">JSON</button><button class="btn" type="button" data-ex="md">Markdown</button></div>
  <p id="exMsg" class="small"></p><textarea id="exOut" rows="8" readonly hidden></textarea><button class="btn" type="button" id="exCopy" hidden>Copy</button></section>`;
}
function band(x) { return x == null ? 'unknown' : x < 300 ? '0-299' : x < 600 ? '300-599' : x < 900 ? '600-899' : x < 1200 ? '900-1199' : '1200+'; }
function exportData(kind) {
  const st = jurStats(), q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
  if (kind === 'agg') return { name: 'rights-within-reach-by-jurisdiction.csv', type: 'text/csv', text: ['jurisdiction,' + IND.map(x => x[0]).join(',')].concat(st.map(s => [s.j.name].concat(IND.map(x => x[3] ? (Math.round(x[3](s) * 100) / 100) : (s.top || ''))).map(q).join(','))).join('\n') };
  if (kind === 'rows') { const rows = S.cases.filter(c => S.instDemo || !c.demo).map(c => { const fx = RU.facts(c.hh), e = RU.caseEcon(c, S.ents, S.cfg); return [JN(c.jur), fx.size, fx.children, band(fx.income), c.items.length, c.items.filter(i => i.stage === 'paid').length, c.items.filter(i => i.stage === 'rejected').length, Math.round(e.paidAnnualRecurring), Math.round(e.paidOneOff), e.successful ? 1 : 0, RU.CASE_STAGES[RU.caseStage(c)], (c.hh.barriers || []).join(' ')].map(q).join(','); });
    rows.sort(); return { name: 'rights-within-reach-anonymised-rows.csv', type: 'text/csv', text: ['jurisdiction,household_size,children,income_band_bam,entitlements_identified,paid,rejected,recurring_bam_year,one_off_bam,successful,case_stage,barriers'].concat(rows).join('\n') }; }
  if (kind === 'json') return { name: 'rights-within-reach-report.json', type: 'application/json', text: JSON.stringify({ generated: today(), synthetic: true, includesDemoCases: S.instDemo, jurisdictions: st.map(s => { const o = { name: s.j.name }; IND.forEach(x => o[x[0]] = x[3] ? Math.round(x[3](s) * 100) / 100 : s.top || null); return o; }) }, null, 2) };
  return { name: 'rights-within-reach-report.md', type: 'text/markdown', text: `# RIGHTS WITHIN REACH – anonymised institutional report (${today()})\n\nSynthetic prototype data${S.instDemo ? ', including seeded demo cases' : ''}. All figures computed from case records.\n\n| Indicator | ${st.map(s => s.j.name).join(' | ')} |\n|---|${st.map(() => '---:').join('|')}|\n` + IND.map(x => `| ${x[1].en} | ${st.map(s => x[2](s)).join(' | ')} |`).join('\n') + '\n' };
}
after.institutions = () => {
  $('#instDemo').addEventListener('change', e => { S.instDemo = e.target.checked; render(); });
  $$('[data-ex]').forEach(b => b.addEventListener('click', async () => {
    const x = exportData(b.dataset.ex), out = $('#exOut'), msg = $('#exMsg'), cp = $('#exCopy');
    out.hidden = false; out.value = x.text; cp.hidden = false;
    cp.onclick = async () => { try { await navigator.clipboard.writeText(x.text); msg.textContent = 'Copied.'; } catch (e) { out.select(); } };
    await saveFile(x.name, x.type, x.text, msg);
  }));
};

/* ---------------- Tests ---------------- */
let lastRun = null;
const CATS = { positive: 'Positive eligibility', negative: 'Negative eligibility', boundary: 'Income threshold boundary', missing: 'Missing information', invalid: 'Invalid input', conflict: 'Conflicting benefits', existing: 'Existing benefit recipients', composition: 'Household composition', jurisdiction: 'Jurisdiction change', dates: 'Effective dates', economics: 'Economic calculation accuracy / one-off vs recurring', workflow: 'Case management workflow', legal: 'Legal aid and legal verification', environment: 'Environmental rights' };
const show = o => Object.keys(o || {}).map(k => k + ': ' + (Array.isArray(o[k]) ? (o[k].join(', ') || '—') : typeof o[k] === 'object' && o[k] ? JSON.stringify(o[k]) : String(o[k]))).join('\n');
function runTests(useCurrent) { lastRun = { at: new Date().toLocaleString('en-GB'), db: useCurrent ? 'current' : 'default', rows: RU.runAll(useCurrent ? S.ents : null) }; return lastRun; }
function vTests() {
  const r = lastRun || runTests(false), p = r.rows.filter(x => x.pass).length, f = r.rows.length - p;
  const byCat = {}; r.rows.forEach(x => (byCat[x.cat] = byCat[x.cat] || []).push(x));
  return head('testsT', 'testsP') + `<div class="kpis"><div class="kpi"><b>${r.rows.length}</b><span>${bs() ? 'testova' : 'tests'}</span></div><div class="kpi"><b>${p}</b><span>${bs() ? 'prošlo' : 'passed'}</span></div><div class="kpi" style="border-color:${f ? 'var(--coral)' : 'var(--g)'}"><b>${f}</b><span>${bs() ? 'palo' : 'failed'}</span></div><div class="kpi"><b class="small" style="font-size:16px">${esc(r.at)}</b><span>${r.db === 'current' ? (bs() ? 'trenutna (uređena) baza' : 'current (edited) database') : (bs() ? 'izvorna baza' : 'default database')}</span></div></div>
  <div class="btns" style="margin-bottom:12px"><button class="btn pri" type="button" data-run="0">${bs() ? 'Pokreni na izvornoj bazi' : 'Run on default database'}</button><button class="btn" type="button" data-run="1">${bs() ? 'Pokreni na trenutnoj bazi' : 'Run on current database'}</button><button class="btn" type="button" id="trMd">${bs() ? 'Preuzmi izvještaj (Markdown)' : 'Download report (Markdown)'}</button><button class="btn" type="button" id="trJson">JSON</button><span id="trMsg" class="small"></span></div>
  ${Object.keys(CATS).filter(c => byCat[c]).map(c => `<h3 style="font-size:16px;margin:16px 0 6px">${esc(CATS[c])} · ${byCat[c].filter(x => x.pass).length}/${byCat[c].length}</h3><div class="tw"><table class="stack"><thead><tr><th>ID</th><th>Test</th><th>Expected</th><th>Actual</th><th></th></tr></thead><tbody>
  ${byCat[c].map(x => `<tr><td><b>${esc(x.id)}</b></td><td>${esc(x.desc)}</td><td class="small"><pre class="cell">${esc(show(x.expected))}</pre></td><td class="small"><pre class="cell">${esc(show(x.actual))}</pre></td><td>${x.pass ? '<span class="chip s-ok">PASS</span>' : '<span class="chip s-bad">FAIL</span>'}</td></tr>`).join('')}</tbody></table></div>`).join('')}
  <p class="small muted">${bs() ? 'Ekonomski i workflow testovi uvijek koriste fiksnu izvornu bazu. Testovi procjene na trenutnoj bazi mogu pasti nakon izmjena pravila, namjerno.' : 'Economics and workflow tests always use the fixed default dataset. Screening tests on the current database may fail after rule edits; this is intended.'}</p>`;
}
function testReportMd(r) {
  const p = r.rows.filter(x => x.pass).length;
  return `# RIGHTS WITHIN REACH – automated test report\n\nRun: ${r.at} · database: ${r.db} · version ${RU.VERSION}\n\n**${p} passed, ${r.rows.length - p} failed, ${r.rows.length} total.** Expected results are hand-written in core.js (SCREEN_TESTS, ECON_TESTS, WF_TESTS).\n\n| ID | Category | Test | Expected | Actual | Result |\n|---|---|---|---|---|---|\n` +
    r.rows.map(x => `| ${x.id} | ${CATS[x.cat] || x.cat} | ${x.desc} | ${show(x.expected).replace(/\n/g, '<br>')} | ${show(x.actual).replace(/\n/g, '<br>')} | ${x.pass ? 'PASS' : 'FAIL'} |`).join('\n') + '\n';
}
after.tests = () => {
  $$('[data-run]').forEach(b => b.addEventListener('click', () => { runTests(b.dataset.run === '1'); render(); }));
  $('#trMd').addEventListener('click', () => saveFile('rights-within-reach-test-report.md', 'text/markdown', testReportMd(lastRun), $('#trMsg')));
  $('#trJson').addEventListener('click', () => saveFile('rights-within-reach-test-report.json', 'application/json', JSON.stringify(lastRun, null, 1), $('#trMsg')));
};

/* ---------------- Docs: technical evidence package ---------------- */
const SHOTS = [['citizen', 'For residents: plain-language answers, topics, document checklist and referral to a person'], ['engine', 'Household check: questionnaire with uncertain answers and live plan'], ['twin', 'Digital Twin: rule builder and legal verification workflow'], ['clinic', 'Clinic: nine-stage case workflow, document checklist and tasks'], ['economics', 'Economics: potential vs verified vs paid, poverty gap'], ['institutions', 'Institutional dashboard: comparative indicators'], ['tests', 'Automated test report']];
const FILES = ['index.html', 'src/core.js', 'src/ui.js', 'data/entitlements.json', 'data/test-households.json', 'data/demo-cases.json', 'config/default-config.json', 'tests/run-tests.js', 'docs/TECHNICAL_SUMMARY.md', 'docs/TEST_REPORT.md', 'README.md'];
function summaryMd(withImgs) {
  const r = lastRun || runTests(false), p = r.rows.filter(x => x.pass).length;
  const rules = RU.JURS.map(j => `### ${j.name} (${j.area.en})\n\n| ID | Entitlement | All of | Any of | Amount | Basis | Financing | Status |\n|---|---|---|---|---|---|---|---|\n` + S.ents.filter(e => e.jur === j.id && !e.deleted).map(e => `| ${e.id} | ${e.name.en} | ${(e.rules.all || []).map(c => c.f + ' ' + c.op + ' ' + c.v).join('; ')} | ${(e.rules.any || []).map(c => c.f + ' ' + c.op + ' ' + c.v).join('; ') || '—'} | ${e.frequency === 'non-cash' ? 'non-cash' : e.amount + ' BAM ' + e.frequency} | ${e.amountBasis} | ${e.financing} | ${RU.STATUS_L[e.status].en} |`).join('\n')).join('\n\n');
  return `# RIGHTS WITHIN REACH – Technical Summary\n\nPrototype version ${RU.VERSION} · generated ${today()} · pilot municipalities: Breza and Vareš (Zenica-Doboj Canton, Bosnia and Herzegovina)\n\nPrepared for the Mozilla Foundation Fellowship 2027–2028 application. Every statement below describes the prototype as it exists. Planned functionality is listed separately and is not claimed as complete.\n\n` +
  `## 1. Prototype overview\n\nA browser-based working prototype of a community-owned rights navigation service for two mining-affected municipalities. It covers social rights (assistance, child and family benefits, care, health insurance), free legal aid and environmental rights (access to environmental information, participation in public consultations on mines and permits, reporting pollution to the inspection).\n\nModules: **For residents** (plain-language answers in Bosnian or English, topic browsing, copyable document checklists, referral to a person, assisted mode for workers, larger text), **Household check** (screening and preliminary plan), **Digital Twin** (editable rules and legal verification workflow), **Clinic** (nine-stage case management), **Economics**, **Recovery Index** and **Institutions** dashboard. All rights data and all households are synthetic.\n\n` +
  `## 2. How AI is used\n\nThe For residents view has an AI answer layer: a resident's question is sent to a large language model together with the knowledge-base records for the chosen municipality. The model is instructed to answer only from those records, in plain language, never to decide eligibility, never to ask for personal data, and to point to a person for complex, urgent or out-of-scope questions. The answer names the records it used; the interface then shows those records as checklists. Voice input (dictation) and read-aloud are offered when the platform provides them. In this public demo the AI layer is switched off and the view uses keyword search over the knowledge base. Eligibility in the Household check is always computed by the rule engine, never by AI.\n\n` +
  `## 3. System architecture\n\n- **Core library** (\`src/core.js\`, global \`RU\`): pure functions with no interface code: rights records, household validation and facts, three-valued rule evaluation, explanations, conflicts, amount bases, effective dates, legal status workflow, case workflow and permissions, economics, indicators, seeded demo data and the test suite. Runs unchanged in browsers and in Node.\n- **Interface** (\`src/ui.js\`): plain JavaScript rendering escaped HTML per view; English and Bosnian; hash routing (#citizen, #engine, #twin, #clinic, #economics, #index, #institutions, #tests, #docs).\n- **Page** (\`index.html\`): layout and styles; loads the two scripts. No build step, framework or package dependency.\n- **Data layering**: built-in defaults plus per-record saved overrides; saved records are never promoted to "Legally verified" on load.\n\n` +
  `## 4. Data model\n\n| Entity | Fields |\n|---|---|\n| Right (entitlement) | id, jur, code, domain (money / family / care / health / legal / env), name{en,bs}, legalBasis{en,bs}, rules{all[],any[]}, incomeThreshold, amount, amountBasis, frequency (monthly / one-off / non-cash), financing, institution, documents[], procedure[], appeal, conflictsWith[], effectiveFrom, effectiveTo, status, legalSource, article, verifiedDate, reviewer, statusLog[] |\n| Rule condition | {f: field, op: lt / lte / gt / gte / eq / neq, v: number or boolean} |\n| Household (synthetic) | jur, adults, children, income (null = unknown), careCount, employedAny, elderly, disabled, healthInsured, housing, legalIssue, envConcern, nearMining, pollutionHarm (each true / false / null = unknown), events{}, receiving[], barriers[] |\n| Case | id, jur, created, hh, items[], conflicts[], assigned, deadline, tasks[], notes[], referrals[], follow-ups |\n\n` +
  `## 5. Existing functional capabilities (completed and tested)\n\n- Resident view with plain-language AI answers grounded in the knowledge base (AI layer, off in the public demo), keyword search, six topic areas, copyable checklists, referral panel, assisted mode and larger text.\n- Household questionnaire with "don't know" answers, input validation and a screening date, including legal and environmental questions.\n- Three result categories: potentially eligible, uncertain (missing items named), not eligible (reason for every failed condition); plus not in force and already received.\n- Conflicts between benefits; amounts per household, child or person.\n- Rule builder and JSON import/export: rules, thresholds, amounts and dates change without code changes.\n- Legal verification workflow: "Legally verified" requires an official source, article, effective date, verification date and reviewer; editing a verified rule moves it to "Requires updating".\n- Nine-stage case workflow with document checklists, appeals, evidence, deadlines, tasks between disciplines and referrals.\n- Economics, Recovery Index and institutional dashboard computed from case records; anonymised exports.\n- ${r.rows.length} automated tests.\n\n` +
  `## 6. Rules methodology\n\nEach right holds an "all" list and an optional "any" list of conditions on household facts. Evaluation is three-valued: true, false or unknown when a fact is missing. Any false "all" condition gives **not eligible**; otherwise any unknown gives **uncertain**; otherwise **eligible**. Every result is preliminary until legal verification.\n\nCurrent rules (synthetic):\n\n${rules}\n\n` +
  `## 7. Screenshots\n\n${SHOTS.map(([k, d]) => withImgs && withImgs[k] ? `**${d}**\n\n![${d}](${withImgs[k]})\n` : `- ${d}: \`screens/${k}.png\``).join('\n')}\n\n` +
  `## 8. Automated test results\n\nRun ${r.at} on the ${r.db} database: **${p} passed, ${r.rows.length - p} failed, ${r.rows.length} total.** Expected results are written by hand in the test definitions; they are not produced by the logic under test. Run \`node tests/run-tests.js\` for the same suite outside the browser.\n\n| ID | Test | Result |\n|---|---|---|\n${r.rows.map(x => `| ${x.id} | ${x.desc} | ${x.pass ? 'PASS' : 'FAIL'} |`).join('\n')}\n\n` +
  `## 9. Known limitations\n\n- All legal bases, thresholds, amounts, documents, deadlines, institutions and conflict rules are synthetic. No record is legally verified.\n- No real resident has used the tool yet; no field or usability testing has been done.\n- AI answers have not yet been evaluated against lawyer-verified answers; the local-language test set is planned.\n- Contacts for real institutions in Breza and Vareš are not yet entered.\n- The case workflow uses payment-oriented stage names; for non-cash rights (legal aid, environmental rights) "paid" means "delivered".\n\n` +
  `## 10. Security and privacy\n\n- No authentication, no server-side access control and no audit log; workspace roles are simulated.\n- When the AI layer is on, a resident's question and the municipality's knowledge base are sent to an AI model. The interface asks residents not to type names, ID numbers or addresses. No household screening data are sent to AI.\n- The prototype must not hold real personal data and says so on every page.\n\n` +
  `## 11. Source code and dependencies\n\nFiles: ${FILES.join(', ')}. Plain HTML, CSS and JavaScript (ES2018). No npm packages, no build step. Optional services (shared database, AI answers, dictation, read-aloud) are connected only when a hosting platform provides them; the page works without them. Tests: Node.js 16 or later.\n\n` +
  `## 12. Plan for the fellowship year\n\n| Quarter | Technical work |\n|---|---|\n| Q1 Jun–Aug 2027 | Legal verification of the first procedures for Breza and Vareš with lawyers; co-design with residents; hosting on European infrastructure; privacy and safety rules; real contacts |\n| Q2 Sep–Nov 2027 | Version 1: assisted mode for focal points, easy-read answers, voice input; local-language test set; first public accuracy audit of AI answers |\n| Q3 Dec 2027–Feb 2028 | Community pilot with 100–150 residents; monthly accuracy log; up to eight procedures |\n| Q4 Mar–May 2028 | Documented evaluation; open-source release of code, open rights dataset, test set and replication kit; handover to local partners |\n\n` +
  `## 13. Completed versus planned\n\n**Completed in the prototype:** items in section 5.\n\n**Planned, not yet implemented:** legal verification of real rights; real institution contacts; evaluation of AI answer accuracy and the open accuracy log; AI layer hosted on European infrastructure with a self-hosted or open model; authentication and server-side access control; audit trail; field and usability testing.\n`;
}
async function imgData(k) { try { const res = await fetch('screens/' + k + '.png'); if (!res.ok) return null; const b = await res.blob(); return await new Promise(ok => { const fr = new FileReader(); fr.onload = () => ok(fr.result); fr.readAsDataURL(b); }); } catch (e) { return null; } }
function mdToHtml(md) {
  const inl = s => esc(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/`(.+?)`/g, '<code>$1</code>').replace(/&lt;br&gt;/g, '<br>');
  const lines = md.split('\n'); let h = '', i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^#{1,3} /.test(l)) { const n = l.match(/^#+/)[0].length; h += `<h${n}>${inl(l.slice(n + 1))}</h${n}>`; i++; }
    else if (/^\|/.test(l)) { const rows = []; while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++]); const cells = r => r.replace(/^\||\|$/g, '').split('|').map(c => c.trim()); h += '<table><thead><tr>' + cells(rows[0]).map(c => `<th>${inl(c)}</th>`).join('') + '</tr></thead><tbody>' + rows.slice(2).map(r => '<tr>' + cells(r).map(c => `<td>${inl(c)}</td>`).join('') + '</tr>').join('') + '</tbody></table>'; }
    else if (/^- /.test(l)) { h += '<ul>'; while (i < lines.length && /^- /.test(lines[i])) h += `<li>${inl(lines[i++].slice(2))}</li>`; h += '</ul>'; }
    else if (/^!\[/.test(l)) { const m = l.match(/^!\[(.*?)\]\((.*?)\)/); if (m && /^data:image\/png;base64,/.test(m[2])) h += `<img alt="${esc(m[1])}" src="${m[2]}">`; i++; }
    else if (l.trim()) { h += `<p>${inl(l)}</p>`; i++; } else i++;
  }
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>RIGHTS WITHIN REACH – Technical Evidence Package</title><style>body{font:15px/1.55 Inter,system-ui,sans-serif;max-width:960px;margin:0 auto;padding:32px 20px;color:#0f1f1b}h1{color:#00463c}h2{border-top:3px solid #00463c;padding-top:12px;margin-top:32px}table{border-collapse:collapse;width:100%;font-size:13px;margin:10px 0}th,td{border:1px solid #d7e0dc;padding:5px 7px;text-align:left;vertical-align:top}th{background:#f4f7f5}img{max-width:100%;border:1px solid #d7e0dc;border-radius:8px;margin:6px 0 16px}code{font-size:12px}</style></head><body>${h}</body></html>`;
}
function vDocs() {
  return head('docsT', 'docsP') + `<div class="grid2"><section class="panel"><h3>${bs() ? 'Preuzimanja' : 'Downloads'}</h3>
  <div class="btns"><button class="btn pri" type="button" id="pkgHtml">${bs() ? 'Tehnički sažetak (HTML sa slikama)' : 'Technical summary (HTML with screenshots)'}</button><button class="btn" type="button" id="pkgMd">Markdown</button></div>
  <p class="small muted">${bs() ? 'Sažetak se generiše iz trenutnih podataka i svježeg pokretanja testova.' : 'Generated from the live data and a fresh test run.'}</p>
  <h3 style="font-size:16px;margin-top:14px">${bs() ? 'Izvorni kod i podaci' : 'Source code and data'}</h3><div class="btns">${FILES.map(f => `<button class="btn" type="button" data-file="${esc(f)}">${esc(f)}</button>`).join('')}</div>
  <p id="pkgMsg" class="small"></p><p class="small muted">${bs() ? 'Aplikacija radi na bilo kojem statičkom serveru: kopirajte ove datoteke u isti raspored na bilo koji statički web server ili ih otvorite lokalno.' : 'The application runs anywhere: place these files in the same folder layout on any static web server, or open index.html locally.'}</p></section>
  <section class="panel"><h3>${bs() ? 'Snimci ekrana' : 'Screenshots'}</h3><div class="shots">${SHOTS.map(([k, d]) => `<figure><img src="screens/${k}.png" alt="${esc(d)}" loading="lazy" onerror="this.closest('figure').hidden=true"><figcaption class="small muted">${esc(d)}</figcaption></figure>`).join('')}</div></section></div>
  <div class="doc panel" style="margin-top:16px">${mdToHtml(summaryMd(null)).replace(/^[\s\S]*<body>|<\/body>[\s\S]*$/g, '')}</div>`;
}
after.docs = () => {
  const msg = $('#pkgMsg');
  $('#pkgMd').addEventListener('click', () => { runTests(false); saveFile('RIGHTS-WITHIN-REACH-technical-summary.md', 'text/markdown', summaryMd(null), msg); });
  $('#pkgHtml').addEventListener('click', async () => { msg.textContent = bs() ? 'Pripremam…' : 'Preparing…'; runTests(false); const imgs = {}; for (const [k] of SHOTS) { const d = await imgData(k); if (d) imgs[k] = d; } saveFile('RIGHTS-WITHIN-REACH-technical-summary.html', 'text/html', mdToHtml(summaryMd(imgs)), msg); });
  $$('[data-file]').forEach(b => b.addEventListener('click', async () => { try { const res = await fetch(b.dataset.file); if (!res.ok) throw 0; const blob = await res.blob(); saveFile(b.dataset.file.split('/').pop(), blob.type || 'text/plain', blob, msg); } catch (e) { msg.textContent = (bs() ? 'Datoteka nije dostupna ovdje: ' : 'File not available here: ') + b.dataset.file; } }));
};

/* Exposed for the build script and for inspection; no data are sent anywhere. */
window.RU_UI = { summaryMd: () => summaryMd(null), testReportMd: () => testReportMd(runTests(false)) };

/* ---------------- Boot ---------------- */
function route() { const h = location.hash.replace('#', ''); S.view = VIEWS.includes(h) ? h : 'citizen'; render(); window.scrollTo(0, 0); }
$('#langSel').addEventListener('change', e => { S.lang = e.target.value; try { localStorage.setItem('ru_lang', S.lang); } catch (x) { } render(); });
$('#roleSel').addEventListener('change', e => { S.role = e.target.value; render(); });
window.addEventListener('hashchange', route);
try { S.lang = localStorage.getItem('ru_lang') || 'en'; } catch (e) { }
loadLocal(); rebuild(); S.hh = blankHH('BR'); S.sdate = today(); S.caseSel = (S.cases[3] || {}).id;
route();
$('#sync').textContent = t('syncLoad');
setTimeout(syncChip, 11000);
connectDb();
}
