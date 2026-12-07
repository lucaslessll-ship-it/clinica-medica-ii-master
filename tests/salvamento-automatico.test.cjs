const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
let browser,server,base;
before(async()=>{
 server=http.createServer(async(req,res)=>{try{const file=path.join(process.cwd(),decodeURIComponent(new URL(req.url,'http://local').pathname));res.setHeader('Content-Type',file.endsWith('.js')?'text/javascript':file.endsWith('.css')?'text/css':'text/html');res.end(await fs.readFile(file));}catch{res.writeHead(404);res.end();}});
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));base=`http://127.0.0.1:${server.address().port}`;
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true});
});
after(async()=>{await browser?.close();await new Promise(resolve=>server.close(resolve));});
// Mock que conta as idas ao banco, para provar que a gravação é automática e econômica.
function mock(withRealtime){
 const user={id:'autosave',email:'autosave@example.test',user_metadata:{full_name:'Salvamento',master_welcome_tour_v1:true}};
 window.__db={select:0,upsert:0,rows:window.__seedRemote||{},stamps:{},queries:[],writes:[],active:0,peak:0};
 localStorage.setItem('master_auth_local_owner',user.id);
 window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user,access_token:'test-jwt'}}}),getUser:async()=>({data:{user}}),onAuthStateChange(){return {data:{subscription:{unsubscribe(){}}}}},signOut:async()=>({error:null})},
  ...(withRealtime?{channel(){
   const handlers=[];
   window.__deliverProgress=(event,row)=>handlers.filter(h=>h.filter.event===event).forEach(h=>h.handle({new:row}));
   const channel={on(type,filter,handle){handlers.push({filter,handle});return channel;},subscribe(handle){handle('SUBSCRIBED');return channel;}};
   return channel;
  },removeChannel(){delete window.__deliverProgress;}}:{}),
  from(){const db=window.__db;let columns,keys;const q={
   select(value){columns=value;return q},
   eq(name,value){if(name==='storage_key')keys=[value];return q},
   in(name,value){if(name==='storage_key')keys=value;return q},
   then(resolve,reject){
    db.select++;db.queries.push({columns,keys});
    const data=Object.entries(db.rows).filter(([key])=>!keys||keys.includes(key)).map(([storage_key,payload])=>{
     const row={storage_key,payload,updated_at:db.stamps[storage_key]};
     return Object.fromEntries(columns.split(',').map(field=>[field,row[field]]));
    });
    Promise.resolve(db.blockBeforeRead?.(columns)).then(()=>resolve({data,error:null}),reject);
   },
   maybeSingle:async()=>({data:{policy_version:'2026-11-08'},error:null}),
   insert:async()=>({error:null}),
   async upsert(row){
    db.upsert++;db.writes.push(row.storage_key);db.active++;db.peak=Math.max(db.peak,db.active);
    await db.blockBeforeWrite?.(row);
    db.rows[row.storage_key]=row.payload;db.stamps[row.storage_key]=row.updated_at.replace('Z','+00:00');db.active--;
    if(window.__replicate)await window.__replicate(row);
    return {error:null};
   }};return q}})};
}
const APP='MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';
async function open(withRealtime=false,seed){
 const context=await browser.newContext({viewport:{width:1280,height:900},timezoneId:'America/Sao_Paulo'});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 await page.addInitScript(()=>{
  const set=Storage.prototype.setItem;
  Storage.prototype.setItem=function(key,value){
   if(window.__failNextStorageKey===key){window.__failNextStorageKey=null;throw new DOMException('Quota excedida','QuotaExceededError');}
   return set.call(this,key,value);
  };
 });
 if(seed)await page.addInitScript(({key,remote,local})=>{
  window.__seedRemote={[key]:remote};
  localStorage.setItem('master_auth_pending_autosave',JSON.stringify({[key]:JSON.stringify(local)}));
 },seed);
 await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',route=>route.fulfill({contentType:'text/javascript',body:`(${mock})(${withRealtime})`}));
 await page.goto(`${base}/${APP}/index.html`);
 await page.waitForFunction(()=>document.getElementById('master-auth')?.hidden,null,{timeout:20000});
 await page.waitForTimeout(900);
 await page.evaluate(()=>{window.__avisos=[];const el=document.getElementById('toast');
  new MutationObserver(()=>{const t=el.textContent.trim();if(t)window.__avisos.push(t)}).observe(el,{childList:true,subtree:true,characterData:true});});
 return {page,errors,close:async()=>{await context.close();assert.deepEqual(errors,[]);}};
}
const envios=page=>page.evaluate(()=>window.__db.upsert);

