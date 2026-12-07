const {test,before,after}=require('node:test');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const AxeBuilder=require('@axe-core/playwright').default;
const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');

const APP='MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';
let browser,server,base;
const fixture=[{pos:0,material:{HISTORY:[],HISTNOTES:[],HISTCOVER:[],COVERAGE:[],COVERAGE_NOTE:''}},{pos:1,material:{
  topic:{name:'Arritmias e ECG',specialty:'Cardiologia',theory:'Texto de estudo. Segundo ponto da revisão.',quick:'Releia os achados antes de responder.',
    check:['Perguntar','Examinar','Formular hipótese','Investigar','Definir conduta'],source:'https://example.org/reference',
    guia:{essential:'Primeiro ponto do tema.',history:'Pergunta inicial. Pergunta complementar.',exam:'Primeira manobra. Segunda manobra.',
      differential:'Compare as hipóteses. Registre o discriminador.',tests:'Leia o resultado. Integre ao caso.',
      treat:'Primeira decisão. Reavalie a resposta.',follow:'Observe a evolução. Registre o retorno.',
      sections:[{h:'Decisão do caso',p:['Primeiro parágrafo. Segundo ponto.'],table:{head:['Achado','Decisão'],rows:[['Dado','Ação']]}}],
      cases:[{case:'Enunciado da estação de teste.',cl:'Síntese da estação.',dx:'Exame dirigido.',plan:'Decisão justificada.'}],
      figures:[{id:'fixture',title:'Imagem didática',cue:'Descreva o achado.'}],refs:[]}},
  questions:[{id:'design-q1',topic:'Arritmias e ECG',sub:'Leitura',exam:'Autoral',prof:'',type:'Objetiva',level:'N2',
    stem:'Qual decisão é sustentada pelo caso de teste?',options:['Resposta correta','Distrator','Outra alternativa'],answer:0,
    why:'O primeiro achado justifica a decisão.',reasons:['Justificativa correta.','Justificativa do distrator.','Justificativa da outra alternativa.']}],sources:[]}}];

const testGuide={essential:'Resumo de teste.',history:'Perguntar sobre início.',exam:'Comparar os lados.',differential:'Dado discriminador.',tests:'Exame (achado esperado).',treat:'Decisão imediata.',follow:'Reavaliar o quadro.'};
fixture[0].material.HAC={
 sources:{demo:['Referência de teste','https://example.org/demo']},media:{fixture:'Imagem didática'},aids:[],
 stations:[
  {id:'ic',name:'Estação geral de teste',syndrome:'Dispneia',priority:'alta',origin:'Ficha HAC',reason:'Prioridade do exercício.',guia:testGuide,refs:['demo'],images:['fixture'],related:['Arritmias e ECG'],
   case:{entry:'Uma pessoa relata um sintoma. Como prosseguir?',findings:'O exame identifica um achado.',decision:'Interpretação comentada da decisão.'},
   quiz:{stem:'Qual decisão segue o achado?',level:'N2',answer:1,options:['Primeira','Segunda','Terceira'],reasons:['Incompatível.','Sustentada pelo achado.','Prematura.']}},
  {id:'arritmias',base:'Arritmias e ECG',name:'Arritmias e ECG',syndrome:'Palpitação',priority:'media',origin:'Conexão com o 8º período',reason:'Treino integrado.',images:[],related:[]}
 ]};
