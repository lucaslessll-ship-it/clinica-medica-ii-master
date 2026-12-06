import {defineConfig} from 'vite';
import {transform} from 'esbuild';
import {cp,readFile,writeFile,readdir} from 'node:fs/promises';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {execFileSync} from 'node:child_process';
import {runInNewContext} from 'node:vm';

const app='MASTER_Clinica_Medica_II_v7_GitHub_Completo_Lucas_Lessa';
const cirQuestions=['cir-quality-v2.css','cir_questions.js','cir-quality-v2.js'];
const micro=['micro-lab.css','amr-uro-data.js','micro-interpret.js','micro-course-data.js','micro-lab.js'];
const focus=['super-foco.css','super-foco-final.js','super-foco.js'];
const groups={
 ecg:['ecg-course.js'],hemo:['hemo-course.js'],rad:['rad-course.js'],
 atb:[...micro,'atb-course.js'],micro,
 cir:cirQuestions,cirp1:cirQuestions,cirp2:cirQuestions,cirtopic:[...cirQuestions],
 cirpractice:cirQuestions,cirexam:cirQuestions,'cir-questions':cirQuestions,
 osce:focus,superfoco:focus,
};
// Super Foco also renders an entry point inside the lesson pages.
for(const route of ['topic','p1topic','cirtopic','emergency','emergency-p1','emergency-p2','pocus']){
 groups[route]=[...(groups[route]||[]),...focus];
}
const deepFiles=[...(await readFile(app+'/index.html','utf8')).matchAll(/<script src="(lesson-deep-[^"?]+\.js)/g)].map(match=>match[1]);
for(const file of deepFiles){
 const route=file.startsWith('lesson-deep-cir-')?'cirtopic':file.startsWith('lesson-deep-p1-')?'p1topic':'topic';
 (groups[route]||=[]).push(file);
}

function fingerprint(...content){
 const hash=createHash('sha256');
 for(const file of content)hash.update(file);
 return hash.digest('hex').slice(0,12);
}

async function optimize(root){
 const versions={};
 async function walk(dir){
  for(const item of await readdir(dir,{withFileTypes:true})){
   const file=path.join(dir,item.name);
   if(item.isDirectory()){await walk(file);continue;}
   if(!/\.(js|css)$/.test(file))continue;
   const loader=file.endsWith('.css')?'css':'js';
   const relative=path.relative(root,file).split(path.sep).join('/');
   let source=await readFile(file,'utf8');
   if(relative!=='assets/vendor/fsrs-runtime.js'){
    const result=await transform(source,{sourcefile:file,loader,minifyWhitespace:true,minifySyntax:true,minifyIdentifiers:false,target:'es2022',legalComments:'eof'});
    source=result.code;
    await writeFile(file,source);
   }
   versions[relative]=fingerprint(source);
  }
 }
 await walk(root);
 return versions;
}

async function routeCatalogs(root){
 const context={window:{}};
 for(const file of ['cir_questions.js','cir-quality-v2.js','micro-course-data.js']){
  runInNewContext(await readFile(path.join(root,file),'utf8'),context,{filename:file,timeout:1000});
 }
 const {MASTER_CIR_QUESTIONS:questions,CIR_QUALITY_V2:quality}=context.window;
 const surgery=questions.map(({id,t,o})=>{
  const alternatives=quality.items[id]?.o;
  const hasRevision=Array.isArray(alternatives)&&alternatives.length===o.length&&new Set(alternatives).size===alternatives.length;
  return hasRevision?[id,t,id+quality.suffix]:[id,t];
 });
 const microbiology=context.window.MASTER_MICRO_COURSE.MODULES.map(({title})=>({title}));
 return {surgery,microbiology};
}

