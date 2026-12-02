const assert=require('node:assert/strict');

function assetPosition(html,file){
 const tag=file.endsWith('.css')?'link':'script';
 const attribute=tag==='link'?'href':'src';
 const pattern=new RegExp(`<${tag}\\b[^>]*\\s${attribute}\\s*=\\s*["']([^"']+)["'][^>]*>`,'gi');
 const matches=[...html.matchAll(pattern)].filter(([markup,url])=>url.split('?')[0]===file&&
  (tag==='script'||/\srel\s*=\s*["']stylesheet["']/i.test(markup)));
 assert.equal(matches.length,1,`O HTML deve importar ${file} uma vez`);
 const [match]=matches;
 const [,url]=match;
 assert.ok(new URL(url,'https://clinic.test/').searchParams.get('v'),`A versão de ${file} deve estar definida`);
 return match.index;
}

function assetsInOrder(html,files){
 let previous=-1,previousFile;
 for(const file of files){
  const current=assetPosition(html,file);
  if(previousFile)assert.ok(current>previous,`${file} deve ser importado depois de ${previousFile}`);
  previous=current;
  previousFile=file;
 }
}

module.exports={assetPosition,assetsInOrder};
