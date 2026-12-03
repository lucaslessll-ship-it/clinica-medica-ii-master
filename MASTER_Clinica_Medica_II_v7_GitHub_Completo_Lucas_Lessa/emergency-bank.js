/* Banco de Urgência e Emergência: sessões, simulados e catálogo de provas.
   Compatível com CourseKit, QuestionHistory e store.study sem tocar nas outras disciplinas. */
(function(){
'use strict';
const E=()=>window.Emergency;
const DATA=()=>E()?.ordered(window.EMERGENCY_CONTENT||[])||[];
const ADD=()=>window.UE_BANK_EXTRA||[];
const extraRevision=q=>window.UE_BANK_QUESTION_REVISIONS?.[q.id];
const reviseExtra=q=>{
 const revision=extraRevision(q);
 return revision?{...q,...revision,id:q.id+'-v2',revision:'2'}:q;
};
function decorateExtra(q,m){
 const deep=m?.sections?.[4]||m?.sections?.[2]||m?.sections?.[0];
 return {...q,level:q.editorialLevel??null,stage:m?.stage,
  extra:(q.kind==='prova'?'Adaptação de prova pública; consulte o PDF para o enunciado original. ':'')+
   (deep?.h?deep.h+': ':'')+(Array.isArray(deep?.p)?deep.p.join(' '):'')};
}
const SOURCES=()=>window.UE_BANK_SOURCES||{};
const ORIGINALS=()=>window.UE_BANK_ORIGINALS||[];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MAX=120,ALPHABET='ABCDE',STAGES=['P1','P2'];
const TYPES=['mastery','fixacao','modelo','prova'],LEVELS=[null,1,2,3],STATUSES=['all','new','wrong','correct','favorite'];
const defaultFilter=()=>({types:[...TYPES],levels:[...LEVELS],themes:DATA().map(m=>m.id),stages:[...STAGES],count:20,minutes:60,status:'all'});
let filter=defaultFilter(),view='setup',current=null,scope='',routeState=null;
const kindForRoute=()=>ui.route==='emergency-simulado'?'exam':'practice';
const isBankRoute=route=>route==='emergency-questions'||route==='emergency-simulado';
const countValue=value=>Math.min(MAX,Math.max(1,Math.trunc(Number(value))||20));
const minutesValue=value=>Math.min(300,Math.max(0,Math.trunc(Number(value))||0));
const routeLists={stages:'periodo',themes:'temas',types:'origem',levels:'nivel'};
const levelKey=value=>value===null?'na':String(value);
function encodeFilter(route,criteria){
 const defaults=defaultFilter(),params=new URLSearchParams();
 for(const [key,param] of Object.entries(routeLists)){
  const values=defaults[key].filter(value=>criteria[key].includes(value));
  if(values.length!==defaults[key].length)params.set(param,values.map(levelKey).join(','));
 }
 if(criteria.status!==defaults.status)params.set('historico',criteria.status);
 if(criteria.count!==defaults.count)params.set('quantidade',criteria.count);
 if(route==='emergency-simulado'&&criteria.minutes!==defaults.minutes)params.set('minutos',criteria.minutes);
 return params.toString();
}
function decodeFilter(query){
 const next=defaultFilter(),params=new URLSearchParams(query);
 for(const [key,param] of Object.entries(routeLists)){
  if(!params.has(param))continue;
  const raw=params.get(param),tokens=raw.split(',');
  const values=next[key].filter(value=>tokens.includes(levelKey(value)));
  if(values.length||raw===''&&key!=='stages')next[key]=values;
 }
 if(STATUSES.includes(params.get('historico')))next.status=params.get('historico');
 if(params.has('quantidade'))next.count=countValue(params.get('quantidade'));
 if(params.has('minutos')&&/^\d+$/.test(params.get('minutos')))next.minutes=minutesValue(params.get('minutos'));
 return next;
}
function routeQuery(route){
 if(!isBankRoute(route)){scope='';view='setup';current=null;routeState=null;return '';}
 setup(route);
 const query=encodeFilter(route,filter);
 routeState={route,query};
 return query?'?'+query:'';
}
function readRoute(route,query){
 if(!isBankRoute(route)){routeQuery(route);return;}
 if(routeState?.route===route&&routeState.query===query)return;
 scope=route;
 filter=decodeFilter(query);
 view='setup';
 current=null;
 routeState={route,query};
}
function saveRoute(){
 if(!isBankRoute(scope)||typeof location==='undefined'||location.hash.split('?')[0]!=='#'+scope)return;
 const hash='#'+scope+routeQuery(scope);
 if(location.hash!==hash)window.history.replaceState(window.history.state,'',hash);
}
function renderFocused(id=document.activeElement?.id){
 render();
 if(id)document.getElementById(id)?.focus({preventScroll:true});
}
const activeKey=kind=>kind==='exam'?'activeQuestionExamId':'activeQuestionPracticeId';
const bank=()=>{
 const root=store.study||(store.study={version:1,reviews:{},steps:{}});
 const b=root.ueQuestions||(root.ueQuestions={results:{},questionSessions:[],questionLegacyImported:true,exams:[],version:2});
 b.results=b.results||{};b.questionSessions=b.questionSessions||[];b.exams=b.exams||[];
 return b;
};
const persist=()=>{try{stateSave();}catch(e){console.warn('Falha ao salvar Urgência',e);}};
const title=id=>E()?.titleFor(id)||id;
function fixation(m,q,i){
 return {id:'ue-fix-'+m.id+'-'+i+(q.version?'-v'+q.version:''),t:m.id,stage:m.stage,kind:'fixacao',
  level:q.editorialLevel??null,q:q.q,o:[...q.o],a:q.a,why:q.why,rationales:q.version?q.explanations:undefined,
  sourceUrl:q.sourceUrl,revision:q.version?String(q.version):'base-2026',origin:'Curso Clínica Master',extra:m.sections.find(x=>x.p?.length)?.p?.[0]||''};
}
function pool(){
 const modules=DATA(),byId=new Map(modules.map(m=>[m.id,m]));
 return [
  ...(window.EmergencyMastery?.questions()||[]).map(q=>({...q,stage:byId.get(q.t)?.stage})),
  ...modules.flatMap(m=>m.quiz.map((q,i)=>fixation(m,q,i))),
  ...ADD().map(q=>decorateExtra(reviseExtra(q),byId.get(q.t)))
 ];
}
let catalog;
const questions=()=>catalog||(catalog=pool());
function archivedQuestions(){
 const mastery=window.EmergencyMastery?.archivedQuestions()||[];
 const modules=new Map(DATA().map(module=>[module.id,module]));
 const extras=ADD().filter(q=>extraRevision(q)).map(q=>decorateExtra(q,modules.get(q.t)));
 const fixed=DATA().flatMap(m=>m.quiz.flatMap((q,i)=>q.previousVersion?[fixation(m,q.previousVersion,i)]:[]));
 return [...mastery,...extras,...fixed];
}
let catalogById;
function get(id){
 if(!catalogById)catalogById=new Map([...questions(),...archivedQuestions()].map(q=>[q.id,q]));
 return catalogById.get(id);
}
const totalQuestions=()=>questions().length;
const questionCount=total=>total===1?'1 questão':total+' questões';
const kindLabels={mastery:'Mastery · autoral',fixacao:'Fixação da aula',modelo:'Modelo residência',prova:'Provas reais · adaptadas'};
const randomize=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]];}return b;};
const formatTime=ms=>{let v=Math.max(0,Math.floor(ms/1000));return String(Math.floor(v/60)).padStart(2,'0')+':'+String(v%60).padStart(2,'0');};
const timerActive=run=>!!run&&!run.done&&run.kind==='exam'&&run.minutes>0;
const remain=run=>!run?.deadline?Infinity:run.deadline-Date.now();
function eligible(criteria=filter){
 const b=bank();
 return questions().filter(q=>criteria.types.includes(q.kind)&&criteria.levels.includes(q.level)&&criteria.stages.includes(q.stage)&&
  (criteria.status==='all'||criteria.status==='wrong'&&b.results[q.id]?.correct===false||
   criteria.status==='correct'&&b.results[q.id]?.correct===true||criteria.status==='new'&&!b.results[q.id]||
   criteria.status==='favorite'&&b.favorites?.[q.id]));
}
const filtered=()=>eligible().filter(q=>filter.themes.includes(q.t));
const metrics=()=>{
 const b=bank(),qs=questions(),answered=qs.filter(q=>b.results[q.id]),correct=answered.filter(q=>b.results[q.id].correct);
 return {total:qs.length,answered:answered.length,correct:correct.length,sessions:b.questionSessions.length};
};
function selected(id,button,val,chosen){return '<button type="button" id="'+id+'" class="ue-choice '+(chosen?'active':'')+'" aria-pressed="'+chosen+'" onclick="'+esc(button)+'">'+esc(val)+'</button>';}
function refreshFilters(){
 saveRoute();
 renderFocused();
}
function setFilter(name,value){
 if(name==='count'||name==='minutes'){
  filter[name]=name==='count'?countValue(value):minutesValue(value);
  saveRoute();
  return filter[name];
 }
 if(name==='status'&&STATUSES.includes(value)){
  filter.status=value;
  refreshFilters();
 }
}
function quantity(input){
 setFilter('count',input.value);
 const total=document.getElementById('ue-bank-start-total');
 if(total)total.textContent=questionCount(Math.min(filter.count,filtered().length));
}
function selectStage(value){
 if(!['P1','P2','all'].includes(value))return;
 filter.stages=value==='all'?[...STAGES]:[value];refreshFilters();
}
function allThemes(){filter.themes=DATA().map(x=>x.id);refreshFilters();}
function noThemes(){filter.themes=[];refreshFilters();}
function toggleTheme(id){
 if(!DATA().some(x=>x.id===id))return;
 filter.themes=filter.themes.includes(id)?filter.themes.filter(x=>x!==id):[...filter.themes,id];
 refreshFilters();
}
function toggleValue(key,v){
 if(!['types','levels','stages'].includes(key))return;
 const a=filter[key],value=key==='levels'&&v!==null?Number(v):v;
 filter[key]=a.includes(value)?a.filter(x=>x!==value):[...a,value];
 refreshFilters();
}
function setMode(v){view=v;render();if(v==='setup')goGenerator();}
function favorite(id){if(!get(id))return;const b=bank();const map=b.favorites||(b.favorites={});map[id]=!map[id];persist();renderFocused();}
function active(){
 if(!current)return null;
 return QuestionHistory.restore(bank(),current.kind,current.id);
}
function create(kind,preset){
 if(!['practice','exam'].includes(kind))return;
 scope=kind==='exam'?'emergency-simulado':'emergency-questions';
 const list=preset?.items||filtered();
 if(!list.length){window.toast?.('Selecione filtros com questões disponíveis.');return;}
 const ids=(preset?.items?list:randomize(list).slice(0,filter.count)).map(q=>q.id);
 const now=Date.now(),minutes=kind==='exam'?(preset?.minutes??filter.minutes):0;
 const keys=randomize([0,1,2,3,4]);
 const balanced=preset?.balanced===true;
 const run={kind,ids,step:0,done:kind==='practice'?{}:false,ans:{},flags:{},
 orders:Object.fromEntries(ids.map((id,index)=>{
  const item=get(id),order=randomize(item.o.map((_,i)=>i));
  if(balanced){
   const from=order.indexOf(item.a),to=keys[index%keys.length];
   [order[from],order[to]]=[order[to],order[from]];
  }
  return [id,order];
 })),started:now,minutes,
 deadline:minutes>0?now+minutes*60000:0,filters:JSON.parse(JSON.stringify(filter)),score:0,retestOf:preset?.retestOf};
 QuestionHistory.begin(bank(),'ue',kind,run,preset?.label||(kind==='exam'?'Simulado':'Treino')+' · '+ids.length+' questões');
 current={kind,id:run.sessionId};
 window.QuestionReview?.begin?.('ue',kind==='exam'?'Simulado de Urgência':'Questões de Urgência');
 persist();view='run';navigate(kind==='exam'?'emergency-simulado':'emergency-questions');
}
function ready(id='arritmias'){
 const stage=id==='mastery-p1'?'P1':id==='mastery-p2'?'P2':null;
 const pool=questions().filter(q=>q.kind==='mastery'&&(stage?q.stage===stage:q.t===id));
 const groups=stage?DATA().filter(m=>m.stage===stage).map(m=>randomize(pool.filter(q=>q.t===m.id))):[];
 // Cobertura por assunto antes de repetir tópicos na mesma prova.
 const rounds=Math.max(0,...groups.map(group=>group.length));
 const ordered=Array.from({length:rounds},(_,i)=>groups.map(group=>group[i]).filter(Boolean)).flat();
 const items=stage?randomize(ordered.slice(0,20)):randomize(pool);
 if(items.length)create('exam',{items,balanced:true,minutes:readyMinutes(items.length),label:(stage?stage+' · Revisão':title(id))+' · Simulado Mastery'});
}
const readyMinutes=count=>Math.max(5,Math.ceil(count*1.5));
function readyOptions(){
 const counts={};
 for(const q of questions())if(q.kind==='mastery')counts[q.t]=(counts[q.t]||0)+1;
 const modules=DATA().filter(m=>counts[m.id]);if(!modules.length)return '';
 const preferred=filter.themes.length===1&&counts[filter.themes[0]]?filter.themes[0]:filter.stages.length===1?'mastery-'+filter.stages[0].toLowerCase():'arritmias';
 const ordered=[...modules.filter(m=>m.stage==='P2'),...modules.filter(m=>m.stage==='P1')];
 return '<div class="ue-ready-exam"><label>Tema do simulado pronto<select id="ue-ready-theme">'+['P2','P1'].filter(stage=>modules.filter(m=>m.stage===stage).reduce((total,m)=>total+counts[m.id],0)>=20).map(stage=>'<option value="mastery-'+stage.toLowerCase()+'" '+(preferred==='mastery-'+stage.toLowerCase()?'selected':'')+'>'+stage+' · Revisão multitemática · 20 questões · 30 min</option>').join('')+ordered.map(m=>
  '<option value="'+esc(m.id)+'" '+(m.id===preferred?'selected':'')+'>'+esc(title(m.id))+' · '+m.stage+' · '+counts[m.id]+' questões · '+readyMinutes(counts[m.id])+' min</option>'
 ).join('')+'</select></label><button class="btn primary" onclick="UEQuestions.ready(document.getElementById(\'ue-ready-theme\').value)">Iniciar simulado pronto</button></div>';
}
function retest(id){
 const q=get(id);if(!q||q.kind!=='mastery')return;
 const candidates=questions().filter(x=>x.t===q.t&&x.chapter===q.chapter&&x.kind==='mastery'&&x.id!==id);
 const results=bank().results;
 candidates.sort((a,b)=>Number(!!results[a.id])-Number(!!results[b.id]));
 const alternate=candidates[0];
 if(alternate)create('practice',{items:[alternate],retestOf:id,label:'Reteste · '+title(q.t)});
 else{
  window.EmergencyMastery?.openConcept(q.t,q.chapter,'q:'+id);
 }
}
function flag(){
 const r=active();if(!r||r.kind!=='exam'||r.done)return;
 const flags=r.flags||(r.flags={}),id=r.ids[r.step];flags[id]=!flags[id];
 QuestionHistory.touch(bank(),r.kind,r);persist();renderFocused();
}
function jump(i){
 const r=active();if(!r||!r.ids?.length)return;
 r.step=Math.max(0,Math.min(r.ids.length-1,Number(i)||0));
 QuestionHistory.touch(bank(),r.kind,r,r.done===true);persist();render();
 document.getElementById('ue-question-title')?.focus({preventScroll:true});
}
function saveResult(q,chosen,ok,confidence=null){
 const b=bank(),before=b.results[q.id];b.results[q.id]={answer:chosen,correct:ok,at:new Date().toISOString(),
  attempts:(before?.attempts||0)+1,revision:q.revision,kind:q.kind,topic:q.t,level:q.level,confidence};
}
function answer(choice){
 const r=active();if(!r||r.done===true)return;
 const id=r.ids[r.step],q=get(id);if(!q||!Number.isInteger(choice)||choice<0||choice>=q.o.length)return;
 if(r.kind==='practice'){
  if(r.done[id])return;
  const ok=choice===q.a,confidence=document.getElementById('ue-answer-confidence')?.value||null;
  r.done[id]={chosen:choice,ok,confidence,answeredAt:new Date().toISOString(),order:r.orders[id]};
  saveResult(q,choice,ok,confidence);
  if(q.kind==='mastery')window.EmergencyMastery?.recordQuestion(q,ok,r.retestOf?'q:'+r.retestOf:undefined);
  window.QNav?.registrar?.('ue',q.id,ok,{tid:q.t,tema:title(q.t),q:q.q});
 }else{
  if(timerActive(r)&&remain(r)<=0){finish(false,true);return;}
  r.ans[id]=choice;
 }
 QuestionHistory.touch(bank(),r.kind,r);persist();renderFocused(r.kind==='practice'?'ue-bank-feedback':undefined);
}
function finish(confirmUnanswered=true,expired=false){
 const r=active();if(!r||r.done===true)return;
 if(r.kind==='practice'){
  QuestionHistory.touch(bank(),'practice',r,true);
  current=null;view='setup';persist();render();return;
 }
 const n=Object.keys(r.ans).length;
 if(confirmUnanswered&&n<r.ids.length&&!window.confirm('Há '+(r.ids.length-n)+' questões sem resposta. Finalizar e corrigir?'))return;
 r.done=true;r.finishedAt=Date.now();
 r.score=0;
 for(const id of r.ids){
  const q=get(id);if(!q||r.ans[id]===undefined)continue;
  const ok=r.ans[id]===q.a;r.score+=Number(ok);
  saveResult(q,r.ans[id],ok);
  if(q.kind==='mastery')window.EmergencyMastery?.recordQuestion(q,ok);
  window.QNav?.registrar?.('ue',q.id,ok,{tid:q.t,tema:title(q.t),q:q.q});
 }
 bank().exams.push({at:new Date().toISOString(),score:r.score,total:r.ids.length,id:r.sessionId,minutes:r.minutes,expired});
 QuestionHistory.touch(bank(),'exam',r,true);
 persist();renderFocused('ue-bank-feedback');
}
function resume(id){
 const b=bank(),session=b.questionSessions.find(x=>x.id===id);if(!session)return;
 if(session.kind==='legacy'){window.toast?.('Sessão legada disponível no histórico, sem prova em andamento.');return;}
 const r=QuestionHistory.restore(b,session.kind,id);
 if(!r)return;
 current={kind:session.kind,id};view='run';scope=session.kind==='exam'?'emergency-simulado':'emergency-questions';
 const savedFilters=r.filters;
 if(savedFilters&&['types','levels','themes','stages'].every(key=>Array.isArray(savedFilters[key]))){
  filter={...defaultFilter(),...savedFilters};
 }else filter=defaultFilter();
 b[activeKey(session.kind)]=id;
 persist();navigate(session.kind==='exam'?'emergency-simulado':'emergency-questions');
}
function clearQuestionHistory(){
 if(!window.confirm('Limpar TODO o histórico de questões de Urgência e Emergência? As aulas, notas e resultados de outras disciplinas serão preservados.'))return;
 const b=bank();QuestionHistory.clear(b,'ue');
 b.exams=[];current=null;view='setup';persist();render();
}
function history(){return window.QuestionHistory?QuestionHistory.panel(bank(),'ue','UEQuestions',false):'';}
function externalSources(){
 const files=SOURCES(),filtered=ORIGINALS().filter(x=>filter.themes.includes(x.theme)&&filter.stages.includes(DATA().find(m=>m.id===x.theme)?.stage)),total=filtered.length;
 return '<section class="card pad ue-bank-originals"><div class="ue-bank-heading"><div><span class="kicker">CADERNOS OFICIAIS CONFERIDOS</span><h2>Questões reais de provas</h2><p>Índice por tema com banca, ano e número da questão. Clique para ler o enunciado <b>original</b> no PDF. Não foram republicados integralmente os enunciados das bancas nem inventados gabaritos oficiais.</p></div><strong>'+total+' localizadas</strong></div><div class="ue-bank-source-grid">'+filtered.map(v=>{
  const s=files[v.source];
  return '<a class="ue-bank-source" target="_blank" rel="noopener noreferrer" href="'+esc(v.link)+'"><small>'+esc(s.label)+' · Q'+v.number+'</small><strong>'+esc(v.subject)+'</strong><span>'+esc(title(v.theme))+' · abrir no PDF ↗</span>'+(v.key?'<span>Gabarito publicado: <b>'+esc(v.key)+'</b></span>':'')+'</a>';
 }).join('')+'</div><p class="subtle">ENARE 2021/2022: o endereço original não pôde ser conferido; <a target="_blank" rel="noopener noreferrer" href="'+esc(files.enare.url)+'">consulte o índice oficial</a>. Apenas itens verificados aparecem nesta seleção.</p></section>';
}
function progressDots(r){
 const answerFor=id=>r.kind==='exam'?r.ans[id]:(r.done[id]?.chosen);
 return '<div class="ue-bank-dots" aria-label="Navegação entre questões">'+r.ids.map((id,i)=>{
 const a=answerFor(id),answered=Number.isInteger(a),q=get(id),ok=answered&&(r.kind==='practice'||r.done===true)?a===q?.a:null;
 let cls=ok===true?'right':ok===false?'wrong':answered?'answered':'pending';
 const status=ok===true?'correta':ok===false?'incorreta':answered?'respondida':'pendente';
 return '<button type="button" class="ue-bank-dot '+cls+' '+(i===r.step?'current':'')+'" aria-label="Questão '+(i+1)+(', '+status+(r.flags?.[id]?', marcada para revisão':''))+'" aria-current="'+(i===r.step?'step':'false')+'" onclick="UEQuestions.jump('+i+')">'+(i+1)+(r.flags?.[id]?' <span aria-hidden="true">⚑</span>':'')+'</button>';
 }).join('')+'</div>';
}
function details(q,answer,show){
 if(!show)return '';
 const ok=answer===q.a,explanation=esc(q.why||'');
 const feedback='<div id="ue-bank-feedback" tabindex="-1" class="ue-bank-feedback '+(ok?'right':'wrong')+'">';
 if(q.kind==='mastery'&&q.rationales)return feedback+'<strong>'+(ok?'Você acertou.':answer===undefined?'Questão sem resposta.':'Você errou.')+'</strong><p>Gabarito: '+esc(q.o[q.a])+'</p></div>'+window.EmergencyMastery.explanation(q);
 const source=q.sourceLink?'<p><a href="'+esc(q.sourceLink)+'" target="_blank" rel="noopener noreferrer">Abrir questão original no PDF ↗</a>'+(q.verifiedKey?' · Gabarito publicado da original: <b>'+esc(q.verifiedKey)+'</b>':'')+'</p>':'';
 const clinicalSource=q.sourceUrl?'<p><a href="'+esc(q.sourceUrl)+'" target="_blank" rel="noopener noreferrer">Abrir referência clínica desta decisão ↗</a></p>':'';
 const addition=q.extra?'<details class="ue-bank-deep"><summary>Aprofundamento resumido</summary><p>'+esc(q.extra)+'</p><button class="btn secondary" onclick="Emergency.openLesson('+esc(JSON.stringify(q.t))+')">Estudar aula completa →</button></details>':'';
 return feedback+'<strong>'+(ok?'Resposta correta.':'Revise esta questão.')+'</strong><p>Gabarito: <b>'+esc(q.o[q.a])+'</b></p><p>'+explanation+'</p>'+source+clinicalSource+addition+'</div>';
}
function sessionView(){
 const r=active();if(!r){view='setup';return setupView();}
 const id=r.ids[r.step],q=get(id);if(!q)return '<section class="card pad">Questão antiga não encontrada. Volte ao banco e inicie uma nova sessão.</section>';
 const answer=r.kind==='exam'?r.ans[id]:(r.done[id]?.chosen),show=r.kind==='practice'?!!r.done[id]:!!r.done;
 const answered=r.kind==='exam'?Object.keys(r.ans).length:Object.keys(r.done).length;
 const submitted=r.kind==='exam'&&r.done;
 return '<section class="emergency-page ue-bank-page ue-master" '+(r.kind==='exam'&&!submitted?'data-posology-suppressed':'')+'><nav class="pocus-crumb"><button class="btn" onclick="UEQuestions.setMode(\'setup\')">← Configurações</button><span>'+(r.kind==='exam'?'Simulado':'Treino')+' · '+answered+'/'+r.ids.length+' respondidas</span></nav>'+
 '<div class="ue-bank-heading"><div><span class="kicker">'+(r.kind==='exam'?'MODO PROVA':'ESTUDO COM FEEDBACK')+'</span><h1>'+(r.done===true?'Correção do simulado':'Questão '+(r.step+1)+' de '+r.ids.length)+'</h1><p>'+(submitted?'Resultado: '+r.score+' / '+r.ids.length+' acertos':'Respostas registradas automaticamente após cada seleção.')+'</p></div>'+
 (r.kind==='exam'&&r.minutes>0?'<div class="ue-bank-clock" aria-live="off"><span>Tempo restante</span><strong id="ue-bank-timer">'+(submitted?'Finalizado':formatTime(remain(r)))+'</strong></div>':'')+'</div>'+
 progressDots(r)+'<article class="card pad ue-bank-question"><div class="ue-bank-meta"><span>'+esc(title(q.t))+'</span><span>'+esc(kindLabels[q.kind])+'</span><span>'+(q.level?'N'+q.level:'Nível não auditado')+'</span><button type="button" id="ue-bank-favorite" class="btn ghost" aria-pressed="'+!!bank().favorites?.[id]+'" onclick="UEQuestions.favorite(\''+esc(id)+'\')">'+(bank().favorites?.[id]?'★ Favorita':'☆ Favoritar')+'</button></div>'+
 '<h2 tabindex="-1" id="ue-question-title">'+esc(q.q)+'</h2>'+(q.sourceLink?'<p class="ue-bank-provenance">Adaptação didática, não transcrição literal. <a href="'+esc(q.sourceLink)+'" target="_blank" rel="noopener noreferrer">Ver a questão original no PDF ↗</a></p>':'')+
 (!show&&r.kind==='practice'&&q.kind==='mastery'?'<label class="ue-answer-confidence">Confiança antes de responder <select id="ue-answer-confidence"><option value="">Escolher (opcional)</option><option value="seguro">Tenho segurança</option><option value="duvida">Tenho dúvida</option><option value="tentativa">Vou tentar</option></select></label>':'')+
 '<div class="ue-bank-options">'+r.orders[id].map((orig,i)=>{
  const correct=show&&orig===q.a,wrong=show&&orig!==q.a;
  const letter=ALPHABET[i],picked=answer===orig;
  const content='<b>'+letter+'</b><span>'+esc(q.o[orig])+(show?'<small class="ue-option-verdict">'+(correct?'Correta':'Incorreta')+(picked?' · Sua resposta':'')+'</small>':'')+'</span>';
  const cls='ue-bank-option '+(picked?'picked ':'')+(correct?'right ':wrong?'wrong ':'');
  return show?'<div class="'+cls+'">'+content+(q.rationales?'<p class="ue-option-why">'+esc(q.rationales[orig])+'</p>':'')+'</div>':
   '<button type="button" id="ue-bank-option-'+orig+'" class="'+cls+'" aria-pressed="'+picked+'" onclick="UEQuestions.answer('+orig+')">'+content+'</button>';
 }).join('')+'</div>'+
 details(q,answer,show)+'<div class="ue-bank-actions"><button class="btn" onclick="UEQuestions.jump('+(r.step-1)+')" '+(r.step===0?'disabled':'')+'>← Anterior</button>'+
 '<button class="btn primary" onclick="UEQuestions.jump('+(r.step+1)+')" '+(r.step===r.ids.length-1?'disabled':'')+'>Próxima →</button>'+
 (r.kind==='exam'&&!r.done?'<button class="btn secondary" id="ue-bank-flag" aria-pressed="'+!!r.flags?.[id]+'" onclick="UEQuestions.flag()">'+(r.flags?.[id]?'Remover marcação':'Marcar para revisão')+'</button><button class="btn secondary" onclick="UEQuestions.finish()">Entregar simulado</button>':r.kind==='practice'?'<button class="btn secondary" onclick="UEQuestions.finish(false)">Encerrar treino</button>':'')+'</div></article>'+
 (submitted?summary(r):'')+history()+'</section>';
}
function refazerErros(){
 const run=active();if(!run?.done||run.kind!=='exam')return;
 const items=run.ids.map(get).filter(q=>q&&run.ans[q.id]!==undefined&&run.ans[q.id]!==q.a);
 if(items.length)create('practice',{items,label:'Revisão dos erros do simulado'});
}
function summary(r){
 const buckets={};
 for(const id of r.ids){
  const q=get(id);if(!q)continue;
  const key=q.competency||title(q.t),b=buckets[key]||(buckets[key]=[0,0]);b[1]++;b[0]+=Number(r.ans[id]===q.a);
 }
 const topic=get(r.ids[0])?.t;
 const singleTopic=r.ids.every(id=>get(id)?.t===topic&&get(id)?.kind==='mastery');
 const target=singleTopic?window.EmergencyMastery?.target(topic):null;
 const wrong=r.ids.filter(id=>r.ans[id]!==undefined&&r.ans[id]!==get(id)?.a);
 return '<div class="card pad ue-bank-summary"><h2>Seu desempenho</h2><p><strong>'+r.score+' de '+r.ids.length+'</strong> acertos ('+Math.round(r.score/r.ids.length*100)+ '%).'+(target?' Meta: '+target+'%.':'')+'</p>'+
 '<ul>'+Object.entries(buckets).map(([label,[correct,total]])=>'<li>'+esc(label)+' · '+correct+' / '+total+'</li>').join('')+'</ul>'+
 (wrong.length?'<p>Questões erradas: '+wrong.map(id=>r.ids.indexOf(id)+1).join(', ')+'.</p><button class="btn secondary" onclick="UEQuestions.refazerErros()">Refazer só os erros</button>':'')+
 '<button class="btn primary" onclick="UEQuestions.setMode(\'setup\')">Gerar novo simulado</button></div>';
}
function setupView(){
 const s=metrics(),available=filtered(),expected=kindForRoute(),exam=expected==='exam';
 const b=bank(),session=b.questionSessions.find(item=>item.id===b[activeKey(expected)]&&item.status==='active');
 const group=(name,label,values,fn)=>'<div class="ue-bank-filter-group" role="group" aria-labelledby="ue-bank-label-'+name+'"><strong id="ue-bank-label-'+name+'">'+label+'</strong><div class="ue-bank-choices">'+values.map(([value,text])=>selected('ue-bank-'+name+'-'+value,fn+'('+JSON.stringify(value)+')',text,filter[name].includes(value))).join('')+'</div></div>';
 const groupCount=(key,value)=>eligible({...filter,[key]:[value]}).filter(q=>filter.themes.includes(q.t)).length;
 const types=Object.entries(kindLabels).map(([key,label])=>[key,label+' · '+groupCount('types',key)]);
 const levels=[[1,'N1 · Essencial'],[2,'N2 · Aplicação'],[3,'N3 · Decisão'],[null,'Não auditada']].map(([key,label])=>[key,label+' · '+groupCount('levels',key)]);
 const selectedStage=filter.stages.length===2?'all':filter.stages[0];
 const shown=DATA().filter(m=>filter.stages.includes(m.stage));
 const legacy=store.study?.ueExam?.active;
 const countByTheme={};for(const q of eligible())countByTheme[q.t]=(countByTheme[q.t]||0)+1;
 return '<section class="emergency-page ue-bank-page ue-master"><header class="ue-master-hero"><span class="kicker">URGÊNCIA E EMERGÊNCIA</span><h1>'+(exam?'Simulados':'Exercícios')+'</h1><p>'+(exam?'Escolha uma prova pronta ou gere um simulado com seus filtros. O gabarito aparece após a entrega.':'Responda uma questão por vez e veja a correção em seguida.')+'</p>'+
 (exam||session?'<div class="ue-master-actions">'+
  (exam?'<button type="button" class="btn secondary" onclick="UEQuestions.goGenerator()">Gerar simulado</button>':'')+
  (session?'<button class="btn primary" onclick="UEQuestions.openQuestionSession(\''+esc(session.id)+'\')">Retomar '+(exam?'simulado':'treino')+'</button>':'')+'</div>':'')+'</header>'+
 (exam?'<section class="ue-master-block"><header><div><h2>Simulados prontos</h2></div></header>'+
 readyOptions()+
 (legacy?'<p><button class="btn secondary" onclick="Emergency.startExam(true)">Abrir sessão P2 anterior</button></p>':'')+'</section>':'')+
 '<div class="ue-bank-stats"><div><strong>'+s.total+'</strong><span>Questões avaliáveis</span></div><div><strong>'+s.answered+'</strong><span>Respondidas</span></div><div><strong>'+s.correct+'</strong><span>Acertos</span></div><div><strong>'+s.sessions+'</strong><span>Sessões</span></div></div>'+
 '<section class="card pad ue-bank-config" id="ue-bank-config"><div class="ue-bank-heading"><div><h2 tabindex="-1">'+(exam?'Gerar simulado':'Montar treino')+'</h2><p>Filtre por prova, tema, origem, nível e histórico.</p></div><span role="status">'+questionCount(available.length)+(available.length===1?' disponível':' disponíveis')+'</span></div>'+
 '<div class="ue-bank-filter-group" role="group" aria-labelledby="ue-bank-label-period"><strong id="ue-bank-label-period">Período</strong><div class="ue-bank-choices">'+[['P1','P1'],['P2','P2'],['all','Cumulativa']].map(([key,label])=>selected('ue-bank-period-'+key,'UEQuestions.selectStage('+JSON.stringify(key)+')',label,selectedStage===key)).join('')+'</div></div>'+
 group('types','Origem das questões',types,'UEQuestions.toggleType')+
 group('levels','Dificuldade editorial',levels,'UEQuestions.toggleLevel')+
 '<div class="ue-bank-filter-group" role="group" aria-labelledby="ue-bank-label-themes"><div class="ue-bank-heading"><strong id="ue-bank-label-themes">Temas ('+shown.filter(m=>filter.themes.includes(m.id)).length+' de '+shown.length+')</strong><div class="btn-row"><button id="ue-bank-all-themes" type="button" class="btn ghost" onclick="UEQuestions.allThemes()">Todos</button><button id="ue-bank-no-themes" type="button" class="btn ghost" onclick="UEQuestions.noThemes()">Nenhum</button></div></div><div class="ue-bank-themes">'+shown.map(m=>'<label><input id="ue-bank-theme-'+esc(m.id)+'" type="checkbox" '+(filter.themes.includes(m.id)?'checked':'')+' onchange="UEQuestions.toggleTheme(\''+m.id+'\')"><span>'+esc(title(m.id))+' <strong>· '+(countByTheme[m.id]||0)+'</strong></span></label>').join('')+'</div></div>'+
 '<div class="ue-bank-filter-group" role="group" aria-labelledby="ue-bank-label-status"><strong id="ue-bank-label-status">Histórico</strong><div class="ue-bank-choices">'+[['all','Todas'],['new','Inéditas'],['wrong','Erradas'],['correct','Acertadas'],['favorite','Favoritas']].map(([key,label])=>selected('ue-bank-status-'+key,'UEQuestions.setFilter("status",'+JSON.stringify(key)+')',label,filter.status===key)).join('')+'</div></div>'+
 '<form novalidate onsubmit="event.preventDefault();UEQuestions.create(\''+expected+'\')"><div class="ue-bank-parameters"><label>Quantidade de questões<input type="number" min="1" max="'+MAX+'" value="'+filter.count+'" oninput="UEQuestions.quantity(this)" onchange="this.value=UEQuestions.setFilter(\'count\',this.value)"></label>'+
 (exam?'<label>Tempo do simulado (min; 0 = sem limite)<input type="number" min="0" max="300" value="'+filter.minutes+'" oninput="UEQuestions.setFilter(\'minutes\',this.value)" onchange="this.value=UEQuestions.setFilter(\'minutes\',this.value)"></label>':'')+'</div>'+
 '<div class="ue-bank-buttons"><button type="submit" class="btn primary" '+(!available.length?'disabled':'')+'>'+(exam?'Gerar simulado':'Iniciar exercícios')+' · <span id="ue-bank-start-total">'+questionCount(Math.min(filter.count,available.length))+'</span></button></div></form></section>'+
 history()+externalSources()+'</section>';
}
function goGenerator(){
 const config=document.getElementById('ue-bank-config');
 config?.scrollIntoView({block:'start'});
 config?.querySelector('h2')?.focus({preventScroll:true});
}
function page(){
 setup(ui.route);
 if(view==='run'&&(!current||current.kind!==kindForRoute())){current=null;view='setup';}
 return view==='run'?sessionView():setupView();
}
function open(route,id){
 filter=defaultFilter();
 if(id&&DATA().some(m=>m.id===id)){
  const theme=DATA().find(m=>m.id===id);
  filter.themes=[id];filter.stages=[theme.stage];
  if(questions().some(q=>q.t===id&&q.kind==='mastery'))filter.types=['mastery'];
 }
 view='setup';current=null;scope=route;navigate(route);
}
const openExam=id=>open('emergency-simulado',id);
const openQuestions=id=>open('emergency-questions',id);
function setup(route){
 if(scope!==route){filter=defaultFilter();scope=route;}
}
const exposed={page,openExam,openQuestions,readRoute,routeQuery,create,answer,jump,finish,setMode,setFilter,quantity,allThemes,noThemes,toggleTheme,selectStage,ready,goGenerator,favorite,flag,retest,refazerErros,
 toggleType:v=>toggleValue('types',v),toggleStage:v=>toggleValue('stages',v),toggleLevel:v=>toggleValue('levels',v),
 openQuestionSession:resume,clearQuestionHistory,metrics,pool,archivedQuestions,filtered,totalQuestions,originals:ORIGINALS,history};
window.UEQuestions=exposed;
window.addEventListener?.('master-auth-ended',()=>{filter=defaultFilter();view='setup';current=null;scope='';routeState=null;});
setInterval(()=>{if(typeof ui==='undefined'||ui.route!=='emergency-simulado')return;const r=active();if(!timerActive(r))return;const ms=remain(r),el=document.getElementById('ue-bank-timer');if(el)el.textContent=formatTime(ms);if(ms<=0)finish(false,true);},1000);
})();
