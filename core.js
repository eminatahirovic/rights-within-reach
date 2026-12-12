/* RIGHTS WITHIN REACH — core logic (pure, no DOM). Version 3 (Breza and Vareš pilot).
   Shared by the web page and by the Node test runner (tests/run-tests.js). */
var RU = (function () {
  'use strict';
  var VERSION = '3.0.0';

  var JURS = [
    { id: 'BR', name: 'Breza', area: { en: 'Zenica-Doboj Canton, FBiH', bs: 'Zeničko-dobojski kanton, FBiH' }, framework: { en: 'Cantonal social protection law; coal-mining municipality', bs: 'Kantonalni zakon o socijalnoj zaštiti; rudarska općina (ugalj)' } },
    { id: 'VA', name: 'Vareš', area: { en: 'Zenica-Doboj Canton, FBiH', bs: 'Zeničko-dobojski kanton, FBiH' }, framework: { en: 'Cantonal social protection law; metal-mining municipality', bs: 'Kantonalni zakon o socijalnoj zaštiti; rudarska općina (metali)' } }
  ];
  var PLACEHOLDER_BASIS = { en: 'Synthetic demonstration record. Legal basis not yet mapped or verified.', bs: 'Sintetički demonstracijski zapis. Pravni osnov još nije mapiran ni provjeren.' };

  /* ---------- Legal verification statuses ---------- */
  var STATUSES = ['synthetic', 'research', 'pending', 'verified', 'update', 'expired'];
  var STATUS_L = {
    synthetic: { en: 'Synthetic demonstration data', bs: 'Sintetički demonstracijski podaci' },
    research: { en: 'Legal research in progress', bs: 'Pravno istraživanje u toku' },
    pending: { en: 'Pending professional verification', bs: 'Čeka stručnu provjeru' },
    verified: { en: 'Legally verified', bs: 'Pravno provjereno' },
    update: { en: 'Requires updating', bs: 'Potrebno ažuriranje' },
    expired: { en: 'Expired or superseded', bs: 'Isteklo ili zamijenjeno' }
  };
  var STATUS_NEXT = { synthetic: ['research', 'expired'], research: ['pending', 'expired'], pending: ['verified', 'research', 'expired'], verified: ['update', 'expired'], update: ['research', 'pending', 'expired'], expired: [] };
  var VERIFY_FIELDS = ['legalSource', 'article', 'effectiveFrom', 'verifiedDate', 'reviewer'];

  function checkStatusChange(e, to) {
    var from = e.status || 'synthetic', errs = [];
    if (from === to) return [];
    if ((STATUS_NEXT[from] || []).indexOf(to) < 0) errs.push('transition:' + from + '>' + to);
    if (to === 'verified') {
      VERIFY_FIELDS.forEach(function (f) { if (!e[f] || !String(e[f]).trim()) errs.push('missing:' + f); });
      var lb = (e.legalBasis && (e.legalBasis.en + ' ' + e.legalBasis.bs)) || '';
      if (/Synthetic demonstration|Sintetički demonstracijski/.test(lb)) errs.push('placeholder:legalBasis');
      if (!e.jur) errs.push('missing:jur');
    }
    return errs;
  }

  /* ---------- Entitlement templates (all values SYNTHETIC) ---------- */
  var TEMPLATES = {
    SA: { domain: 'money', name: { en: 'Cash social assistance', bs: 'Novčana socijalna pomoć' }, meansTested: true, frequency: 'monthly', amountBasis: 'household',
      institution: { en: 'Centre for social work', bs: 'Centar za socijalni rad' },
      documents: ['ID card', 'Household composition certificate', 'Income statements for all members', 'Unemployment registration certificate'],
      procedure: ['Collect documents', 'Submit written request to the centre for social work', 'Home visit and assessment', 'Written decision', 'Monthly payment'],
      appeal: { en: 'Appeal to the competent second-instance body (deadline to be verified)', bs: 'Žalba nadležnom drugostepenom organu (rok provjeriti)' } },
    CA: { domain: 'family', name: { en: 'Child allowance', bs: 'Dječiji dodatak' }, meansTested: true, frequency: 'monthly', amountBasis: 'perChild',
      institution: { en: 'Centre for social work / child protection office', bs: 'Centar za socijalni rad / služba dječije zaštite' },
      documents: ['ID card', 'Birth certificates of children', 'Household income statements', 'School enrolment certificate (children over 15)'],
      procedure: ['Collect documents', 'Submit request', 'Income check', 'Written decision', 'Monthly payment'],
      appeal: { en: 'Appeal against the decision (deadline to be verified)', bs: 'Žalba na rješenje (rok provjeriti)' } },
    CARE: { domain: 'care', name: { en: 'Care and assistance allowance', bs: 'Dodatak za njegu i pomoć drugog lica' }, meansTested: false, frequency: 'monthly', amountBasis: 'perIndividual', countField: 'careCount',
      institution: { en: 'Centre for social work', bs: 'Centar za socijalni rad' },
      documents: ['ID card', 'Medical documentation', 'Assessment by the disability commission'],
      procedure: ['Collect medical documentation', 'Submit request', 'Commission assessment', 'Written decision', 'Monthly payment'],
      appeal: { en: 'Appeal and review of commission findings (to be verified)', bs: 'Žalba i preispitivanje nalaza komisije (provjeriti)' } },
    HEAT: { domain: 'money', name: { en: 'Heating and energy support', bs: 'Pomoć za ogrjev i energiju' }, meansTested: true, frequency: 'one-off', amountBasis: 'household',
      institution: { en: 'City or municipal social services', bs: 'Gradska ili općinska služba socijalne zaštite' },
      documents: ['ID card', 'Household income statements', 'Recent utility bill'],
      procedure: ['Watch for the annual public call', 'Submit application within the call deadline', 'Ranking list', 'One-off payment'],
      appeal: { en: 'Objection to the ranking list (to be verified)', bs: 'Prigovor na rang-listu (provjeriti)' } },
    HI: { domain: 'health', name: { en: 'Health insurance coverage', bs: 'Zdravstveno osiguranje' }, meansTested: false, frequency: 'non-cash', amountBasis: 'household',
      institution: { en: 'Employment service / health insurance fund', bs: 'Služba za zapošljavanje / fond zdravstvenog osiguranja' },
      documents: ['ID card', 'Unemployment registration or social protection decision'],
      procedure: ['Register with the employment service or centre for social work', 'Request insurance registration', 'Health card issued'],
      appeal: { en: 'Complaint to the insurance fund (to be verified)', bs: 'Prigovor fondu zdravstvenog osiguranja (provjeriti)' } },
    EMG: { domain: 'money', name: { en: 'One-off emergency assistance', bs: 'Jednokratna novčana pomoć' }, meansTested: true, frequency: 'one-off', amountBasis: 'household',
      institution: { en: 'Centre for social work', bs: 'Centar za socijalni rad' },
      documents: ['ID card', 'Proof of the life event (termination, death certificate or medical record)', 'Household income statements'],
      procedure: ['Collect documents', 'Submit request soon after the event', 'Assessment', 'One-off payment'],
      appeal: { en: 'Appeal against the decision (to be verified)', bs: 'Žalba na rješenje (provjeriti)' } },
    MAT: { domain: 'family', name: { en: 'Maternity allowance for unemployed mothers', bs: 'Naknada za nezaposlene majke' }, meansTested: false, frequency: 'monthly', durationMonths: 12, amountBasis: 'household',
      institution: { en: 'Centre for social work / child protection office', bs: 'Centar za socijalni rad / služba dječije zaštite' },
      documents: ['ID card', 'Birth certificate of the child', 'Unemployment registration certificate'],
      procedure: ['Collect documents', 'Submit request within the legal deadline after birth', 'Written decision', 'Monthly payment for a fixed period'],
      appeal: { en: 'Appeal against the decision (to be verified)', bs: 'Žalba na rješenje (provjeriti)' } },
    LEGAL: { domain: 'legal', name: { en: 'Free legal aid', bs: 'Besplatna pravna pomoć' }, meansTested: true, frequency: 'non-cash', amountBasis: 'household',
      institution: { en: 'Free legal aid office or accredited civil society provider', bs: 'Zavod / ured za besplatnu pravnu pomoć ili ovlaštena organizacija civilnog društva' },
      documents: ['ID card', 'Household income statements', 'Any letters, decisions or court papers about the problem'],
      procedure: ['Contact the free legal aid office', 'Short interview about the problem', 'Income check', 'Decision on legal aid', 'Lawyer assigned'],
      appeal: { en: 'Complaint against refusal of legal aid (to be verified)', bs: 'Žalba na odbijanje pravne pomoći (provjeriti)' } },
    ENVINFO: { domain: 'env', name: { en: 'Right to environmental information', bs: 'Pravo na informacije o okolišu' }, meansTested: false, frequency: 'non-cash', amountBasis: 'household',
      institution: { en: 'Municipal environment service / cantonal environment ministry', bs: 'Općinska služba za okoliš / kantonalno ministarstvo nadležno za okoliš' },
      documents: ['Written request naming the information sought (air or water measurements, permits, monitoring reports)'],
      procedure: ['Write a short request: what you want to know and where', 'Submit it to the authority (in person or by post)', 'Wait for the reply within the legal deadline', 'If refused or no reply, complain'],
      appeal: { en: 'Complaint if the request is refused or ignored (deadline to be verified)', bs: 'Žalba ako je zahtjev odbijen ili bez odgovora (rok provjeriti)' } },
    ENVPART: { domain: 'env', name: { en: 'Take part in public consultations on mines and permits', bs: 'Učešće u javnim raspravama o rudnicima i dozvolama' }, meansTested: false, frequency: 'non-cash', amountBasis: 'household',
      institution: { en: 'Cantonal or entity authority issuing the environmental permit', bs: 'Kantonalni ili entitetski organ koji izdaje okolinsku dozvolu' },
      documents: ['Name and address', 'Written comment or objection about the project'],
      procedure: ['Watch for the public notice of the consultation', 'Read the project documents (environmental impact study)', 'Attend the public hearing or send written comments by the deadline', 'Ask to be informed of the decision'],
      appeal: { en: 'Challenge the permit decision (procedure to be verified)', bs: 'Osporavanje rješenja o dozvoli (postupak provjeriti)' } },
    ENVREP: { domain: 'env', name: { en: 'Report pollution and request an inspection', bs: 'Prijava zagađenja i zahtjev za inspekciju' }, meansTested: false, frequency: 'non-cash', amountBasis: 'household',
      institution: { en: 'Cantonal inspection administration (environmental inspector)', bs: 'Kantonalna uprava za inspekcijske poslove (inspektor za okoliš)' },
      documents: ['Description of the problem (dust, water, noise, cracks in houses)', 'Date, place and photos if available'],
      procedure: ['Record what happened, when and where', 'Submit a report to the inspection', 'Ask for written information on the inspection result', 'If there is damage, ask free legal aid about compensation'],
      appeal: { en: 'Complaint if the inspection does not act (to be verified)', bs: 'Pritužba ako inspekcija ne postupi (provjeriti)' } }
  };
  var PARAMS = {
    BR: { SA: [250, 180, 'guaranteed'], CA: [350, 50, 'guaranteed'], CARE: [null, 120, 'guaranteed'], HEAT: [400, 200, 'capped'], HI: [null, 0, 'guaranteed'], EMG: [350, 300, 'capped'], MAT: [null, 100, 'guaranteed'], LEGAL: [400, 0, 'guaranteed'], ENVINFO: [null, 0, 'guaranteed'], ENVPART: [null, 0, 'guaranteed'], ENVREP: [null, 0, 'guaranteed'] },
    VA: { SA: [230, 160, 'capped'], CA: [300, 40, 'capped'], CARE: [null, 110, 'guaranteed'], HEAT: [380, 150, 'capped'], HI: [null, 0, 'guaranteed'], EMG: [320, 250, 'capped'], MAT: [null, 90, 'capped'], LEGAL: [380, 0, 'guaranteed'], ENVINFO: [null, 0, 'guaranteed'], ENVPART: [null, 0, 'guaranteed'], ENVREP: [null, 0, 'guaranteed'] }
  };
  function rulesFor(code, thr) {
    switch (code) {
      case 'SA': return { all: [{ f: 'eqIncome', op: 'lte', v: thr }, { f: 'employedAny', op: 'eq', v: false }], any: [] };
      case 'CA': return { all: [{ f: 'children', op: 'gte', v: 1 }, { f: 'pcIncome', op: 'lte', v: thr }], any: [] };
      case 'CARE': return { all: [{ f: 'careCount', op: 'gte', v: 1 }], any: [] };
      case 'HEAT': return { all: [{ f: 'eqIncome', op: 'lte', v: thr }], any: [] };
      case 'HI': return { all: [{ f: 'healthInsured', op: 'eq', v: false }], any: [] };
      case 'EMG': return { all: [{ f: 'eqIncome', op: 'lte', v: thr }], any: [{ f: 'jobLoss', op: 'eq', v: true }, { f: 'death', op: 'eq', v: true }, { f: 'illness', op: 'eq', v: true }] };
      case 'MAT': return { all: [{ f: 'birth', op: 'eq', v: true }, { f: 'employedAny', op: 'eq', v: false }], any: [] };
      case 'LEGAL': return { all: [{ f: 'legalIssue', op: 'eq', v: true }, { f: 'eqIncome', op: 'lte', v: thr }], any: [] };
      case 'ENVINFO': return { all: [{ f: 'envConcern', op: 'eq', v: true }], any: [] };
      case 'ENVPART': return { all: [{ f: 'nearMining', op: 'eq', v: true }], any: [] };
      case 'ENVREP': return { all: [{ f: 'pollutionHarm', op: 'eq', v: true }], any: [] };
    }
  }
  var CONFLICT_NOTE = { en: 'Synthetic rule: assumed mutually exclusive or counted as income. A lawyer must confirm.', bs: 'Sintetičko pravilo: pretpostavlja se da se isključuju ili računaju kao prihod. Pravnik mora potvrditi.' };

  function defaultEntitlements() {
    var out = [];
    JURS.forEach(function (j) {
      Object.keys(TEMPLATES).forEach(function (code) {
        var t = TEMPLATES[code], p = PARAMS[j.id][code];
        out.push({
          id: j.id + '-' + code, jur: j.id, code: code, domain: t.domain, name: t.name, legalBasis: PLACEHOLDER_BASIS,
          rules: rulesFor(code, p[0]), incomeThreshold: p[0], thresholdBasis: code === 'CA' ? 'per capita' : (p[0] == null ? 'none' : 'per equivalent adult'),
          amount: p[1], amountBasis: t.amountBasis, countField: t.countField || null, frequency: t.frequency,
          recurring: t.frequency === 'monthly', durationMonths: t.durationMonths || null, financing: p[2], meansTested: t.meansTested,
          institution: t.institution, documents: t.documents.slice(), procedure: t.procedure.slice(), appeal: t.appeal,
          conflictsWith: code === 'SA' ? [j.id + '-MAT'] : code === 'MAT' ? [j.id + '-SA'] : [], conflictNote: (code === 'SA' || code === 'MAT') ? CONFLICT_NOTE : null,
          effectiveFrom: '2026-01-01', effectiveTo: null,
          status: 'synthetic', legalSource: '', article: '', verifiedDate: '', reviewer: '', statusLog: []
        });
      });
    });
    return out;
  }

  /* Upgrade records saved by version 1 without ever promoting them to "verified". */
  function migrateEntitlement(e) {
    var x = JSON.parse(JSON.stringify(e));
    if (!x.amountBasis) x.amountBasis = x.perChild ? 'perChild' : (x.code === 'CARE' ? 'perIndividual' : 'household');
    if (x.amountBasis === 'perIndividual' && !x.countField) x.countField = 'careCount';
    delete x.perChild;
    if (!x.conflictsWith) x.conflictsWith = [];
    if (x.effectiveFrom === undefined) x.effectiveFrom = '2026-01-01';
    if (x.effectiveTo === undefined) x.effectiveTo = null;
    if (!x.statusLog) x.statusLog = [];
    ['legalSource', 'article', 'reviewer', 'verifiedDate'].forEach(function (f) { if (x[f] == null) x[f] = ''; });
    if (x.source && !x.legalSource) x.legalSource = x.source;
    delete x.source;
    if (STATUSES.indexOf(x.status) < 0) x.status = 'synthetic';
    if (x.status === 'verified' && checkStatusChange(Object.assign({}, x, { status: 'pending' }), 'verified').length) {
      x.status = 'pending'; x.statusLog.push({ d: '', from: 'verified', to: 'pending', by: 'system', note: 'Migrated from v1: verification fields incomplete' });
    }
    if (x.rules && x.rules.all) x.rules.all.forEach(function (c) { if (c.f === 'needsCare') { c.f = 'careCount'; c.op = 'gte'; c.v = 1; } });
    x.recurring = x.frequency === 'monthly';
    return x;
  }

  /* ---------- Household facts ---------- */
  var FIELDS = {
    eqIncome: { en: 'Equivalised monthly income', bs: 'Ekvivalentni mjesečni prihod', type: 'num', unit: 'KM' },
    pcIncome: { en: 'Per capita monthly income', bs: 'Mjesečni prihod po članu', type: 'num', unit: 'KM' },
    income: { en: 'Total monthly household income', bs: 'Ukupni mjesečni prihod domaćinstva', type: 'num', unit: 'KM' },
    size: { en: 'Household size', bs: 'Broj članova', type: 'num' },
    adults: { en: 'Adults', bs: 'Odrasli', type: 'num' },
    children: { en: 'Children under 18', bs: 'Djeca do 18 godina', type: 'num' },
    careCount: { en: 'Members needing care of another person', bs: 'Članovi kojima treba njega drugog lica', type: 'num' },
    employedAny: { en: 'Any adult in paid work', bs: 'Neko od odraslih radi', type: 'bool' },
    unemployedRegistered: { en: 'Registered as unemployed', bs: 'Prijavljen/a na biro', type: 'bool' },
    elderly: { en: 'Member aged 65+', bs: 'Član stariji od 65', type: 'bool' },
    disabled: { en: 'Member with disability', bs: 'Član s invaliditetom', type: 'bool' },
    healthInsured: { en: 'All members health-insured', bs: 'Svi članovi zdravstveno osigurani', type: 'bool' },
    singleParent: { en: 'Single-parent household', bs: 'Jednoroditeljska porodica', type: 'bool' },
    jobLoss: { en: 'Job loss in last 12 months', bs: 'Gubitak posla u zadnjih 12 mjeseci', type: 'bool' },
    birth: { en: 'Birth in last 12 months', bs: 'Rođenje djeteta u zadnjih 12 mjeseci', type: 'bool' },
    death: { en: 'Death of a member in last 12 months', bs: 'Smrt člana u zadnjih 12 mjeseci', type: 'bool' },
    illness: { en: 'Serious illness in last 12 months', bs: 'Teška bolest u zadnjih 12 mjeseci', type: 'bool' },
    separation: { en: 'Family separation', bs: 'Razdvajanje porodice', type: 'bool' },
    leavingCare: { en: 'Young person leaving institutional care', bs: 'Mlada osoba izlazi iz ustanove', type: 'bool' },
    housingInsecure: { en: 'Housing insecurity', bs: 'Stambena nesigurnost', type: 'bool' },
    legalIssue: { en: 'Has a legal problem or dispute needing a lawyer', bs: 'Ima pravni problem ili spor za koji treba pravnik', type: 'bool' },
    envConcern: { en: 'Worried about pollution affecting the household', bs: 'Zabrinuti zbog zagađenja koje pogađa domaćinstvo', type: 'bool' },
    nearMining: { en: 'Lives near a mine, tailings or planned mining project', bs: 'Živi blizu rudnika, jalovišta ili planiranog rudarskog projekta', type: 'bool' },
    pollutionHarm: { en: 'Has suffered harm from pollution (dust, water, noise, cracks)', bs: 'Pretrpio/la štetu od zagađenja (prašina, voda, buka, pukotine)', type: 'bool' }
  };
  var OPS = ['lt', 'lte', 'gt', 'gte', 'eq', 'neq'];
  var SCALES = {
    oecdm: { en: 'OECD-modified (1 / 0.5 / 0.3)', bs: 'OECD modificirana (1 / 0,5 / 0,3)', f: function (a, c) { return 1 + 0.5 * (a - 1) + 0.3 * c; } },
    oecd: { en: 'OECD original (1 / 0.7 / 0.5)', bs: 'OECD originalna (1 / 0,7 / 0,5)', f: function (a, c) { return 1 + 0.7 * (a - 1) + 0.5 * c; } },
    sqrt: { en: 'Square root of household size', bs: 'Kvadratni korijen broja članova', f: function (a, c) { return Math.sqrt(a + c); } },
    pc: { en: 'Per capita (no economies of scale)', bs: 'Po članu (bez ekonomije obima)', f: function (a, c) { return a + c; } }
  };

  // Booleans: true / false known; null = "don't know"; undefined = not asked (treated as false, healthInsured as true).
  function tri(v, dflt) { return v === null ? null : v === undefined ? dflt : !!v; }

  function validateHH(hh) {
    var e = [];
    if (!JURS.some(function (j) { return j.id === hh.jur; })) e.push('jur');
    if (typeof hh.adults !== 'number' || !isFinite(hh.adults) || hh.adults < 1 || hh.adults > 20 || hh.adults % 1) e.push('adults');
    if (typeof hh.children !== 'number' || !isFinite(hh.children) || hh.children < 0 || hh.children > 20 || hh.children % 1) e.push('children');
    if (hh.income !== null && hh.income !== undefined && (typeof hh.income !== 'number' || !isFinite(hh.income) || hh.income < 0 || hh.income > 1e6)) e.push('income');
    if (hh.careCount !== null && hh.careCount !== undefined && (typeof hh.careCount !== 'number' || hh.careCount < 0 || hh.careCount % 1 || hh.careCount > (hh.adults || 0) + (hh.children || 0))) e.push('careCount');
    return e;
  }

  function facts(hh, scale) {
    var adults = hh.adults, children = hh.children;
    var income = (hh.income === null || hh.income === undefined) ? null : hh.income;
    var eq = (SCALES[scale || 'oecdm'] || SCALES.oecdm).f(adults, children);
    var ev = hh.events || {};
    var care = typeof hh.careCount === 'number' ? hh.careCount : hh.careCount === null ? null : hh.needsCare === null ? null : hh.needsCare ? 1 : 0;
    return {
      adults: adults, children: children, size: adults + children, income: income, eqScale: eq,
      eqIncome: income == null ? null : income / eq, pcIncome: income == null ? null : income / (adults + children),
      careCount: care, employedAny: tri(hh.employedAny, false), unemployedRegistered: tri(hh.unemployedRegistered, false),
      elderly: tri(hh.elderly, false), disabled: tri(hh.disabled, false), healthInsured: tri(hh.healthInsured, true),
      singleParent: adults === 1 && children > 0, housingInsecure: hh.housing === 'insecure',
      jobLoss: tri(ev.jobLoss, false), birth: tri(ev.birth, false), death: tri(ev.death, false), illness: tri(ev.illness, false),
      separation: tri(ev.separation, false), leavingCare: tri(ev.leavingCare, false),
      legalIssue: tri(hh.legalIssue, false), envConcern: tri(hh.envConcern, false), nearMining: tri(hh.nearMining, false), pollutionHarm: tri(hh.pollutionHarm, false)
    };
  }

  // Three-valued condition test: true, false, or null (unknown)
  function test(c, fx) {
    var a = fx[c.f], v = c.v;
    if (a === null || a === undefined) return null;
    switch (c.op) {
      case 'lt': return a < v; case 'lte': return a <= v; case 'gt': return a > v; case 'gte': return a >= v;
      case 'eq': return a === v; case 'neq': return a !== v;
    }
    return false;
  }
  function inForce(e, date) { return (!e.effectiveFrom || date >= e.effectiveFrom) && (!e.effectiveTo || date <= e.effectiveTo); }

  function evaluate(ent, fx, date) {
    if (date && !inForce(ent, date)) return { status: 'notInForce', all: [], any: [], missing: [] };
    var r = ent.rules || { all: [], any: [] };
    var all = (r.all || []).map(function (c) { return { c: c, ok: test(c, fx), val: fx[c.f] }; });
    var any = (r.any || []).map(function (c) { return { c: c, ok: test(c, fx), val: fx[c.f] }; });
    var allFalse = all.some(function (x) { return x.ok === false; }), allUnknown = all.some(function (x) { return x.ok === null; });
    var anyRes = any.length === 0 ? true : any.some(function (x) { return x.ok === true; }) ? true : any.some(function (x) { return x.ok === null; }) ? null : false;
    var status = allFalse || anyRes === false ? 'ineligible' : (allUnknown || anyRes === null) ? 'uncertain' : 'eligible';
    var missing = all.concat(any).filter(function (x) { return x.ok === null; }).map(function (x) { return x.c.f; });
    if (ent.amountBasis === 'perIndividual' && status === 'eligible' && fx[ent.countField] == null) { status = 'uncertain'; missing.push(ent.countField); }
    return { status: status, all: all, any: any, anyResult: anyRes, missing: missing.filter(function (f, i, a) { return a.indexOf(f) === i; }) };
  }

  var OPWORD = { lt: { en: 'below', bs: 'ispod' }, lte: { en: 'at most', bs: 'najviše' }, gt: { en: 'above', bs: 'iznad' }, gte: { en: 'at least', bs: 'najmanje' }, eq: { en: 'equal to', bs: 'jednako' }, neq: { en: 'other than', bs: 'različito od' } };
  function fmtVal(f, v) { var d = FIELDS[f]; return typeof v === 'number' ? (Math.round(v * 100) / 100) + (d && d.unit ? ' ' + d.unit : '') : v; }
  // Human explanation of why a condition fails or is unknown. Always returns non-empty text.
  function explain(x, lang) {
    lang = lang || 'en'; var c = x.c, d = FIELDS[c.f], name = d ? d[lang] : c.f, bs = lang === 'bs';
    if (x.ok === null) return bs ? 'Nedostaje podatak: ' + name.toLowerCase() + '.' : 'Missing information: ' + name.toLowerCase() + '.';
    if (d && d.type === 'bool') {
      var need = c.op === 'neq' ? !c.v : c.v;
      return bs ? 'Uslov: ' + name.toLowerCase() + ' – ' + (need ? 'da' : 'ne') + '. Odgovor: ' + (x.val ? 'da' : 'ne') + '.'
        : 'Requires ' + name.toLowerCase() + ': ' + (need ? 'yes' : 'no') + '. Answer given: ' + (x.val ? 'yes' : 'no') + '.';
    }
    return bs ? name + ' je ' + fmtVal(c.f, x.val) + '; uslov je ' + OPWORD[c.op].bs + ' ' + fmtVal(c.f, c.v) + '.'
      : name + ' is ' + fmtVal(c.f, x.val) + '; the rule requires ' + OPWORD[c.op].en + ' ' + fmtVal(c.f, c.v) + '.';
  }
  function reasons(ev, lang) {
    if (ev.status === 'notInForce') return [lang === 'bs' ? 'Pravo nije na snazi na datum procjene.' : 'Not in force on the screening date.'];
    var out = ev.all.filter(function (x) { return x.ok === false; }).map(function (x) { return explain(x, lang); });
    if (ev.anyResult === false) {
      var names = ev.any.map(function (x) { var d = FIELDS[x.c.f]; return d ? d[lang || 'en'].toLowerCase() : x.c.f; });
      out.push(lang === 'bs' ? 'Potreban je bar jedan od uslova: ' + names.join(', ') + '. Nijedan nije ispunjen.' : 'Requires at least one of: ' + names.join(', ') + '. None applies.');
    }
    if (!out.length && ev.status === 'uncertain') out = ev.missing.map(function (f) { return explain({ c: { f: f }, ok: null }, lang); });
    if (!out.length) out.push(lang === 'bs' ? 'Uslovi nisu ispunjeni.' : 'Conditions not met.');
    return out;
  }

  function amountFor(ent, fx) {
    if (ent.frequency === 'non-cash') return 0;
    if (ent.amountBasis === 'perChild') return ent.amount * fx.children;
    if (ent.amountBasis === 'perIndividual') { var n = fx[ent.countField || 'careCount']; return n == null ? null : ent.amount * n; }
    return ent.amount;
  }
  function annualValue(ent, amt) {
    if (amt == null) return 0;
    if (ent.frequency === 'monthly') return amt * Math.min(12, ent.durationMonths || 12);
    if (ent.frequency === 'one-off' || ent.frequency === 'annual') return amt;
    return 0;
  }

  function screen(hh, ents, opts) {
    opts = opts || {};
    var errors = validateHH(hh);
    if (errors.length) return { errors: errors, eligible: [], uncertain: [], ineligible: [], notInForce: [], already: [], conflicts: [], potential: [] };
    var date = opts.date || hh.date || null;
    var fx = facts(hh), receiving = hh.receiving || [];
    var res = ents.filter(function (e) { return e.jur === hh.jur && !e.deleted && e.status !== 'expired'; }).map(function (e) {
      var ev = evaluate(e, fx, date), amt = amountFor(e, fx);
      return { ent: e, eval: ev, status: ev.status, already: receiving.indexOf(e.id) >= 0, amount: amt, annual: annualValue(e, amt) };
    });
    var pick = function (s) { return res.filter(function (r) { return r.status === s && !r.already; }); };
    var eligible = pick('eligible'), uncertain = pick('uncertain');
    var open = eligible.concat(uncertain).map(function (r) { return r.ent.id; });
    var conflicts = [], seen = {};
    eligible.concat(uncertain).forEach(function (r) {
      (r.ent.conflictsWith || []).forEach(function (o) {
        if (open.indexOf(o) >= 0 || receiving.indexOf(o) >= 0) {
          var k = [r.ent.id, o].sort().join('|');
          if (!seen[k]) { seen[k] = 1; conflicts.push({ key: k, a: r.ent.id, b: o, withReceived: receiving.indexOf(o) >= 0, note: r.ent.conflictNote }); }
        }
      });
    });
    var monthly = eligible.filter(function (r) { return r.ent.frequency === 'monthly'; });
    var oneOff = eligible.filter(function (r) { return r.ent.frequency === 'one-off' || r.ent.frequency === 'annual'; });
    var econ = {
      income: fx.income, monthlyRecurring: monthly.reduce(function (s, r) { return s + (r.amount || 0); }, 0),
      annualRecurring: monthly.reduce(function (s, r) { return s + r.annual; }, 0),
      oneOff: oneOff.reduce(function (s, r) { return s + (r.amount || 0); }, 0),
      nonCash: eligible.filter(function (r) { return r.ent.frequency === 'non-cash'; }).length
    };
    econ.firstYear = econ.annualRecurring + econ.oneOff;
    econ.pctIncrease = fx.income ? econ.monthlyRecurring / fx.income : null;
    return { errors: [], facts: fx, results: res, eligible: eligible, potential: eligible, uncertain: uncertain,
      ineligible: res.filter(function (r) { return r.status === 'ineligible' && !r.already; }), notInForce: res.filter(function (r) { return r.status === 'notInForce'; }),
      already: res.filter(function (r) { return r.already; }), conflicts: conflicts, econ: econ };
  }

  /* ---------- Case workflow ---------- */
  var CASE_STAGES = ['screened', 'identified', 'legal', 'docs', 'applied', 'decision', 'pending', 'paid', 'followup'];
  var CASE_STAGE_L = {
    screened: { en: 'Household screened', bs: 'Domaćinstvo procijenjeno' }, identified: { en: 'Potential entitlements identified', bs: 'Utvrđena potencijalna prava' },
    legal: { en: 'Legal verification', bs: 'Pravna provjera' }, docs: { en: 'Documents collected', bs: 'Dokumenti prikupljeni' },
    applied: { en: 'Application submitted', bs: 'Zahtjev podnesen' }, decision: { en: 'Administrative decision received', bs: 'Rješenje primljeno' },
    pending: { en: 'Payment pending', bs: 'Isplata u toku' }, paid: { en: 'Payment verified', bs: 'Isplata provjerena' }, followup: { en: 'Follow-up completed', bs: 'Praćenje završeno' }
  };
  var ITEM_RANK = { identified: 1, verified: 2, docs: 3, applied: 4, pending: 6, paid: 7, rejected: 7, 'not-eligible': 7 };
  var FLOW = {
    verify: { from: ['identified'], to: 'verified', date: 'verified' },
    notEligible: { from: ['identified', 'verified'], to: 'not-eligible', date: 'reviewed' },
    docs: { from: ['verified'], to: 'docs', date: 'docs' },
    apply: { from: ['docs'], to: 'applied', date: 'applied' },
    approve: { from: ['applied'], to: 'pending', date: 'decided' },
    reject: { from: ['applied'], to: 'rejected', date: 'decided' },
    appeal: { from: ['rejected'], to: 'applied', date: 'appealed' },
    pay: { from: ['pending'], to: 'paid', date: 'paid' }
  };
  var PERMS = {
    verify: ['coord', 'law'], notEligible: ['coord', 'law'], docs: ['coord', 'law', 'social'], apply: ['coord', 'law', 'social'],
    approve: ['coord', 'law'], reject: ['coord', 'law'], appeal: ['coord', 'law'], pay: ['coord', 'law', 'econ'],
    followup: ['coord', 'social'], task: ['coord', 'law', 'social', 'econ'], note: ['coord', 'law', 'social', 'econ'], refer: ['coord', 'social'],
    viewCases: ['coord', 'law', 'social', 'econ'], screen: ['coord', 'law', 'social', 'econ'], editTwin: ['coord', 'law'], editCfg: ['coord', 'econ'], reduce: ['coord', 'econ']
  };
  function can(role, perm) { return (PERMS[perm] || []).indexOf(role) >= 0; }

  function transition(item, action, payload, date, role) {
    var f = FLOW[action];
    if (!f) return { ok: false, error: 'unknown-action' };
    if (role && !can(role, action)) return { ok: false, error: 'not-permitted' };
    if (f.from.indexOf(item.stage) < 0) return { ok: false, error: 'invalid-transition:' + item.stage + '>' + action };
    var x = JSON.parse(JSON.stringify(item)); payload = payload || {};
    if (action === 'reject' && !payload.reason) return { ok: false, error: 'reason-required' };
    if (action === 'pay') {
      if (typeof payload.amount !== 'number' || !isFinite(payload.amount) || payload.amount < 0) return { ok: false, error: 'amount-required' };
      if (!payload.evidence) return { ok: false, error: 'evidence-required' };
      x.amountPaid = payload.amount; x.evidence = payload.evidence;
    }
    if (action === 'reject') x.rejectReason = payload.reason;
    if (action === 'notEligible') x.rejectReason = payload.reason || 'Not confirmed at professional verification';
    if (action === 'appeal') x.appealOf = x.rejectReason, x.rejectReason = '';
    if (action === 'approve') x.decision = 'approved';
    if (action === 'reject') x.decision = 'rejected';
    x.stage = f.to; x.dates = x.dates || {}; x.dates[f.date] = date;
    return { ok: true, item: x };
  }
  // Index into CASE_STAGES of the furthest stage the whole case has reached.
  function caseStage(c) {
    if (c.followupDone) return 8;
    if (!c.items || !c.items.length) return 0;
    var active = c.items.filter(function (i) { return i.stage !== 'not-eligible'; });
    if (!active.length) return 2;
    var r = Math.min.apply(null, active.map(function (i) { return ITEM_RANK[i.stage] || 1; }));
    if (r < 7) return r;
    return active.some(function (i) { return i.stage === 'paid'; }) ? 7 : 5;
  }
  function canCompleteFollowup(c) {
    var active = (c.items || []).filter(function (i) { return i.stage !== 'not-eligible'; });
    return active.every(function (i) { return i.stage === 'paid' || i.stage === 'rejected'; });
  }

  /* ---------- Economics ---------- */
  var DEFAULT_CFG = {
    budgetUSD: 25000, fx: 1.80, plannedScreened: 300, scale: 'oecdm',
    povertyLines: [{ id: 'hbs', label: 'HBS 2021/22 relative line (60% of median equivalised consumption)', value: 526.51 }, { id: 'custom', label: 'Custom threshold', value: 400 }],
    povertyLineId: 'hbs',
    scenarios: [{ id: 'conservative', successful: 60, annualBAM: 1000 }, { id: 'base', successful: 90, annualBAM: 1500 }, { id: 'high', successful: 108, annualBAM: 2000 }]
  };
  function povertyLine(cfg) { var l = (cfg.povertyLines || []).filter(function (x) { return x.id === cfg.povertyLineId; })[0]; return l ? +l.value : 526.51; }
  function migrateCfg(c) {
    var x = JSON.parse(JSON.stringify(c || {}));
    if (x.povertyLine != null && !x.povertyLines) { x.povertyLines = JSON.parse(JSON.stringify(DEFAULT_CFG.povertyLines)); x.povertyLines[1].value = +x.povertyLine; x.povertyLineId = +x.povertyLine === 526.51 ? 'hbs' : 'custom'; }
    delete x.povertyLine;
    return x;
  }

  var VERIFIED_STAGES = ['verified', 'docs', 'applied', 'pending', 'paid'];
  function caseEcon(c, ents, cfg) {
    var byId = {}; ents.forEach(function (e) { byId[e.id] = e; });
    var fx = facts(c.hh), w = facts(c.hh, cfg.scale);
    var o = { baseline: fx.income || 0, potMonthly: 0, potAnnualRecurring: 0, potOneOff: 0, potNonCash: 0,
      verMonthly: 0, verAnnualRecurring: 0, verOneOff: 0, paidMonthly: 0, paidAnnualRecurring: 0, paidOneOff: 0, paidNonCash: 0 };
    (c.items || []).forEach(function (it) {
      var e = byId[it.entId]; if (!e) return;
      var amt = amountFor(e, fx) || 0, mon = e.frequency === 'monthly', once = e.frequency === 'one-off' || e.frequency === 'annual';
      if (it.stage !== 'not-eligible' && it.stage !== 'rejected') {
        if (mon) { o.potMonthly += amt; o.potAnnualRecurring += annualValue(e, amt); } else if (once) o.potOneOff += amt; else o.potNonCash++;
      }
      if (VERIFIED_STAGES.indexOf(it.stage) >= 0) { if (mon) { o.verMonthly += amt; o.verAnnualRecurring += annualValue(e, amt); } else if (once) o.verOneOff += amt; }
      if (it.stage === 'paid') {
        var p = +it.amountPaid || 0;
        if (mon) { o.paidMonthly += p; o.paidAnnualRecurring += annualValue(e, p); } else if (once) o.paidOneOff += p; else o.paidNonCash++;
      }
    });
    o.potFirstYear = o.potAnnualRecurring + o.potOneOff;
    o.reductions = +c.reductions || 0;
    o.netMonthly = o.paidMonthly - o.reductions;
    o.netAnnualRecurring = o.paidAnnualRecurring - o.reductions * 12; // one-off payments are never included
    o.pctIncrease = o.baseline > 0 ? o.netMonthly / o.baseline : null;
    var line = povertyLine(cfg);
    o.eqScale = w.eqScale; o.eqBefore = o.baseline / w.eqScale; o.eqAfter = (o.baseline + o.netMonthly) / w.eqScale;
    o.line = line; o.gapBefore = Math.max(0, line - o.eqBefore); o.gapAfter = Math.max(0, line - o.eqAfter);
    o.belowBefore = o.eqBefore < line; o.belowAfter = o.eqAfter < line;
    o.successful = (c.items || []).some(function (it) { var e = byId[it.entId]; return it.stage === 'paid' && e && e.frequency === 'monthly'; });
    return o;
  }
  function programEcon(cases, ents, cfg) {
    var rows = cases.map(function (c) { return { c: c, e: caseEcon(c, ents, cfg) }; });
    var sum = function (k) { return rows.reduce(function (s, r) { return s + r.e[k]; }, 0); };
    var screened = rows.length, success = rows.filter(function (r) { return r.e.successful; }).length;
    var cps = cfg.budgetUSD / cfg.plannedScreened, spent = cps * screened;
    return { screened: screened, successful: success, successRate: screened ? success / screened : 0, costPerScreened: cps, spentUSD: spent,
      costPerSuccessful: success ? spent / success : null, paidAnnualRecurring: sum('paidAnnualRecurring'), netAnnualRecurring: sum('netAnnualRecurring'),
      paidOneOff: sum('paidOneOff'), grossPerUSD: spent ? ((sum('paidAnnualRecurring') + sum('paidOneOff')) / cfg.fx) / spent : null,
      liftedOut: rows.filter(function (r) { return r.e.belowBefore && !r.e.belowAfter; }).length, belowBefore: rows.filter(function (r) { return r.e.belowBefore; }).length,
      gapBefore: sum('gapBefore'), gapAfter: sum('gapAfter'), rows: rows };
  }
  function scenario(s, cfg) {
    var aggBAM = s.successful * s.annualBAM, usd = aggBAM / cfg.fx;
    return { aggBAM: aggBAM, aggUSD: usd, perUSD: usd / cfg.budgetUSD, successRate: s.successful / cfg.plannedScreened, perSuccessful: cfg.budgetUSD / s.successful, perScreened: cfg.budgetUSD / cfg.plannedScreened };
  }

  /* ---------- Index and jurisdiction indicators (always derived from case records) ---------- */
  function daysBetween(a, b) { var x = a.split('-'), y = b.split('-'); return Math.round((new Date(+y[0], +y[1] - 1, +y[2]) - new Date(+x[0], +x[1] - 1, +x[2])) / 86400000); }
  function indicators(cases, ents, cfg) {
    var byId = {}; ents.forEach(function (e) { byId[e.id] = e; });
    var f = { screened: cases.length, identified: 0, verified: 0, docs: 0, applied: 0, decided: 0, approved: 0, rejected: 0, notEligible: 0, pending: 0, paid: 0 };
    var days = [], reasons = {}, barriers = {}, docsN = 0, potM = 0, paidM = 0, fisG = 0, fisC = 0;
    cases.forEach(function (c) {
      var fx = facts(c.hh);
      (c.hh.barriers || []).forEach(function (b) { barriers[b] = (barriers[b] || 0) + 1; });
      (c.items || []).forEach(function (it) {
        var e = byId[it.entId]; if (!e) return; f.identified++; docsN += e.documents.length;
        if (it.stage === 'not-eligible') { f.notEligible++; reasons['Not confirmed at legal verification'] = (reasons['Not confirmed at legal verification'] || 0) + 1; return; }
        var rk = ITEM_RANK[it.stage];
        if (rk >= 2) f.verified++;
        if (rk >= 3) f.docs++;
        if (rk >= 4) f.applied++;
        if (it.stage === 'pending' || it.stage === 'paid' || it.stage === 'rejected') f.decided++;
        if (it.stage === 'pending' || it.stage === 'paid') f.approved++;
        if (it.stage === 'pending') f.pending++;
        if (it.stage === 'rejected') { f.rejected++; reasons[it.rejectReason || 'Unspecified'] = (reasons[it.rejectReason || 'Unspecified'] || 0) + 1; }
        var amt = amountFor(e, fx) || 0;
        if (e.frequency === 'monthly') potM += amt;
        if (it.stage === 'paid') {
          f.paid++;
          if (e.frequency === 'monthly') paidM += +it.amountPaid || 0;
          var ann = annualValue(e, +it.amountPaid || 0);
          if (e.financing === 'capped') fisC += ann; else fisG += ann;
          if (it.dates && it.dates.identified && it.dates.paid) days.push(daysBetween(it.dates.identified, it.dates.paid));
        }
      });
    });
    var P = programEcon(cases, ents, cfg);
    var avg = days.length ? days.reduce(function (s, d) { return s + d; }, 0) / days.length : null;
    days.sort(function (a, b) { return a - b; });
    return { funnel: f, avgDays: avg, medianDays: days.length ? days[Math.floor(days.length / 2)] : null, reasons: reasons, barriers: barriers,
      avgDocs: f.identified ? docsN / f.identified : 0, approvalRate: f.decided ? f.approved / f.decided : 0,
      potentialMonthly: potM, paidMonthly: paidM, recoveredShare: potM ? paidM / potM : 0,
      paidAnnualRecurring: P.paidAnnualRecurring, netAnnualRecurring: P.netAnnualRecurring, paidOneOff: P.paidOneOff, successful: P.successful,
      costPerScreened: P.costPerScreened, costPerSuccessful: P.costPerSuccessful, grossPerUSD: P.grossPerUSD,
      fiscal: { guaranteedAnnual: fisG, cappedAnnual: fisC, totalAnnual: fisG + fisC } };
  }

  /* ---------- Synthetic demo cases (seeded) ---------- */
  function rng(seed) { var s = seed % 2147483647; if (s <= 0) s += 2147483646; return function () { s = s * 16807 % 2147483647; return (s - 1) / 2147483646; }; }
  var REJECT = ['Missing documents', 'Income above threshold after verification', 'Budget limit reached', 'Residence requirement not met', 'Deadline missed'];
  var NONCASH_EVIDENCE = { HI: 'Health card issued', LEGAL: 'Legal aid decision and lawyer assigned', ENVINFO: 'Information received from the authority', ENVPART: 'Written comment submitted to the consultation', ENVREP: 'Inspection record received' };
  var BARRIERS = ['didNotKnow', 'complex', 'docCost', 'distance', 'distrust', 'prevRejected'];
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function ymd(d) { var m = d.getMonth() + 1, dd = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (dd < 10 ? '0' : '') + dd; }

  function demoHouseholds() {
    var r = rng(20261208), list = [], n = 0;
    SCREEN_TESTS.filter(function (t) { return !t.expect.errors && !t.date; }).slice(0, 16).forEach(function (t) { var h = JSON.parse(JSON.stringify(t.hh)); h.id = t.id; list.push(h); });
    JURS.forEach(function (j) {
      for (var i = 0; i < 30; i++) {
        n++;
        var adults = 1 + Math.floor(r() * 3), children = Math.floor(r() * 4), employed = r() < 0.3;
        var income = Math.round((employed ? 700 : 150) + r() * (employed ? 900 : 550));
        list.push({ id: 'D' + n, jur: j.id, adults: adults, children: children, income: income, employedAny: employed, unemployedRegistered: !employed && r() < 0.6,
          elderly: r() < 0.25, disabled: r() < 0.2, careCount: r() < 0.12 ? 1 : 0, healthInsured: r() > 0.18, housing: r() < 0.15 ? 'insecure' : (r() < 0.5 ? 'rent' : 'own'),
          events: { jobLoss: r() < 0.15, birth: r() < 0.1, death: r() < 0.06, illness: r() < 0.12, separation: r() < 0.06, leavingCare: r() < 0.03 }, receiving: [],
          legalIssue: r() < 0.15, envConcern: r() < 0.55, nearMining: r() < 0.35, pollutionHarm: r() < 0.2 });
      }
    });
    list.forEach(function (h) { h.barriers = BARRIERS.filter(function () { return r() < 0.3; }); if (!h.barriers.length) h.barriers = ['didNotKnow']; });
    return list;
  }
  function demoCases(ents, today) {
    var r = rng(4242), base = today || new Date(2026, 11, 8), roles = ['law', 'social', 'econ'];
    return demoHouseholds().map(function (h, i) {
      var created = addDays(base, -Math.floor(20 + r() * 200)), sc = screen(h, ents, { date: ymd(created) });
      var items = sc.eligible.map(function (p) {
        var it = { entId: p.ent.id, stage: 'identified', dates: { identified: ymd(created) }, amountPaid: null, evidence: '', rejectReason: '' }, d = created;
        var step = function (a, gap, pay) { d = addDays(d, gap); var res = transition(it, a, pay, ymd(d)); if (res.ok) it = res.item; return res.ok; };
        if (r() < 0.12) { step('notEligible', 4 + Math.floor(r() * 6)); return it; }
        step('verify', 3 + Math.floor(r() * 8));
        if (r() < 0.93) step('docs', 3 + Math.floor(r() * 10)); else return it;
        if (r() < 0.92) step('apply', 2 + Math.floor(r() * 8)); else return it;
        if (r() < 0.24) { step('reject', 15 + Math.floor(r() * 45), { reason: REJECT[Math.floor(r() * REJECT.length)] }); return it; }
        if (r() < 0.9) step('approve', 15 + Math.floor(r() * 45)); else return it;
        if (r() < 0.9) step('pay', 8 + Math.floor(r() * 25), { amount: p.ent.frequency === 'non-cash' ? 0 : p.amount, evidence: p.ent.frequency === 'non-cash' ? (NONCASH_EVIDENCE[p.ent.code] || 'Service delivered') : (r() < 0.6 ? 'Bank statement' : 'Payment decision and receipt') });
        return it;
      });
      var c = { id: 'RU-' + h.jur + '-' + (100 + i), demo: true, jur: h.jur, created: ymd(created), hh: h, items: items, assigned: roles[i % 3],
        deadline: ymd(addDays(created, 45)), notes: [], referrals: [], tasks: [], reductions: 0, followups: {}, followupDone: false };
      if (canCompleteFollowup(c) && items.length && r() < 0.5) { c.followupDone = true; c.followups.done = ymd(addDays(created, 150)); }
      if (r() < 0.25) c.tasks.push({ id: 't' + i, to: roles[(i + 1) % 3], from: roles[i % 3], text: 'Check outstanding documents with the household', due: ymd(addDays(base, Math.floor(r() * 20) - 5)), done: false });
      return c;
    });
  }
  function migrateCase(c) {
    var x = JSON.parse(JSON.stringify(c));
    (x.items || []).forEach(function (it) {
      if (it.stage === 'approved') { it.stage = 'pending'; it.dates.decided = it.dates.approved || it.dates.decided; }
      if (it.stage === 'verified' && it.dates && it.dates.applied) it.stage = 'applied';
      if (it.dates && it.dates.approved && !it.dates.decided) it.dates.decided = it.dates.approved;
      if (it.dates && it.dates.rejected && !it.dates.decided) it.dates.decided = it.dates.rejected;
    });
    if (x.hh && x.hh.careCount === undefined) x.hh.careCount = x.hh.needsCare ? 1 : 0;
    if (!x.tasks) x.tasks = [];
    if (!x.followups) x.followups = {};
    return x;
  }

  /* ---------- Test suite: expected results written by hand, not computed ---------- */
  var SCREEN_TESTS = [
    { id: 'T01', cat: 'positive', desc: 'Two parents, two children, no work, low income', hh: { jur: 'BR', adults: 2, children: 2, income: 600, employedAny: false, events: {}, receiving: [] }, expect: { eligible: ['BR-CA', 'BR-HEAT'] } },
    { id: 'T02', cat: 'positive', desc: 'Older person living alone, uninsured', hh: { jur: 'BR', adults: 1, children: 0, income: 200, employedAny: false, elderly: true, healthInsured: false, events: {}, receiving: [] }, expect: { eligible: ['BR-HEAT', 'BR-HI', 'BR-SA'] } },
    { id: 'T03', cat: 'positive', desc: 'Working family, one member needs care', hh: { jur: 'BR', adults: 2, children: 1, income: 1500, employedAny: true, disabled: true, careCount: 1, events: {}, receiving: [] }, expect: { eligible: ['BR-CARE'], amounts: { 'BR-CARE': 120 } } },
    { id: 'T04', cat: 'existing', desc: 'New baby and job loss; already receives child allowance', hh: { jur: 'BR', adults: 2, children: 1, income: 400, employedAny: false, events: { birth: true, jobLoss: true }, receiving: ['BR-CA'] }, expect: { eligible: ['BR-EMG', 'BR-HEAT', 'BR-MAT', 'BR-SA'], conflicts: ['BR-MAT|BR-SA'] } },
    { id: 'T05', cat: 'negative', desc: 'Single earner above all thresholds', hh: { jur: 'BR', adults: 1, children: 0, income: 2000, employedAny: true, events: {}, receiving: [] }, expect: { eligible: [] } },
    { id: 'T06', cat: 'composition', desc: 'Single parent after separation (separation is not an emergency trigger)', hh: { jur: 'VA', adults: 1, children: 2, income: 450, employedAny: false, events: { separation: true }, receiving: [] }, expect: { eligible: ['VA-CA', 'VA-HEAT'], amounts: { 'VA-CA': 80 } } },
    { id: 'T07', cat: 'positive', desc: 'Couple, serious illness, uninsured, care needs', hh: { jur: 'VA', adults: 2, children: 0, income: 300, employedAny: false, careCount: 1, healthInsured: false, events: { illness: true }, receiving: [] }, expect: { eligible: ['VA-CARE', 'VA-EMG', 'VA-HEAT', 'VA-HI', 'VA-SA'] } },
    { id: 'T08', cat: 'composition', desc: 'Working family with three children (per-child amount)', hh: { jur: 'VA', adults: 2, children: 3, income: 900, employedAny: true, events: {}, receiving: [] }, expect: { eligible: ['VA-CA', 'VA-HEAT'], amounts: { 'VA-CA': 120 } } },
    { id: 'T09', cat: 'negative', desc: 'Young person leaving care (no specific entitlement in the synthetic set)', hh: { jur: 'VA', adults: 1, children: 0, income: 350, employedAny: false, healthInsured: false, events: { leavingCare: true }, receiving: [] }, expect: { eligible: ['VA-HEAT', 'VA-HI'] } },
    { id: 'T10', cat: 'existing', desc: 'New baby; already receives assistance and child allowance', hh: { jur: 'VA', adults: 2, children: 1, income: 380, employedAny: false, events: { birth: true }, receiving: ['VA-SA', 'VA-CA'] }, expect: { eligible: ['VA-HEAT', 'VA-MAT'], conflicts: ['VA-MAT|VA-SA'] } },
    { id: 'T11', cat: 'positive', desc: 'Family of four after job loss, just above the assistance limit', hh: { jur: 'BR', adults: 2, children: 2, income: 550, employedAny: false, events: { jobLoss: true }, receiving: [] }, expect: { eligible: ['BR-CA', 'BR-EMG', 'BR-HEAT'], amounts: { 'BR-CA': 100 } } },
    { id: 'T12', cat: 'negative', desc: 'Widowed pensioner above thresholds', hh: { jur: 'BR', adults: 1, children: 0, income: 450, employedAny: false, elderly: true, events: { death: true }, receiving: [] }, expect: { eligible: [] } },
    { id: 'T13', cat: 'positive', desc: 'Working couple, one member needs care', hh: { jur: 'BR', adults: 2, children: 0, income: 700, employedAny: true, careCount: 1, events: {}, receiving: [] }, expect: { eligible: ['BR-CARE'] } },
    { id: 'T14', cat: 'composition', desc: 'Three adults and one child, uninsured', hh: { jur: 'BR', adults: 3, children: 1, income: 800, employedAny: false, healthInsured: false, events: {}, receiving: [] }, expect: { eligible: ['BR-CA', 'BR-HEAT', 'BR-HI'] } },
    { id: 'T15', cat: 'existing', desc: 'Single mother with newborn; already gets heating support', hh: { jur: 'BR', adults: 1, children: 1, income: 250, employedAny: false, events: { birth: true }, receiving: ['BR-HEAT'] }, expect: { eligible: ['BR-CA', 'BR-MAT', 'BR-SA'], conflicts: ['BR-MAT|BR-SA'] } },
    { id: 'T16', cat: 'boundary', desc: 'Income exactly at the assistance threshold (250)', hh: { jur: 'BR', adults: 1, children: 0, income: 250, employedAny: false, events: {}, receiving: [] }, expect: { eligible: ['BR-HEAT', 'BR-SA'] } },
    { id: 'T17', cat: 'missing', desc: 'Income not known', hh: { jur: 'BR', adults: 1, children: 0, income: null, employedAny: false, events: {}, receiving: [] }, expect: { eligible: [], uncertain: ['BR-HEAT', 'BR-SA'] } },
    { id: 'T18', cat: 'missing', desc: 'Employment status not known', hh: { jur: 'VA', adults: 1, children: 0, income: 150, employedAny: null, events: {}, receiving: [] }, expect: { eligible: ['VA-HEAT'], uncertain: ['VA-SA'] } },
    { id: 'T19', cat: 'missing', desc: 'Health insurance status not known', hh: { jur: 'BR', adults: 1, children: 0, income: 2000, employedAny: true, healthInsured: null, events: {}, receiving: [] }, expect: { eligible: [], uncertain: ['BR-HI'] } },
    { id: 'T20', cat: 'invalid', desc: 'Negative income is rejected', hh: { jur: 'BR', adults: 1, children: 0, income: -100, employedAny: false, events: {}, receiving: [] }, expect: { errors: ['income'] } },
    { id: 'T21', cat: 'invalid', desc: 'Zero adults is rejected', hh: { jur: 'VA', adults: 0, children: 1, income: 300, employedAny: false, events: {}, receiving: [] }, expect: { errors: ['adults'] } },
    { id: 'T22', cat: 'invalid', desc: 'Unknown municipality code is rejected', hh: { jur: 'XX', adults: 1, children: 0, income: 300, employedAny: false, events: {}, receiving: [] }, expect: { errors: ['jur'] } },
    { id: 'T23', cat: 'conflict', desc: 'Eligible for two mutually exclusive benefits', hh: { jur: 'BR', adults: 2, children: 1, income: 300, employedAny: false, events: { birth: true }, receiving: [] }, expect: { eligible: ['BR-CA', 'BR-HEAT', 'BR-MAT', 'BR-SA'], conflicts: ['BR-MAT|BR-SA'] } },
    { id: 'T24', cat: 'conflict', desc: 'New benefit conflicts with one already received', hh: { jur: 'BR', adults: 1, children: 1, income: 200, employedAny: false, events: {}, receiving: ['BR-MAT'] }, expect: { eligible: ['BR-CA', 'BR-HEAT', 'BR-SA'], conflicts: ['BR-MAT|BR-SA'] } },
    { id: 'T25', cat: 'boundary', desc: 'Income one mark above the assistance threshold (251)', hh: { jur: 'BR', adults: 1, children: 0, income: 251, employedAny: false, events: {}, receiving: [] }, expect: { eligible: ['BR-HEAT'] } },
    { id: 'T26', cat: 'boundary', desc: 'Per capita income exactly at the child allowance threshold (300)', hh: { jur: 'VA', adults: 1, children: 1, income: 600, employedAny: true, events: {}, receiving: [] }, expect: { eligible: ['VA-CA'], amounts: { 'VA-CA': 40 } } },
    { id: 'T27', cat: 'boundary', desc: 'Equivalised income exactly at the heating threshold (400)', hh: { jur: 'BR', adults: 1, children: 0, income: 400, employedAny: true, events: {}, receiving: [] }, expect: { eligible: ['BR-HEAT'] } },
    { id: 'T28', cat: 'jurisdiction', desc: 'Same household in Vareš (assistance limit 230)', hh: { jur: 'VA', adults: 2, children: 2, income: 500, employedAny: false, events: {}, receiving: [] }, expect: { eligible: ['VA-CA', 'VA-HEAT'] } },
    { id: 'T29', cat: 'jurisdiction', desc: 'Same household in Breza (assistance limit 250)', hh: { jur: 'BR', adults: 2, children: 2, income: 500, employedAny: false, events: {}, receiving: [] }, expect: { eligible: ['BR-CA', 'BR-HEAT', 'BR-SA'] } },
    { id: 'T30', cat: 'composition', desc: 'Two members need care (per-individual amount)', hh: { jur: 'BR', adults: 3, children: 0, income: 1500, employedAny: true, careCount: 2, events: {}, receiving: [] }, expect: { eligible: ['BR-CARE'], amounts: { 'BR-CARE': 240 } } },
    { id: 'T31', cat: 'composition', desc: 'Large household: four adults, five children', hh: { jur: 'BR', adults: 4, children: 5, income: 1400, employedAny: false, events: {}, receiving: [] }, expect: { eligible: ['BR-CA', 'BR-HEAT'], amounts: { 'BR-CA': 250 } } },
    { id: 'T32', cat: 'dates', desc: 'Screening date before the rules took effect', date: '2025-06-01', hh: { jur: 'BR', adults: 1, children: 0, income: 200, employedAny: false, healthInsured: false, events: {}, receiving: [] }, expect: { eligible: [], notInForce: 11 } },
    { id: 'T33', cat: 'invalid', desc: 'Income entered as text is rejected', hh: { jur: 'BR', adults: 1, children: 0, income: 'abc', employedAny: false, events: {}, receiving: [] }, expect: { errors: ['income'] } },
    { id: 'T34', cat: 'missing', desc: 'Number of members needing care not known', hh: { jur: 'VA', adults: 2, children: 0, income: 1600, employedAny: true, careCount: null, events: {}, receiving: [] }, expect: { eligible: [], uncertain: ['VA-CARE'] } },
    { id: 'T35', cat: 'environment', desc: 'Household next to a mine, worried and already harmed by pollution', hh: { jur: 'VA', adults: 2, children: 0, income: 1200, employedAny: true, envConcern: true, nearMining: true, pollutionHarm: true, events: {}, receiving: [] }, expect: { eligible: ['VA-ENVINFO', 'VA-ENVPART', 'VA-ENVREP'] } },
    { id: 'T36', cat: 'environment', desc: 'Worried about pollution only', hh: { jur: 'BR', adults: 1, children: 0, income: 2000, employedAny: true, envConcern: true, events: {}, receiving: [] }, expect: { eligible: ['BR-ENVINFO'] } },
    { id: 'T37', cat: 'legal', desc: 'Low-income person with a legal problem gets free legal aid', hh: { jur: 'BR', adults: 1, children: 0, income: 300, employedAny: false, legalIssue: true, events: {}, receiving: [] }, expect: { eligible: ['BR-HEAT', 'BR-LEGAL'] } },
    { id: 'T38', cat: 'boundary', desc: 'Legal aid: income one mark above the Vareš limit (381)', hh: { jur: 'VA', adults: 1, children: 0, income: 381, employedAny: true, legalIssue: true, events: {}, receiving: [] }, expect: { eligible: [] } },
    { id: 'T39', cat: 'missing', desc: 'Not known whether the household lives near a mine', hh: { jur: 'VA', adults: 1, children: 0, income: 2000, employedAny: true, nearMining: null, events: {}, receiving: [] }, expect: { eligible: [], uncertain: ['VA-ENVPART'] } },
    { id: 'T40', cat: 'missing', desc: 'Legal problem but income not known', hh: { jur: 'BR', adults: 1, children: 0, income: null, employedAny: true, legalIssue: true, events: {}, receiving: [] }, expect: { eligible: [], uncertain: ['BR-HEAT', 'BR-LEGAL'] } }
  ];

  function sorted(a) { return (a || []).slice().sort(); }
  function runScreenTest(t, ents) {
    var sc = screen(t.hh, ents, { date: t.date || '2026-12-08' }), exp = t.expect, act = {}, pass = true;
    if (exp.errors) { act.errors = sorted(sc.errors); pass = JSON.stringify(act.errors) === JSON.stringify(sorted(exp.errors)); }
    else {
      act.eligible = sorted(sc.eligible.map(function (r) { return r.ent.id; }));
      if (sc.errors.length) act.errors = sc.errors;
      pass = !sc.errors.length && JSON.stringify(act.eligible) === JSON.stringify(sorted(exp.eligible));
      act.uncertain = sorted(sc.uncertain.map(function (r) { return r.ent.id; }));
      if (JSON.stringify(act.uncertain) !== JSON.stringify(sorted(exp.uncertain || []))) pass = false;
      act.conflicts = sorted(sc.conflicts.map(function (c) { return c.key; }));
      if (JSON.stringify(act.conflicts) !== JSON.stringify(sorted(exp.conflicts || []))) pass = false;
      if (exp.amounts) { act.amounts = {}; Object.keys(exp.amounts).forEach(function (k) { var r = sc.results.filter(function (x) { return x.ent.id === k; })[0]; act.amounts[k] = r ? r.amount : null; if (act.amounts[k] !== exp.amounts[k]) pass = false; }); }
      if (exp.notInForce != null) { act.notInForce = sc.notInForce.length; if (act.notInForce !== exp.notInForce) pass = false; }
    }
    return { id: t.id, cat: t.cat, desc: t.desc, expected: exp, actual: act, pass: pass };
  }

  function near(a, b) { return Math.abs(a - b) < 0.01; }
  var FIX_CFG = { budgetUSD: 285000, fx: 1.8, plannedScreened: 2400, scale: 'oecdm', povertyLines: [{ id: 'hbs', value: 526.51 }], povertyLineId: 'hbs' };
  var FIX_CASE = { id: 'E-FIX', jur: 'BR', hh: { jur: 'BR', adults: 2, children: 1, income: 400, employedAny: false, events: { birth: true }, receiving: [] }, reductions: 30,
    items: [{ entId: 'BR-SA', stage: 'paid', amountPaid: 180, dates: {} }, { entId: 'BR-HEAT', stage: 'paid', amountPaid: 200, dates: {} }, { entId: 'BR-MAT', stage: 'pending', dates: {} }, { entId: 'BR-CA', stage: 'rejected', dates: {} }] };
  var ECON_TESTS = [
    { id: 'E01', cat: 'economics', desc: 'T04 screening values: recurring vs one-off kept apart', run: function (E) { return screen(SCREEN_TESTS[3].hh, E).econ; },
      expect: { monthlyRecurring: 280, annualRecurring: 3360, oneOff: 500, nonCash: 0, firstYear: 3860 } },
    { id: 'E02', cat: 'economics', desc: 'T07 screening values with a non-cash benefit', run: function (E) { return screen(SCREEN_TESTS[6].hh, E).econ; },
      expect: { monthlyRecurring: 270, annualRecurring: 3240, oneOff: 400, nonCash: 1, firstYear: 3640 } },
    { id: 'E03', cat: 'economics', desc: 'Case economics: actual vs verified, net gain, poverty gap (one-off excluded from annualised income)', run: function (E) { return caseEcon(FIX_CASE, E, FIX_CFG); },
      expect: { paidMonthly: 180, paidOneOff: 200, verMonthly: 280, netMonthly: 150, netAnnualRecurring: 1800, pctIncrease: 0.375, eqBefore: 222.22, eqAfter: 305.56, gapBefore: 304.29, gapAfter: 220.95 } },
    { id: 'E04', cat: 'economics', desc: 'Equivalence scales for 2 adults and 2 children', run: function () { return { oecdm: SCALES.oecdm.f(2, 2), oecd: SCALES.oecd.f(2, 2), sqrt: SCALES.sqrt.f(2, 2), pc: SCALES.pc.f(2, 2) }; },
      expect: { oecdm: 2.1, oecd: 2.7, sqrt: 2, pc: 4 } },
    { id: 'E05', cat: 'economics', desc: 'Programme cost ratios and base-case scenario', run: function () { var s = scenario({ successful: 720, annualBAM: 1500 }, FIX_CFG); return { perScreened: s.perScreened, perSuccessful: s.perSuccessful, perUSD: s.perUSD }; },
      expect: { perScreened: 118.75, perSuccessful: 395.83, perUSD: 2.11 } }
  ];
  var WF_TESTS = [
    { id: 'W01', cat: 'workflow', desc: 'Full path identified → payment verified; case stage reaches "Payment verified"', run: function () {
      var it = { entId: 'BR-SA', stage: 'identified', dates: {} }, steps = [['verify', 'law'], ['docs', 'social'], ['apply', 'social'], ['approve', 'law'], ['pay', 'econ', { amount: 180, evidence: 'Bank statement' }]], ok = true;
      steps.forEach(function (s) { var r = transition(it, s[0], s[2], '2026-12-08', s[1]); if (!r.ok) ok = false; else it = r.item; });
      return { allOk: ok, finalStage: it.stage, caseStage: CASE_STAGES[caseStage({ items: [it] })] }; }, expect: { allOk: true, finalStage: 'paid', caseStage: 'paid' } },
    { id: 'W02', cat: 'workflow', desc: 'Skipping legal verification is refused', run: function () { var r = transition({ stage: 'identified', dates: {} }, 'apply', null, '2026-12-08', 'law'); return { ok: r.ok, error: r.error }; },
      expect: { ok: false, error: 'invalid-transition:identified>apply' } },
    { id: 'W03', cat: 'workflow', desc: 'Journalism cannot view cases or act on them; economics cannot verify eligibility', run: function () { return { journView: can('journ', 'viewCases'), journPay: can('journ', 'pay'), econVerify: can('econ', 'verify'), lawVerify: can('law', 'verify') }; },
      expect: { journView: false, journPay: false, econVerify: false, lawVerify: true } },
    { id: 'W04', cat: 'workflow', desc: 'Follow-up cannot close while a payment is pending', run: function () { return { pending: canCompleteFollowup({ items: [{ stage: 'paid' }, { stage: 'pending' }] }), done: canCompleteFollowup({ items: [{ stage: 'paid' }, { stage: 'rejected' }, { stage: 'not-eligible' }] }) }; },
      expect: { pending: false, done: true } },
    { id: 'W05', cat: 'workflow', desc: 'Payment needs an amount and evidence', run: function () { var r1 = transition({ stage: 'pending', dates: {} }, 'pay', { amount: 100 }, '2026-12-08'); var r2 = transition({ stage: 'pending', dates: {} }, 'pay', { evidence: 'x' }, '2026-12-08'); return { noEvidence: r1.error, noAmount: r2.error }; },
      expect: { noEvidence: 'evidence-required', noAmount: 'amount-required' } },
    { id: 'W06', cat: 'legal', desc: 'Synthetic record cannot jump to "Legally verified"; complete pending record can', run: function (E) {
      var syn = E.filter(function (e) { return e.id === 'BR-SA'; })[0];
      var good = Object.assign({}, syn, { status: 'pending', legalBasis: { en: 'Example law', bs: 'Primjer zakona' }, legalSource: 'Official Gazette', article: 'Art. 1', effectiveFrom: '2026-01-01', verifiedDate: '2026-12-01', reviewer: 'Lawyer A' });
      return { fromSynthetic: checkStatusChange(syn, 'verified').length > 0, completePending: checkStatusChange(good, 'verified').length }; }, expect: { fromSynthetic: true, completePending: 0 } }
  ];
  function cmp(exp, act) { return Object.keys(exp).every(function (k) { return typeof exp[k] === 'number' ? (typeof act[k] === 'number' && near(Math.round(act[k] * 100) / 100, exp[k])) : act[k] === exp[k]; }); }
  function runAll(ents) {
    var fixture = defaultEntitlements();
    var out = SCREEN_TESTS.map(function (t) { return runScreenTest(t, ents || fixture); });
    ECON_TESTS.concat(WF_TESTS).forEach(function (t) {
      var a; try { a = t.run(fixture); } catch (e) { a = { error: String(e) }; }
      var pick = {}; Object.keys(t.expect).forEach(function (k) { pick[k] = typeof a[k] === 'number' ? Math.round(a[k] * 100) / 100 : a[k]; });
      out.push({ id: t.id, cat: t.cat, desc: t.desc, expected: t.expect, actual: pick, pass: cmp(t.expect, a) });
    });
    return out;
  }

  return { VERSION: VERSION, JURS: JURS, FIELDS: FIELDS, OPS: OPS, SCALES: SCALES, STATUSES: STATUSES, STATUS_L: STATUS_L, STATUS_NEXT: STATUS_NEXT, VERIFY_FIELDS: VERIFY_FIELDS,
    CASE_STAGES: CASE_STAGES, CASE_STAGE_L: CASE_STAGE_L, FLOW: FLOW, PERMS: PERMS, BARRIERS: BARRIERS, REJECT: REJECT, DEFAULT_CFG: DEFAULT_CFG, PLACEHOLDER_BASIS: PLACEHOLDER_BASIS,
    SCREEN_TESTS: SCREEN_TESTS, ECON_TESTS: ECON_TESTS, WF_TESTS: WF_TESTS,
    defaultEntitlements: defaultEntitlements, migrateEntitlement: migrateEntitlement, migrateCase: migrateCase, migrateCfg: migrateCfg, checkStatusChange: checkStatusChange,
    validateHH: validateHH, facts: facts, evaluate: evaluate, explain: explain, reasons: reasons, screen: screen, amountFor: amountFor, annualValue: annualValue, inForce: inForce,
    transition: transition, caseStage: caseStage, canCompleteFollowup: canCompleteFollowup, can: can,
    caseEcon: caseEcon, programEcon: programEcon, scenario: scenario, povertyLine: povertyLine, indicators: indicators,
    demoCases: demoCases, runAll: runAll, ymd: ymd, daysBetween: daysBetween };
})();
if (typeof module !== 'undefined') module.exports = RU;
