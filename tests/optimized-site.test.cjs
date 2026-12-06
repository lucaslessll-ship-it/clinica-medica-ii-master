const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const AxeBuilder=require('@axe-core/playwright').default;
const http=require('node:http');const fs=require('node:fs/promises');const path=require('node:path');
const APP='MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';
let server,browser,base;
before(async()=>{
 await fs.access('dist/'+APP+'/index.html');
 server=http.createServer(async(req,res)=>{try{const name=path.join(process.cwd(),'dist',new URL(req.url,'http://local').pathname);res.setHeader('Content-Type',name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':name.endsWith('.json')?'application/json':'text/html');res.end(await fs.readFile(name));}catch{res.writeHead(404);res.end();}});
 await new Promise(r=>server.listen(0,'127.0.0.1',r));base='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true});
});
after(async()=>{await browser?.close();if(server)await new Promise(r=>server.close(r));});
function mock(){const user={id:'optimization-fixture',email:'student@example.test',user_metadata:{full_name:'Estudante',master_welcome_tour_v1:true}};localStorage.setItem('master_auth_local_owner',user.id);window.supabase={createClient:()=>({auth:{getSession:async()=>({data:{session:{user,access_token:'fixture'}}}),getUser:async()=>({data:{user}}),updateUser:async()=>({data:{user},error:null}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}})},from(table){const q={select(){return q},eq(){return q},order(){return q},contains(){return q},maybeSingle:async()=>({data:{policy_version:'2026-11-08'}}),upsert:async()=>({error:null}),then(resolve){resolve({data:[],error:null})}};return q}})}};
async function open(){const context=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce',timezoneId:'America/Sao_Paulo'});const page=await context.newPage();await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',r=>r.fulfill({contentType:'text/javascript',body:`(${mock.toString()})()`}));await page.route('https://cdn.jsdelivr.net/npm/minisearch@7.2.0/**',r=>r.abort());await page.goto(base+'/'+APP+'/index.html');await page.waitForFunction(()=>document.getElementById('master-auth')?.hidden);return {page,context};}
test('built site loads courses on demand, retries network failure and preserves navigation',async()=>{
 const {page:p,context}=await open();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 assert.equal(await p.evaluate(()=>typeof window.ECGCourse),'undefined');
 await p.route('**/ecg-course.js*',r=>r.abort());await p.evaluate(()=>navigate('ecg'));await p.getByRole('button',{name:'Tentar novamente',exact:true}).waitFor();
 await p.unroute('**/ecg-course.js*');await p.getByRole('button',{name:'Tentar novamente',exact:true}).click();await p.waitForFunction(()=>!!window.ECGCourse&&document.querySelector('#main-content h1'));
 for(const [route,name] of [['hemo','HemoCourse'],['atb','AtbCourse'],['rad','RadCourse']]){await p.evaluate(route=>navigate(route),route);await p.waitForFunction(name=>!!window[name],name);}
 for(const [route,open] of [['topic',()=>openTopic('gastro')],['p1topic',()=>P1.openTopic('p1arr')],['cirtopic',()=>CIR.openTopic('ciraa',0)]]){
  await p.evaluate('('+open.toString()+')()');await p.waitForFunction(route=>RouteAssets.ready(route),route);await p.waitForFunction(()=>!!document.querySelector('#main-content h1'));assert.ok(await p.locator('.deep-section, .deep-study, .lesson-deep').count()||await p.evaluate(()=>LessonDeep.keys().length>1));
 }
 assert.deepEqual(errors,[]);await context.close();
});
test('trilha da final abre Cirrose pela busca e preserva o treino após recarregar',async t=>{
 const {page:p,context}=await open();
 t.after(()=>context.close());
 await p.evaluate(()=>navigate('superfoco'));
 await p.getByRole('heading',{name:/Final teórica · Clínica Médica II/}).waitFor();
 const catalog=await p.evaluate(()=>SuperFoco.catalog().filter(item=>item.course==='final'));
 assert.equal(new Set(catalog.map(item=>item.id)).size,catalog.length);
 assert.ok(catalog.every(item=>item.sources.length>0));
 const search=p.getByRole('searchbox',{name:'Escolha seu assunto'});
 await search.pressSequentially('cirrose');
 assert.equal(await search.inputValue(),'cirrose');
 await p.getByRole('button',{name:'10 desafios',exact:true}).click();
 await p.getByRole('button',{name:/Cirrose, ascite e icterícia/}).click();
 await p.getByRole('heading',{name:/Paciente internado com cirrose/}).waitFor();
 assert.equal(await p.getByRole('heading',{name:'Modelo de resposta'}).count(),0);
 await p.locator('#sf-answer').fill('Paracentese diagnóstica');
 await p.reload();
 await p.waitForFunction(()=>document.getElementById('master-auth')?.hidden);
 assert.equal(await p.locator('#sf-answer').inputValue(),'Paracentese diagnóstica');
 await p.getByRole('button',{name:'Alta',exact:true}).click();
 await p.getByRole('button',{name:/Conferir meu raciocínio/}).click();
 await p.getByRole('heading',{name:'Modelo de resposta'}).waitFor();
 assert.match(await p.locator('.sf-answer').innerText(),/GASA/);
 await p.getByText('Referências clínicas',{exact:true}).click();
 await p.getByRole('link',{name:/AASLD · Ascite/}).waitFor();
 await p.getByRole('button',{name:'Completo',exact:true}).click();
 await p.getByRole('heading',{name:/410 neutrófilos/}).waitFor();
});

test('FSRS survives JSON sync, adapts to ratings and keeps legacy history',async()=>{
 const {page:p,context}=await open();const result=await p.evaluate(()=>{
 const now=new Date('2026-11-16T15:00:00Z');const high=MasterScheduler.next(null,{correct:true,confidence:'Alta',now}),low=MasterScheduler.next(null,{correct:true,confidence:'Baixa',now}),help=MasterScheduler.next(null,{correct:true,helped:true,now});
 store.study={reviews:{0:{due:'2026-11-15',attempts:4,level:2}},steps:{kept:true}};Study.record(0,QUESTION_BANK[0].a,'Média',false,now);const first=JSON.parse(JSON.stringify(store.study.reviews[0]));const later=new Date(first.fsrs.due);Study.record(0,QUESTION_BANK[0].a,'Alta',false,later);return {high,low,help,first,second:store.study.reviews[0],kept:store.study.steps.kept};
 });assert.ok(Date.parse(result.high.due)>Date.parse(result.low.due));assert.ok(Date.parse(result.help.due)<=Date.parse(result.low.due));assert.equal(result.first.attempts,5);assert.equal(result.second.attempts,6);assert.equal(result.second.fsrs.reps,2);assert.equal(result.kept,true);await context.close();
});
test('typed memorization question uses the open lesson instead of unrelated search',async()=>{
 const {page:p,context}=await open();let sent;
 await p.route('**/functions/v1/ai-tutor',async r=>{sent=r.request().postDataJSON();await r.fulfill({contentType:'application/json',body:JSON.stringify({answer:'Dica de estudo: revisão.',remaining:39})});});
 await p.evaluate(()=>{openTopic('gastro');ui.chapter=0;render();});await p.locator('.ai-tutor-launch').click();await p.locator('[data-ai-start]').click();await p.locator('#ai-tutor-question').fill('Me dê uma dica para memorizar esse conteúdo');await p.locator('.ai-tutor-send').click();await p.waitForFunction(()=>document.querySelector('.ai-tutor-status').textContent.includes('39 perguntas'));
 assert.ok(sent.blocks.every(b=>b.id.startsWith('gastro_0:')));assert.equal(sent.question,'Me dê uma dica para memorizar esse conteúdo');await context.close();
});
test('Tutor keeps Emergency, OSCE and laboratory answers on the selected lesson',async t=>{
 const {page:p,context}=await open();t.after(()=>context.close());
 const requests=[];
 await p.route('**/functions/v1/ai-tutor',async r=>{
  const sent=r.request().postDataJSON();requests.push(sent);
  const oldCorpus=sent.blocks[0].id.startsWith('uep1_sepse_legacy:');
  const reply=oldCorpus?{error:'empty'}:{answer:'Resposta baseada na aula.',sources:sent.blocks,remaining:39};
  await r.fulfill({status:oldCorpus?400:200,contentType:'application/json',body:JSON.stringify(reply)});
 });
 const launch=()=>p.locator('.ai-tutor-launch').click();
 for(const [index,entry] of [
  {open:()=>navigate('emergency-arritmias'),id:'uep2_arritmias',title:/Urgência e Emergência · Arritmias/,hash:'emergency-arritmias',shortcut:true},
  {open:()=>navigate('emergency-legacy','sepse'),id:'uep1_sepse_legacy',title:/Urgência e Emergência · Sepse.*Aula original/,hash:'emergency-legacy/sepse',shortcut:true},
  {open:()=>navigate('osce',61),id:'osce_61',title:/OSCE ·/,hash:'osce/61'},
  {open:()=>LabAcademy.go('aula/coagulacao-fundamentos'),id:'labmaster_coagulacao-fundamentos',title:/Laboratório Master · Hemostasia/,hash:'labmaster/aula/coagulacao-fundamentos',shortcut:true},
  {open:()=>LabRenal.go('aula/7'),id:'labrenal_cir_lab_pancreas',title:/Laboratório · Pancreatite/,hash:'labrenal/aula/7'}
 ].entries()){
  await p.evaluate('('+entry.open.toString()+')()');
  await launch();
  if(index===0)await p.locator('[data-ai-start]').click();
  if(entry.shortcut){await p.locator('.ai-tutor-tools summary').click();await p.locator('[data-ai-mode=resumo]').click();}
  else {await p.locator('#ai-tutor-question').fill('Como revisar esse conteúdo?');await p.locator('.ai-tutor-send').click();}
  const source=p.getByRole('button',{name:entry.title}).last();await source.waitFor();
  assert.equal(requests.length,index+1);
  assert.match(requests[index].lessonTitle,entry.title);
  assert.ok(requests[index].blocks.length>0);
  assert.ok(requests[index].blocks.every(b=>b.id.startsWith(entry.id+':')));
  if(entry.id==='uep1_sepse_legacy')assert.match(await p.locator('.ai-tutor-message').last().innerText(),/ainda não conseguiu consultar esses trechos/);
  await p.evaluate(()=>navigate('dashboard'));
  await source.click();await p.waitForURL('**#'+entry.hash);
  await p.locator('.ai-tutor-dialog').waitFor({state:'hidden'});
 }
 await p.evaluate(()=>navigate('emergency'));
 await launch();
 await p.locator('#ai-tutor-question').fill('Como revisar esse conteúdo?');await p.locator('.ai-tutor-send').click();
 await p.getByText('Abra uma aula ou escreva o nome do tema para pesquisar.').waitFor();
 assert.equal(requests.length,5);
});
test('axe audits built mobile home, study controls, course and assistant',async()=>{
 const {page:p,context}=await open();
 for(const route of ['dashboard','practice','ecg']){await p.evaluate(route=>navigate(route),route);if(route==='ecg')await p.waitForFunction(()=>!!window.ECGCourse);const result=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();await fs.mkdir('work',{recursive:true});await fs.writeFile('work/axe-'+route+'.json',JSON.stringify(result.violations,null,2));assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],route);}
 await p.locator('.ai-tutor-launch').click();const result=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],'assistant');await context.close();
});

