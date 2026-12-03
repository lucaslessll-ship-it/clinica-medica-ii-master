#!/usr/bin/env node
'use strict';

/*
 * node scripts/auditar-pistas-alternativas.cjs [--json] [--amostras=8]
 * Inventário do código-fonte local. A única entrada é a lista de arquivos
 * educacionais conhecidos deste repositório. Nunca execute arquivos enviados,
 * conteúdo do banco remoto, cadernos privados ou caminhos fornecidos por CLI.
 * O VM lê módulos versionados e não recebe acesso a rede, disco ou processo.
 *
 * As posições e as sequências são da fonte. A apresentação pode embaralhar
 * questões e opções. Texto visível, sem o feedback da opção, é usado para contar
 * palavras. Frequências são descritivas, não verificam dificuldade, coerência
 * clínica ou se um distrator é plausível. Itens de resposta livre ficam fora.
 */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '..');
const APP = path.join(ROOT, 'MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa');
const ARCHIVE = 'histórico';
const MIRROR = 'espelho';
const STRONG_RATIO = 1.25;
const STRONG_GAP = 3;
const REUSED_DISTRACTOR = 3;
const CUES = /\b(?:sempre|nunca|jamais|automaticamente|obrigatoriamente|necessariamente|exclusivamente|em todo caso|todos os casos|qualquer paciente|dispensa qualquer)\b/i;

