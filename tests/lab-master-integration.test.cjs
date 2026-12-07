'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const root=path.join(__dirname,'..');
const appdir=path.join(root,'MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa');
const pilot=path.join(appdir,'laboratorio-master','microcitose');
const txt=f=>fs.readFileSync(f,'utf8');
test('Laboratório Master possui acesso próprio, retorno e progress sync',()=>{
 const app=txt(path.join(appdir,'app.js'));
 const html=txt(path.join(pilot,'index.html'));
 assert.match(app,/\['Laboratório Master','lab',\['labmaster'(?:,'[^']+')*\],'labmaster'\]/);
 assert.doesNotMatch(app,/window.location.href='laboratorio-master/);assert.match(app,/case 'labmaster':content=window.LabAcademy/);
 assert.match(app,/case 'labmicrocitose':content=window.LabMasterEmbed/);
 assert.match(html,/id="syncStatus"/);
 assert.match(html,/href="\.\.\/\.\.\/index.html#dashboard"/);
 assert.match(html,/auth-config\.js/);
 assert.match(html,/supabase\.min\.js/);
 assert.match(html,/sync\.js/);
});
test('O conteúdo aprovado e a interface original foram preservados',()=>{
 const src=txt(path.join(pilot,'app.js'));
 const css=txt(path.join(pilot,'styles.css'));
 assert.match(src,/VIEWS=\['overview','physio','patterns','microscopy','lab','cases','quiz'\]/);
 assert.match(src,/const IMAGE_DATA=\[/);
 assert.match(src,/commons\.wikimedia\.org/);
 assert.match(src,/let state=/);
 assert.match(src,/LabMasterCourse=/);
 assert.ok(css.length>12000,'Não substituir o design aprovado por estilo simplificado');
 new vm.Script(src);
 new vm.Script(txt(path.join(pilot,'sync.js')));
});
test('A migração mantém progresso separado e protegido por usuário',()=>{
 const sql=txt(path.join(root,'supabase/migrations/20261115_lab_master_progress.sql'));
 assert.match(sql,/public\.lab_master_progress/);
 assert.match(sql,/enable row level security/);
 assert.match(sql,/auth\.uid\(\)/);
 assert.match(sql,/revoke all on public\.lab_master_progress from anon/);
 assert.doesNotMatch(sql,/drop table|truncate table|delete from public\.master_progress/i);
});
test('Merge não perde respostas, respeita exclusões e mantém as chaves',()=>{
 const script=txt(path.join(pilot,'sync.js'));
 const sandbox={window:{LabMasterCourse:{status(){},getSnapshot(){return{}},adopt(){}}},document:{addEventListener(){}},localStorage:{getItem(){return null}},setTimeout,clearTimeout,TextEncoder};
 vm.runInNewContext(script,sandbox);
 const merge=sandbox.window.LabMasterSync.merge;
 const remote={done:['physio'],quizAnswers:{one:0},caseAnswers:{old:1},_clock:{done:{physio:100},quiz:{one:100},cases:{old:100},reset:{}}};
 const local={done:['lab'],quizAnswers:{two:2},_clock:{done:{lab:200},quiz:{two:200},reset:{cases:210}}};
 const merged=merge(remote,local);
 assert.deepEqual(Array.from(merged.done).sort(),['lab','physio']);
 assert.equal(merged.quizAnswers.one,0);
 assert.equal(merged.quizAnswers.two,2);
 assert.equal(Object.keys(merged.caseAnswers).length,0);
 const unmarked=merge(remote,{done:[],_clock:{done:{physio:500}}});
 assert.ok(!unmarked.done.includes('physio'));
});

test('o clique da microcitose chega ao segundo dispositivo via Realtime, sem aviso de salvamento',async()=>{
 let row=null;
 const subscribers=new Set();
 const client={
  auth:{getUser:async()=>({data:{user:{id:'estudante'}}}),onAuthStateChange(){}},
  channel(){let handler;return {on(_,filter,fn){assert.equal(filter.filter,'user_id=eq.estudante');handler=fn;return this;},subscribe(){subscribers.add(handler);return this;}};},
  from(){let action='read',values;const q={select(){return q;},eq(){return q;},insert(v){action='insert';values=v;return q;},update(v){action='update';values=v;return q;},async maybeSingle(){
   if(action==='read')return {data:structuredClone(row)};
   row={...row,...structuredClone(values)};setImmediate(()=>subscribers.forEach(fn=>fn({new:row})));
   return {data:{revision:row.revision}};
  }};return q;}
 };
 function device(){
  const memory=new Map(),messages=[];
  let state={};
  const window={MASTER_AUTH_CONFIG:{url:'https://example.test',publishableKey:'test'},supabase:{createClient:()=>client},LabMasterCourse:{getSnapshot:()=>structuredClone(state),adopt(value){state=structuredClone(value);},status(msg){messages.push(msg);}}};
  const sandbox={window,document:{visibilityState:'visible',addEventListener(){}},localStorage:{getItem:k=>memory.get(k)||null},setTimeout,clearTimeout,setInterval:()=>0,clearInterval(){},TextEncoder};
  vm.runInNewContext(txt(path.join(pilot,'sync.js')),sandbox);
  return {window,messages,get state(){return state;}};
 }
 const a=device();await new Promise(r=>setImmediate(r));
 await a.window.LabMasterSync.flush();
 const b=device();await new Promise(r=>setImmediate(r));
 const previous=b.messages.length;
 a.state.quizAnswers.q1=0;a.state._clock.quiz.q1=100;
 a.window.LabMasterSync.schedule();await a.window.LabMasterSync.flush();
 await new Promise(r=>setImmediate(r));await new Promise(r=>setImmediate(r));
 assert.equal(b.state.quizAnswers.q1,0);
 assert.equal(b.messages.length,previous);
});
