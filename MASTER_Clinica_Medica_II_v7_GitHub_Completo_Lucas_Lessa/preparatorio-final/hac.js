'use strict';

const hacLevels = {alta:'Prioridade máxima', media:'Prioridade média', baixa:'Revisão' };
const hacFilter = {priority:'', syndrome:'', group:'priority'};
const hacChecklistLabels = ['Anamnese', 'Exame físico', 'Hipóteses justificadas', 'Exames com achado esperado', 'Conduta e reavaliação'];

function hacBadge(level) {
  return '<span class="hac-badge" data-level="'+esc(level)+'">'+esc(hacLevels[level])+'</span>';
}
function hacCheckKey(s) { return s.base || 'hac/'+s.id; }
function hacCount(s) { return (db.checks[hacCheckKey(s)] || []).slice(0,5).filter(Boolean).length; }
function hacList() { return window.HAC?.stations || []; }
function hacTopic(s) { return s.base ? topic(s.base) : null; }
function hacHref(s) { return '#hac/'+encodeURIComponent(s.id); }
function hacFiltered() {
  return hacList().filter(s=>(!hacFilter.priority || s.priority===hacFilter.priority) &&
    (!hacFilter.syndrome || s.syndrome===hacFilter.syndrome));
}
function hacSelect(key, value) {
  hacFilter[key]=value;
  render();
  document.getElementById('hac-'+key)?.focus({preventScroll:true});
}
function hacOptions(values, selected) {
  return values.map(([id, label])=>'<option value="'+esc(id)+'"'+(id===selected?' selected':'')+'>'+esc(label)+'</option>').join('');
}
function hacExternal(url, title) {
  return safeMediaLink(url)?'<a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a>':'';
}
// Keep HAC-only exercises available to sessions and retests without adding them to the P1/P2 ranking.
let hacQuestions;
function hacQuestion(id) {
  if(!hacQuestions) {
    hacQuestions=new Map();
    for(const s of hacList().filter(s=>s.quiz)) {
      const shared={topic:s.name,sub:s.syndrome,exam:'Autoral · estação HAC',prof:'',historical:false,hac:s.id};
      const vignette=s.case.entry.replace(/(^|[.!]\s+)[^.!?]*\?$/u,'$1').trim();
      const prompt=[vignette,s.case.findings].filter(Boolean).join(' ')+' ';
      const choice={...shared,...s.quiz,id:'hac-'+s.id+'-decisao-v1',type:'Objetiva',stem:prompt+s.quiz.stem,why:s.case.decision};
      const essay={...shared,id:'hac-'+s.id+'-oral-v1',type:'Discursiva',level:'N3',options:[],reasons:[],stem:prompt+'Apresente a hipótese e uma alternativa, dois exames com os achados esperados e a primeira conduta justificada.',why:[s.guia.differential,s.guia.tests,s.case.decision].join(' ')};
      for(const q of [choice,essay])hacQuestions.set(q.id,q);
    }
  }
  return hacQuestions.get(id);
}
function hacPracticeIds(s) {
  return s.base?bank().filter(q=>q.topic===s.base).map(q=>q.id):s.quiz?['hac-'+s.id+'-decisao-v1','hac-'+s.id+'-oral-v1']:[];
}
function hacExercisePanel(s) {
  const ids=hacPracticeIds(s);
  if(!ids.length)return '';
  const attempts=db.attempts.filter(a=>typeof a.ok==='boolean'&&ids.includes(a.id));
  return '<div class="panel"><h2>Exercícios da estação</h2><p>'+ids.length+' questões · '+
    (attempts.length?pct(attempts)+'% de acertos em '+attempts.length+' respostas':'Ainda sem respostas registradas')+'</p><div class="actions">'+
    btn('Modo treino','start('+arg(ids)+',false,null,true)',false,'play')+btn('Modo prova','start('+arg(ids)+',true,null,true)',false,'clock')+'</div></div>';
}
function hacStudyPaths() {
  return '<nav class="hac-paths" aria-label="Escolher preparação">'+
    '<a class="tile" href="#prioridades">'+I('book')+'<span><strong>Matérias do 8º período</strong><small>P1, P2 e ordem de revisão teórica</small></span></a>'+
    '<a class="tile" href="#hac">'+I('flask')+'<span><strong>Prática HAC</strong><small>Estações por síndrome e prioridade de enfermaria</small></span></a></nav>';
}
function hacCriteria() {
  const data=window.HAC;
  return '<details class="guide-fold"><summary>De onde vêm as prioridades?</summary>'+
    '<p>O roteiro do 7º período reúne casos e habilidades observadas no Hospital Alcides Carneiro. As discussões do 8º ajudam a identificar apresentações que voltam a aparecer. A ordem considera presença nos cadernos, utilidade para várias doenças e decisões que o aluno precisa demonstrar ao leito.</p>'+
    '<p>As cores indicam prioridade de estudo. A amostra de anotações não permite calcular a probabilidade de sorteio. No roteiro do 7º, a divisão descrita era 40% anamnese, 20% exame físico e 40% hipóteses. A rubrica atual da final depende da disciplina.</p>'+
    '<div class="actions">'+hacExternal(data.notion,'Roteiro original do 7º período')+hacExternal(data.discussion,'Discussões HAC do 8º período')+'</div></details>';
}
function hacRow(s) {
  const count=hacCount(s);
  const art=quadroDoTema(s.base||s.name,s.id);
  return '<a class="hac-row clinical-card" href="'+esc(hacHref(s))+'">'+miniaturaDoTema(art)+
    '<span class="card-body"><span class="card-meta">'+hacBadge(s.priority)+
    (count?'<small>Checklist '+count+'/5</small>':'')+'</span><strong>'+esc(s.name)+'</strong>'+
    '<small>'+esc(s.syndrome)+'</small><span class="hac-reason">'+esc(s.reason)+'</span></span></a>';
}
function hacIndex() {
  const stations=hacList();
  if(!stations.length)return head('Prática HAC','O catálogo de estações não está disponível nesta sessão. Recarregue o preparatório para tentar novamente.');
  const selected=hacFiltered(), syndromes=uniq(stations.map(s=>s.syndrome));
  const byPriority=hacFilter.group==='priority';
  const groups=byPriority?Object.entries(hacLevels):syndromes.map(v=>[v,v]);
  const select=(label,key,opts)=>'<label>'+label+'<select aria-label="'+esc(label)+'" id="hac-'+key+'" onchange="hacSelect('+arg(key)+',this.value)">'+hacOptions(opts,hacFilter[key])+'</select></label>';
  const list=groups.map(([key,title])=>{
    const group=selected.filter(s=>(byPriority?s.priority:s.syndrome)===key);
    return group.length?'<section class="panel hac-group"><div class="secHead"><h2>'+esc(title)+'</h2><span class="secondary">'+group.length+' '+(group.length===1?'estação':'estações')+'</span></div><div class="clinical-grid">'+group.map(hacRow).join('')+'</div></section>':'';
  }).join('');
  const next=selected.find(s=>hacCount(s)<5)||selected[0];
  return head('Prática HAC','Hospital Alcides Carneiro · preparação para a prova à beira do leito')+
    '<div class="panel hac-intro"><div class="hac-legend">'+Object.keys(hacLevels).map(hacBadge).join('')+'</div>'+
    (next?'<div class="hac-next"><div class="next-station-summary">'+miniaturaDoTema(quadroDoTema(next.base||next.name,next.id))+
      '<div><small>'+esc(hacCount(next)===5?'Revisitar estação':'Próxima estação da seleção')+'</small><h2>'+esc(next.name)+'</h2></div></div>'+
      '<a class="ghost" href="'+esc(hacHref(next))+'">'+I('play')+'Abrir roteiro</a></div>':'')+
    hacCriteria()+'</div><section class="panel"><div class="hac-filters">'+select('Prioridade','priority',[['','Todas as prioridades'],...Object.entries(hacLevels)])+
    select('Síndrome','syndrome',[['','Todas as síndromes'],...syndromes.map(v=>[v,v])])+select('Organizar por','group',[['priority','Prioridade'],['syndrome','Síndrome']])+'</div>'+
    '<div class="hac-controls"><p role="status">'+selected.length+' de '+stations.length+' estações</p>'+controleVisualDoCatalogo()+
    (selected.length?btn('Sortear estação oral','hacDraw()',false,'play'):'')+'</div></section>'+
    (list||'<div class="panel"><p>Nenhuma estação nessa combinação.</p>'+btn('Limpar filtros','hacReset()')+'</div>')+
    (window.HAC.aids.length?'<details class="guide-fold"><summary>Consultas de apoio do 7º período</summary><div class="actions">'+
    window.HAC.aids.map(a=>hacExternal(a.url,a.title)).join('')+'</div></details>':'');
}
function hacReset(){hacFilter.priority='';hacFilter.syndrome='';render();}
function hacCase(s,index=0) {
  if(s.case)return s.case;
  const cases=hacTopic(s)?.guia?.cases||[];
  const c=cases[index % cases.length];
  return c?{entry:c.case,findings:c.cl,decision:[c.diff,c.dx,c.plan,c.risk].filter(Boolean).join(' ')}:null;
}
function hacDraw() {
  const pool=hacFiltered().filter(s=>hacCase(s));
  if(!pool.length)return;
  const s=pool[Math.floor(Math.random()*pool.length)];
  hacOral(s.id,Math.floor(Math.random()*(hacTopic(s)?.guia?.cases?.length||1)));
}
function hacOral(id,index=0) {
  const s=hacList().find(s=>s.id===id), c=s&&hacCase(s,index);
  if(!c)return;
  modal('Estação oral HAC','<div class="guide"><p class="guide-lead">'+esc(c.entry)+'</p>'+
    '<p>Apresente o sintoma-guia, duas perguntas discriminadoras e a manobra que faria primeiro.</p>'+
    '<details class="guide-fold"><summary>Revelar dados do caso</summary>'+guidePoints(c.findings)+
    '<p>Defenda a hipótese, diga o que pesa contra ela e peça os exames com o resultado esperado. Qual é a primeira conduta?</p>'+
    '<details class="guide-key"><summary>Conferir resposta comentada</summary><h3>'+esc(s.name)+'</h3>'+figuraDoTema(quadroDoTema(s.base||s.name,s.id),s.syndrome)+guidePoints(c.decision)+
    btn('Abrir roteiro e checklist','closeDialog();location.hash='+arg(hacHref(s)))+'</details></details></div>');
}
function hacFigures(s) {
  return s.images.map(id=>({id,title:window.HAC.media[id],cue:'Observe o exame antes de abrir a interpretação.'}));
}
function hacChecklist(s,g) {
  const key=hacCheckKey(s);
  const items=hacTopic(s)?.check || [g.history,g.exam,g.differential,g.tests,g.treat];
  return '<details class="guide-fold"><summary>Checklist da estação · <span id="hac-check-count">'+hacCount(s)+'/5</span></summary>'+
    items.map((item,i)=>'<label class="check"><input type="checkbox" '+(db.checks[key]?.[i]?'checked':'')+' onchange="checkItem('+arg(key)+','+i+',this.checked);document.getElementById(\'hac-check-count\').textContent=(db.checks['+arg(key)+']||[]).filter(Boolean).length+\'/5\'"><span><b>'+
      esc(hacChecklistLabels[i])+'</b><br>'+esc(item)+'</span></label>').join('')+'</details>';
}
function hacStation(s) {
  const original=hacTopic(s), g=original?.guia || s.guia;
  if(!g)return hacIndex();
  const entry='<a class="link" href="#hac">← Voltar às estações HAC</a>';
  const figures=original?.guia?.figures || hacFigures(s);
  const atlas=figures.length?guideAtlasFold(original||{name:'hac/'+s.id,guia:{figures}},true):'';
  const related=uniq([...(original?[original.name]:[]),...(s.related||[])]).filter(n=>window.TOPICS.some(t=>t.name===n));
  const links=related.length?'<div class="panel"><h2>No preparatório do 8º período</h2><p>Abra a teoria, os exercícios e as simulações do tema.</p><div class="actions">'+related.map(n=>btn(n,'detail('+arg(n)+')',false,'book')).join('')+'</div></div>':'';
  const refs=(s.refs||[]).map(k=>window.HAC.sources[k]).filter(Boolean);
  const sources=[...(s.source?[hacExternal(s.source,'Abrir ficha de origem no Notion')]:[]),...refs.map(([t,u])=>hacExternal(u,t))];
  const guide=original?guidePractical(original):'<section class="panel guide"><h2>Roteiro à beira do leito</h2><p>Apresente-se, confirme a identificação e peça consentimento. Na instabilidade, chame ajuda e priorize suporte.</p>'+
    guideBedsideJumps(false)+quadrosComparativos(s.name)+guideBedsideBlocks(g)+'</section>';
  const quadro=quadroDoTema(s.base||s.name,s.id);
  const cover=quadro
    ? '<header class="station-cover"><div class="station-heading"><span>'+esc(s.syndrome)+'</span><h1>'+esc(s.name)+'</h1></div>'+
      figuraDoTema(quadro)+'</header>'
    : head(s.name,s.syndrome);
  return entry+cover+'<div class="panel guide"><div class="hac-legend">'+hacBadge(s.priority)+'<span class="secondary">'+esc(s.origin)+'</span></div>'+
    '<p>'+esc(s.reason)+'</p><h2>Resumo da doença</h2><p class="guide-lead">'+guideRich(g.essential)+'</p>'+
    btn('Treinar estação oral','hacOral('+arg(s.id)+')',true,'play')+'</div>'+guide+hacExercisePanel(s)+
    '<div class="panel">'+hacChecklist(s,g)+atlas+'</div>'+links+
    (sources.length?'<details class="guide-fold"><summary>Fontes desta estação</summary><ul>'+sources.map(x=>'<li>'+x+'</li>').join('')+'</ul></details>':'');
}
function hacPage() {
  const id=location.hash.slice('#hac/'.length);
  const s=hacList().find(s=>s.id===id);
  return s?hacStation(s):hacIndex();
}
