const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const file=path.resolve(__dirname,'../MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa/question-history.js');
const sandbox={window:{HIG:{qlog:()=>({}),qlogSave(){}}},Date,Math,JSON};
sandbox.HIG=sandbox.window.HIG;
vm.runInNewContext(fs.readFileSync(file,'utf8'),sandbox);
const H=sandbox.window.QuestionHistory;
const plain=v=>JSON.parse(JSON.stringify(v));
test('existing answers are preserved in an honest legacy history entry',()=>{
 const state={results:{12:{answer:0,correct:false,date:'2026-11-17T12:00:00Z'},13:{answer:2,correct:true,date:'2026-11-18T11:00:00Z'}}};
 H.ensure(state,'p1');
 assert.equal(state.questionSessions.length,1);
 assert.equal(state.questionSessions[0].kind,'legacy');
 assert.deepEqual(plain(H.summary(state.questionSessions[0])),{total:2,answered:2,correct:1});
 H.ensure(state,'p1');
 assert.equal(state.questionSessions.length,1);
 assert.match(H.panel(state,'p1','P1'),/Respostas anteriores/);
});
test('practice answers and navigation survive JSON save/reload, keeping each attempt',()=>{
 const state={results:{}},run={tid:'neuro1',ids:[1,2,3],step:0,chosen:null,done:{}};
 H.begin(state,'p2','practice',run,'Neurologia');
 run.chosen=1;run.done[1]={chosen:1,ok:false,answeredAt:new Date().toISOString()};run.step=2;
 H.touch(state,'practice',run);
 const parsed=plain(state),saved=H.restore(parsed,'practice');
 assert.equal(saved.step,2);
 assert.equal(saved.done[1].ok,false);
 assert.equal(H.summary(parsed.questionSessions[0]).answered,1);
 assert.match(H.panel(parsed,'p2','QuestionSessionsP2'),/1\/3/);
 assert.match(H.panel(parsed,'p2','QuestionSessionsP2'),/Limpar histórico/);
 assert.match(H.panel(parsed,'p2','QuestionSessionsP2',true),/qhistory-compact/);
});
test('same session edited on two devices merges separate answers',()=>{
 const base={results:{},questionSessions:[]},local=plain(base),remote=plain(base);
 const date='2026-11-18T12:00:00Z';
 local.questionSessions=[{id:'p2-1',bank:'p2',kind:'practice',startedAt:date,updatedAt:'2026-11-18T12:01:00Z',run:{ids:[1,2],step:0,done:{1:{chosen:0,ok:false}}}}];
 remote.questionSessions=[{id:'p2-1',bank:'p2',kind:'practice',startedAt:date,updatedAt:'2026-11-18T12:02:00Z',run:{ids:[1,2],step:1,done:{2:{chosen:2,ok:true}}}}];
 local.results={1:{answer:0,correct:false,date:'2026-11-18T12:01:00Z'}};
 remote.results={2:{answer:2,correct:true,date:'2026-11-18T12:02:00Z'}};
 const merged=H.mergeProgressState(base,local,remote);
 assert.deepEqual(Object.keys(merged.results).sort(),['1','2']);
 assert.equal(merged.questionSessions.length,1);
 assert.deepEqual(Object.keys(merged.questionSessions[0].run.done).sort(),['1','2']);
});
test('confirmed clear only deletes question history and prevents stale device resurrection',()=>{
 const old='2026-11-16T00:00:00Z',date='2026-11-18T15:00:00Z';
 const remote={completed:{lesson:true},notes:{important:'preserve'},review:{flash1:{next:'2026-11-23'}},results:{1:{correct:true,date:old}},questionSessions:[{id:'p2-old',kind:'practice',startedAt:old,updatedAt:old,run:{ids:[1],done:{}}}]};
 const local=plain(remote);H.clear(local,'p2');
 local.questionResetAt=date;
 const merged=H.mergeProgressState(remote,local,remote);
 assert.equal(Object.keys(merged.results).length,0);
 assert.equal(merged.questionSessions.length,0);
 assert.equal(merged.completed.lesson,true);
 assert.equal(merged.notes.important,'preserve');
 assert.equal(merged.review.flash1.next,'2026-11-23');
});
test('session list does not discard older sessions during a new start',()=>{
 const state={results:{}};
 for(let i=0;i<250;i++)H.begin(state,'cir','practice',{ids:[i],step:0,done:{}},'Tema');
 assert.equal(state.questionSessions.length,250);
 assert.equal(H.restore(state,'practice').ids[0],249);
});
test('as trilhas de Urgência combinam temas e campos independentes de dois dispositivos',()=>{
 const base={study:{ueMastery:{pcr:{read:true,personalPriority:'Alta'}},ueQuestions:{results:{},exams:[]}}};
 const l=plain(base),r=plain(base),date='2026-11-18T12:00:00Z';
 Object.assign(l.study.ueMastery.pcr,{read:false,cards:{c1:{confidence:'erro',at:date}},review:{'card:c1':{step:0,at:100}}});
 Object.assign(r.study.ueMastery.pcr,{quick:true,cards:{c2:{confidence:'seguro',at:date}},review:{'card:c2':{step:1,at:200}}});
 r.study.ueMastery.sca={read:true};
 l.study.uep1={done:{pcr:true},quiz:{pcr_0:0},seen:{pcr_case:true}};
 r.study.uep1={done:{asma:true},quiz:{asma_0:1},seen:{asma_case:true}};
 l.study.uep2={done:{sca:true}};r.study.uep2={done:{arritmias:true}};
 l.study.ueQuestions.results.q1={answer:0,correct:false,at:date};
 r.study.ueQuestions.results.q2={answer:1,correct:true,at:date};
 l.study.ueQuestions.favorites={q2:true};r.study.ueQuestions.favorites={q1:true};
 l.study.ueQuestions.exams=[{id:'exam-a',at:date,score:2}];r.study.ueQuestions.exams=[{id:'exam-b',at:date,score:3}];
 H.begin(l.study.ueQuestions,'ue','practice',{ids:['q1'],done:{},step:0},'PCR');
 H.begin(r.study.ueQuestions,'ue','exam',{ids:['q2'],ans:{q2:1},done:false,step:0},'SCA');
 const merged=H.mergeProgressState(base,l,r).study;
 assert.equal(merged.ueMastery.pcr.read,false);
 assert.equal(merged.ueMastery.pcr.quick,true);
 assert.equal(merged.ueMastery.pcr.personalPriority,'Alta');
 assert.deepEqual(Object.keys(merged.ueMastery.pcr.cards).sort(),['c1','c2']);
 assert.deepEqual(Object.keys(merged.ueMastery.pcr.review).sort(),['card:c1','card:c2']);
 assert.equal(merged.ueMastery.sca.read,true);
 assert.deepEqual(plain(merged.uep1),{done:{pcr:true,asma:true},quiz:{pcr_0:0,asma_0:1},seen:{pcr_case:true,asma_case:true}});
 assert.deepEqual(plain(merged.uep2.done),{sca:true,arritmias:true});
 assert.deepEqual(Object.keys(merged.ueQuestions.results).sort(),['q1','q2']);
 assert.deepEqual(plain(merged.ueQuestions.favorites),{q1:true,q2:true});
 assert.deepEqual(plain(merged.ueQuestions.exams).map(exam=>exam.id).sort(),['exam-a','exam-b']);
 assert.equal(H.restore(merged.ueQuestions,'practice').ids[0],'q1');
 assert.equal(H.restore(merged.ueQuestions,'exam').ans.q2,1);
});
test('uma entrega concorrente de simulado permanece coerente e uma limpeza não ressuscita tentativas antigas',()=>{
 const startedAt='2026-11-18T12:00:00Z',submittedAt='2026-11-18T12:10:00Z',lastChange='2026-11-18T12:20:00Z';
 const base={study:{ueMastery:{pcr:{quick:true}},ueQuestions:{questionSessions:[{id:'sim-ue',bank:'ue',kind:'exam',startedAt,updatedAt:startedAt,run:{ids:['q1','q2'],ans:{},done:false}}],activeQuestionExamId:'sim-ue'}}};
 const local=plain(base),remote=plain(base),l=local.study.ueQuestions,r=remote.study.ueQuestions;
 Object.assign(l.questionSessions[0],{updatedAt:submittedAt,status:'completed',run:{ids:['q1','q2'],ans:{q1:1},done:true,score:1}});
 Object.assign(r.questionSessions[0],{updatedAt:lastChange,status:'active',run:{ids:['q1','q2'],ans:{q2:0},done:false}});
 l.exams=[{id:'sim-ue',at:submittedAt,score:1}];
 const merged=H.mergeProgressState(base,local,remote);
 assert.deepEqual(plain(H.restore(merged.study.ueQuestions,'exam')),{ids:['q1','q2'],ans:{q1:1},done:true,score:1});
 const cleared=plain(merged);
 H.clear(cleared.study.ueQuestions,'ue');cleared.study.ueQuestions.exams=[];cleared.study.ueQuestions.questionResetAt='2026-11-18T12:30:00Z';
 remote.study.ueMastery.arritmias={read:true};
 const after=H.mergeProgressState(merged,cleared,remote).study;
 assert.equal(after.ueQuestions.activeQuestionExamId,null);
 assert.deepEqual(plain(after.ueQuestions.exams),[]);
 assert.deepEqual(plain(after.ueQuestions.questionSessions),[]);
 assert.deepEqual(plain(after.ueMastery),{pcr:{quick:true},arritmias:{read:true}});
});