function mock(catalog,student=false,shared=false){
 let user={id:student?'student-test':'design-test',email:'design@example.test',user_metadata:{full_name:'Lucas',master_welcome_tour_v1:true}};
 localStorage.setItem('master_auth_local_owner',user.id);
 const report={title:'Análise da final',intro:'Análise de estudo',exams:[],frequency:[],ranking:[],sections:[],pattern:[],simulation:[],schedule:[],checklist:['Arritmias'],sources:[],limits:''};
 let state=JSON.parse(localStorage.getItem('design-state')||'{"revision":1,"estado":{}}');
 const image={mime:'image/png',data:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/6i8AAAAASUVORK5CYII=',caption:'Imagem de teste',credit:'Fixture'};
 const peers=new Map();
 let authListener;
 if(shared){
  window.testPrepNotify=(owner,revision)=>{
   for(const callback of peers.values())if(callback.owner===owner)callback.receive({new:{revision}});
  };
  window.testAuthEvent=(event,id)=>{
   if(id)user={...user,id};
   authListener(event,id?{user,access_token:'fixture'}:null);
  };
 }
 window.supabase={createClient:()=>({
  ...(shared?{channel(name){
   const channel={on(_type,filter,receive){
    if(filter.table==='master_preparatorio_estado')peers.set(name,{owner:filter.filter.slice('owner_id=eq.'.length),receive});
    return this;
   },subscribe(ready){ready('SUBSCRIBED');return this;},name};
   return channel;
  },removeChannel(channel){peers.delete(channel.name);}}:{}),
  auth:{getSession:async()=>({data:{session:{user,access_token:'fixture'}}}),getUser:async()=>({data:{user}}),onAuthStateChange:listener=>{authListener=listener;return {data:{subscription:{unsubscribe(){}}}}},updateUser:async()=>({data:{user}})},
  rpc:async(name)=>{if(name!=='master_reivindicar_aviso_final')return {data:null,error:null};const fresh=!localStorage.getItem('fixture-final-seen');localStorage.setItem('fixture-final-seen','1');return {data:fresh,error:null}},
  from(table){
   let update,owner,revision;
   const q={select(){return q},eq(key,val){if(key==='owner_id')owner=val;if(key==='revision')revision=val;return q},order(){return q},contains(){return q},
    update(value){update=value;return q},upsert:async()=>({error:null}),
    single:async()=>shared&&table==='master_preparatorio_estado'?window.testPrepRequest({user:user.id,owner}):({data:table==='lesson_images'?image:state}),
    maybeSingle:async()=>{
     if(table==='master_private_final')return {data:student?null:{owner_id:user.id,report,progress:{}}};
     if(table==='master_preparatorio_estado'&&update&&shared)return window.testPrepRequest({user:user.id,owner,revision,update});
     if(table==='master_preparatorio_estado'&&update){state=update;localStorage.setItem('design-state',JSON.stringify(state));return {data:{revision:state.revision}}}
     return {data:{policy_version:'2026-11-08'}};
    },
    then(resolve){resolve({data:table===(student?'master_preparatorio_estudo':'master_preparatorio_catalogo')?catalog:[],error:null})}
   };return q;
  }
 })};
}
before(async()=>{
 await fs.access('dist/'+APP+'/index.html');
 server=http.createServer(async(req,res)=>{
  try{
   let name=path.join(process.cwd(),'dist',new URL(req.url,'http://local').pathname);
   if((await fs.stat(name)).isDirectory())name=path.join(name,'index.html');
   res.setHeader('content-type',name.endsWith('.js')?'text/javascript':name.endsWith('.css')?'text/css':name.endsWith('.json')?'application/json':'text/html');
   res.end(await fs.readFile(name));
  }catch{res.writeHead(404);res.end()}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 base='http://127.0.0.1:'+server.address().port;
 browser=await chromium.launch({headless:true,executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium'});
});
after(async()=>{await browser?.close();if(server)await new Promise(r=>server.close(r))});
async function open(width=1024,area=''){
 const catalog=process.env.MASTER_DESIGN_CATALOG?JSON.parse(await fs.readFile(process.env.MASTER_DESIGN_CATALOG,'utf8')):fixture;
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',timezoneId:'America/Sao_Paulo'});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',r=>r.fulfill({contentType:'text/javascript',body:'('+mock.toString()+')('+JSON.stringify(catalog)+')'}));
 await page.goto(base+'/'+APP+'/index.html?janela=preparatorio-final'+(area==='hac'?'&area=hac':''));
 await page.waitForSelector('#final-owner-window iframe');
 const frame=await (await page.locator('#final-owner-window iframe').elementHandle()).contentFrame();
 await frame.getByRole('heading',{name:area==='hac'?'Prática HAC':'Painel de estudos',exact:true}).waitFor();
 return {page,frame,context,errors};
}

test('preparatório shares Master appearance and opens lessons without reloading or losing its session',async t=>{
 const {page,frame,context,errors}=await open();t.after(()=>context.close());
 if(process.env.MASTER_DESIGN_SCREENSHOT)await page.screenshot({path:process.env.MASTER_DESIGN_SCREENSHOT+'-home.png'});
 await frame.evaluate(()=>detail('Arritmias e ECG'));
 await frame.getByRole('heading',{name:'O essencial para a final'}).waitFor();
 if(process.env.MASTER_DESIGN_SCREENSHOT)await page.screenshot({path:process.env.MASTER_DESIGN_SCREENSHOT+'-theory.png'});
 assert.ok(await frame.locator('.guide-points li').count()>3);
 assert.equal(await frame.locator('.guide-grid').count(),1);
 assert.equal(await frame.evaluate(()=>document.body.dataset.theme),await page.evaluate(()=>document.body.dataset.theme));
 await page.evaluate(()=>HIG.setTheme('dark'));
 await frame.waitForFunction(()=>document.body.dataset.theme==='dark');
 assert.equal(await frame.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--ink').trim()),await page.evaluate(()=>getComputedStyle(document.body).getPropertyValue('--ink').trim()));
 await frame.locator('#dlg .iconbtn').click();
 const qid=await frame.evaluate(()=>bank().find(q=>q.options.length&&!q.stages?.length).id);
 await frame.evaluate(id=>start([id],true),qid);
 await frame.locator('#dlg button.option').first().click();
 await frame.getByRole('button',{name:'Fechar',exact:true}).click();
 await frame.evaluate(()=>detail('Arritmias e ECG'));
 await frame.getByRole('button',{name:'Abrir aula no Clínica Master',exact:true}).click();
 await page.waitForFunction(()=>document.getElementById('final-owner-window').hidden&&location.hash.startsWith('#p1topic/p1arr'));
 assert.equal(await page.locator('.app-shell[inert]').count(),0);
 await frame.evaluate(()=>window.designDocument='preserved');
 await page.locator('#final-return').click();
 await frame.getByRole('heading',{name:'O essencial para a final'}).waitFor();
 assert.equal(await frame.evaluate(()=>window.designDocument),'preserved');
 assert.equal(await frame.evaluate(id=>session.ids[0]===id&&session.choice===0,qid),true);
 await frame.getByRole('button',{name:'Fechar',exact:true}).click();
 await frame.evaluate(()=>selectPractical('Arritmias e ECG'));
 await frame.getByText('Como construir e defender uma hipótese',{exact:true}).click();
 assert.equal(await frame.locator('.guide-route li').count(),4);
 assert.equal(await frame.locator('#bedside-history .guide-points').count(),1);
 await frame.getByRole('link',{name:'Voltar ao Clínica Master',exact:true}).click();
 await page.waitForFunction(()=>document.getElementById('final-owner-window').hidden);
 assert.equal(await frame.evaluate(()=>window.designDocument),'preserved');
 assert.deepEqual(errors,[]);
});

test('mobile reading, feedback, atlas and account persistence work in both appearances',async t=>{
 const {page,frame,context,errors}=await open(390);t.after(()=>context.close());
 await frame.evaluate(()=>detail('Arritmias e ECG'));
 for(const theme of ['light','dark']){
  await page.evaluate(theme=>HIG.setTheme(theme),theme);
  await frame.waitForFunction(theme=>document.body.dataset.theme===theme,theme);
  const violations=await new AxeBuilder({page}).include('#final-owner-window').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.deepEqual(violations.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],theme);
 }
 assert.equal(await frame.evaluate(()=>document.querySelector('#dlg').getBoundingClientRect().width<=innerWidth),true);
 await frame.getByRole('button',{name:'Atlas de imagens',exact:true}).click();
 await frame.waitForFunction(()=>document.querySelector('#dlg img')?.naturalWidth>0);
 await frame.getByRole('button',{name:'Ampliar imagem',exact:true}).click();
 assert.equal(await frame.locator('.atlas-surface.zoomed').count(),1);
 await frame.getByRole('button',{name:'Fechar',exact:true}).click();
 await frame.evaluate(()=>selectPractical('Arritmias e ECG'));
 await frame.getByRole('link',{name:'Pular para o conteúdo',exact:true}).focus();
 await frame.getByRole('link',{name:'Pular para o conteúdo',exact:true}).press('Enter');
 assert.equal(await frame.evaluate(()=>location.hash),'#pratica');
 assert.equal(await frame.evaluate(()=>document.activeElement.id),'main');
 await frame.getByText('Checklist de anamnese, exame e conduta',{exact:true}).click();
 await frame.getByRole('checkbox').first().check();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('design-state')||'{}').estado?.checks?.['Arritmias e ECG']?.[0]);
 const qid=await frame.evaluate(()=>bank().find(q=>q.options.length&&!q.stages?.length).id);
 await frame.evaluate(id=>start([id]),qid);
 const wrong=await frame.evaluate(id=>(qby(id).answer+1)%qby(id).options.length,qid);
 await frame.locator('#dlg button.option').nth(wrong).click();
 await frame.getByRole('button',{name:'Conferir resposta',exact:true}).click();
 assert.equal(await frame.locator('.reviewed.correct').count(),1);
 assert.equal(await frame.locator('.reviewed.incorrect').count(),1);
 await frame.getByRole('button',{name:'Continuar',exact:true}).click();
 await frame.getByRole('heading',{name:'Resultado da sessão',exact:true}).waitFor();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('design-state')||'{}').estado?.sessions?.length===1);
 if(process.env.MASTER_DESIGN_SCREENSHOT)await page.screenshot({path:process.env.MASTER_DESIGN_SCREENSHOT+'-mobile-feedback.png'});
 await page.reload();
 const restored=await (await page.locator('#final-owner-window iframe').elementHandle()).contentFrame();
 await restored.getByRole('heading',{name:'Painel de estudos'}).waitFor();
 assert.equal(await restored.evaluate(()=>db.checks['Arritmias e ECG'][0]),true);
 assert.equal(await restored.evaluate(()=>db.sessions.length),1);
 assert.deepEqual(errors,[]);
});

