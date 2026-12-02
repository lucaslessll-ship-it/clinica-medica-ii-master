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
  if(newer.kind==='practice'){
   combined.run.done=mapMerge('results',previous.get(s.id)?.done,newer.run?.done,older.run?.done);
  }else if(newer.kind==='exam'&&!finalizedExam(newer)){
   for(const field of ['ans','answers','flags'])if(older.run?.[field]||newer.run?.[field])combined.run[field]=mapMerge(field,previous.get(s.id)?.[field],newer.run?.[field],older.run?.[field]);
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
function mergeStudy(base,local,remote){
 const out=mapMerge('study',base,local,remote);
 for(const course of ['uep1','uep2']){
  const b=base?.[course],l=local[course],r=remote[course];
  if(!isRecord(l)||!isRecord(r))continue;
  out[course]=mapMerge(course,b,l,r);
  for(const field of ['done','quiz','seen'])if(l[field]&&r[field])out[course][field]=mapMerge(field,b?.[field],l[field],r[field]);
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
  exam.history=mergeExamRecords(l.history,r.history,entry=>entry.startedAt||canonical(entry));
  if(a&&z&&a.startedAt===z.startedAt&&equals(a.items,z.items)){
   if(a.submitted||z.submitted)exam.active=a.submitted&&(!z.submitted||when(a.finishedAt)>=when(z.finishedAt))?a:z;
   else exam.active={...exam.active,answers:mapMerge('answers',b?.active?.answers,a.answers,z.answers)};
  }
  out.ueExam=exam;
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
return {BANK_KEYS,ensure,begin,touch,restore,summary,panel,clear,mergeProgressState};
})();
