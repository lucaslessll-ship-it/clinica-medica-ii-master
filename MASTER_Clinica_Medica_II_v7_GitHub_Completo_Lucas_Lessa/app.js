/* MASTER P2 2.00 — website de estudos interativo criado para Lucas Lessa.
   Preserva progresso no navegador e sincroniza com a conta autenticada.
   Questões autorais. Não afirma haver provas P2 verificadas quando não há. */
'use strict';
const DATA=window.MASTER_DATA;
const TOPICS=DATA.topics;
const DEEP=window.MASTER_DEEP;
const PRIORITY_RANK=DEEP.ranking;
const RANK_BY_ID=Object.fromEntries(PRIORITY_RANK.map(x=>[x.id,x]));
const QUESTION_BANK=window.MASTER_QUESTIONS;
const ARCHIVED_P2_QUESTION_IDS=new Set();
// O índice legado é persistido em rascunhos, sessões e revisões. As novas
// versões são anexadas só depois de todos os acervos históricos carregarem.
for(const [index,revision] of Object.entries(window.MASTER_P2_QUESTION_REVISIONS||{})){
 const id=Number(index),previous=QUESTION_BANK[id];
 if(!previous)continue;
 ARCHIVED_P2_QUESTION_IDS.add(id);
 QUESTION_BANK.push({...previous,...revision,version:2});
}
const bancaStart=QUESTION_BANK.indexOf(window.MASTER_BANK_QUESTIONS?.[0]);
if(bancaStart>=0)for(const [index,revision] of Object.entries(window.MASTER_BANK_QUESTION_REVISIONS||{})){
 const id=bancaStart+Number(index),previous=QUESTION_BANK[id];
 if(previous!==window.MASTER_BANK_QUESTIONS[index])continue;
 ARCHIVED_P2_QUESTION_IDS.add(id);
 QUESTION_BANK.push({...previous,...revision,version:2});
}
const ACTIVE_P2_QUESTION_IDS=QUESTION_BANK.map((_,id)=>id).filter(id=>!ARCHIVED_P2_QUESTION_IDS.has(id));
const CASE_BANK=window.MASTER_CASES;
const DISC_BANK=window.MASTER_DISCURSIVES;
const STORAGE='master_p2_lucas_v1'; // mantém compatibilidade com o progresso da versão anterior
const ROUTES=[
 ...Object.entries(MasterQuestionBank.routes).map(([route,label])=>[route,'◈',label]),
 ['emergency','✚','Urgência e Emergência'],['emergency-p1','✚','Urgência e Emergência · P1'],['emergency-p2','✚','Urgência e Emergência · P2'],['emergency-arritmias','✚','Arritmias cardíacas'],['emergency-lesson','✚','Caderno Mastery'],['emergency-legacy','✚','Aula e fixação original'],['emergency-questions','✚','Exercícios de Urgência'],['emergency-simulado','✚','Simulados de Urgência'],['emergency-flashcards','✚','Flashcards de Urgência'],
 ['labarea-fundamentos','◎','Fundamentos'],['labarea-hematologia','◎','Hemograma e hematologia'],['labarea-renal','◎','Rim e urina'],['labarea-equilibrio','◎','Eletrólitos e gasometria'],['labarea-metabolismo','◎','Metabolismo e hormônios'],['labarea-digestivo','◎','Fígado, digestão e proteínas'],['labarea-infeccao','◎','Infecção e imunologia'],['labarea-cardio','◎','Coração e músculo'],['labarea-liquidos','◎','Líquidos biológicos'],['labmicrocitose','◎','Laboratório visual de microcitose'],
 ['decisionlab','◎','Microdecisões'],['prescriptions','✚','Manual de prescrição'],['pocus','◎','Curso de POCCUS'],['rad','◎','Curso de Radiologia'],['ecg','◎','Curso de ECG'],['hemo','◎','Curso de Hemograma'],['labferro','◎','Laboratório · Anemia microcítica'],['labmaster','◎','Laboratório Master'],['labrenal','◎','Laboratório · Exames'], ['atb','◎','Curso de Antimicrobianos'],['micro','◎','Laboratório · Urocultura e antibiograma'],['dashboard','▦','Visão geral'],['planner','▦','Master Planner'],['banca','◈','Radar da Banca'],['today','◎','Meu plano de hoje'],['topics','▤','Temas da P2'],['reverse','⌕','Engenharia reversa'],
 ['practice','◈','Treino anterior · P2'],['revisao','↻','Revisão das erradas'],['exam','◷','Simulado anterior · P2'],
 ['cases','♧','Casos clínicos'],['discursive','✎','Discursivas'],['oral','♩','Prova oral'],['osce','◎','OSCE Clínica Médica'],['superfoco','✦','Super Foco · Aprendizagem ativa'],
 ['flashcards','▧','Flashcards'],['notes','✎','Meu caderno'],['sources','◇','Fontes e provas'],['p1','▣','Biblioteca P1 · secundária'],['cir','✂','Cirurgia · aulas'],['cirp1','✂','Cirurgia · Matérias P1'],['cirp2','✂','Cirurgia · Matérias P2'],['cirpractice','◈','Cirurgia · questões'],['cirexam','◷','Cirurgia · simulado']
];
const ui={route:'dashboard',topic:'neuro1',chapter:0,practice:null,exam:null,caseIndex:0,caseStage:0,caseReveal:false,caseAnswers:{},discIndex:0,discReveal:false,discText:'',oralIndex:0,oralStage:0,oralReveal:false,flashFilter:'due',flashDeck:[],flashIndex:0,flashFlip:false};
function stateLoad(){try{let d=JSON.parse(localStorage.getItem(STORAGE));if(d&&typeof d==='object')return Object.assign({results:{},review:{},completed:{},caseDone:{},discursive:{},examHistory:[],questionSessions:[]},d)}catch(e){}return {results:{},review:{},completed:{},caseDone:{},discursive:{},examHistory:[]}}
let store=stateLoad();
function stateSave(){try{localStorage.setItem(STORAGE,JSON.stringify(store))}catch(e){toast('Seu navegador não permitiu salvar dados.');}}
function escapeHtml(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));}
function nice(s){return escapeHtml(s).replace(/\n/g,'<br/>');}
function getTopic(id){return TOPICS.find(t=>t.id===id)||TOPICS[0]}
function getMain(){return document.getElementById('main-content')}
function pct(value){return Math.round(Math.max(0,Math.min(100,value)))}
function resultForTopic(id){const indexes=ACTIVE_P2_QUESTION_IDS.filter(i=>QUESTION_BANK[i].t===id);let done=indexes.filter(i=>store.results[i]);let right=done.filter(i=>store.results[i].correct);return {total:indexes.length,done:done.length,right:right.length,value:pct(right.length/(indexes.length||1)*100),coverage:pct(done.length/(indexes.length||1)*100)}}
function globalProgress(){const done=ACTIVE_P2_QUESTION_IDS.filter(i=>store.results[i]),right=done.filter(i=>store.results[i].correct).length,total=ACTIVE_P2_QUESTION_IDS.length;return {unique:done.length,correct:right,total,value:pct(right/(total||1)*100),accuracy:done.length?pct(right/done.length*100):0,chapters:Object.keys(store.completed).filter(k=>store.completed[k]).length,cases:Object.keys(store.caseDone).filter(k=>store.caseDone[k]).length};}
function progressBar(n){return `<div class="progress-track"><div class="progress-fill" style="width:${pct(n)}%"></div></div>`;}
function section(title,content,extra=''){return `<section class="section-spaced"><div class="section-header"><h2 class="section-title">${title}</h2>${extra}</div>${content}</section>`}
function badge(label,variant=''){return `<span class="badge ${variant}">${escapeHtml(label)}</span>`}
function toast(msg){const e=document.getElementById('toast');e.textContent=msg;e.classList.add('show');clearTimeout(toast._timer);toast._timer=setTimeout(()=>e.classList.remove('show'),2600)}
const lessonRoutes=new Set(['topic','p1topic','cirtopic']);
let renderedHash='',pendingHeadingHash=null;
function chapterIndex(value,topic){
 const index=Number(value);
 return Number.isInteger(index)&&index>=0&&index<topic.chapters.length?index:0;
}
function selectLessonRoute(route,id,chapter){
 if(route==='p1topic'){window.P1?.routeLesson(id,chapter);return;}
 if(route==='cirtopic'){window.CIR?.routeLesson(id,chapter);return;}
 if(route==='topic'){
  const topic=TOPICS.find(item=>item.id===id);
  if(topic){ui.topic=topic.id;ui.chapter=chapterIndex(chapter,topic);}
 }
}
function readRoute(route,id,chapter){
 ui.route=route;
 ui.ueTopic=window.Emergency?.routeTopic(route,id);
 ui.qbTopic=MasterQuestionBank.topicForRoute(route,id);
 if(route==='osce')ui.osceStation=window.OSCEPilot?.routeStation?.(id);
 selectLessonRoute(route,id,chapter);
}
function trackRouteHash(hash){renderedHash=hash;if(location.hash!==hash)location.hash=hash;}
function studyChapter(route,id,chapter,offset){
 const chapterControl=document.activeElement?.classList.contains('chapter-pill');
 selectLessonRoute(route,id,chapter);
 trackRouteHash(`#${route}/${id}/${chapter}`);
 render();
 if(chapterControl)getMain().querySelector('.chapter-pill.current')?.focus({preventScroll:true});
 window.scrollTo({top:offset,behavior:document.body.classList.contains('reduce-motion')||mobileNavReducedMotion()?'auto':'smooth'});
}
function mobileNavReducedMotion(){return window.matchMedia('(prefers-reduced-motion: reduce)').matches;}
function navigate(route,id,chapter){
 closeMobileNav(false);
 readRoute(route,id,chapter);
 const selection=lessonRoutes.has(route)&&id?`/${id}/${chapter??0}`:
  ui.ueTopic?`/${ui.ueTopic}`:ui.qbTopic?`/${ui.qbTopic}`:route==='osce'&&ui.osceStation?`/${ui.osceStation}`:'';
 const query=window.UEQuestions?.routeQuery?.(route,id)||'';
 const hash='#'+route+selection+query;
 pendingHeadingHash=hash;
 trackRouteHash(hash);
 render();
 window.scrollTo({top:0,behavior:document.body.classList.contains('reduce-motion')||mobileNavReducedMotion()?'instant':'smooth'});
}
function focusRouteHeading(){
 const hash=pendingHeadingHash;
 if(hash===null||hash!==location.hash)return;
 pendingHeadingHash=null;
 const previousFocus=document.activeElement;
 requestAnimationFrame(()=>{
  const main=getMain(),heading=main.querySelector('h1');
  if(location.hash!==hash||document.activeElement!==previousFocus||!heading||main.closest('[inert]'))return;
  heading.tabIndex=-1;
  heading.focus({preventScroll:true});
 });
}
let mobileNavFocus=null,mobileNavBackground=null;
const mobileNavMedia=window.matchMedia('(max-width: 800px)');
function syncMobileNav(){
 const sidebar=document.getElementById('sidebar'),open=mobileNavMedia.matches&&sidebar.classList.contains('open');
 sidebar.inert=mobileNavMedia.matches&&!open;
 if(mobileNavMedia.matches&&!open)sidebar.setAttribute('aria-hidden','true');else sidebar.removeAttribute('aria-hidden');
 document.querySelector('.menu-button')?.setAttribute('aria-expanded',String(open));
 document.body.classList.toggle('nav-open',open);
}
function closeMobileNav(restoreFocus=true){
 const sidebar=document.getElementById('sidebar'),wasOpen=sidebar.classList.contains('open');
 sidebar.classList.remove('open');document.getElementById('scrim').classList.remove('open');
 if(mobileNavBackground){const locked=document.documentElement.classList.contains('master-auth-locked');for(const [el,inert]of mobileNavBackground)el.inert=locked||inert;mobileNavBackground=null;}
 syncMobileNav();
 if(wasOpen&&restoreFocus&&!document.documentElement.classList.contains('master-auth-locked'))(mobileNavFocus?.isConnected?mobileNavFocus:document.querySelector('.menu-button'))?.focus({preventScroll:true});
 mobileNavFocus=null;
}
function toggleMobileNav(){
 const sidebar=document.getElementById('sidebar');
 if(sidebar.classList.contains('open')){closeMobileNav();return;}
 if(!mobileNavMedia.matches||document.documentElement.classList.contains('master-auth-locked')||!document.getElementById('hig-overlay').hidden)return;
 mobileNavFocus=document.activeElement;
 mobileNavBackground=[...document.querySelectorAll('.app-body,#mobile-tabbar,#focus-float,#focus-exit')].map(el=>[el,el.inert]);
 mobileNavBackground.forEach(([el])=>el.inert=true);
 sidebar.classList.add('open');document.getElementById('scrim').classList.add('open');syncMobileNav();
 (sidebar.querySelector('[aria-label="Fechar menu de navegação"]')||sidebar.querySelector('a,button'))?.focus({preventScroll:true});
}
function mobileNavKeys(e){
 const sidebar=document.getElementById('sidebar');
 if(!mobileNavMedia.matches||!sidebar.classList.contains('open')||document.documentElement.classList.contains('master-auth-locked')||!document.getElementById('hig-overlay').hidden)return;
 if(e.key==='Escape'){e.preventDefault();closeMobileNav();return;}
 if(e.key!=='Tab')return;
 const controls=[...sidebar.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),summary,[tabindex]:not([tabindex="-1"])')].filter(el=>el.getClientRects().length&&!el.closest('[inert]')&&getComputedStyle(el).visibility!=='hidden');
 const first=controls[0],last=controls.at(-1);
 if(!controls.length){e.preventDefault();return;}
 if(e.shiftKey&&(document.activeElement===first||!controls.includes(document.activeElement))){e.preventDefault();last.focus();}
 else if(!e.shiftKey&&(document.activeElement===last||!controls.includes(document.activeElement))){e.preventDefault();first.focus();}
}
const navOpenGroups=new Set();let navLastRoute='',lastNavMarkup='';
function navIcon(name){const paths={home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',book:'M5 3v6a5 5 0 0 0 10 0V3M3 3h4m6 0h4M10 14v2a5 5 0 0 0 10 0v-3m0-5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5',practice:'M9 3h6v5h5v6h-5v7H9v-7H4V8h5Z',osce:'M9 3h6m-8 4H5v14h14V7h-4M9 3v4h6V3M9 13l2 2 4-4M9 18h6',train:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0M12 12h.01',archive:'M3 5h18v5H3Zm2 5v11h14V10m-10 5h6',lab:'M9 3h6m-5 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M7 15h10',library:'M4 3h5v18H4Zm9 0 5-1 4 18-5 1Z',scalpel:'M5 19 19 5m-4 0 4 4M3 21l4-1-3-3Z',probe:'M9 3h6v6a3 3 0 0 1-6 0Zm3 9v3M5 21a7 7 0 0 1 14 0M8.5 21a3.5 3.5 0 0 1 7 0',image:'M3 3h18v18H3Zm2 14 4-5 3 3 3-6 4 8M8 7h.01',pulse:'M2 12h4l2.5-7 4 14 2.5-7h7',drop:'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11Z',pill:'M10.5 20.5a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7Zm-3.5-10.5 7 7'};return window.StudyIcons?StudyIcons.icon(name==='scalpel'?'cirurgia':name==='emergency'?'emergency':name==='pulse'?'cardio':name==='lab'?'tele':'geral',paths[name]||StudyIcons.emergencyPath,30):`<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name]}"/></svg>`}
function toggleNavGroup(index){if(navOpenGroups.has(index))navOpenGroups.delete(index);else{navOpenGroups.clear();navOpenGroups.add(index);}navMarkup();document.querySelector(`[data-nav-toggle="${index}"]`)?.focus()}
const emergencyNavigation={
 'emergency-p1':"Emergency.openCourse('P1')",'emergency-p2':"Emergency.openCourse('P2')",
 'emergency-questions':'UEQuestions.openQuestions()','emergency-simulado':'UEQuestions.openExam()'
};
function navMarkup(){
 const groups=[
  ['Início','home',['dashboard','planner','today'],'dashboard','COMEÇAR'],
  ['OSCE · Clínica Médica','osce',['osce'],'osce','TREINO EM DESTAQUE'],
  ['Clínica Médica','book',['topics','p1','qb-p2','qb-p2-exam','qb-p1','qb-p1-exam','qb-bank','qb-exam','qb-errors','qb-favorites','qb-stats','revisao'],'topics','DISCIPLINAS'],
  ['Urgência e Emergência','emergency',['emergency-p2','emergency-p1','emergency-questions','emergency-simulado','emergency-flashcards'],'emergency'],
  ['Cirurgia','scalpel',['cirp2','cirp1','cirpractice','cirexam'],'cir'],
  ['Super Foco','train',['superfoco'],'superfoco','PRATICAR E REVISAR'],
  ['Casos clínicos','practice',['cases','oral'],'cases'],
  ['Flashcards e discursivas','train',['flashcards','discursive'],'flashcards'],
  ['Raciocínio clínico','lab',['decisionlab','banca','reverse'],'decisionlab'],
  ['ECG','pulse',['ecg'],'ecg','INTERPRETAR EXAMES'],
  ['POCCUS','probe',['pocus'],'pocus'],
  ['Radiologia','image',['rad'],'rad'],
  ['Laboratório Master','lab',['labmaster','labarea-fundamentos','labarea-hematologia','labarea-renal','labarea-equilibrio','labarea-metabolismo','labarea-digestivo','labarea-infeccao','labarea-cardio','labarea-liquidos'],'labmaster'],
  ['Farmacologia','pill',['prescriptions'],'prescriptions','CONDUTAS E TERAPÊUTICA'],
  ['Antimicrobianos','pill',['atb'],'atb'],
  ['Biblioteca','library',['notes','sources'],'notes','CONSULTAR']
 ];
 const belongs=ids=>ids[0]==='emergency-p2'&&['emergency','emergency-arritmias','emergency-lesson','emergency-legacy'].includes(ui.route)||ids.includes(ui.route)||['micro','labferro','hemo','labrenal','labmicrocitose'].includes(ui.route)&&ids.includes('labmaster')||['topic','practice','exam'].includes(ui.route)&&ids.includes('topics')||ui.route.startsWith('p1')&&ids.includes('p1')||ui.route.startsWith('cir')&&ids.includes('cirp1');
 const navLabels={practice:'Questões · P2',exam:'Simulado · P2',p1practice:'Questões · P1',p1exam:'Simulado · P1',topics:'Clínica Médica II · P2',p1:'Clínica Médica I · P1',today:'Plano de hoje',cirp2:'Cirurgia · P2',cirp1:'Cirurgia · P1','emergency-p1':'P1 · Revisão complementar','emergency-p2':'P2 · Aulas por prioridade','emergency-questions':'Exercícios','emergency-flashcards':'Flashcards','emergency-simulado':'Simulados',labmaster:'Percurso completo · 20 trilhas',p1:'Matérias P1',topics:'Matérias P2',cirp1:'Matérias P1',cirp2:'Matérias P2',cirpractice:'Questões',cirexam:'Simulado',revisao:'Revisão das erradas'};
 if(navLastRoute!==ui.route){navOpenGroups.clear();groups.forEach((g,i)=>{if(belongs(g[2]))navOpenGroups.add(i)});navLastRoute=ui.route;}
 const markup=groups.map(([label,icon,ids,home,sectionLabel],i)=>{home=home||ids[0];
 const active=belongs(ids),open=navOpenGroups.has(i),children=ids.length>1;
 return `${sectionLabel?`<h2 class="nav-section-label">${sectionLabel}</h2>`:''}<div class="nav-group ${active?'is-active':''}${['osce','pocus','ecg','atb'].includes(ids[0])?' nav-featured':''}" data-nav-key="${ids[0]}"><div class="nav-group-row"><button type="button" class="nav-destination${ids[0]==='emergency-p2'?' nav-subject-emergency':''}" title="${label}" aria-label="${label}" ${ui.route===home?'aria-current="page"':''} onclick="navigate('${home}')">${navIcon(icon)}${ids[0]==='emergency-p2'?'<span class="nav-emergency-label">Urgência<span class="nav-emergency-line">e Emergência</span></span>':`<span>${label}</span>`}${ids[0]==='pocus'||ids[0]==='ecg'?'<em class="nav-badge">Imagens</em>':''}</button>${children?`<button type="button" class="nav-expand" data-nav-toggle="${i}" aria-label="${open?'Recolher':'Expandir'} ${label}" aria-expanded="${open}" aria-controls="nav-children-${i}" onclick="toggleNavGroup(${i})"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg></button>`:''}</div>${children?`<div id="nav-children-${i}" class="nav-children" ${open?'':'hidden'}>${ids.map(id=>{const r=ROUTES.find(x=>x[0]===id);return `<button type="button" class="nav-child ${ui.route===id?'active':''}" ${ui.route===id?'aria-current="page"':''} onclick="${emergencyNavigation[id]||`navigate('${id}')`}">${escapeHtml(navLabels[id]||r?.[2]||id)}</button>`}).join('')}${home==='emergency'?Emergency.sidebar():''}</div>`:''}</div>`;
 }).join('');
 if(markup!==lastNavMarkup){document.getElementById('sidebar-nav').innerHTML=markup;lastNavMarkup=markup;}
}
function header(eyebrow,title,subtitle){return `<div class="hero"><div class="page-eyebrow">${escapeHtml(eyebrow)}</div><h1 class="page-title">${title}</h1><p>${subtitle}</p></div>`;}
function priorityPanel(compact=false){
 const entries=PRIORITY_RANK.map(r=>{const t=getTopic(r.id);const stars=n=>Array.from({length:5},(_,i)=>`<span class="${i<n?'filled':''}" aria-hidden="true"></span>`).join('');return `<button class="priority-item" onclick="openTopic('${r.id}')" aria-label="Abrir ${escapeHtml(t.title)}, prioridade ${r.priority} de 5, dificuldade ${r.difficulty} de 5"><span class="priority-rank">${String(r.order).padStart(2,'0')}</span><span class="priority-main"><b>${escapeHtml(t.title)}</b><small>${escapeHtml(r.reason)}</small><span class="priority-meta"><span>Prioridade <span class="rating-dots" aria-label="${r.priority} de 5">${stars(r.priority)}</span></span><span>Dificuldade <span class="rating-dots difficulty" aria-label="${r.difficulty} de 5">${stars(r.difficulty)}</span></span><span class="priority-cards">${r.cards} flashcards</span></span></span><span class="priority-open" aria-hidden="true">↗</span></button>`}).join('');
 return `<section class="priority-panel ${compact?'compact':''}" aria-labelledby="priority-title"><div class="priority-heading"><div><div class="page-eyebrow">ANTES DE INICIAR · ESTRATÉGIA P2</div><h2 id="priority-title">Mapa de prioridades e dificuldade</h2><p>Ordem sugerida para maximizar decisões clínicas, diferenciar diagnósticos e ganhar segurança nas discursivas.</p></div><div class="priority-summary"><b>252</b><small>flashcards por peso clínico</small></div></div><div class="priority-grid">${entries}</div><p class="priority-method"><b>Como classificamos:</b> risco de dano se houver erro, densidade conceitual, complexidade dos diferenciais, potencial de casos integrados e exigência de justificativa. <b>Não são probabilidades nem frequências reais de provas P2.</b> A dificuldade é uma estimativa pedagógica inicial (1–5); seus resultados personalizados aparecem nos gráficos de domínio.</p></section>`;
}
function deepLesson(t,idx){const d=DEEP.chapters[`${t.id}_${idx}`];if(!d)return '';const b=(label,detail,cl='')=>`<article class="deep-detail ${cl}"><h4>${label}</h4><p>${escapeHtml(detail).replace(/(?=\b[2-9]\) )/g,'<br/>')}</p></article>`;return `<div class="deep-dossier"><div class="deep-heading"><span class="kicker">APROFUNDAMENTO DE NÍVEL N3 · PROVA ESCRITA E ORAL</span><h3>Da fisiopatologia à decisão clínica</h3><p>Leia o encadeamento, recupere o raciocínio sem olhar e depois treine a resposta em voz alta.</p></div><div class="deep-details">${b('01 · Mecanismo e correlação anatômica',d.mechanism)}${b('02 · Algoritmo operacional de avaliação e conduta',d.algorithm,'deep-featured')}${b('03 · Critérios, limites e interpretação de achados',d.deep)}${b('04 · Erro de prova que precisa evitar',d.trap,'deep-warning')}${b('05 · Espelho de resposta discursiva completa',d.disc,'deep-featured')}</div></div>`}
function topicCards(items=PRIORITY_RANK.map(r=>getTopic(r.id))){return `<div class="topic-grid">${items.map(t=>{let v=resultForTopic(t.id);return `<button class="topic-card" onclick="openTopic('${t.id}')"><div class="topic-icon">${LearnUX.icon(t.id)}</div><strong>${escapeHtml(t.title)}</strong><small>${escapeHtml(t.area)} · ${v.done}/${v.total} questões</small><div class="mini-bar"><span style="width:${v.value}%"></span></div></button>`}).join('')}</div>`}
function topicProgressChart(){return `<div class="chart" aria-label="Gráfico do domínio validado por módulo">${TOPICS.map((t,i)=>{let v=resultForTopic(t.id).value;return `<div class="chart-col"><strong class="tiny" style="color:#31877c">${v}%</strong><div class="chart-bar" style="height:${Math.max(4,v)}%"></div><small>P2.${i+1}</small></div>`}).join('')}</div><div class="small subtle" style="margin-top:12px">Percentuais vêm exclusivamente das suas respostas, nunca de provas históricas.</div>`}
function dateCountdown(date){let n=Math.ceil((new Date(date+'T12:00:00')-new Date())/(864e5));return n>0?`${n} dias`:n===0?'Hoje':'Data já passou'}
const MASTER_GLOBAL_PRIORITY = [{"id":"neuro1","title":"Síncope e crise convulsiva","exam":"P2","order":1},{"id":"neuro2","title":"Guillain-Barré","exam":"P2","order":2},{"id":"neuro3","title":"Esclerose múltipla e miastenia","exam":"P2","order":3},{"id":"reuma2","title":"LES, SAAF e vasculites","exam":"P2","order":4},{"id":"onco","title":"Emergências onco-hematológicas","exam":"P2","order":5},{"id":"hema","title":"Neoplasias hematológicas","exam":"P2","order":6},{"id":"gastro","title":"DII, doença celíaca e neoplasia colorretal","exam":"P2","order":7},{"id":"reuma1","title":"Miopatias, esclerose sistêmica e Sjögren","exam":"P2","order":8},{"id":"p1arr","title":"Arritmias cardíacas","exam":"P1","order":9},{"id":"p1dm","title":"Diabetes em situações especiais","exam":"P1","order":10},{"id":"p1has","title":"Hipertensão em situações especiais","exam":"P1","order":11},{"id":"p1inf","title":"Infecções (respiratórias, GI, pele, urinárias e sepse)","exam":"P1","order":12},{"id":"p1neuro","title":"Doenças neuroendócrinas","exam":"P1","order":13},{"id":"p1tir2","title":"Doenças da tireoide II","exam":"P1","order":14},{"id":"p1tir1","title":"Doenças da tireoide I","exam":"P1","order":15},{"id":"p1tele","title":"Conceitos básicos de telemedicina","exam":"P1","order":16}];
function studyOrderPanel(){const renderRows=exam=>MASTER_GLOBAL_PRIORITY.filter(x=>x.exam===exam).map(x=>`<button type="button" class="study-order-row" onclick="${exam==='P2'?"openTopic('"+x.id+"')":"P1.openTopic('"+x.id+"')"}" aria-label="Abrir ${escapeHtml(x.title)}"><span class="study-order-number">${String(x.order).padStart(2,'0')}</span><span class="study-order-title">${escapeHtml(x.title)}</span><span class="study-order-arrow" aria-hidden="true">↗</span></button>`).join('');return `<section class="study-priority" id="ordem-geral" aria-labelledby="ordem-geral-title"><div class="study-priority-intro"><span class="kicker">PLANO DE ENSINO · 2026.1 + 2026.2</span><h2 id="ordem-geral-title">Sua ordem de estudo <em>de 1 a 16.</em></h2><p>A P2 vem primeiro por proximidade das avaliações; a P1 entra como reforço cumulativo. Ordem didática estimada pela complexidade e risco clínico — <strong>não</strong> é estatística de questões cobradas.</p></div><div class="study-order-columns"><div class="study-order-col"><div class="study-order-col-title"><span class="study-order-dot main"></span><div><strong>Prioridade principal • P2</strong><small>01–08 · conteúdo completo e treinamento MASTER</small></div></div>${renderRows('P2')}</div><div class="study-order-col"><div class="study-order-col-title"><span class="study-order-dot support"></span><div><strong>Revisão complementar • P1</strong><small>09–16 · conteúdo completo, progresso independente</small></div></div>${renderRows('P1')}</div></div><footer class="study-order-foot"><span>✓ Inclui infecções gastrointestinais e cutâneas conforme ementa 2026.1.</span><span>✓ Todas as matérias do cronograma 2026.2 estão representadas.</span></footer></section>`;}
function studyGreeting(hour=new Date().getHours()){
 if(hour<5)return {title:'Boa madrugada!',message:'Se for estudar agora, escolha uma revisão breve e reserve tempo para descansar.'};
 if(hour<12)return {title:'Bom dia!',message:'Comece com um objetivo claro: uma aula, algumas questões e um passo a mais no seu aprendizado.'};
 if(hour<18)return {title:'Boa tarde!',message:'Vamos avançar no seu ritmo? Retome de onde parou e transforme suas dúvidas em aprendizado.'};
 return {title:'Boa noite!',message:'Hora de consolidar o que aprendeu. Revise os pontos importantes e respeite seu tempo de descanso.'};
}
function dashboardSubjects(){
 const groups=[['P2',Study.curriculum()],['P1',P1.topics]];
 if(window.CIR)groups.push(['CIR',CIR.topics]);
 if(window.Emergency){const ordered=Emergency.ordered(Emergency.all);groups.push(['UE',[...ordered.filter(t=>t.stage==='P2'),...ordered.filter(t=>t.stage==='P1')]]);}
 const nAll=groups.reduce((sum,[,topics])=>sum+topics.length,0);
 const doneMap={P2:store.completed,P1:P1.getBackup().completed||{},CIR:window.CIR?.completed()||{}};
 const openFn={P2:'openTopic',P1:'P1.openTopic',CIR:'CIR.openTopic',UE:'Emergency.openLesson'};
 const groupTitle={P2:'Clínica Médica · P2',P1:'Clínica Médica · P1',CIR:'Cirurgia',UE:'Urgência e Emergência'};
 const filterTitle={P2:'P2',P1:'P1',CIR:'Cirurgia',UE:'Urgência'};
 return `<section class="dashboard-subjects section-spaced" aria-labelledby="all-subjects-title"><div class="subjects-heading"><div><span class="kicker">SUA BIBLIOTECA</span><h2 id="all-subjects-title">Todas as matérias</h2><p class="subtle">Escolha por onde continuar. Suas aulas e revisões estão aqui.</p></div><span id="subject-results" class="subject-results" role="status" aria-live="polite">${nAll} matérias disponíveis</span></div><div class="subject-controls"><div class="subject-filters" role="group" aria-label="Filtrar matérias por avaliação"><button type="button" data-subject-filter="all" aria-pressed="true" onclick="DashboardUX.setPeriod('all')">Todas <span>${nAll}</span></button>${groups.map(([period,topics])=>`<button type="button" data-subject-filter="${period}" aria-pressed="false" onclick="DashboardUX.setPeriod('${period}')">${filterTitle[period]} <span>${topics.length}</span></button>`).join('')}</div><label class="subject-search" for="subjects-search"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/></svg><span class="visually-hidden">Buscar uma matéria</span><input type="search" id="subjects-search" placeholder="Buscar uma matéria…" autocomplete="off" oninput="DashboardUX.filter()"></label></div>${groups.map(([period,topics])=>`<section class="subject-group" aria-label="Matérias: ${groupTitle[period]}"><div class="subject-group-heading"><h3>${groupTitle[period]}</h3><span>${topics.length} matérias</span></div><div class="subject-grid">${topics.map(t=>{
   const urgent=period==='UE';
   const title=urgent?Emergency.titleFor(t.id):t.title;
   const completed=urgent?0:t.chapters.filter((_,i)=>doneMap[period][t.id+'_'+i]).length;
   const searchText=[groupTitle[period],title,...(urgent?[t.title]:t.chapters.map(c=>c.name))].join(' ');
   const mastery=urgent&&!!window.UE_MASTERY_CONTENT?.[t.id];
   const masteryProgress=mastery&&store.study?.ueMastery?.[t.id]?window.EmergencyMastery?.stats(t.id).percent||0:0;
   const progress=urgent?masteryProgress:Math.round(completed/t.chapters.length*100);
   const meta=urgent?(mastery?`Caderno Mastery · ${progress}% concluído`:'Aula e exercícios'):`${t.chapters.length} aulas · ${completed} ${completed===1?'revisada':'revisadas'}`;
   return `<button class="subject-card card" type="button" data-subject="${t.id}" data-area="${urgent?'emergency':LearnUX.area(t.id)}" data-period="${period}" data-subject-name="${escapeHtml(title)}" data-search-text="${escapeHtml(searchText)}" onclick="${openFn[period]}('${t.id}')"><span class="subject-card-top"><span class="subject-symbol" aria-hidden="true">${urgent?'✚':LearnUX.icon(t.id)}</span><span class="subject-period">${urgent?t.stage:period}</span></span><strong>${escapeHtml(title)}</strong><span class="subject-meta"><span>${meta}</span><span class="subject-arrow" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="m7 17 10-10M7 7h10v10"/></svg></span></span><span class="subject-progress" aria-hidden="true"><span style="width:${progress}%"></span></span></button>`;
  }).join('')}</div></section>`).join('')}<div class="subject-empty" id="subject-empty" hidden><h3>Nenhuma matéria encontrada</h3><p>Experimente outro termo ou volte à biblioteca completa.</p><button class="btn secondary" type="button" onclick="DashboardUX.clear()">Limpar filtros</button></div></section>`;
}
function renderDashboard(){
 const g=globalProgress(),resume=HIG.resumeInfo(),focus=HIG.focusTopic(),due=HIG.dueCards(),greeting=studyGreeting();
 return `${EditorialUI.intro({g,resume,focus,due,greeting})}
 ${window.QuestionReview?QuestionReview.suggestion():''}
 ${dashboardSubjects()}
 <section class="ed-activity section-spaced" aria-label="Revisões e sequência de estudo">${LearnUX.todayPanel()}</section>
 <div id="ed-full-progress"></div>
 ${section('Seu progresso · P2',`<div class="stat-grid"><div class="stat"><span>Domínio validado</span><b>${g.value}%</b><small>${g.correct}/${g.total} questões acertadas</small></div><div class="stat"><span>Cobertura do banco</span><b>${g.unique}/${g.total}</b><small>Questões diferentes respondidas</small></div><div class="stat"><span>Aulas revisadas</span><b>${g.chapters}/${TOPICS.reduce((n,t)=>n+t.chapters.length,0)}</b><small>Marcadas por você após a leitura</small></div><div class="stat"><span>Simulados realizados</span><b>${store.examHistory.length}</b><small>${store.examHistory.length?'Último: '+store.examHistory.at(-1).score+'/20':'20 questões por simulado'}</small></div></div>`)}
 ${Study.dashboard()}${window.FocusTimer?FocusTimer.historyMarkup():''}${section('Escolha como estudar',`<div class="dashboard-tools">${[['cir','✂','Cirurgia','Aulas e questões para a prova de cirurgia'],['topics','▤','Temas da P2','Aulas e aprofundamento clínico'],['qb-bank','◈','Treinar questões','Treino por matéria com o banco completo'],['banca','◎','Decision Lab','Casos e raciocínio integrado'],['notes','✎','Meu caderno','Anotações e aulas salvas']].map(([route,icon,title,desc])=>`<button class="card study-tool" type="button" onclick="navigate('${route}')"><span aria-hidden="true">${icon}</span><strong>${title}</strong><small>${desc}</small></button>`).join('')}</div>`)}
 <details class="dashboard-details card section-spaced"><summary>Explorar módulos e prioridades <span>P2 e revisão complementar da P1</span></summary><div class="dashboard-detail-content">${studyOrderPanel()}${priorityPanel(true)}</div></details>
 <details class="dashboard-details card section-spaced"><summary>Desempenho por módulo <span>Calculado a partir das suas respostas</span></summary><div class="dashboard-detail-content">${topicProgressChart()}<div class="progress-list">${TOPICS.map(t=>`<div><div class="progress-label"><span>${escapeHtml(t.short)}</span><b>${resultForTopic(t.id).value}%</b></div>${progressBar(resultForTopic(t.id).value)}</div>`).join('')}</div></div></details>
 <details class="dashboard-details card section-spaced"><summary>Recursos e fontes <span>Casos, simulados, discursivas e referências</span></summary><div class="dashboard-detail-content"><div class="btn-row">${[['qb-p2-exam','Simulado P2'],['cases','Casos clínicos'],['discursive','Discursivas'],['oral','Prova oral'],['p1','Biblioteca P1'],['reverse','Engenharia reversa'],['sources','Fontes e provas']].map(([route,label])=>`<button class="btn" type="button" onclick="navigate('${route}')">${label} →</button>`).join('')}</div>${window.BANCA?BANCA.dashboard():''}${window.EVIDENCE?EVIDENCE.dashboard():''}</div></details>`;
}
function openTopic(id,chapter=0){navigate('topic',id,chapter)}
function viewTopics(){return header('MAPA DA P2','Oito módulos. <em>Uma meta: domínio.</em>','Ordem P2 revisada conforme estratégia Mastery do Notion: risco, diagnóstico diferencial, gravidade e decisões que alteram a resposta.')+`<div class="btn-row section-spaced"><button class="btn primary" onclick="navigate('qb-p2')">Questões · P2</button><button class="btn" onclick="navigate('qb-p2-exam')">Simulado · P2</button></div>`+Study.curriculumControls()+section('Selecione sua estação',topicCards(Study.curriculum()))+Study.mastery()+`<div class="info-notice" style="margin-top:20px">Ordem sugerida: comece por Síncope/Crise convulsiva, avance para SGB, EM/MG e LES/SAAF/Vasculites antes dos demais blocos. Essa priorização é pedagógica, não uma frequência comprovada nas provas.</div>`;}
function lessonBlock(title,text,cls='',emoji=''){return `<div class="lesson-block ${cls}"><h3>${emoji} ${escapeHtml(title)}</h3><p>${nice(text)}</p></div>`}
const VISUAL_DIFF={
 reuma1:[['Dermatomiosite','Gottron + heliotropo + fraqueza proximal','Pesquisar ILD e risco de neoplasia'],['Esclerose sistêmica','Raynaud + esclerodactilia + vasculopatia','PA/creatinina, ILD e HAP'],['Sjögren','Olhos/boca secos + testes glandulares','Parotidomegalia persistente → investigar linfoma']],
 reuma2:[['LES ativo','Proteinúria/hematúria + C3/C4 baixos + anti-dsDNA','Investigar nefrite e órgão-alvo'],['SAAF trombótica','Trombose + anticorpos persistentes ≥12 semanas','Anticoagulação adequada ao risco'],['Vasculite ANCA','Rim + pulmão: hemoptise/hematúria','Ameaça de órgão exige avaliação urgente']],
 neuro1:[['Vasovagal','Gatilho + náusea/palidez + recuperação rápida','Anamnese, PA ortostática, ECG'],['Síncope cardíaca','Durante exercício, supina ou com palpitações','ECG, monitorização, investigar alto risco'],['Crise epiléptica','Mordedura lateral da língua + pós-ictal prolongado','Glicose, causas provocadas e EEG/RM dirigidos']],
 neuro2:[['SGB clássica','Fraqueza progressiva + hipo/arreflexia','Vigiar ventilação, deglutição, disautonomia'],['Miller Fisher','Oftalmoplegia + ataxia + arreflexia','Anti-GQ1b pode apoiar; vigiar evolução'],['Bickerstaff','Ataxia + oftalmoplegia + consciência alterada','Investigar tronco/SNC e diferenciais graves']],
 neuro3:[['Esclerose múltipla','Déficit focal SNC disseminado no tempo/espaço','RM e avaliação de atividade'],['Miastenia gravis','Fatigabilidade ocular/bulbar, reflexos preservados','Crise bulbar/respiratória é prioritária'],['Lambert-Eaton','Fraqueza proximal melhora após repetição; hipo-reflexia','Investigar neoplasia associada']],
 gastro:[['Crohn','Transmural; lesões salteadas; fístulas','Colonoscopia com biópsias e extensão'],['Retocolite','Inflamação mucosa contínua a partir do reto','Gravidade e megacólon tóxico'],['Celíaca','Má absorção + tTG-IgA e IgA total','Não retirar glúten antes da investigação'],['Câncer colorretal','Anemia ferropriva, mudança hábito intestinal','Colonoscopia + histologia e estadiamento']],
 hema:[['Leucemia aguda','Citopenias + blastos + possível sangramento','Esfregaço, medula, citometria; suporte'],['LPA / M3','Blastos promielocíticos + coagulopatia','ATRA imediato sob suspeita'],['Linfoma','Adenomegalia persistente, B-sintomas','Biópsia adequada e estadiamento'],['Mieloma','CRAB: hipercalcemia, rim, anemia, osso','Proteínas monoclonais, medula, imagem']],
 onco:[['Neutropenia febril','Febre + neutrófilos baixos pós-quimioterapia','Antibiótico antipseudomonas precoce'],['Lise tumoral','K/fósforo/ácido úrico elevados, cálcio reduzido','ECG, corrigir K e proteger rim'],['Compressão medular','Dor axial + novo déficit neurológico','Dexametasona, RM e equipe urgente'],['Hipercalcemia grave','Confusão, poliúria, desidratação, Ca alto','Hidratar e tratar hipercalcemia por gravidade']]
};
function differentialDiagram(id){const rows=VISUAL_DIFF[id]||[];return `<div class="lesson-block full"><h3>⌕ Quadro comparativo — diferencial e prioridade</h3><div style="overflow-x:auto"><table class="clinical-table"><thead><tr><th>Síndrome / condição</th><th>Pista que diferencia</th><th>O que não pode faltar na resposta</th></tr></thead><tbody>${rows.map(a=>`<tr><td><b>${escapeHtml(a[0])}</b></td><td>${escapeHtml(a[1])}</td><td>${escapeHtml(a[2])}</td></tr>`).join('')}</tbody></table></div></div>`;}
function memoryPalace(t){return `<div class="lesson-block full"><h3>✦ Palácio da memória — salas deste módulo</h3><p style="margin-bottom:12px">Percorra mentalmente cada sala e recupere a frase-chave sem olhar.</p><div class="memory-rooms">${t.chapters.map((c,i)=>`<div class="memory-room"><span>◉ SALA ${i+1}</span><b>${escapeHtml(c.name)}</b><p>${escapeHtml(c.memory)}</p></div>`).join('')}</div></div>`}
function viewTopic(){const t=getTopic(ui.topic),idx=Math.max(0,Math.min(ui.chapter,t.chapters.length-1));ui.chapter=idx;const c=t.chapters[idx],key=t.id+'_'+idx;let done=!!store.completed[key],v=resultForTopic(t.id);return LearnUX.topicHead({id:t.id,eyebrow:t.area+' · P2',title:t.title,subtitle:t.subtitle,stats:`${t.chapters.length} aulas · ${v.done}/${v.total} questões respondidas · ${v.value}% de domínio validado`,pct:Math.round(t.chapters.filter((_,i)=>store.completed[t.id+'_'+i]).length/t.chapters.length*100),badges:['Prioridade '+t.priority,'Dificuldade '+RANK_BY_ID[t.id].difficulty+'/5',RANK_BY_ID[t.id].cards+' flashcards'],actions:`<button class="btn primary" onclick="MasterQuestionBank.jumpToLesson()">Questões desta aula</button><button class="btn" onclick="navigate('qb-p2','${t.id}')">Treinar este tema</button><button class="btn" onclick="navigate('qb-p2-exam','${t.id}')">Simulado deste tema</button>`})+
section('O que a prova pode explorar',`<div class="grid-2">${t.blueprint.map((b,i)=>`<div class="insight compact-info"><div class="reverse-index">${i+1}</div><div style="font-size:12px;font-weight:700">${escapeHtml(b)}</div></div>`).join('')}</div>`)+
section('Aula completa',`<div class="chapter-nav">${t.chapters.map((x,i)=>`<button class="chapter-pill ${i===idx?'current':''}" onclick="switchChapter(${i})">${store.completed[t.id+'_'+i]?'✓ ':''}${i+1}. ${escapeHtml(x.name)}</button>`).join('')}</div><div class="card pad"><div class="lesson-head"><div><span class="kicker">AULA ${idx+1} DE ${t.chapters.length} · ${t.area}</span><h2>${escapeHtml(c.name)}</h2><p class="subtle">${escapeHtml(c.anchor)}</p></div>${done?`<span class="module-status">✓ Aula revisada</span>`:''}</div>
<div class="info-notice">${escapeHtml(c.why)}</div>
${window.HIG?HIG.lessonToolbar(t,idx,c):''}${Clinical.lesson('P2',t.id,idx)}
<div class="lesson-sections">
${lessonBlock('01 · Anatomia, fisiologia e fisiopatologia',c.patho,'full','◈')}
${lessonBlock('02 · Fenótipo e sinais clínicos',c.clinic,'','♧')}
${lessonBlock('03 · Diagnóstico e exames',c.tests,'','⌕')}
${lessonBlock('04 · Conduta e tratamento',c.strategy,'','✚')}
${lessonBlock('05 · Exceções que mudam a resposta',c.exception,'','⚑')}
${lessonBlock('Dica de fixação',c.memory,'emphasis','✦')}
${lessonBlock('Dica de prova · estilo Oswaldo',c.exam,'exam','◎')}
${lessonBlock('Aprofundamento para resposta discursiva',c.discursive,'full','✎')}
${deepLesson(t,idx)}
${window.LessonDeep?LessonDeep.render(t.id,idx):''}
${window.EVIDENCE?EVIDENCE.lesson('P2',t.id,idx):''}
<div class="lesson-block full"><h3>▦ Esquema de raciocínio — do dado clínico à conduta</h3><div class="flow-diagram"><div class="flow-node"><b>1 · RECONHECER</b>Fenótipo/síndrome<br/>e sinais de risco</div><div class="flow-node"><b>2 · LOCALIZAR</b>Fisiopatologia<br/>e órgão ameaçado</div><div class="flow-node"><b>3 · CONFIRMAR</b>Exame direcionado<br/>que muda manejo</div><div class="flow-node"><b>4 · AGIR</b>Conduta prioritária<br/>+ contraindicações</div></div></div>
${differentialDiagram(t.id)}
${memoryPalace(t)}
</div>${window.HIG?HIG.lessonNotes(t,idx):''}<div class="module-actions"><button class="btn ${done?'':'primary'}" onclick="toggleChapter('${key}')">${done?'↺ Desmarcar aula':'✓ Marcar como revisada'}</button><button class="btn" onclick="MasterQuestionBank.jumpToLesson()">Questões desta aula</button><button class="btn" onclick="openDiscursive('${t.id}')">✎ Discursiva</button><button class="btn secondary" onclick="navigate('banca')">◈ Casos Mutantes</button><button class="btn" onclick="switchChapter(${Math.min(idx+1,t.chapters.length-1)})">Próxima aula →</button></div></div>`);}
function switchChapter(i){studyChapter('topic',ui.topic,chapterIndex(i,getTopic(ui.topic)),190);}
function toggleChapter(key){store.completed[key]=!store.completed[key];if(store.completed[key])window.MasterActivity?.track('lesson_complete',key);stateSave();render();toast(store.completed[key]?'Aula marcada como revisada.':'Marcação de revisão desfeita.')}
function reversePage(){return header('ENGENHARIA REVERSA','Estude <em>o raciocínio por trás da questão.</em>','Padrões de raciocínio clínico observados em uma avaliação anterior e aplicados à preparação específica para a P2.')+
`<div class="info-notice warn"><strong>Transparência metodológica:</strong> foi analisado um documento anotado de avaliação da <strong>P1</strong> (8 páginas, com questões originais e modificadas). Ela é referência do <strong>nível e formato de raciocínio</strong>; não é amostra suficiente para afirmar quantos porcento de questões P2 recaem em cada assunto.</div>`+
(window.BANCA?BANCA.provenance():'')+section('5 padrões extraídos da prova revisada',DATA.reverse.map((r,i)=>`<div class="reverse-card"><div class="reverse-index">${i+1}</div><div><div class="status-row"><h3>${escapeHtml(r.title)}</h3>${badge(r.confidence,r.confidence.includes('P1')?'':'yellow')}</div><p>${escapeHtml(r.detail)}</p></div></div>`).join(''))+
section('Engenharia de uma boa resposta',`<div class="grid-3"><div class="insight"><h3>① Diagnostique</h3><p>Enuncie síndrome e topografia; identifique a hipótese e o diferencial mais perigoso.</p></div><div class="insight"><h3>② Discrimine</h3><p>Cite o dado que muda a hipótese, o exame de maior valor e a exceção que elimina distratores.</p></div><div class="insight"><h3>③ Justifique a decisão</h3><p>Informe conduta inicial, urgência, tratamento definitivo quando indicado e risco de atraso.</p></div></div>`)+
priorityPanel(true)+section('Painel de desempenho — seus dados, não dados inventados',`<div class="card pad"><h3 style="margin-top:0">Domínio validado nos oito módulos</h3>${topicProgressChart()}<div class="progress-list">${TOPICS.map(t=>`<div><div class="progress-label"><span>${escapeHtml(t.title)}</span><b>${resultForTopic(t.id).value}%</b></div>${progressBar(resultForTopic(t.id).value)}</div>`).join('')}</div></div>`)+
`<div class="btn-row section-spaced"><button class="btn primary" onclick="navigate('qb-p2-exam')">Gerar simulado P2</button><button class="btn" onclick="navigate('sources')">Consultar provas e materiais</button></div>`;}
function seedShuffle(list){let a=[...list];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
function shuffledOptions(q){return seedShuffle(q.o.map((txt,original)=>({txt,original})));}
function scoreAnswer(bankIdx,chosenOriginal){let correct=QUESTION_BANK[bankIdx].a===chosenOriginal;const prev=store.results[bankIdx];store.results[bankIdx]={correct,answer:chosenOriginal,at:new Date().toISOString(),attempts:(prev?.attempts||0)+1};stateSave();return correct;}
function startPractice(tid){const ids=Study.selectQuestions(tid);ui.practice={tid,ids:seedShuffle(ids),step:0,chosen:null,revealed:false,optionOrders:{},done:{}};window.QuestionReview?.begin('p2',tid==='rev'?'Revisão P2':'Treino P2');QuestionHistory.begin(store,'p2','practice',ui.practice,TOPICS.find(t=>t.id===tid)?.short||tid);stateSave();navigate('practice');}
function startReview(ids){const l=ids.filter(i=>QUESTION_BANK[i]&&!ARCHIVED_P2_QUESTION_IDS.has(Number(i)));ui.practice={tid:'rev',ids:seedShuffle(l),step:0,chosen:null,revealed:false,optionOrders:{},done:{}};window.QuestionReview?.begin('p2','Revisão P2');QuestionHistory.begin(store,'p2','practice',ui.practice,'Revisão de erros');stateSave();navigate('practice');}
function jumpPractice(k){const p=ui.practice;if(!p)return;p.step=Math.max(0,Math.min(p.ids.length,k));const qi=p.ids[p.step],d=qi!==undefined&&p.done?.[qi],previous=qi!==undefined&&!d?store.results[qi]:null;p.chosen=d?d.chosen:previous?.answer??null;p.revealed=!!d||!!previous;p.historical=!!previous&&!d;p.confidence=null;p.helped=false;QuestionHistory.touch(store,'practice',p);stateSave();render();window.scrollTo({top:180,behavior:'smooth'});}
function retryHistoricalPractice(){if(!ui.practice?.historical)return;ui.practice.historical=false;ui.practice.chosen=null;ui.practice.revealed=false;QuestionHistory.touch(store,'practice',ui.practice);stateSave();render();}
function questionHistoryPanel(compact=false){return QuestionHistory.panel(store,'p2','QuestionSessionsP2',compact);}
function openQuestionSession(id){const entry=(store.questionSessions||[]).find(s=>s.id===id);if(!entry)return;if(entry.kind==='legacy'){const run=JSON.parse(JSON.stringify(entry.run));if(!run.ids?.length)return;const first=run.ids[0];ui.practice={...run,tid:'all',step:0,chosen:run.done[first]?.chosen??null,revealed:true,optionOrders:{}};navigate('practice');return;}const run=QuestionHistory.restore(store,entry.kind,id);if(!run)return;store[entry.kind==='exam'?'activeQuestionExamId':'activeQuestionPracticeId']=id;stateSave();if(entry.kind==='exam'){ui.exam=run;navigate('exam');}else{ui.practice=run;navigate('practice');}}
function clearQuestionHistory(){if(!confirm('Limpar TODAS as respostas, sessões e resultados de Clínica P2? Aulas e anotações serão preservadas. A limpeza será sincronizada e não poderá ser desfeita.'))return;QuestionHistory.clear(store,'p2');ui.practice=null;ui.exam=null;clearInterval(examTimer);stateSave();navigate('practice');}
window.QuestionSessionsP2={openQuestionSession,clearQuestionHistory};
function practiceFilters(){
 const atual=ui.practice?.tid||'all';
 const op=(v,label)=>`<option value="${escapeHtml(v)}" ${atual===v?'selected':''}>${escapeHtml(label)}</option>`;
 const options=[['all','Todos os temas'],['unanswered','Não respondidas'],['errors','Questões que errei'],['due','Revisão pendente']].map(([v,label])=>op(v,label)).join('')+TOPICS.map(t=>op(t.id,t.title)).join('');
 return QNav.filtros(`<form class="qnav-filter-form" onsubmit="event.preventDefault();startPractice(this.elements.tema.value)"><label for="p2-question-filter">Tema ou modalidade das questões</label><select id="p2-question-filter" name="tema">${options}</select><button class="btn primary" type="submit">Aplicar filtro</button></form>`);
}
function pdots(){const p=ui.practice;if(!window.QNav||!p)return '';return QNav.dots({total:p.ids.length,step:p.step,estado:k=>{const id=p.ids[k],d=p.done?.[id],previous=store.results[id];return d?(d.ok?'certa':'errada'):previous?(previous.correct?'certa':'errada'):'';},ir:'jumpPractice'})+QNav.resultado('jumpPractice',p.ids.length);}
if(window.QNav)QNav.registrarBanco('p2',{iniciar:ids=>startReview(ids),tema:tid=>navigate('qb-p2',tid),rotulo:'Clínica Médica P2',original:tid=>openTopic(tid),items:()=>ACTIVE_P2_QUESTION_IDS.map(id=>({...QUESTION_BANK[id],id,tema:getTopic(QUESTION_BANK[id].t).short,result:store.results[id]})),answer:(id,a)=>{scoreAnswer(id,a);Study.record(id,a);}});
function editorialOptionComments(q,order){
 if(!q.explanations)return '';
 return `<ol class="p2-option-comments">${order.map((option,i)=>{const original=option.original??option;return `<li><b>${'ABCD'[i]} · ${original===q.a?'Correta':'Incorreta'}</b> ${escapeHtml(q.explanations[original])}</li>`;}).join('')}</ol>`
  +(q.sourceUrl?`<a href="${escapeHtml(q.sourceUrl)}" target="_blank" rel="noopener noreferrer">Abrir referência desta questão ↗</a>`:'');
}
function viewPractice(){if(!ui.practice){let cards=TOPICS.map(t=>{const ids=Study.selectQuestions(t.id),done=ids.filter(i=>store.results[i]).length;return `<button class="topic-card" onclick="startPractice('${t.id}')"><div class="topic-icon">◈</div><strong>${escapeHtml(t.title)}</strong><small>${done}/${ids.length} questões do bloco respondidas</small><div class="mini-bar"><span style="width:${pct(100*done/(ids.length||1))}%"></span></div></button>`}).join('');return header('RECUPERAÇÃO ATIVA','Questões <em>N1, N2 e N3.</em>','Use o banco existente em sessões mistas, inéditas ou de revisão. A correção aparece após responder.')+practiceFilters()+Study.trainingControls()+`<div class="btn-row"><button class="btn primary" onclick="startPractice('all')">▶ Treinar todos os temas</button><button class="btn" onclick="navigate('qb-p2-exam')">Simulado no banco completo</button></div>`+section('Treinar por módulo',`<div class="topic-grid">${cards}</div>`)+questionHistoryPanel();}
const p=ui.practice;if(!p.ids.length)return header('TREINO','Nenhum item disponível.','Este filtro não contém questões agora.')+questionHistoryPanel()+practiceFilters()+Study.trainingControls();if(p.step>=p.ids.length){const hit=p.ids.filter(i=>p.done?.[i]?.ok).length,btns=`<button class="btn primary" onclick="startPractice('${p.tid==='rev'?'all':p.tid}')">Treinar novamente</button><button class="btn" onclick="navigate('topics')">Voltar aos temas</button>`;return header('RESULTADO DA ESTAÇÃO','Treino <em>concluído.</em>','Reveja os conteúdos que ainda apresentam dúvida.')+questionHistoryPanel()+practiceFilters()+pdots()+(window.QNav?QNav.resumo({bank:'p2',itens:p.ids.map(i=>{const d=p.done?.[i],q=QUESTION_BANK[i];return {id:i,ok:d?d.ok:null,tid:q.t,tema:getTopic(q.t).short};}),refazer:btns}):`<div class="card pad center"><div class="numline" style="font-size:38px">${hit}/${p.ids.length}</div><div class="btn-row">${btns}</div></div>`);}
const qi=p.ids[p.step],q=QUESTION_BANK[qi];if(!p.optionOrders[qi])p.optionOrders[qi]=shuffledOptions(q);return header('QUESTÕES · REVISÃO ATIVA',`Treinamento <em>${p.step+1}/${p.ids.length}</em>`,'Releia cada alternativa. Antes de escolher, identifique o dado clínico que muda a conduta.')+questionHistoryPanel(true)+practiceFilters()+pdots()+`<div class="card question-box"><div class="question-head">${badge('N'+q.level)}${badge(getTopic(q.t).area,'gray')}<small class="subtle">${escapeHtml(q.tag||'Autoral')} · questão autoral</small></div><p class="question-stem">${escapeHtml(q.q)}</p><div class="option-list">${p.optionOrders[qi].map((opt,idx)=>`<button ${p.revealed?'disabled':''} class="option-btn ${p.chosen===opt.original?'selected':''} ${p.revealed&&opt.original===q.a?'correct':''} ${p.revealed&&opt.original!==q.a&&(q.explanations||p.chosen===opt.original)?'incorrect':''}" onclick="choosePractice(${opt.original})"><span class="option-letter">${'ABCD'[idx]}</span>${escapeHtml(opt.txt)}</button>`).join('')}</div>${!p.revealed?Study.confidenceControls():''}${p.revealed?`<div class="feedback ${p.chosen===q.a?'':'warn'}"><h3>${p.chosen===q.a?'✓ Resposta correta':'↻ Aqui está a diferença decisiva'}</h3><p>${escapeHtml(q.why)}${window.EVIDENCE?EVIDENCE.quick(q.t):''}</p><p><b>Alternativa correta:</b> ${escapeHtml(q.o[q.a])}</p>${editorialOptionComments(q,p.optionOrders[qi])}${q.source&&window.MASTER_REVIEW?.sources?.[q.source]?`<p class="subtle small">Fonte temática: <a href="${escapeHtml(window.MASTER_REVIEW.sources[q.source].url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(window.MASTER_REVIEW.sources[q.source].label)} ↗</a></p>`:''}${window.BANCA?BANCA.errorWidget(qi,p.chosen!==q.a):''}${Study.feedbackLinks(q.t)}</div>`:''}<div class="module-actions">${p.historical?`<button class="btn primary" onclick="retryHistoricalPractice()">Responder novamente</button>`:''}${!p.revealed?`<button class="btn primary" onclick="submitPractice()" ${p.chosen===null?'disabled':''}>Conferir resposta →</button>`:`<button class="btn primary" onclick="nextPractice()">Próxima questão →</button>`}<button class="btn ghost" onclick="navigate('topics')">Sair do treino</button></div></div>`;}
function choosePractice(n){if(!ui.practice?.revealed){ui.practice.chosen=n;QuestionHistory.touch(store,'practice',ui.practice);stateSave();render()}}
function submitPractice(){let p=ui.practice;if(!p||p.revealed||p.chosen===null)return;scoreAnswer(p.ids[p.step],p.chosen);Study.record(p.ids[p.step],p.chosen,p.confidence,p.helped);p.revealed=true;p.historical=false;{const qi=p.ids[p.step],q=QUESTION_BANK[qi];(p.done=p.done||{})[qi]={chosen:p.chosen,ok:p.chosen===q.a};window.QNav?.registrar('p2',qi,p.chosen===q.a,{tid:q.t,tema:getTopic(q.t).short,q:q.q});}QuestionHistory.touch(store,'practice',p);stateSave();render();}
function nextPractice(){if(ui.practice)jumpPractice(ui.practice.step+1);}
function chooseExamItems(){
 // 20 itens: 3 N1 / 9 N2 / 8 N3. Começa cobrindo os oito eixos P2.
 const quotas={1:3,2:9,3:8};const picked=[];
 const seedLevel=[1,2,3,2,3,2,3,2];
 TOPICS.forEach((t,j)=>{
  const l=seedLevel[j];let list=seedShuffle(ACTIVE_P2_QUESTION_IDS.filter(i=>QUESTION_BANK[i].t===t.id&&QUESTION_BANK[i].level===l));
  if(!list.length)list=seedShuffle(ACTIVE_P2_QUESTION_IDS.filter(i=>QUESTION_BANK[i].t===t.id));
  if(list.length){picked.push(list[0]);quotas[QUESTION_BANK[list[0]].level]--;}
 });
 [1,2,3].forEach(l=>{const rest=seedShuffle(ACTIVE_P2_QUESTION_IDS.filter(i=>QUESTION_BANK[i].level===l&&!picked.includes(i)));picked.push(...rest.slice(0,quotas[l]));});
 if(picked.length<20){const unused=seedShuffle(ACTIVE_P2_QUESTION_IDS.filter(i=>!picked.includes(i)));picked.push(...unused.slice(0,20-picked.length));}
 return seedShuffle(picked.slice(0,20));
}
function startExam(){window.MasterActivity?.track('exam_start','p2');let ids=chooseExamItems(),options={};ids.forEach(i=>options[i]=shuffledOptions(QUESTION_BANK[i]));ui.exam={ids,options,answers:{},step:0,start:Date.now(),duration:90*60*1000,done:false,score:0};QuestionHistory.begin(store,'p2','exam',ui.exam,'Simulado P2');stateSave();navigate('exam');}
let examTimer=null;
function stopExamTimer(){clearInterval(examTimer);examTimer=null;}
function beginExamTimer(){stopExamTimer();if(!ui.exam||ui.exam.done)return;examTimer=setInterval(()=>{if(!ui.exam||ui.exam.done){stopExamTimer();return;}const remain=Math.max(0,ui.exam.duration-(Date.now()-ui.exam.start));let e=document.getElementById('exam-clock');if(e)e.textContent=timeFmt(remain);if(remain<=0)finishExam();},1000)}
function timeFmt(n){let s=Math.ceil(n/1000);return `${Math.floor(s/3600).toString().padStart(2,'0')}:${Math.floor((s%3600)/60).toString().padStart(2,'0')}:${(s%60).toString().padStart(2,'0')}`}
function viewExam(){if(!ui.exam){let last=store.examHistory[store.examHistory.length-1];return questionHistoryPanel()+header('PROVA SIMULADA','AE2 · <em>modelo P2.</em>','Treino autoral: 20 questões, 90 minutos, equilíbrio N1/N2/N3 de 3/9/8 e os oito eixos P2. A prova oficial pode incluir discursivas.')+`<div class="card pad"><div class="grid-3"><div class="stat"><span>Formato</span><b>20</b><small>itens originais e inéditos</small></div><div class="stat"><span>Tempo</span><b>90 min</b><small>contagem regressiva</small></div><div class="stat"><span>Distribuição</span><b>8 blocos</b><small>balanceada, não previsão de incidência</small></div></div><div class="info-notice" style="margin:16px 0">Simulado <strong>autoral de múltipla escolha</strong> para treinar decisão clínica; não representa o formato obrigatório da AE2. O plano 2026.2 prevê perguntas <strong>abertas e/ou fechadas</strong>, e a APO exige discussão de casos. As alternativas são reembaralhadas a cada tentativa.</div><button class="btn primary" onclick="startExam()">Iniciar simulado completo ▶</button>${last?`<div class="section-spaced"><h3>Seu último resultado</h3><p>${last.score}/20 · ${new Date(last.date).toLocaleString('pt-BR')} · ${last.durationMinutes} min</p></div>`:''}</div>`;}
const e=ui.exam;if(e.done)return viewExamResults();const bankIdx=e.ids[e.step],q=QUESTION_BANK[bankIdx],chosen=e.answers[bankIdx],remain=Math.max(0,e.duration-(Date.now()-e.start));return header('SIMULADO · 20 QUESTÕES',`Questão <em>${e.step+1} de ${e.ids.length}</em>`,'Sem revelar respostas até o término. Escolha a melhor alternativa e siga em frente.')+`<div class="card question-box"><div class="exam-header"><div><b>Simulado MASTER P2</b><div class="small subtle">${Object.keys(e.answers).length} de 20 respondidas</div></div><div class="exam-timer" id="exam-clock">${timeFmt(remain)}</div></div><div class="exam-steps" style="margin-top:16px">${e.ids.map((i,k)=>`<button class="exam-step ${e.answers[i]!==undefined?'done':''} ${e.step===k?'current':''}" onclick="goExam(${k})" title="Ir à questão ${k+1}">${k+1}</button>`).join('')}</div><div class="question-head" style="margin-top:16px">${badge('N'+q.level)}${badge(getTopic(q.t).area,'gray')}</div><p class="question-stem">${escapeHtml(q.q)}</p><div class="option-list">${e.options[bankIdx].map((o,i)=>`<button class="option-btn ${chosen===o.original?'selected':''}" onclick="answerExam(${o.original})"><span class="option-letter">${'ABCD'[i]}</span>${escapeHtml(o.txt)}</button>`).join('')}</div><div class="module-actions"><button class="btn" ${e.step===0?'disabled':''} onclick="goExam(${e.step-1})">← Anterior</button>${e.step<e.ids.length-1?`<button class="btn primary" onclick="goExam(${e.step+1})">Próxima →</button>`:`<button class="btn primary" onclick="finishExamConfirm()">Finalizar simulado ✓</button>`}<button class="btn ghost" onclick="finishExamConfirm()">Entregar agora</button></div></div>`;}
function answerExam(original){const e=ui.exam;if(!e||e.done)return;e.answers[e.ids[e.step]]=original;QuestionHistory.touch(store,'exam',e);stateSave();render()}
function goExam(i){if(!ui.exam||i<0||i>=ui.exam.ids.length)return;ui.exam.step=i;QuestionHistory.touch(store,'exam',ui.exam);stateSave();render();window.scrollTo({top:180,behavior:'smooth'})}
function finishExamConfirm(){const e=ui.exam;if(!e||e.done)return;let missing=e.ids.length-Object.keys(e.answers).length;if(missing&&!confirm(`Você deixou ${missing} questão(ões) em branco. Deseja entregar o simulado?`))return;finishExam();}
function finishExam(){const e=ui.exam;if(!e||e.done)return;stopExamTimer();e.done=true;window.MasterActivity?.track('exam_complete','p2');e.score=e.ids.reduce((acc,i)=>acc+(e.answers[i]===QUESTION_BANK[i].a?1:0),0);window.QuestionReview?.begin('p2','Simulado P2');e.ids.forEach(i=>{if(e.answers[i]!==undefined){scoreAnswer(i,e.answers[i]);const q=QUESTION_BANK[i];window.QNav?.registrar('p2',i,e.answers[i]===q.a,{tid:q.t,tema:getTopic(q.t).short,q:q.q});}});store.examHistory.push({date:new Date().toISOString(),score:e.score,durationMinutes:Math.round(Math.min(e.duration,Date.now()-e.start)/60000),items:e.ids.length});QuestionHistory.touch(store,'exam',e,true);stateSave();render();toast('Simulado entregue. Resolução comentada disponível.');}
function viewExamResults(){const e=ui.exam,incorrect=e.ids.filter(i=>e.answers[i]!==QUESTION_BANK[i].a);return questionHistoryPanel()+header('SIMULADO CONCLUÍDO',`Você acertou <em>${e.score}/20.</em>`,'O importante agora é identificar por que os distratores eram plausíveis e qual dado os invalida.')+`<div class="card pad"><div class="exam-result-circle">${Math.round(e.score/20*100)}%</div><div class="center"><h2>${e.score>=18?'Meta MASTER alcançada!':'Revisão direcionada recomendada'}</h2><p class="subtle">${incorrect.length} questões erradas ou em branco · meta sugerida ≥ 90%</p></div><div class="btn-row" style="justify-content:center"><button class="btn primary" onclick="ui.exam=null;startExam()">Fazer novo simulado</button><button class="btn" onclick="ui.exam=null;navigate('topics')">Voltar aos temas</button></div></div>`+(window.QNav?QNav.resumo({bank:'p2',itens:e.ids.map(i=>{const q=QUESTION_BANK[i],x=e.answers[i];return {id:i,ok:x===undefined?null:x===q.a,tid:q.t,tema:getTopic(q.t).short};})}):'')+
section('Correção e análise de erros',`<div class="card pad">${e.ids.map((i,k)=>{let q=QUESTION_BANK[i],answered=e.answers[i];let ok=answered===q.a;return `<div class="question-recap"><div class="status-row"><b>${k+1}. ${escapeHtml(getTopic(q.t).short)}</b>${badge(ok?'✓ Correta':'Revisar',ok?'':'red')}</div><p>${escapeHtml(q.q)}</p><p><b>Sua resposta:</b> ${answered===undefined?'Em branco':escapeHtml(q.o[answered])}</p><p><b>Resposta adequada:</b> ${escapeHtml(q.o[q.a])}</p><p class="subtle">${escapeHtml(q.why)}${window.EVIDENCE?EVIDENCE.quick(q.t):''}</p>${editorialOptionComments(q,e.options[i]||q.o.map((_,original)=>({original})))}</div>`}).join('')}</div>`);}
function caseBankIndex(){return Math.max(0,Math.min(ui.caseIndex,CASE_BANK.length-1))}
function viewCases(oralMode=false){if(oralMode&&!Study.oralIds.includes(CASE_BANK[ui.oralIndex]?.t))ui.oralIndex=CASE_BANK.findIndex(c=>Study.oralIds.includes(c.t));const idx=oralMode?ui.oralIndex:ui.caseIndex,stage=oralMode?ui.oralStage:ui.caseStage,reveal=oralMode?ui.oralReveal:ui.caseReveal;const c=CASE_BANK[idx],s=c.stages[stage];window.MasterActivity?.setContext((oralMode?'oral:':'p2:')+idx,'case_open');return header(oralMode?'PROVA ORAL MASTER':'CASO CLÍNICO PROGRESSIVO',oralMode?'Raciocine <em>em voz alta.</em>':'Paciente, exame, <em>decisão.</em>',oralMode?'Responda verbalmente antes de revelar o padrão de resposta.':'Responda a cada etapa antes de revelar a resolução. Exatamente como no treinamento clínico.')+
`<div class="card pad"><div class="topic-filter">${CASE_BANK.map((x,i)=>oralMode&&!Study.oralIds.includes(x.t)?'':`<button class="topic-chip ${i===idx?'selected':''}" onclick="changeCase(${i},${oralMode})">${i+1}. ${escapeHtml(getTopic(x.t).short)}</button>`).join('')}</div><div class="case-step"><span class="kicker">CASO ${idx+1} · ${getTopic(c.t).area}</span><h2 style="font:800 20px Manrope;margin:6px 0">${escapeHtml(c.title)}</h2><p class="case-stem">${escapeHtml(c.patient)}</p></div><div class="section-spaced"><div class="status-row"><h3>Etapa ${stage+1} de ${c.stages.length}</h3>${badge(oralMode?'Prova oral':'Caso progressivo')}</div><p class="question-stem">${escapeHtml(s.ask)}</p>${!reveal?`<textarea class="answer-box" id="case-answer" placeholder="${oralMode?'Escreva seu roteiro ou responda em voz alta antes de revelar...':'Escreva seu raciocínio antes de consultar a resposta...'}">${escapeHtml(ui.caseAnswers[(oralMode?'oral_':'case_')+idx+'_'+stage]||'')}</textarea><div class="btn-row section-spaced"><button class="btn primary" onclick="revealCase(${oralMode})">${oralMode?'Ver resposta esperada':'Revelar análise e resposta'} →</button></div>`:`<div class="feedback"><h3>Estrutura esperada</h3><p>${escapeHtml(s.answer)}</p>${window.EVIDENCE?EVIDENCE.quick(c.t):''}</div><div class="btn-row"><button class="btn primary" onclick="nextCase(${oralMode})">${stage===c.stages.length-1?'Concluir caso ✓':'Próxima etapa →'}</button><button class="btn" onclick="reviewCase(${oralMode})">Recomeçar caso</button></div>`}</div></div>`;}
function changeCase(i,oral){if(oral){ui.oralIndex=i;ui.oralStage=0;ui.oralReveal=false}else{ui.caseIndex=i;ui.caseStage=0;ui.caseReveal=false}render()}
function revealCase(oral){const idx=oral?ui.oralIndex:ui.caseIndex,st=oral?ui.oralStage:ui.caseStage;ui.caseAnswers[(oral?'oral_':'case_')+idx+'_'+st]=document.getElementById('case-answer')?.value||'';if(oral)ui.oralReveal=true;else ui.caseReveal=true;render()}
function nextCase(oral){const idx=oral?ui.oralIndex:ui.caseIndex,st=oral?ui.oralStage:ui.caseStage;if(st>=CASE_BANK[idx].stages.length-1){if(!oral){store.caseDone[idx]=true;window.MasterActivity?.track('case_complete','p2:'+idx);stateSave()}if(oral){const allowed=CASE_BANK.map((c,i)=>Study.oralIds.includes(c.t)?i:null).filter(i=>i!==null);store.study=store.study||{};store.study.oral=store.study.oral||{};store.study.oral[CASE_BANK[idx].t]=true;stateSave();ui.oralIndex=allowed[(allowed.indexOf(idx)+1)%allowed.length];ui.oralStage=0;ui.oralReveal=false}else{ui.caseIndex=(idx+1)%CASE_BANK.length;ui.caseStage=0;ui.caseReveal=false}toast('Caso concluído. Próximo caso preparado.')}else{if(oral){ui.oralStage++;ui.oralReveal=false}else{ui.caseStage++;ui.caseReveal=false}}render()}
function reviewCase(oral){if(oral){ui.oralStage=0;ui.oralReveal=false}else{ui.caseStage=0;ui.caseReveal=false}render()}
function openDiscursive(id){let j=DISC_BANK.findIndex(x=>x.t===id);ui.discIndex=Math.max(0,j);ui.discReveal=false;navigate('discursive')}
function stripAccents(s){return (s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w\s]/g,' ').replace(/\s+/g,' ').trim()}
function discScore(d,raw){let s=stripAccents(raw);return (d.keywords||[]).map(g=>({label:g[0],hit:g.some(term=>s.includes(stripAccents(term)))}))}
function viewDiscursive(){const d=DISC_BANK[ui.discIndex];const old=store.discursive[ui.discIndex]||'';const textVal=ui.discText||old;const rub=ui.discReveal?discScore(d,textVal):[];const got=rub.filter(x=>x.hit).length;return header('DISCURSIVAS · PROFUNDIDADE N3','Explique o <em>porquê da conduta.</em>','Treino adicional de resposta aberta com casos clínicos integrados e justificativas no nível de profundidade da disciplina — sem presumir formato oficial da AE2.')+
`<div class="card pad"><div class="topic-filter">${DISC_BANK.map((item,i)=>`<button class="topic-chip ${i===ui.discIndex?'selected':''}" onclick="changeDisc(${i})">${escapeHtml(getTopic(item.t).short)}</button>`).join('')}</div><div class="status-row">${badge('Resposta construída N3')}${badge('Correção por palavras-chave · formativa','yellow')}</div><p class="question-stem">${escapeHtml(d.q)}</p><label class="field-label" for="disc-answer">Sua resposta completa (hipótese, justificativa, exame, conduta e exceção):</label><textarea class="answer-box" id="disc-answer" style="min-height:250px" placeholder="Escreva como na prova, usando termos clínicos precisos e justificativas.">${escapeHtml(textVal)}</textarea><div class="btn-row section-spaced"><button class="btn primary" onclick="checkDisc()">✓ Conferir critérios da resposta</button><button class="btn" onclick="ui.discText=document.getElementById('disc-answer').value;ui.discReveal=!ui.discReveal;render()">${ui.discReveal?'Esconder':'Exibir'} espelho</button></div>
${ui.discReveal?`<div class="divided"></div><div class="status-row"><h3>Checklist orientativo de conteúdo</h3>${badge(got+'/'+rub.length+' critérios identificados')}</div><div class="rubric-grid">${rub.map(x=>`<div class="rubric-item ${x.hit?'met':''}"><span>${x.hit?'✓':'○'}</span><b>${escapeHtml(x.label)}</b></div>`).join('')}</div><div class="info-notice warn">A detecção é apenas textual. Sinônimos e raciocínios corretos podem não ser reconhecidos. O número de critérios <strong>não é nota</strong>, nem correção docente.</div>${window.BANCA?BANCA.rubric('p2_'+ui.discIndex):''}<div class="feedback"><h3>Modelo de resposta aprofundada</h3><p>${escapeHtml(d.model)}</p>${window.EVIDENCE?EVIDENCE.quick(d.t):''}</div>`:''}</div>`;}
function changeDisc(i){ui.discIndex=i;ui.discText=store.discursive[i]||'';ui.discReveal=false;render()}
function checkDisc(){const text=document.getElementById('disc-answer')?.value||'';ui.discText=text;store.discursive[ui.discIndex]=text;stateSave();ui.discReveal=true;render();toast('Sua resposta foi salva neste navegador.');}
const FLASH_TYPES=[['Identifique o fenótipo clínico','clinic'],['Explique o mecanismo fisiopatológico','patho'],['Quais exames discriminam a hipótese?','tests'],['Qual a conduta mais importante?','strategy'],['Qual exceção cai em prova?','exception'],['Dica de fixação','memory']];
function shortCardAnswer(v){const raw=String(v||'').replace(/\s+/g,' ').trim();if(raw.length<=240)return raw;const sentences=raw.match(/.{1,235}[.!?](?=\s|$)/);if(sentences&&sentences[0].length>100)return sentences[0].trim();const cut=raw.slice(0,238);return cut.slice(0,cut.lastIndexOf(' ')).trim()+'…'}
const FLASH_DECK=PRIORITY_RANK.flatMap(rank=>{const t=getTopic(rank.id);return [...t.chapters.flatMap((ch,ci)=>FLASH_TYPES.map(([label,field],fi)=>({id:`${t.id}_${ci}_${fi}`,t:t.id,question:`${ch.name}: ${label.toLowerCase()}?`,answer:shortCardAnswer(ch[field]),label}))),...(window.MASTER_EXTRA_CARDS[t.id]||[]).map((c,i)=>({id:`${t.id}_extra_${i}`,t:t.id,question:c.question,answer:c.answer,label:'Questão-chave N2/N3'}))]});

