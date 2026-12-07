/* MASTER · Cirurgia. Módulo próprio, com progresso separado da Clínica Médica.
   Questões autorais ficam em cir_questions.js. O banco privado de questões fica no Supabase
   (tabela cir_bank) e só é entregue à conta autorizada; nada dele vive no repositório. */
const CIR=(()=>{
'use strict';
const data=window.MASTER_CIR_DATA,topics=data.topics;
let ownSource,ownQuestions=[];
function authorQuestions(){
 const source=window.MASTER_CIR_QUESTIONS;
 if(source!==ownSource){ownSource=source;ownQuestions=(source||[]).map(q=>({...q,src:'Autoral',shuffle:true}));}
 return ownQuestions;
}
const KEY='master_cir_lucas_v1',LADDER=[1,3,7,14,30]; // Chave de armazenamento preservada.
const def=()=>({completed:{},doneAt:{},results:{},notes:{},lastTopic:'ciraa',lastChapter:0,exams:[],questionSessions:[]});
function load(){try{const o=JSON.parse(localStorage.getItem(KEY));if(o&&typeof o==='object')return {...def(),...o};}catch(e){}return def();}
let state=load(),bank=[],bankStatus='idle',sel=state.lastTopic,chap=state.lastChapter||0,practice=null,exam=null,tick=null;
let filt={t:'all',src:'all',mode:'all'};
function save(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch{/* Mantém a sessão em memória. */}}
const esc=s=>escapeHtml(String(s??'')),ph=s=>esc(s).replace(/\n/g,'<br>');
const topic=id=>topics.find(t=>t.id===id)||topics[0];
/* Seleção editorial sem migração destrutiva: usuários que responderam
   continuam no item original; sessões em andamento e encerradas resolvem
   o ID original mesmo quando o banco padrão já oferece a nova versão. */
const originalPool=()=>authorQuestions().concat(bank);
function planQuestions(){
 const index=window.CIR_QUESTION_INDEX;
 if(!index||window.MASTER_CIR_QUESTIONS&&quality())return pool().filter(q=>!q.bank);
 const answered=answeredFamilies();
 return index.map(([id,t,revised])=>({id:revised&&!answered.has(id)?revised:id,t}));
}
const quality=()=>window.CIR_QUALITY_V2;
function familyId(q){return q?.originalId||q?.id;}
function makeV2(base){
 const config=quality(),draft=config?.items?.[base.id];
 if(!draft)return null;
 if(!Array.isArray(draft.o)||draft.o.length!==base.o.length||new Set(draft.o).size!==draft.o.length)return null;
 const id=base.id+config.suffix;
 return {...base,...draft,id,originalId:base.id,revision:config.version,
  src:'Reformulada · padrão FMP',qualityLevel:draft.level||null,
  originalSource:base.src,legacyRevision:base.revision};
}
function answeredFamilies(){
 const answered=new Set(Object.keys(state.results||{}));
 // Inclui respostas ainda não entregues em provas ativas e respostas de sessões anteriores.
 for(const entry of state.questionSessions||[]){
  const run=entry.run||{};
  for(const id of Object.keys(run.done&&typeof run.done==='object'?run.done:{}))answered.add(id);
  for(const id of Object.keys(run.ans||{}))answered.add(id);
 }
 return answered;
}
const pool=()=>{
 const answered=answeredFamilies();
 return originalPool().map(base=>{
  const revised=makeV2(base);
  return revised&&!answered.has(base.id)?revised:base;
 });
};
function byId(id){
 const visible=pool().find(q=>q.id===id);
 if(visible)return visible;
 const suffix=quality()?.suffix||'@fmp2';
 if(id.endsWith(suffix)){
   const old=originalPool().find(q=>q.id===id.slice(0,-suffix.length));
   return old?makeV2(old):undefined;
 }
 // Consulta de IDs históricos: nunca resolve uma prova antiga com um gabarito novo.
 return originalPool().find(q=>q.id===id);
}
const isCurrent=(q,r=state.results[q.id])=>!!r&&(!q.revision||r.revision===q.revision);
const nLessons=topics.reduce((n,t)=>n+t.chapters.length,0);
const done=(t,i)=>!!state.completed[t+'_'+i];
function isDue(id){const r=state.results[id];return !!r&&!r.correct&&!!r.next&&Date.parse(r.next)<=Date.now();}
function stats(tid){const qs=pool().filter(q=>tid==='all'||q.t===tid),ans=qs.filter(q=>state.results[q.id]),ok=ans.filter(q=>state.results[q.id].correct);return {total:qs.length,answered:ans.length,right:ok.length,pct:ans.length?Math.round(ok.length/ans.length*100):0};}
function lessonPct(t){return Math.round(t.chapters.filter((_,i)=>done(t.id,i)).length/t.chapters.length*100);}
function daysTo(iso){return Math.ceil((Date.parse(iso)-Date.now())/86400000);}
function sec(title,html,extra=''){return `<section class="section-spaced"><div class="section-header"><h2 class="section-title">${title}</h2>${extra}</div>${html}</section>`;}
function dayKey(date=new Date()){return CirPlan.dayKey(date);}

function studyPlan(now=new Date()){const key=CirPlan.dayKey(now),activity={...(state.plan?.days||{})},day=activity[key]||{};activity[key]={...day,lessons:[...new Set([...(day.lessons||[]),...Object.keys(state.doneAt||{}).filter(id=>state.doneAt[id]===key)])]};return CirPlan.build({topics,completed:state.completed,questions:planQuestions(),results:state.results,activity,now});}
function planActivity(){if(!state.plan||typeof state.plan!=='object')state.plan={version:1,days:{}};state.plan.days=state.plan.days||{};const key=CirPlan.dayKey(new Date());return state.plan.days[key]||(state.plan.days[key]={lessons:[],questions:[]});}
function openPlannedLesson(){const next=studyPlan().next;if(next)openTopic(next.topic,next.index);}
function startPlannedQuestions(){const ids=studyPlan().days[0]?.questions||[];if(ids.length)return startPractice({t:'all',src:'own',mode:'all',ids});}
function planPanel(){
 const todayKey=CirPlan.dayKey(new Date());
 if(todayKey<CirPlan.firstDay||todayKey>CirPlan.examDay)return '';
 const plan=studyPlan();if(!plan.active)return '';
 const today=plan.days[0],format=key=>{const [year,month,day]=key.split('-');return day+'/'+month;};
 const dayRows=plan.days.map(day=>`<li data-plan-date="${day.date}"><details><summary>${format(day.date)}: ${day.review?'revisão e simulado':day.lessons.length+' aulas pendentes e '+day.questions.length+' questões novas'}</summary>${day.review?'<p>Rever erros e assuntos de maior dificuldade. Fazer um simulado e conferir os comentários.</p>':`<p>${day.completedLessons} aulas concluídas neste dia; ${day.completedQuestions} questões novas respondidas neste dia.</p><ul>${day.lessons.map(lesson=>`<li><button class="btn ghost" type="button" onclick="CIR.openTopic('${lesson.topic}',${lesson.index})">${esc(lesson.topicTitle)}: ${esc(lesson.title)}</button></li>`).join('')}</ul>`}</details></li>`).join('');
 return `<section class="cir-study-plan" aria-labelledby="cir-plan-title"><span class="overview-label">ATÉ A PROVA ESCRITA</span><h3 id="cir-plan-title">Cirurgia: o que estudar hoje</h3>${today.review?`<p>19/11: revisão final e simulado. ${plan.pendingLessons?plan.pendingLessons+' aulas ainda pendentes no acervo.':''}</p><div class="btn-row"><button class="btn primary" type="button" onclick="CIR.go('cirexam')">Abrir simulado de Cirurgia</button><button class="btn" type="button" onclick="CIR.startPractice({t:'all',src:'all',mode:'wrong'})">Revisar erros</button></div>`:`<p><strong>${today.lessons.length} aulas</strong> e <strong>${today.questions.length} questões novas</strong> pendentes para hoje. Peso 5 primeiro.</p><p class="cir-plan-credit">Registrado no plano hoje: ${today.completedLessons} aulas e ${today.completedQuestions} questões novas.</p>${plan.next?`<p class="cir-plan-next">Próxima: ${esc(plan.next.title)}</p><button class="btn primary cir-next-lesson" type="button" onclick="CIR.openPlannedLesson()">Abrir próxima aula pendente</button>`:'<p>Tarefa de aulas do dia concluída. Você pode revisar ou adiantar o cronograma.</p>'}${today.questions.length?'<button class="btn secondary" type="button" onclick="CIR.startPlannedQuestions()">Treinar questões de hoje</button>':''}`}
 <details class="cir-plan-calendar"><summary>Ver plano diário até 19/11</summary><p>O plano usa as ${plan.totalLessons} aulas e as ${plan.totalQuestions} questões autorais. As pendências são redistribuídas pelos dias restantes. As conclusões de hoje contam para a tarefa do dia. O último dia fica reservado para revisão e simulado.</p><ol>${dayRows}</ol></details></section>`;
}
function plan(now=new Date()){
 const value=studyPlan(now);if(!value.active)return null;
 const item=lesson=>({t:topic(lesson.topic),i:lesson.index,name:lesson.title});
 const pending=[...topics].sort((a,b)=>b.priority-a.priority).flatMap(t=>t.chapters.map((c,i)=>({t,i,name:c.name})).filter(x=>!done(x.t.id,x.i))),today=value.days[0];
 return {...value,pending,doneToday:value.completedToday,target:today.lessons.length+value.completedToday,left:today.lessons.length,today:today.lessons.map(item),next:value.next?item(value.next):null,review:today.review,daysLeft:value.days.length-1};
}
function planSection(){const html=planPanel();return html?sec('Plano até a prova escrita',html):'';}
function homeCard(){const html=planPanel();return html?'<div class="dash-cir">'+html+'</div>':'';}
/* Desempenho por tema, do pior para o melhor. Menos de 5 respostas: sem percentual. */
function performance(){
 const rows=topics.map(t=>({t,s:stats(t.id)})),known=rows.filter(r=>r.s.answered>=5).sort((a,b)=>a.s.pct-b.s.pct),few=rows.filter(r=>r.s.answered<5);
 const row=(r,ok)=>`<li class="cir-perf-row"><span class="cir-perf-name">${esc(r.t.title)}</span><span class="cir-perf-bar" aria-hidden="true"><span style="width:${ok?r.s.pct:0}%" class="${ok?(r.s.pct<60?'bad':r.s.pct<80?'mid':'good'):''}"></span></span><span class="cir-perf-num">${ok?r.s.pct+'% · '+r.s.answered+' resp.':r.s.answered+' respondidas · poucos dados'}</span><button type="button" class="btn" onclick="CIR.startPractice({t:'${r.t.id}',src:'all',mode:'all'})" aria-label="Treinar este tema: ${esc(r.t.title)}">Treinar este tema</button></li>`;
 return sec('Seu desempenho por tema',`<ul class="card pad cir-perf">${known.map(r=>row(r,true)).join('')}${few.map(r=>row(r,false)).join('')}</ul>`,`<span class="subtle small">Do pior para o melhor</span>`);
}

/* Banco privado */
let bankOwner=null,bankRequest=null;
function clearBank(){
 bank=[];
 bankOwner=null;
 bankRequest=null;
 bankStatus='signed-out';
}
function loadBank(){
 const auth=window.MASTER_AUTH,client=auth?.client?.(),user=auth?.user?.();
 if(!client||!user){clearBank();return Promise.resolve();}
 if(bankRequest?.owner===user.id)return bankRequest.promise;
 if(bankOwner!==user.id){bank=[];bankOwner=user.id;}
 const request={owner:user.id};
 const current=()=>bankRequest===request&&window.MASTER_AUTH?.user?.()?.id===request.owner;
 bankRequest=request;
 bankStatus='loading';
 request.promise=(async()=>{
  try{
   let rows=[],from=0;
   for(;;){
    const {data:part,error}=await client.from('cir_bank').select('id,topic,source,year,stem,options,answer,comment,image_url').order('id').range(from,from+999);
    if(!current())return;
    if(error)throw error;
    rows=rows.concat(part||[]);
    if(!part||part.length<1000)break;
    from+=1000;
   }
   bank=rows.filter(r=>!String(r.id).startsWith('l120-')||r.source==='Questão de prova').map(r=>({id:'b:'+r.id,t:r.topic,q:r.stem,o:Array.isArray(r.options)?r.options:[],a:r.answer,why:r.comment||'',src:String(r.id).startsWith('l120-')?'Questão de prova':([r.source,r.year].filter(Boolean).join(' · ')||'Banco de questões'),img:r.image_url||'',shuffle:String(r.id).startsWith('l120-')||String(r.source||'').startsWith('Revisão didática · '),revision:String(r.id).startsWith('l120-')?'cir-20261117':String(r.source||'').startsWith('Revisão didática · ')?'cir-20261116':undefined,bank:true}));
   bankStatus=rows.length?'ready':'empty';
  }catch{
   if(!current())return;
   bank=[];bankStatus='error';
  }
  if(ui.route==='dashboard'||ui.route.startsWith('cir'))render();
 })().finally(()=>{if(bankRequest===request)bankRequest=null;});
 return request.promise;
}
window.addEventListener('master-auth-ready',()=>loadBank());
window.addEventListener('master-auth-ended',clearBank);
function bankLine(){
 const n=bank.length;
 const msg={idle:'Banco de questões: aguardando login.','signed-out':'Entre na sua conta para carregar o banco de questões privado.',loading:'Carregando o banco de questões…',ready:`Banco de questões carregado: ${n} ${n===1?'questão':'questões'} disponíveis para treino e simulado, só para a sua conta.`,empty:'Banco de questões privado ainda vazio. As questões autorais já estão disponíveis.',error:'Não foi possível carregar o banco privado agora. As questões autorais seguem disponíveis.'}[bankStatus];
 return `<p class="cir-bank-line" role="status">${esc(msg)}</p>`;
}

/* Biblioteca */
function countdown(){
 const w=daysTo(data.exam.written),p=daysTo(data.exam.practical);
 const part=(n,label)=>n>0?`<div><strong>${n}</strong><span>${n===1?'dia':'dias'} para a ${label}</span></div>`:n===0?`<div><strong>Hoje</strong><span>${label}</span></div>`:'';
 return `<div class="cir-countdown">${part(w,'prova escrita')}${part(p,'prova prática')}<div><strong>${pool().length}</strong><span>questões disponíveis</span></div><div><strong>${Object.keys(state.completed).filter(k=>state.completed[k]).length}<small>/${nLessons}</small></strong><span>aulas concluídas</span></div></div>`;
}
function topicCard(t){const s=stats(t.id),lp=lessonPct(t);return `<button type="button" class="topic-card cir-topic" onclick="CIR.openTopic('${t.id}')"><div class="topic-icon cir-icon" aria-hidden="true">${LearnUX.icon(t.id)}</div><strong>${esc(t.title)}</strong><small>${t.chapters.length} aulas · ${s.total} questões${s.answered?` · ${s.answered<5?'poucos dados':s.pct+'% de acertos'}`:''}</small><div class="mini-bar" aria-hidden="true"><span style="width:${lp}%"></span></div><span class="visually-hidden">${lp}% das aulas concluídas</span></button>`;}
function hub(period){
 const shown=period==='P1'?data.blocks.filter(b=>b[0]==='P1'):period==='P2'?data.blocks.filter(b=>b[0]!=='P1'):data.blocks;
 const due=pool().filter(q=>isDue(q.id)).length;
 return (period==='P1'?header('CIRURGIA · MATÉRIAS P1','Cirurgia <em>P1.</em>','Conteúdo da primeira prova, cumulativo para a P2: esôfago, estômago, vias biliares e fígado.'):period==='P2'?header('CIRURGIA · MATÉRIAS P2','Cirurgia <em>P2.</em>','Conteúdo novo da prova escrita, com Radiologia e Urologia.'):header('CIRURGIA · 8º PERÍODO','Cirurgia <em>completa para a P2.</em>','Aulas aprofundadas por tema, fluxogramas de conduta, revisão ativa e treino com questões comentadas. Organizado pelo checklist da disciplina.'))+
 countdown()+
 `<div class="btn-row cir-main-actions"><button class="btn primary" type="button" onclick="CIR.resume()">Continuar de onde parei →</button><button class="btn secondary" type="button" onclick="CIR.startPractice({t:'all',src:'all',mode:'all'})">Treinar questões</button>${due?`<button class="btn" type="button" onclick="CIR.startPractice({t:'all',src:'all',mode:'due'})">Revisar ${due} ${due===1?'erro':'erros'} do dia</button>`:''}<button class="btn" type="button" onclick="CIR.go('cirexam')">Simulado</button></div>`+
 bankLine()+planSection()+performance()+
 shown.map(([b,title,sub])=>sec(esc(title),`<div class="topic-grid">${topics.filter(t=>t.block===b).map(topicCard).join('')}</div>`,`<span class="subtle small">${esc(sub)}</span>`)).join('')+
 `<p class="subtle small cir-foot">Conteúdo educativo para estudo. Condutas e doses seguem diretrizes citadas em cada aula e não substituem protocolo institucional nem supervisão.</p>`;
}

/* Aula */
function lesson(t,i){
 const c=t.chapters[i],k=t.id+'_'+i,deep=window.LessonDeep&&LessonDeep.has(t.id,i);
 return `<div class="card pad p1-lesson cir-lesson"><div class="lesson-head"><div><span class="kicker">AULA ${i+1} DE ${t.chapters.length} · ${esc(t.title)}</span><h2>${esc(c.name)}</h2><p class="cir-hy"><b>O que mais cai:</b> ${esc(c.hy)}</p></div><span class="module-status">${done(t.id,i)?'✓ Concluída':'Em estudo'}</span></div>
 <div class="lesson-sections">${deep?LessonDeep.render(t.id,i):`<div class="info-notice">O conteúdo aprofundado desta aula entra no próximo lote. As questões do tema já estão disponíveis.</div>`}</div>
 <div class="p1-note-area"><label for="cir-note"><strong>✎ Meu caderno · ${esc(c.name)}</strong><small>Fica salvo na sua conta.</small></label><textarea id="cir-note" rows="3" placeholder="Dúvidas, associações, explicação com suas palavras…">${esc(state.notes[k]||'')}</textarea><button type="button" class="btn secondary" onclick="CIR.saveNote()">Salvar anotação</button></div>
 <div class="module-actions"><button type="button" class="btn primary" onclick="CIR.toggleDone()">${done(t.id,i)?'↺ Desmarcar aula':'✓ Marcar aula concluída'}</button><button type="button" class="btn" onclick="CIR.startPractice({t:'${t.id}',src:'all',mode:'all'})">◈ Questões deste tema</button><button type="button" class="btn" onclick="CIR.nextChapter()">Próxima aula →</button></div></div>`;
}
function topicView(){window.MasterActivity?.setContext('cir:'+sel+':'+chap);
 const t=topic(sel);chap=Math.max(0,Math.min(chap,t.chapters.length-1));const s=stats(t.id);
 return LearnUX.topicHead({id:t.id,eyebrow:'Cirurgia · '+(data.blocks.find(b=>b[0]===t.block)||[])[1],title:t.title,subtitle:t.focus,stats:`${t.chapters.length} aulas · ${s.total} questões · ${s.answered<5?'poucos dados':s.pct+'% de acertos'}`,pct:lessonPct(t),badges:[`Peso ${t.priority}/5`],actions:`<button type="button" class="btn ghost" onclick="CIR.go('cir')">← Cirurgia</button>`})+
 sec('Percurso do tema',`<div class="chapter-nav">${t.chapters.map((c,i)=>`<button type="button" class="chapter-pill ${i===chap?'current':''}" ${i===chap?'aria-current="step"':''} onclick="CIR.chapter(${i})">${done(t.id,i)?'✓ ':''}${i+1}. ${esc(c.name)}</button>`).join('')}</div>`)+lesson(t,chap);
}

/* Questões */
const shuffle=a=>{const o=[...a];for(let i=o.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[o[i],o[j]]=[o[j],o[i]]}return o;};
const orderOf=q=>q.shuffle?shuffle(q.o.map((_,i)=>i)):q.o.map((_,i)=>i);
function select(f){return pool().filter(q=>(f.t==='all'||q.t===f.t)&&(f.src==='all'||(f.src==='bank'?q.bank:!q.bank))&&(f.mode==='all'||(f.mode==='new'&&!isCurrent(q))||(f.mode==='wrong'&&state.results[q.id]&&!state.results[q.id].correct)||(f.mode==='due'&&isDue(q.id))));}
function startPractice(f){
 const assets=window.RouteAssets;
 if(assets&&!assets.ready('cirpractice')){
  const owner=window.MASTER_AUTH?.user?.()?.id;
  const route=ui.route;
  return assets.ensure('cirpractice').then(()=>{
   if(owner===window.MASTER_AUTH?.user?.()?.id&&route===ui.route)return startPractice(f);
  },()=>toast('Não foi possível carregar as questões de Cirurgia. Tente novamente.'));
 }
 const {ids:plannedIds,...filters}=f||{},allowed=Array.isArray(plannedIds)?new Set(plannedIds):null;filt={...filt,...filters};const ids=shuffle(select(filt).filter(q=>!allowed||allowed.has(q.id)||allowed.has(familyId(q))).map(q=>q.id));practice={ids,step:0,chosen:null,revealed:false,order:ids.length?orderOf(byId(ids[0])):[],hits:0,done:{},filters:{...filt}};window.QuestionReview?.begin('cir','Treino de Cirurgia');QuestionHistory.begin(state,'cir','practice',practice,filt.t==='all'?'Todos os temas':topic(filt.t).short);save();go('cirpractice');
}
function record(q,a){
 const prev=state.results[q.id],ok=a===q.a,current=isCurrent(q,prev);let box=ok?Math.min(((current?prev?.box:undefined)??-1)+1,LADDER.length-1):0;
 if(!prev&&authorQuestions().some(item=>item.id===familyId(q))){const day=planActivity();day.questions=day.questions||[];const planned=q.id;if(!day.questions.includes(planned))day.questions.push(planned);}
 const next=new Date();next.setDate(next.getDate()+(ok?LADDER[box]:1));
 state.results[q.id]={revision:q.revision,correct:ok,answer:a,attempts:(prev?.attempts||0)+1,date:new Date().toISOString(),box,next:ok?null:next.toISOString()};
}
function answer(a){if(!practice||practice.revealed)return;const q=byId(practice.ids[practice.step]);QuestionHistory.recordChoice(practice,q.id,a);practice.chosen=a;practice.revealed=true;practice.historical=false;if(a===q.a)practice.hits++;(practice.done=practice.done||{})[q.id]={chosen:a,ok:a===q.a,order:practice.order};record(q,a);window.QNav?.registrar('cir',q.id,a===q.a,{tid:q.t,tema:topic(q.t).short,q:q.q});QuestionHistory.touch(state,'practice',practice);save();render();}
function jump(k){if(!practice)return;practice.step=Math.max(0,Math.min(practice.ids.length,k));const id=practice.ids[practice.step],q=id!==undefined?byId(id):null,d=q&&practice.done?.[id],previous=q&&!d&&isCurrent(q)?state.results[id]:null;practice.chosen=d?d.chosen:previous?.answer??null;practice.revealed=!!d||!!previous;practice.historical=!!previous&&!d;if(q)practice.order=d?d.order:orderOf(q);QuestionHistory.touch(state,'practice',practice);save();render();requestAnimationFrame(()=>document.querySelector('.cir-q,.qnav-resumo')?.scrollIntoView({block:'start'}));}
function nextQ(){if(practice)jump(practice.step+1);}
function opts(q,order,chosen,reveal,fn){return `<div class="p1-options">${order.map((orig,i)=>`<button type="button" class="p1-option ${reveal&&orig===q.a?'correct':''} ${reveal&&orig===chosen&&orig!==q.a?'wrong':''} ${chosen===orig?'chosen':''}" ${reveal?'disabled':''} onclick="${fn}(${orig})"><span>${'ABCDE'[i]}</span><strong>${esc(q.o[orig])}</strong></button>`).join('')}</div>`;}
function retryHistoricalPractice(){if(!practice?.historical)return;practice.historical=false;practice.chosen=null;practice.revealed=false;QuestionHistory.touch(state,'practice',practice);save();render();}
function questionHistoryPanel(compact=false){return QuestionHistory.panel(state,'cir','CIR',compact);}
function openQuestionSession(id){const entry=(state.questionSessions||[]).find(s=>s.id===id);if(!entry)return;if(entry.kind==='legacy'){const run=JSON.parse(JSON.stringify(entry.run));if(!run.ids?.length)return;const first=run.ids[0],q=byId(first);practice={...run,step:0,chosen:run.done[first]?.chosen??null,revealed:true,order:q?orderOf(q):[]};go('cirpractice');return;}const run=QuestionHistory.restore(state,entry.kind,id);if(!run)return;state[entry.kind==='exam'?'activeQuestionExamId':'activeQuestionPracticeId']=id;save();if(entry.kind==='exam'){exam=run;go('cirexam');}else{practice=run;filt=run.filters||filt;go('cirpractice');}}
function clearQuestionHistory(){if(!confirm('Limpar TODAS as respostas, sessões e resultados de Cirurgia? Aulas e anotações serão preservadas. Esta ação será sincronizada e não pode ser desfeita.'))return;QuestionHistory.clear(state,'cir');practice=null;exam=null;clearInterval(tick);save();go('cirpractice');}
function filterBar(){
 const o=(v,l,cur)=>`<option value="${v}" ${cur===v?'selected':''}>${esc(l)}</option>`;
 return `<form class="cir-filters" onsubmit="event.preventDefault();CIR.applyFilters(this)"><label>Tema<select name="t">${o('all','Todos os temas',filt.t)}${data.blocks.map(([b,title])=>`<optgroup label="${esc(title)}">${topics.filter(t=>t.block===b).map(t=>o(t.id,t.title,filt.t)).join('')}</optgroup>`).join('')}</select></label><label>Fonte<select name="src">${o('all','Todas',filt.src)}${o('own','Autorais',filt.src)}${o('bank','Questões de prova',filt.src)}</select></label><label>Quais<select name="mode">${o('all','Todas',filt.mode)}${o('new','Não respondidas',filt.mode)}${o('wrong','Que errei',filt.mode)}${o('due','Revisão do dia',filt.mode)}</select></label><button class="btn primary" type="submit">Aplicar filtros e começar</button></form>`;
}
function applyFilters(form){const f=new FormData(form);startPractice({t:f.get('t'),src:f.get('src'),mode:f.get('mode')});}
function qdots(){if(!window.QNav||!practice)return '';return QNav.dots({total:practice.ids.length,step:practice.step,estado:k=>{const id=practice.ids[k],d=practice.done?.[id],q=byId(id),previous=q&&isCurrent(q)?state.results[id]:null;return d?(d.ok?'certa':'errada'):previous?(previous.correct?'certa':'errada'):'';},ir:'CIR.jump'})+QNav.resultado('CIR.jump',practice.ids.length);}
function practiceView(){
 const active=!!(practice&&practice.ids.length);
 const head=(active?`<div class="p1-back"><button type="button" class="btn ghost" onclick="CIR.go('cir')">← Cirurgia</button></div>${QNav.filtros(filterBar())}`:header('CIRURGIA · QUESTÕES','Treine <em>a decisão cirúrgica.</em>','As tentativas anteriores são preservadas; questões revisadas reaparecem em Não respondidas. Escolha tema, fonte e tipo de revisão. Cada erro volta no dia seguinte. Um acerto encerra a revisão automática.')+`<div class="p1-back"><button type="button" class="btn ghost" onclick="CIR.go('cir')">← Cirurgia</button></div>`+QNav.filtros(filterBar())+bankLine());
 if(!practice)return head+questionHistoryPanel();
 if(!practice.ids.length)return head+questionHistoryPanel()+`<div class="card pad empty-state"><h2>Nenhuma questão neste filtro</h2><p>Troque o tema, a fonte ou o tipo de revisão.</p></div>`;
 if(practice.step>=practice.ids.length)return head+questionHistoryPanel()+qdots()+`<div class="card pad"><h2>Treino concluído</h2><p>${Object.values(practice.done||{}).filter(d=>d.ok).length} de ${practice.ids.length} corretas nesta rodada.</p></div>`+(window.QNav?QNav.resumo({bank:'cir',itens:practice.ids.map(id=>{const q=byId(id),d=practice.done?.[id];return {id,ok:d?d.ok:null,tid:q.t,tema:topic(q.t).short};}),refazer:`<button type="button" class="btn primary" onclick="CIR.startPractice({mode:'wrong'})">Refazer as que errei</button><button type="button" class="btn" onclick="CIR.go('cir')">Voltar à Cirurgia</button>`}):'');
 const q=byId(practice.ids[practice.step]);if(!q)return head+`<div class="card pad" role="status">Carregando questões da sessão salva…</div>`;if(!practice.order?.length)practice.order=orderOf(q);const t=topic(q.t),ok=practice.chosen===q.a;
 return head+questionHistoryPanel(true)+qdots()+`<div class="card pad cir-q"><div class="status-row"><b>Questão ${practice.step+1} de ${practice.ids.length}</b><span class="badge">${esc(t.short)}</span><span class="badge gray">${esc(q.src)}</span></div>${q.img?`<img class="cir-q-img" src="${esc(q.img)}" alt="Imagem da questão" loading="lazy">`:''}<p class="p1-question">${ph(q.q)}</p>${opts(q,practice.order,practice.chosen,practice.revealed,'CIR.answer')}${practice.revealed?`<div class="info-notice ${ok?'':'warn'}"><strong>${ok?'✓ Correto':'✗ Resposta correta: '+esc(q.o[q.a])}</strong>${q.why?`<p>${ph(q.why)}</p>`:''}</div><div class="module-actions">${practice.historical?'<button type="button" class="btn" onclick="CIR.retryHistoricalPractice()">Responder novamente</button>':''}<button type="button" class="btn primary" onclick="CIR.nextQ()">${practice.step===practice.ids.length-1?'Ver resultado':'Próxima questão →'}</button><button type="button" class="btn ghost" onclick="CIR.openTopic('${q.t}')">Abrir a aula do tema</button></div>`:''}</div>`;
}

/* Simulado */
/* Matriz FMP experimental: 5 Radiologia, 5 Urologia, quatro eixos clínicos
   (trauma, coloprocto, hérnias, REMIT) e quatro itens complementares.
   Não se afirma ser proporção estatística das provas históricas. */
function fmpSelection(){
 const all=pool(),chosen=[],used=new Set();
 const draw=(filter,n)=>{
   const candidates=shuffle(all.filter(q=>filter(q)&&!used.has(q.id)));
   for(const q of candidates.slice(0,n)){chosen.push(q.id);used.add(q.id);}
 };
 const inTopic=(...ids)=>q=>ids.includes(q.t);
 draw(inTopic('cirtabd'),2);
 draw(inTopic('cirttor'),2);
 draw(inTopic('cirproc'),4);
 draw(inTopic('cirher'),4);
 draw(inTopic('cirremit'),4);
 const remaining=['ciraa','cirpanc','cirvasc','ciresof','cirestom','cirvb','cirfig'];
 // Complementar com quatro temas distintos, evitando quatro vezes o mesmo eixo.
 for(const t of shuffle(remaining).slice(0,4))draw(inTopic(t),1);
 draw(inTopic('cirrad'),5);
 draw(inTopic('ciruro'),5);
 if(chosen.length<30)draw(()=>true,30-chosen.length);
 return chosen.slice(0,30);
}
function startExam(n,variant='free'){
 const ids=variant==='fmp'?fmpSelection():shuffle(pool().map(q=>q.id)).slice(0,n);
 exam={ids,n:ids.length,variant,step:0,start:Date.now(),dur:ids.length*3*60000,
  ans:{},orders:Object.fromEntries(ids.map(id=>[id,orderOf(byId(id))])),done:false};
 QuestionHistory.begin(state,'cir','exam',exam,variant==='fmp'?'Simulado FMP · Matriz experimental':'Simulado Cirurgia · livre');
 save();go('cirexam');
}
function clock(){clearInterval(tick);if(!exam||exam.done)return;tick=setInterval(()=>{const el=document.getElementById('cir-clock');if(!el){clearInterval(tick);return;}const left=exam.dur-(Date.now()-exam.start);el.textContent=String(Math.max(0,Math.floor(left/60000))).padStart(2,'0')+':'+String(Math.max(0,Math.floor(left%60000/1000))).padStart(2,'0');if(left<=0){clearInterval(tick);finishExam(true);}},1000);}
function exAnswer(a){if(!exam||exam.done)return;QuestionHistory.recordChoice(exam,exam.ids[exam.step],a);exam.ans[exam.ids[exam.step]]=a;QuestionHistory.touch(state,'exam',exam);save();render();}
function exGo(i){if(!exam)return;exam.step=Math.max(0,Math.min(exam.n-1,i));QuestionHistory.touch(state,'exam',exam);save();render();}
function finishExam(timeout=false){if(!exam||exam.done)return;if(!timeout&&Object.keys(exam.ans).length<exam.n&&!confirm('Há questões em branco. Entregar mesmo assim?'))return;clearInterval(tick);exam.done=true;exam.score=0;window.QuestionReview?.begin('cir','Simulado de Cirurgia');exam.ids.forEach(id=>{const q=byId(id);if(exam.ans[id]!==undefined){record(q,exam.ans[id]);window.QNav?.registrar('cir',q.id,exam.ans[id]===q.a,{tid:q.t,tema:topic(q.t).short,q:q.q});if(exam.ans[id]===q.a)exam.score++;}});state.exams.push({at:new Date().toISOString(),score:exam.score,total:exam.n,variant:exam.variant||'free'});QuestionHistory.touch(state,'exam',exam,true);save();render();}
function examView(){
 if(!exam)return questionHistoryPanel()+header('CIRURGIA · SIMULADO','Simulado <em>cronometrado.</em>','Questões sorteadas de todos os temas, três minutos por questão e gabarito comentado só na entrega.')+`<div class="p1-back"><button type="button" class="btn ghost" onclick="CIR.go('cir')">← Cirurgia</button></div>`+bankLine()+`<div class="card pad"><h2>Escolha o modo</h2><div class="cir-fmp-entry"><strong>Prova FMP · matriz experimental</strong><p>30 questões · 90 minutos · 5 de Radiologia · 5 de Urologia · 20 de Clínica Cirúrgica, com quatro eixos temáticos prioritários. A distribuição é uma proposta didática, não uma prova oficial nem quatro casos encadeados idênticos aos históricos.</p><button type="button" class="btn primary" onclick="CIR.startExam(30,'fmp')" ${pool().length<30?'disabled':''}>Iniciar simulado FMP · 30 questões</button></div><h3>Simulado livre</h3><div class="btn-row">${[20,40,60].map(n=>`<button type="button" class="btn ${n===40?'primary':''}" onclick="CIR.startExam(${n})" ${pool().length<n?'disabled':''}>${n} questões · ${n*3} min</button>`).join('')}</div>${state.exams.length?`<p class="subtle">Últimos: ${state.exams.slice(-5).map(e=>`${e.score}/${e.total}`).join(' · ')}</p>`:''}</div>`;
 if(exam.ids?.some(id=>!byId(id)))return header('CIRURGIA · SIMULADO','Restaurando <em>sua sessão.</em>','As alternativas serão recuperadas sem revelar o gabarito.')+`<div class="card pad" role="status">${bankStatus==='loading'?'Carregando as questões privadas da sua sessão salva…':'Questões da sessão ainda indisponíveis. Confira a conexão e tente novamente.'}</div>`;
 if(exam.done)return questionHistoryPanel()+header('SIMULADO CONCLUÍDO',`${exam.score} de <em>${exam.n}.</em>`,`${Math.round(exam.score/exam.n*100)}% de acertos. Os erros já entraram na revisão do dia seguinte.`)+(window.QNav?QNav.resumo({bank:'cir',itens:exam.ids.map(id=>{const q=byId(id),a=exam.ans[id];return {id,ok:a===undefined?null:a===q.a,tid:q.t,tema:topic(q.t).short};})}):'')+`<div class="btn-row"><button type="button" class="btn primary" onclick="CIR.startExam(${exam.n},'${exam.variant==='fmp'?'fmp':'free'}')">Novo simulado</button><button type="button" class="btn secondary" onclick="CIR.startExam(30,'fmp')">Prova FMP · 30 questões</button><button type="button" class="btn" onclick="CIR.go('cir')">Voltar à Cirurgia</button></div>`+sec('Correção comentada',(window.QNav?.examReview(exam.ids,exam.ans,i=>byId(i).a)||'')+`<div class="card pad">${exam.ids.map((id,k)=>{const q=byId(id),ok=exam.ans[id]===q.a;return `<div class="p1-correction" id="exam-review-item-${k}" tabindex="-1"><strong>${k+1}. ${esc(topic(q.t).short)} · ${ok?'✓ acertou':exam.ans[id]===undefined?'em branco':'✗ errou'}</strong><p>${ph(q.q)}</p><p><b>Correta:</b> ${esc(q.o[q.a])}${!ok&&exam.ans[id]!==undefined?`<br><b>Sua:</b> ${esc(q.o[exam.ans[id]])}`:''}</p>${q.why?`<p>${ph(q.why)}</p>`:''}</div>`}).join('')}</div>`);
 const id=exam.ids[exam.step],q=byId(id);
 return header(exam.variant==='fmp'?'SIMULADO · PROVA FMP':'SIMULADO · CIRURGIA',`Questão <em>${exam.step+1} / ${exam.n}</em>`,'Gabarito na entrega')+`<div class="card pad"><div class="status-row"><b>Tempo: <span id="cir-clock">--:--</span></b><span>${Object.keys(exam.ans).length}/${exam.n} respondidas</span></div><div class="p1-exam-steps">${exam.ids.map((v,k)=>`<button type="button" class="${k===exam.step?'current':''} ${exam.ans[v]!==undefined?'done':''}" onclick="CIR.exGo(${k})" aria-label="Questão ${k+1}, ${exam.ans[v]!==undefined?'respondida':'em branco'}" ${exam.step===k?'aria-current="step"':''}>${k+1}</button>`).join('')}</div>${q.img?`<img class="cir-q-img" src="${esc(q.img)}" alt="Imagem da questão" loading="lazy">`:''}<p class="p1-question">${ph(q.q)}</p>${opts(q,exam.orders[id],exam.ans[id],false,'CIR.exAnswer')}<div class="module-actions"><button type="button" class="btn" onclick="CIR.exGo(${exam.step-1})" ${exam.step===0?'disabled':''}>← Anterior</button><button type="button" class="btn" onclick="CIR.exGo(${exam.step+1})" ${exam.step===exam.n-1?'disabled':''}>Próxima →</button><button type="button" class="btn primary" onclick="CIR.finishExam()">Entregar</button></div></div>`;
}

/* Navegação e integração */
function go(r){navigate(r);}
function routeLesson(id,index){const t=topics.find(item=>item.id===id);if(t){sel=t.id;chap=chapterIndex(index,t);}}
function currentLesson(){const t=topic(sel);return {id:t.id,chapter:chap,title:t.title,name:t.chapters[chap].name};}
function openTopic(id,i=0){navigate('cirtopic',id,i);}
function setChapter(i){studyChapter('cirtopic',sel,chapterIndex(i,topic(sel)),160);}
function nextChapter(){const t=topic(sel);if(chap<t.chapters.length-1)setChapter(chap+1);else{const k=topics.findIndex(x=>x.id===sel);studyChapter('cirtopic',topics[(k+1)%topics.length].id,0,160);}}
function toggleDone(){const k=sel+'_'+chap;state.completed[k]=!state.completed[k];if(state.completed[k])window.MasterActivity?.track('lesson_complete','cir:'+k);state.doneAt=state.doneAt||{};if(state.completed[k]){state.doneAt[k]=dayKey();const day=planActivity();day.lessons=day.lessons||[];if(!day.lessons.includes(k))day.lessons.push(k);}else{delete state.doneAt[k];for(const day of Object.values(state.plan?.days||{}))day.lessons=(day.lessons||[]).filter(key=>key!==k);}save();render();}
function saveExternalNote(key,value){state.notes[key]=String(value);save();}
 function saveNote(){state.notes[sel+'_'+chap]=document.getElementById('cir-note')?.value||'';save();toast('Anotação salva.');}
function resume(){openTopic(topics.some(t=>t.id===state.lastTopic)?state.lastTopic:'ciraa',state.lastChapter||0);}
function view(r){switch(r){case 'cirtopic':return topicView();case 'cirpractice':return practiceView();case 'cirexam':return examView();case 'cirp1':return hub('P1');case 'cirp2':return hub('P2');default:return hub();}}
function afterRender(r){if(r==='cirtopic'&&(sel!==state.lastTopic||chap!==state.lastChapter)){state.lastTopic=sel;state.lastChapter=chap;save();}if(r==='cirexam'&&exam&&!exam.done)clock();else clearInterval(tick);}
function searchItems(){return topics.flatMap(t=>[{type:'Cirurgia',label:t.title,sub:'Cirurgia · '+t.focus,icon:'✂',action:()=>openTopic(t.id),text:[t.title,t.focus]},...t.chapters.map((c,i)=>({type:'Aula de cirurgia',label:c.name,sub:t.title,icon:'✂',action:()=>openTopic(t.id,i),text:[c.name,c.hy]}))]);}
function reload(){clearInterval(tick);state=load();QuestionHistory.ensure(state,'cir');practice=QuestionHistory.restore(state,'practice');exam=QuestionHistory.restore(state,'exam');if(practice?.filters)filt=practice.filters;if(window.MASTER_AUTH?.user?.())save();sel=topic(state.lastTopic).id;chap=chapterIndex(state.lastChapter,topic(sel));}
window.addEventListener('storage',e=>{if(e.key===KEY)state=load();});
function dueCount(){
 if(!Object.keys(state.results||{}).some(isDue))return 0;
 if(!window.CIR_QUESTION_INDEX||window.MASTER_CIR_QUESTIONS&&quality())return pool().filter(q=>isDue(q.id)).length;
 return planQuestions().concat(bank).filter(q=>isDue(q.id)).length;
}
function needsQuestionAssets(){
 return Object.values(state.results||{}).some(result=>result?.correct===false);
}
function completed(){return state.completed;}
if(window.QNav)QNav.registrarBanco('cir',{iniciar:ids=>startPractice({t:'all',src:'all',mode:'all',ids}),tema:tid=>startPractice({t:tid,src:'all',mode:'all'}),rotulo:'Cirurgia',original:tid=>openTopic(tid),items:()=>pool().map(q=>({...q,tema:topic(q.t).short,result:state.results[q.id],stale:!!state.results[q.id]&&!isCurrent(q)})),answer:(id,a)=>{const q=byId(id);if(q){record(q,a);save();}},load:loadBank});
return {jump,plan,homeCard,view,afterRender,go,routeLesson,currentLesson,openTopic,chapter:setChapter,nextChapter,toggleDone,saveNote,saveExternalNote,resume,startPractice,applyFilters,openQuestionSession,clearQuestionHistory,retryHistoricalPractice,answer,nextQ,startExam,exAnswer,exGo,finishExam,searchItems,reload,loadBank,dueCount,needsQuestionAssets,completed,topics,get own(){return authorQuestions();},pool,KEY,studyPlan,planPanel,openPlannedLesson,startPlannedQuestions};
})();
window.CIR=CIR;
