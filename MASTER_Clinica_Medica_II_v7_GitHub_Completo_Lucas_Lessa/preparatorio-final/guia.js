'use strict';

function guideSection(s) {
  const paragraphs = Array.isArray(s.p) ? s.p : [s.p].filter(Boolean);
  const table = s.table;
  return '<details class="guide-fold"><summary>'+esc(s.h)+'</summary>'+
    paragraphs.map(p=>'<p>'+esc(p)+'</p>').join('')+
    (s.list?.length ? '<ul>'+s.list.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul>' : '')+
    (table?.rows?.length ? '<div class="scroll"><table><thead><tr>'+table.head.map(c=>'<th scope="col">'+esc(c)+'</th>').join('')+'</tr></thead><tbody>'+
      table.rows.map(row=>'<tr>'+row.map(c=>'<td>'+esc(c)+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>' : '')+
    (s.after ? '<p>'+esc(s.after)+'</p>' : '')+'</details>';
}

function guideBlock(title,body) {
  return body ? '<section class="guide-block"><h3>'+esc(title)+'</h3><p>'+esc(body)+'</p></section>' : '';
}

function guideSources(t) {
  const links=new Map();
  for (const ref of t.guia.refs||[]) if (/^https:\/\//.test(ref.url)) links.set(ref.url,ref.title);
  for (const url of [t.source,...(window.fontesTreino[t.name]||[])]) {
    if (/^https:\/\//.test(url)&&!links.has(url)) links.set(url,new URL(url).hostname);
  }
  return '<details class="guide-fold"><summary>Fontes para conferir</summary><ul>'+[...links].map(([url,title])=>
    '<li><a href="'+esc(url)+'" target="_blank" rel="noopener noreferrer">'+esc(title)+'</a></li>').join('')+'</ul></details>';
}

function guideTheory(t) {
  const g=t.guia;
  if (!g) return '<p>'+esc(t.theory)+'</p>';
  return '<div class="guide"><h2>O essencial para a final</h2><p class="guide-lead">'+esc(g.essential)+'</p><p>'+esc(t.theory)+'</p>'+
    guideBlock('O que diferencia as hipóteses',g.differential)+guideBlock('Exames e achados esperados',g.tests)+
    guideBlock('Conduta inicial',g.treat)+guideBlock('Reavaliação e seguimento',g.follow)+
    '<h3 class="sectiontitle">Aprofundar o tema</h3>'+g.sections.map(guideSection).join('')+guideSources(t)+'</div>';
}

function guideMethod() {
  return '<details class="guide-fold"><summary>Como construir e defender uma hipótese</summary><ol>'+
    '<li><strong>Resuma em uma frase.</strong> Una perfil do paciente, tempo de evolução, síndrome e achado de gravidade.</li>'+
    '<li><strong>Proponha alternativas.</strong> Nomeie a causa mais provável, uma concorrente e a condição perigosa que precisa excluir.</li>'+
    '<li><strong>Faça uma previsão.</strong> Diga qual pergunta, manobra ou exame favoreceria uma hipótese sobre a outra. Descreva como o resultado alteraria a sua decisão.</li>'+
    '<li><strong>Feche a apresentação.</strong> “Minha principal hipótese é ___ porque ___. Preciso excluir ___ por ___. Vou ___ agora e reavaliar ___.” Registre como não investigado o dado que ainda falta.</li></ol></details>';
}

function guidePractical(t) {
  const g=t.guia;
  if (!g) return '';
  const stations=g.cases.map((c,i)=>'<details class="guide-fold"><summary>Estação '+(i+1)+'</summary><p class="guide-lead">'+esc(c.case)+'</p>'+
    '<p>Apresente a síndrome, a hipótese mais provável, uma alternativa e a primeira decisão. Qual achado mudaria a sua conduta?</p>'+
    '<details class="guide-key"><summary>Conferir o raciocínio</summary>'+guideBlock('Síntese',c.cl)+guideBlock('Diferenciais',c.diff)+
    guideBlock('Investigação',c.dx)+guideBlock('Conduta',c.plan)+guideBlock('O que vigiar',c.risk)+'</details></details>').join('');
  return '<section class="panel guide"><h2>À beira do leito</h2><p>Apresente-se, confirme a identificação, explique a avaliação e peça consentimento. Em instabilidade, priorize suporte e ajuda.</p>'+
    guideBlock('Anamnese · como perguntar',g.history)+guideBlock('Exame físico · como executar',g.exam)+
    guideMethod()+guideBlock('Hipóteses neste tema',g.differential)+guideBlock('Exames e resultados esperados',g.tests)+
    guideBlock('Conduta e tratamento',g.treat)+guideBlock('Reavaliação',g.follow)+
    '<h3 class="sectiontitle">Treino oral da estação</h3>'+stations+guideSources(t)+'</section>';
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
  const figures=topic(atlas.dataset.atlasTopic).guia?.figures||[];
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