test('built Microdecisions display accessible feedback on the clinical case about diarrhea',async t=>{
 const {page:p,context}=await open();
 t.after(()=>context.close());
 await p.evaluate(()=>navigate('decisionlab'));
 const caseSelect=p.locator('#decision-case');
 const diarrhea=caseSelect.locator('option').filter({hasText:'Aumento recente das evacuações'});
 await diarrhea.waitFor({state:'attached'});
 await caseSelect.selectOption(await diarrhea.getAttribute('value'));
 assert.match(await p.locator('.ev-lab-case').innerText(),/vedolizumabe/);
 assert.equal(await p.locator('.ev-option-comment').count(),0);
 await p.locator('.ev-option').filter({hasText:'calprotectina em duas semanas'}).click();
 assert.match(await p.locator('.ev-option.is-correct').innerText(),/C\. difficile/);
 assert.equal(await p.locator('.ev-option.is-wrong').count(),2);
 assert.equal(await p.locator('.ev-option-comment').count(),3);
 await p.locator('.ev-feedback b').waitFor();
 assert.equal(await p.locator('.ev-feedback b').evaluate(el=>el===document.activeElement),true);
 for(const theme of ['light','dark']){
  await p.evaluate(theme=>HIG.setTheme(theme),theme);
  const result=await new AxeBuilder({page:p}).include('.ev-lab').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],theme);
 }
});