function extractBanks() {
  const context = vm.createContext({}, {codeGeneration: {strings: false, wasm: false}});
  vm.runInContext(`
    var window = {audit: {}, addEventListener() {}};
    var document = {addEventListener() {}, querySelectorAll() { return []; }, getElementById() { return null; }};
    var localStorage = {getItem() { return null; }};
    var store = {study: {}};
    var setInterval = () => {};
    var setTimeout = () => {};
    var escapeHtml = String;
    var CourseKit = {create(config) {
      const previous = window.audit.coursePrevious || (window.audit.coursePrevious = []);
      const modules = config.MODULES.map(m=>({...m,quiz:m.quiz.map((q,i)=>{
        const change=config.revisions?.[q.id||m.id+'_'+i];
        if(!change)return q;
        previous.push(q);return {...q,...change};
      })}));
      window.audit[config.route] = {modules, cases:config.CASES};
      return {};
    }};
  `, context, {timeout: 1000});

  // Somente chamadas com nomes fixos abaixo. Quando necessário, mostramos ao
  // auditor uma variável de um IIFE sem mudar a ordenação da aplicação.
  function run(file, injection) {
    let source = readApp(file);
    if (injection) {
      const [needle, replacement] = injection;
      if (source.split(needle).length !== 2) throw new Error(`Adaptador fora de sincronia: ${file}`);
      source = source.replace(needle, replacement);
    }
    try {
      vm.runInContext(source, context, {filename: file, timeout: 3000, displayErrors: false});
    } catch (error) {
      throw new Error(`Falha ao carregar coleção local em ${file} (${error.name}).`);
    }
  }

  function readApp(file) {
    const sourcePath = path.join(APP, file);
    if (fs.realpathSync(sourcePath) !== sourcePath) throw new Error(`Caminho não confiável: ${file}`);
    return fs.readFileSync(sourcePath, 'utf8');
  }

  const win = context.window;
  const groups = [];
  const add = (set, file, data, options = {}) => {
    if (!data || typeof data !== 'object') throw new Error(`Coleção local indisponível: ${file} (${set})`);
    groups.push({set, file, data, ...options});
  };

  run('p1_questions.js');
  run('questions.js');
  const p1Base = win.MASTER_P1_QUESTIONS.slice();
  const p2Base = win.MASTER_QUESTIONS.slice();
  const legacyQuestions = [];
  for (const [period,file,bank] of [['P1','p1_questions.js',p1Base],['P2','questions.js',p2Base]]) {
    const revisions = win['MASTER_'+period+'_QUESTION_REVISIONS'] || {};
    const current = bank.map((q,i)=>{
      const change=revisions[i];
      if(!change)return q;
      legacyQuestions.push(q);return {...q,...change};
    });
    add('Clínica Médica '+period+' · legado',file,current,{order:'embaralhada no treino/prova'});
  }
  if(legacyQuestions.length)add('Clínica Médica · legado substituído','questions.js + p1_questions.js',legacyQuestions,{status:ARCHIVE});
  run('banca_questions.js');
  const bancaRevisions = win.MASTER_BANK_QUESTION_REVISIONS || {};
  const oldBanca = win.MASTER_BANK_QUESTIONS.filter((_,i) => bancaRevisions[i]);
  const activeBanca = win.MASTER_BANK_QUESTIONS.map((q,i) => bancaRevisions[i] ? {...q,...bancaRevisions[i]} : q);
  add('Banco da Banca · questões', 'banca_questions.js', activeBanca, {order: 'embaralhada no treino/prova'});
  if (oldBanca.length) add('Banco da Banca · questões substituídas', 'banca_questions.js', oldBanca, {status: ARCHIVE});
  const p2Append = win.MASTER_QUESTIONS.length;
  run('topic-training-questions.js');
  add('Clínica Médica P1 · treino por tema', 'topic-training-questions.js', win.MASTER_P1_QUESTIONS.slice(p1Base.length), {order: 'embaralhada no treino/prova'});
  add('Clínica Médica P2 · treino por tema', 'topic-training-questions.js', win.MASTER_QUESTIONS.slice(p2Append), {order: 'embaralhada no treino/prova'});

  run('cir_questions.js');
  run('cir-quality-v2.js');
  const quality = win.CIR_QUALITY_V2;
  const replaced = [];
  const surgery = win.MASTER_CIR_QUESTIONS.map(base => {
    const revision = quality.items[base.id];
    if (!Array.isArray(revision?.o) || revision.o.length !== base.o.length || new Set(revision.o).size !== revision.o.length) return base;
    replaced.push(base);
    return {...base, ...revision, id: base.id + quality.suffix};
  });
  add('Cirurgia · acervo padrão', 'cir_questions.js + cir-quality-v2.js', surgery, {order: 'embaralhada no treino/prova'});
  add('Cirurgia · versões substituídas', 'cir_questions.js', replaced, {status: ARCHIVE, order: 'embaralhada no treino/prova'});

  run('decision-cases.js');
  const revisedIds = new Set((win.MASTER_MICRO_DECISION_REVISIONS || []).map(item => item.id));
  const capturePrevious = revisedIds.size
    ? ['const revisions = new Map(', 'window.audit.microBefore = legacyCases; const revisions = new Map('] : null;
  run('evidence.js', capturePrevious);
  for (const period of ['P1', 'P2']) {
    add(`Microdecisões · ${period}`, 'decision-cases.js + evidence.js',
      win.EVIDENCE.caseItems.filter(item => item.period === period), {order: 'ordem fixa exibida'});
  }
  if (revisedIds.size) {
    add('Microdecisões · versões substituídas', 'decision-cases.js + evidence.js',
      win.audit.microBefore.filter(item => revisedIds.has(item.id)), {status: ARCHIVE, order: 'ordem fixa exibida'});
  }
  run('decision-lab-cases.js');
  run('banca.js', [
    'const byId=Object.fromEntries(cases.map(x=>[x.id,x]));',
    'window.audit.bancaPrevious = [...legacyStages.values()]; const byId=Object.fromEntries(cases.map(x=>[x.id,x]));',
  ]);
  if (win.audit.bancaPrevious.length) add('Decision Lab · decisões substituídas', 'decision-lab-cases.js + banca.js', win.audit.bancaPrevious, {status: ARCHIVE});
  const expandedCaseIds = new Set(win.MASTER_DECISION_CASES.map(item => item.id));
  add('Decision Lab · expansão', 'decision-lab-cases.js',
    win.BANCA.cases.filter(item => expandedCaseIds.has(item.id)), {order: 'ordem fixa exibida'});
  add('Decision Lab · acervo inicial', 'banca.js',
    win.BANCA.cases.filter(item => !expandedCaseIds.has(item.id)), {order: 'ordem fixa exibida'});

  const emergencyFiles = [
    'emergency-content.js', 'emergency-depth-core.js', 'emergency-depth-p1a.js',
    'emergency-depth-p1b.js', 'emergency-depth-p1c.js', 'emergency-depth-p2a.js',
    'emergency-depth-p2b.js', 'emergency-depth-p2c.js', 'emergency.js',
    'emergency-bank-data.js', 'emergency-mastery-content.js', 'emergency-mastery-topics.js',
    'emergency-mastery-assessments.js', 'emergency-mastery-p2-exams.js', 'emergency-mastery-library.js',
  ];
  emergencyFiles.forEach(file => run(file));
  for (const stage of ['P1', 'P2']) {
    const lessons = win.Emergency.ordered(win.Emergency.all.filter(module => module.stage === stage));
    const base = lessons.map(({id, quiz}) => ({id, quiz:quiz.map((q,i)=>({...q,...win.UE_FIXATION_REVISIONS?.[id+'_'+i]}))}));
    const mastery = lessons.map(({id}) => ({id, questions: win.UE_MASTERY_CONTENT[id]?.questions}));
    add(`Urgência ${stage} · fixação da aula`, 'emergency-content.js', base, {order: 'CourseKit reposiciona na aula; banco embaralha'});
    add(`Urgência ${stage} · Mastery`, 'emergency-mastery-content.js + emergency-mastery-assessments.js', mastery, {order: 'embaralhada no banco de Urgência'});
  }
  const masteryArchive = Object.values(win.UE_MASTERY_CONTENT).flatMap(item => item.archivedQuestions || []);
  if (masteryArchive.length) add('Urgência · revisões Mastery substituídas', 'emergency-mastery-library.js', masteryArchive, {status: ARCHIVE});
  const extraRevisions = win.UE_BANK_QUESTION_REVISIONS || {};
  const oldExtras = win.UE_BANK_EXTRA.filter(q=>extraRevisions[q.id]);
  const newExtras = win.UE_BANK_EXTRA.filter(q=>q.kind!=='prova').map(q=>extraRevisions[q.id]?{...q,...extraRevisions[q.id]}:q);
  add('Urgência · residência autoral', 'emergency-bank-data.js', newExtras, {order: 'embaralhada no banco de Urgência'});
  if(oldExtras.length)add('Urgência · residência autoral substituídas', 'emergency-bank-data.js', oldExtras, {status: ARCHIVE});
  add('Urgência · questões adaptadas', 'emergency-bank-data.js', win.UE_BANK_EXTRA.filter(q=>q.kind==='prova').map(q=>extraRevisions[q.id]?{...q,...extraRevisions[q.id]}:q), {order: 'embaralhada no banco de Urgência'});
  run('emergency-pcr-pilot.js', ['const previousQuestions={...QUESTIONS};', 'const previousQuestions=window.audit.pcrPrevious={...QUESTIONS};window.audit.pcr=QUESTIONS;']);
  add('Urgência · trilha PCR', 'emergency-pcr-pilot.js', win.audit.pcr, {order: 'auditoria da fonte'});
  run('pcr-adaptive-engine.js', ['const ORIGINAL_ITEMS=[','const ORIGINAL_ITEMS=window.audit.retestPrevious=[']);
  add('Urgência · retestes PCR', 'pcr-adaptive-engine.js', win.PCRAdaptive.items);
  const pcrArchive = [
    ...Object.keys(win.MASTER_PCR_PILOT_REVISIONS||{}).map(id=>win.audit.pcrPrevious[id]).filter(Boolean),
    ...win.audit.retestPrevious.filter(q=>win.MASTER_PCR_RETEST_REVISIONS?.[q.id]),
  ];
  if(pcrArchive.length)add('Urgência · PCR versões substituídas','emergency-pcr-pilot.js + pcr-adaptive-engine.js',pcrArchive,{status:ARCHIVE});

  run('ecg-course.js', ['const previousQuiz=new Map();', 'const previousQuiz=window.audit.ecgPrevious=new Map(); window.audit.ecg=MODULES;']);
  if(win.audit.ecgPrevious.size)add('ECG · versões substituídas','ecg-course.js',[...win.audit.ecgPrevious.values()],{status:ARCHIVE});
  run('pocus-course.js', ['const previousQuiz=new Map();', 'const previousQuiz=window.audit.pocusPrevious=new Map(); window.audit.pocus=MODULES;']);
  if (win.audit.pocusPrevious.size) add('POCUS · versões substituídas', 'pocus-course.js', [...win.audit.pocusPrevious.values()], {status: ARCHIVE});
  for (const file of ['hemo-course.js', 'atb-course.js', 'rad-course.js']) run(file);
  for (const [name, route, source] of [
    ['ECG', 'ecg', 'ecg-course.js'], ['POCUS', 'pocus', 'pocus-course.js'],
    ['Hemograma', 'hemo', 'hemo-course.js'], ['Antimicrobianos', 'atb', 'atb-course.js'],
    ['Radiologia', 'rad', 'rad-course.js'],
  ]) add(name, source, win.audit[route], {order: ['hemo', 'atb', 'rad'].includes(route)
    ? 'CourseKit reposiciona no carregamento' : 'auditoria da fonte'});
  if(win.audit.coursePrevious?.length)add('Cursos e fixação de Urgência · versões substituídas','course-kit.js + dados dos cursos',win.audit.coursePrevious.slice(),{status:ARCHIVE});
  run('radio-course.js');
  add('Radiologia · acervo sem rota', 'radio-course.js', win.audit.radio, {status: ARCHIVE});

  for (const file of [
    'lab-ferropenia-data.js', 'lab-renal-data.js', 'lab-equilibrio-data.js',
    'lab-cirurgia-data.js', 'lab-academy-data.js', 'micro-course-data.js',
  ]) run(file);
  // Os complementos de equilíbrio e Cirurgia já integram MASTER_LAB_RENAL.
  const partition = (data, source) => {
    const excluded = new Set(source.flatMap(course => [...course.MODULES, ...course.CASES].map(item => item.id)));
    return {
      MODULES: data.MODULES.filter(item => !excluded.has(item.id)),
      CASES: data.CASES.filter(item => !excluded.has(item.id)),
    };
  };
  const labPrevious = [];
  function reviewedLab(data, revisions = {}) {
    const revised = q => {
      const patch = revisions[q.id];
      if (!patch) return q;
      labPrevious.push(q);
      return {...q,...patch};
    };
    return {MODULES: data.MODULES.map(m=>({...m,quiz:m.quiz.map(revised)})),
      CASES: data.CASES.map(c=>({...c,stages:c.stages?.map(revised)}))};
  }
  const renalRevisions = win.MASTER_LAB_RENAL_REVISIONS;
  add('Laboratório · renal', 'lab-renal-data.js', reviewedLab(partition(win.MASTER_LAB_RENAL, [win.MASTER_LAB_EQUILIBRIO, win.MASTER_LAB_CIRURGIA]), renalRevisions));
  add('Laboratório · eletrólitos/gasometria', 'lab-equilibrio-data.js', reviewedLab(win.MASTER_LAB_EQUILIBRIO,renalRevisions));
  add('Laboratório · Cirurgia', 'lab-cirurgia-data.js', reviewedLab(win.MASTER_LAB_CIRURGIA,renalRevisions));
  add('Laboratório · ferropenia', 'lab-ferropenia-data.js', reviewedLab(win.MASTER_LAB_FERROPENIA,win.MASTER_LAB_FERROPENIA_REVISIONS));
  if (labPrevious.length) add('Laboratório · versões substituídas', 'lab-renal-data.js + lab-ferropenia-data.js', labPrevious, {status: ARCHIVE});
  add('Laboratório · urocultura/antibiograma', 'micro-course-data.js', reviewedLab(win.MASTER_MICRO_COURSE,win.MASTER_MICRO_COURSE_REVISIONS));
  const academyRevisions=win.MASTER_LAB_ACADEMY_REVISIONS||{};
  const academyPrevious=[];
  function revisedPack(pack,kind,records) {
    return records.map((q,i)=>{
      const patch=academyRevisions[pack.id+':'+kind+':'+i];
      if(!patch)return q;
      academyPrevious.push(q);return {...q,...patch};
    });
  }
  const academy=win.MASTER_LAB_ACADEMY.PACKS.map(pack=>({...pack,quiz:revisedPack(pack,'quiz',pack.quiz),
    case:{...pack.case,stages:revisedPack(pack,'case',pack.case.stages)}}));
  add('Laboratório Master · aulas e casos', 'lab-academy-data.js', academy);
  if(academyPrevious.length)add('Laboratório Master · versões substituídas', 'lab-academy-data.js', academyPrevious, {status: ARCHIVE});

  // O HTML embarcado tem seu próprio aplicativo. Só executamos as declarações
  // estáticas anteriores à inicialização e à persistência desse aplicativo.
  const embedded = 'laboratorio-master/microcitose/app.js';
  const source = readApp(embedded);
  const dataStart = source.indexOf('const PROFILE_DATA=');
  const dataEnd = source.indexOf('const FLASH=', dataStart);
  if (dataStart < 0 || dataEnd < 0) throw new Error('Adaptador fora de sincronia: microcitose');
  vm.runInContext(source.slice(dataStart, dataEnd) +
    'window.audit.visualPrevious=visualArchive; window.audit.embedded = {cases: CASES, quiz: QUIZ, profiles: PROFILE_DATA.map(p => ({id: p.id, a: p.dx, o: DX_OPTIONS}))};',
  context, {filename: embedded, timeout: 3000, displayErrors: false});
  add('Laboratório visual · microcitose', embedded, win.audit.embedded);
  if(win.audit.visualPrevious.length)add('Laboratório visual · microcitose substituídas',embedded,win.audit.visualPrevious,{status:ARCHIVE});

  // Lote público versionado. Não percorre inbox/, review/ nem uploads.
  const approvedFile = 'question-bank/approved/treino-p1-p2-49.jsonl';
  const approved = fs.readFileSync(path.join(ROOT, approvedFile), 'utf8').split(/\r?\n/).filter(Boolean).map(line => JSON.parse(line));
  const topicTraining = [win.MASTER_P1_QUESTIONS.slice(p1Base.length), win.MASTER_QUESTIONS.slice(p2Append)].flat();
  const mirrors = new Set(topicTraining.map(q => questionKey(q.q, q.o)));
  const mirrored = approved.filter(q => mirrors.has(questionKey(q.stem, q.options)));
  if (mirrored.length) add('Banco Clínica Médica · cópias do treino por tema', approvedFile, mirrored, {status: MIRROR, order: 'RPC de treino/prova embaralha'});
  for (const period of ['P1', 'P2']) {
    const unique = approved.filter(q => q.period === period && !mirrored.includes(q));
    if (unique.length) add(`Banco Clínica Médica ${period} · itens públicos exclusivos`, approvedFile, unique, {order: 'RPC de treino/prova embaralha'});
  }

  run('lesson-deep.js', ['const DATA={', 'const DATA=window.audit.deep={']);
  for (const file of [
    'lesson-deep-neuro.js', 'lesson-deep-reuma.js', 'lesson-deep-oncohema.js',
    'lesson-deep-gastro.js', 'lesson-deep-p1-infeccoes.js', 'lesson-deep-p1-cardio.js',
    'lesson-deep-p1-diabetes.js', 'lesson-deep-p1-tireoide.js', 'lesson-deep-p1-neuroendo-tele.js',
    'lesson-deep-cir-1.js', 'lesson-deep-cir-2.js', 'lesson-deep-cir-3.js',
    'lesson-deep-cir-4.js', 'lesson-deep-cir-5.js', 'lesson-deep-cir-6.js',
    'lesson-deep-cir-7.js', 'lesson-deep-cir-radiologia.js',
    'lesson-deep-cir-exam-hernias.js', 'lesson-deep-cir-exam.js',
  ]) run(file);
  add('Aprofundamentos · questões objetivas', 'lesson-deep*.js', win.audit.deep, {optional: true});

  for (const file of [
    'osce-pilot-data.js', 'osce-fa-data.js', 'osce-extra-07.js', 'osce-extra-24.js',
    'osce-extra-04.js', 'osce-extra-20.js', 'osce-extra-46.js', 'osce-catalog-builder.js',
    'osce-high-clinical.js', 'osce-high-heme-endo.js', 'osce-endo-medium-low.js',
    'osce-reuma-medium-low.js', 'osce-hemo-medium-low.js', 'osce-other-medium-low.js',
    'osce-curricular-additions.js', 'osce-pocus.js', 'osce-pocus-rush.js',
  ]) run(file);
  const stations = [win.OSCE_PILOT_DATA, win.OSCE_FA_DATA, ...win.OSCE_EXTRA_STATIONS];
  add('OSCE · questões objetivas', 'osce-*-data.js + catálogos', stations, {optional: true});
  const exclusions = {
    osceStations: stations.length,
    osceFreeResponse: stations.reduce((count, station) => count +
      station.questions.filter(q => !q.o && !q.options && !q.choices).length, 0),
    emergencySourceIndex: win.UE_BANK_ORIGINALS.length,
  };
  return {groups, exclusions};
}