test('cada marcação é gravada na conta sem pedir nada ao usuário',async()=>{
 const t=await open(),p=t.page;
 const antes=await envios(p);
 await p.evaluate(()=>HIG.bookmark('neuro1_0'));
 await p.waitForFunction(n=>window.__db.upsert>n,antes,{timeout:5000});
 assert.equal(await p.evaluate(()=>!!JSON.parse(localStorage.getItem('master_p2_hig_v2')).bookmarks.neuro1_0),true);
 assert.equal(await p.evaluate(()=>!!window.__db.rows.master_p2_hig_v2),true);

 // Responder uma questão guarda o desempenho na conta.
 const antesQuestao=await envios(p);
 await p.evaluate(async()=>{startPractice('neuro1');await new Promise(r=>setTimeout(r,400));choosePractice(0);await new Promise(r=>setTimeout(r,200));submitPractice();});
 await p.waitForFunction(n=>window.__db.upsert>n,antesQuestao,{timeout:5000});
 assert.equal(await p.evaluate(()=>Object.keys(JSON.parse(localStorage.getItem('master_p2_lucas_v1')).results||{}).length>0),true);
 assert.equal(await p.evaluate(()=>!!window.__db.rows.master_p2_lucas_v1),true);
 await t.close();
});

test('rajada de marcações e navegação não sobrecarregam a rede',async()=>{
 const t=await open(),p=t.page;
 await p.evaluate(()=>HIG.bookmark('neuro1_0'));
 await p.waitForTimeout(1500);
 const base1=await envios(p);
 await p.evaluate(()=>{for(let i=0;i<12;i++)HIG.bookmark('neuro1_'+(i%3))});
 await p.waitForTimeout(1800);
 const depoisRajada=await envios(p);
 assert.ok(depoisRajada-base1<=2,`12 marcações geraram ${depoisRajada-base1} envios`);

 // Navegar regrava preferências idênticas; sem mudança real, nada vai à rede.
 await p.evaluate(async()=>{for(const r of ['dashboard','topics','today','notes','dashboard']){navigate(r);await new Promise(x=>setTimeout(x,120))}});
 await p.waitForTimeout(1600);
 assert.equal(await envios(p),depoisRajada,'navegação gerou envio desnecessário');
 await t.close();
});

test('a sincronização não interrompe o estudo com mensagens',async()=>{
 const t=await open(),p=t.page;
 await p.evaluate(async()=>{startPractice('neuro1');await new Promise(r=>setTimeout(r,400));choosePractice(0);await new Promise(r=>setTimeout(r,200));submitPractice();});
 await p.waitForTimeout(1800);
 const avisos=await p.evaluate(()=>window.__avisos);
 assert.equal(avisos.filter(a=>/sincroniz|salvo|servidor|nuvem/i.test(a)).length,0,`avisos de sincronização visíveis: ${avisos.join(' | ')}`);
 assert.equal(await p.evaluate(()=>document.getElementById('master-sync-status').textContent.trim()),'');
 await t.close();
});

test('outra janela aberta recebe o clique sem recarregar, escrever de volta ou aceitar dados de outra conta',async()=>{
 const first=await open(true),second=await open(true);
 try{
  const key='master_clinica_banca_v7';
  for(const {page} of [first,second])await page.evaluate(()=>navigate('banca'));
  await first.page.exposeFunction('__replicate',row=>second.page.evaluate(row=>{
   window.__db.rows[row.storage_key]=row.payload;
   window.__db.stamps[row.storage_key]=row.updated_at;
   window.__deliverProgress('UPDATE',row);
  },row));
  await second.page.evaluate(()=>{window.__db.queries=[];window.__db.writes=[];});
  await first.page.locator('.banca-case-options button').first().click();
  await second.page.locator('.banca-case-options .right').waitFor({timeout:3000});
  assert.deepEqual(await first.page.locator('.banca-case-options button').evaluateAll(items=>items.map(e=>e.className)),await second.page.locator('.banca-case-options button').evaluateAll(items=>items.map(e=>e.className)));
  await second.page.waitForTimeout(400);
  const echo=await second.page.evaluate(key=>window.__db.writes.includes(key),key);
  assert.equal(echo,false);
  await second.page.evaluate(key=>{
   window.__db.queries=[];window.__deliverProgress('UPDATE',{user_id:'outra-conta',storage_key:key,updated_at:new Date(Date.now()+1000).toISOString()});
  },key);
  await second.page.waitForTimeout(150);
  assert.equal(await second.page.evaluate(key=>window.__db.queries.some(q=>q.columns.includes('payload')&&q.keys?.includes(key)),key),false);
 }finally{await first.close();await second.close();}
});

