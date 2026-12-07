/* Private report: all report content and progress are retrieved under database RLS. */
(()=>{'use strict';
let account=null,row=null,epoch=0,queue=Promise.resolve(),expanded=true;
const auth=()=>window.MASTER_AUTH, root=()=>document.getElementById('main-content');
const el=(tag,txt,parent)=>{const n=document.createElement(tag);if(txt!=null)n.textContent=txt;if(parent)parent.append(n);return n;};
const clear=()=>{account=null;readingFromFinal=false;window.FinalAnnouncement?.reset();for(const id of ['final-home-link','final-return'])document.getElementById(id)?.remove();document.querySelector('.app-shell')?.removeAttribute('inert');document.body.classList.remove('final-window-open');document.getElementById('final-owner-link')?.remove();document.getElementById('final-owner-window')?.remove();epoch++;row=null;expanded=true;document.getElementById('master-private-panel')?.remove();};
const active=()=>row&&auth()?.user()?.id===row.owner_id&&!document.documentElement.classList.contains('master-auth-locked')&&(!location.hash||location.hash==='#dashboard');
function table(parent,heads,rows){const wrap=el('div',null,parent);wrap.style.overflowX='auto';const t=el('table',null,wrap),h=el('tr',null,el('thead',null,t));heads.forEach(x=>el('th',x,h));const b=el('tbody',null,t);rows.forEach(r=>{const tr=el('tr',null,b);r.forEach(x=>el('td',String(x),tr));});}
function link(parent,title,url){const a=el('a',title,parent);a.href=url;a.target='_blank';a.rel='noopener noreferrer';}
function bars(parent,items,total){items.forEach(([name,n])=>{const r=el('div',null,parent);r.style.margin='10px 0';el('div',name+' — '+n+' ('+(n/total*100).toFixed(1)+'%)',r);const bar=el('progress',null,r);bar.max=total;bar.value=n;bar.style.width='100%';});}
function save(status){const snapshot=JSON.parse(JSON.stringify(row.progress)),id=row.owner_id,token=epoch;queue=queue.catch(()=>{}).then(async()=>{if(token!==epoch||auth()?.user()?.id!==id)return;const {error}=await auth().client().from('master_private_final').update({progress:snapshot}).eq('owner_id',id);if(token===epoch&&status.isConnected)status.textContent=error?'Não foi possível salvar; altere novamente para tentar.':'Progresso salvo na conta.';}).catch(()=>{if(status.isConnected)status.textContent='Falha de conexão.';});}

const mappings=[[/arritm|ecg|bav|fibrila|hipercal/i,'p1','p1arr'],[/tireoide|graves|hashimoto|quervain|nódul/i,'p1','p1tir1','p1tir2'],[/dii|celíac|crohn|retocol|rcu|ccr|colorret/i,'p2','gastro'],[/miasten|esclerose múltipla/i,'p2','neuro3'],[/has|hipertens/i,'p1','p1has'],[/neoplasias hemat|lmc|lma|llc|linfoma|mieloma|hematologia/i,'p2','hema'],[/cushing|addison|adrenais|neuroendócr/i,'p1','p1neuro'],[/guillain|neuropat/i,'p2','neuro2'],[/\bLES\b|\bSAF\b|vasculit/i,'p2','reuma2'],[/emergências onco/i,'p2','onco'],[/diabetes|obesidade|^dm/i,'p1','p1dm'],[/síncope|convuls/i,'p2','neuro1'],[/miopati|esclerose sistêmica|sjögren/i,'p2','reuma1'],[/infecções/i,'p1','p1inf']];
function btn(parent,label,fn,primary=false){const b=el('button',label,parent);b.type='button';b.className='mp-btn'+(primary?' mp-primary':'');b.onclick=fn;return b;}
function chapterFor(id,name){const rules={p1arr:[[/bav|bloqueio|bradicardia/i,3],[/taquicardia/i,1]],p1has:[[/renovascular|secundária/i,3],[/hipocalemia|hiperaldosteron/i,1]],p1tir1:[[/tireoidite|quervain/i,2],[/hashimoto|hipotireoid/i,1]],p1neuro:[[/cushing/i,2]],neuro3:[[/miasten/i,1]],gastro:[[/celíac/i,1],[/ccr|colorret/i,2]],hema:[[/mieloma/i,2],[/linfoma/i,1]],reuma2:[[/vasculit/i,2],[/saf|antifosfol/i,1]],reuma1:[[/sjögren/i,2],[/esclerose sistêmica/i,1]],neuro1:[[/convuls/i,1]],onco:[[/hipercalcemia/i,2]]};return rules[id]?.find(([re])=>re.test(name))?.[1]||0;}
function jump(course,id,kind,name=''){if(!active())return;const topics=course==='p1'?window.MASTER_P1_DATA?.topics:window.MASTER_DATA?.topics;if(!topics?.some(t=>t.id===id))return;if(kind==='focus'){Promise.resolve(window.RouteAssets?.ensure('superfoco')).then(()=>{if(active())window.SuperFoco?.open(course,id);}).catch(()=>{if(active())window.navigate?.('superfoco');});}else window.navigate?.(kind==='lesson'?(course==='p1'?'p1topic':'topic'):(course==='p1'?'qb-p1':'qb-p2'),id,kind==='lesson'?chapterFor(id,name):0);}
function actions(parent,name){const box=el('div',null,parent);box.className='mp-actions';
const finalStation=/cirrose|ascite|child-pugh|encefalopatia|\bpbe\b/i.test(name)?'cirrose':/hipercalemia/i.test(name)?'hipercalemia':'';
if(finalStation)btn(box,finalStation==='cirrose'?'Estação de cirrose ↗':'Estação de hipercalemia ↗',()=>{
 Promise.resolve(window.RouteAssets?.ensure('superfoco'))
  .then(()=>{if(active())window.SuperFoco?.open('final',finalStation);})
  .catch(()=>{if(active())window.navigate?.('superfoco');});
},true);
const seen=new Set();for(const [re,course,...ids] of mappings){if(!re.test(name))continue;for(const id of ids){if(seen.has(id))continue;const t=(course==='p1'?window.MASTER_P1_DATA?.topics:window.MASTER_DATA?.topics)?.find(x=>x.id===id);if(!t)continue;seen.add(id);const group=el('div',null,box);group.className='mp-group';el('small',t.title,group);const b=el('div',null,group);b.className='mp-actions';btn(b,'Aula ↗',()=>jump(course,id,'lesson',name));btn(b,'Questões ↗',()=>jump(course,id,'questions'));btn(b,'Super Foco ↗',()=>jump(course,id,'focus'),true);}}if(!seen.size&&!finalStation){el('small','Módulo específico não identificado.',box);btn(box,'Biblioteca',()=>window.navigate?.('topics'));btn(box,'Banco de questões',()=>window.navigate?.('qb-bank'));}return box;}
function decorate(panel,body,r,p,toggle){panel.classList.add('mp-panel');const intro=panel.querySelector('h2');intro.classList.add('mp-title');const metrics=el('div',null);metrics.className='mp-metrics';for(const [v,l] of [['22','questões recuperadas'],['20','temas prioritários'],['3','finais analisadas']]){const d=el('div',null,metrics);el('strong',v,d);el('small',l,d);}intro.after(metrics);const quick=el('div',null);quick.className='mp-actions';btn(quick,'Banco de questões',()=>window.navigate?.('qb-bank'));btn(quick,'Simulados',()=>window.navigate?.('qb-exam'));btn(quick,'Revisão de erros',()=>window.navigate?.('qb-errors'));btn(quick,'Super Foco',()=>window.navigate?.('superfoco'),true);toggle.before(quick);
const mission=el('aside',null);mission.className='mp-mission';quick.after(mission);el('small','ROTEIRO INTELIGENTE • SEU PRÓXIMO PASSO',mission);const next=el('h3','',mission),summary=el('p','',mission),track=el('progress',null,mission);track.max=r.checklist.length;track.style.width='100%';const nextActions=el('div',null,mission);function updateMission(){const i=r.checklist.findIndex((_,i)=>!p.checked?.[i]);const n=r.checklist.filter((_,i)=>p.checked?.[i]).length;track.value=n;summary.textContent=n+' de '+r.checklist.length+' objetivos concluídos • '+Math.round(n/r.checklist.length*100)+'%';next.textContent=i<0?'Revisão essencial concluída!':r.checklist[i];nextActions.replaceChildren();if(i>=0){actions(nextActions,r.checklist[i]);btn(nextActions,'Marcar como revisado',()=>{const cb=panel.querySelectorAll('.mp-check input[type=checkbox]')[i];if(cb&&!cb.checked)cb.click();},true);}else btn(nextActions,'Revisar erros',()=>window.navigate?.('qb-errors'),true);}
body.addEventListener('change',updateMission);updateMission();
const headings=[...body.querySelectorAll(':scope > h3')],tabs=el('nav',null);tabs.className='mp-tabs';tabs.setAttribute('aria-label','Seções da análise');const names=['Provas','Frequência','Prioridades','Conteúdos','Padrões','Simulação','Cronograma','Checklist','Fontes'];const sections=headings.map((h,i)=>{const sec=el('section');sec.className='mp-section';h.before(sec);let n=h;while(n&&n!==headings[i+1]){const next=n.nextSibling;sec.append(n);n=next;}return sec;});body.prepend(tabs);names.forEach((name,i)=>btn(tabs,name,()=>sections[i]?.scrollIntoView({behavior:'smooth',block:'start'})));
sections[2]?.querySelectorAll('li').forEach(li=>actions(li,li.textContent));sections[3]?.querySelectorAll('h4').forEach(h=>{const d=h.nextElementSibling;if(d){const card=el('article');card.className='mp-topic';h.before(card);card.append(h,d);actions(card,h.textContent);}});
const sim=sections[5];if(sim){const colors=['#087f82','#3d78b8','#8266b8','#cf8e36','#c35d72','#8493a1'];let offset=0;const stops=r.simulation.map(([,n],i)=>{const start=offset;offset+=n*10;return colors[i%colors.length]+' '+start+'% '+offset+'%';});const chart=el('div',null);chart.className='mp-donut';chart.setAttribute('role','img');chart.setAttribute('aria-label','Distribuição hipotética das dez questões: '+r.simulation.map(([s,n])=>s+' '+n).join(', '));chart.style.background='conic-gradient('+stops.join(',')+')';const center=el('span','10 questões',chart);sim.querySelector('h3').after(chart);}
const list=sections[7];if(list){const controls=el('div',null);controls.className='mp-actions';const search=el('input',null,controls);search.type='search';search.placeholder='Buscar no checklist';search.setAttribute('aria-label','Buscar no checklist');let pending=false;const filter=btn(controls,'Somente pendentes',()=>{pending=!pending;filter.textContent=pending?'Todos os itens':'Somente pendentes';apply();});const labels=[...list.querySelectorAll('label')];function apply(){labels.forEach(l=>{l.parentElement.hidden=(pending&&l.querySelector('input')?.checked)||!l.textContent.toLowerCase().includes(search.value.toLowerCase());});}search.oninput=apply;list.insertBefore(controls,labels[0]||null);labels.forEach(l=>{const t=l.textContent;const card=el('div');card.className='mp-check';l.before(card);card.append(l);l.querySelector('input')?.addEventListener('change',apply);actions(card,t);});}}
const css=`
.master-auth-locked #final-owner-window,.master-auth-locked #final-owner-link{display:none!important}
#final-owner-link{display:flex;align-items:center;gap:10px;flex:none;margin:8px 10px 12px;padding:10px 12px;min-height:44px;text-decoration:none;border:1px solid #55ab9c;border-radius:12px;background:#124f4b;color:#fff;font:750 .82rem/1.25 system-ui;letter-spacing:.015em}
#final-owner-link:hover,#final-home-link:hover{background-color:#12655b}
.final-study-icon{display:grid;place-items:center;flex:none;width:30px;height:30px;color:#abffe1;font-size:21px}
.final-study-icon svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#final-home-link{display:flex;align-items:center;gap:16px;padding:clamp(16px,3vw,30px);margin:0 0 22px;border-radius:15px;text-decoration:none;color:#fff;background:linear-gradient(112deg,#103f40,#166956);border:1px solid #4a9c87;min-width:0}
#final-home-link .final-study-icon{width:48px;height:48px;background:#ffffff13;border:1px solid #ffffff38;border-radius:12px}
#final-home-link strong{display:block;color:#fff;font:750 clamp(1.14rem,2.8vw,1.8rem)/1.15 system-ui;letter-spacing:-.035em}
#final-home-link small{display:block;color:#dcf8ef;margin-top:6px;font:500 .88rem/1.4 system-ui}
#final-home-link .final-open{margin-left:auto;white-space:nowrap;background:#c5fae5;color:#0c3d32;border-radius:8px;padding:9px 13px;font-weight:700}
#final-home-link:focus-visible{outline:3px solid #edae43;outline-offset:3px}
@media(min-width:769px){body.side-collapsed #final-owner-link{width:44px;margin:8px auto 12px;padding:0;justify-content:center}body.side-collapsed #final-owner-link .final-label{display:none}}
@media(max-width:640px){#final-home-link{flex-wrap:wrap;gap:10px}#final-home-link .final-open{margin-left:0}#final-home-link .final-study-icon{display:none}}
#final-owner-link:focus-visible{outline:2px solid currentColor}
#master-private-panel .mp-mission{margin:18px 0;border:1px solid var(--mp-line);border-radius:18px;padding:20px;background:linear-gradient(125deg,#0782851c,#07828506)}
#master-private-panel .mp-mission h3{font-size:1.4rem;margin:8px 0}
#master-private-panel .mp-donut{width:170px;aspect-ratio:1;border-radius:50%;display:grid;place-items:center;margin:20px auto}
#master-private-panel .mp-donut span{display:grid;place-items:center;text-align:center;width:70%;aspect-ratio:1;border-radius:50%;background:var(--surface,#f7f4ee);color:#173e42;font-weight:750}
#master-private-panel .mp-mission .mp-group{background:transparent}

#master-private-panel{--mp-accent:#078285;--mp-line:color-mix(in srgb,currentColor 15%,transparent);--mp-soft:color-mix(in srgb,#179a9c 9%,transparent);background:linear-gradient(135deg,var(--mp-soft),transparent 460px);box-shadow:0 12px 40px #0b525414}
#master-private-panel .mp-title{font-size:clamp(1.6rem,3vw,2.5rem);line-height:1.12;letter-spacing:-.035em;margin:12px 0}
#master-private-panel .mp-metrics{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:18px 0}
#master-private-panel .mp-metrics>div{border:1px solid var(--mp-line);border-radius:14px;padding:14px;background:var(--mp-soft)}
#master-private-panel .mp-metrics strong{display:block;font-size:clamp(1.5rem,4vw,2.6rem);line-height:1.1;color:var(--mp-accent)}
#master-private-panel .mp-metrics small{display:block;margin-top:6px}
#master-private-panel .mp-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin:10px 0}
#master-private-panel .mp-group{flex:1 1 220px;min-width:0;border:1px solid var(--mp-line);padding:10px;border-radius:12px}
#master-private-panel .mp-group small{display:block;font-weight:650}
#master-private-panel .mp-btn{border:1px solid var(--mp-line);border-radius:9px;padding:8px 12px;background:transparent;color:inherit;font:inherit;font-size:.85rem;cursor:pointer}
#master-private-panel .mp-btn:hover,#master-private-panel .mp-btn:focus-visible{outline:2px solid #179a9c;outline-offset:2px}
#master-private-panel .mp-primary{background:#087f82;color:white;border-color:#087f82}
#master-private-panel .mp-tabs{display:flex;gap:6px;flex-wrap:wrap;padding:14px 0;border-bottom:1px solid var(--mp-line);margin-top:18px}
#master-private-panel .mp-section{scroll-margin-top:90px;border-top:1px solid var(--mp-line);padding:20px 0}
#master-private-panel .mp-section h3{font-size:1.35rem;margin:0 0 16px;letter-spacing:-.02em}
#master-private-panel .mp-topic,#master-private-panel li,#master-private-panel .mp-check{border:1px solid var(--mp-line);border-radius:14px;padding:14px;margin:10px 0;background:var(--mp-soft)}
#master-private-panel table{width:100%;border-collapse:collapse;font-size:.9rem}
#master-private-panel td,#master-private-panel th{padding:10px;text-align:left;border-bottom:1px solid var(--mp-line)}
#master-private-panel th{background:var(--mp-soft)}
#master-private-panel progress{accent-color:#087f82;height:12px}
#master-private-panel [hidden]{display:none!important}
#master-private-panel input[type=search]{min-width:160px;max-width:100%;padding:9px;border:1px solid var(--mp-line);border-radius:9px;background:transparent;color:inherit}
@media(max-width:560px){#master-private-panel .mp-metrics{gap:5px}#master-private-panel .mp-metrics>div{padding:8px}#master-private-panel .mp-metrics small{font-size:.72rem}}
`;
function styles(){if(!document.getElementById('mp-style')){const s=el('style',css,document.head);s.id='mp-style';}}

const finalURL='./index.html?janela=preparatorio-final';
function finalLink(container,home=false){
 const a=el('a',null,container);
 a.id=home?'final-home-link':'final-owner-link';
 a.href=finalURL;a.target='master_preparatorio_final';a.rel='opener';
 a.setAttribute('aria-label','PREPARATÓRIO FINAL (abre em outra aba)');
 a.title='PREPARATÓRIO FINAL · Abrir em outra aba';
 a.addEventListener('click',event=>{if(document.getElementById('final-owner-window')&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey&&!event.altKey){event.preventDefault();openFinal();}});
 const icon=el('span',null,a);icon.className='final-study-icon';icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<svg viewBox="0 0 24 24"><path d="M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7"/></svg>';
 const label=el('span',null,a);label.className='final-label';
 el(home?'strong':'span','PREPARATÓRIO FINAL',label);
 if(home){el('small','Clínica Médica II · Questões, casos clínicos e revisões',label);el('span','Abrir preparatório',a).className='final-open';}
 return a;
}
function finalAvailable(){return account&&auth()?.user()?.id===account&&!document.documentElement.classList.contains('master-auth-locked');}
let finalFocus=null,masterTitle='',readingFromFinal=false;
function openFinal(area){
 if(!finalAvailable())return;
 readingFromFinal=false;finalFocus=document.activeElement;
 const url=new URL(location.href);url.searchParams.set('janela','preparatorio-final');
 if(area==='hac'||area==='prioridades'){
  url.searchParams.set('area',area);
  const existing=document.querySelector('#final-owner-window iframe');
  if(existing){const win=existing.contentWindow;win.document.getElementById('dlg')?.close();win.location.hash=area;}
 }
 history.replaceState(null,'',url);
 mountFinal();
}
function closeFinal(){
 const wrap=document.getElementById('final-owner-window');if(!wrap)return;
 wrap.hidden=true;document.body.classList.remove('final-window-open');document.querySelector('.app-shell')?.removeAttribute('inert');
 const url=new URL(location.href);url.searchParams.delete('janela');url.searchParams.delete('area');history.replaceState(null,'',url);
 document.title=masterTitle||'Estudo Master';
 finalFocus?.isConnected&&finalFocus.focus();
}
function mountFinal(){
 if(!finalAvailable())return;
 styles();
 const dashboard=!location.hash||location.hash==='#dashboard';
 const dashboardLink=document.getElementById('final-home-link');
 if(dashboard&&root()&&!dashboardLink)root().prepend(finalLink(null,true));
 if(!dashboard)dashboardLink?.remove();
 const lesson=/^#(?:topic|p1topic|superfoco|p2topic)(?:\/|$)/.test(location.hash);
 const back=document.getElementById('final-return');
 if((lesson||readingFromFinal)&&root()&&!back){
  const button=btn(null,'← Voltar ao Preparatório Final',()=>openFinal());button.id='final-return';button.className='btn';root().prepend(button);
 }else if(!lesson&&!readingFromFinal)back?.remove();
 const nav=document.querySelector('#sidebar-nav');
 if(nav&&!document.getElementById('final-owner-link')){nav.before(finalLink(null));}
 if(new URLSearchParams(location.search).get('janela')!=='preparatorio-final')return;
 let wrap=document.getElementById('final-owner-window');
 if(!wrap){
  masterTitle=document.title;
  wrap=el('section',null);wrap.id='final-owner-window';wrap.setAttribute('aria-label','Preparatório Final do Clínica Master');
  const area=new URLSearchParams(location.search).get('area');
  const frame=el('iframe',null,wrap);frame.src='./preparatorio-final/?v=aviso-final-1'+(['hac','prioridades'].includes(area)?'#'+area:'');frame.title='PREPARATÓRIO FINAL · Clínica Master';
  document.body.append(wrap);
 }
 wrap.hidden=false;if(!document.body.classList.contains('final-window-open'))document.body.classList.add('final-window-open');document.querySelector('.app-shell')?.setAttribute('inert','');
 if(document.title!=='PREPARATÓRIO FINAL · Estudo Master')document.title='PREPARATÓRIO FINAL · Estudo Master';
}
window.MasterFinal={
 open:openFinal,
 back:closeFinal,
 async lesson(course,id,chapter=0){
  if(!finalAvailable())return;
  const token=epoch;
  const route=course==='p1'?'p1topic':course==='p2'?'topic':course==='final'?'superfoco':course;
  await window.RouteAssets?.ensure(route);
  if(token!==epoch||!finalAvailable())return;
  readingFromFinal=true;closeFinal();
  if(course==='p1'||course==='p2')window.navigate?.(route,id,chapter);
  else if(course==='final')window.SuperFoco?.open('final',id);
  else window.navigate?.(route);
 }
};
function mount(){mountFinal();if(!active()||!root()||document.getElementById('master-private-panel'))return;const r=row.report,p=row.progress||(row.progress={});const panel=el('section');panel.id='master-private-panel';panel.className='card pad';panel.style.cssText='margin:0 0 20px;border:2px solid #398080;border-radius:18px;padding:clamp(14px,3vw,28px)';root().prepend(panel);styles();el('small','🔒 MASTER PRIVATE • Exclusivo do proprietário',panel);el('h2',r.title,panel);el('p',r.intro,panel);const toggle=el('button',expanded?'Recolher análise':'Abrir análise completa',panel);toggle.className='btn primary';toggle.type='button';toggle.setAttribute('aria-expanded',String(expanded));const body=el('div',null,panel);body.hidden=!expanded;toggle.onclick=()=>{expanded=!expanded;body.hidden=!expanded;toggle.textContent=expanded?'Recolher análise':'Abrir análise completa';toggle.setAttribute('aria-expanded',String(expanded));};
el('h3','1. Provas anteriores',body);r.exams.forEach(([name,id,topics])=>{el('h4',name,body);table(body,['Questão identificada','Tema'],topics.map((x,i)=>[i+1,x]));link(body,'Abrir prova original','https://drive.google.com/file/d/'+id+'/view');});
el('h3','2. Frequência histórica — 22 questões',body);bars(body,r.frequency,22);table(body,['Área','Questões','Frequência'],r.frequency.map(([x,n])=>[x,n,(n/22*100).toFixed(1)+'%']));
el('h3','3. Ranking de prioridades',body);r.ranking.forEach(([name,list])=>{el('h4',name,body);const ol=el('ol',null,body);list.split('; ').forEach(x=>el('li',x,ol));});
el('h3','4. O que estudar',body);r.sections.forEach(([name,desc])=>{el('h4',name,body);el('p',desc,body);});
el('h3','5. Padrões de elaboração da FMP',body);table(body,['Tema','Uma prova','Outra prova'],r.pattern);el('p','Reconhecer apresentações clássicas, escolher exames, diferenciar doenças e indicar condutas.',body);
el('h3','6. Simulação de 10 questões',body);bars(body,r.simulation,10);el('p','Modelo de treinamento, não distribuição oficial.',body);
el('h3','7. Cronograma otimizado',body);const label=el('label','Horas líquidas: ',body),select=el('select',null,label);[4,6,8,12,16].forEach(h=>{const o=el('option',h+' h',select);o.value=h;});select.value=[4,6,8,12,16].includes(p.hours)?p.hours:8;const plan=el('div',null,body);const status=el('p','',body);status.setAttribute('role','status');function schedule(){plan.replaceChildren();r.schedule.forEach(([n,w],i)=>{const item=el('article',null,plan);item.className='mp-topic';el('small','BLOCO '+(i+1)+' • '+Math.round(Number(select.value)*60*w/100)+' MIN',item);el('h4',n,item);actions(item,n);});}schedule();select.onchange=()=>{p.hours=Number(select.value);schedule();save(status);};
el('h3','8. Checklist de revisão',body);const count=el('p','',body),progress=el('progress',null,body);progress.max=r.checklist.length;progress.style.width='100%';p.checked=p.checked||{};function refresh(){const n=r.checklist.filter((_,i)=>p.checked[i]===true).length;count.textContent=n+'/'+r.checklist.length+' concluídos';progress.value=n;}r.checklist.forEach((t,i)=>{const l=el('label',null,body);l.style.cssText='display:flex;gap:10px;align-items:center;margin:8px 0';const cb=el('input',null,l);cb.type='checkbox';cb.checked=p.checked[i]===true;el('span',t,l);cb.onchange=()=>{p.checked[i]=cb.checked;refresh();save(status);};});refresh();
el('h3','9. Fontes e limitações',body);r.sources.forEach(([name,id])=>link(el('p',null,body),name,'https://drive.google.com/drive/folders/'+id));el('p',r.limits,body);decorate(panel,body,r,p,toggle);
}
async function load(){clear();const token=epoch,id=auth()?.user()?.id;if(!id)return;account=id;mountFinal();window.FinalAnnouncement?.schedule();try{const {data,error}=await auth().client().from('master_private_final').select('owner_id,report,progress').eq('owner_id',id).maybeSingle();if(!error&&data&&token===epoch&&auth()?.user()?.id===id){row=data;mount();}}catch{}}
window.addEventListener('master-auth-ready',load);window.addEventListener('master-auth-ended',clear);window.addEventListener('hashchange',()=>{mountFinal();window.FinalAnnouncement?.schedule();if(!active())document.getElementById('master-private-panel')?.remove();else mount();});const observer=new MutationObserver(()=>{mountFinal();window.FinalAnnouncement?.schedule();if(active())mount();else document.getElementById('master-private-panel')?.remove();});observer.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});if(auth()?.user()?.id)load();
})();