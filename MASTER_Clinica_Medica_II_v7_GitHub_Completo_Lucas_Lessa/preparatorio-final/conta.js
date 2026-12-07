'use strict';
(() => {
 const status = text => { document.getElementById('sync-status').textContent=text; };
 const notice = text => { document.getElementById('notice').textContent=text; };
 const clone = value => structuredClone(value);
 const same = (a,b) => JSON.stringify(a)===JSON.stringify(b);
 const defaults = {custom:[],notes:[],exams:[],attempts:[],reviews:[],checks:{},sessions:[]};
 const recordKey = {
  custom:x=>x.id,notes:x=>x.id,exams:x=>x.name,attempts:x=>JSON.stringify([x.id,x.stage,x.at]),
  sessions:x=>x.at,reviews:x=>x.key
 };
 function merge(base,local,remote,field=''){
  if(same(base,local))return remote;
  if(local===undefined||local===null||typeof local!=='object')return local;
  if(Array.isArray(local)){
   if(recordKey[field]){
    const index=arr=>new Map((arr||[]).map(v=>[recordKey[field](v),v]));
    const before=index(base),next=index(local),result=index(remote);
    for(const [k,v] of next)if(!same(before.get(k),v))result.set(k,merge(before.get(k),v,result.get(k)));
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
   const v=merge(base?.[k],local[k],remote?.[k],field==='checks'?'checkmarks':k);
   if(v===undefined)delete result[k];else result[k]=v;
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
  let base=initialState.estado,latest=base,writing=false,timer,failures=0;
  // Recover unsent edits, including edits from a tab closed while offline.
  const recovered=new Map();
  for(const k of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
   const raw=localStorage.getItem(k);if(!raw)continue;
   const prior=JSON.parse(raw);latest=merge(prior.base,prior.latest,latest);recovered.set(k,raw);
  }
  function remember(){
   try{localStorage.setItem(journal,JSON.stringify({base,latest}));return true}catch{return false}
  }
  async function flush(){
   if(writing||!current())return;
   writing=true;clearTimeout(timer);
   try {
    while(!same(base,latest)||recovered.size){
     const before=base,desired=latest,remote=await state(),next=merge(before,desired,remote.estado);
     if(!same(remote.estado,next)){
      if(!current())return;
      const {data,error}=await client.from(table).update({estado:next,revision:remote.revision+1}).eq('owner_id',owner).eq('revision',remote.revision).select('revision').maybeSingle();
      if(error)throw error;
      if(!data)continue;
     }
     base=desired;
     for(const [k,v] of recovered){if(localStorage.getItem(k)===v)localStorage.removeItem(k);}
     recovered.clear();
     if(same(base,latest))localStorage.removeItem(journal);else remember();
    }
    failures=0;status('Salvo na conta');
   }catch{
    status('Sincronização pendente');timer=setTimeout(flush,Math.min(60000,2000*2**Math.min(5,failures++)));
   }finally{writing=false}
  }
  window.preparatorio={key,initial:clone(latest),save(value){
   latest=clone(value);const durable=remember();
   status(durable?'Salvando…':'Salvando · cópia local indisponível');
   clearTimeout(timer);timer=setTimeout(flush,150);
  }};
  window.addEventListener('online',flush);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});
  const script=document.createElement('script');script.src='./app.js?v=prova-final-3';
  script.onerror=()=>notice('Não foi possível abrir o painel. Recarregue a janela.');
  document.body.append(script);status('Salvo na conta');if(recovered.size)flush();
 }
 boot().catch(error=>{status('Acesso indisponível');notice(error.message+' Recarregue a janela para tentar novamente.');});
})();