function flashDue(card){const r=store.review[card.id];return !r||!r.next||new Date(r.next).getTime()<=Date.now();}
function buildFlash(){ui.flashDeck=ui.flashFilter==='due'?FLASH_DECK.filter(flashDue):ui.flashFilter==='all'?FLASH_DECK:FLASH_DECK.filter(f=>f.t===ui.flashFilter);ui.flashIndex=0;ui.flashFlip=false;}
function viewFlashcards(){if(!ui.flashDeck.length&&ui.flashIndex===0)buildFlash();const due=FLASH_DECK.filter(flashDue).length;const active=ui.flashDeck.length?ui.flashDeck[ui.flashIndex]:null;return header('FIXAÇÃO ATIVA · MEMÓRIA','Flashcards com <em>revisão espaçada.</em>',`${FLASH_DECK.length} cartões ponderados por prioridade, com revisões em D+1, D+3 e D+7. Recorde antes de virar.`)+`<div class="card pad"><div class="status-row"><div><span class="numline">${due}</span><span class="subtle small"> cartões disponíveis para revisão</span></div>${badge('Repetição espaçada')}</div><div class="btn-row" style="margin-top:12px"><button class="btn secondary" onclick="exportFlashcards()">↓ Exportar flashcards CSV para o seu deck</button></div><div class="flash-allocation"><div class="flash-allocation-title"><b>Distribuição por prioridade clínica</b><span>Sem estimativa de incidência</span></div><div class="flash-allocation-grid">${PRIORITY_RANK.map(r=>`<button class="flash-allocation-item" onclick="setFlashFilter('${r.id}')"><span>${escapeHtml(getTopic(r.id).short)}</span><b>${r.cards} cartões</b><i style="width:${Math.round(r.cards/38*100)}%"></i></button>`).join('')}</div></div><div class="topic-filter"><button class="topic-chip ${ui.flashFilter==='due'?'selected':''}" onclick="setFlashFilter('due')">Revisões de hoje</button><button class="topic-chip ${ui.flashFilter==='all'?'selected':''}" onclick="setFlashFilter('all')">Todos</button>${TOPICS.map(t=>`<button class="topic-chip ${ui.flashFilter===t.id?'selected':''}" onclick="setFlashFilter('${t.id}')">${escapeHtml(t.short)}</button>`).join('')}</div>${!active?`<div class="empty-state"><h2>Revisões concluídas por agora ✓</h2><p>Se quiser continuar estudando, selecione “Todos”.</p></div>`:`<div class="status-row"><span class="small subtle">Cartão ${ui.flashIndex+1} de ${ui.flashDeck.length}</span><span class="small subtle">${escapeHtml(getTopic(active.t).short)}</span></div><div class="flashcard ${ui.flashFlip?'':'question'}" onclick="flipFlash()" role="button" tabindex="0" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();flipFlash()}">${badge(ui.flashFlip?'RESPOSTA':'RECUPERAÇÃO ATIVA')}<p>${escapeHtml(ui.flashFlip?active.answer:active.question)}</p><small>Toque para ${ui.flashFlip?'ver a pergunta':'revelar a resposta'} ↺</small></div><div class="flash-controls">${ui.flashFlip?`<button class="btn" onclick="gradeFlash(1)">Difícil · D+1</button><button class="btn secondary" onclick="gradeFlash(3)">Bom · D+3</button><button class="btn primary" onclick="gradeFlash(7)">Dominei · D+7</button>`:`<button class="btn primary" onclick="flipFlash()">Revelar resposta</button>`}<button class="btn ghost" onclick="nextFlash()">Pular →</button></div>`}</div>`;}
function setFlashFilter(s){ui.flashFilter=s;buildFlash();render()}
function flipFlash(){ui.flashFlip=!ui.flashFlip;render()}
function nextFlash(){if(!ui.flashDeck.length)return;ui.flashIndex=(ui.flashIndex+1)%ui.flashDeck.length;ui.flashFlip=false;render()}
function gradeFlash(days){window.MasterActivity?.track('flashcard_review',ui.flashDeck[ui.flashIndex]?.id||'');let c=ui.flashDeck[ui.flashIndex];if(!c)return;let next=new Date();next.setDate(next.getDate()+days);store.review[c.id]={last:new Date().toISOString(),next:next.toISOString(),days};stateSave();if(ui.flashFilter==='due'){ui.flashDeck.splice(ui.flashIndex,1);if(ui.flashIndex>=ui.flashDeck.length)ui.flashIndex=0}else{ui.flashIndex=(ui.flashIndex+1)%ui.flashDeck.length}ui.flashFlip=false;render();toast(`Cartão programado para D+${days}.`)}
function exportFlashcards(){const quote=s=>'"'+String(s??'').replace(/"/g,'""')+'"';const lines=[['Pergunta','Resposta','Bloco','Tipo','Prioridade (1-5)','Dificuldade (1-5)'],...FLASH_DECK.map(f=>[f.question,f.answer,getTopic(f.t).title,f.label,RANK_BY_ID[f.t].priority,RANK_BY_ID[f.t].difficulty])].map(row=>row.map(quote).join(';'));const data='\uFEFF'+lines.join('\r\n');const blob=new Blob([data],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='MASTER_P2_252_flashcards_priorizados.csv';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1500);toast(`${FLASH_DECK.length} flashcards exportados em CSV.`);}
function viewSources(){return header('EVIDÊNCIAS E DOCUMENTOS','Fontes verificadas, <em>sem inventar dados.</em>','Documentos do acervo pessoal, materiais no Google Drive e referências clínicas de apoio.')+
`<div class="info-notice warn"><strong>O que está confirmado:</strong> o plano de ensino 2026.2 identifica Oswaldo Luiz Pizzi; foi analisada uma avaliação anotada de Clínica Médica da P1, com oito páginas. O plano 2026.2 prevê AE com questões abertas e/ou fechadas e APO baseada em caso clínico. <strong>O que falta:</strong> um conjunto verificável de provas P2 do mesmo período para estimar incidências reais. O simulado não se apresenta como prova oficial nem prevê conteúdo com precisão estatística.</div>`+
(window.EVIDENCE?EVIDENCE.library():'')+
section('Documentos e bibliografia',`<div class="card pad">${DATA.sources.map((s,i)=>`<div class="source-row"><div><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.type)} · ${escapeHtml(s.detail)}</p></div>${s.link?`<a href="${escapeHtml(s.link)}" target="_blank" rel="noopener noreferrer">${s.link.startsWith('assets/')?'Abrir PDF':'Abrir fonte'} ↗</a>`:`<span class="badge gray" title="Referência localizada em sua Biblioteca pessoal, sem URL de compartilhamento disponível">Biblioteca pessoal</span>`}</div>`).join('')}</div>`)+
section('Como a engenharia reversa foi aplicada',`<div class="grid-2"><div class="insight"><h3>Padrões observados em avaliação anterior</h3><p>Casos realistas, interpretação de exames, conduta imediata, dados que mudam a escolha e versões anotadas para resposta livre.</p></div><div class="insight"><h3>Projetado para a P2</h3><p>80 itens autorais balanceados nos 8 blocos, 8 casos de três etapas, 8 discursivas e 252 cartões distribuídos por prioridade. Nenhuma porcentagem de recorrência alegada sem prova histórica verificável.</p></div></div>`)+
section('Seus dados e privacidade',`<div class="card pad"><p class="subtle small">Respostas, marcações, rubricas e flashcards são guardados localmente no navegador deste dispositivo. Quando você entra na sua conta, o progresso é sincronizado com o Supabase. Não há envio ao Drive. Evite dados de pacientes identificáveis.</p><div class="btn-row"><button class="btn secondary" onclick="exportProgress()">↓ Exportar meu progresso (JSON)</button><button class="btn danger" onclick="resetProgress()">Descartar alterações locais pendentes</button></div></div>`);}
function exportProgress(){let obj={app:'MASTER_P2_Lucas_Lessa',version:'1',exportedAt:new Date().toISOString(),data:store};let blob=new Blob([JSON.stringify(obj,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob);let a=document.createElement('a');a.href=url;a.download='master-p2-progresso.json';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);toast('Arquivo de progresso exportado.');}
function resetProgress(){
 if(!confirm('Descartar alterações pendentes de Clínica Médica P2 e Urgência e Emergência neste navegador? A cópia sincronizada da conta será mantida.'))return;
 if(!window.MASTER_AUTH?.resetLocalProgress?.(STORAGE)){
  toast('O descarte está indisponível durante o envio. Tente novamente após a sincronização.');
  return;
 }
 ui.flashDeck=[];
 toast('Alterações locais pendentes descartadas.');
}
function updateSide(){const g=globalProgress();document.getElementById('side-pct').textContent=g.value+'%';document.getElementById('side-fill').style.width=g.value+'%';document.querySelector('.side-goal .progress-track')?.setAttribute('aria-valuenow',g.value);navMarkup()}
let loadingRoute=null;
function render(){const root=getMain();
 if(window.RouteAssets&&!RouteAssets.ready(ui.route)){
  const route=ui.route;if(loadingRoute===route)return;loadingRoute=route;root.innerHTML='<section class="card pad" role="status"><p>Carregando aula…</p></section>';
  RouteAssets.ensure(route).then(()=>{if(loadingRoute===route)loadingRoute=null;if(ui.route===route)render();}).catch(()=>{if(loadingRoute===route)loadingRoute=null;if(ui.route===route){root.innerHTML='<section class="card pad" role="alert"><p>Não foi possível carregar a aula. Confira sua conexão.</p><button class="btn" onclick="render()">Tentar novamente</button></section>';}});return;
 }
 const previousDashboard=window.DashboardUX?.beforeRender();
 updateSide();let content='';if(Object.hasOwn(MasterQuestionBank.routes,ui.route)) content=MasterQuestionBank.section(ui.route,null,ui.qbTopic);else switch(ui.route){case 'admin':content=window.MasterActivity?MasterActivity.page():'';break;case 'emergency':case 'emergency-p1':case 'emergency-p2':case 'emergency-arritmias':case 'emergency-lesson':case 'emergency-legacy':content=Emergency.page();break;case 'emergency-flashcards':content=window.EmergencyMastery?.flashPage()||'';break;case 'emergency-questions':case 'emergency-simulado':content=window.UEQuestions?UEQuestions.page():'<section class="card pad">Banco de questões indisponível.</section>';break;case 'revisao':content=window.QNav?QNav.painel():'';break;case 'decisionlab':content=EVIDENCE.labPage();break;case 'prescriptions':content=Clinical.page();break;case 'pocus':content=Study.pocus();break;case 'rad':content=window.RadCourse?RadCourse.page():'';break;case 'ecg':content=window.ECGCourse?ECGCourse.page():'';break;case 'hemo':content=window.HemoCourse?HemoCourse.page():'';break;case 'labferro':content=window.LabFerro?LabFerro.page():'';break;case 'atb':content=window.AtbCourse?AtbCourse.page():'';break;case 'micro':content=window.MicroLab?MicroLab.page():'';break;case 'labrenal':content=window.LabRenal?LabRenal.page():'';break;case 'labmaster':content=window.LabAcademy?LabAcademy.page():'';break;case 'labmicrocitose':content=window.LabMasterEmbed?LabMasterEmbed.page():'';break;case 'dashboard':content=renderDashboard();break;case 'banca':content=BANCA.page();break;case 'today':content=HIG.viewToday();break;case 'planner':content=window.MasterPlanner?MasterPlanner.page():'<section class="card pad">Planejador indisponível.</section>';break;case 'notes':content=HIG.viewNotes();break;case 'topics':content=viewTopics();break;case 'topic':content=viewTopic()+MasterQuestionBank.section('qb-bank',ui.topic+'_'+ui.chapter);break;case 'reverse':content=reversePage();break;case 'practice':content=viewPractice();break;case 'exam':content=viewExam();break;case 'cases':content=viewCases(false);break;case 'discursive':content=viewDiscursive();break;case 'oral':content=viewCases(true);break;case 'osce':content=window.OSCEPilot?OSCEPilot.page():'<section class="card pad"><p>Módulo OSCE indisponível.</p></section>';break;case 'superfoco':content=window.SuperFoco?SuperFoco.page():'<section class="card pad"><p>Super Foco indisponível.</p></section>';break;case 'flashcards':content=viewFlashcards();break;case 'sources':content=viewSources();break;default:content=window.LabAcademy&&ui.route.startsWith('labarea-')?LabAcademy.page():window.CIR&&ui.route.startsWith('cir')?CIR.view(ui.route):window.P1&&ui.route.startsWith('p1')?P1.view(ui.route):renderDashboard();}content=MasterQuestionBank.updatedLink(ui.route)+content;root.innerHTML=(ui.route==='dashboard'?'':`<nav aria-label="Caminho de navegação" class="study-breadcrumb"><button class="btn ghost" onclick="navigate('dashboard')">Início</button><span aria-hidden="true">/</span><span>${escapeHtml(ui.route==='admin'?'Administração':ui.route==='topic'?getTopic(ui.topic).title:ROUTES.find(r=>r[0]===ui.route)?.[2]||(ui.route.startsWith('cir')?'Cirurgia':'Revisão P1'))}</span></nav>`)+content; if(window.HIG){HIG.afterRender();}if(window.P1)P1.afterRender(ui.route);if(window.CIR)CIR.afterRender(ui.route);window.DashboardUX?.afterRender(previousDashboard);window.LabFerro?.afterRender();window.LabRenal?.afterRender();window.MicroLab?.afterRender();window.LabMasterEmbed?.afterRender();window.ReadingUX?.afterRender();window.Posology?.afterRender();window.Correlacoes?.afterRender();window.MasterActivity?.afterRender();window.QuestionReview?.afterRender(ui.route);window.SectionRail?.afterRender();window.SuperFoco?.afterRender(ui.route);MasterQuestionBank.afterRender();if(ui.route==='exam'&&ui.exam&&!ui.exam.done&&examTimer===null)beginExamTimer();focusRouteHeading();}
function parseHash(event){
 const hash=location.hash;
 if(event&&hash===renderedHash)return;
 renderedHash=hash;
 const [path,query='']=hash.slice(1).split('?');
 if(path==='main-content'){getMain().focus({preventScroll:true});return;}
 const [route='dashboard',id,chapter]=path.split('/');
 const p1Routes=['p1topic','p1practice','p1exam','p1cases','p1discursive','p1oral','p1flashcards','p1sources'];
 const known=route==='admin'||ROUTES.some(item=>item[0]===route)||p1Routes.includes(route)||route==='cirtopic'||route==='topic'&&TOPICS.some(topic=>topic.id===id);
 readRoute(known?route:'dashboard',id,chapter);
 window.UEQuestions?.readRoute?.(ui.route,query);
 if(event)pendingHeadingHash=hash;
 render();
}
window.addEventListener('hashchange',parseHash);
window.addEventListener('load',()=>{parseHash();syncMobileNav();document.addEventListener('keydown',mobileNavKeys);document.querySelector('.skip-link')?.addEventListener('click',e=>{e.preventDefault();if(!document.documentElement.classList.contains('master-auth-locked')){closeMobileNav(false);getMain().focus({preventScroll:true});}});mobileNavMedia.addEventListener('change',()=>closeMobileNav(false));});
window.addEventListener('master-auth-ended',()=>closeMobileNav(false));

// Each module owns state in memory. Rehydrate all of them on every account entry.
function clearStudySession(){stopExamTimer();ui.exam=null;ui.practice=null;ui.flashDeck=[];ui.flashIndex=0;ui.flashFlip=false;ui.caseAnswers={};ui.caseReveal=false;ui.caseStage=0;ui.discText='';ui.discReveal=false;ui.oralReveal=false;ui.oralStage=0;window.P1?.reload();window.HIG?.reload(true);}
window.addEventListener('master-auth-ended',clearStudySession);
window.addEventListener('master-auth-ready',()=>{clearStudySession();store=stateLoad();QuestionHistory.ensure(store,'p2');ui.practice=QuestionHistory.restore(store,'practice');ui.exam=QuestionHistory.restore(store,'exam');stateSave();window.P1?.reload();window.CIR?.reload();window.BANCA?.reload();window.EVIDENCE?.reload();restoreLessonSelection();window.UEQuestions?.readRoute?.(ui.route,location.hash.split('?')[1]||'');render();queueMicrotask(()=>{if(!document.documentElement.classList.contains('master-auth-locked'))window.HIG?.rememberLesson();});});
function restoreLessonSelection(){
 const [route,id,chapter]=location.hash.slice(1).split('?')[0].split('/');
 if(route===ui.route&&lessonRoutes.has(route))selectLessonRoute(route,id,chapter);
}
function reloadQuestionBank(key,skipRender=false){
  if(key==='master_p2_lucas_v1'){
    stopExamTimer();
    store=stateLoad();
    ui.practice=QuestionHistory.restore(store,'practice');
    ui.exam=QuestionHistory.restore(store,'exam');
  }else if(key==='master_p1_lucas_v4')window.P1?.reload();
  else if(key==='master_cir_lucas_v1')window.CIR?.reload();
  else if(key==='master_clinica_banca_v7')window.BANCA?.reload();
  else if(key==='MASTER_EVIDENCE_UI_v5')window.EVIDENCE?.reload();
  else if(key==='master_p2_hig_v2')window.HIG?.reload();
  else return;
  restoreLessonSelection();
  if(!skipRender&&!document.documentElement.classList.contains('master-auth-locked'))render();
}
window.addEventListener('master-remote-merge',event=>reloadQuestionBank(event.detail?.key,event.detail?.bulkRestore));
window.addEventListener('storage',event=>{
  if(window.MASTER_AUTH_CONFIG?.progressKeys.includes(event.key))reloadQuestionBank(event.key);
});

