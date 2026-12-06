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

function mock(catalog){
 const user={id:'design-test',email:'design@example.test',user_metadata:{full_name:'Lucas',master_welcome_tour_v1:true}};
 localStorage.setItem('master_auth_local_owner',user.id);
 const report={title:'Análise da final',intro:'Análise de estudo',exams:[],frequency:[],ranking:[],sections:[],pattern:[],simulation:[],schedule:[],checklist:['Arritmias'],sources:[],limits:''};
 let state=JSON.parse(localStorage.getItem('design-state')||'{"revision":1,"estado":{}}');
 const image={mime:'image/png',data:'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+/6i8AAAAASUVORK5CYII=',caption:'Imagem de teste',credit:'Fixture'};
 window.supabase={createClient:()=>({
  auth:{getSession:async()=>({data:{session:{user,access_token:'fixture'}}}),getUser:async()=>({data:{user}}),onAuthStateChange:()=>({data:{subscription:{unsubscribe(){}}}}),updateUser:async()=>({data:{user}})},
  from(table){
   let update;
   const q={select(){return q},eq(){return q},order(){return q},contains(){return q},
    update(value){update=value;return q},upsert:async()=>({error:null}),
    single:async()=>({data:table==='lesson_images'?image:state}),
    maybeSingle:async()=>{
     if(table==='master_private_final')return {data:{owner_id:user.id,report,progress:{}}};
     if(table==='master_preparatorio_estado'&&update){state=update;localStorage.setItem('design-state',JSON.stringify(state));return {data:{revision:state.revision}}}
     return {data:{policy_version:'2026-11-08'}};
    },
    then(resolve){resolve({data:table==='master_preparatorio_catalogo'?catalog:[],error:null})}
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
async function open(width=1024){
 const catalog=process.env.MASTER_DESIGN_CATALOG?JSON.parse(await fs.readFile(process.env.MASTER_DESIGN_CATALOG,'utf8')):fixture;
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce',timezoneId:'America/Sao_Paulo'});
 const page=await context.newPage(),errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 await page.route('https://cdn.jsdelivr.net/**/supabase.min.js',r=>r.fulfill({contentType:'text/javascript',body:'('+mock.toString()+')('+JSON.stringify(catalog)+')'}));
 await page.goto(base+'/'+APP+'/index.html?janela=preparatorio-final');
 await page.waitForSelector('#final-owner-window iframe');
 const frame=await (await page.locator('#final-owner-window iframe').elementHandle()).contentFrame();
 await frame.getByRole('heading',{name:'Painel de estudos'}).waitFor();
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
 await page.evaluate(()=>MasterFinal.open());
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