test('HAC filters, concealed case, training, account checklist and direct entry',async t=>{
 const {page,frame,context,errors}=await open(820,'hac');t.after(()=>context.close());
 const profiles=await frame.evaluate(()=>hacList().map(s=>({id:s.id,base:s.base,p:s.priority,syndrome:s.syndrome})));
 assert.ok(profiles.length>=2);
 assert.equal(await frame.locator('.hac-row').count(),profiles.length);
 assert.equal(await frame.evaluate(()=>ranked().some(r=>r.n==='Estação geral de teste')),false);
 await frame.getByLabel('Organizar por').selectOption('syndrome');
 assert.equal(await frame.locator('.hac-group').count(),new Set(profiles.map(s=>s.syndrome)).size);
 const first=profiles.find(s=>s.id==='ic');
 await frame.getByLabel('Prioridade',{exact:true}).selectOption(first.p);
 await frame.getByLabel('Síndrome',{exact:true}).selectOption(first.syndrome);
 assert.equal(await frame.locator('.hac-row').count(),profiles.filter(s=>s.syndrome===first.syndrome&&s.p===first.p).length);
 await frame.getByRole('button',{name:'Sortear estação oral'}).click();
 assert.equal(await frame.getByText('Conferir resposta comentada',{exact:true}).isVisible(),false);
 await frame.getByText('Revelar dados do caso',{exact:true}).click();
 await frame.getByText('Conferir resposta comentada',{exact:true}).click();
 await frame.getByRole('button',{name:'Fechar',exact:true}).click();
 await frame.locator('.hac-row[href="#hac/ic"]').click();
 await frame.getByRole('heading',{name:'Exames e achados esperados',exact:true}).waitFor();
 await frame.getByText('Checklist da estação',{exact:false}).first().click();
 await frame.getByRole('checkbox').first().check();
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('design-state')||'{}').estado?.checks?.['hac/ic']?.[0]);
 await frame.getByText(/Praticar leitura de imagens/).click();
 await frame.waitForFunction(()=>document.querySelector('.atlas-frame img')?.naturalWidth>0);
 await frame.getByRole('button',{name:'Modo treino',exact:true}).click();
 const wrong=await frame.evaluate(()=>(stageQ().answer+1)%3);
 await frame.locator('#dlg button.option').nth(wrong).click();
 await frame.getByRole('button',{name:'Conferir resposta'}).click();
 assert.equal(await frame.locator('.reviewed.correct').count(),1);
 assert.equal(await frame.locator('.reviewed.incorrect').count(),1);
 await frame.getByRole('button',{name:'Continuar',exact:true}).click();
 await frame.getByLabel('Sua resposta').fill('Hipótese, achados e conduta da estação.');
 await frame.getByRole('button',{name:'Conferir resposta'}).click();
 await frame.getByRole('button',{name:'Atendi aos critérios'}).click();
 await frame.getByRole('heading',{name:'Resultado da sessão'}).waitFor();
 assert.equal(await frame.evaluate(()=>db.reviews.filter(r=>r.id.startsWith('hac-ic-')).length),4);
 await page.waitForFunction(()=>JSON.parse(localStorage.getItem('design-state')||'{}').estado?.sessions?.length===1);
 await page.reload();
 const restored=await (await page.locator('#final-owner-window iframe').elementHandle()).contentFrame();
 await restored.getByRole('heading',{name:'Prática HAC',exact:true}).waitFor();
 assert.equal(await restored.evaluate(()=>db.checks['hac/ic'][0]),true);
 assert.ok(await restored.evaluate(()=>qby(db.reviews[0].id).id.startsWith('hac-')));
 await restored.locator('.hac-row[href="#hac/arritmias"]').click();
 await restored.getByText('Checklist da estação',{exact:false}).first().click();
 await restored.getByRole('checkbox').first().check();
 assert.equal(await restored.evaluate(()=>db.checks['Arritmias e ECG'][0]),true);
 assert.equal(await restored.getByRole('button',{name:'Abrir aula no Clínica Master',exact:true}).count(),1);
 assert.deepEqual(errors,[]);
});