test('global search loads course entries even before the first course visit',async()=>{
 const {page:p,context}=await open();assert.equal(await p.evaluate(()=>typeof window.ECGCourse),'undefined');await p.evaluate(()=>HIG.openSearch());assert.equal(await p.evaluate(()=>['ECGCourse','HemoCourse','AtbCourse','RadCourse'].every(name=>!!window[name])),true);await p.locator('#global-search').fill('ECG');await p.locator('#search-results button').first().waitFor();await context.close();
});

test('Laboratório Master built catalog works before Hemograma loads, then opens its original lesson',async()=>{
 const {page:p,context}=await open();const errors=[];p.on('pageerror',e=>errors.push(e.message));
 assert.equal(await p.evaluate(()=>typeof window.HemoCourse),'undefined');await p.evaluate(()=>navigate('labmaster'));assert.equal(await p.locator('.la-track').count(),20);
 await p.evaluate(()=>LabAcademy.go('trilha/hemograma'));await p.locator('.la-module').first().click();await p.waitForFunction(()=>ui.route==='hemo'&&!!document.querySelector('.pocus-module'));
 await p.evaluate(()=>LabAcademy.go('aula/coagulacao-fundamentos'));assert.equal(await p.locator('.la-question').count(),2);await p.locator('.la-options button').first().click();assert.ok((await p.locator('.la-feedback').first().innerText()).length>40);
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);assert.deepEqual(errors,[]);await context.close();
});
test('axe audits laboratory catalog, annotated report and answered case in the built site',async()=>{
 const {page:p,context}=await open();
 for(const path of ['', 'aula/hepatico-interpretacao','caso/coagulacao/0']){
  await p.evaluate(path=>LabAcademy.go(path),path);if(path.startsWith('caso/'))await p.locator('.la-options button').first().click();
  const result=await new AxeBuilder({page:p}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],path||'catalog');
 }
 await context.close();
});
test('built site preserves exam priority, laboratory lessons and related Surgery chapters',async()=>{
 const {page:p,context}=await open();await p.clock.setFixedTime(new Date('2026-11-16T12:00:00-03:00'));await p.evaluate(()=>navigate('dashboard'));
 await p.locator('.lab-exam-shortcut').click();await p.waitForURL('**#labrenal/aula/7');assert.match(await p.locator('.lab-renal h1').innerText(),/Pancreatite/);assert.equal(await p.locator('.lab-exam-patterns li').count(),4);assert.equal(await p.evaluate(()=>MASTER_LAB_RENAL.MODULES.length),10);
 await p.locator('[data-lab-topic=cirpanc]').click();await p.waitForFunction(()=>RouteAssets.ready('cirtopic')&&document.getElementById('main-content')?.textContent.includes('Três ou mais pontos indicam maior risco'));
 assert.match(await p.locator('#main-content').innerText(),/Três ou mais pontos indicam maior risco/);assert.doesNotMatch(await p.locator('#main-content').innerText(),/Três ou mais pontos indicam pancreatite grave\./);
 await p.goBack();await p.waitForURL('**#labrenal/aula/7');assert.match(await p.locator('.lab-renal h1').innerText(),/Pancreatite/);await context.close();
});

