/* Persistência e histórico de sessões de treino e simulado (P1, P2, Cirurgia). */
window.QuestionHistory=(function moduleSource(){
'use strict';
const BANK_KEYS=['master_p2_lucas_v1','master_p1_lucas_v4','master_cir_lucas_v1'];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clone=v=>JSON.parse(JSON.stringify(v));
const when=v=>Number(new Date(v||0))||0;
const now=()=>new Date().toISOString();
const byDate=(a,b)=>when(b.updatedAt||b.startedAt)-when(a.updatedAt||a.startedAt);
const isRecord=v=>!!v&&typeof v==='object'&&!Array.isArray(v);
const canonical=v=>JSON.stringify(v,(_,value)=>isRecord(value)?Object.fromEntries(Object.keys(value).sort().map(key=>[key,value[key]])):value);
const equals=(a,b)=>canonical(a)===canonical(b);
function ensure(state,bank){
 state.questionSessions=Array.isArray(state.questionSessions)?state.questionSessions:[];
 if(!state.questionLegacyImported){
  state.questionLegacyImported=true;
  const answers=Object.entries(state.results||{});
  if(answers.length){
   const done=Object.fromEntries(answers.map(([id,r])=>[id,{chosen:r.answer,ok:!!r.correct,answeredAt:r.at||r.date||now()}]));
   const dates=answers.map(([,r])=>r.at||r.date).filter(Boolean).sort();
   state.questionSessions.unshift({id:'legacy-'+bank,bank,kind:'legacy',label:'Respostas anteriores',startedAt:dates[0]||'',updatedAt:dates.at(-1)||'',status:'completed',run:{ids:answers.map(([id])=>id),done,step:answers.length}});
  }
 }
 return state.questionSessions;
}
function newId(bank){return bank+'-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9);}
function begin(state,bank,kind,run,label){
 ensure(state,bank);
 const id=newId(bank),date=now();
 run.sessionId=id;run.startedAt=date;
 state.questionSessions.push({id,bank,kind,label:label||'',startedAt:date,updatedAt:date,status:'active',run:clone(run)});
 state[kind==='exam'?'activeQuestionExamId':'activeQuestionPracticeId']=id;
 return run;
}
function recordChoice(run,question,choice){
 const byQuestion=run.clicks??={};
 const events=byQuestion[question]??={};
 const id=globalThis.crypto?.randomUUID?.()||newId('clique');
 const lastAt=Object.values(events).reduce((at,event)=>Math.max(at,event.at),0);
 events[id]={choice,at:Math.max(Date.now(),lastAt+1)};
}
function mergeClicks(left,right){
 const merged={...left};
 for(const [qid,events] of Object.entries(right||{}))merged[qid]={...merged[qid],...events};
 return merged;
}
function applyLatestClicks(answers,clicks){
 if(!answers)return answers;
 for(const [id,events] of Object.entries(clicks||{})){
  const last=Object.entries(events).sort(([a,x],[b,y])=>x.at-y.at||a.localeCompare(b)).at(-1);
  if(last)answers[id]=last[1].choice;
 }
 return answers;
}
function touch(state,kind,run,finished=false){
 if(!run)return;
 let found=state.questionSessions?.find(s=>s.id===run.sessionId);
 if(!found||found.kind!==kind)return;
 found.run=clone(run);
 found.updatedAt=now();
 found.status=finished?'completed':run.step>=run.ids.length&&kind==='practice'?'viewed':'active';
 state[kind==='exam'?'activeQuestionExamId':'activeQuestionPracticeId']=found.id;
}
function restore(state,kind,id){
 const session=(state.questionSessions||[]).find(x=>x.id===(id||state[kind==='exam'?'activeQuestionExamId':'activeQuestionPracticeId']));
 if(!session||session.kind!==kind||!session.run||!Array.isArray(session.run.ids))return null;
 return clone(session.run);
}
function summary(session){
 const run=session.run||{},total=run.ids?.length||0;
 const answers=session.kind==='exam'?(run.ans||run.answers||{}):(run.done||{});
 const answered=Object.keys(answers).length;
 const correct=session.kind==='exam'
  ?(run.done===true?Number(run.score??0):null)
  :Object.values(answers).filter(x=>x?.ok===true).length;
 return {total,answered,correct};
}
function labelKind(session){
 if(session.kind==='legacy')return 'Respostas anteriores';
 if(session.kind==='exam')return 'Simulado';
 return 'Treino';
}
function row(session,handler,latest){
 const {total,answered,correct}=summary(session);
 const date=new Date(session.startedAt);
 const local=session.startedAt&&Number.isFinite(date.getTime())?date.toLocaleString('pt-BR',{day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}):'Data não registrada';
 const shown=correct===null?'acertos ao entregar':correct+' acertos';
 const status=correct===null?'Aguardando entrega':session.status==='completed'?'Concluída':session.status==='viewed'?'Resultado consultado':'Em andamento';
 const action=`<button type="button" class="btn qhistory-open" onclick="${handler}.openQuestionSession('${esc(session.id)}')">${session.kind==='legacy'?'Rever respostas salvas':session.kind==='exam'&&!session.run?.done?'Retomar simulado':session.status==='completed'||session.status==='viewed'?'Ver resultado':'Retomar sessão'}</button>`;
 return `<div class="qhistory-entry ${latest?'qhistory-latest':''}"><div class="qhistory-entry-main"><strong>${latest?'Última sessão · ':''}${labelKind(session)}${session.label?' · '+esc(session.label):''}</strong><small>${local} · ${esc(status)}</small><span><b>${answered}/${total}</b> questões respondidas · <b>${shown}</b></span></div>${action}</div>`;
}
function panel(state,bank,handler,compact=false){
 ensure(state,bank);
 const arr=[...state.questionSessions].sort(byDate),last=arr[0],older=arr.slice(1);
 const totalAnswered=Object.keys(state.results||{}).length;
 const all=arr.length?`<div class="qhistory-overview"><span><b>${totalAnswered}</b> questões com resposta registrada</span><span><b>${arr.length}</b> sessões armazenadas</span></div>${row(last,handler,true)}${older.length?`<details class="qhistory-all"><summary>Ver todas as ${arr.length} sessões anteriores</summary><div class="qhistory-list">${older.map(s=>row(s,handler,false)).join('')}</div></details>`:''}`:'<p class="subtle">Nenhuma sessão registrada ainda. Suas próximas respostas serão salvas automaticamente.</p>';
 const html = `<section class="card pad qhistory" aria-label="Histórico das questões"><div class="qhistory-header"><div><h2>Histórico de questões</h2><p class="subtle">Respostas salvas automaticamente e sincronizadas com sua conta quando houver conexão.</p></div><button type="button" class="btn qhistory-clear" onclick="${handler}.clearQuestionHistory()">Limpar histórico de questões</button></div>${all}</section>`;
 if(!compact)return html;
 const recent=last?summary(last):null;
 const status=recent?`${recent.answered}/${recent.total} respondidas · ${arr.length} sessões`:'Nenhuma sessão ainda';
 return `<details class="qhistory-compact"><summary><span>Histórico de questões</span><small>${esc(status)}</small></summary>${html}</details>`;
}
function clear(state,bank){
 state.questionResetAt=now();
 state.questionLegacyImported=true;
 state.questionSessions=[];
 state.activeQuestionPracticeId=null;
 state.activeQuestionExamId=null;
 state.results={};
 if(bank==='p2'){state.examHistory=[];if(state.study)state.study.reviews={};}
 if(bank==='p1'){state.examHistory=[];}
 if(bank==='cir'){state.exams=[];}
 window.QuestionReview?.clearBank?.(bank);
 if(window.HIG?.qlog){
  const log=HIG.qlog();Object.keys(log).filter(k=>k.startsWith(bank+':')).forEach(k=>delete log[k]);HIG.qlogSave?.();
 }
}
function datedResult(r){return when(r?.at||r?.date||r?.updatedAt||r?.answeredAt);}
const datedMapKeys=new Set(['results','cards','review']);
function mapMerge(key,b,l,r){
 const result={...r,...l};
 const all=new Set([...Object.keys(b||{}),...Object.keys(l||{}),...Object.keys(r||{})]);
 for(const k of all){
  const v1=l?.[k],v2=r?.[k],old=b?.[k];
  if(equals(v1,old)&&!equals(v2,old)){if(v2===undefined)delete result[k];else result[k]=v2;}
  else if(!equals(v1,old)&&equals(v2,old)){if(v1===undefined)delete result[k];else result[k]=v1;}
  else if(datedMapKeys.has(key)&&v1&&v2&&datedResult(v2)>datedResult(v1))result[k]=v2;
  else if(v1===undefined&&v2!==undefined)result[k]=v2;
  else if(v2===undefined&&v1!==undefined)result[k]=v1;
 }
 return result;
}
const finalizedExam=session=>session.kind==='exam'&&session.run?.done===true;
function mergeSessions(base,local,remote){
 const previous=new Map((base||[]).map(s=>[s.id,s.run]));
 const out=new Map();
 for(const s of [...(remote||[]),...(local||[])]){
  if(!s?.id)continue;
  const prev=out.get(s.id);
  if(!prev){out.set(s.id,clone(s));continue;}
  const newer=finalizedExam(s)!==finalizedExam(prev)?(finalizedExam(s)?s:prev):when(s.updatedAt)>=when(prev.updatedAt)?s:prev;
  const older=newer===s?prev:s;
  const combined=clone(newer);
  combined.run=clone(newer.run||{});
  if(newer.run?.clicks||older.run?.clicks)combined.run.clicks=mergeClicks(newer.run?.clicks,older.run?.clicks);
  if(newer.kind==='practice'){
   combined.run.done=mapMerge('results',previous.get(s.id)?.done,newer.run?.done,older.run?.done);
   if(newer.run?.drafts||older.run?.drafts){
    const run=combined.run;
    run.drafts=mapMerge('results',previous.get(s.id)?.drafts,newer.run?.drafts,older.run?.drafts);
    const id=run.ids?.[run.step],graded=run.done?.[id],draft=run.drafts[id];
    if(graded||draft){run.chosen=graded?.chosen??draft?.chosen??null;run.revealed=!!graded;run.historical=false;}
   }
  }else if(newer.kind==='exam'&&!finalizedExam(newer)){
   for(const field of ['ans','answers','flags'])if(older.run?.[field]||newer.run?.[field])combined.run[field]=mapMerge(field,previous.get(s.id)?.[field],newer.run?.[field],older.run?.[field]);
   applyLatestClicks(combined.run.ans||combined.run.answers,combined.run.clicks);
  }
  out.set(s.id,combined);
 }
 return [...out.values()].sort((a,b)=>when(a.startedAt)-when(b.startedAt));
}
function mergeMastery(base,local,remote){
 const out=mapMerge('themes',base,local,remote);
 for(const id of Object.keys(out)){
  const b=base?.[id],l=local?.[id],r=remote?.[id];
  if(!isRecord(l)||!isRecord(r)||equals(l,b)||equals(r,b))continue;
  out[id]=mapMerge('stages',b,l,r);
  for(const field of ['cards','review'])if(l[field]&&r[field])out[id][field]=mapMerge(field,b?.[field],l[field],r[field]);
  if(l.flashRun&&r.flashRun&&!equals(l.flashRun,b?.flashRun)&&!equals(r.flashRun,b?.flashRun)&&datedResult(r.flashRun)>datedResult(l.flashRun))out[id].flashRun=r.flashRun;
 }
 return out;
}
function mergeExamRecords(local,remote,identify){
 const records=new Map();
 const date=entry=>when(entry?.at||entry?.finishedAt||entry?.startedAt);
 for(const exam of [...(remote||[]),...(local||[])]){
  const id=identify(exam),prev=records.get(id);
  if(!prev||date(exam)>=date(prev))records.set(id,exam);
 }
 return [...records.values()].sort((a,b)=>when(b.at||b.startedAt)-when(a.at||a.startedAt));
}
function mergeQuestionDrafts(left,right){
 const merged={...right,...left};
 for(const key of Object.keys(merged)){
  const l=left?.[key],r=right?.[key];
  if(!l||!r)continue;
  if(l.id!==r.id){
   merged[key]=l.startedAt===r.startedAt?(l.id>r.id?l:r):l.startedAt>r.startedAt?l:r;
   continue;
  }
  if(l.closed||r.closed){merged[key]=l.closed?l:r;continue;}
  const latest=l.updatedAt>=r.updatedAt?l:r;
  const marks={...r.marks,...l.marks};
  for(const [id,m] of Object.entries(r.marks||{})){
   const other=l.marks?.[id];
   if(other&&(m.at>other.at||(m.at===other.at&&m.submission>other.submission)))marks[id]=m;
  }
  merged[key]={...latest,expired:!!(l.expired||r.expired),marks};
 }
 return merged;
}
function mergeCourseProgress(base,local,remote){
 const out=mapMerge('course',base,local,remote);
 if(local.clicks||remote.clicks)out.clicks=mergeClicks(local.clicks,remote.clicks);
 for(const field of ['done','seen','quiz','quizUpdatedAt','answers','decisions','drafts','seenSolution','helpSeen','help','settings']){
  if(!isRecord(local[field])||!isRecord(remote[field]))continue;
  const dated=field==='answers'||field==='decisions';
  out[field]=mapMerge(dated?'results':field,base?.[field],local[field],remote[field]);
 }
 for(const id of Object.keys(out.quiz||{})){
  const l=Number(local.quizUpdatedAt?.[id])||0,r=Number(remote.quizUpdatedAt?.[id])||0;
  if(!l&&!r)continue;
  if(!Number.isInteger(local.quiz?.[id])||!Number.isInteger(remote.quiz?.[id]))continue;
  out.quiz[id]=l===r?Math.max(local.quiz[id],remote.quiz[id]):l>r?local.quiz[id]:remote.quiz[id];
  (out.quizUpdatedAt||={})[id]=Math.max(l,r);
 }
 const history=Array.isArray(local.attempts)?'attempts':'history';
 if(Array.isArray(local[history])&&Array.isArray(remote[history])){
  const totals=history==='attempts'?'counts':'totals';
  const all=mergeExamRecords(local[history],remote[history],canonical).reverse();
  out[history]=all.slice(-100);
  // Count attempts missing on each device, allowing for the 100-entry history limit.
  function count(side,correctOnly){
   const known=side[history],keys=new Set(known.map(canonical));
   const earliest=known.length<100?0:Math.min(...known.map(a=>when(a.at)));
   const extra=all.filter(a=>(!correctOnly||a.correct)&&when(a.at)>=earliest&&!keys.has(canonical(a))).length;
   return Number(side[totals]?.[correctOnly?'correct':'attempts']||0)+extra;
  }
  out[totals]={attempts:Math.max(count(local,false),count(remote,false)),correct:Math.max(count(local,true),count(remote,true))};
 }
 return out;
}
function mergeStudy(base,local,remote){
 const out=mapMerge('study',base,local,remote);
 if(local.bankClickLog&&remote.bankClickLog)out.bankClickLog={...remote.bankClickLog,...local.bankClickLog};
 if(local.questionDrafts&&remote.questionDrafts)out.questionDrafts=mergeQuestionDrafts(local.questionDrafts,remote.questionDrafts);
 for(const course of ['uep1','uep2']){
  const b=base?.[course],l=local[course],r=remote[course];
  if(!isRecord(l)||!isRecord(r))continue;
  out[course]=mergeCourseProgress(b,l,r);
  if(course==='uep1')for(const field of ['pcrPilot','pcrAdaptive']){
   if(l[field]&&r[field]&&window.PCRAdaptive?.mergeProgress)out[course][field]=window.PCRAdaptive.mergeProgress(field,b?.[field],l[field],r[field]);
  }
 }
 if(local.ueMastery&&remote.ueMastery)out.ueMastery=mergeMastery(base?.ueMastery,local.ueMastery,remote.ueMastery);
 if(local.ueQuestions&&remote.ueQuestions){
  const l=local.ueQuestions,r=remote.ueQuestions,m=mergeProgressState(base?.ueQuestions,l,r);
  const reset=when(m.questionResetAt);
  m.exams=mergeExamRecords(l.exams,r.exams,exam=>exam.id||canonical(exam)).filter(exam=>!reset||when(exam.at)>=reset);
  out.ueQuestions=m;
 }
 if(local.ueExam&&remote.ueExam){
  const b=base?.ueExam,l=local.ueExam,r=remote.ueExam;
  const exam=mapMerge('ueExam',b,l,r),a=l.active,z=r.active;
  const clicksBySession=new Map();
  for(const record of [...(l.history||[]),...(r.history||[]),a,z]){
   if(record?.clicks)clicksBySession.set(record.startedAt,mergeClicks(clicksBySession.get(record.startedAt),record.clicks));
  }
  exam.history=mergeExamRecords(l.history,r.history,entry=>entry.startedAt||canonical(entry))
   .map(row=>clicksBySession.has(row.startedAt)?{...row,clicks:clicksBySession.get(row.startedAt)}:row);
  if(a&&z&&a.startedAt===z.startedAt&&equals(a.items,z.items)){
   if(a.submitted||z.submitted)exam.active={...(a.submitted&&(!z.submitted||when(a.finishedAt)>=when(z.finishedAt))?a:z)};
   else exam.active={...exam.active,answers:mapMerge('answers',b?.active?.answers,a.answers,z.answers)};
   const clicks=clicksBySession.get(a.startedAt);
   if(clicks){
    exam.active.clicks=clicks;
    if(!exam.active.submitted)applyLatestClicks(exam.active.answers,clicks);
   }
  }
  out.ueExam=exam;
 }
 for(const course of ['ecg','pocus','hemo','atb','rad','labFerro','labRenal','labMicro','labAcademy']){
  if(isRecord(local[course])&&isRecord(remote[course]))out[course]=mergeCourseProgress(base?.[course],local[course],remote[course]);
 }
 return out;
}
function mergeProgressState(base,local,remote){
 const b=base||{},l=local||{},r=remote||{},result={...r,...l};
 for(const key of new Set([...Object.keys(b),...Object.keys(l),...Object.keys(r)])){
  if(['results','questionSessions','questionResetAt','activeQuestionPracticeId','activeQuestionExamId','questionLegacyImported'].includes(key))continue;
  if(equals(l[key],b[key])&&!equals(r[key],b[key]))result[key]=r[key];
  else if(isRecord(l[key])&&isRecord(r[key]))
   result[key]=key==='study'?mergeStudy(b[key],l[key],r[key]):mapMerge(key,b[key],l[key],r[key]);
 }
 const reset=Math.max(when(l.questionResetAt),when(r.questionResetAt));
 result.questionResetAt=reset?new Date(reset).toISOString():undefined;
 result.results=mapMerge('results',b.results,l.results,r.results);
 result.questionSessions=mergeSessions(b.questionSessions,l.questionSessions,r.questionSessions);
 if(reset){
  result.questionSessions=result.questionSessions.filter(s=>when(s.startedAt)>=reset);
  for(const [id,v] of Object.entries(result.results))if(datedResult(v)<reset)delete result.results[id];
 }
 const latest=key=>{
  const left=l[key],right=r[key],previous=b[key];
  const sL=result.questionSessions.find(s=>s.id===left),sR=result.questionSessions.find(s=>s.id===right);
  if(left===previous&&right!==previous)return sR?.id||null;
  if(right===previous&&left!==previous)return sL?.id||null;
  return (when(sR?.updatedAt)>when(sL?.updatedAt)?sR:sL||sR)?.id||null;
 };
 result.activeQuestionPracticeId=latest('activeQuestionPracticeId');
 result.activeQuestionExamId=latest('activeQuestionExamId');
 result.questionLegacyImported=!!(l.questionLegacyImported||r.questionLegacyImported);
 return result;
}
return {BANK_KEYS,ensure,begin,touch,recordChoice,mergeClicks,restore,summary,panel,clear,mergeProgressState};
})();