test('HAC stations show full clinical guides and keep exam corrections until submission',async t=>{
 const {page,frame,context,errors}=await open(390);t.after(()=>context.close());
 await frame.locator('.hac-paths a[href="#hac"]').click();
 const failures=await frame.evaluate(()=>hacList().filter(s=>{
  const root=document.createElement('div');root.innerHTML=hacStation(s);
  return !root.querySelector('.guide-lead')||!root.querySelectorAll('.guide-block').length||
   root.querySelectorAll('input[type=checkbox]').length!==5||!hacCase(s)||!hacPracticeIds(s).length;
 }).map(s=>s.id));
 assert.deepEqual(failures,[]);
 assert.equal(await frame.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
 for(const theme of ['light','dark']){
  await page.evaluate(x=>HIG.setTheme(x),theme);
  await frame.waitForFunction(x=>document.body.dataset.theme===x,theme);
  const result=await new AxeBuilder({page}).include('#final-owner-window').withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
  assert.deepEqual(result.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],theme);
 }
 await frame.locator('.hac-row[href="#hac/ic"]').click();
 await frame.getByRole('button',{name:'Modo prova',exact:true}).click();
 await frame.locator('#dlg button.option').first().click();
 await frame.getByRole('button',{name:'Registrar resposta'}).click();
 assert.equal(await frame.locator('#dlg .solution').count(),0);
 await frame.getByLabel('Sua resposta').fill('Minha síntese e achados esperados.');
 await frame.getByRole('button',{name:'Registrar resposta'}).click();
 await frame.getByRole('button',{name:'Atendi aos critérios'}).click();
 await frame.getByRole('heading',{name:'Resultado da sessão'}).waitFor();
 assert.equal(await frame.locator('#dlg .reviewed.correct').count(),1);
 assert.equal(await frame.evaluate(()=>db.sessions.at(-1).mode),'Prova');
 assert.deepEqual(errors,[]);
});

