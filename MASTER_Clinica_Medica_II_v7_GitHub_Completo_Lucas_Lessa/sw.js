/* Clínica Master · cache de arquivos estáticos públicos. */
const RUNTIME='master-offline-v2-runtime';
const PINNED='master-offline-v1-saved';
const SHELL=['./index.html','./assets/app-icon.svg'];
const RUNTIME_LIMIT=220;
const SAVE_LIMIT=300;
const SAVE_WORKERS=6;
const SAVE_TIMEOUT=45000;
const scope=new URL(self.registration.scope);
const publicExtension=/\.(?:html?|css|js|mjs|json|svg|png|jpe?g|webp|gif|ico|woff2?|pdf)$/i;
const remotePath=/\/(?:auth|rest|functions|storage|realtime|graphql|api)\//i;

function eligible(url){
 if(url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname)||remotePath.test(url.pathname))return false;
 if(/\.html?$/i.test(url.pathname))return url.pathname===scope.pathname+'index.html';
 return publicExtension.test(url.pathname);
}

function versioned(url){
 return /\.(?:css|js|mjs|json)$/i.test(url.pathname)&&/^\?v=[a-f0-9]{12}$/.test(url.search);
}

function cacheable(response){
 return response?.ok&&response.type==='basic'&&!response.headers.has('set-cookie')&&
  !/(?:^|,)\s*(?:private|no-store)\s*(?:[=,]|$)/i.test(response.headers.get('cache-control')||'');
}

async function write(cache,request,response){
 if(cacheable(response))await cache.put(request,response);
}

let runtimeWrites=0;
async function putRuntime(cache,request,response){
 await write(cache,request,response);
 if(++runtimeWrites%16!==0)return;
 const keys=await cache.keys();
 await Promise.all(keys.slice(0,Math.max(0,keys.length-RUNTIME_LIMIT)).map(key=>cache.delete(key)));
}

async function cached(request){
 const runtime=await caches.open(RUNTIME);
 const match=await runtime.match(request);
 if(cacheable(match))return match;
 const pinned=await caches.open(PINNED);
 const saved=await pinned.match(request);
 return cacheable(saved)?saved:undefined;
}

self.addEventListener('install',event=>{
 event.waitUntil((async()=>{
  const cache=await caches.open(RUNTIME);
  await Promise.allSettled(SHELL.map(async file=>{
   const url=new URL(file,scope);
   await write(cache,url,await fetch(url,{credentials:'same-origin',cache:'reload'}));
  }));
  await self.skipWaiting();
 })());
});

self.addEventListener('activate',event=>{
 event.waitUntil((async()=>{
  const old=(await caches.keys()).filter(key=>/^master-offline-.*-runtime$/.test(key)&&key!==RUNTIME);
  await Promise.all(old.map(key=>caches.delete(key)));
  await self.clients.claim();
 })());
});

async function serve(request,url){
 if(versioned(url)){
  const response=await cached(request).catch(()=>undefined);
  if(response)return {response};
 }
 try{
  const response=await fetch(request);
  const copy=cacheable(response)?response.clone():undefined;
  const persist=copy
   ?caches.open(RUNTIME).then(cache=>putRuntime(cache,request,copy)).catch(()=>{})
   :undefined;
  return {response,persist};
 }catch{
  const response=await cached(request).catch(()=>undefined);
  return {response:response||Response.error()};
 }
}

self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||request.headers.has('authorization')||!eligible(url))return;
 const operation=serve(request,url);
 event.respondWith(operation.then(result=>result.response));
 event.waitUntil(operation.then(result=>result.persist));
});

async function pinFiles(urls){
 const pinned=await caches.open(PINNED);
 const requests=[...new Set((Array.isArray(urls)?urls:[]).slice(0,SAVE_LIMIT).flatMap(raw=>{
  try{
   const url=new URL(raw,scope);
   url.hash='';
   return eligible(url)?[url.href]:[];
  }catch{return [];}
 }))];
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),SAVE_TIMEOUT);
 let position=0,saved=0,failed=0;
 async function worker(){
  while(position<requests.length){
   const url=requests[position++];
   try{
    const previous=await cached(url);
    const response=previous&&versioned(new URL(url))?previous
     :await fetch(url,{credentials:'same-origin',cache:'reload',signal:controller.signal}).catch(()=>previous);
    if(!cacheable(response)){failed++;continue;}
    await pinned.put(url,response);
    saved++;
   }catch{failed++;}
  }
 }
 try{await Promise.all(Array.from({length:Math.min(SAVE_WORKERS,requests.length)},worker));}
 finally{clearTimeout(timeout);}
 return {ok:true,saved,failed};
}

let downloads=Promise.resolve();
self.addEventListener('message',event=>{
 const port=event.ports?.[0],data=event.data||{};
 if(!port)return;
 async function act(){
  if(data.type==='SAVE')return pinFiles(data.urls);
  if(data.type==='CLEAR'){await caches.delete(PINNED);return {ok:true};}
  if(data.type==='STATUS')return {ok:true,count:(await (await caches.open(PINNED)).keys()).length};
  return {ok:false};
 }
 const operation=data.type==='STATUS'?act():downloads.then(act);
 if(data.type!=='STATUS')downloads=operation.catch(()=>{});
 event.waitUntil(operation.then(result=>port.postMessage(result),()=>port.postMessage({ok:false})));
});