test('compact sidebar centers every icon and hides brand text at iPad and desktop widths',async()=>{
 const {page:p,context}=await open();
 for(const [width,height] of [[820,1180],[1024,768],[1180,820],[1280,720],[1366,1024],[1440,900]]){
  await p.setViewportSize({width,height});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await p.evaluate(()=>{if(!document.body.classList.contains('side-collapsed'))HIG.toggleSidebar();});
  for(const theme of ['light','dark']){
   await p.evaluate(t=>HIG.setTheme(t),theme);
   const metrics=await p.evaluate(()=>{const side=document.querySelector('.sidebar').getBoundingClientRect();return {overflow:document.documentElement.scrollWidth-innerWidth,brandText:getComputedStyle(document.querySelector('.brand-text')).display,icons:[...document.querySelectorAll('#sidebar-nav .nav-destination')].map(b=>{const icon=b.querySelector('svg').getBoundingClientRect(),button=b.getBoundingClientRect();return {name:b.getAttribute('aria-label'),offset:Math.abs(icon.x+icon.width/2-(side.x+side.width/2)),inside:icon.left>=button.left&&icon.right<=button.right,width:button.width,height:button.height};})};});
   assert.equal(metrics.brandText,'none',width+' '+theme);assert.ok(metrics.overflow<=1,width+' '+theme+' overflow');
   for(const m of metrics.icons){assert.ok(m.name);assert.ok(m.offset<1,width+' '+theme+' '+JSON.stringify(m));assert.ok(m.inside&&m.width>=44&&m.height>=44,JSON.stringify(m));}
  }
  await p.evaluate(()=>HIG.toggleSidebar());
  const fits=await p.locator('.brand-text').evaluate(el=>{const b=el.getBoundingClientRect(),s=el.querySelector('strong').getBoundingClientRect();return s.right<=b.right+1&&el.querySelector('strong').scrollWidth<=el.querySelector('strong').clientWidth+1;});assert.ok(fits,'brand must fit expanded sidebar at '+width);
 }
 await context.close();
});
test('assistant uses matching robot icon and mobile drawer keeps labels and working destinations',async()=>{
 const {page:p,context}=await open();
 for(const [width,height] of [[320,568],[390,844],[768,1024]]){
  await p.setViewportSize({width,height});await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
  await p.getByRole('button',{name:'Abrir menu de navegação',exact:true}).click();
  const assistant=p.locator('#sidebar-nav .ai-tutor-menu');assert.equal(await assistant.locator('svg.study-icon-3d').count(),1);assert.equal(await assistant.locator('span').isVisible(),true);
  await assistant.click();await p.locator('.ai-tutor-dialog').waitFor({state:'visible'});await p.keyboard.press('Escape');
  await p.evaluate(()=>closeMobileNav(false));await p.getByRole('button',{name:'Abrir menu de navegação',exact:true}).click();
  await p.locator('#sidebar-nav').getByRole('button',{name:'Urgência e Emergência',exact:true}).click();assert.equal(await p.evaluate(()=>ui.route),'emergency');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 }
 await context.close();
});