test('registered student receives the illustrated announcement once and can enter both shared study paths',async t=>{
 const context=await browser.newContext({viewport:{width:820,height:1080},reducedMotion:'reduce'});t.after(()=>context.close());
 const page=await context.newPage();
 await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',r=>r.fulfill({contentType:'text/javascript',body:'('+mock.toString()+')('+JSON.stringify(fixture)+',true)'}));
 const home=base+'/'+APP+'/index.html';
 await page.goto(home);
 const announcement=page.locator('#final-announcement');
 await announcement.waitFor();
 await page.waitForFunction(()=>document.querySelector('#final-announcement img')?.naturalWidth>0);
 assert.equal(await page.locator('#master-private-panel').count(),0);
 await announcement.getByRole('button',{name:/Treinar para a Prática HAC/}).click();
 const frame=page.frameLocator('#final-owner-window iframe');
 await frame.getByRole('heading',{name:'Prática HAC',exact:true}).waitFor();
 await page.goto(home);await page.locator('#final-home-link').waitFor();
 await page.waitForTimeout(1150);
 assert.equal(await announcement.count(),0);
 await page.goto(home+'?janela=preparatorio-final&area=prioridades');
 await frame.getByRole('heading',{name:'Temas prioritários',exact:true}).waitFor();
});

