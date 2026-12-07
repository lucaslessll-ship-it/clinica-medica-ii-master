'use strict';

// Presentation preserves the original clinical wording and escapes stored content.
function guideRich(text) {
  return esc(text).replace(/(?:[≥≤]\s*)?\b\d+(?:[.,]\d+)?(?:[–-]\d+(?:[.,]\d+)?)?\s*(?:mmol\/L|mm³|mmHg|g\/dL|mg\/dL|g\/kg|mg\/kg|microgramas|mg|g|mL|mm|cm|%|U\/kg\/h)\b/g,'<strong>$&</strong>');
}

function guidePoints(text) {
  if (!text) return '';
  const parts=typeof Intl.Segmenter==='function'
    ? [...new Intl.Segmenter('pt-BR',{granularity:'sentence'}).segment(String(text))].map(s=>s.segment.trim()).filter(Boolean)
    : [String(text)];
  return '<ul class="guide-points">'+parts.map(p=>'<li>'+guideRich(p)+'</li>').join('')+'</ul>';
}

function guideSection(s) {
  const paragraphs=Array.isArray(s.p)?s.p:[s.p].filter(Boolean);
  const table=s.table;
  return '<details class="guide-fold"><summary>'+esc(s.h)+'</summary>'+
    paragraphs.map(guidePoints).join('')+
    (s.list?.length?'<ul class="guide-points">'+s.list.map(x=>'<li>'+guideRich(x)+'</li>').join('')+'</ul>':'')+
    (table?.rows?.length?'<div class="scroll"><table><thead><tr>'+table.head.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+
      table.rows.map(row=>'<tr>'+row.map(c=>'<td>'+guideRich(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>':'')+
    (s.after?guidePoints(s.after):'')+'</details>';
}

function guideBlock(title,body,kind='detail',icon='book',id='') {
  return body?'<section class="guide-block" data-kind="'+kind+'"'+(id?' id="'+id+'"':'')+'><h3>'+I(icon)+esc(title)+'</h3>'+guidePoints(body)+'</section>':'';
}

function guideSources(t) {
  const links=new Map();
  for(const ref of t.guia.refs||[])if(/^https:\/\//.test(ref.url))links.set(ref.url,ref.title);
  for(const url of [t.source,...(window.fontesTreino[t.name]||[])]) {
    if(/^https:\/\//.test(url)&&!links.has(url))links.set(url,new URL(url).hostname);
  }
  return '<details class="guide-fold"><summary>Fontes para conferir</summary><ul>'+[...links].map(([url,title])=>
    '<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a></li>').join('')+'</ul></details>';
}

const masterLessons={
  'Cirrose e complicações':['final','cirrose',0],
  'Arritmias e ECG':['p1','p1arr',0],
  'Síncope e convulsão':['p2','neuro1',0],
  'Síndrome de Guillain-Barré':['p2','neuro2',0],
  'Doença celíaca':['p2','gastro',1],
  'Emergências oncológicas':['p2','onco',0],
  'Lúpus e nefrite':['p2','reuma2',0],
  'Miastenia':['p2','neuro3',1],
  'Bradiarritmias e bloqueios AV':['p1','p1arr',3],
  'Hipertensão renovascular':['p1','p1has',3],
  'Hipófise e prolactina':['p1','p1neuro',1],
  'Mieloma':['p2','hema',2],
  'Síndrome de Cushing':['p1','p1neuro',2],
  'Nódulo tireoidiano':['p1','p1tir2',0],
  'Esclerose múltipla':['p2','neuro3',0],
  'Leucemia mieloide crônica':['p2','hema',0],
  'Tireoidites':['p1','p1tir1',2],
  'Insuficiência adrenal':['p1','p1neuro',0],
  'Câncer colorretal':['p2','gastro',2],
  'Doença inflamatória intestinal':['p2','gastro',0],
  'Linfomas':['p2','hema',1],
  'Conceitos básicos em telemedicina':['p1','p1tele',0],
  'Principais infecções na Clínica Médica':['p1','p1inf',0],
  'Hipertensão arterial em situações especiais':['p1','p1has',0],
  'Diabetes em situações especiais':['p1','p1dm',0],
  'Miopatias inflamatórias':['p2','reuma1',0],
  'Esclerose sistêmica':['p2','reuma1',1],
  'Síndrome de Sjögren':['p2','reuma1',2],
  'Síndrome antifosfolípide':['p2','reuma2',1],
  'Vasculites':['p2','reuma2',2]
};

function guideMasterLink(t) {
  const lesson=masterLessons[t.name];
  if(!lesson)return '';
  return '<div class="lesson-links"><p>Continue este tema nas aulas do Clínica Master.</p>'+
    btn('Abrir aula no Clínica Master','openMasterLesson('+lesson.map(arg).join(',')+')',false,'book')+'</div>';
}

function guideJumps(links) {
  return '<nav class="guide-jumps" aria-label="Seções da leitura">'+links.map(([id,label,icon])=>
    '<a href="#'+id+'" data-guide-jump="'+id+'">'+I(icon)+esc(label)+'</a>').join('')+'</nav>';
}

document.addEventListener('click',event=>{
  const link=event.target.closest('a[data-guide-jump]');
  if(!link)return;
  const target=link.closest('.guide')?.querySelector('#'+link.dataset.guideJump);
  if(!target)return;
  event.preventDefault();
  target.setAttribute('tabindex','-1');
  target.focus({preventScroll:true});
  target.scrollIntoView({block:'start'});
});

function guideBedsideJumps(withCases) {
  const steps=[
    ['bedside-history','Anamnese','chat'],['bedside-exam','Exame físico','stethoscope'],
    ['bedside-hypotheses','Hipóteses','target'],['bedside-tests','Exames','flask'],
    ['bedside-plan','Conduta','plan'],['bedside-follow','Reavaliação','loop']
  ];
  if(withCases)steps.push(['bedside-stations','Estações','play']);
  return guideJumps(steps);
}

function guideBedsideBlocks(g) {
  return '<div class="guide-grid">'+
    guideBlock('Anamnese · como perguntar',g.history,'detail','chat','bedside-history')+
    guideBlock('Exame físico · como executar',g.exam,'detail','stethoscope','bedside-exam')+'</div>'+
    guideMethod()+'<div class="guide-grid">'+
    guideBlock('Hipóteses e achados discriminadores',g.differential,'detail','target','bedside-hypotheses')+
    guideBlock('Exames e achados esperados',g.tests,'detail','flask','bedside-tests')+'</div>'+
    guideBlock('Conduta inicial',g.treat,'action','plan','bedside-plan')+
    guideBlock('Reavaliação e seguimento',g.follow,'watch','loop','bedside-follow');
}

function guideTheory(t) {
  const g=t.guia;
  if(!g)return '<div class="guide">'+guidePoints(t.theory)+guideMasterLink(t)+'</div>';
  return '<div class="guide">'+guideJumps([['theory-essential','Essencial','book'],['theory-decisions','Hipóteses','target'],['theory-tests','Exames','flask'],['theory-plan','Conduta','plan'],['theory-depth','Aprofundar','layers']])+
    '<section id="theory-essential"><h2>O essencial para a final</h2><p class="guide-lead">'+guideRich(g.essential)+'</p><div class="guide-intro">'+guidePoints(t.theory)+'</div></section>'+quadrosComparativos(t.name)+
    '<div class="guide-grid" id="theory-decisions">'+guideBlock('O que diferencia as hipóteses',g.differential,'detail','target')+
    guideBlock('Exames e achados esperados',g.tests,'detail','flask','theory-tests')+'</div>'+
    guideBlock('Conduta inicial',g.treat,'action','plan','theory-plan')+guideBlock('Reavaliação e seguimento',g.follow,'watch','loop')+
    '<section id="theory-depth"><h3 class="sectiontitle">Aprofundar o tema</h3>'+g.sections.map(guideSection).join('')+'</section>'+
    guideMasterLink(t)+guideSources(t)+'</div>';
}

function guideMethod() {
  return '<details class="guide-fold"><summary>Como construir e defender uma hipótese</summary>'+
    '<ol class="guide-route">'+
    '<li><strong>Síndrome</strong>Resuma perfil, tempo de evolução, síndrome e gravidade em uma frase.</li>'+
    '<li><strong>Hipóteses</strong>Escolha a causa mais provável, uma concorrente e a condição perigosa a excluir.</li>'+
    '<li><strong>Discriminador</strong>Defina a pergunta, a manobra ou o exame que mudaria sua decisão.</li>'+
    '<li><strong>Decisão</strong>Apresente a primeira conduta e o que vai reavaliar.</li></ol>'+
    '<p>“Minha principal hipótese é ___ porque ___. Preciso excluir ___ por ___. Vou ___ agora e reavaliar ___.” Registre como não investigado o dado que ainda falta.</p></details>';
}

function guidePractical(t) {
  const g=t.guia;
  if(!g)return '';
  const stations=g.cases.map((c,i)=>'<details class="guide-fold"><summary>Estação '+(i+1)+'</summary><p class="guide-lead">'+esc(c.case)+'</p>'+
    '<p>Apresente a síndrome, a hipótese mais provável, uma alternativa e a primeira decisão. Qual achado mudaria a sua conduta?</p>'+
    '<details class="guide-key"><summary>Conferir o raciocínio</summary>'+guideBlock('Síntese',c.cl,'detail','clip')+guideBlock('Diferenciais',c.diff,'detail','target')+
    guideBlock('Investigação',c.dx,'detail','flask')+guideBlock('Conduta',c.plan,'action','bolt')+guideBlock('O que vigiar',c.risk,'watch','alert')+'</details></details>').join('');
  return '<section class="panel guide"><h2>À beira do leito</h2><p>Apresente-se, confirme a identificação, explique a avaliação e peça consentimento. Em instabilidade, priorize suporte e ajuda.</p>'+
    guideBedsideJumps(true)+quadrosComparativos(t.name)+guideBedsideBlocks(g)+
    '<section id="bedside-stations"><h3 class="sectiontitle">Treino oral da estação</h3>'+stations+'</section>'+guideMasterLink(t)+guideSources(t)+'</section>';
}

function guideAtlas(t,blind=false) {
  const figures=t.guia?.figures||[];
  if (!figures.length) return '';
  return '<div class="guide-atlas" data-atlas-topic="'+esc(t.name)+'" data-blind="'+blind+'"><label>Escolher imagem<select>'+
    figures.map((f,i)=>'<option value="'+i+'">'+(blind?'Imagem '+(i+1):esc(f.title))+'</option>').join('')+
    '</select></label><div class="atlas-frame" aria-live="polite"></div></div>';
}

function guideAtlasFold(t,blind=false) {
  const count=t.guia?.figures?.length;
  return count ? '<details class="guide-fold atlas-fold"><summary>'+(blind?'Praticar leitura de imagens':'Consultar imagens do tema')+
    ' ('+count+')</summary>'+guideAtlas(t,blind)+'</details>' : '';
}

function safeMediaLink(url) {
  try { return new URL(url).protocol==='https:' ? url : ''; } catch { return ''; }
}

async function drawGuideImage(atlas) {
  const name=atlas.dataset.atlasTopic;
  const station=name.startsWith('hac/')?hacList().find(s=>s.id===name.slice(4)):null;
  const figures=station?hacFigures(station):topic(name).guia?.figures||[];
  const choice=atlas.querySelector('select').value, f=figures[Number(choice)];
  const frame=atlas.querySelector('.atlas-frame');
  if (!f||!frame||frame.dataset.choice===choice) return;
  frame.dataset.choice=choice;
  const active=()=>atlas.isConnected&&frame.dataset.choice===choice;
  const blind=atlas.dataset.blind==='true';
  frame.textContent='Carregando imagem…';
  const origin=safeMediaLink(f.page);
  const link=(url,title)=>url?'<a target="_blank" rel="noopener noreferrer" href="'+esc(url)+'">'+esc(title)+'</a>':'';
  const errorMarkup='<p>Não foi possível carregar a imagem. '+link(origin,'Abrir a fonte')+'</p><button type="button" class="ghost" data-retry-image>Tentar novamente</button>';
  try {
    let src=safeMediaLink(f.src),credit=f.credit||'',caption='',marks=[];
    if (f.id) {
      const auth=parent.MASTER_AUTH,owner=auth?.user()?.id;
      if (!owner) throw Error();
      const {data,error}=await auth.client().from('lesson_images').select('mime,data,caption,credit,marks').eq('id',f.id).single();
      if (error||auth.user()?.id!==owner||!/^image\/(?:webp|jpeg|png|gif|avif)$/.test(data?.mime)||!data.data) throw Error();
      src='data:'+data.mime+';base64,'+data.data;
      credit=data.credit||'';caption=data.caption||'';marks=Array.isArray(data.marks)?data.marks:[];
    }
    if (!src) throw Error();
    if (!active()) return;
    const attribution=[esc(credit),link(origin,'Fonte da figura'),link(safeMediaLink(f.licurl),f.license)||esc(f.license)].filter(Boolean).join(' · ');
    const findings=marks.filter(m=>m&&m.t).map(m=>'<li><b>'+esc(m.t)+'</b> '+esc(m.d||'')+'</li>').join('');
    frame.innerHTML='<figure><div class="atlas-surface"><img alt="'+esc(blind?'Exame para interpretação independente':f.title)+'"></div>'+
      '<button type="button" class="ghost atlas-zoom" aria-pressed="false">Ampliar imagem</button>'+
      '<figcaption><details class="guide-key"'+(blind?'':' open')+'><summary>'+(blind?'Revelar achado e interpretação':'Leitura do achado')+'</summary>'+
      '<strong>'+esc(f.title)+'</strong><p>'+esc(f.cue)+'</p>'+(caption?'<p>'+esc(caption)+'</p>':'')+
      (findings?'<ul>'+findings+'</ul>':'')+'</details><small>'+attribution+'</small></figcaption></figure>';
    const img=frame.querySelector('img');
    img.onerror=()=>{if(active())frame.innerHTML=errorMarkup;};
    img.src=src;
  } catch {
    if (active()) frame.innerHTML=errorMarkup;
  }
}

document.addEventListener('toggle',e=>{
  if (e.target.matches('details.atlas-fold[open]')) drawGuideImage(e.target.querySelector('.guide-atlas'));
},true);
document.addEventListener('change',e=>{
  if (e.target.matches('.guide-atlas select')) drawGuideImage(e.target.closest('.guide-atlas'));
});
document.addEventListener('click',e=>{
  const button=e.target.closest('.atlas-zoom,[data-retry-image]');
  if (!button) return;
  const atlas=button.closest('.guide-atlas');
  if (button.hasAttribute('data-retry-image')) {
    delete atlas.querySelector('.atlas-frame').dataset.choice;
    drawGuideImage(atlas); return;
  }
  const zoomed=atlas.querySelector('.atlas-surface').classList.toggle('zoomed');
  button.setAttribute('aria-pressed',String(zoomed));
  button.textContent=zoomed?'Reduzir imagem':'Ampliar imagem';
});
