'use strict';
(() => {
 const status = text => { document.getElementById('sync-status').textContent=text; };
 const notice = text => { document.getElementById('notice').textContent=text; };
 const clone = value => structuredClone(value);
 const same = (a,b) => JSON.stringify(a)===JSON.stringify(b);
 const defaults = {custom:[],notes:[],exams:[],attempts:[],reviews:[],checks:{},sessions:[],examDrafts:{},activeSessionId:null,activeSessionAt:0};
 const recordKey = {
  custom:x=>x.id,notes:x=>x.id,exams:x=>x.name,attempts:x=>x.attemptKey||JSON.stringify([x.id,x.stage,x.at]),
  sessions:x=>x.sid||x.at,reviews:x=>x.key
 };
 function mergeAnswer(local,remote,base){
  if(!remote||!local||(base&&same(base,remote)))return local;
  const rank=x=>x.submitted?(typeof x.ok==='boolean'?3:2):x.revealed?1:0;
  const clock=x=>Number(x.updatedAt||x.at||0);
  const localWins=rank(local)!==rank(remote)?rank(local)>rank(remote):clock(local)>=clock(remote);
  const winner=localWins?local:remote;
  if(!local.clicks&&!remote.clicks)return winner;
  return {...winner,clicks:{...remote.clicks,...local.clicks}};
 }
 function merge(base,local,remote,field=''){
  if(same(base,local))return remote;
  if(local===undefined||local===null||typeof local!=='object')return local;
  if(field==='answer')return mergeAnswer(local,remote,base);
  // A completed or discarded draft can still receive an offline click in the attempt log.
  if(field==='draft'&&base&&!remote)return undefined;
  if(Array.isArray(local)){
   if(Object.hasOwn(recordKey,field)){
    const index=arr=>new Map((arr||[]).map(v=>[recordKey[field](v),v]));
    const before=index(base),next=index(local),result=index(remote);
    for(const [k,v] of next){
     if(!same(before.get(k),v))result.set(k,field==='attempts'&&v.attemptKey?mergeAnswer(v,result.get(k),before.get(k)):merge(before.get(k),v,result.get(k)));
    }
    for(const k of before.keys())if(!next.has(k))result.delete(k);
    return [...result.values()];
   }
   if(field==='checkmarks'){
    const out=[...(remote||[])];local.forEach((v,i)=>{if(v!==base?.[i])out[i]=v;});return out;
   }
   return local;
  }
  const result=Object.assign(Object.create(null),remote||{});
  for(const k of new Set([...Object.keys(base||{}),...Object.keys(local)])){
   if(['__proto__','constructor','prototype'].includes(k))continue;
   const child=field==='checks'?'checkmarks':field==='answers'?'answer':field==='examDrafts'?'draft':k;
   const v=merge(base?.[k],local[k],remote?.[k],child);
   if(v===undefined)delete result[k];else result[k]=v;
  }
  if(field==='draft'){
   const cursor=base?.index===local.index&&base?.stage===local.stage&&remote?remote:local;
   result.index=cursor.index;result.stage=cursor.stage;
   result.choice=result.answers?.[cursor.index+':'+cursor.stage]?.choice??null;
  }
  return result;
 }
 function mergeState(base,local,remote){
  const merged=merge(base,local,remote);
  if(merged===remote)return remote;
  if((remote.activeSessionAt||0)>(local.activeSessionAt||0)){
   merged.activeSessionId=remote.activeSessionId;
   merged.activeSessionAt=remote.activeSessionAt;
  }
  if(merged.examDrafts){
   const finished=new Set((merged.sessions||[]).map(s=>s.sid).filter(Boolean));
   if(Object.keys(merged.examDrafts).some(sid=>finished.has(sid))){
    merged.examDrafts={...merged.examDrafts};
    for(const sid of finished)delete merged.examDrafts[sid];
   }
   if(merged.activeSessionId&&!Object.hasOwn(merged.examDrafts,merged.activeSessionId))merged.activeSessionId=null;
  }
  return merged;
 }
 // A compact synchronous journal for an answer is sufficient until the batched write.
 // Registration of a new session, delivery, imports and other wider edits use a full journal.
 function stepEntry(value,hint){
  const {sid,index,stage,attemptKey}=hint;
  const draft=value.examDrafts?.[sid],slot=index+':'+stage;
  if(!draft||!Number.isInteger(index)||!Number.isInteger(stage))return null;
  const attempt=attemptKey&&value.attempts.findLast(a=>a.attemptKey===attemptKey);
  return {format:'step',sid,slot,index:draft.index,stage:draft.stage,
   answer:draft.answers?.[slot],attempt:attempt||null,activeSessionId:value.activeSessionId,
   activeSessionAt:value.activeSessionAt,choice:draft.choice,essay:draft.essay,revealed:draft.revealed};
 }
 function replayStep(state,change){
  const result={...state},draft=state.examDrafts?.[change.sid];
  if(draft){
   const answers={...draft.answers};
   if(change.answer)answers[change.slot]=mergeAnswer(change.answer,answers[change.slot]);
   result.examDrafts={...state.examDrafts,[change.sid]:{...draft,answers,index:change.index,stage:change.stage,
    choice:change.choice,essay:change.essay,revealed:change.revealed}};
  }
  if(change.attempt?.attemptKey){
   const attempts=[...state.attempts],i=attempts.findIndex(a=>a.attemptKey===change.attempt.attemptKey);
   if(i<0)attempts.push(change.attempt);else attempts[i]=mergeAnswer(change.attempt,attempts[i]);
   result.attempts=attempts;
  }
  if(draft&&(change.activeSessionAt||0)>(state.activeSessionAt||0)){
   result.activeSessionAt=change.activeSessionAt;result.activeSessionId=change.activeSessionId;
  }
  return result;
 }
 async function boot(){
  if(window.parent===window){location.replace('../index.html?janela=preparatorio-final');return;}
  const auth=parent.MASTER_AUTH,owner=auth?.user()?.id;
  if(!owner)throw Error('Entre no Estudo Master com sua conta.');
  const name=auth.user()?.user_metadata?.full_name?.trim();
  if(name){
   const avatar=document.querySelector('.avatar'),parts=name.split(/\s+/);
   avatar.textContent=[parts[0],...(parts.length>1?[parts.at(-1)]:[])].map(x=>x[0].toLocaleUpperCase('pt-BR')).join('');
   avatar.setAttribute('aria-label',name);
  }
  const client=auth.client(),table='master_preparatorio_estado',key='master.preparatorio.'+owner;
  const prefix=key+'.pendente.', journal=prefix+crypto.randomUUID();
  const current=()=>parent.MASTER_AUTH?.user()?.id===owner&&!parent.document.documentElement.classList.contains('master-auth-locked');
  async function state(){
   if(!current())throw Error('Sessão encerrada.');
   const {data,error}=await client.from(table).select('revision,estado').eq('owner_id',owner).single();
   if(error)throw Error('Não foi possível acessar seu progresso.');
   return {revision:data.revision,estado:{...clone(defaults),...data.estado}};
  }
  let catalog=await client.from('master_preparatorio_catalogo').select('pos,material').order('pos');
  if(!catalog.error&&!catalog.data?.length && current()){
   catalog=await client.from('master_preparatorio_estudo').select('pos,material').order('pos');
   if(!current())throw Error('Sessão encerrada.');
   const {error}=await client.from(table).upsert({owner_id:owner},{onConflict:'owner_id',ignoreDuplicates:true});
   if(error)throw Error('Não foi possível iniciar seu progresso.');
  }
  const initialState=await state();
  if(!current()||catalog.error||!catalog.data?.length)throw Error('O preparatório não está disponível nesta conta.');
  const [meta,...topics]=catalog.data;
  if(meta.pos!==0||!topics.length)throw Error('O catálogo está incompleto. Recarregue a janela.');
  for(const k of ['HISTORY','HISTNOTES','HISTCOVER','COVERAGE','COVERAGE_NOTE'])window[k]=meta.material[k];
  window.HAC=meta.material.HAC || null;
  window.TOPICS=topics.map(r=>r.material.topic);
  window.SEED=topics.flatMap(r=>r.material.questions);
  window.fontesTreino=Object.fromEntries(topics.map(r=>[r.material.topic.name,r.material.sources]));
  let base=initialState.estado,latest=base,revision=Number(initialState.revision);
  let dirty=false,edit=0,writing=false,pull=false,checkRevision=false,timer=0,failures=0;
  let ready=false,channel=null,subscribed=false,poll=0,paused=false;
  const receipts=new Map();
  const pending=[];
  try{
   for(const k of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
    try{
     const raw=localStorage.getItem(k);if(!raw)continue;
     const entry=JSON.parse(raw);pending.push(entry);receipts.set(k,raw);
    }catch{/* Isolate a damaged journal from the other recoverable edits. */}
   }
  }catch{/* The current tab can still synchronize without browser storage. */}
  pending.sort((a,b)=>(a.saved||0)-(b.saved||0)||(a.seq||0)-(b.seq||0));
  for(const item of pending){
   if(item.format==='step')latest=replayStep(latest,item);
   else if(item.base&&item.latest)latest=mergeState(item.base,item.latest,latest);
  }
  dirty=pending.length>0;
  function remember(value,hint){
   try{
    const patch=hint&&stepEntry(value,hint);
    const k=patch?journal+'.'+patch.sid+'.'+patch.slot:journal;
    const raw=JSON.stringify({...patch,...(!patch?{base,latest:value}:{}),saved:Date.now(),seq:edit});
    localStorage.setItem(k,raw);receipts.set(k,raw);
    if(!patch){
     for(const key of receipts.keys())if(key.startsWith(journal+'.')){
      localStorage.removeItem(key);receipts.delete(key);
     }
    }
   }catch{/* Quota or private browsing: keep the in-memory edit and send it normally. */}
  }
  function acknowledge(sent){
   for(const [k,raw] of sent){
    if(receipts.get(k)!==raw)continue;
    try{if(localStorage.getItem(k)===raw)localStorage.removeItem(k);}catch{}
    receipts.delete(k);
   }
  }
  function accept(remote){
   if(!current()||Number(remote.revision)<=revision)return;
   const next=dirty?mergeState(base,latest,remote.estado):remote.estado;
   const changed=!same(latest,next);
   base=remote.estado;latest=next;revision=Number(remote.revision);
   if(changed){
    if(ready)window.dispatchEvent(new CustomEvent('preparatorio-state',{detail:clone(next)}));
    else window.preparatorio.initial=clone(next);
   }
  }
  function schedule(delay=0){
   if(!paused&&!timer&&!writing&&current())timer=window.setTimeout(flush,delay);
  }
  async function flush(){
   clearTimeout(timer);timer=0;
   if(writing||!current())return;
   writing=true;
   try{
    const readNow=pull,check=checkRevision;
    pull=false;checkRevision=false;
    if(readNow)accept(await state());
    else if(check){
     const {data,error}=await client.from(table).select('revision').eq('owner_id',owner).single();
     if(error)throw error;
     if(Number(data?.revision)>revision)accept(await state());
    }
    if(dirty&&current()){
     const desired=clone(latest),generation=edit,sent=new Map(receipts);
     if(!same(base,desired)){
      const {data,error}=await client.from(table).update({estado:desired,revision:revision+1})
       .eq('owner_id',owner).eq('revision',revision).select('revision').maybeSingle();
      if(error)throw error;
      if(!data){pull=true;return;}
      if(!current())return;
      base=desired;revision=Number(data.revision);
     }
     acknowledge(sent);
     if(generation===edit)dirty=false;
    }
    failures=0;
   }catch{failures++;checkRevision=true;}
   finally{
    writing=false;
    if(current()&&(dirty||pull||checkRevision))schedule(failures?Math.min(30000,500*2**Math.min(failures,6)):50);
   }
  }
  window.preparatorio={key,initial:clone(latest),save(value,hint){
   if(!current())return;
   latest=value;dirty=true;edit++;
   remember(value,hint);
   schedule(100);
  }};
  function requestCheck(){
   if(!current())return;
   checkRevision=true;schedule();
  }
  function isVisible(){
   return !document.hidden&&!window.frameElement?.closest('[hidden]');
  }
  function stop(){
   paused=true;clearInterval(poll);poll=0;clearTimeout(timer);timer=0;
   if(channel){client.removeChannel(channel);channel=null;}subscribed=false;
  }
  function connect(){
   if(!current()||poll)return;
   paused=false;
   if(typeof client.channel==='function'){
    try{
     channel=client.channel('preparatorio:'+owner+':'+journal.slice(prefix.length))
      .on('postgres_changes',{event:'UPDATE',schema:'public',table,filter:'owner_id=eq.'+owner},event=>{
       if(current()&&Number(event.new?.revision)>revision){pull=true;schedule();}
      }).subscribe(status=>{subscribed=status==='SUBSCRIBED';if(subscribed)requestCheck();});
    }catch{/* A private browsing or network restriction can disable WebSockets. */}
   }
   let last=Date.now();
   poll=window.setInterval(()=>{
    if(!current()){stop();return;}
    const now=Date.now();
    if(isVisible()&&(!subscribed||now-last>=30000)){last=now;requestCheck();}
   },3000);
   requestCheck();
  }
  window.addEventListener('online',()=>{failures=0;clearTimeout(timer);timer=0;requestCheck();});
  window.addEventListener('focus',requestCheck);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){if(dirty)flush();}else requestCheck();});
  window.addEventListener('pagehide',()=>{stop();if(dirty)flush();});
  window.addEventListener('pageshow',()=>{if(paused)connect();});
  const script=document.createElement('script');script.src='./app.js?v=questoes-1';
  script.onerror=()=>notice('Não foi possível abrir o painel. Recarregue a janela.');
  script.onload=()=>{ready=true;connect();if(dirty)schedule();};
  document.body.append(script);status('');
 }
 boot().catch(error=>{status('Acesso indisponível');notice(error.message+' Recarregue a janela para tentar novamente.');});
})();