test('quadros identificam cada tema nos dois percursos e os atalhos preservam a estação',async t=>{
 const {frame,context,errors}=await open(1024,'hac');t.after(()=>context.close());
 const station=frame.locator('.hac-row[href="#hac/ic"]');
 assert.match(await station.locator('img').getAttribute('src'),/mini\/ic\.webp$/);
 await frame.getByRole('button',{name:'Lista',exact:true}).click();
 assert.equal(await frame.locator('body').getAttribute('data-catalog-view'),'lista');
 await station.click();
 await frame.getByRole('button',{name:'Ampliar ilustração do tema',exact:true}).first().click();
 const cover=frame.locator('.station-cover .art-expanded img');
 await cover.evaluate(img=>img.decode());
 assert.match(await cover.getAttribute('src'),/quadros\/ic\.webp$/);
 await frame.getByRole('link',{name:'Exames',exact:true}).click();
 assert.equal(await frame.evaluate(()=>document.activeElement.id),'bedside-tests');
 assert.equal(await frame.evaluate(()=>location.hash),'#hac/ic');

 await frame.getByRole('link',{name:'Prioridades',exact:true}).click();
 await frame.getByLabel('Especialidade',{exact:true}).selectOption('Cardiologia');
 assert.equal(await frame.getByRole('heading',{name:'Cardiologia',exact:true}).count(),1);
 const card=frame.locator('.priorityRow').filter({hasText:'Arritmias e ECG'}).first();
 assert.match(await card.locator('img').getAttribute('src'),/mini\/arritmias\.webp$/);
 await card.click();
 await frame.locator('#dlg .topic-art-view img').evaluate(img=>img.decode());
 await frame.getByRole('button',{name:'Fechar',exact:true}).click();
 await frame.getByRole('link',{name:'Prática HAC',exact:true}).click();
 await frame.getByRole('button',{name:'Sortear estação oral',exact:true}).click();
 assert.equal(await frame.locator('#dlg .topic-art:visible').count(),0);
 await frame.getByText('Revelar dados do caso',{exact:true}).click();
 assert.equal(await frame.locator('#dlg .topic-art:visible').count(),0);
 await frame.getByText('Conferir resposta comentada',{exact:true}).click();
 assert.equal(await frame.locator('#dlg .topic-art:visible').count(),1);
 assert.deepEqual(errors,[]);
});