const namedEntities = {nbsp: ' ', amp: '&', lt: '<', gt: '>', quot: '"', apos: "'",
  ndash: '–', mdash: '—', le: '≤', ge: '≥'};
function visibleText(value) {
  return value.replace(/<\/?[a-z][^>]*>|<!--[\s\S]*?-->/gi, ' ')
    .replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, entity) => {
      if (!entity.startsWith('#')) return namedEntities[entity.toLowerCase()] ?? whole;
      const hexadecimal = entity[1].toLowerCase() === 'x';
      const codePoint = Number.parseInt(entity.slice(hexadecimal ? 2 : 1), hexadecimal ? 16 : 10);
      return codePoint > 0 && codePoint <= 0x10ffff ? String.fromCodePoint(codePoint) : ' ';
    });
}

function words(value) {
  return visibleText(value).normalize('NFC').match(/[\p{L}\p{N}]+(?:[.,]\p{N}+)?/gu) || [];
}

function optionKey(value) {
  // Caixa distingue, por exemplo, as deflexões rS e Rs de um ECG.
  return visibleText(value).normalize('NFC')
    .replace(/[^\p{L}\p{N}<>=≤≥+−%.,/-]+/gu, ' ').replace(/[.,](?!\d)/g, ' ')
    .replace(/\s+/g, ' ').trim();
}