test('respostas simultâneas de cursos e laboratórios preservam o clique mais recente, as demais questões e o total de tentativas',()=>{
 const a={stageId:'a',at:'2026-12-07T10:00:00Z',correct:true},b={stageId:'b',at:'2026-12-07T10:01:00Z',correct:false};
 const local={study:{ecg:{quiz:{a:2,b:0},quizUpdatedAt:{a:200,b:200}},labFerro:{decisions:{a},counts:{attempts:1,correct:1},attempts:[a]}}};
 const remote={study:{ecg:{quiz:{a:1,c:3},quizUpdatedAt:{a:100,c:250}},labFerro:{decisions:{b},counts:{attempts:1,correct:0},attempts:[b]}}};
 for(const [x,y] of [[local,remote],[remote,local]]){
  const merged=H.mergeProgressState({},x,y);
  assert.deepEqual(plain(merged.study.ecg.quiz),{a:2,b:0,c:3});
  assert.deepEqual(plain(merged.study.labFerro.counts),{attempts:2,correct:1});
  assert.deepEqual(plain(merged.study.labFerro.attempts),[a,b]);
  assert.equal(Object.keys(merged.study.labFerro.decisions).length,2);
  const echo=H.mergeProgressState(x,merged,y);
  assert.deepEqual(plain(echo.study.labFerro.counts),{attempts:2,correct:1});
 }
});