test('reabrir a Banca combina a resposta pendente offline com a de outro aparelho',async()=>{
 const key='master_clinica_banca_v7';
 const t=await open(false,{key,remote:{answers:{'neuro1:0':{picked:0,correct:true,at:'2026-11-18T10:00:00Z'}}},local:{answers:{'neuro2:0':{picked:2,correct:false,at:'2026-11-18T10:02:00Z'}}}});
 try{
  await t.page.waitForFunction(key=>Object.keys(window.__db.rows[key].answers).length===2,key);
  assert.deepEqual(await t.page.evaluate(key=>Object.keys(JSON.parse(localStorage.getItem(key)).answers).sort(),key),['neuro1:0','neuro2:0']);
 }finally{await t.close();}
});

test('uma resposta registrada durante o envio é preservada com as alterações do outro dispositivo',async()=>{
 const t=await open(),p=t.page;
 const result=await p.evaluate(async()=>{
  const key='master_p2_lucas_v1',db=window.__db,date='2026-11-18T10:30:00Z';
  const local=JSON.parse(localStorage.getItem(key));
  const remote=structuredClone(db.rows[key]);
  const put=(state,id)=>{
   const study=state.study||(state.study={});
   const bank=study.ueQuestions||(study.ueQuestions={results:{},questionSessions:[],exams:[],questionLegacyImported:true});
   bank.results[id]={correct:true,answer:0,at:date};
  };
  put(remote,'outro-dispositivo');put(local,'primeira-resposta');db.rows[key]=remote;
  localStorage.setItem(key,JSON.stringify(local));
  let release,start;
  const started=new Promise(resolve=>{start=resolve;});
  db.peak=0;
  db.blockBeforeWrite=row=>{
   if(row.storage_key!==key)return;
   db.blockBeforeWrite=null;
   return new Promise(resolve=>{release=resolve;start();});
  };
  const first=MASTER_AUTH.flush(key);
  await started;
  put(local,'resposta-durante-envio');localStorage.setItem(key,JSON.stringify(local));
  const resetsDuringWrite=MASTER_AUTH.resetLocalProgress(key);
  const second=MASTER_AUTH.flush(key);
  release();await Promise.all([first,second]);
  const resultIds=state=>Object.keys(state.study.ueQuestions.results).sort();
  return {local:resultIds(JSON.parse(localStorage.getItem(key))),remote:resultIds(db.rows[key]),pending:JSON.parse(localStorage.getItem('master_auth_pending_autosave'))?.[key],peak:db.peak,resetsDuringWrite};
 });
 const ids=['outro-dispositivo','primeira-resposta','resposta-durante-envio'];
 assert.deepEqual(result.local,ids);assert.deepEqual(result.remote,ids);
 assert.equal(result.pending,undefined);assert.equal(result.peak,1);assert.equal(result.resetsDuringWrite,false);
 await t.close();
});

test('verificação periódica baixa somente as linhas alteradas, inclusive módulos de exercícios',async()=>{
 const t=await open(),p=t.page;
 const result=await p.evaluate(async()=>{
  const key='master_p2_lucas_v1',db=window.__db;
  db.queries=[];await MASTER_AUTH.pull();
  const unchanged=db.queries.splice(0);
  db.rows[key]={...db.rows[key],completed:{neuro1:true}};
  db.stamps[key]='2026-11-18T12:00:00+00:00';
  db.rows.master_clinica_banca_v7={lesson:'outro módulo'};
  db.stamps.master_clinica_banca_v7=db.stamps[key];
  await MASTER_AUTH.pull();
  const changed=db.queries.splice(0);
  await MASTER_AUTH.pull();
  return {unchanged,changed,repeated:db.queries,local:JSON.parse(localStorage.getItem(key)).completed.neuro1};
 });
 assert.deepEqual(result.unchanged.map(query=>query.columns),['storage_key,updated_at']);
 assert.deepEqual(result.changed.map(query=>query.columns),['storage_key,updated_at','storage_key,payload,updated_at']);
 assert.deepEqual(result.changed[1].keys,['master_p2_lucas_v1','master_clinica_banca_v7']);
 assert.deepEqual(result.repeated.map(query=>query.columns),['storage_key,updated_at']);
 assert.equal(result.local,true);
 await t.close();
});

