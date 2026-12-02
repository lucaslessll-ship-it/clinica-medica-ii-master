// Extrai somente os textos públicos das aulas, sem notas, progresso ou imagens privadas.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const A=path.join(__dirname,'../MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa');
const window={addEventListener(){},__courses:{}};
const context=vm.createContext({
 window,document:{addEventListener(){},querySelectorAll(){return []}},
 localStorage:{getItem(){return null;}},setInterval(){},escapeHtml:String,structuredClone,console
});
context.CourseKit={create(cfg){if(!cfg.route.startsWith('emergency-'))window.__courses[cfg.route]=cfg.MODULES;return {};}};
const dataScripts=[
 /^(?:data|p1_data|cir_data|deep_content|lesson-deep(?:-.+)?|.+-course)\.js$/,
 /^emergency(?:-content|-depth-.+|-mastery-(?:content|topics|assessments|p2-exams|library))?\.js$/,
 /^osce-(?:pilot-data|fa-data|extra-.+|catalog-builder|high-.+|(?:endo|reuma|hemo|other)-medium-low|curricular-additions|pocus(?:-rush)?|priority-index|visual-notes|pilot)\.js$/,
 /^(?:lab-(?:renal|equilibrio|cirurgia|ferropenia|academy)-data|lab-academy|micro-course-data)\.js$/
];
const html=fs.readFileSync(path.join(A,'index.html'),'utf8');
const scripts=[...html.matchAll(/<script\b[^>]*\ssrc\s*=\s*["']([^"'?]+)(?:\?[^"']*)?["']/gi)].map(m=>m[1]);
for(const file of scripts){
 if(!dataScripts.some(pattern=>pattern.test(file)))continue;
 let source=fs.readFileSync(path.join(A,file),'utf8');
 if(file==='lesson-deep.js')source=source.replace('const DATA={','const DATA=window.__deep={');
 if(['pocus-course.js','ecg-course.js'].includes(file))source=source.replace('const MODULES=[',`const MODULES=window.__courses.${file.split('-')[0]}=[`);
 vm.runInContext(source,context,{filename:file,timeout:3000});
}
const clean=s=>String(s).replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\b(?:Medcurso|Medcel|Sanar|Estratégia MED)\b/gi,'').replace(/\s+/g,' ').trim();
const skip=new Set(['updated','refs','fig','figs','id','image','imageKey','img','u','url','credit','source','src']);
function strings(value){if(typeof value==='string')return [clean(value)];if(Array.isArray(value))return value.flatMap(strings);if(value&&typeof value==='object')return Object.entries(value).filter(([k])=>!skip.has(k)).flatMap(([,v])=>strings(v));return [];}
const docs=[];
function add(lesson,title,route,text,meta={}){
 const words=clean(text).split(/\s+/).filter(Boolean);if(words.length<15)return;
 for(let start=0,n=0;start<words.length;start+=360,n++){
  const end=words.length-start<500?words.length:Math.min(start+400,words.length);
  docs.push({id:lesson+':'+n,lesson,title:clean(title),route,text:words.slice(start,end).join(' '),...meta});if(end===words.length)break;
 }
}
const groups=[['p2',window.MASTER_DATA?.topics||[]],['p1',window.MASTER_P1_DATA?.topics||[]],['cir',window.MASTER_CIR_DATA?.topics||[]]];
const base=new Map();
for(const [kind,topics] of groups)for(const topic of topics)topic.chapters.forEach((chapter,index)=>{
 const key=topic.id+'_'+index;const route='#'+(kind==='p2'?'topic':kind==='p1'?'p1topic':'cirtopic')+'/'+topic.id+'/'+index;
 base.set(key,{title:topic.title+' · '+chapter.name,route,kind,topic:topic.id,chapter:index,chapterData:chapter});
});
for(const [key,d] of Object.entries(window.__deep||{})){
 const meta=base.get(key);if(!meta)throw new Error('Aula sem rota: '+key);
 add(key,meta.title,meta.route,strings(meta.chapterData).concat(strings(window.MASTER_DEEP?.chapters?.[key]||{}),strings(d)).join('\n'),{kind:meta.kind,topic:meta.topic,chapter:meta.chapter});
}
for(const [key,meta] of base)if(!window.__deep?.[key])add(key,meta.title,meta.route,strings(meta.chapterData).join('\n'),{kind:meta.kind,topic:meta.topic,chapter:meta.chapter});
for(const [route,modules] of Object.entries(window.__courses))modules.forEach((m,index)=>add(route+'_'+m.id,m.title,'#'+route,strings(m).join('\n'),{kind:'course',course:route,module:index}));
for(const {id,stage,summary,sections,flow,memory} of window.Emergency.all){
 const lesson=(stage==='P1'?'uep1_':'uep2_')+id;
 const route=id==='arritmias'?'#emergency-arritmias':'#emergency-lesson/'+id;
 const data=window.UE_MASTERY_CONTENT[id];
 const chapters=data.chapters.map(([,title,main,detail])=>[title,main,detail]);
 const branches=data.branches?.map(([label,detail])=>[label,detail]);
 const drugs=data.drugs.map(([name,mechanism,dose,monitoring])=>[name,mechanism,dose,monitoring]);
 const text=strings([summary,data.essential,data.memory,chapters,data.extras,data.table,branches,drugs]);
 const title='Urgência e Emergência · '+window.Emergency.titleFor(id);
 add(lesson,title,route,text.join('\n'),{kind:'emergency',topic:id});
 const original=strings([summary,memory,flow,sections]);
 add(lesson+'_legacy',title+' · Aula original','#emergency-legacy/'+id,original.join('\n'),{kind:'emergency-legacy',topic:id});
}
for(const station of window.OSCEPilot.bank()){
 const {number,title,subtitle,caseText,essential,terms,deeper}=station;
 const text=strings([subtitle,caseText,essential,terms,deeper]);
 add('osce_'+number,'OSCE · '+title,'#osce/'+number,text.join('\n'),{kind:'osce',station:number});
}
for(const {id,title,part,pack} of window.LabAcademy.lessons){
 const text=strings(part?[pack.context,pack.pitfalls,pack.tests]:[pack.theory,pack.flow,pack.tests]);
 add('labmaster_'+id,'Laboratório Master · '+title,'#labmaster/aula/'+id,text.join('\n'),{kind:'labmaster',topic:id});
}
const labCourses={labrenal:window.MASTER_LAB_RENAL,labferro:window.MASTER_LAB_FERROPENIA,micro:window.MASTER_MICRO_COURSE};
for(const [course,data] of Object.entries(labCourses))data.MODULES.forEach((module,index)=>{
 const text=strings([module.summary,module.goals,module.sections,module.pitfalls]);
 add(course+'_'+module.id,'Laboratório · '+module.title,'#'+course+'/aula/'+index,text.join('\n'),{kind:'lab',course,module:index});
});
const json=JSON.stringify(docs);fs.writeFileSync(process.argv[2]||path.join(A,'ai-index.json'),json+'\n');
console.log(`${docs.length} blocos, ${new Set(docs.map(d=>d.lesson)).size} aulas, ${(Buffer.byteLength(json)/1024).toFixed(0)} KiB`);
