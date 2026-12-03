/* Motor comum dos cursos em camadas (Hemograma, Antimicrobianos).
   Mesmo desenho dos cursos de POCUS e ECG: módulos com objetivos, seções,
   erros comuns, questões e fontes, mais um banco de casos para resolver.
   Progresso salvo em store.study[key]. Imagens, quando houver, vêm da base
   privada (LessonImages) pela chave '<key>_<id>'. */
const CourseKit=(()=>{
'use strict';
function reviseCases(cases,revisions={}){
 return cases.map(item=>({...item,stages:item.stages?.map(previous=>{
  const revision=revisions[previous.id];
  return revision?{...previous,...revision,id:previous.id+'-v2',previousVersion:previous}:previous;
 })}));
}
function create(cfg){
  const {global:G,key,route,label,REFS,MODULES,CASES}=cfg;
  let view=null,current=null;
  const order=cfg.moduleOrder?.map(id=>MODULES.findIndex(m=>m.id===id)).filter(i=>i>=0)||MODULES.map((_,i)=>i);
  // Distribui a posição da alternativa correta, para a resposta não cair sempre na mesma letra.
  MODULES.forEach(m=>{if(window.ReadingTime)m.min=ReadingTime.minutes(m);});
  function position(question,to){
   if(to===question.a)return question;
   const from=question.a,options=[...question.o];
   [options[to],options[from]]=[options[from],options[to]];question.o=options;
   question.a=to;return question;
  }
  MODULES.forEach((m,mi)=>m.quiz.forEach((question,qi)=>{
   const to=(mi+qi*2+1)%question.o.length;
   const original=position(question,to),revision=cfg.revisions?.[question.id||m.id+'_'+qi];
   if(revision)m.quiz[qi]={...original,...revision,version:2,previousVersion:original};
  }));
  const itemId=(module,index)=>module.id+'_'+index+(module.quiz[index].version?'-v'+module.quiz[index].version:'');
  function st(){const s=store.study||(store.study={version:1,since:new Date().toISOString(),reviews:{},steps:{},settings:{intervals:[1,3,7],dailyLimit:20}});const p=s[key]||(s[key]={});p.done=p.done||{};p.quiz=p.quiz||{};p.seen=p.seen||{};return p;}
  const doneCount=()=>MODULES.filter(m=>st().done[m.id]).length;
  const seenCount=()=>CASES.filter(c=>st().seen[c.id]).length;
  function quizScore(m){const q=st().quiz;let right=0,answered=0;m.quiz.forEach((x,i)=>{const v=q[itemId(m,i)];if(Number.isInteger(v)){answered++;if(v===x.a)right++;}});return {right,answered,total:m.quiz.length};}
  function quizItem(mi,qi){
    const m=MODULES[mi],x=m.quiz[qi],saved=st().quiz,chosen=saved[itemId(m,qi)],answered=Number.isInteger(chosen);
    const format=x.version?escapeHtml:String,previous=x.previousVersion,oldChoice=saved[m.id+'_'+qi];
    const history=previous&&Number.isInteger(oldChoice)?`<details class="pocus-quiz-history"><summary>Ver minha resposta anterior</summary><p>${previous.q}</p><p><strong>Sua escolha:</strong> ${previous.o[oldChoice]||''}</p><p><strong>Gabarito anterior:</strong> ${previous.o[previous.a]}</p><p>${previous.why}</p></details>`:'';
    const options=x.o.map((o,oi)=>{
      const state=answered?(oi===x.a?' right':x.version||oi===chosen?' wrong':''):'';
      const verdict=answered&&x.version?`<small class="pocus-quiz-verdict">${oi===x.a?'Correta':'Incorreta'}${oi===chosen?' · Sua escolha':''}</small>`:'';
      const comment=answered&&x.version?`<p class="pocus-quiz-comment">${escapeHtml(x.explanations[oi])}</p>`:'';
      const button=`<button type="button" class="pocus-q-opt${state}" aria-pressed="${chosen===oi}" onclick="${G}.answer(${mi},${qi},${oi})"><b>${'ABCD'[oi]}</b><span>${format(o)}${verdict}</span></button>`;
      return x.version?`<div>${button}${comment}</div>`:button;
    }).join('');
    return `<fieldset class="pocus-q" id="${key}q-${mi}-${qi}"><legend><span>Questão ${qi+1}</span>${format(x.q)}</legend>${history}<div class="pocus-q-options">${options}</div>
      ${answered?`<p class="pocus-q-why" role="status"><strong>${chosen===x.a?'Correto.':'Resposta: '+'ABCD'[x.a]+'.'}</strong> ${format(x.why)}</p>${x.sourceUrl?`<a href="${escapeHtml(x.sourceUrl)}" target="_blank" rel="noopener noreferrer">Abrir referência da questão ↗</a>`:''}`:''}</fieldset>`;
  }
  function tableMarkup(t){return `<div class="pocus-table-wrap"><table class="pocus-table"><thead><tr>${t.head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${t.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;}
  function sectionMarkup(s){
    return `<section class="pocus-sec"><h3>${s.h}</h3>${(s.p||[]).map(t=>`<p>${t}</p>`).join('')}${s.list?`<ul>${s.list.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}${s.table?tableMarkup(s.table):''}${s.after?`<p>${s.after}</p>`:''}</section>`;
  }
  function courseImages(m){
    if(!window.LessonImages)return '';
    const study=cfg.imageStudies?.[m.id];
    if(study)return `<section class="pocus-sec clinical-course-study"><h3>${study.title}</h3><p>${study.guide}</p>${study.groups.map(([imageKey,include])=>LessonImages.slot(imageKey,'pocus-sec',cfg.imageExclude||[],cfg.imageCaptions||{},{include,title:'Exames reais para leitura guiada'})).join('')}</section>`;
    return (m.imageKeys||(cfg.images!==false?[key+'_'+m.id]:[])).map(imageKey=>LessonImages.slot(imageKey,'pocus-sec',cfg.imageExclude||[],cfg.imageCaptions||{})).join('');
  }
  const refItem=r=>REFS[r].u?`<li><a href="${REFS[r].u}" target="_blank" rel="noopener">${REFS[r].t}</a></li>`:`<li>${REFS[r].t}</li>`;
  function moduleView(mi){
    const m=MODULES[mi],done=!!st().done[m.id];window.MasterActivity?.setContext(key+':'+m.id);
    if(typeof cfg.moduleOverride==='function'){
      const custom=cfg.moduleOverride({module:m,index:mi,done,global:G,courseKey:key,quizItem:qi=>quizItem(mi,qi),refs:m.refs.map(refItem).join(''),state:st()});
      if(typeof custom==='string')return custom;
    }
    const position=order.indexOf(mi),previous=order[position-1],next=order[position+1];
    return `<nav class="pocus-crumb" aria-label="${cfg.title}"><button type="button" class="btn" onclick="${G}.open(null)">← Todos os módulos</button><span>Módulo ${position+1} de ${MODULES.length}</span></nav>
    <article class="card pad pocus-module"><span class="kicker">${m.layer}</span><h1 class="pocus-title">${m.title}</h1><p class="pocus-lead">${m.summary}</p>
    ${previous!==undefined&&!cfg.moduleOrder?`<p class="info-notice">Este módulo usa o que foi visto em "${MODULES[previous].title}". Se algo parecer novo, volte um passo.</p>`:''}
    <section class="pocus-goals"><h3>Ao final, você deve conseguir</h3><ul>${m.goals.map(g=>`<li>${g}</li>`).join('')}</ul></section>
    ${m.sections.map((section,si)=>sectionMarkup(section)+(typeof cfg.sectionAddon==='function'?cfg.sectionAddon(m,si):'')).join('')}
    ${typeof cfg.extraModule==='function'?cfg.extraModule(m,mi):''}
    ${courseImages(m)}
    <section class="pocus-sec pocus-pitfalls"><h3>Erros comuns</h3><ul>${m.pitfalls.map(t=>`<li>${t}</li>`).join('')}</ul></section>
    <section class="pocus-sec"><h3>Fixação</h3><p class="subtle">Responda antes de ver o comentário. As respostas ficam salvas no seu progresso.</p>${m.quiz.map((_,qi)=>quizItem(mi,qi)).join('')}</section>
    <section class="pocus-sec pocus-refs"><h3>Fontes deste módulo</h3><ul>${m.refs.map(refItem).join('')}</ul><p>${cfg.refNote}</p></section>
    <label class="pocus-done"><input type="checkbox" ${done?'checked':''} onchange="${G}.complete('${m.id}',this.checked)"> Estudei este módulo e respondi às questões</label>
    <div class="pocus-pager">${previous!==undefined?`<button type="button" class="btn" onclick="${G}.open(${previous})">← ${MODULES[previous].title}</button>`:'<span></span>'}${next!==undefined?`<button type="button" class="btn primary" onclick="${G}.open(${next})">${MODULES[next].title} →</button>`:`<button type="button" class="btn primary" onclick="${G}.open(null)">Concluir e voltar ao curso</button>`}</div></article>`;
  }
  function caseView(ci){
    const c=CASES[ci],seen=!!st().seen[c.id];window.MasterActivity?.setContext(key+':'+c.id,'case_open');
    return `<nav class="pocus-crumb" aria-label="${cfg.bankTitle}"><button type="button" class="btn" onclick="${G}.bank()">← Todos os casos</button><span>Caso ${ci+1} de ${CASES.length}</span></nav>
    <article class="card pad pocus-module"><span class="kicker">${c.focus}</span><h1 class="pocus-title">Caso ${ci+1}</h1><p class="pocus-lead">${c.stem}</p>
    ${c.table?`<section class="pocus-sec"><h3>${c.tableTitle||'Dados'}</h3>${tableMarkup(c.table)}</section>`:''}
    <section class="pocus-sec"><h3>Sua tarefa</h3><p>${c.ask}</p><p class="subtle">${cfg.caseHint}</p></section>
    <details class="pocus-script"><summary>Ver a resolução comentada</summary><ul>${c.answer.map(a=>`<li>${a}</li>`).join('')}</ul></details>
    <label class="pocus-done"><input type="checkbox" ${seen?'checked':''} onchange="${G}.markSeen('${c.id}',this.checked)"> Resolvi este caso</label>
    <div class="pocus-pager">${ci?`<button type="button" class="btn" onclick="${G}.caseOpen(${ci-1})">← Caso ${ci}</button>`:'<span></span>'}${ci<CASES.length-1?`<button type="button" class="btn primary" onclick="${G}.caseOpen(${ci+1})">Caso ${ci+2} →</button>`:`<button type="button" class="btn primary" onclick="${G}.bank()">Voltar aos casos</button>`}</div></article>`;
  }
  function bankView(){
    const n=seenCount(),pct=Math.round(n/CASES.length*100);
    return `<nav class="pocus-crumb" aria-label="${cfg.title}"><button type="button" class="btn" onclick="${G}.open(null)">← ${cfg.title}</button><span>${cfg.bankTitle}</span></nav>
    ${header('TREINO',cfg.bankHeading,cfg.bankLead)}
    ${section('Seu progresso',`<div class="card pad pocus-progress"><div class="pocus-progress-head"><strong>${n} de ${CASES.length} casos resolvidos</strong><span>${pct}%</span></div><div class="progress-track" role="progressbar" aria-label="Progresso nos casos" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-fill" style="width:${pct}%"></div></div></div>
    <ol class="pocus-grid">${CASES.map((c,i)=>{const d=!!st().seen[c.id];return `<li><button type="button" class="pocus-card${d?' done':''}" onclick="${G}.caseOpen(${i})"><span class="pocus-card-n">${i+1}</span><span class="pocus-card-body"><small>${c.focus}</small><strong>${c.stem}</strong><em>com resolução comentada${d?' · resolvido':''}</em></span></button></li>`}).join('')}</ol>`)}`;
  }
  function home(){
    const n=doneCount(),pct=Math.round(n/MODULES.length*100),total=MODULES.reduce((s,m)=>s+m.quiz.length,0);
    return header('CURSO',cfg.heading,cfg.lead)
    +`<div class="info-notice">${MODULES.length} módulos e ${total} questões, mais ${CASES.length} casos com resolução comentada. ${cfg.notice}</div>`
    +(typeof cfg.extraHome==='function'?cfg.extraHome():'')
    +(cfg.homeOverview?.()||section('Seu percurso',`<div class="card pad pocus-progress"><div class="pocus-progress-head"><strong>${n} de ${MODULES.length} módulos concluídos</strong><span>${pct}%</span></div><div class="progress-track" role="progressbar" aria-label="Progresso no ${cfg.title}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-fill" style="width:${pct}%"></div></div><p class="subtle">${cfg.pathHint}</p></div>
    <ol class="pocus-grid">${MODULES.map((m,i)=>{const q=quizScore(m),d=!!st().done[m.id];return `<li><button type="button" class="pocus-card${d?' done':''}" onclick="${G}.open(${i})"><span class="pocus-card-n">${i+1}</span><span class="pocus-card-body"><small>${m.layer}</small><strong>${m.title}</strong><span>${m.summary}</span><em>${m.min} min · ${q.answered?`${q.right}/${q.total} questões certas`:`${q.total} questões`}${d?' · concluído':''}</em></span></button></li>`}).join('')}</ol>`))
    +section(cfg.bankTitle,`<div class="card pad"><p>${cfg.bankLead} ${seenCount()} de ${CASES.length} resolvidos até agora.</p><button type="button" class="btn primary" onclick="${G}.bank()">Abrir os casos</button></div>`)
    +section('Fontes e curadoria',`<div class="card pad pocus-refs"><p>${cfg.sourcesNote}</p><ul>${Object.keys(REFS).map(refItem).join('')}</ul></div>`);
  }
  function page(){
    if(current!==null&&CASES[current])return caseView(current);
    if(view==='bank')return bankView();
    return view===null||!MODULES[view]?home():moduleView(view);
  }
  function focusTop(){window.scrollTo({top:0,behavior:'instant'});const h=document.querySelector('#main-content h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
  function open(i){if(cfg.openOverride?.(i))return;current=null;view=i===null?null:Math.max(0,Math.min(MODULES.length-1,Number(i)||0));render();focusTop();}
  function bank(){current=null;view='bank';render();focusTop();}
  function caseOpen(i){current=Math.max(0,Math.min(CASES.length-1,Number(i)||0));render();focusTop();}
  function answer(mi,qi,oi){const m=MODULES[mi];if(!m||!m.quiz[qi])return;const qid=itemId(m,qi);const previous=st().quiz[qid];st().quiz[qid]=oi;window.QNav?.registrar(key,qid,oi===m.quiz[qi].a,{tid:m.id,tema:m.title,q:m.quiz[qi].q,resource:key+':'+m.id+':'+qi+(m.quiz[qi].version?':v'+m.quiz[qi].version:'')});if(typeof cfg.onAnswer==='function'&&!Number.isInteger(previous)){cfg.onAnswer({module:m,index:mi,questionIndex:qi,option:oi,correct:oi===m.quiz[qi].a});}stateSave();const el=document.getElementById(`${key}q-${mi}-${qi}`);if(el)el.outerHTML=quizItem(mi,qi);}
  function complete(id,value){st().done[id]=!!value;if(value)window.MasterActivity?.track('lesson_complete',key+':'+id);stateSave();}
  function markSeen(id,value){st().seen[id]=!!value;if(value)window.MasterActivity?.track('case_complete',key+':'+id);stateSave();}
  function searchItems(){
    return MODULES.map((m,i)=>({type:'Módulo de '+label,label:m.title,sub:cfg.title+' · '+m.layer,icon:'◎',action:()=>{navigate(route);open(i);},text:[m.title,m.summary,m.layer]}))
      .concat(CASES.map((c,i)=>({type:'Caso de '+label,label:'Caso '+(i+1)+': '+c.focus,sub:cfg.title,icon:'◎',action:()=>{navigate(route);caseOpen(i);},text:[c.stem,c.focus]})));
  }
  window.QuestionReview?.registerCourse({bank:key,label:label==='Laboratório'?cfg.title:label,modules:MODULES,state:st,itemId,answer:(mi,qi,oi)=>{let target=window;for(const part of G.split('.'))target=target?.[part];return (target?.answer||answer)(mi,qi,oi);},open:mi=>{navigate(route);open(mi);}});
  return {page,open,bank,caseOpen,answer,complete,markSeen,searchItems,modulePage:i=>MODULES[i]?moduleView(i):home(),casePage:i=>CASES[i]?caseView(i):home(),modules:()=>MODULES.length,cases:()=>CASES.length,findId:id=>MODULES.findIndex(m=>m.id===id),titleOf:id=>MODULES.find(m=>m.id===id)?.title||''};
}
return {create,reviseCases};
})();
window.CourseKit=CourseKit;
