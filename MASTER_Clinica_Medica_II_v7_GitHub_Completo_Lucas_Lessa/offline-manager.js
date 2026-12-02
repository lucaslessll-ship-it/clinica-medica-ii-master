/* Clínica Master · pré-carregamento local de arquivos públicos. */
(()=>{
 'use strict';
 if(!('serviceWorker' in navigator)||!('caches' in window)||location.protocol!=='https:')return;

 const root=document.createElement('div');
 root.className='master-offline-widget';
 root.innerHTML=`<button type="button" class="master-offline-toggle" aria-expanded="false" aria-controls="master-offline-panel">Arquivos locais</button>
 <section id="master-offline-panel" class="master-offline-panel" aria-labelledby="master-offline-title" hidden>
  <strong id="master-offline-title">Arquivos neste aparelho</strong>
  <p id="master-offline-status" role="status">Preparando armazenamento local…</p>
  <button type="button" id="master-offline-save">Salvar arquivos abertos</button>
  <button type="button" id="master-offline-clear">Remover arquivos salvos</button>
  <small>Você precisa de internet para entrar ou reabrir o Clínica Master. Uma sessão já aberta pode continuar usando o que foi carregado.</small>
 </section>`;
 document.body.append(root);

 const toggle=root.querySelector('.master-offline-toggle');
 const panel=root.querySelector('.master-offline-panel');
 const status=root.querySelector('#master-offline-status');
 const save=root.querySelector('#master-offline-save');
 const clear=root.querySelector('#master-offline-clear');
 const ready=navigator.serviceWorker.register('./sw.js',{scope:'./'}).catch(()=>null);
 let busy=false;
 let statusVersion=0;

 async function send(type,urls=[]){
  const registration=await ready;
  const worker=navigator.serviceWorker.controller||registration?.active||registration?.waiting||registration?.installing;
  if(!worker)return {ok:false};
  return new Promise(resolve=>{
   const channel=new MessageChannel();
   const timer=setTimeout(()=>finish({ok:false}),type==='SAVE'?55000:5000);
   function finish(result){
    clearTimeout(timer);
    channel.port1.close();
    resolve(result);
   }
   channel.port1.onmessage=event=>finish(event.data||{ok:false});
   try{worker.postMessage({type,urls},[channel.port2]);}
   catch{finish({ok:false});}
  });
 }

 async function refresh(){
  if(busy)return;
  const version=++statusVersion;
  const result=await send('STATUS');
  if(version!==statusVersion)return;
  status.textContent=result.ok?`${result.count} arquivo(s) salvo(s) neste aparelho.`:'O armazenamento local ainda está indisponível.';
 }

 function setBusy(value){
  busy=value;
  save.disabled=value;
  clear.disabled=value;
  if(value)statusVersion++;
 }

 function openFiles(){
  const scope=new URL('./',location.href);
  const assets=[
   location.href,
   ...performance.getEntriesByType('resource').map(entry=>entry.name),
   ...Array.from(document.querySelectorAll('img[src],video[src],source[src],link[rel="stylesheet"][href],script[src]'),el=>el.currentSrc||el.src||el.href),
  ];
  return [...new Set(assets.flatMap(asset=>{
   try{
    const url=new URL(asset,scope);
    url.hash='';
    return url.origin===scope.origin&&url.pathname.startsWith(scope.pathname)&&
     /\.(?:html?|css|js|mjs|json|svg|png|jpe?g|webp|gif|ico|woff2?|pdf)$/i.test(url.pathname)?[url.href]:[];
   }catch{return [];}
  }))];
 }

 toggle.addEventListener('click',()=>{
  panel.hidden=!panel.hidden;
  toggle.setAttribute('aria-expanded',String(!panel.hidden));
  if(!panel.hidden)refresh();
 });
 root.addEventListener('keydown',event=>{
  if(event.key!=='Escape'||panel.hidden)return;
  event.stopPropagation();
  panel.hidden=true;
  toggle.setAttribute('aria-expanded','false');
  toggle.focus();
 });

 save.addEventListener('click',async()=>{
  setBusy(true);
  status.textContent='Salvando arquivos…';
  const result=await send('SAVE',openFiles());
  status.textContent=result.ok?`${result.saved} arquivo(s) salvo(s)${result.failed?` · ${result.failed} indisponível(is)`:''}.`:'Não foi possível salvar. Verifique sua conexão e o espaço disponível.';
  setBusy(false);
 });

 clear.addEventListener('click',async()=>{
  setBusy(true);
  const result=await send('CLEAR');
  status.textContent=result.ok?'Arquivos salvos removidos.':'Não foi possível remover os arquivos salvos.';
  setBusy(false);
 });

 window.addEventListener('online',()=>{if(!panel.hidden)refresh();});
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(!panel.hidden)refresh();});
 ready.then(()=>{if(!panel.hidden)refresh();});
})();
