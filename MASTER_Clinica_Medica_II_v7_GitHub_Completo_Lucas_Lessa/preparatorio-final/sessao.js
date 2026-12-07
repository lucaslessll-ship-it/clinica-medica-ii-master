'use strict';

function stageQuestion(s,index,stage) {
 const q=qby(s.ids[index]);
 return stage?q.stages[stage-1]:q;
}
function stageQ(){return stageQuestion(session,session.index,session.stage)}
function stageCount(s,index){return 1+(qby(s.ids[index]).stages?.length||0)}
function answerKey(index,stage){return index+':'+stage}
function attemptKey(s,index,stage){return s.sid+':'+answerKey(index,stage)}
function answerAt(s,index,stage){return s.answers[answerKey(index,stage)]}
function firstOpenStage(s,index) {
 const count=stageCount(s,index);
 for(let stage=0;stage<count;stage++)if(!answerAt(s,index,stage)?.submitted)return stage;
 return count;
}
function currentDraft() {
 const s=session,key=answerKey(s.index,s.stage);
 return s.answers[key] ||= {choice:null,essay:'',at:Date.now(),ok:null,revealed:false,submitted:false};
}
let indexedAttempts=null,attemptsByKey;
function recordAnswer(s,index,stage,answer,clicked=false) {
 const key=attemptKey(s,index,stage), q=qby(s.ids[index]);
 if(indexedAttempts!==db.attempts){
  indexedAttempts=db.attempts;
  attemptsByKey=new Map(db.attempts.filter(a=>a.attemptKey).map(a=>[a.attemptKey,a]));
 }
 let row=attemptsByKey.get(key);
 if(!row){
  row={attemptKey:key,sid:s.sid,index,id:q.id,topic:q.topic,stage,at:answer.at};
  db.attempts.push(row);attemptsByKey.set(key,row);
 }
 if(clicked){
  row.clicks ||= {};
  row.clicks[uid()]={at:answer.updatedAt,choice:answer.choice};
 }
 Object.assign(row,{choice:answer.choice,essay:answer.essay,ok:answer.ok,
  submitted:answer.submitted,revealed:answer.revealed,updatedAt:answer.updatedAt});
 return key;
}
function saveIncrement(s,attemptKey){
 window.preparatorio.save(db,{sid:s.sid,index:s.index,stage:s.stage,attemptKey});
}
function chooseAlternative(choice,button) {
 const s=session;
 if(!s||s.grading)return;
 const a=currentDraft(),v=stageQ();
 if(a.revealed||!Number.isInteger(choice)||choice<0||choice>=v.options.length)return;
 a.choice=s.choice=choice;
 a.updatedAt=Date.now();
 a.ok=s.test?null:choice===v.answer;
 const key=recordAnswer(s,s.index,s.stage,a,true);
 if(button){
  for(const option of button.parentElement.querySelectorAll('button.option')){
   const selected=option===button;
   option.classList.toggle('chosen',selected);
   option.setAttribute('aria-pressed',String(selected));
  }
  const submit=$('session-submit');if(submit)submit.disabled=false;
  updateQuestionDot(s,s.index);
 }
 saveIncrement(s,key);
}
function writeEssay(value){
 if(!session||session.grading)return;
 const s=session,a=currentDraft();
 if(a.revealed)return;
 a.essay=value;a.updatedAt=Date.now();
 if(!value.trim()&&!stageQ().options.length)a.submitted=false;
 const key=recordAnswer(s,s.index,s.stage,a);
 const submit=$('session-submit');
 if(submit)submit.disabled=!hasResponse(a,stageQ());
 updateQuestionDot(s,s.index);
 saveIncrement(s,key);
}
function hasResponse(a,v){return !!a&&(v.options.length?Number.isInteger(a.choice):!!a.essay.trim())}
function elapsed(){return Math.max(0,Math.floor((Date.now()-session.at)/1000))}
function tick(){
 const timer=$('timer');
 if(timer&&session){const s=elapsed();timer.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}
}
const sessionDotStates={empty:'Sem resposta',marked:'Marcada',partial:'Em andamento',correct:'Correta',wrong:'Incorreta'};
function dotState(s,index){
 const count=stageCount(s,index);let touched=0,checked=0,wrong=false;
 for(let stage=0;stage<count;stage++){
  const a=answerAt(s,index,stage);
  if(!a)continue;
  if(a.choice!=null||a.essay?.trim()||a.submitted)touched++;
  if((s.grading||(!s.test&&(a.revealed||a.submitted)))&&typeof a.ok==='boolean'){checked++;if(!a.ok)wrong=true}
 }
 if(wrong)return 'wrong';
 if(checked===count)return 'correct';
 return touched===count?'marked':touched?'partial':'empty';
}
function dotLabel(index,state){return 'Questão '+(index+1)+' · '+sessionDotStates[state]}
function updateQuestionDot(s,index,button=$('dc').querySelector('[data-session-index="'+index+'"]')){
 if(!button)return;
 const state=dotState(s,index);
 button.dataset.state=state;button.setAttribute('aria-label',dotLabel(index,state));
}
function dotNav(s,selected,handler){
 return '<nav class="session-dots" aria-label="Navegar pelas questões">'+s.ids.map((id,index)=>{
  const state=dotState(s,index);
  return '<button type="button" data-session-index="'+index+'" data-state="'+state+'" aria-label="'+dotLabel(index,state)+'"'+
   (index===selected?' aria-current="step"':'')+' onclick="'+handler+'('+index+')">'+(index+1)+'</button>';
 }).join('')+'</nav>';
}
function activateDraft(s){
 session=s;db.activeSessionId=s?.sid||null;db.activeSessionAt=Date.now();
}
function start(ids,test=false,review=null,blind=false){
 const questions=uniq(ids).filter(qby);
 if(!questions.length){modal('Sem questões','<p>Ajuste os filtros ou cadastre uma questão para este tema.</p>');return}
 const match=Object.values(db.examDrafts).find(s=>s.test===test&&s.review===review&&s.blind===blind&&
  s.ids.length===questions.length&&s.ids.every((id,i)=>id===questions[i]));
 const s=match||{sid:uid(),ids:questions,test,review,blind,at:Date.now(),index:0,stage:0,choice:null,answers:{},grading:false};
 db.examDrafts[s.sid]=s;activateDraft(s);save();resume();
}
function jumpToQuestion(index,stage){
 const s=session;
 if(!s||s.grading||!Number.isInteger(index)||index<0||index>=s.ids.length)return;
 const open=firstOpenStage(s,index),last=Math.min(open,stageCount(s,index)-1);
 s.index=index;s.stage=Number.isInteger(stage)?Math.min(Math.max(0,stage),last):last;
 s.choice=answerAt(s,index,s.stage)?.choice??null;
 saveIncrement(s,attemptKey(s,index,s.stage));showQuestion();
}
function stageNav(s){
 const count=stageCount(s,s.index);
 if(count===1)return '';
 const open=firstOpenStage(s,s.index);
 return '<div class="session-stages" role="group" aria-label="Etapas do caso">'+Array.from({length:count},(_,i)=>
  '<button type="button" class="ghost" '+(i>open?'disabled ':'')+'aria-pressed="'+(i===s.stage)+'" onclick="jumpToQuestion('+s.index+','+i+')">Etapa '+(i+1)+'</button>'
 ).join('')+'</div>';
}
function showQuestion(){
 const s=session,q=qby(s.ids[s.index]),v=stageQ(),a=answerAt(s,s.index,s.stage),
  choice=a?.choice??null,essay=a?.essay||'',disc=!v.options.length;
 s.choice=choice;
 const heading='<div class="secHead"><span class="muted">Questão '+(s.index+1)+' de '+s.ids.length+
  (q.stages?.length?' · Etapa '+(s.stage+1)+'/'+(1+q.stages.length):'')+'</span><span class="timer" id="timer"></span></div>'+
  dotNav(s,s.index,'jumpToQuestion')+pill(q.level,'var(--purple)')+' '+pill(s.blind?'Caso surpresa':q.topic)+stageNav(s)+
  (s.stage?'<details class="casehistory"><summary>Consultar etapas anteriores</summary>'+[q,...q.stages].slice(0,s.stage).map((step,i)=>
   '<p><b>Etapa '+(i+1)+'</b> · '+esc(step.stem)+'</p>').join('')+'</details>':'')+'<h3 class="sectiontitle">'+esc(v.stem)+'</h3>';
 const input=disc?'<label>Sua resposta<textarea oninput="writeEssay(this.value)">'+esc(essay)+'</textarea></label>':
  optionList(v,choice,false)+(q.stages?.length?'<label>Justificativa clínica (opcional)<textarea placeholder="Qual achado sustenta sua escolha?" oninput="writeEssay(this.value)">'+esc(essay)+'</textarea></label>':'');
 const next=disc?'<p>Como sua resposta se compara aos critérios?</p><div class="actions">'+btn('Preciso revisar','nextAnswer(false)')+
  btn('Atendi aos critérios','nextAnswer(true)',true)+'</div>':btn('Continuar','nextAnswer()',true);
 const button='<button id="session-submit" class="primary" onclick="submitAnswer()"'+(hasResponse(a,v)?'':' disabled')+'>'+
  (s.test?'Registrar resposta':'Conferir resposta')+'</button>';
 modal(s.test?'Modo prova':'Modo treino',heading+(a?.revealed?correction(v,choice,essay,q)+next:input+button));
 scrollActiveDot();tick();clearInterval(timerHandle);timerHandle=setInterval(tick,1000);
}
function scrollActiveDot(){
 const nav=$('dc').querySelector('.session-dots'),active=nav?.querySelector('[aria-current]');
 if(active)nav.scrollTop=Math.max(0,active.offsetTop-nav.clientHeight/2+active.offsetHeight/2);
}
function submitAnswer(){
 const s=session,a=currentDraft(),v=stageQ();
 if(!hasResponse(a,v)||s.grading)return;
 if(s.test){nextAnswer();return}
 a.revealed=true;a.updatedAt=Date.now();
 if(v.options.length)a.ok=a.choice===v.answer;
 const key=recordAnswer(s,s.index,s.stage,a);
 saveIncrement(s,key);showQuestion();
}
function nextAnswer(self){
 const s=session,a=currentDraft(),v=stageQ();
 if(s.grading||!hasResponse(a,v)||(!s.test&&!a.revealed))return;
 a.submitted=true;a.updatedAt=Date.now();
 if(!s.test)a.ok=v.options.length?a.choice===v.answer:self;
 recordAnswer(s,s.index,s.stage,a);
 const open=firstOpenStage(s,s.index);
 if(open<stageCount(s,s.index)){s.stage=open}
 else{
  let next=-1;
  for(let offset=1;offset<=s.ids.length;offset++){
   const i=(s.index+offset)%s.ids.length;
   if(firstOpenStage(s,i)<stageCount(s,i)){next=i;break}
  }
  if(next<0){s.grading=true;save();finishReview();return}
  s.index=next;s.stage=firstOpenStage(s,next);
 }
 s.choice=answerAt(s,s.index,s.stage)?.choice??null;
 save();showQuestion();
}
function finishReview(){
 const s=session;
 if(!s?.grading)return;
 let right=0,total=0;
 for(let index=0;index<s.ids.length;index++){
  const q=qby(s.ids[index]);
  for(let stage=0;stage<stageCount(s,index);stage++){
   const a=answerAt(s,index,stage),v=stageQuestion(s,index,stage);
   if(!a?.submitted){s.grading=false;jumpToQuestion(index,stage);return}
   if(v.options.length)a.ok=a.choice===v.answer;
   else if(typeof a.ok!=='boolean'){
    modal('Correção discursiva',dotNav(s,index,'showGradingQuestion')+'<h3>'+esc(v.stem)+'</h3><p class="feedback">'+esc(a.essay)+'</p><p>'+esc(v.why)+'</p><div class="actions">'+
      btn('Preciso revisar','grade('+index+','+stage+',false)')+btn('Atendi aos critérios','grade('+index+','+stage+',true)',true)+'</div>');
    scrollActiveDot();return;
   }
   if(a.ok)right++;
   total++;
  }
 }
 const day=today();
 for(let index=0;index<s.ids.length;index++){
  const id=s.ids[index],q=qby(id);let ok=true;
  for(let stage=0;stage<stageCount(s,index);stage++){
   const a=answerAt(s,index,stage);
   if(!a.ok)ok=false;
   a.updatedAt=Date.now();recordAnswer(s,index,stage,a);
  }
  const review=db.reviews.find(r=>r.key===s.review);
  if(review){review.done=true;review.ok=ok}
  if(!s.review||!ok)for(const d of [1,7]){
   const due=plus(day,d),kind='D+'+d;
   if(!db.reviews.some(r=>r.id===id&&r.due===due&&r.kind===kind))
    db.reviews.push({key:'review:'+JSON.stringify([id,due,kind]),id,topic:q.topic,kind,due,done:false});
  }
 }
 if(!db.sessions.some(item=>item.sid===s.sid))
  db.sessions.push({sid:s.sid,at:Date.now(),mode:s.test?'Prova':'Treino',right,total,seconds:elapsed()});
 delete db.examDrafts[s.sid];
 activateDraft(Object.values(db.examDrafts).find(usableDraft)||null);
 save();clearInterval(timerHandle);render();openSessionResult(s.sid);
}
function showGradingQuestion(index){
 const s=session;if(!s?.grading)return;
 const q=qby(s.ids[index]);
 const sections=Array.from({length:stageCount(s,index)},(_,stage)=>{
  const v=stageQuestion(s,index,stage),a=answerAt(s,index,stage);
  const score=!v.options.length&&typeof a.ok!=='boolean'?
   '<div class="actions">'+btn('Preciso revisar','grade('+index+','+stage+',false)')+btn('Atendi aos critérios','grade('+index+','+stage+',true)',true)+'</div>':'';
  return '<h3>'+esc(v.stem)+'</h3>'+correction(v,a.choice,a.essay,q)+score;
 }).join('');
 modal('Correção discursiva',dotNav(s,index,'showGradingQuestion')+sections+btn('Continuar correção','finishReview()'));
 scrollActiveDot();
}
function grade(index,stage,ok){
 const s=session;if(!s?.grading)return;
 const a=answerAt(s,index,stage);
 a.ok=ok;a.updatedAt=Date.now();recordAnswer(s,index,stage,a);save();finishReview();
}
let displayedResult=null;
function openSessionResult(sid,index=0){
 const summary=db.sessions.find(row=>row.sid===sid);
 if(!summary)return;
 displayedResult=sid;
 const rows=db.attempts.filter(row=>row.sid===sid).sort((a,b)=>a.index-b.index||a.stage-b.stage);
 const ids=uniq(rows.map(row=>row.id)).filter(qby);
 const s={ids,grading:true,answers:{}};
 const positions=new Map(ids.map((id,index)=>[id,index]));
 for(const row of rows)if(positions.has(row.id))s.answers[answerKey(positions.get(row.id),row.stage)]=row;
 const q=qby(ids[index]),details=rows.filter(row=>q&&q.id===row.id).map(row=>{
  const v=row.stage?q.stages?.[row.stage-1]:q;
  return v?'<div class="item"><div>'+pill(row.ok?'Acerto':'Revisar',row.ok?'var(--mint)':'var(--orange)')+
    '<h3>'+esc(v.stem)+'</h3>'+correction(v,row.choice,row.essay,q)+'</div></div>':'';
 }).join('');
 modal('Resultado da sessão','<p>'+summary.right+' de '+summary.total+' respostas corretas · '+summary.seconds+' s</p>'+
  dotNav(s,index,'jumpResult')+details);
 scrollActiveDot();
}
function jumpResult(index){openSessionResult(displayedResult,index)}
function usableDraft(s){
 return s?.ids?.length&&s.answers&&s.ids.every(qby)&&!db.sessions.some(item=>item.sid===s.sid);
}
function defaultDraft(){
 const active=db.examDrafts[db.activeSessionId];
 return usableDraft(active)?active:(Object.values(db.examDrafts).find(usableDraft)||null);
}
function resume(sid){
 if(sid&&db.examDrafts[sid]&&usableDraft(db.examDrafts[sid])){activateDraft(db.examDrafts[sid]);save()}
 if(session){if(session.grading)finishReview();else showQuestion()}
}
function resumePanel(){
 if(!session)return '';
 const drafts=Object.values(db.examDrafts).filter(usableDraft);
 const select=drafts.length>1?'<select aria-label="Escolher sessão" onchange="resume(this.value)">'+drafts.map(s=>
  '<option value="'+esc(s.sid)+'"'+(s.sid===session.sid?' selected':'')+'>'+esc(s.test?'Prova':'Treino')+' · '+s.ids.length+' questões · '+esc(fmt(s.at))+'</option>').join('')+'</select>':'';
 return '<div class="secHead"><b>Sessão em andamento</b>'+select+btn('Retomar sessão','resume()',true)+'</div>';
}
function restoreDraft(){
 session=defaultDraft();
 let old;
 try{old=JSON.parse(sessionStorage.getItem(key+'.session'))}catch{}
 if(!old?.ids?.length||!old.ids.every(qby))return;
 // The former local-only cursor can be resumed after upgrading, even if another device has a draft.
 const sid='legacy-'+old.at;
 if(!db.examDrafts[sid]&&!db.sessions.some(row=>row.sid===sid)){
  const s={sid,ids:old.ids,test:!!old.test,review:old.review,blind:!!old.blind,at:old.at,index:Math.min(old.index,old.ids.length-1),stage:old.stage,answers:{},grading:old.index>=old.ids.length};
  for(const r of old.records||[]){
   const i=s.ids.indexOf(r.id);if(i<0)continue;
   const a={choice:r.choice,essay:r.essay||'',ok:s.test&&!s.grading?null:r.ok,submitted:true,revealed:!s.test,at:r.at,updatedAt:r.at};
   s.answers[answerKey(i,r.stage)]=a;recordAnswer(s,i,r.stage,a);
  }
  if(!s.grading&&(old.choice!=null||old.essay||old.revealed)){
   const v=stageQuestion(s,s.index,s.stage),a={choice:old.choice,essay:old.essay||'',ok:!s.test&&v.options.length?old.choice===v.answer:null,revealed:!!old.revealed,submitted:false,at:Date.now(),updatedAt:Date.now()};
   s.answers[answerKey(s.index,s.stage)]=a;recordAnswer(s,s.index,s.stage,a);
  }
  s.choice=answerAt(s,s.index,s.stage)?.choice??null;
  db.examDrafts[sid]=s;if(!session)activateDraft(s);save();
 }
 try{sessionStorage.removeItem(key+'.session')}catch{}
}
window.addEventListener('preparatorio-state',event=>{
 const open=$('dlg').open,sessionModal=open&&['Modo treino','Modo prova','Correção discursiva'].includes($('dt').textContent);
 const prior=session, oldCurrent=prior&&answerAt(prior,prior.index,prior.stage);
 const priorSid=prior?.sid;
 db=event.detail;
 db.examDrafts ||= {};
 const sameDraft=db.examDrafts[priorSid];
 session=sessionModal&&usableDraft(sameDraft)?sameDraft:defaultDraft();
 if(sessionModal&&priorSid&&!sameDraft&&db.sessions.some(row=>row.sid===priorSid)){
  clearInterval(timerHandle);openSessionResult(priorSid);return;
 }
 if(!sessionModal){if(!open)render();return}
 if(!session){clearInterval(timerHandle);closeDialog();return}
 const a=answerAt(session,session.index,session.stage);
 const changed=priorSid!==session.sid||prior.index!==session.index||prior.stage!==session.stage||prior.grading!==session.grading||JSON.stringify(oldCurrent)!==JSON.stringify(a);
 if(changed){
  const textarea=$('dc').querySelector('textarea:focus'),start=textarea?.selectionStart,end=textarea?.selectionEnd;
  resume();
  if(textarea&&priorSid===session?.sid&&prior.index===session.index&&prior.stage===session.stage){
   const field=$('dc').querySelector('textarea');if(field){field.focus({preventScroll:true});field.setSelectionRange(start,end)}
  }
 }else $('dc').querySelectorAll('[data-session-index]').forEach(b=>updateQuestionDot(session,Number(b.dataset.sessionIndex),b));
});