function optionText(value) {
  if (typeof value === 'string') return value;
  const label = value?.text ?? value?.label ?? value?.t;
  return typeof label === 'string' ? label : '';
}

function questionKey(stem, options) {
  return JSON.stringify([optionKey(stem), options.map(optionText).map(optionKey).sort()]);
}

function collect(root) {
  const items = [];
  const invalid = [];
  const visited = new Set();

  function visit(value, coordinate) {
    if (!value || typeof value !== 'object' || visited.has(value)) return;
    visited.add(value);
    const ownId = typeof value.id === 'string' && /^[\p{L}\p{N}_.:-]+$/u.test(value.id) ? value.id : '';
    if (ownId) coordinate = coordinate ? coordinate + '/' + ownId : ownId;
    const options = value.o ?? value.options ?? value.choices;
    const answer = value.a ?? value.correct ?? value.reviewed_answer ?? value.key ?? value.answer;
    if (Array.isArray(options) && (answer !== undefined || value.q || value.question || value.ask || value.stem)) {
      const texts = options.map(optionText);
      const answerIndex = Number.isInteger(answer) ? answer
        : typeof answer === 'string' ? options.findIndex(option => option?.id === answer) : -1;
      if (options.length < 2 || !texts.every(text => words(text).length > 0)
          || answerIndex < 0 || answerIndex >= options.length) invalid.push(coordinate);
      else items.push({coordinate, texts, answer: answerIndex});
      return;
    }

    for (const [key, child] of Object.entries(value)) {
      if (child && typeof child === 'object') visit(child, coordinate ? coordinate + '/' + key : key);
    }
  }
  visit(root, '');
  return {items, invalid};
}

