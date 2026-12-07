'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const base=path.join(__dirname,'..','MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa');
const scripts=['question-history.js','course-kit.js','emergency-content.js','emergency-depth-core.js','emergency-depth-p1a.js','emergency-depth-p1b.js','emergency-depth-p1c.js','emergency-depth-p2a.js','emergency-depth-p2b.js','emergency-depth-p2c.js','pcr-adaptive-engine.js','pcr-adaptive-ui.js','emergency-pcr-pilot.js','emergency.js'];
function setup(){
 let html='',count=0;
 const host={set outerHTML(v){html=v;}};
 const document={getElementById:id=>id==='ue-pcr-pilot'?host:null,querySelector:()=>null};
 const win={StudyIcons:{emergency:()=>'<svg/>'},MasterActivity:{setContext(){},track(){}},scrollTo(){},matchMedia:()=>({matches:true})};
 const store={study:{}},ui={route:'emergency-p1'};
 const context=vm.createContext({window:win,store,ui,document,StudyIcons:win.StudyIcons,header:(_,title)=>title,section:(_,body)=>body,stateSave:()=>count++,setInterval(){},navigate:route=>ui.route=route,render(){}});
 for(const name of scripts)vm.runInContext(fs.readFileSync(path.join(base,name),'utf8'),context,{filename:name,timeout:2500});
 return {win,store,ui,course:win.Emergency,html:()=>html,saves:()=>count};
}
test('the pilot has an isolated 8-skill graph and no dummy mastery',()=>{
 const x=setup(),page=x.course.p1.modulePage(0);
 assert.equal(x.course.all.length,23);
 assert.equal(x.win.PCRAdaptive.skills.length,8);
 assert.equal(x.win.PCRAdaptive.allStats().filter(s=>s.attempts===0).length,8);
 assert.match(page,/pcr-ai-welcome/);
 assert.match(x.win.PCRAdaptiveUI.competencies(),/width:0%/);
 assert.doesNotMatch(x.course.p1.modulePage(1),/pcr-ai-welcome/);
 assert.doesNotMatch(page,/<iframe|\/preview|arguição oral/i);
});
test('new evidence is recorded without overwriting old quiz results',()=>{
 const x=setup();x.course.p1.modulePage(0);
 x.win.EmergencyPCR.answer('initial',1);
 x.win.EmergencyPCR.confidence('initial','high');
 assert.equal(x.win.PCRAdaptive.state().events[0].confidence,'high');
 x.course.p1.answer(0,0,0);
 x.course.p1.answer(0,0,1);
 assert.equal(x.win.PCRAdaptive.state().events.filter(e=>e.id==='pcr_0').length,1);
 assert.equal(x.store.study.uep1.quiz.pcr_0,1);
});
test('U/E keeps changed selections without counting another clinical exposure or replaying taps',()=>{
 const x=setup(),exposures=[];
 x.win.QNav={registrar:(bank,id)=>exposures.push(bank+':'+id)};
 for(const [bank,course] of [['uep1',x.course.p1],['uep2',x.course.p2]]){
  course.answer(0,0,0);
  course.answer(0,0,1);
  const before=x.saves();
  assert.equal(course.answer(0,0,1),false);
  assert.equal(x.saves(),before);
  course.modulePage(0);
  const progress=x.store.study[bank],id=Object.keys(progress.quiz)[0];
  assert.equal(progress.quiz[id],1);
  assert.deepEqual(Object.values(progress.clicks[id]).map(e=>e.choice),[0,1]);
  assert.equal(exposures.filter(key=>key===bank+':'+id).length,1);
  const merged=x.win.QuestionHistory.mergeProgressState({}, {study:{[bank]:progress}},
   {study:{[bank]:{quiz:{outro:0},quizUpdatedAt:{outro:1}}}});
  assert.equal(merged.study[bank].quiz[id],1);
  assert.equal(merged.study[bank].quiz.outro,0);
 }
});
test('recommendations are ordered, reviews adapt and wrong answers are scheduled',()=>{
 const x=setup();x.course.p1.modulePage(0);
 const r=x.win.PCRAdaptive.recommendations();
 assert.equal(r.length,3);
 assert.ok(r.every(a=>a.skill&&a.reason&&Number.isInteger(a.score)));
 const q=x.win.PCRAdaptive.nextReview('shockable');
 assert.ok(q&&q.id);
 const wrong=(q.answer+1)%4;
 const out=x.win.PCRAdaptive.answerReview(q.id,wrong);
 assert.equal(out.correct,false);
 const skill=x.win.PCRAdaptive.skillStats('shockable');
 assert.equal(skill.review.streak,0);
 assert.ok(skill.review.intervalDays<1);
 assert.ok(skill.review.due>Date.now());
 x.win.PCRAdaptive.state().review.shockable.due=Date.now()-1000;
 assert.ok(x.win.PCRAdaptive.dueSkills().some(s=>s.id==='shockable'));
});
test('cases and review items track distinct transfer evidence and explanations',()=>{
 const x=setup();x.course.p1.modulePage(0);
 x.win.EmergencyPCR.mode('30');x.win.EmergencyPCR.go('case');
 x.win.EmergencyPCR.answer('case_0',1);
 const caseEvent=x.win.PCRAdaptive.state().events.find(e=>e.id==='case_0');
 assert.equal(caseEvent.type,'transfer');
 assert.ok(caseEvent.skills.includes('transfer'));
 x.win.EmergencyPCR.go('summary');
 assert.match(x.html(),/pcr-ai-skills/);
 assert.match(x.html(),/pcr-ai-review/);
 x.win.PCRAdaptiveUI.start('nonshockable');
 const q=x.win.PCRAdaptive.item(x.win.PCRAdaptive.state().ui.activeQuestion);
 x.win.PCRAdaptiveUI.answer(q.id,q.answer);
 assert.match(x.html(),/Entenda todas as alternativas/);
 assert.match(x.html(),/Por que cada alternativa|Entenda todas as alternativas/);
});
test('reading mode expands full content and the prior PCR answers remain',()=>{
 const x=setup();x.course.p1.modulePage(0);
 x.win.EmergencyPCR.mode('30');x.win.EmergencyPCR.go('summary');
 x.win.PCRAdaptiveUI.layout('reading');
 assert.match(x.html(),/ue-pcr-full" open/);
 x.win.EmergencyPCR.answer('case_0',1);
 x.win.EmergencyPCR.restart();
 assert.ok(x.win.PCRAdaptive.state().events.length>=1);
 assert.equal(x.course.all.reduce((n,m)=>n+m.quiz.length,0),115);
});
test('new adaptive files are loaded before PCR and all scripts are parseable',()=>{
 const index=fs.readFileSync(path.join(base,'index.html'),'utf8');
 assert.ok(index.indexOf('pcr-adaptive-engine.js')<index.indexOf('pcr-adaptive-ui.js'));
 assert.ok(index.indexOf('pcr-adaptive-ui.js')<index.indexOf('emergency-pcr-pilot.js'));
 assert.match(index,/pcr-adaptive-ui.css/);
 for(const file of scripts)new vm.Script(fs.readFileSync(path.join(base,file),'utf8'),{filename:file});
});

test('revisitar uma exposição conserva alternativa, cor e contagem mesmo se o item se repetir',()=>{
 const x=setup(),e=x.win.PCRAdaptive;
 const first=e.nextReview('shockable'),wrong=(first.answer+1)%first.options.length;
 assert.equal(e.answerReview(first.id,wrong).correct,false);
 const next=e.nextReview('shockable');
 assert.equal(e.answerReview(first.id,wrong),null);
 e.answerReview(next.id,next.answer);
 assert.equal(e.selectReview(0).id,first.id);
 assert.equal(e.state().ui.chosen,wrong);
 assert.equal(e.answerReview(first.id,first.answer),null);
 assert.equal(e.state().events.length,2);
 let navigation;
 x.win.QNav={dots:nav=>{navigation=nav;return '';}};
 x.win.PCRAdaptiveUI.review();
 assert.equal(navigation.step,0);
 assert.equal(navigation.estado(0),'errada');
 assert.equal(navigation.estado(1),'certa');
 x.win.PCRAdaptiveUI.next();
 assert.equal(e.state().ui.activeQuestion,next.id);
 assert.equal(e.reviewTrail().length,2);
 const repeated=e.nextReview('shockable');
 assert.equal(repeated.id,first.id);
 assert.equal(e.state().ui.chosen,null);
 assert.equal(e.reviewTrail().length,3);
});
test('revisão antiga conserva a alternativa ao migrar e une respostas de dois aparelhos',()=>{
 const x=setup(),e=x.win.PCRAdaptive,first=e.items[0],s=e.state();
 Object.assign(s.ui,{activeQuestion:first.id,startedAt:15,answered:first.id,chosen:first.answer});
 const [old]=e.reviewTrail();
 assert.equal(old.chosen,first.answer);
 const base=JSON.parse(JSON.stringify(s));
 const clone=e.nextReview('shockable');
 e.answerReview(clone.id,clone.answer);
 const local=JSON.parse(JSON.stringify(s));
 x.store.study.uep1.pcrAdaptive=JSON.parse(JSON.stringify(base));
 const remoteItem=e.nextReview('nonshockable');
 e.answerReview(remoteItem.id,remoteItem.answer);
 const merged=e.mergeProgress('pcrAdaptive',base,local,e.state());
 assert.equal(Object.keys(merged.reviewEntries).length,3);
 assert.equal(merged.events.length,2);
 const row=merged.reviewEntries[merged.ui.reviewKey];
 assert.equal(merged.ui.chosen,row.chosen);
 assert.equal(merged.ui.activeQuestion,row.id);
});
