const {test} = require('node:test');
const assert = require('node:assert/strict');
const {readFileSync} = require('node:fs');
const vm = require('node:vm');
const {randomUUID} = require('node:crypto');

const source=readFileSync('MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa/preparatorio-final/conta.js','utf8');
const table='master_preparatorio_estado';
const owner='fixture-student';
const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(fn){
 const limit=Date.now()+4000;
 while(!fn()){if(Date.now()>limit)throw Error('A sincronização não convergiu.');await delay(15);}
}

function backend(realtime=true){
 const peers=new Set();
 const db={revision:1,estado:{notes:[{id:'n',text:'Anotação anterior'}]}};
 return {db,client(device){
  return {
   channel(){
    if(!realtime)throw Error('WebSocket bloqueado');
    const channel={on(event,filter,receive){assert.equal(filter.filter,'owner_id=eq.'+owner);this.receive=receive;return this;},
     subscribe(ack){peers.add(this);ack('SUBSCRIBED');return this;}};
    return channel;
   },
   removeChannel(channel){peers.delete(channel);},
   from(name){
    let columns,update,revision;
    const q={
     select(fields){columns=fields;return this;},eq(field,val){if(field==='revision')revision=val;return this;},
     order(){return Promise.resolve({data:[{pos:0,material:{}},{pos:1,material:{topic:{name:'Tema'},questions:[],sources:[]}}]});},
     update(v){update=v;return this;},
     async single(){
      assert.equal(name,table);if(!device.online)throw Error('offline');
      return {data:columns==='revision'?{revision:db.revision}:structuredClone(db)};
     },
     async maybeSingle(){
      assert.equal(name,table);await delay(10);
      if(!device.online)throw Error('offline');
      if(revision!==db.revision)return {data:null};
      Object.assign(db,structuredClone(update));
      for(const peer of peers)peer.receive({new:{revision:db.revision}});
      return {data:{revision:db.revision}};
     }
    };
    return q;
   }
  };
 }};
}

function storage(){
 const data={};Object.defineProperties(data,{
  getItem:{value:k=>data[k]??null},setItem:{value:(k,v)=>{data[k]=v;}},removeItem:{value:k=>{delete data[k];}}
 });
 return data;
}

async function device(server,journal=storage()){
 const dev={online:true,storage:journal,statuses:[]};
 const wr=new EventTarget(),doc=new EventTarget();
 const client=server.client(dev);
 const auth={user:()=>({id:owner}),client:()=>client};
 const parent={MASTER_AUTH:auth,document:{documentElement:{classList:{contains:()=>false}}}};
 const clock=new Set();
 const schedule=(fn,ms)=>{const t=setTimeout(()=>{clock.delete(t);fn();},ms);clock.add(t);return t;};
 Object.assign(wr,{parent,setTimeout:schedule,setInterval:(fn,ms)=>{const t=setInterval(fn,ms);clock.add(t);return t;}});
 Object.assign(doc,{getElementById:()=>({set textContent(v){dev.statuses.push(v);}}),createElement:()=>({}),
  body:{append(script){dev.state=structuredClone(wr.preparatorio.initial);script.onload();}}});
 wr.addEventListener('preparatorio-state',e=>{dev.state=structuredClone(e.detail);});
 vm.runInNewContext(source,{window:wr,parent,document:doc,localStorage:journal,setTimeout:schedule,clearTimeout,clearInterval,
  structuredClone,CustomEvent,crypto:{randomUUID},location:{},Date});
 await until(()=>dev.state);
 dev.save=hint=>wr.preparatorio.save(dev.state,hint);
 dev.suspend=()=>{wr.dispatchEvent(new Event('pagehide'));for(const t of clock)clearTimeout(t);};
 dev.reconnect=()=>{dev.online=true;wr.dispatchEvent(new Event('online'));};
 return dev;
}
function createDraft(dev){
 dev.state.activeSessionId='s';dev.state.activeSessionAt=10;
 dev.state.examDrafts.s={sid:'s',ids:['a','b'],index:0,stage:0,answers:{}};
 dev.save();
}
function choose(dev,index,choice,time,confirmed=false){
 const sid='s',attemptKey=sid+':'+index+':0',answer={choice,ok:choice===0,revealed:confirmed,submitted:confirmed,at:time,updatedAt:time};
 const draft=dev.state.examDrafts[sid];draft.answers[index+':0']=answer;
 draft.index=index;draft.stage=0;draft.choice=choice;
 let attempt=dev.state.attempts.find(a=>a.attemptKey===attemptKey);
 if(!attempt)dev.state.attempts.push(attempt={attemptKey,clicks:{}});
 Object.assign(attempt,answer);attempt.clicks[String(time)]={at:time,choice};
 dev.save({sid,index,stage:0,attemptKey});
}

test('dois dispositivos do mesmo aluno recebem escolhas, conciliam cliques e preservam a entrega',async t=>{
 const server=backend(),a=await device(server),b=await device(server);
 t.after(()=>{a.suspend();b.suspend();});
 createDraft(a);await until(()=>b.state.examDrafts.s);
 choose(a,0,0,20);choose(b,1,1,21);
 await until(()=>[a,b].every(d=>d.state.attempts.length===2)&&server.db.estado.attempts.length===2);
 choose(a,0,0,22,true);choose(b,0,1,23);
 await until(()=>[server.db.estado,a.state,b.state].every(s=>Object.keys(s.attempts.find(v=>v.attemptKey==='s:0:0').clicks).length===3));
 for(const state of [a.state,b.state,server.db.estado]){
  assert.equal(state.attempts.find(v=>v.attemptKey==='s:0:0').choice,0);
  assert.equal(state.examDrafts.s.answers['0:0'].choice,0);
 }
 b.online=false;choose(b,1,1,24);
 delete a.state.examDrafts.s;a.state.activeSessionId=null;a.state.activeSessionAt=30;a.state.sessions.push({sid:'s',at:30});a.save();
 await until(()=>server.db.estado.sessions.length===1);
 b.reconnect();
 await until(()=>!b.state.examDrafts.s&&a.state.attempts.some(v=>v.clicks['24']));
 assert.equal(server.db.estado.activeSessionId,null);assert.equal(server.db.estado.sessions.length,1);
 assert.deepEqual(a.statuses,['']);assert.deepEqual(b.statuses,['']);
});

test('fechar antes da rede preserva um journal compacto e a tentativa é recuperada uma só vez',async t=>{
 const server=backend(),a=await device(server);createDraft(a);
 await until(()=>server.db.estado.examDrafts?.s);
 a.online=false;choose(a,0,1,40);
 const entries=Object.keys(a.storage).map(k=>JSON.parse(a.storage.getItem(k)));
 assert.ok(entries.some(e=>e.format==='step'&&e.attempt.clicks['40']));
 assert.ok(entries.every(e=>!Object.hasOwn(e,'latest')));
 a.suspend();
 const b=await device(server,a.storage);t.after(()=>b.suspend());
 assert.equal(b.state.examDrafts.s.answers['0:0'].choice,1);
 await until(()=>server.db.estado.attempts.length===1&&Object.keys(a.storage).length===0);
 assert.equal(server.db.estado.notes[0].text,'Anotação anterior');
});

test('sem WebSocket uma janela visível obtém o progresso pela revisão',async t=>{
 const server=backend(false),a=await device(server),b=await device(server);
 t.after(()=>{a.suspend();b.suspend();});
 createDraft(a);choose(a,1,1,50);
 await until(()=>b.state.examDrafts?.s?.answers['1:0']?.choice===1);
 assert.equal(b.state.attempts.length,1);
});