test('numbered exercise navigator resumes choices and records each click once before confirmation',async t=>{
 const {page,frame,context,errors}=await open(390);t.after(()=>context.close());
 await frame.evaluate(()=>start(['design-q1','hac-ic-decisao-v1']));
 await frame.locator('#dlg .option').nth(1).click();
 await frame.locator('#dlg .option').first().click();
 await page.waitForFunction(()=>{
  const rows=JSON.parse(localStorage.getItem('design-state')||'{}').estado?.attempts;
  return rows?.length===1&&rows[0].choice===0&&rows[0].ok===true&&Object.keys(rows[0].clicks).length===2;
 });
 await frame.locator('[data-session-index="1"]').click();
 await frame.locator('#dlg .option').first().click();
 await frame.getByRole('button',{name:'Conferir resposta'}).click();
 assert.equal(await frame.locator('[data-session-index="1"]').getAttribute('data-state'),'wrong');
 await frame.locator('[data-session-index="0"]').click();
 assert.equal(await frame.locator('#dlg .option').first().getAttribute('aria-pressed'),'true');
 await frame.getByRole('button',{name:'Fechar',exact:true}).click();
 await page.reload();
 const restored=await (await page.locator('#final-owner-window iframe').elementHandle()).contentFrame();
 await restored.getByRole('button',{name:'Retomar sessão',exact:true}).click();
 await restored.locator('[data-session-index="0"]').click();
 await restored.getByRole('button',{name:'Conferir resposta'}).click();
 assert.equal(await restored.locator('[data-session-index="0"]').getAttribute('data-state'),'correct');
 await restored.getByRole('button',{name:'Continuar',exact:true}).click();
 await restored.getByRole('button',{name:'Continuar',exact:true}).click();
 await restored.getByRole('heading',{name:'Resultado da sessão'}).waitFor();
 await restored.locator('[data-session-index="1"]').click();
 assert.equal(await restored.locator('[data-session-index="1"]').getAttribute('aria-current'),'step');
 assert.deepEqual(await restored.evaluate(()=>[db.attempts.length,db.sessions.length,db.sessions[0].right]),[2,1,1]);
 assert.deepEqual(errors,[]);
});

test('exam marks stay neutral until submission and progressive stages unlock in order',async t=>{
 const {frame,context}=await open();t.after(()=>context.close());
 await frame.evaluate(()=>{
  const q=bank().find(q=>q.id==='design-q1');
  db.custom=[{...q,id:'nav-case',type:'Caso progressivo',stages:[{...q,stem:'Etapa adicional de teste'}]}];
  start(['nav-case','design-q1'],true);
 });
 assert.equal(await frame.getByRole('button',{name:'Etapa 2',exact:true}).isDisabled(),true);
 await frame.locator('#dlg .option').first().click();
 await frame.getByRole('button',{name:'Registrar resposta'}).click();
 await frame.locator('[data-session-index="1"]').click();
 await frame.locator('#dlg .option').nth(1).click();
 assert.equal(await frame.locator('#dlg [data-state="correct"],#dlg [data-state="wrong"]').count(),0);
 await frame.getByRole('button',{name:'Registrar resposta'}).click();
 assert.equal(await frame.getByRole('button',{name:'Etapa 2',exact:true}).getAttribute('aria-pressed'),'true');
 await frame.locator('[data-session-index="1"]').click();
 await frame.locator('#dlg .option').first().click();
 await frame.locator('[data-session-index="0"]').click();
 assert.equal(await frame.evaluate(()=>attempts().length),0);
 await frame.locator('#dlg .option').nth(1).click();
 await frame.getByRole('button',{name:'Registrar resposta'}).click();
 await frame.getByRole('heading',{name:'Resultado da sessão'}).waitFor();
 assert.equal(await frame.locator('#dlg [data-state="correct"]').count(),1);
 assert.equal(await frame.locator('#dlg [data-state="wrong"]').count(),1);
 assert.deepEqual(await frame.evaluate(()=>[db.sessions[0].total,db.sessions[0].right,attempts().length]),[3,2,3]);
});

