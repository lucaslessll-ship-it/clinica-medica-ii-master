'use strict';
const $=id=>document.getElementById(id), esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])), arg=v=>esc(JSON.stringify(v)), uid=()=>crypto.randomUUID();
const paths={pulse:'M2 12h5l3-8 4 16 3-8h5',home:'M3 9l9-7 9 7v12h-6v-8H9v8H3z',grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',layers:'M2 7l10-5 10 5-10 5z M3 12l9 5 9-5 M3 17l9 5 9-5',chart:'M3 3v18h18 M7 16v-5 M12 16V6 M17 16v-8',book:'M3 4q5-2 9 1 4-3 9-1v15q-5-2-9 1-4-3-9-1z M12 5v15',clock:'M12 2a10 10 0 1 0 .1 0 M12 6v6l4 2',target:'M12 2a10 10 0 1 0 .1 0 M12 6a6 6 0 1 0 .1 0 M12 10a2 2 0 1 0 .1 0',cal:'M3 5h18v16H3z M7 2v6 M17 2v6 M3 10h18',bolt:'M13 2L4 14h7l-1 8 10-13h-8z',heart:'M20 4c-3-2-6-1-8 2-2-3-6-4-9-1-5 5 3 11 9 16 6-5 14-12 8-17z',log:'M5 3h14v18H5z M8 8h8 M8 12h6 M8 16h5',play:'M7 4l13 8-13 8z',flask:'M9 2h6 M10 3v6L4 19q-1 2 2 2h12q3 0 2-2l-6-10V3 M7 15h10',alert:'M12 3l10 18H2z M12 9v5 M12 17v.5',check:'M4 12l5 5L20 6',folder:'M2 5h7l3 3h10v12H2z',clip:'M5 5h4V3h6v2h4v16H5z M9 11h6 M9 15h5',loop:'M20 10a8 8 0 1 0-1 8 M20 3v7h-7',plus:'M12 4v16 M4 12h16',cap:'M2 8l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6'};
Object.assign(paths,{
 list:'M8 5h13 M8 12h13 M8 19h13 M3 5h.1 M3 12h.1 M3 19h.1',
 image:'M3 4h18v16H3z M3 16l5-5 4 4 3-3 6 6 M15 8h.1',
 zoom:'M10 3a7 7 0 1 0 .1 0 M15 15l6 6 M7 10h6 M10 7v6',
 chat:'M3 4h15v11H8l-5 4z M18 8h3v13l-4-3h-5',
 stethoscope:'M3 3v4a5 5 0 0 0 10 0V3 M3 3h2 M11 3h2 M8 12v3a6 6 0 0 0 12 0v-2 M20 9a2 2 0 1 0 .1 0',
 plan:'M5 3h14v18H5z M8 8l1 1 2-2 M13 8h3 M8 14l1 1 2-2 M13 14h3'
});
const I=k=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
const pages={inicio:['Visão geral','grid'],prioridades:['Prioridades','target'],analise:['Análise das provas','chart'],plano:['Plano de revisão','cal'],banco:['Banco de questões','layers'],sessoes:['Treino e prova','clock'],pratica:['Prática do 8º período','clip'],hac:['Prática HAC','flask'],erros:['Caderno de erros','log'],dominio:['Matriz de domínio','pulse'],materiais:['Meus materiais','folder']};
let db={custom:[],notes:[],exams:[],attempts:[],reviews:[],checks:{},sessions:[]}, key=window.preparatorio.key;
try{Object.assign(db,window.preparatorio.initial)}catch{alert('Não foi possível ler os dados salvos neste navegador.')}
function save(){window.preparatorio.save(db) }
let indexedCustom=null, questionsById, catalogQuestions;
function bank(){
 if(indexedCustom!==db.custom){
  questionsById=new Map([...(window.SEED||[]),...(window.HISTORY||[]),...db.custom].map(q=>[q.id,q]));
  catalogQuestions=[...questionsById.values()];
  indexedCustom=db.custom;
 }
 return catalogQuestions;
}
function qby(id){bank();return questionsById.get(id)||hacQuestion(id)}
const names=()=>[...new Set([...(window.TOPICS||[]).map(t=>t.name),...bank().map(q=>q.topic)])];
const topic=n=>(window.TOPICS||[]).find(t=>t.name===n)||{name:n,specialty:'Clínica Médica',theory:'Inclua suas observações deste tema em Meus materiais.',quick:'Revise os erros registrados e reconstrua o raciocínio.',check:['Organizar a anamnese','Descrever o exame físico','Justificar a hipótese','Antecipar os achados','Propor a conduta']};
const dateKey=(d=new Date())=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-'), plus=(s,n)=>{let d=new Date(s+'T12:00:00');d.setDate(d.getDate()+n);return dateKey(d)}, fmt=(d,opts)=>new Date(d).toLocaleDateString('pt-BR',opts),today=()=>dateKey(), uniq=a=>[...new Set(a)];
const attempts=n=>db.attempts.filter(a=>!n||a.topic===n), hist=()=>bank().filter(q=>q.historical), pct=a=>a.length?Math.round(100*a.filter(x=>x.ok).length/a.length):0;
function matrix(n){let a=attempts(n),b=bank().filter(q=>q.topic===n),r=db.reviews.filter(x=>x.topic===n&&x.done);return [Math.round(pct(a)*.4),b.length?Math.min(20,Math.round(20*uniq(a.map(x=>x.id)).length/b.length)):0,Math.round(pct(r)*.2),4*(db.checks[n]||[]).filter(Boolean).length]}
const curriculum=window.COVERAGE||[];
const normalizeName=n=>String(n).normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();
const curriculumIndex=new Map(curriculum.flatMap(c=>[c.name,...c.aliases].map(x=>[normalizeName(x),c])));
function category(n){return curriculumIndex.get(normalizeName(n))}
function ranked(){
 const h=hist(),covers=window.HISTCOVER||[],ex=uniq([...h.map(q=>q.exam),...covers.map(c=>c.exam)]),qs=bank(),ns=names(),exact=new Set(ns.map(normalizeName));
 function matches(key,n){if(normalizeName(key)===normalizeName(n))return true;return !exact.has(normalizeName(key))&&category(key)?.name===n}
 return ns.map((n,i)=>{
 const pool=qs.filter(q=>q.topic===n),a=attempts(n);
 const f=uniq([...h.filter(q=>matches(q.topic,n)).map(q=>q.exam),...covers.filter(c=>c.topics.some(k=>matches(k,n))).map(c=>c.exam)]).length;
 const recurrence=ex.length?40*f/ex.length:0;
 const difficulty=pool.length?20*pool.reduce((p,q)=>p+({N1:1,N2:2,N3:3}[q.level]||2),0)/(3*pool.length):0;
 const risk=a.length?40*(1-pct(a)/100):20;
 const block=category(n)?.block||'Outros';
 return {n,i,score:recurrence+difficulty+risk,f,block,total:ex.length,questionCount:pool.length,caseCount:pool.filter(q=>q.type==='Caso progressivo').length,extra:['Complementar','Prática'].includes(block)}
 }).sort((a,b)=>Number(a.extra)-Number(b.extra)||b.score-a.score||b.f-a.f||a.i-b.i)}
iniciarVisualDoCatalogo();
let selectedDay=today(), filters={},session=null,timerHandle=null,page='inicio',selectedPractical='';
const link=(text,to)=>'<button class="link" onclick="go('+arg(to)+')">'+esc(text)+'</button>',btn=(txt,fn,primary=false,ico='')=>'<button class="'+(primary?'primary':'ghost')+'" onclick="'+fn+'">'+(ico?I(ico):'')+esc(txt)+'</button>',pill=(txt,c='var(--mint)')=>'<span class="pill" style="--tint:'+c+'">'+esc(txt)+'</span>';
function go(p){document.querySelector('.mobile')?.setAttribute('aria-expanded','false');if(!pages[p])p='inicio';location.hash=p;document.body.classList.remove('menu');render();window.scrollTo(0,0)}
function head(h,sub,extra=''){return '<div class="pagehead"><div><h1>'+esc(h)+'</h1><p>'+esc(sub)+'</p></div>'+extra+'</div>'}
function modal(title,html,topicView=false){$('dlg').classList.toggle('topic-dialog',topicView);$('dt').textContent=title;$('dc').innerHTML=html;if(!$('dlg').open)$('dlg').showModal();$('dlg').scrollTop=0}
function closeDialog(){ $('dlg').close() }
function nav(){
 const keys=Object.keys(pages);
 $('side').innerHTML='<a class="brand" aria-label="Estudo Master" href="../index.html" target="_top" onclick="backToMaster(event)"><span class="brandmark">'+I('pulse')+'</span><span class="brand-label"><strong>Estudo <span>Master</span></strong><small>Clínica Médica II</small></span></a>'+
 '<div class="course">PREPARATÓRIO FINAL</div><nav aria-label="Estudo e acompanhamento">'+keys.map((k,i)=>(i===0?'<small>Planejamento</small>':i===4?'<small>Estudo</small>':k==='erros'?'<small>Acompanhamento</small>':'')+
 '<a href="#'+k+'" aria-label="'+esc(pages[k][0])+'"'+(k===page?' aria-current="page"':'')+' onclick="document.body.classList.remove(\'menu\');document.querySelector(\'.mobile\')?.setAttribute(\'aria-expanded\',\'false\')" class="'+(k===page?'active':'')+'">'+I(pages[k][1])+'<span class="nav-label">'+pages[k][0]+'</span></a>').join('')+'</nav>'+
 '<a class="master-back" aria-label="Voltar ao Clínica Master" href="../index.html" target="_top" onclick="backToMaster(event)">'+I('book')+'<span class="nav-label">Voltar ao Clínica Master</span></a><div class="signature">'+I('cap')+' Medicina · 8º período</div>';
}
let priorityView='ranking',scope='Todos',priorityArea='';
function pRows(all=false) {
 const ordered=ranked().map((r,i)=>({...r,position:i+1}));
 const rows=all ? ordered.filter(r=>(scope==='Todos'||r.block===scope)&&(!priorityArea||topic(r.n).specialty===priorityArea)) : ordered.slice(0,3);
 if(!rows.length)return '<p class="empty">Nenhum tema nessa seleção. Consulte também a cobertura curricular.</p>';
 const cards=rows.map(({n,score,f,block,total,position,questionCount,caseCount})=>{
  const meta=[block,topic(n).specialty,f?f+'/'+total+' provas':'Sem registro na amostra'];
  if(all)meta.push(questionCount+' questões',caseCount+(caseCount===1?' caso':' casos'));
  const scoreLabel=all?score.toFixed(1).replace('.',',')+' pts':position<=3?'Alta':'Revisar';
  return '<button type="button" class="priorityRow clinical-card" onclick="detail('+arg(n)+')">'+
   miniaturaDoTema(quadroDoTema(n))+'<span class="card-body"><span class="card-meta"><span class="num" aria-label="Posição '+position+'">'+
   String(position).padStart(2,'0')+'</span>'+pill(scoreLabel,position<=3?'var(--orange)':'var(--purple)')+'</span>'+
   '<strong>'+esc(n)+'</strong><small>'+esc(meta.join(' · '))+'</small></span></button>';
 }).join('');
 return '<div class="'+(all?'clinical-grid':'clinical-list')+'">'+cards+'</div>';
}
function curriculumRows(){
 return curriculum.filter(c=>scope==='Todos'||scope===c.block).map(c=>{
 const labels=names().filter(n=>category(n)?.name===c.name||topic(n).guia?.tracks?.includes(c.name));
 const figuraCurricular=!window.TOPICS.some(t=>t.name===c.name)?figuraDoTema(quadroDoTema(c.name),c.block):'';
 return '<details class="curriculum"><summary>'+quadrosDaDisciplina(c.name,labels)+'<span>'+esc(c.name)+'</span>'+pill(c.block)+'</summary><p>'+esc(c.evidence)+'</p>'+figuraCurricular+'<div class="actions">'+labels.map(n=>btn(n,'detail('+arg(n)+')')).join('')+(c.block==='Prática'?btn('Área prática',"go('pratica')"):'')+'</div>'+
 (c.source?'<a href="'+esc(c.source)+'" rel="noopener" target="_blank">'+esc(c.sourceLabel)+'</a>':'')+'</details>';
 }).join('');
}
function filtrarBloco(bloco){
 scope=bloco;
 priorityArea='';
 render();
 $('priority-block')?.focus({preventScroll:true});
}
function filtrarEspecialidade(area){
 priorityArea=area;
 render();
 $('priority-area')?.focus({preventScroll:true});
}
function priorities(){
 const byRank=priorityView==='ranking';
 const areas=uniq(ranked().filter(r=>scope==='Todos'||r.block===scope).map(r=>topic(r.n).specialty)).sort();
 const blockFilter='<label>Bloco<select id="priority-block" aria-label="Bloco" onchange="filtrarBloco(this.value)">'+options(['Todos','P1','P2','Prática','Complementar'],scope)+'</select></label>';
 const areaFilter='<label>Especialidade<select id="priority-area" aria-label="Especialidade" onchange="filtrarEspecialidade(this.value)"><option value="">Todas</option>'+options(areas,priorityArea)+'</select></label>';
 const body=byRank ? '<div class="catalog-heading"><h2>Ordem de revisão</h2>'+controleVisualDoCatalogo()+'</div>'+
  '<p class="empty">Recorrência entre as provas da amostra vale até 40 pontos, dificuldade das questões até 20 e seus erros até 40. O risco inicial vale 20 até sua primeira resposta. Prática e complementos aparecem depois da teoria. A pontuação orienta a revisão e não estima a chance de cair.</p>'+pRows(true) :
  '<h2>O que entra na final?</h2><p class="empty">'+esc(window.COVERAGE_NOTE)+'</p>'+curriculumRows();
 const cabecalho=byRank&&priorityArea ? cabecalhoDaEspecialidade(priorityArea,ranked().filter(r=>(scope==='Todos'||r.block===scope)&&topic(r.n).specialty===priorityArea).map(r=>r.n)) :
  head('Temas prioritários','Ordem de estudo e cobertura do plano de ensino de Clínica Médica II.');
 return cabecalho+
  '<section class="panel"><div class="actions">'+btn('Ordem de revisão',"priorityView='ranking';render()",byRank,'target')+
  btn('Cobertura curricular',"priorityView='coverage';render()",!byRank,'book')+'</div><div class="catalog-filters">'+blockFilter+(byRank?areaFilter:'')+'</div>'+body+'</section>';
}
function dueRows(list){return list.map(r=>'<div class="reviewrow"><div class="grow"><b>'+esc(r.topic)+'</b><small>'+esc(r.kind)+' · '+fmt(r.due+'T12:00:00')+'</small></div>'+btn('Revisar','start(['+arg(r.id)+'],false,'+arg(r.key)+')')+'</div>').join('')}
function agenda(){let start=plus(today(),-((new Date().getDay()+6)%7)),d=db.reviews.filter(r=>!r.done&&r.due===selectedDay);return '<div class="secHead"><h2>Agenda de revisão</h2>'+I('cal')+'</div><span class="secondary">'+esc(fmt(selectedDay+'T12:00:00',{month:'long',year:'numeric'}))+'</span><div class="week">'+Array.from({length:7},(_,i)=>{let s=plus(start,i);return '<button class="day '+(s===selectedDay?'sel ':'')+(db.reviews.some(r=>!r.done&&r.due===s)?'has':'')+'" onclick="selectedDay='+arg(s)+';render()">'+['SEG','TER','QUA','QUI','SEX','SÁB','DOM'][i]+'<b>'+Number(s.slice(-2))+'</b></button>'}).join('')+'</div>'+(d.length?dueRows(d):'<div class="reviewrow"><span class="iconbox" style="--tint:var(--purple)">'+I('loop')+'</span><div class="grow"><b>Sem revisões para este dia</b><small>Os treinos agendam D+1 e D+7.</small></div></div>')+link('Ver plano completo','plano')}
function metrics(){let a=attempts(),m=names().length?Math.round(names().reduce((s,n)=>s+matrix(n).reduce((a,b)=>a+b,0),0)/names().length):0;return '<div class="metrics">'+[['target','Domínio geral',m+'<small> / 100</small>','Média entre os temas','var(--mint)'],['layers','Questões resolvidas',uniq(a.map(x=>x.id)).length,'Questões distintas','var(--purple)'],['chart','Taxa de acerto',a.length?pct(a)+'%':'—',a.length+' respostas registradas','var(--accent)'],['loop','Revisões pendentes',db.reviews.filter(r=>!r.done&&r.due<=today()).length,'Vencidas ou para hoje','var(--orange)']].map(([ic,l,v,s,c])=>'<div class="metric"><div class="metrichead"><span class="iconbox" style="--tint:'+c+'">'+I(ic)+'</span>'+l+'</div><strong>'+v+'</strong><small>'+s+'</small></div>').join('')+'</div>'}
function home(){let r=db.reviews.filter(r=>!r.done&&r.due<=today()).sort((a,b)=>a.due.localeCompare(b.due))[0],n=r?.topic||ranked()[0]?.n||'Clínica Médica II';
 const art=quadroDoTema(n);
 return head('Painel de estudos','Sua preparação para a prova final de Clínica Médica II.','<span class="date">'+I('cal')+fmt(Date.now(),{day:'numeric',month:'short'})+'</span>')+hacStudyPaths()+'<section class="hero'+(art?' hero-illustrated':'')+'">'+(art?'<img class="hero-scene" src="quadros/'+art[0]+'.webp" alt="" width="750" height="500" decoding="async">':'')+'<span class="eyebrow">'+I('bolt')+' Próximo conteúdo</span><h2>'+esc(n)+'</h2><p>'+(r?'Reteste em aberto no seu plano de revisão.':'Revise os pontos essenciais e teste seu raciocínio clínico.')+'</p>'+btn(r?'Iniciar reteste':'Estudar agora',r?'start(['+arg(r.id)+'],false,'+arg(r.key)+')':'detail('+arg(n)+')',true,'play')+'</section>'+metrics()+'<div class="columns"><section class="panel"><div class="secHead"><h2>Temas prioritários</h2>'+link('Ver todos','prioridades')+'</div>'+pRows()+'</section><section class="panel">'+agenda()+'</section></div><h2 class="sectiontitle">Acesso rápido</h2><div class="quickgrid">'+[['layers','Banco de questões','banco'],['clock','Simular prova','sessoes'],['clip','Prática clínica','pratica']].map(([i,t,p])=>'<button class="tile shortcut" onclick="go('+arg(p)+')">'+I(i)+'<b>'+t+'</b></button>').join('')+'</div>'}
function detail(n,tab='Teoria'){
 const t=topic(n),qs=bank().filter(q=>q.topic===n),notes=db.notes.filter(x=>x.topic===n);
 const tabs=['Teoria',...(t.guia?.figures?.length?['Atlas de imagens']:[]),'Exercícios','Simulação','Revisão rápida'];
 const icons={'Teoria':'book','Atlas de imagens':'image','Exercícios':'list','Simulação':'clock','Revisão rápida':'bolt'};
 const actions=tabs.map(x=>'<button type="button" class="'+(x===tab?'primary':'ghost')+'" aria-pressed="'+(x===tab)+'" onclick="detail('+arg(n)+','+arg(x)+')">'+I(icons[x])+esc(x)+'</button>').join('')+
  btn('Prática','selectPractical('+arg(n)+')',false,'stethoscope');
 const art=quadroDoTema(n);
 let body;
 if(tab==='Teoria')body=guideTheory(t);
 else if(tab==='Atlas de imagens')body='<h2>Atlas de imagens</h2>'+guideAtlas(t);
 else if(tab==='Revisão rápida')body='<div class="guide"><h2>Para fixar</h2><div class="guide-lead">'+guidePoints(t.quick)+'</div>'+(t.guia?'<details class="guide-key"><summary>Qual achado muda a conduta?</summary><p>'+esc(t.guia.differential)+'</p><p>'+guideRich(t.guia.treat)+'</p></details>':'')+'</div>';
 else body='<p>'+qs.length+' questões disponíveis neste tema.</p>'+btn(tab==='Simulação'?'Iniciar prova':'Iniciar treino','start('+arg(qs.map(q=>q.id))+','+(tab==='Simulação')+')',true);
 modal(n,'<div class="actions topic-tabs" role="group" aria-label="Estudar este tema">'+actions+'</div>'+
  (tab==='Atlas de imagens'?'':figuraDoTema(art,t.specialty))+'<div class="panel">'+body+'</div>'+(!t.guia&&/^https?:\/\//.test(t.source)?'<p class="source"><a rel="noopener" target="_blank" href="'+esc(t.source)+'">Referência clínica</a></p>':'')+notes.map(x=>'<p class="feedback">'+esc(x.text)+'</p>').join(''),!!art);
 if(tab==='Atlas de imagens')drawGuideImage($('dc').querySelector('.guide-atlas'));
}
const fields={topic:'Tema',sub:'Subtema',exam:'Prova',prof:'Professor',type:'Tipo de cobrança',level:'Nível'};
function options(vals,chosen=''){return vals.map(v=>'<option '+(v===chosen?'selected':'')+' value="'+esc(v)+'">'+esc(v)+'</option>').join('')}
function filterUI(qs){return '<div class="filters">'+Object.entries(fields).map(([k,l])=>'<label>'+l+'<select onchange="filters['+arg(k)+']=this.value;render()"><option value="">Todos</option>'+options(uniq(qs.map(q=>q[k]).filter(Boolean)).sort(),filters[k])+'</select></label>').join('')+'</div>'}
function filtered(qs){return qs.filter(q=>Object.entries(filters).every(([k,v])=>!v||q[k]===v))}
function bankPage(mode){let qs=filtered(bank());return head(mode?'Treino e prova':'Banco de questões',mode?'Treine com correção imediata ou simule a prova com correção ao final.':'Selecione questões por conteúdo, origem e nível.',btn('Cadastrar','questionForm()',false,'plus'))+'<div class="panel">'+filterUI(bank())+'<div class="secHead"><b>'+qs.length+' questões</b><div class="actions">'+btn('Treinar','start('+arg(qs.map(q=>q.id))+',false)',true,'play')+btn('Modo prova','start('+arg(qs.map(q=>q.id))+',true)',false,'clock')+'</div></div>'+qs.map(q=>'<div class="item"><div class="grow"><small>'+esc(q.topic)+' · '+esc(q.type)+' · '+esc(q.exam)+'</small><b>'+esc(q.stem)+'</b></div>'+pill(q.level,'var(--purple)')+btn('Abrir','start(['+arg(q.id)+'],false)')+'</div>').join('')+'</div>'+(mode&&db.sessions.length?'<h2 class="sectiontitle">Histórico de sessões</h2><div class="panel">'+db.sessions.slice().reverse().map(s=>'<div class="item">'+fmt(s.at)+' · '+esc(s.mode)+' · '+s.right+'/'+s.total+' acertos · '+s.seconds+' s</div>').join('')+'</div>':'')}
function start(ids,test=false,review=null,blind=false){let qs=ids.map(qby).filter(Boolean);if(!qs.length){modal('Sem questões','<p>Ajuste os filtros ou cadastre uma questão para este tema.</p>');return}if(session&&!confirm('Substituir a sessão em andamento?'))return;session={ids:qs.map(q=>q.id),test,review,blind,index:0,stage:0,records:[],at:Date.now(),choice:null,essay:'',revealed:false};persistSession();showQuestion()}
function persistSession(){if(session)sessionStorage.setItem(key+'.session',JSON.stringify(session));else sessionStorage.removeItem(key+'.session')}
function stageQ(){let q=qby(session.ids[session.index]);return session.stage===0?q:q.stages[session.stage-1]}
function elapsed(){return Math.max(0,Math.floor((Date.now()-session.at)/1000))}
function tick(){if($('timer')&&session){let s=elapsed();$('timer').textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}}
function optionList(v,choice,revealed){
 return v.options.map((label,i)=>{
  const letter=String.fromCharCode(65+i),selected=i===choice;
  if(!revealed)return '<button aria-pressed="'+selected+'" class="option '+(selected?'chosen':'')+'" onclick="session.choice='+i+';persistSession();showQuestion()"><span class="optkey">'+letter+'</span>'+esc(label)+'</button>';
  const correct=i===v.answer, cls=correct?'correct':selected?'incorrect':'distractor';
  const verdict=correct?(selected?'✓ Correta · Sua resposta':'✓ Alternativa correta'):selected?'× Sua resposta · Incorreta':'Alternativa incorreta';
  const reason=Array.isArray(v.reasons)?v.reasons[i]:'';
  return '<div class="option reviewed '+cls+'"><span class="optkey">'+letter+'</span><div>'+(verdict?'<b class="verdict">'+verdict+'</b>':'')+'<strong>'+esc(label)+'</strong>'+(reason?'<p>'+esc(reason)+'</p>':'')+'</div></div>';
 }).join('');
}
function correction(v,choice,essay='',q=null){
 const disc=!v.options.length;
 const station=q?.hac?hacList().find(s=>s.id===q.hac):null;
 const refs=station ? station.refs.map(k=>window.HAC.sources[k][1]) : q ? uniq([topic(q.topic).source,...window.fontesTreino[q.topic]||[]].filter(url=>/^https:\/\//.test(url))) : [];
 const references=refs.length?'<details class="references"><summary>Referências do tema</summary>'+refs.map(url=>'<p><a class="source" href="'+esc(url)+'" target="_blank" rel="noopener">'+esc(new URL(url).hostname)+'</a></p>').join('')+'</details>':'';
 return '<section class="solution">'+(essay?'<p class="feedback"><b>'+(disc?'Sua resposta':'Sua justificativa')+'</b><br>'+esc(essay)+'</p>':'')+
 '<h3>'+(disc?'Critérios de correção':'Comentário da questão')+'</h3>'+(v.reasons?.[v.answer]===v.why?'':'<p>'+esc(v.why)+'</p>')+
 (disc?'':optionList(v,choice,true))+
 (q?quadroNaCorrecao(q.topic,q.hac)+guideAtlasFold(topic(q.topic)):'')+references+'</section>';
}
function showQuestion(){
 const s=session,q=qby(s.ids[s.index]),v=stageQ(),disc=!v.options.length;
 const heading='<div class="secHead"><span class="muted">Questão '+(s.index+1)+' de '+s.ids.length+(q.stages?.length?' · Etapa '+(s.stage+1)+'/'+(1+q.stages.length):'')+'</span><span class="timer" id="timer"></span></div>'+pill(q.level,'var(--purple)')+' '+pill(s.blind?'Caso surpresa':q.topic)+(s.stage?'<details class="casehistory"><summary>Consultar etapas anteriores</summary>'+[q,...q.stages].slice(0,s.stage).map((step,i)=>'<p><b>Etapa '+(i+1)+'</b> · '+esc(step.stem)+'</p>').join('')+'</details>':'')+'<h3 class="sectiontitle">'+esc(v.stem)+'</h3>';
 const input=disc?'<label>Sua resposta<textarea oninput="session.essay=this.value;persistSession()">'+esc(s.essay)+'</textarea></label>':optionList(v,s.choice,false)+(q.stages?.length?'<label>Justificativa clínica (opcional)<textarea placeholder="Qual achado sustenta sua escolha?" oninput="session.essay=this.value;persistSession()">'+esc(s.essay)+'</textarea></label>':'');
 const next=disc?'<p>Como sua resposta se compara aos critérios?</p><div class="actions">'+btn('Preciso revisar','nextAnswer(false)')+btn('Atendi aos critérios','nextAnswer(true)',true)+'</div>':btn('Continuar','nextAnswer()',true);
 modal(s.test?'Modo prova':'Modo treino',heading+(s.revealed?correction(v,s.choice,s.essay,q)+next:input+btn(s.test?'Registrar resposta':'Conferir resposta','submitAnswer()',true)));
 tick();clearInterval(timerHandle);timerHandle=setInterval(tick,1000);
}
function submitAnswer(){let s=session,v=stageQ();if(v.options.length?s.choice===null:!s.essay.trim()){alert('Registre uma resposta antes de continuar.');return}if(s.test){nextAnswer();return}s.revealed=true;persistSession();showQuestion()}
function nextAnswer(self){let s=session,q=qby(s.ids[s.index]),v=stageQ();s.records.push({id:q.id,topic:q.topic,stage:s.stage,choice:s.choice,essay:s.essay,ok:v.options.length?s.choice===v.answer:(self??null),at:Date.now()});s.choice=null;s.essay='';s.revealed=false;if(s.stage<(q.stages?.length||0))s.stage++;else{s.index++;s.stage=0}persistSession();if(s.index<s.ids.length)showQuestion();else finishReview()}
function finishReview(){let s=session,pending=s.records.findIndex(x=>x.ok===null);if(pending>=0){let a=s.records[pending],q=qby(a.id);modal('Correção discursiva','<h3>'+esc(q.stem)+'</h3><p class="feedback">'+esc(a.essay)+'</p><p>'+esc(q.why)+'</p><div class="actions">'+btn('Preciso revisar','grade('+pending+',false)')+btn('Atendi aos critérios','grade('+pending+',true)',true)+'</div>');return}
let right=s.records.filter(a=>a.ok).length,seconds=elapsed();db.attempts.push(...s.records);for(let id of uniq(s.ids)){let q=qby(id),ok=s.records.filter(a=>a.id===id).every(a=>a.ok);if(s.review){let r=db.reviews.find(x=>x.key===s.review);if(r){r.done=true;r.ok=ok}}if(!s.review||!ok)for(let d of [1,7]){let due=plus(today(),d),kind='D+'+d;if(!db.reviews.some(r=>r.id===id&&r.due===due&&r.kind===kind))db.reviews.push({key:uid(),id,topic:q.topic,kind,due,done:false})}}
db.sessions.push({at:Date.now(),mode:s.test?'Prova':'Treino',right,total:s.records.length,seconds});save();let summary='<p>'+right+' de '+s.records.length+' respostas corretas · '+seconds+' s</p>'+s.records.map(a=>{let q=qby(a.id),v=a.stage?q.stages[a.stage-1]:q;return '<div class="item"><div>'+pill(a.ok?'Acerto':'Revisar',a.ok?'var(--mint)':'var(--orange)')+'<h3>'+esc(v.stem)+'</h3>'+correction(v,a.choice,a.essay,q)+'</div></div>'}).join('');session=null;persistSession();clearInterval(timerHandle);render();modal('Resultado da sessão',summary)}
function grade(i,ok){session.records[i].ok=ok;persistSession();finishReview()}
function analysisPage(){let all=hist(),qs=filtered(all),ex=uniq(qs.map(q=>q.exam)),covers=window.HISTCOVER||[],hn=window.HISTNOTES||[];return head('Análise das provas','Recorrência dos temas e formas de cobrança da FMP.')+'<div class="panel"><h2>Frequência histórica</h2>'+filterUI(all)+'<p>'+qs.length+' questões históricas · '+ex.length+' provas na seleção.</p>'+(qs.length?'<div class="scroll"><table><tr><th>Tema</th><th>Questões</th><th>Provas com o tema</th><th>Tipos de cobrança</th></tr>'+uniq(qs.map(q=>q.topic)).map(n=>{let group=qs.filter(q=>q.topic===n);return '<tr><td>'+esc(n)+'</td><td>'+group.length+'</td><td>'+uniq(group.map(q=>q.exam)).length+'/'+ex.length+'</td><td>'+esc(uniq(group.map(q=>q.type)).join(', '))+'</td></tr>'}).join('')+'</table></div>':'<p class="empty">Cadastre questões com a origem “Prova anterior” para calcular a distribuição por questão.</p>')+'</div>'+(covers.length?'<div class="panel"><h2>Recorrência nos relatos de prova</h2><p class="empty">Contagem de provas em que cada tema foi mencionado na reconstrução histórica.</p>'+uniq(covers.flatMap(c=>c.topics)).map(n=>[n,covers.filter(c=>c.topics.includes(n)).length]).sort((a,b)=>b[1]-a[1]).map(([n,k])=>'<div class="item"><span class="grow">'+esc(n)+'</span>'+pill(k+'/'+covers.length+' provas')+'</div>').join('')+'</div>':'')+'<div class="panel"><h2>Padrão de cobrança</h2>'+(hn.length?hn.map(x=>'<div class="item"><div><b>'+esc(x.exam)+'</b><p>'+esc(x.text)+'</p></div></div>').join(''):'<p class="empty">Registre observações de cada prova para comparar o que a banca exige.</p>')+db.notes.filter(x=>x.exam).map(x=>'<p class="feedback"><b>'+esc(x.exam)+'</b><br>'+esc(x.text)+'</p>').join('')+'</div>'}
function plan(){let open=db.reviews.filter(r=>!r.done).sort((a,b)=>a.due.localeCompare(b.due));return head('Plano de revisão','Os retestes vencidos vêm primeiro. Depois, retome os temas prioritários.')+'<div class="columns"><div class="panel"><h2>Fila de revisões</h2>'+(dueRows(open)||'<p class="empty">Conclua um treino para programar as primeiras revisões D+1 e D+7.</p>')+'</div><div class="panel">'+agenda()+'</div></div><h2 class="sectiontitle">Sequência de estudo</h2><div class="panel">'+pRows()+'</div>'}
function mastery(){return head('Matriz de domínio','Até 100 pontos por tema, recalculados a cada atividade.')+'<div class="panel"><p>Acertos nas respostas valem 40 pontos, cobertura do banco vale 20, acertos em retestes agendados valem 20 e os cinco itens práticos valem 4 cada.</p><div class="scroll"><table><tr><th>Tema</th><th>Acertos</th><th>Cobertura</th><th>Retestes</th><th>Prática</th><th>Total</th></tr>'+names().map(n=>{let m=matrix(n);return '<tr><td>'+esc(n)+'</td>'+m.map(x=>'<td>'+x+'</td>').join('')+'<td>'+m.reduce((a,b)=>a+b,0)+'/100</td></tr>'}).join('')+'</table></div></div>'}
function startCase(n=null){
 const cases=bank().filter(q=>q.type==='Caso progressivo'&&q.stages?.length&&(!n||q.topic===n));
 const seen=new Set(db.attempts.map(a=>a.id)),fresh=cases.filter(q=>!seen.has(q.id));
 const pool=fresh.length?fresh:cases;
 if(pool.length)start([pool[Math.floor(Math.random()*pool.length)].id],false,null,!n);
}
function selectPractical(n){selectedPractical=n;closeDialog();go('pratica')}
function practical(){
 const n=selectedPractical||ranked()[0]?.n,t=topic(n),qs=bank().filter(q=>q.topic===n);
 const cases=qs.filter(q=>q.stages?.length);
 const catalog=ranked().map(r=>r.n);
 const checklist=t.check.map((v,i)=>'<label class="check"><input type="checkbox" '+(db.checks[n]?.[i]?'checked':'')+' onchange="checkItem('+arg(n)+','+i+',this.checked)"><span><b>'+['Anamnese','Exame físico','Hipótese diagnóstica','Exames esperados','Conduta'][i]+'</b><br>'+esc(v)+'</span></label>').join('');
 return head('Prática do 8º período','Escolha um tema ou sorteie um caso para treinar sem conhecer o diagnóstico.',btn('Caso surpresa','startCase()',false,'flask'))+hacStudyPaths()+
 '<div class="panel"><label>Tema da estação<select onchange="selectedPractical=this.value;render()">'+options(catalog,n)+'</select></label><h2 class="sectiontitle">'+esc(n)+'</h2>'+figuraDoTema(quadroDoTema(n),t.specialty)+'<p>'+qs.length+' questões · '+cases.length+(cases.length===1?' caso progressivo':' casos progressivos')+'</p>'+
 '<div class="actions">'+(cases.length?btn('Iniciar caso clínico','startCase('+arg(n)+')',true,'play'):'')+btn('Treinar questões do tema','start('+arg(qs.map(q=>q.id))+')')+'</div></div>'+
 (t.guia?.figures?.length?'<div class="panel">'+guideAtlasFold(t,true)+'</div>':'')+guidePractical(t)+
 '<div class="panel"><details><summary>Checklist de anamnese, exame e conduta</summary>'+checklist+'</details></div>';
}
function checkItem(n,i,val){(db.checks[n]??=[])[i]=val;save()}
function errorsPage(){let errors=db.attempts.filter(a=>!a.ok).slice().reverse();return head('Caderno de erros','Reveja a decisão, consulte o comentário e refaça a questão.')+'<div class="panel">'+(errors.map(a=>{let q=qby(a.id);if(!q)return '';let v=a.stage?q.stages?.[a.stage-1]||q:q;return '<div class="item"><div class="grow"><small>'+esc(q.topic)+' · '+fmt(a.at)+'</small><b>'+esc(v.stem)+'</b><details><summary>Conferir correção</summary>'+correction(v,a.choice,a.essay,q)+'</details></div>'+btn('Retestar','start(['+arg(q.id)+'])')+'</div>'}).join('')||'<p class="empty">Os erros das sessões concluídas aparecerão aqui.</p>')+'</div>'}
function materials(){return head('Meus materiais','Cadastre, atualize e importe conteúdo no seu espaço de estudos.')+'<div class="panel"><div class="actions">'+btn('Nova questão','questionForm()',true,'plus')+btn('Nova prova','examForm()')+btn('Observação','noteForm()')+btn('Importar JSON','importForm()')+btn('Exportar cópia','exportData()')+'</div><p class="empty">O conteúdo pessoal e o desempenho são salvos na sua conta do Estudo Master. Para trazer seu histórico do Pulso, importe aqui uma cópia JSON exportada de lá.</p></div><div class="panel"><h2>Provas cadastradas</h2>'+ (uniq([...db.exams.map(x=>x.name),...hist().map(q=>q.exam)]).map(x=>'<div class="item"><b>'+esc(x)+'</b><span class="grow"></span>'+bank().filter(q=>q.exam===x).length+' questões</div>').join('')||'<p class="empty">Nenhuma prova cadastrada.</p>')+'</div><div class="panel"><h2>Observações</h2>'+(db.notes.map(x=>'<div class="item"><div class="grow"><small>'+esc([x.topic,x.exam].filter(Boolean).join(' · '))+'</small>'+esc(x.text)+'</div>'+btn('Editar','noteForm('+arg(x.id)+')')+'</div>').join('')||'<p class="empty">Nenhuma observação pessoal.</p>')+'</div><div class="panel"><h2>Conteúdo do banco</h2>'+bank().map(q=>'<div class="item"><div class="grow"><small>'+esc(q.topic)+'</small>'+esc(q.stem)+'</div>'+btn('Editar','questionForm('+arg(q.id)+')')+'</div>').join('')+'</div>'}
function inp(l,k,v='',required=false){return '<label>'+l+'<input name="'+k+'" value="'+esc(v)+'" '+(required?'required':'')+'></label>'}
function area(l,k,v='',required=false){return '<label>'+l+'<textarea name="'+k+'" '+(required?'required':'')+'>'+esc(v)+'</textarea></label>'}
function questionForm(id){let q=qby(id)||{topic:names()[0],type:'Objetiva',level:'N2',options:[],stages:[]};modal(id?'Editar questão':'Cadastrar questão','<form onsubmit="saveQuestion(event,'+arg(id||'')+')">'+inp('Tema','topic',q.topic,true)+inp('Subtema','sub',q.sub)+inp('Prova ou origem','exam',q.exam,true)+inp('Professor','prof',q.prof)+'<label>Tipo<select name="type">'+options(['Objetiva','Discursiva','Caso progressivo'],q.type)+'</select></label><label>Nível<select name="level">'+options(['N1','N2','N3'],q.level)+'</select></label>'+area('Enunciado','stem',q.stem,true)+area('Alternativas (uma por linha, exceto discursiva)','options',q.options.join('\n'))+inp('Número da alternativa correta (a partir de 1)','answer',Number.isInteger(q.answer)?q.answer+1:1)+area('Comentário ou critérios de correção','why',q.why,true)+area('Comentário de cada alternativa (opcional, uma linha por alternativa)','reasons',(q.reasons||[]).join('\n'))+area('Etapas adicionais para caso progressivo (JSON com stem, options, answer de base zero e why)','stages',JSON.stringify(q.stages||[]))+'<label class="check"><input name="historical" type="checkbox" '+(q.historical?'checked':'')+'>Prova anterior (incluir na análise histórica)</label><button class="primary">Salvar questão</button></form>')}
function validStage(s){return s&&typeof s.stem==='string'&&s.stem.trim()&&typeof s.why==='string'&&s.why.trim()&&Array.isArray(s.options)&&s.options.length>=2&&s.options.every(x=>typeof x==='string'&&x.trim())&&Number.isInteger(s.answer)&&s.answer>=0&&s.answer<s.options.length}
function validateQ(q){for(const v of [q,...(Array.isArray(q?.stages)?q.stages:[])]){if(v?.reasons!==undefined&&(!Array.isArray(v.reasons)||(v.reasons.length&&(v.reasons.length!==v.options?.length||!v.reasons.every(r=>typeof r==='string'&&r.trim())))))throw Error('Preencha um comentário por alternativa, na mesma ordem, ou deixe o campo em branco.')}if(!q||!['stem','topic','why','exam','id'].every(k=>typeof q[k]==='string'&&q[k].trim())||!['Objetiva','Discursiva','Caso progressivo'].includes(q.type)||!['N1','N2','N3'].includes(q.level)||typeof q.historical!=='boolean'||!Array.isArray(q.options)||(q.type==='Discursiva'?q.options.length!==0:!validStage(q))||(q.type==='Caso progressivo'&&!(Array.isArray(q.stages)&&q.stages.length&&q.stages.every(validStage))))throw Error('Confira tema, origem, enunciado, alternativas, gabarito e etapas.')}
function saveQuestion(e,id){e.preventDefault();let f=e.target,q=Object.fromEntries(new FormData(f));try{Object.assign(q,{id:id||uid(),options:q.type==='Discursiva'?[]:q.options.split('\n').map(x=>x.trim()).filter(Boolean),reasons:q.type==='Discursiva'||!q.reasons.trim()?[]:q.reasons.split('\n').map(x=>x.trim()),answer:Number(q.answer)-1,historical:f.historical.checked,stages:q.type==='Caso progressivo'?JSON.parse(q.stages):[]});validateQ(q);db.custom=db.custom.filter(x=>x.id!==q.id).concat(q);save();closeDialog();render()}catch(err){alert(err.message)}}
function examForm(){modal('Cadastrar prova','<form onsubmit="addExam(event)">'+inp('Nome da prova','name','',true)+inp('Professor','prof')+area('Observações sobre a cobrança','text')+'<button class="primary">Salvar prova</button></form>')}
function addExam(e){e.preventDefault();let x=Object.fromEntries(new FormData(e.target));if(!db.exams.some(a=>a.name===x.name))db.exams.push(x);if(x.text)db.notes.push({id:uid(),exam:x.name,text:x.text});save();closeDialog();render()}
function noteForm(id){let x=db.notes.find(a=>a.id===id)||{};modal('Observação','<form onsubmit="addNote(event,'+arg(id||'')+')">'+inp('Tema','topic',x.topic)+inp('Prova','exam',x.exam)+area('Observação','text',x.text,true)+'<button class="primary">Salvar</button></form>')}
function addNote(e,id){e.preventDefault();db.notes=db.notes.filter(n=>n.id!==id).concat({...Object.fromEntries(new FormData(e.target)),id:id||uid()});save();closeDialog();render()}
function download(v,name){let u=URL.createObjectURL(new Blob([JSON.stringify(v,null,2)],{type:'application/json'})),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function exportData(){download({format:'pulso-1',...db},'pulso-'+today()+'.json')}
function template(){download({questions:[{...bank()[0],id:'minha-questao-1',historical:false}],exams:[{name:'Minha prova',prof:''}],notes:[{topic:names()[0],exam:'Minha prova',text:'Minha observação'}]},'modelo-pulso.json')}
function importForm(){modal('Importar materiais','<p>Selecione um JSON de questões, provas e observações ou uma cópia do Pulso. A importação combina registros por identificador.</p><div class="actions">'+btn('Baixar modelo','template()')+'</div><label>Arquivo JSON<input type="file" accept=".json,application/json" onchange="readFile(this.files[0])"></label><p id="importmsg" role="status"></p>')}
async function readFile(file){if(!file)return;try{let x=JSON.parse(await file.text()),backup=x.format==='pulso-1',qs=Array.isArray(x)?x:(backup?x.custom:x.questions)||[],es=x.exams||[],ns=x.notes||[];if(!Array.isArray(x)&&!backup&&!['questions','exams','notes'].some(k=>k in x))throw Error('Formato desconhecido. Use o modelo JSON.');qs=qs.map(q=>({...q,id:q.id||uid(),historical:q.historical??false}));qs.forEach(validateQ);if(!es.every(e=>typeof e.name==='string'&&e.name.trim())||!ns.every(n=>typeof n.text==='string'&&n.text.trim()))throw Error('Prova ou observação inválida.');let merge=(a,b,k)=>[...new Map([...a,...b].map(v=>[k(v),v])).values()];let next={...db,custom:merge(db.custom,qs,q=>q.id),exams:merge(db.exams,es,q=>q.name),notes:merge(db.notes,ns.map(n=>({...n,id:n.id||uid()})),q=>q.id)};if(backup){for(let k of ['attempts','sessions','reviews']){if(!Array.isArray(x[k])||!x[k].every(y=>y&&typeof y==='object'&&(k==='reviews'?typeof y.key==='string'&&typeof y.due==='string'&&typeof y.topic==='string':Number.isFinite(y.at))))throw Error('Histórico inválido.');next[k]=merge(db[k],x[k],y=>k==='reviews'?y.key:k==='attempts'?[y.at,y.id,y.stage].join('-'):y.at)}if(!x.checks||!Object.values(x.checks).every(Array.isArray))throw Error('Checklist inválido.');next.checks={...db.checks,...x.checks}}db=next;save();render();$('importmsg').textContent='Importação concluída. '+qs.length+' questões, '+es.length+' provas e '+ns.length+' observações.'}catch(e){$('importmsg').textContent='Falha na importação. '+e.message}}
function render(){let p=location.hash.slice(1)||'inicio';if(p.startsWith('hac/'))p='hac';if(!Object.hasOwn(pages,p))p='inicio';if(page!==p)filters={};page=p;document.body.dataset.section=p;nav();$('crumb').innerHTML=I('book')+' Preparatório Final <span>/</span> <b>'+pages[p][0]+'</b>';$('main').innerHTML=({inicio:home,prioridades:priorities,analise:analysisPage,plano:plan,banco:()=>bankPage(false),sessoes:()=>bankPage(true),pratica:practical,hac:hacPage,erros:errorsPage,dominio:mastery,materiais:materials}[p])();if(session)$('main').insertAdjacentHTML('afterbegin','<div class="secHead"><b>Sessão em andamento</b>'+btn('Retomar sessão','resume()',true)+'</div>')}
function resume(){session.index>=session.ids.length?finishReview():showQuestion()}
try{session=JSON.parse(sessionStorage.getItem(key+'.session'));if(session&&!session.ids.every(qby))session=null}catch{session=null}
$('dlg').addEventListener('close',()=>{clearInterval(timerHandle);render()});window.addEventListener('hashchange',event=>{
 render();
 if(location.hash.startsWith('#hac/')){
  $('main').focus({preventScroll:true});window.scrollTo(0,0);
 }else if(location.hash==='#hac'){
  const previous=new URL(event.oldURL).hash;
  const row=[...document.querySelectorAll('.hac-row')].find(a=>a.hash===previous);
  if(row){row.focus({preventScroll:true});row.scrollIntoView({block:'nearest'});}
  else{$('main').focus({preventScroll:true});window.scrollTo(0,0);}
 }
});render();
