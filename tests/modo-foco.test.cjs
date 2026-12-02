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
function mock(){
 const user={id:'cir-test',email:'cir@example.test',user_metadata:{full_name:'Cirurgia',master_welcome_tour_v1:true}};
 localStorage.setItem('master_auth_local_owner',user.id);const canvas=document.createElement('canvas');canvas.width=600;canvas.height=400;const ctx=canvas.getContext('2d');ctx.fillStyle='#284c54';ctx.fillRect(0,0,600,400);const fixture=canvas.toDataURL('image/png').split(',')[1];
 window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user,access_token:'test-jwt'}}}),getUser:async()=>({data:{user}}),onAuthStateChange(){return {data:{subscription:{unsubscribe(){}}}}},signOut:async()=>({error:null})},from(table){let columns='',key='';const query={select(c){columns=c;return query},order(){return query},contains(_,keys){key=keys[0];return query},eq(){return query},maybeSingle:async()=>({data:{policy_version:'2026-11-08'},error:null}),upsert:async()=>({error:null}),then(resolve){const data=table==='lesson_images'?(columns==='keys'?[{keys:Array.from({length:8},(_,i)=>'rad_m'+(i+2))}]:[{id:key,caption:'Imagem sintética para teste',credit:'Fixture',mime:'image/png',data:fixture,marks:[{t:'Achado',x:50,y:50,lx:10,ly:10}]}]):[];resolve({data,error:null});}};return query;}})};
}
const APP='MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';
async function open(viewport){
 const context=await browser.newContext({viewport,timezoneId:'America/Sao_Paulo',isMobile:viewport.width<800,hasTouch:viewport.width<800});
 const page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.stack||e.message));
 await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',route=>route.fulfill({contentType:'text/javascript',body:`(${mock})()`}));
 await page.goto(`${base}/${APP}/index.html`);
 await page.waitForFunction(()=>document.getElementById('master-auth')?.hidden,null,{timeout:20000});
 await page.waitForTimeout(500);
 return {page,errors,close:async()=>{await context.close();assert.deepEqual(errors,[]);}};
}
const chrome=page=>page.evaluate(()=>({
 sidebar:getComputedStyle(document.querySelector('.sidebar')).display,
 topbar:getComputedStyle(document.querySelector('.topbar')).display,
 tabbar:getComputedStyle(document.getElementById('mobile-tabbar')).display,
 assistente:getComputedStyle(document.querySelector('.ai-tutor-dock')).display,
 saida:getComputedStyle(document.getElementById('focus-exit')).display,
 foco:document.body.classList.contains('focus-mode'),
 salvo:!!JSON.parse(localStorage.getItem('master_p2_hig_v2')||'{}').focus
}));

test('modo foco esconde a interface em qualquer largura e usa tela cheia com ponteiro preciso',async()=>{
 for(const width of [320,390,768,1280]){
  const t=await open({width,height:width<800?760:900}),p=t.page;
  const botao=p.locator('.focus-trigger');
  assert.equal(await botao.isVisible(),true,`botão de foco invisível em ${width}px`);
  const caixa=await botao.boundingBox();
  assert.ok(caixa.width>=44&&caixa.height>=44,`alvo de toque pequeno em ${width}px`);
  assert.equal(await p.locator('.menu-button').isVisible()||width>800,true);
  await botao.click();
  await p.waitForFunction(()=>document.body.classList.contains('focus-mode'));
  const dentro=await chrome(p);
  assert.equal(dentro.sidebar,'none');assert.equal(dentro.topbar,'none');
  assert.equal(dentro.tabbar,'none');assert.equal(dentro.assistente,'none');
  assert.equal(dentro.saida,'flex');assert.equal(dentro.salvo,true);
  const pointerFine=await p.evaluate(()=>matchMedia('(pointer:fine)').matches);
  if(pointerFine)await p.waitForFunction(()=>!!document.fullscreenElement);
  assert.equal(await p.evaluate(()=>!!document.fullscreenElement),pointerFine,`tela cheia em ${width}px`);
  await t.close();
 }
});