test('Surgery questions, Microbiology and Super Foco use lazy assets while keeping cross-links',async()=>{
 const {page:p,context}=await open();
 try{
  const initial=await p.evaluate(()=>({
   cir:typeof window.MASTER_CIR_QUESTIONS,micro:typeof window.MicroLab,focus:typeof window.SuperFoco,
   plan:CIR.studyPlan(new Date('2026-11-16T15:00:00Z')).totalQuestions,
  }));
  assert.deepEqual([initial.cir,initial.micro,initial.focus],['undefined','undefined','undefined']);
  assert.ok(initial.plan>=400,'the dashboard plan must have the authored question count before loading the stems');
  const requests=[];
  p.on('request',request=>requests.push(new URL(request.url()).pathname.split('/').pop()));
  await p.evaluate(()=>navigate('emergency'));
  await p.locator('#main-content .sf-context-entry').waitFor();
  await p.route('**/cir-quality-v2.js*',route=>route.abort());
  await p.evaluate(()=>navigate('cir'));
  await p.getByRole('button',{name:'Tentar novamente',exact:true}).waitFor();
  await p.unroute('**/cir-quality-v2.js*');
  await p.getByRole('button',{name:'Tentar novamente',exact:true}).click();
  await p.locator('#main-content .cir-countdown').waitFor();
  assert.equal(await p.evaluate(()=>CIR.own.length),initial.plan);
  assert.equal(requests.filter(file=>file==='cir_questions.js').length,1);
  await p.evaluate(()=>CIR.startPractice({t:'ciraa',src:'own',mode:'all'}));
  await p.locator('#main-content .cir-q').waitFor();

  await p.evaluate(()=>navigate('labmaster'));
  assert.equal(await p.locator('.la-track').count(),20);
  assert.equal(await p.evaluate(()=>typeof window.MicroLab),'undefined');
  await p.evaluate(()=>LabAcademy.legacyCases('micro'));
  await p.getByRole('heading',{name:'Cinco casos para interpretar',exact:true}).waitFor();
  await p.evaluate(()=>navigate('atb'));
  await p.waitForFunction(()=>RouteAssets.ready('atb'));
  assert.equal(requests.filter(file=>file==='micro-course-data.js').length,1);

  await p.evaluate(()=>navigate('superfoco'));
  await p.waitForFunction(()=>RouteAssets.ready('superfoco')&&!!window.SuperFoco);
  assert.equal(await p.locator('link[href*="/super-foco.css?v="]').count(),1);

  await p.evaluate(()=>HIG.openSearch());
  const term=await p.evaluate(()=>CIR.topics[0].title);
  await p.locator('#global-search').fill(term);
  const matches=await p.evaluate(()=>window.__masterSearchResults.filter(item=>item.type==='Cirurgia').map(item=>item.label+'|'+item.sub));
  assert.ok(matches.length);
  assert.equal(new Set(matches).size,matches.length);
  assert.equal(requests.filter(file=>file==='cir_questions.js').length,1);
  assert.equal(requests.filter(file=>file==='micro-course-data.js').length,1);
 }finally{await context.close();}
});