const letter = index => String.fromCharCode(65 + index);
const round = value => Math.round(value * 100) / 100;
const share = (count, total) => total ? round(100 * count / total) : null;

function sequences(items) {
  let adjacent = 0;
  let expectedAdjacent = 0;
  let longest = 0;
  let longestA = 0;
  let run = 0;
  const cycles = new Map();
  for (const [i, item] of items.entries()) {
    const previous = items[i - 1];
    run = previous?.answer === item.answer ? run + 1 : 1;
    longest = Math.max(longest, run);
    if (item.answer === 0) longestA = Math.max(longestA, run);
    if (previous) {
      if (previous.answer === item.answer) adjacent++;
      expectedAdjacent += 1 / Math.max(previous.texts.length, item.texts.length);
    }
  }

  // Contiguous repeat of a pattern with 2–5 positions, at least three cycles
  // and at least two distinct letters. Adjacent repetitions are counted above.
  for (let size = 2; size <= 5; size++) {
    let maximum = 0;
    for (let start = 0; start + size * 3 <= items.length; start++) {
      const pattern = items.slice(start, start + size).map(item => item.answer);
      if (new Set(pattern).size < 2) continue;
      const repeatsShorterPattern = [2, 3].some(shorter => shorter < size && size % shorter === 0
        && pattern.every((value, index) => value === pattern[index % shorter]));
      if (repeatsShorterPattern) continue;
      let next = start + size;
      while (items[next]?.answer === pattern[(next - start) % size]) next++;
      maximum = Math.max(maximum, Math.floor((next - start) / size));
    }
    if (maximum >= 3) cycles.set(size, maximum);
  }
  return {longest, longestA, adjacent, expectedAdjacent: round(expectedAdjacent),
    repeatedBlocks: Object.fromEntries(cycles)};
}