test('trocas de alternativa preservam cliques sem aumentar o número de respondidas',()=>{
 const base={results:{}},run={ids:[1,2],step:0,answers:{},done:false};
 H.begin(base,'p2','exam',run,'Prova');
 const left=plain(base),right=plain(base);
 const l=H.restore(left,'exam'),r=H.restore(right,'exam');
 H.recordChoice(l,1,0);H.recordChoice(l,1,2);l.answers[1]=2;
 H.recordChoice(r,2,1);r.answers[2]=1;
 H.touch(left,'exam',l);H.touch(right,'exam',r);
 const merged=H.mergeProgressState(base,left,right),saved=H.restore(merged,'exam');
 assert.deepEqual(plain(saved.answers),{1:2,2:1});
 assert.deepEqual(Object.values(saved.clicks[1]).map(v=>v.choice),[0,2]);
 assert.equal(Object.keys(saved.clicks[1]).length,2);
 assert.equal(Object.keys(saved.clicks[2]).length,1);
 assert.equal(H.summary(merged.questionSessions[0]).answered,2);
 assert.deepEqual(plain(H.restore(H.mergeProgressState(base,merged,left),'exam').clicks),plain(saved.clicks));
});

test('banco privado une os UUIDs de cliques de duas sessões e conserva a alternativa vigente',()=>{
 const first={id:'run-1',startedAt:1,updatedAt:1,marks:{}};
 const base={study:{bankClickLog:{},questionDrafts:{bank:first}}},l=plain(base),r=plain(base);
 l.study.bankClickLog.left={qid:'q1',choice:'A',at:2,submission:'s1'};
 r.study.bankClickLog.right={qid:'q1',choice:'B',at:3,submission:'s2'};
 l.study.questionDrafts.bank={...first,updatedAt:2,marks:{q1:l.study.bankClickLog.left}};
 r.study.questionDrafts.bank={id:'run-2',startedAt:3,updatedAt:3,marks:{q1:r.study.bankClickLog.right}};
 const result=H.mergeProgressState(base,l,r).study;
 assert.deepEqual(Object.keys(result.bankClickLog).sort(),['left','right']);
 assert.equal(result.questionDrafts.bank.id,'run-2');
 assert.equal(result.questionDrafts.bank.marks.q1.choice,'B');
});
