'use strict';

const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {createHash}=require('node:crypto');
const published=require('./fixtures/urgencia-identificadores-publicados.json');

const app=path.join(__dirname,'..','MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa');
const read=name=>fs.readFileSync(path.join(app,name),'utf8');

function loadCatalog(beforeLibrary){
 const window={};
 const store={study:{}},ui={route:'emergency-questions'};
 const context=vm.createContext({window,store,ui,document:{getElementById:()=>null},render(){},stateSave(){},setInterval(){},navigate:route=>{ui.route=route;}});
 vm.runInContext(read('question-history.js')+'\nconst QuestionHistory=window.QuestionHistory;',context);
 const scripts=[...read('index.html').matchAll(/src="((?:course-kit|emergency[\w-]*)\.js)\?/g)].map(match=>match[1]);
 for(const name of scripts){
  if(name==='emergency-image-viewer.js')continue;
  if(name==='emergency-mastery-library.js')beforeLibrary?.(window);
  vm.runInContext(read(name),context,{filename:name});
 }
 return {window,store};
}

function fingerprints(window){
 const entries=new Map();
 function add(id,value){
  assert.equal(entries.has(id),false,'ID duplicado '+id);
  entries.set(id,createHash('sha256').update(JSON.stringify(value)).digest('base64url'));
 }
 for(const q of [...window.UEQuestions.pool(),...window.EmergencyMastery.archivedQuestions()]){
  add(q.id,[q.t,q.kind,q.revision,q.chapter,q.q,q.o,q.a,q.rationales,q.why]);
 }
 for(const [topic,notebook] of Object.entries(window.UE_MASTERY_CONTENT)){
  for(const c of notebook.cards)add('card:'+c.id,[topic,c.chapter,c.front,c.back]);
 }
 return entries;
}

test('published Urgência questions and flashcards keep the same payload under each ID',()=>{
 const {window}=loadCatalog();
 const actual=fingerprints(window);
 for(const [id,digest] of Object.entries(published)){
  assert.equal(actual.get(id),digest,'Preserve o registro publicado e crie uma nova revisão para '+id);
 }
});

test('reordering source questions and adding a revision retains published IDs and historical sessions',()=>{
 const oldId='ue-mastery-sca-01-v1',newId='ue-mastery-sca-01-v2';
 const {window,store}=loadCatalog(window=>{
  const source=window.UE_MASTERY_ASSESSMENTS.sca;
  const revised=[...source[0]];
  revised[0]='01-v2';
  revised[4]='Enunciado exclusivo deste teste de revisão';
  source.reverse();
  source.unshift(revised);
 });
 const actual=fingerprints(window);
 for(const [id,digest] of Object.entries(published))assert.equal(actual.get(id),digest,id);
 const available=window.UEQuestions.pool();
 assert.ok(available.some(q=>q.id===newId));
 assert.ok(!available.some(q=>q.id===oldId));
 const old=window.EmergencyMastery.archivedQuestions().find(q=>q.id===oldId);
 const state=store.study.ueQuestions={questionSessions:[]};
 const run={kind:'practice',ids:[oldId],step:0,done:{},orders:{[oldId]:[0,1,2,3,4]},ans:{}};
 window.QuestionHistory.begin(state,'ue','practice',run,'Treino de teste');
 window.UEQuestions.openQuestionSession(run.sessionId);
 assert.ok(window.UEQuestions.page().includes(old.q));
 window.UEQuestions.answer(old.a);
 assert.equal(state.results[oldId].correct,true);
 assert.equal(state.results[oldId].revision,'1');
 assert.equal(window.EmergencyMastery.stats('sca').answered,1);
 state.results[newId]={correct:false};
 assert.equal(window.EmergencyMastery.stats('sca').answered,1);
 assert.equal(window.EmergencyMastery.stats('sca').correct,0);
});