test('botão encerra o foco e sair da tela cheia preserva o modo de leitura',async()=>{
 const t=await open({width:1280,height:900}),p=t.page;
 await p.locator('.focus-trigger').click();
 await p.waitForFunction(()=>document.body.classList.contains('focus-mode'));
 await p.locator('#focus-exit button').click();
 await p.waitForFunction(()=>!document.body.classList.contains('focus-mode'));
 assert.equal((await chrome(p)).salvo,false);
 await p.waitForFunction(()=>!document.fullscreenElement);

 await p.keyboard.press('f');
 await p.waitForFunction(()=>document.body.classList.contains('focus-mode'));
 await p.waitForFunction(()=>!!document.fullscreenElement);
 await p.keyboard.press('Escape');
 await p.evaluate(()=>document.fullscreenElement?document.exitFullscreen():undefined);
 await p.waitForFunction(()=>!document.fullscreenElement);
 assert.equal((await chrome(p)).foco,true);
 assert.equal((await chrome(p)).salvo,true);
 await p.locator('#focus-exit button').click();
 assert.equal((await chrome(p)).salvo,false);
 assert.notEqual((await chrome(p)).topbar,'none');
 await t.close();
});

test('o aviso aparece uma vez e a leitura salva pode ser retomada e encerrada após recarregar',async()=>{
 const t=await open({width:1280,height:900}),p=t.page;
 await p.locator('.focus-trigger').click();
 await p.waitForFunction(()=>document.getElementById('toast').textContent.includes('Modo foco'));
 await p.locator('#focus-exit button').click();
 await p.waitForFunction(()=>!document.body.classList.contains('focus-mode'));
 await p.evaluate(()=>{document.getElementById('toast').textContent='';});
 await p.locator('.focus-trigger').click();
 await p.waitForTimeout(600);
 assert.equal(await p.evaluate(()=>document.getElementById('toast').textContent.trim()),'');
 // O navegador sai da tela cheia ao recarregar e a preferência de leitura permanece.
 await p.reload();
 await p.waitForFunction(()=>document.getElementById('master-auth')?.hidden);
 await p.waitForTimeout(400);
 assert.equal(await p.evaluate(()=>!!document.fullscreenElement),false);
 const depois=await chrome(p);
 assert.equal(depois.foco,true);assert.equal(depois.topbar,'none');
 await p.locator('#focus-exit button').click();
 assert.equal((await chrome(p)).salvo,false);
 assert.notEqual((await chrome(p)).topbar,'none');
 await t.close();
});

test('evento atrasado da saída anterior não cancela nova entrada no foco',async()=>{
 const t=await open({width:1280,height:900}),p=t.page;
 const result=await p.evaluate(async()=>{
  let current=null,complete;
  Object.defineProperty(document,'fullscreenElement',{configurable:true,get:()=>current});
  document.documentElement.requestFullscreen=()=>new Promise(resolve=>{complete=()=>{current=document.documentElement;resolve();document.dispatchEvent(new Event('fullscreenchange'));};});
  document.exitFullscreen=async()=>{current=null;document.dispatchEvent(new Event('fullscreenchange'));};
  HIG.setFocus(true);
  // A saída antiga chega enquanto a nova solicitação ainda está em andamento.
  document.dispatchEvent(new Event('fullscreenchange'));
  const pending=document.body.classList.contains('focus-mode');
  complete();await Promise.resolve();await Promise.resolve();
  const entered=document.body.classList.contains('focus-mode');
  HIG.setFocus(false);await Promise.resolve();
  return {pending,entered,closed:!document.body.classList.contains('focus-mode'),focusRestored:document.activeElement===document.querySelector('.focus-trigger')};
 });
 assert.deepEqual(result,{pending:true,entered:true,closed:true,focusRestored:true});await t.close();
});
