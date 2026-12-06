'use strict';

function syncMasterAppearance() {
  const source=window.parent!==window ? parent.document.body : null;
  const target=document.body||document.documentElement;
  if (!source) return;
  const appearance=getComputedStyle(source);
  const tokens=['bg','white','ink','muted','line','soft','blue','surface-muted','surface-border','strong-text','secondary-text','focus','accent','accent-soft','accent-dark','font-ui','font-display','ed-rail','ed-rail-text','ed-rail-muted','ed-gold','ed-copper','radius','shadow'];
  for (const token of tokens) {
    const value=appearance.getPropertyValue('--'+token).trim();
    if (value) target.style.setProperty('--'+token,value);
  }
  target.style.fontFamily=appearance.fontFamily;
  target.style.background=appearance.background;
  target.dataset.theme=source.dataset.theme||'light';
  target.dataset.textSize=source.dataset.textSize||'normal';
  target.classList.toggle('side-collapsed',source.classList.contains('side-collapsed'));
  target.classList.toggle('high-contrast',source.classList.contains('high-contrast'));
  target.classList.toggle('reduce-motion',source.classList.contains('reduce-motion'));
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content',appearance.getPropertyValue('--bg').trim()||'#f7fafb');
}

function togglePrepTheme() {
  const next=document.body.dataset.theme==='dark'?'light':'dark';
  if (window.parent!==window&&parent.HIG?.setTheme) parent.HIG.setTheme(next);
  else document.body.dataset.theme=next;
  syncMasterAppearance();
}

function backToMaster(event) {
  if(event?.ctrlKey||event?.metaKey||event?.shiftKey||event?.altKey)return;
  if (window.parent!==window&&parent.MasterFinal?.back) {
    event?.preventDefault();
    parent.MasterFinal.back();
  }
}

async function openMasterLesson(course,id,chapter=0) {
  if (window.parent===window||!parent.MasterFinal?.lesson) return;
  try {
    await parent.MasterFinal.lesson(course,id,chapter);
  } catch {
    alert('A aula não carregou. Verifique sua conexão e tente novamente.');
  }
}

function togglePrepSidebar() {
  if(window.parent!==window&&parent.HIG?.toggleSidebar)parent.HIG.toggleSidebar();
  else document.body.classList.toggle('side-collapsed');
}

function togglePrepMenu() {
  const open=document.body.classList.toggle('menu');
  document.querySelector('.mobile')?.setAttribute('aria-expanded',String(open));
}

document.addEventListener('DOMContentLoaded',()=>{
  syncMasterAppearance();
  if (window.parent!==window) {
    const observer=new MutationObserver(syncMasterAppearance);
    observer.observe(parent.document.body,{attributes:true,attributeFilter:['data-theme','data-text-size','class']});
    window.addEventListener('pagehide',()=>observer.disconnect(),{once:true});
  }
  document.addEventListener('keydown',event=>{
    if (event.key==='Escape'&&document.body.classList.contains('menu')) togglePrepMenu();
  });
});