test('descartar alterações locais restaura apenas a chave indicada e sem envio ao servidor',async()=>{
 const t=await open(),p=t.page;
 const result=await p.evaluate(async()=>{
  const key='master_p2_lucas_v1',otherKey='master_p2_hig_v2',db=window.__db;
  const synced=structuredClone(db.rows[key]);
  const user=MASTER_AUTH.user().id;
  localStorage.setItem(key,JSON.stringify({...synced,completed:{neuro1:true}}));
  localStorage.setItem(otherKey,JSON.stringify({notes:{item:'manter na fila'}}));
  const writes=db.writes.length;
  const reset=MASTER_AUTH.resetLocalProgress(key);
  const restored=JSON.parse(localStorage.getItem(key));
  const queued=JSON.parse(localStorage.getItem('master_auth_pending_'+user));
  await MASTER_AUTH.flush(key);
  return {reset,synced,restored,target:queued[key],other:JSON.parse(queued[otherKey]),writes:db.writes.slice(writes)};
 });
 assert.equal(result.reset,true);assert.deepEqual(result.restored,result.synced);
 assert.equal(result.target,undefined);assert.deepEqual(result.other,{notes:{item:'manter na fila'}});
 assert.deepEqual(result.writes,[]);
 await t.close();
});

test('uma leitura atrasada não substitui uma gravação já confirmada',async()=>{
 const t=await open(),p=t.page;
 const result=await p.evaluate(async()=>{
  const key='master_p2_lucas_v1',db=window.__db;
  const local=JSON.parse(localStorage.getItem(key));
  db.rows[key]={...db.rows[key],completed:{gastro:true}};
  db.stamps[key]='2026-11-18T12:00:00+00:00';
  let release,start;
  const started=new Promise(resolve=>{start=resolve;});
  db.blockBeforeRead=columns=>{
   if(!columns.includes('payload'))return;
   db.blockBeforeRead=null;
   return new Promise(resolve=>{release=resolve;start();});
  };
  const pull=MASTER_AUTH.pull();
  await started;
  local.completed.neuro1=true;
  localStorage.setItem(key,JSON.stringify(local));
  await MASTER_AUTH.flush(key);
  release();await pull;
  return JSON.parse(localStorage.getItem(key)).completed;
 });
 assert.deepEqual(result,{gastro:true,neuro1:true});
 await t.close();
});

test('importação restaura cópia e fila anteriores caso o armazenamento do navegador falhe',async()=>{
 const t=await open(),p=t.page;
 try{
  const result=await p.evaluate(()=>{
   const key='master_p2_lucas_v1',other='master_p1_lucas_v4',user=MASTER_AUTH.user().id;
   const queue='master_auth_pending_'+user,third='master_p2_hig_v2';
   localStorage.removeItem(other);
   localStorage.setItem(queue,JSON.stringify({[third]:'{"bookmarks":{"item":true}}'}));
   const snapshot=()=>[key,other,queue].map(k=>localStorage.getItem(k));
   const entries=[[key,{completed:{neuro1:true}}],[other,{completed:{p1arr_0:true}}]];
   const rejectedOwner=MASTER_AUTH.restoreProgress(entries,'outra-conta');
   const rejectedKey=MASTER_AUTH.restoreProgress([['ownership',{invalid:true}]],user);
   const before=snapshot(),writes=window.__db.upsert;
   window.__failNextStorageKey=queue;
   let error;
   try{MASTER_AUTH.restoreProgress(entries,user);}catch(e){error=e.name;}
   const after=snapshot();
   const restored=MASTER_AUTH.restoreProgress(entries,user);
   const [first,second,pending]=snapshot().map(JSON.parse);
   return {before,after,error,rejectedOwner,rejectedKey,restored,first,second,pending,network:window.__db.upsert-writes};
  });
  assert.equal(result.error,'QuotaExceededError');
  assert.equal(result.rejectedOwner,false);assert.equal(result.rejectedKey,false);
  assert.deepEqual(result.after,result.before);assert.equal(result.network,0);
  assert.equal(result.restored,true);
  assert.deepEqual(result.first,{completed:{neuro1:true}});assert.deepEqual(result.second,{completed:{p1arr_0:true}});
  assert.deepEqual(result.pending,{
   master_p2_hig_v2:'{"bookmarks":{"item":true}}',
   master_p2_lucas_v1:'{"completed":{"neuro1":true}}',master_p1_lucas_v4:'{"completed":{"p1arr_0":true}}'
  });
 }finally{await t.close();}
});