test('dois dispositivos acompanham as respostas em tempo real e a troca de aluno isola o diário offline',async t=>{
 const rows=new Map(),pages=[],errors=[],denied=[];
 const initial=()=>({revision:1,estado:{}});
 async function device(){
  const ctx=await browser.newContext();t.after(()=>ctx.close());
  const page=await ctx.newPage();pages.push(page);
  page.on('pageerror',e=>errors.push(e.message));
  let offline=false;
  await page.exposeFunction('testPrepRequest',({user,owner,revision,update})=>{
   if(user!==owner){denied.push([user,owner]);return {error:'Conta incorreta'};}
   if(offline&&owner==='student-test')return {error:'Sem rede'};
   const row=rows.get(owner)||initial();
   if(!update)return {data:row};
   if(row.revision!==revision)return {data:null};
   rows.set(owner,update);
   for(const p of pages)p.evaluate(([id,rev])=>window.testPrepNotify?.(id,rev),[owner,update.revision]).catch(()=>{});
   return {data:{revision:update.revision}};
  });
  await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',r=>r.fulfill({
   contentType:'text/javascript',body:'('+mock.toString()+')('+JSON.stringify(fixture)+',true,true)'}));
  await page.goto(base+'/'+APP+'/index.html?janela=preparatorio-final');
  async function frame(id='student-test'){
   const iframe=page.frameLocator('#final-owner-window iframe');
   await iframe.getByRole('heading',{name:'Painel de estudos',exact:true}).waitFor();
   const state=await (await page.locator('#final-owner-window iframe').elementHandle()).contentFrame();
   await state.waitForFunction(id=>window.preparatorio?.key==='master.preparatorio.'+id,id);
   return state;
  }
  async function account(id){
   await page.evaluate(()=>window.testAuthEvent('SIGNED_OUT'));
   await page.locator('#final-owner-window iframe').waitFor({state:'detached'});
   await page.evaluate(id=>window.testAuthEvent('SIGNED_IN',id),id);
   return frame(id);
  }
  return {ui:await frame(),account,page,setOffline(v){offline=v;}};
 }
 const a=await device(),b=await device();
 await a.ui.evaluate(()=>start(['design-q1','hac-ic-decisao-v1']));
 await b.ui.getByRole('button',{name:'Retomar sessão',exact:true}).click();
 await a.ui.locator('#dlg .option').nth(1).click();
 await b.ui.waitForFunction(()=>document.querySelectorAll('#dlg .option')[1]?.getAttribute('aria-pressed')==='true');
 await b.ui.getByRole('button',{name:'Conferir resposta'}).click();
 await a.ui.waitForFunction(()=>document.querySelector('[data-session-index="0"]')?.dataset.state==='wrong');
 await a.ui.locator('[data-session-index="1"]').click();
 await b.ui.waitForFunction(()=>session.index===1);
 a.setOffline(true);
 await a.ui.locator('#dlg .option').nth(1).click();
 const originalSid=await a.ui.evaluate(()=>session.sid);
 await a.page.waitForFunction(()=>Object.keys(localStorage).some(k=>k.startsWith('master.preparatorio.student-test.pendente.')));
 // The other account can connect while the first student's offline journal stays on this device.
 const different=await a.account('second-student');
 assert.deepEqual(await different.evaluate(()=>[db.activeSessionId,db.attempts.length]),[null,0]);
 await different.evaluate(()=>start(['design-q1']));
 await different.locator('#dlg .option').first().click();
 await different.getByRole('button',{name:'Conferir resposta'}).click();
 await different.getByRole('button',{name:'Continuar',exact:true}).click();
 await different.getByRole('heading',{name:'Resultado da sessão'}).waitFor();
 await different.waitForFunction(()=>!Object.keys(localStorage).some(k=>k.startsWith('master.preparatorio.second-student.pendente.')));
 assert.equal(rows.get('second-student').estado.sessions.length,1);
 assert.ok(rows.get('second-student').estado.attempts.every(row=>row.sid!==originalSid));
 assert.equal(rows.get('student-test').estado.attempts.length,1);
 a.setOffline(false);
 const restored=await a.account('student-test');
 await restored.getByRole('button',{name:'Retomar sessão',exact:true}).click();
 await restored.waitForFunction(()=>db.attempts.find(row=>row.index===1)?.choice===1);
 await b.ui.waitForFunction(()=>document.querySelectorAll('#dlg .option')[1]?.getAttribute('aria-pressed')==='true');
 assert.equal(rows.get('student-test').estado.attempts.length,2);
 assert.ok(rows.get('student-test').estado.attempts.every(row=>row.sid===originalSid));
 assert.equal(Object.keys(rows.get('student-test').estado.attempts[1].clicks).length,1);
 assert.deepEqual(denied,[]);assert.deepEqual(errors,[]);
});