function describe(group, sampleLimit) {
  const {items, invalid} = collect(group.data);
  if (!items.length && !invalid.length && !group.optional) {
    throw new Error(`Nenhuma questão reconhecida em ${group.file} (${group.set}).`);
  }

  const positions = {};
  const expectedPositions = {};
  const numberOfOptions = {};
  const acrossItems = new Map();
  const ratios = [];
  const samples = [];
  let uniqueLongestOptions = 0;
  let uniqueLongestCorrect = 0;
  let expectedLongestCorrect = 0;
  let stronglyLonger = 0;
  let duplicateOptions = 0;
  let repeatsCorrect = 0;
  let absolutesOnlyInDistractors = 0;
  for (const {coordinate, texts, answer} of items) {
    numberOfOptions[texts.length] = (numberOfOptions[texts.length] || 0) + 1;
    positions[letter(answer)] = (positions[letter(answer)] || 0) + 1;
    texts.forEach((_, index) => {
      const position = letter(index);
      expectedPositions[position] = (expectedPositions[position] || 0) + 1 / texts.length;
    });

    const counts = texts.map(text => words(text).length);
    const distractors = counts.filter((_, index) => index !== answer);
    const largest = Math.max(...distractors);
    const ratio = counts[answer] / largest;
    ratios.push(ratio);
    const max = Math.max(...counts);
    if (counts.filter(count => count === max).length === 1) {
      uniqueLongestOptions++;
      expectedLongestCorrect += 1 / texts.length;
      if (counts[answer] === max) uniqueLongestCorrect++;
    }
    const standout = ratio >= STRONG_RATIO && counts[answer] - largest >= STRONG_GAP;
    if (standout) stronglyLonger++;

    const keys = texts.map(optionKey);
    const repeated = new Set(keys).size < keys.length;
    const repeatsAnswer = keys.some((key, index) => index !== answer && key === keys[answer]);
    if (repeated) duplicateOptions++;
    if (repeatsAnswer) repeatsCorrect++;
    const wrongKeys = new Set(keys.filter((_, index) => index !== answer));
    for (const key of wrongKeys) {
      if (key) acrossItems.set(key, (acrossItems.get(key) || 0) + 1);
    }
    const extremes = texts.map(text => CUES.test(visibleText(text)));
    const onlyWrong = extremes.some(Boolean) && !extremes[answer];
    if (onlyWrong) absolutesOnlyInDistractors++;
    if (standout || repeated || onlyWrong) {
      samples.push({
        item: coordinate,
        signals: [
          repeatsAnswer ? 'repetição inclui a correta' : repeated ? 'alternativas repetidas' : null,
          standout ? 'correta destacada pela extensão' : null,
          onlyWrong ? 'absolutismo restrito a distratores' : null,
        ].filter(Boolean),
        ratio: round(ratio),
        priority: Number(repeatsAnswer) * 100 + Number(repeated) * 20 + Number(standout) * 5 + Number(onlyWrong),
      });
    }
  }

  ratios.sort((a, b) => a - b);
  samples.sort((a, b) => b.priority - a.priority || b.ratio - a.ratio || a.item.localeCompare(b.item));
  const count = items.length;
  const middle = Math.floor(count / 2);
  const median = count % 2 ? ratios[middle] : (ratios[middle - 1] + ratios[middle]) / 2;
  return {
    conjunto: group.set, fonte: group.file, status: group.status || 'corrente',
    ordem: group.order || 'auditoria da fonte', itens: count,
    registrosNaoReconhecidos: invalid.length,
    numerosDeAlternativas: numberOfOptions,
    posicoes: Object.fromEntries(Object.keys(expectedPositions).map(key => [key, {
      observado: positions[key] || 0, esperadoUniforme: round(expectedPositions[key]),
    }])),
    maiorUnica: {correta: uniqueLongestCorrect, total: uniqueLongestOptions,
      esperadasEntreUnicas: round(expectedLongestCorrect), pctDosItens: share(uniqueLongestCorrect, count)},
    corretaDestacada: {total: stronglyLonger, pctDosItens: share(stronglyLonger, count)},
    razaoCorretaDistratorMaior: {
      mediana: count ? round(median) : null,
      percentil90: count ? round(ratios[Math.ceil(count * 0.9) - 1]) : null,
    },
    alternativasRepetidas: {itens: duplicateOptions, incluemCorreta: repeatsCorrect,
      distratoresReutilizadosEmTresOuMaisItens: Array.from(acrossItems.values()).filter(n => n >= REUSED_DISTRACTOR).length},
    absolutismoSomenteNosDistratores: absolutesOnlyInDistractors,
    sequencias: sequences(items),
    ...(sampleLimit ? {
      amostras: samples.slice(0, sampleLimit).map(({priority, ...sample}) => sample),
      amostrasNaoReconhecidas: invalid.slice(0, sampleLimit),
    } : {}),
  };
}