// Browser-side entry point emitted with the build manifest.
function startRouteAssets(routes,versions,catalogs){
 const base=new URL('.',document.currentScript.src),loaded=new Set(),pending=new Map();
 const filesFor=route=>Object.hasOwn(routes,route)?routes[route]:[];
 window.CIR_QUESTION_INDEX=catalogs.surgery;
 window.MICRO_LESSON_CATALOG=catalogs.microbiology;
 function load(file){
  if(loaded.has(file))return Promise.resolve();
  if(pending.has(file))return pending.get(file);
  const promise=new Promise((resolve,reject)=>{
   const style=file.endsWith('.css'),tag=document.createElement(style?'link':'script');
   const url=new URL(file+'?v='+versions[file],base);
   tag.onload=()=>{loaded.add(file);resolve();};
   tag.onerror=()=>{tag.remove();reject(new Error('Não foi possível carregar '+file+'.'));};
   if(style){
    tag.rel='stylesheet';
    tag.href=url;
    document.querySelector('template[data-route-style="'+file+'"]').before(tag);
   }else{
    tag.src=url;
    document.head.append(tag);
   }
  }).finally(()=>pending.delete(file));
  pending.set(file,promise);
  return promise;
 }
 window.RouteAssets={
  ready:route=>filesFor(route).every(file=>loaded.has(file)),
  ensure(route){
   let scripts=Promise.resolve();
   const styles=[];
   for(const file of filesFor(route)){
    if(file.endsWith('.css'))styles.push(load(file));
    else scripts=scripts.then(()=>load(file));
   }
   return Promise.all([scripts,...styles]);
  },
 };
 let reviewRequest;
 function restoreReviews(){
  queueMicrotask(()=>{
   if(typeof ui==='undefined'||ui.route!=='dashboard'||!window.CIR?.needsQuestionAssets())return;
   if(window.RouteAssets.ready('cir-questions'))return;
   const owner=window.MASTER_AUTH?.user()?.id;
   if(!owner||reviewRequest?.owner===owner)return;
   const request={owner};
   reviewRequest=request;
   window.RouteAssets.ensure('cir-questions').then(()=>{
    if(window.MASTER_AUTH?.user()?.id===owner&&ui.route==='dashboard')render();
   }).catch(()=>{}).finally(()=>{
    if(reviewRequest===request)reviewRequest=null;
   });
  });
 }
 window.addEventListener('master-auth-ready',restoreReviews);
 window.addEventListener('master-remote-merge',restoreReviews);
}

export default defineConfig({
 build:{outDir:'dist',emptyOutDir:true,lib:{entry:'tooling/fsrs-entry.js',name:'MasterFSRS',formats:['iife'],fileName:()=>app+'/assets/vendor/fsrs-runtime.js'}},
 plugins:[{name:'legacy-study-site',async closeBundle(){
  const target=path.resolve('dist',app);
  const unverifiedFigures=path.resolve(app,'assets/urgencia/figures');
  await cp(app,target,{recursive:true,filter:file=>path.resolve(file)!==unverifiedFigures});
  await cp('index.html','dist/index.html');
  const indexPath=path.join(target,'ai-index.json');
  execFileSync(process.execPath,['scripts/build-ai-index.cjs',indexPath],{stdio:'inherit'});
  await cp('node_modules/ts-fsrs/LICENSE',path.join(target,'assets/vendor/FSRS-LICENSE.txt'));
  const versions=await optimize(target);
  // The assistant uses its script query string when it requests the generated corpus.
  versions['ai-tutor.js']=fingerprint(await readFile(path.join(target,'ai-tutor.js')),await readFile(indexPath));

  const files=new Set(Object.values(groups).flat());
  const lazyVersions=Object.fromEntries([...files].map(file=>{
   if(!versions[file])throw new Error('Missing route asset: '+file);
   return [file,versions[file]];
  }));
  const catalogs=await routeCatalogs(target);
  const loader='('+startRouteAssets.toString()+')('+[groups,lazyVersions,catalogs].map(value=>JSON.stringify(value)).join(',')+');\n';
  const {code}=await transform(loader,{loader:'js',minify:true,target:'es2022'});
  await writeFile(path.join(target,'route-assets.js'),code);
  versions['route-assets.js']=fingerprint(code);

  const htmlPath=path.join(target,'index.html');
  let html=await readFile(htmlPath,'utf8');
  html=html.replace(/<script(?: defer)? src="([^"?]+)(?:\?[^"]*)?"><\/script>/g,(tag,file)=>
   files.has(file)?'':tag.replace('<script src=','<script defer src='));
  html=html.replace(/<link rel="stylesheet" href="([^"?]+)(?:\?[^"]*)?">/g,(tag,file)=>
   files.has(file)?'<template data-route-style="'+file+'"></template>':tag);
  html=html.replace('<script defer src="data.js','<script defer src="route-assets.js"></script>\n  <script defer src="data.js');
  html=html.replace('<script defer src="study.js','<script defer src="assets/vendor/fsrs-runtime.js"></script>\n<script defer src="study.js');
  html=html.replace(/((?:src|href)=")([^":?]+\.(?:js|css))(?:\?[^"]*)?"/g,(tag,prefix,file)=>
   versions[file]?prefix+file+'?v='+versions[file]+'"':tag);
  await writeFile(htmlPath,html);
 }}]
});
