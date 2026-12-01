const {test}=require('node:test');
const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {runInNewContext}=require('node:vm');

const app='MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';
const source=readFileSync(app+'/sw.js','utf8');
const scope='https://study.example.test/clinica/';
const pinned='master-offline-v1-saved';
const runtime='master-offline-v2-runtime';

function publicFile(body,{status=200,headers={}}={}){
 return {body,ok:status<300,type:'basic',headers:new Headers(headers),clone(){return publicFile(body,{status,headers});}};
}

function fixture(){
 const listeners={},entries=new Map(),calls=[];
 const key=raw=>{
  const url=new URL(raw.url||raw,scope);
  url.hash='';
  return url.href;
 };
 const fetch=async(request,options)=>{
  const url=key(request);
  calls.push(url);
  return instance.network(url,options);
 };
 const caches={
  async open(name){
   if(!entries.has(name))entries.set(name,new Map());
   const cache=entries.get(name);
   return {
    async put(request,response){cache.set(key(request),response);},
    async match(request){return cache.get(key(request));},
    async keys(){return [...cache.keys()];},
    async delete(request){return cache.delete(key(request));},
   };
  },
  async keys(){return [...entries.keys()];},
  async delete(name){return entries.delete(name);},
 };
 function life(type,values={}){
  const waits=[];
  let response;
  listeners[type]({...values,waitUntil:promise=>waits.push(promise),respondWith:promise=>{response=promise;}});
  return {response,complete:()=>Promise.all(waits)};
 }
 async function request(url,options){
  const event=life('fetch',{request:new Request(new URL(url,scope),options)});
  const response=await event.response;
  await event.complete();
  return response;
 }
 async function message(type,urls){
  let reply;
  const event=life('message',{data:{type,urls},ports:[{postMessage(result){reply=JSON.parse(JSON.stringify(result));}}]});
  await event.complete();
  return reply;
 }
 const self={registration:{scope},skipWaiting:async()=>{},clients:{claim:async()=>{}},addEventListener(type,listener){listeners[type]=listener;}};
 const instance={caches,calls,life,request,message,network:async url=>publicFile(url)};
 runInNewContext(source,{self,caches,fetch,URL,Response,AbortController,setTimeout,clearTimeout},{filename:'sw.js'});
 return instance;
}

test('service worker upgrades runtime without deleting saved downloads',async()=>{
 const app=fixture();
 await app.caches.open('another-site-cache');
 await app.caches.open('master-offline-v1-runtime');
 const saved=await app.caches.open(pinned);
 await saved.put('lesson.svg',publicFile('diagram'));
 await app.life('install').complete();
 await app.life('activate').complete();
 assert.deepEqual((await app.caches.keys()).sort(),['another-site-cache',pinned,runtime].sort());
 assert.equal((await saved.match('lesson.svg')).body,'diagram');
});

test('fingerprints reuse exact files and public navigation refreshes with a fallback',async()=>{
 const app=fixture();
 let now='first';
 app.network=async ()=>publicFile(now);
 const old='app.js?v=123456789abc';
 const next='app.js?v=23456789abcd';
 assert.equal((await app.request(old)).body,'first');
 assert.equal((await app.request('index.html#cir')).body,'first');
 now='second';
 assert.equal((await app.request(old)).body,'first');
 assert.equal((await app.request(next)).body,'second');
 assert.equal((await app.request('index.html#cir')).body,'second');
 app.network=async()=>{throw new TypeError('offline');};
 assert.equal((await app.request('index.html#pocus')).body,'second');
 assert.equal(app.calls.filter(url=>url.endsWith('?v=123456789abc')).length,1);
});

test('cache ignores authenticated, external and private or no-store files',async()=>{
 const app=fixture();
 assert.equal(await app.request('app.js',{headers:{authorization:'Bearer fixture'}}),undefined);
 assert.equal(await app.request('functions/v1/progress.json'),undefined);
 assert.equal(await app.request('https://outside.example.test/public.svg'),undefined);
 assert.equal(await app.request('other.html'),undefined);
 assert.equal(await app.request('app.js',{method:'POST'}),undefined);
 app.network=async url=>publicFile('private',{headers:{'cache-control':url.includes('private')?'private, max-age=100':'public, no-store'}});
 const saved=await app.message('SAVE',['functions/v1/progress.json','private.json','avoid.json','other.html']);
 assert.deepEqual(saved,{ok:true,saved:0,failed:2});
 await app.request('private.json');
 await app.request('avoid.json');
 assert.deepEqual(await (await app.caches.open(runtime)).keys(),[]);
 assert.deepEqual(await app.message('STATUS'),{ok:true,count:0});
});

test('manual download reuses current fingerprints and serializes with removal',async()=>{
 const app=fixture();
 await app.request('lesson.js?v=123456789abc');
 let active=0,maximum=0;
 app.network=async url=>{
  active++;
  maximum=Math.max(maximum,active);
  await new Promise(resolve=>setImmediate(resolve));
  active--;
  return publicFile(url);
 };
 const assets=Array.from({length:12},(_,i)=>'diagram-'+i+'.svg');
 const saving=app.message('SAVE',['lesson.js?v=123456789abc#section','lesson.js?v=123456789abc',...assets]);
 const clearing=app.message('CLEAR');
 assert.deepEqual(await saving,{ok:true,saved:13,failed:0});
 assert.deepEqual(await clearing,{ok:true});
 assert.equal(app.calls.filter(url=>url.endsWith('?v=123456789abc')).length,1);
 assert.ok(maximum>1&&maximum<=6,maximum);
 assert.deepEqual(await app.message('STATUS'),{ok:true,count:0});
});