const limitations = [
  'Posições e sequências refletem a fonte. Embaralhamento na interface pode modificar ambas.',
  'Razão de extensão usa palavras visíveis da correta sobre o maior distrator. Pista forte: razão ≥ 1,25 e diferença ≥ 3 palavras.',
  'Maior única exige uma só opção com a maior contagem. O esperado usa chance uniforme por item e exclui empates.',
  'Termos absolutos, repetições e amostras são sinais para inspeção, não vereditos clínicos ou editoriais.',
  'A capitalização permanece na comparação de alternativas, pois pode mudar o significado em notações clínicas.',
  'As coordenadas das amostras apontam para a fonte. Os índices de posições em listas começam em zero.',
  'Itens públicos espelhados no treino por tema, revisões antigas e acervos fora das rotas ativas ficam separados do total corrente.',
  'Sem banco remoto, provas/fontes privadas, ajustes individuais ou auditoria de UX. Respostas discursivas, imagens e flashcards ficam fora.',
];

function main(args) {
  if (args.includes('--help')) {
    console.log('Uso: node scripts/auditar-pistas-alternativas.cjs [--json] [--amostras=8]');
    return;
  }
  const argument = args.find(value => value.startsWith('--amostras='));
  const samples = argument ? Number(argument.slice('--amostras='.length)) : 0;
  if (args.some(value => value !== '--json' && value !== argument) || !Number.isInteger(samples) || samples < 0 || samples > 25) {
    throw new Error('Argumentos inválidos. Consulte --help.');
  }
  const {groups, exclusions} = extractBanks();
  const report = groups.map(group => describe(group, samples));
  const current = report.filter(group => group.status === 'corrente');
  const sum = (groups, value) => groups.reduce((total, group) => total + value(group), 0);
  const counts = {
    conjuntos: report.filter(group => group.itens > 0).length,
    conjuntosCorrentes: current.filter(group => group.itens > 0).length,
    itensCorrentes: sum(current, group => group.itens),
    itensHistoricos: sum(report.filter(group => group.status === ARCHIVE), group => group.itens),
    itensEspelhados: sum(report.filter(group => group.status === MIRROR), group => group.itens),
    naoReconhecidos: sum(report, group => group.registrosNaoReconhecidos),
    correnteMaiorUnica: sum(current, group => group.maiorUnica.correta),
    correnteCorretaDestacada: sum(current, group => group.corretaDestacada.total),
    correnteOpcoesRepetidas: sum(current, group => group.alternativasRepetidas.itens),
    correnteAbsolutismoSoDistratores: sum(current, group => group.absolutismoSomenteNosDistratores),
  };
  if (args.includes('--json')) {
    console.log(JSON.stringify({totais: counts, exclusoes: exclusions, limites: limitations, conjuntos: report}, null, 2));
  } else {
    console.table(report.map(row => ({
      conjunto: row.conjunto, itens: row.itens, posições: Object.values(row.posicoes).map(value => value.observado).join('/'),
      maiorÚnica: row.maiorUnica.correta, extensa: row.corretaDestacada.total,
      duplicadas: row.alternativasRepetidas.itens, absolutos: row.absolutismoSomenteNosDistratores,
      sequência: row.sequencias.longest,
    })));
    console.log(counts, exclusions);
    console.log(limitations.join('\n'));
    if (samples) {
      for (const row of report.filter(group => group.amostras.length)) {
        console.log(row.conjunto);
        for (const item of row.amostras) console.log(`  ${item.item}: ${item.signals.join(', ')} (razão ${item.ratio})`);
      }
      for (const row of report.filter(group => group.amostrasNaoReconhecidas.length)) {
        console.log(`${row.conjunto} · registros não reconhecidos: ${row.amostrasNaoReconhecidas.join(', ')}`);
      }
    }
  }
  if (counts.naoReconhecidos) process.exitCode = 1;
}

try {
  main(process.argv.slice(2));
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
