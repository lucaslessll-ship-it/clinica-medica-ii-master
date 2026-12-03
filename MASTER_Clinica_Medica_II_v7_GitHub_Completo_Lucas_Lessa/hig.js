/**
 * MASTER P2 / Experience Layer v2 — Lucas Lessa
 * Progressive enhancements inspired by Apple Human Interface Guidelines.
 * Preferences and dedication share the existing per-account progress synchronization.
 */
'use strict';
const HIG = (() => {
  const UX_KEY='master_p2_hig_v2';
  const defaults={theme:'light',font:'normal',contrast:false,motion:false,collapsed:true,focus:false,notes:{},bookmarks:{},marcas:{},qlog:{},lastTopic:'neuro1',lastChapter:0,sessionMinutes:25,sessionSpent:0};
  let preferences=load(),modalType='',modalFocus=null,modalBackground=null,searchItems=[],activeResult=0,searchGeneration=0;
  let observedLesson='';
  function load(){try{let v=JSON.parse(localStorage.getItem(UX_KEY));return {...defaults,...(v&&typeof v==='object'?v:{}),notes:{...defaults.notes,...(v?.notes||{})},bookmarks:{...defaults.bookmarks,...(v?.bookmarks||{})},marcas:{...defaults.marcas,...(v?.marcas||{})},qlog:{...(v?.qlog&&typeof v.qlog==='object'?v.qlog:{})}}}catch{return {...defaults}}}
  function save(){try{localStorage.setItem(UX_KEY,JSON.stringify(preferences))}catch{toast('O navegador não permitiu salvar esta preferência.') }}
  function qlog(){return preferences.qlog||(preferences.qlog={});}
  function qlogSave(){save();}
  function questionReview(){const r=preferences.questionReview;if(!r||typeof r!=='object'||Array.isArray(r))preferences.questionReview={sessions:[]};if(!Array.isArray(preferences.questionReview.sessions))preferences.questionReview.sessions=[];preferences.questionReview.sessions=preferences.questionReview.sessions.filter(s=>s&&typeof s.id==='string'&&s.items&&typeof s.items==='object').sort((a,b)=>a.started-b.started).slice(-40);return preferences.questionReview;}
  function focusData(){return preferences.pomodoro||{minutes:preferences.sessionMinutes,legacyMinutes:preferences.sessionSpent};}
  function saveFocus(data){preferences.pomodoro=JSON.parse(JSON.stringify(data));preferences.sessionMinutes=data.minutes;save();}
  function refreshFocus(){const fresh=load();preferences.pomodoro=fresh.pomodoro;preferences.sessionSpent=fresh.sessionSpent;preferences.sessionMinutes=fresh.sessionMinutes;}
  function openTimer(){openOverlay('pomodoro',FocusTimer.panel());FocusTimer.render();}
  function setTheme(mode){preferences.theme=mode;applyPrefs();save();refreshSettings();}
  function setFont(size){preferences.font=size;applyPrefs();save();refreshSettings();}
  function togglePref(key){preferences[key]=!preferences[key];applyPrefs();save();refreshSettings();}
  function applyPrefs(){
    const body=document.body;
    body.dataset.theme=preferences.theme==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):preferences.theme;
    body.dataset.textSize=preferences.font;
    body.classList.toggle('high-contrast',!!preferences.contrast);
    body.classList.toggle('reduce-motion',!!preferences.motion);
    body.classList.toggle('side-collapsed',sideCollapsed());
    body.classList.toggle('focus-mode',!!preferences.focus);
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content',body.dataset.theme==='dark'?'#111d23':'#f7fafb');
  }
  const tabletMedia=window.matchMedia('(min-width: 801px) and (max-width: 1100px)');
  const phoneMedia=window.matchMedia('(max-width: 800px)');
  phoneMedia.addEventListener('change',()=>applyPrefs());
  function sideCollapsed(){return phoneMedia.matches?false:tabletMedia.matches?preferences.tabletCollapsed!==false:!!preferences.collapsed;}
  tabletMedia.addEventListener('change',()=>applyPrefs());
  function toggleSidebar(){if(tabletMedia.matches)preferences.tabletCollapsed=!sideCollapsed();else preferences.collapsed=!preferences.collapsed;save();applyPrefs()}
  // Modo foco: esconde a interface e, onde o navegador permite, entra em tela cheia.
  // O iPhone não concede tela cheia a elementos; lá vale a leitura sem distrações.
  function fullscreenOn(){return !!(document.fullscreenElement||document.webkitFullscreenElement)}
  function fullscreenAvailable(){const el=document.documentElement;return !!(el.requestFullscreen||el.webkitRequestFullscreen)}
  let fullscreenEntering=false;
  function enterFullscreen(){const el=document.documentElement,fn=el.requestFullscreen||el.webkitRequestFullscreen;if(!fn||fullscreenOn())return;fullscreenEntering=true;try{const r=fn.call(el);if(r&&r.then)Promise.resolve(r).catch(()=>{}).finally(()=>{fullscreenEntering=false});else fullscreenEntering=false;}catch{fullscreenEntering=false;}}
  function leaveFullscreen(){const fn=document.exitFullscreen||document.webkitExitFullscreen;if(!fn||!fullscreenOn())return;try{const r=fn.call(document);if(r&&r.catch)r.catch(()=>{})}catch{}}
  function setFocus(on,useFullscreen=true){
    on=!!on;const changed=preferences.focus!==on;
    const first=on&&changed&&!preferences.focusHintSeen;
    preferences.focus=on;
    if(first)preferences.focusHintSeen=true;
    save();applyPrefs();
    if(useFullscreen){if(on){if(window.matchMedia('(pointer:fine)').matches)enterFullscreen()}else leaveFullscreen()}
    const trigger=document.querySelector('.focus-trigger');if(trigger){trigger.setAttribute('aria-pressed',String(on));if(changed&&!on)trigger.focus({preventScroll:true});}
    // Aviso só na primeira vez, e sem citar teclas em quem usa toque.
    if(first)toast('Modo foco ativado. Para sair, use o botão Sair do foco no alto da página.');
  }
  function toggleFocus(){if(!preferences.focus)setFocus(true)}
  function exitFocus(){if(preferences.focus)setFocus(false)}
  function openOverlay(name,content){
    if(document.documentElement.classList.contains('master-auth-locked'))return;
    closeMobileNav(false);
    modalType=name;modalFocus=document.activeElement;
    const profile=document.getElementById('master-profile');
    if(profile?.contains(modalFocus)){profile.hidden=true;const avatar=document.getElementById('master-avatar');avatar?.setAttribute('aria-expanded','false');modalFocus=avatar;}
    const overlay=document.getElementById('hig-overlay');
    document.getElementById('hig-dialog-title').textContent=name==='search'?'Buscar conteúdo':name==='settings'?'Preferências':name==='pomodoro'?'Pomodoro e dedicação':'Atalhos de teclado';
    document.getElementById('hig-dialog-content').innerHTML=content;
    if(!modalBackground){modalBackground=[...document.querySelectorAll('#app-shell,#mobile-tabbar,#focus-float,#focus-exit')].map(el=>[el,el.inert]);modalBackground.forEach(([el])=>el.inert=true);}
    if(window.MasterWindowMotion)window.MasterWindowMotion.show(overlay,{kind:'overlay'});
    else overlay.hidden=false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(()=>{if(overlay.hidden||document.documentElement.classList.contains('master-auth-locked'))return;let target=name==='search'?document.getElementById('global-search'):overlay.querySelector('.hig-dialog .icon-button');target?.focus()});
  }
  function closeOverlay(onClose){
    const overlay=document.getElementById('hig-overlay'),wasOpen=!overlay.hidden;
    const finalize=()=>{
      const locked=document.documentElement.classList.contains('master-auth-locked');
      overlay.hidden=true;
      document.body.classList.remove('modal-open');
      modalType='';
      if(modalBackground){for(const [el,inert]of modalBackground)el.inert=locked||inert;modalBackground=null;}
      if(wasOpen&&!locked&&!onClose){
        const target=modalFocus?.isConnected&&modalFocus.getClientRects().length&&!modalFocus.closest('[inert]')?modalFocus:document.querySelector('.menu-button');
        target?.focus({preventScroll:true});
      }
      modalFocus=null;
      if(!locked)onClose?.();
    };
    if(window.MasterWindowMotion&&wasOpen)window.MasterWindowMotion.hide(overlay,{kind:'overlay',onComplete:finalize});
    else finalize();
  }
  function dialogKeys(e){
    if(e.key==='Escape'){e.preventDefault();closeOverlay();return;}
    if(e.key!=='Tab')return;
    const controls=[...document.querySelectorAll('#hig-overlay button:not([disabled]),#hig-overlay input:not([disabled]),#hig-overlay select:not([disabled]),#hig-overlay textarea:not([disabled]),#hig-overlay a[href],#hig-overlay summary,#hig-overlay [tabindex]:not([tabindex="-1"])')].filter(el=>el.tabIndex>=0&&el.getClientRects().length&&!el.closest('[inert]')&&getComputedStyle(el).visibility!=='hidden');
    const first=controls[0],last=controls.at(-1);
    if(!controls.length){e.preventDefault();return;}
    if(e.shiftKey&&(document.activeElement===first||!controls.includes(document.activeElement))){e.preventDefault();last.focus();}
    else if(!e.shiftKey&&(document.activeElement===last||!controls.includes(document.activeElement))){e.preventDefault();first.focus();}
  }
  function makeSearchItems(){
    let arr=[];
    TOPICS.forEach(t=>{
      arr.push({type:'Módulo',label:t.title,sub:t.subtitle,icon:'▤',action:()=>openTopic(t.id),text:[t.title,t.area,t.subtitle,t.blueprint.join(' ')]});
      t.chapters.forEach((c,i)=>arr.push({type:'Aula',label:c.name,sub:t.short+' · '+c.anchor,icon:'▧',action:()=>openTopic(t.id,i),text:[c.name,c.anchor,c.why,c.clinic,c.patho,c.tests,c.strategy,c.memory,c.exam,...Object.values(DEEP.chapters[`${t.id}_${i}`]||{})]}))
    });
    QUESTION_BANK.forEach((q,i)=>{if(ARCHIVED_P2_QUESTION_IDS.has(i))return;arr.push({type:'Questão',label:q.tag||'Questão clínica',sub:getTopic(q.t).short+' · N'+q.level+' · '+q.q.slice(0,100),icon:'◈',action:()=>{ui.practice={tid:q.t,ids:[i],step:0,chosen:null,revealed:false,optionOrders:{}};navigate('practice')},text:[q.q,q.tag,q.why]});});
    if(window.P1)arr.push(...P1.searchItems());if(window.CIR)arr.push(...CIR.searchItems());if(window.RadCourse)arr.push(...RadCourse.searchItems());if(window.ECGCourse)arr.push(...ECGCourse.searchItems());if(window.HemoCourse)arr.push(...HemoCourse.searchItems());if(window.AtbCourse)arr.push(...AtbCourse.searchItems());
    if(window.LabAcademy)arr.push(...LabAcademy.searchItems());if(window.LabFerro)arr.push(...LabFerro.searchItems());if(window.LabRenal)arr.push(...LabRenal.searchItems());if(window.MicroLab)arr.push(...MicroLab.searchItems());
    if(window.Emergency){
      arr.push({type:'Disciplina',label:'Urgência e Emergência',sub:'Aulas, exercícios, flashcards e simulados',icon:'✚',action:()=>navigate('emergency'),text:['urgencia emergencia']});
      for(const t of Emergency.ordered(Emergency.all))arr.push({type:'Aula de Urgência',label:Emergency.titleFor(t.id),sub:`Urgência e Emergência · ${t.stage}`,icon:'✚',action:()=>Emergency.openLesson(t.id),text:[t.title,t.id]});
    }
    for(const station of window.OSCEPilot?.bank?.()||[]){
      arr.push({type:'Estação OSCE',label:station.title,sub:'OSCE Clínica Médica',icon:'◎',action:()=>OSCEPilot.preview(station.number),text:[station.subtitle,station.area,station.number]});
    }
    if(window.LearnUX)arr.push(...LearnUX.commands());
    return arr.map(item=>({...item,labelKey:norm(item.label),scopeKey:norm([item.type,item.sub].join(' ')),textKey:norm((item.text||[]).join(' '))}));
  }
  function norm(x){return String(x||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
  function searchMarkup(v){
    const text=norm(v).trim();let filtered=[];
    if(text){
      const words=text.split(/\s+/).filter(Boolean);
      filtered=searchItems.map(item=>{
        const contains=word=>item.labelKey.includes(word)||item.scopeKey.includes(word)||item.textKey.includes(word);
        const score=words.every(contains)?1+(item.labelKey===text?12:0)+(item.labelKey.startsWith(text)?6:0)+(item.labelKey.includes(text)?4:0)+(item.scopeKey.includes(text)?2:0):0;
        return {item,score};
      }).filter(result=>result.score).sort((a,b)=>b.score-a.score).slice(0,12).map(result=>result.item);
    }else filtered=searchItems.filter(item=>['Módulo','Disciplina'].includes(item.type));
    activeResult=0; window.__masterSearchResults=filtered;
    const summary=text?`${filtered.length} resultado(s) para sua busca`:'Sugestões para começar';
    return `<div class="search-section-title">${summary}</div><div class="search-result-list" role="listbox" id="search-result-list" aria-label="Resultados da busca">${filtered.length?filtered.map((x,i)=>`<button role="option" id="global-search-option-${i}" tabindex="-1" aria-selected="${i===activeResult}" type="button" class="search-result ${i===activeResult?'selected':''}" onclick="HIG.chooseResult(${i})"><span class="result-icon" aria-hidden="true">${x.icon}</span><span><strong>${escapeHtml(x.label)}</strong><small>${escapeHtml(x.type+' · '+x.sub)}</small></span><span aria-hidden="true">↗</span></button>`).join(''):'<div class="search-empty">Nenhum resultado. Experimente “miastenia”, “nefrite”, “síncope” ou “quimioterapia”.</div>'}</div>`;
  }
  async function openSearch(){
    if(document.documentElement.classList.contains('master-auth-locked'))return;
    const generation=++searchGeneration;
    const courses=['ecg','hemo','atb','rad'];
    const loading=window.RouteAssets&&courses.some(route=>!RouteAssets.ready(route));
    searchItems=makeSearchItems();
    openOverlay('search',`<div class="search-field-wrap"><span aria-hidden="true">⌕</span><input id="global-search" type="search" role="combobox" aria-autocomplete="list" aria-expanded="true" aria-controls="search-result-list" aria-label="Termo clínico para pesquisar" placeholder="Diagnóstico, tema, exame ou conduta…" autocomplete="off" oninput="HIG.searchInput()" onkeydown="HIG.searchKeys(event)"/><kbd>ESC</kbd></div><div id="search-results">${searchMarkup('')}</div><div class="dialog-footnote" id="search-scope" role="status">${loading?'Busca em Clínica Médica, Cirurgia, Urgência, Laboratório e OSCE. Incluindo os cursos…':'Busca em aulas, estações e questões disponíveis.'}</div>`);
    updateSearchActive();
    if(!loading)return;
    const results=await Promise.allSettled(courses.map(route=>RouteAssets.ensure(route)));
    if(generation!==searchGeneration||modalType!=='search'||document.documentElement.classList.contains('master-auth-locked'))return;
    const selected=window.__masterSearchResults?.[activeResult];
    searchItems=makeSearchItems();
    searchInput();
    const index=window.__masterSearchResults.findIndex(item=>item.label===selected?.label&&item.sub===selected.sub&&item.type===selected.type);
    if(index>=0){activeResult=index;updateSearchActive();}
    document.getElementById('search-scope').textContent=results.some(result=>result.status==='rejected')?'Resultados dos catálogos carregados. Alguns cursos estão indisponíveis.':'Busca em aulas, estações e questões disponíveis.';
  }
  function searchInput(){
    const results=document.getElementById('search-results');
    if(!results)return;
    results.innerHTML=searchMarkup(document.getElementById('global-search').value);
    updateSearchActive();
  }
  function updateSearchActive(){
    const input=document.getElementById('global-search'),options=[...document.querySelectorAll('.search-result')];
    options.forEach((option,i)=>{option.classList.toggle('selected',i===activeResult);option.setAttribute('aria-selected',String(i===activeResult));});
    const selected=options[activeResult];if(selected)input?.setAttribute('aria-activedescendant',selected.id);else input?.removeAttribute('aria-activedescendant');
    return selected;
  }
  function searchKeys(e){
    const list=window.__masterSearchResults||[];
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(!list.length){activeResult=0;updateSearchActive();return;}activeResult=(activeResult+(e.key==='ArrowDown'?1:-1)+list.length)%list.length;updateSearchActive()?.scrollIntoView({block:'nearest'});}
    else if(e.key==='Enter'){e.preventDefault();if(list.length)chooseResult(activeResult);}
  }
  function chooseResult(i){let x=window.__masterSearchResults?.[i];if(!x)return;closeOverlay(x.action);}
  function settingsMarkup(){
    const groups=[['Aparência','Escolha o visual adequado ao seu dispositivo.',[['Clara','light'],['Escura','dark'],['Automática','system']]],['Tamanho de leitura','Amplie as aulas sem perder as informações clínicas.',[['Padrão','normal'],['Grande','large'],['Extra','xlarge'],['200%','xxlarge']]]];
    return `<div class="settings-group"><h3>${groups[0][0]}</h3><p>${groups[0][1]}</p><div class="segmented" role="group" aria-label="Tema de aparência">${groups[0][2].map(([x,k])=>`<button type="button" aria-pressed="${preferences.theme===k}" class="${preferences.theme===k?'selected':''}" onclick="HIG.setTheme('${k}')">${x}</button>`).join('')}</div></div>
      <div class="settings-group"><h3>${groups[1][0]}</h3><p>${groups[1][1]}</p><div class="segmented" role="group" aria-label="Tamanho do conteúdo">${groups[1][2].map(([x,k])=>`<button type="button" aria-pressed="${preferences.font===k}" class="${preferences.font===k?'selected':''}" onclick="HIG.setFont('${k}')">${x}</button>`).join('')}</div></div>
      <div class="settings-group"><h3>Acessibilidade e concentração</h3><p>Preferências locais, independentes do navegador.</p>
        <label class="setting-switch"><span><strong>Mais contraste</strong><small>Bordas, textos e estados mais nítidos.</small></span><input type="checkbox" ${preferences.contrast?'checked':''} onchange="HIG.togglePref('contrast')" aria-label="Ativar contraste aumentado"><span class="switch-track"></span></label>
        <label class="setting-switch"><span><strong>Reduzir movimentos</strong><small>Desativa animações decorativas.</small></span><input type="checkbox" ${preferences.motion?'checked':''} onchange="HIG.togglePref('motion')" aria-label="Reduzir movimentos"><span class="switch-track"></span></label>
        <label class="setting-switch"><span><strong>Menu compacto</strong><small>Mais espaço para o texto das aulas.</small></span><input type="checkbox" ${preferences.collapsed?'checked':''} onchange="HIG.togglePref('collapsed')" aria-label="Recolher menu lateral"><span class="switch-track"></span></label>
      </div><div class="settings-group"><h3>Seus dados</h3><p>Notas, desempenho e preferências são salvos neste navegador e sincronizados com sua conta. O backup inclui os dados dos módulos sincronizados. Rascunhos do novo Banco de Questões ficam neste navegador.</p><div class="btn-row"><button class="btn secondary" onclick="HIG.exportBackup()">Exportar backup completo</button><button class="btn" onclick="document.getElementById('progress-import-input').click()">Importar backup</button><button class="btn" onclick="HIG.openHelp()">Ver atalhos</button></div></div>`;
  }
  function openSettings(){openOverlay('settings',settingsMarkup())}
  function refreshSettings(){if(modalType==='settings')document.getElementById('hig-dialog-content').innerHTML=settingsMarkup()}
  function openHelp(){openOverlay('help',`<div class="shortcut-list">${[['⌘/Ctrl + K','Buscar todo o conteúdo'],['/','Buscar, quando fora de um campo'],['F','Ativar/desativar modo de concentração'],['?','Abrir estes atalhos'],['Esc','Fechar janela ou menu'],['↑ ↓ e Enter','Percorrer resultados da busca']].map(([key,what])=>`<div><kbd>${key}</kbd><span>${what}</span></div>`).join('')}</div><p class="dialog-footnote">Todos os comandos também podem ser acessados por botões, sem necessidade de teclado.</p>`)}
  function footerAndTabs(){document.querySelectorAll('#mobile-tabbar [data-tab]').forEach(b=>{const active=ui.route===b.dataset.tab||(ui.route==='topic'&&b.dataset.tab==='topics')||(b.dataset.tab==='qb-bank'&&ui.route.startsWith('qb-'));b.classList.toggle('active',active);b.setAttribute('aria-current',active?'page':'false')});}
  function lessonInfo(route,id,chapter){
    if(route==='emergency-arritmias')id='arritmias';
    if(['emergency-arritmias','emergency-lesson','emergency-legacy'].includes(route)){
      const item=window.Emergency?.moduleFor(id);
      return item?{route,id,chapter:0,title:Emergency.titleFor(id),detail:`Urgência e Emergência · ${item.stage}`}:null;
    }
    if(route==='osce'){
      const station=window.OSCEPilot?.bank?.().find(item=>item.number===Number(id));
      return station?{route,id:station.number,chapter:0,title:station.title,detail:'OSCE · Clínica Médica'}:null;
    }
    const topics=route==='topic'?TOPICS:route==='p1topic'?window.P1?.topics:route==='cirtopic'?window.CIR?.topics:null;
    const item=topics?.find(topic=>topic.id===id);
    if(!item)return null;
    const index=chapterIndex(chapter,item);
    const area={topic:'P2',p1topic:'P1',cirtopic:'Cirurgia'}[route];
    return {route,id,chapter:index,title:item.title,detail:`${area} · Aula ${index+1}: ${item.chapters[index].name}`};
  }
  function rememberLesson(){
    const route=ui.route;
    const selection=route==='p1topic'?window.P1?.currentLesson():route==='cirtopic'?window.CIR?.currentLesson():null;
    const id=selection?.id??(route==='topic'?ui.topic:route==='osce'?ui.osceStation:ui.ueTopic);
    const lesson=lessonInfo(route,id,selection?.chapter??ui.chapter);
    if(!lesson){observedLesson='';return;}
    const visit=`${route}/${lesson.id}/${lesson.chapter}`;
    if(observedLesson===visit)return;
    observedLesson=visit;
    const current=preferences.lastLesson;
    if(current?.route===lesson.route&&current.id===lesson.id&&current.chapter===lesson.chapter)return;
    preferences.lastLesson={route,id:lesson.id,chapter:lesson.chapter,at:Date.now()};
    preferences.studyStarted=true;
    if(route==='topic'){preferences.lastTopic=lesson.id;preferences.lastChapter=lesson.chapter;preferences.lastStudy='P2';}
    if(route==='p1topic')preferences.lastStudy='P1';
    save();
  }
  function afterRender(){
    footerAndTabs();window.FocusTimer?.render();
    if(!document.documentElement.classList.contains('master-auth-locked'))rememberLesson();
    document.querySelector('.focus-trigger')?.setAttribute('aria-pressed',String(preferences.focus));
  }
  function lessonToolbar(t,ci,c){
    const key=t.id+'_'+ci;const marked=!!preferences.bookmarks[key];const count=Object.values(c).join(' ').split(/\s+/).length;const minutes=Math.max(3,Math.ceil(count/180));
    return `<div class="lesson-toolbar"><span>◷ ${minutes} min de leitura estimada</span><div class="lesson-toolbar-actions"><button class="plain-pill" type="button" aria-pressed="${marked}" onclick="HIG.bookmark('${key}')">${marked?'★ Salvo na biblioteca':'☆ Salvar para revisão'}</button><button class="plain-pill" type="button" onclick="HIG.toggleFocus()">⛶ Leitura focada</button></div></div>`;
  }
  function lessonNotes(t,idx){const key=t.id+'_'+idx,old=preferences.notes[key]||'';return `<div class="lesson-caderno"><details ${old?'open':''}><summary>✎ Meu caderno desta aula <span class="note-meta">${old?'Anotações salvas':'Adicionar anotações pessoais'}</span></summary><label for="chapter-note" class="field-label">O que eu preciso lembrar na P2?</label><textarea id="chapter-note" class="answer-box" rows="5" placeholder="Escreva com suas palavras: diagnóstico diferencial, critérios, exceções, conduta e armadilhas…" oninput="HIG.saveNote('${key}',this.value)">${escapeHtml(old)}</textarea><div class="note-tip">Salvamento automático com sincronização da sua conta. Faça um backup se precisar.</div></details></div>`}
  // Marca-texto e comentários presos ao trecho. Gravados nas preferências,
  // que já sobem para a conta pelo salvamento automático.
  function novidadeVista(id,confirmar=false){if(confirmar){(preferences.novidadesVistas||(preferences.novidadesVistas={}))[id]=true;save();}return !!preferences.novidadesVistas?.[id];}
  function marcas(key){return (preferences.marcas||{})[key]||[]}
  function marcasTodas(){return preferences.marcas||{}}
  function registrarPaginaEstudo(key,meta){
    if(typeof key!=='string'||!key.startsWith('estudo_'))return;
    if(!preferences.paginasEstudo)preferences.paginasEstudo={};
    const anterior=preferences.paginasEstudo[key];
    const proximo={
      rota:String(meta?.rota||''),titulo:String(meta?.titulo||'Estudo').slice(0,180),
      materia:String(meta?.materia||'Estudos').slice(0,80),
      localizacao:String(meta?.localizacao||'').slice(0,300),
      tipo:String(meta?.tipo||'pagina').slice(0,30),
      indice:Number.isInteger(meta?.indice)?meta.indice:null
    };
    if(JSON.stringify(anterior)!==JSON.stringify(proximo)){
      preferences.paginasEstudo[key]=proximo;save();
    }
  }
  function paginasEstudo(){return preferences.paginasEstudo||{}}

  function marcaAdd(key,marca){if(!preferences.marcas)preferences.marcas={};(preferences.marcas[key]||(preferences.marcas[key]=[])).push(marca);save();return marca}
  function marcaEdita(key,id,campos){const lista=(preferences.marcas||{})[key]||[];const i=lista.findIndex(m=>m.id===id);if(i<0)return null;lista[i]={...lista[i],...campos};save();return lista[i]}
  function marcaRemove(key,id){const lista=(preferences.marcas||{})[key]||[];const i=lista.findIndex(m=>m.id===id);if(i<0)return false;lista.splice(i,1);if(!lista.length)delete preferences.marcas[key];save();return true}
  function saveNote(key,val){preferences.notes[key]=val;save();const info=document.querySelector('.note-meta');if(info)info.textContent='Salvo automaticamente';}
  function bookmark(key){preferences.bookmarks[key]=!preferences.bookmarks[key];save();render();toast(preferences.bookmarks[key]?'Adicionado às revisões.':'Retirado das revisões.');}
  function savedLesson(){
    const {route,id,chapter}=preferences.lastLesson||{};
    return lessonInfo(route,id,chapter);
  }
  function resumeInfo(){
    const saved=savedLesson();
    if(saved)return {title:saved.title,chapter:saved.detail,started:true};
    if(preferences.lastStudy==='P1'&&window.P1)return {...P1.resumeInfo(),started:true};
    const t=getTopic(preferences.lastTopic),i=chapterIndex(preferences.lastChapter,t);
    return {title:t.title,chapter:`P2 · Aula ${i+1}: ${t.chapters[i].name}`,started:!!preferences.studyStarted||!!preferences.lastChapter||Object.values(store.completed).some(Boolean)};
  }
  function openLast(){
    const saved=savedLesson();
    if(saved){navigate(saved.route,saved.id,saved.chapter);return;}
    if(preferences.lastStudy==='P1'&&window.P1){P1.resume();return;}
    const t=getTopic(preferences.lastTopic);
    openTopic(t.id,chapterIndex(preferences.lastChapter,t));
  }
  function dueCards(){return FLASH_DECK.filter(flashDue).length}
  function focusTopic(){let ranks=TOPICS.map(t=>({t,perf:resultForTopic(t.id)}));let untouched=ranks.filter(o=>o.perf.done===0);if(untouched.length){let base=['neuro1','neuro2','reuma2','onco','reuma1','neuro3','gastro','hema'];return base.map(id=>untouched.find(o=>o.t.id===id)).find(Boolean)?.t||untouched[0].t;}return ranks.sort((a,b)=>a.perf.value-b.perf.value)[0].t}
  function viewToday(){let g=globalProgress(),low=focusTopic(),due=dueCards();let tasks=[{num:'01',tag:'Teoria',title:`Aprofundar ${low.short}`,detail:'Fisiopatologia → sinais de alarme → exame decisivo → conduta.',time:'30–40 min',act:`openTopic('${low.id}')`,button:'Abrir aula'},{num:'02',tag:'Recuperação',title:'Questões clínicas N2/N3',detail:'Responder antes de ver o gabarito e justificar por que as outras opções estão erradas.',time:'20 min',act:`navigate('qb-p2','${low.id}')`,button:'Treinar'},{num:'03',tag:'Memorização',title:`${due} flashcards disponíveis`,detail:'Testar recordação antes de virar, depois classificar a revisão.',time:'15 min',act:"navigate('flashcards')",button:'Revisar'},{num:'04',tag:'Profundidade',title:'Resposta discursiva e prova oral',detail:'Usar roteiro: síndrome, mecanismo, dado discriminador, exames, conduta e exceção.',time:'20 min',act:"navigate('discursive')",button:'Praticar'}];
    return header('PLANO ADAPTATIVO · P2','Seu estudo de <em>hoje.</em>','Uma sequência simples, orientada pelo seu progresso real — sem previsão fictícia de incidência em provas.')+
      `<div class="daily-hero"><div><span class="kicker">ESTAÇÃO DO DIA · ${new Date().toLocaleDateString('pt-BR',{weekday:'long',day:'2-digit',month:'long'})}</span><h2>Uma aula bem aprendida é melhor que cinco apenas lidas.</h2><p>Pratique a decisão clínica, depois a justificativa. A ordem adapta-se às respostas guardadas no navegador.</p></div><div class="daily-score"><strong>${g.value}%</strong><span>domínio do banco</span></div></div>`+
      section('Sua trilha guiada',`<div class="daily-grid">${tasks.map(x=>`<article class="daily-card"><span class="daily-counter">${x.num} / ${x.tag} <small>${x.time}</small></span><h3>${escapeHtml(x.title)}</h3><p>${escapeHtml(x.detail)}</p><button class="btn secondary" type="button" onclick="${x.act}">${x.button} ↗</button></article>`).join('')}</div>`)+
      section('Concentrar por blocos de tempo',`<div class="card pad"><div class="timer-wrap"><div><h3>Temporizador discreto</h3><p class="subtle">O pomodoro continua nas outras páginas. A dedicação é guardada por dia na sua conta; pausar não apaga o tempo já registrado.</p><div class="btn-row"><button class="btn" onclick="HIG.configureTimer(25)">25 min</button><button class="btn" onclick="HIG.configureTimer(45)">45 min</button><button class="btn" onclick="HIG.configureTimer(60)">60 min</button></div></div><div class="timer-control"><div id="timer-count" aria-live="off">${timeFormat(Math.ceil((window.FocusTimer?.status().remainingMs??preferences.sessionMinutes*60000)/1000))}</div><button id="timer-toggle" class="btn primary" onclick="HIG.toggleTimer()">${window.FocusTimer?.status().running?'Pausar':'Começar'}</button><button class="btn ghost" onclick="HIG.resetTimer()">Reiniciar</button></div></div></div>`)+
      (window.FocusTimer?FocusTimer.historyMarkup():'')+
      section('Como a prioridade foi calculada',`<div class="insight"><p>Selecionamos primeiro os módulos ainda não estudados e, depois, os que têm menor desempenho nas questões respondidas. A sequência inicial favorece síncope/crise convulsiva, Guillain-Barré e autoimunidade por seu valor pedagógico. <strong>Ela não representa um ranking de cobrança real da P2.</strong></p></div>`);
  }
  function timeFormat(s){let m=Math.floor(s/60),sec=s%60;return String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0')}
  function configureTimer(n){FocusTimer.configure(n)}
  function toggleTimer(){return FocusTimer.toggle()}
  function resetTimer(){FocusTimer.reset()}
  function viewNotes(){let all=TOPICS.flatMap(t=>t.chapters.map((ch,i)=>({t,ch,i,key:t.id+'_'+i,note:preferences.notes[t.id+'_'+i]||'',bookmarked:!!preferences.bookmarks[t.id+'_'+i]})));const marked=all.filter(x=>x.bookmarked||x.note.trim());return header('BIBLIOTECA PESSOAL','Seu caderno <em>de revisão.</em>','Reúna suas anotações, aulas salvas e pontos que precisam de uma segunda leitura.')+
      `<div class="card pad" style="margin-bottom:18px"><div class="status-row"><span class="subtle">${marked.length} aulas com notas ou marcações • ${all.length} aulas disponíveis</span><button class="btn secondary" onclick="HIG.exportNotes()">↓ Exportar caderno em Markdown</button></div></div>`+
      secaoMarcas()+
      (marked.length?`<div class="notes-grid">${marked.map(x=>`<article class="note-card"><div class="note-overline">${x.bookmarked?'★ SALVO PARA REVISÃO':'✎ ANOTAÇÕES'} · ${escapeHtml(x.t.area)}</div><h3>${escapeHtml(x.ch.name)}</h3><p>${escapeHtml((x.note||x.ch.memory).slice(0,240))}${(x.note||x.ch.memory).length>240?'…':''}</p><button class="btn" onclick="openTopic('${x.t.id}',${x.i})">Abrir aula ↗</button></article>`).join('')}</div>`:`<div class="empty-state"><strong>Seu caderno está pronto.</strong><p>Abra uma aula, marque ☆ Salvar para revisão ou escreva suas anotações.</p><button class="btn primary" onclick="navigate('topics')">Explorar as 22 aulas</button></div>`);
  }
  // Todas as marcações de texto reunidas por aula, com o trecho e o comentário.
  // Abre a aula certa, qualquer que seja o módulo, e reaplica as marcas.
  function abrirAula(rota,id,indice){
    if(rota==='emergency-arritmias')navigate(rota);
    else if(rota?.startsWith('emergency-lesson/'))navigate('emergency-lesson',rota.split('/')[1]);
    else if(rota==='p1topic'&&window.P1){P1.openTopic(id,indice);}
    else if(rota==='cirtopic'&&window.CIR){CIR.openTopic(id,indice);}
    else{openTopic(id,indice);}
    closeOverlay?.();
  }
  function secaoMarcas(){
    const porAula=preferences.marcas||{};
    const aulas=Object.keys(porAula).filter(k=>(porAula[k]||[]).length);
    if(!aulas.length)return '';
    const nome=key=>{const corte=key.lastIndexOf('_'),id=key.slice(0,corte),indice=Number(key.slice(corte+1));
      const fontes=[['topic',TOPICS,'P2'],['p1topic',window.P1?.topics||[],'P1'],['cirtopic',window.CIR?.topics||[],'Cirurgia']];
      for(const [rota,lista,rotulo] of fontes){const t=lista.find(x=>x.id===id);if(!t)continue;const c=(t.chapters||[])[indice];
        return {aula:c?(c.name||c.title):t.title,area:rotulo+' · '+(t.area||t.short||t.title),topico:id,indice,rota};}
      return {aula:key,area:'',topico:'',indice:0,rota:''};};
    const total=aulas.reduce((n,k)=>n+porAula[k].length,0);
    return `<section class="section-spaced" aria-label="Trechos marcados"><h2 class="section-title">Trechos marcados</h2>`+
      `<p class="subtle" style="margin:0 0 12px">${total} ${total===1?'trecho marcado':'trechos marcados'} em ${aulas.length} ${aulas.length===1?'aula':'aulas'}.</p>`+
      aulas.map(key=>{const info=nome(key),lista=porAula[key];
        return `<article class="notas-aula"><h3>Notas de aula · ${escapeHtml(info.aula||key)}</h3>`+
          `<p class="notas-conta">${escapeHtml(info.area||'')} · ${lista.length} ${lista.length===1?'trecho':'trechos'}</p>`+
          lista.map(m=>`<div class="notas-item"><span class="notas-cor" data-cor="${escapeHtml(m.cor||'amarelo')}"></span>`+
            `<div class="notas-texto"><p class="notas-trecho">${escapeHtml(m.texto||'')}</p>`+
            (m.comentario?`<p class="notas-comentario">${escapeHtml(m.comentario)}</p>`:'')+
            (info.rota?`<button type="button" class="notas-ir" onclick="HIG.abrirAula('${info.rota}','${info.topico}',${info.indice})">Abrir no texto ↗</button>`:'')+`</div></div>`).join('')+
          `</article>`;}).join('')+
      `</section>`;
  }
  function exportNotes(){let lines=['# MASTER P2 — Meu caderno de revisão','',`Exportado: ${new Date().toLocaleString('pt-BR')}`,''];TOPICS.forEach(t=>t.chapters.forEach((c,i)=>{let key=t.id+'_'+i,n=preferences.notes[key],b=preferences.bookmarks[key];if(n||b){lines.push(`## ${t.title} — ${c.name}`,b?'> ★ Salvo para revisão':'',n||'_Sem anotações pessoais_','')}}));download('MASTER_P2_Caderno_Lucas_Lessa.md',lines.join('\n'),'text/markdown;charset=utf-8');toast('Caderno exportado.')}
  function download(name,content,type){const blob=new Blob([content],{type});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),1500)}
  const backupApp='MASTER_P2_Lucas_Lessa';
  const backupKeys=()=>window.MASTER_AUTH_CONFIG?.progressKeys||[STORAGE,UX_KEY,'master_p1_lucas_v4'];
  const isBackupObject=value=>!!value&&typeof value==='object'&&!Array.isArray(value);
  const backupMaps={
    [STORAGE]:['results','review','completed','caseDone','discursive','study'],
    [UX_KEY]:['notes','bookmarks','marcas','paginasEstudo','qlog','questionReview','lastLesson','pomodoro'],
    master_p1_lucas_v4:['results','review','completed','caseDone','discursive','notes'],
    master_cir_lucas_v1:['results','completed','doneAt','notes','plan'],
    master_osce_pilot_v1:['items','settings','covered','readingReviews'],
    master_study_planner_v1:['settings']
  };
  const backupLists={
    [STORAGE]:['examHistory','questionSessions'],master_p1_lucas_v4:['examHistory','questionSessions'],
    master_cir_lucas_v1:['exams','questionSessions'],master_osce_pilot_v1:['runs'],master_study_planner_v1:['plans']
  };
  function validateBackupEntries(entries){
    for(const [key,value] of entries){
      const invalid=!isBackupObject(value)
        ||(backupMaps[key]||[]).some(field=>Object.hasOwn(value,field)&&!isBackupObject(value[field]))
        ||(backupLists[key]||[]).some(field=>Object.hasOwn(value,field)&&(!Array.isArray(value[field])||!value[field].every(isBackupObject)))
        ||(Object.hasOwn(value,'results')&&!Object.values(value.results).every(isBackupObject))
        ||(value.questionSessions||[]).some(session=>typeof session.id!=='string'||!isBackupObject(session.run)||!Array.isArray(session.run.ids));
      if(invalid)throw new Error('Estrutura de progresso inválida');
    }
    return entries;
  }
  function readBackupKey(key){
    const data=JSON.parse(localStorage.getItem(key));
    return isBackupObject(data)?data:null;
  }
  function exportBackup(){
    try{
      const storage=Object.fromEntries(backupKeys().map(key=>[key,readBackupKey(key)]).filter(([,value])=>value));
      const obj={app:backupApp,version:'5',exportedAt:new Date().toISOString(),storage};
      download('MASTER_P2_Backup_Completo.json',JSON.stringify(obj,null,2),'application/json');
      toast('Backup dos módulos sincronizados exportado.');
    }catch{toast('Não foi possível ler os dados locais para exportar.');}
  }
  function backupEntries(backup){
    if(backup?.app==='MASTER_P1_Lucas_Lessa')return validateBackupEntries([['master_p1_lucas_v4',backup.state]]);
    if(backup?.app!==backupApp)throw new Error('Formato de backup incompatível');
    if(backup.version==='5'){
      if(!isBackupObject(backup.storage))throw new Error('Formato de backup incompatível');
      const entries=backupKeys().filter(key=>Object.hasOwn(backup.storage,key)).map(key=>[key,backup.storage[key]]);
      if(!entries.length)throw new Error('Nenhum módulo de progresso encontrado');
      return validateBackupEntries(entries);
    }
    if(!isBackupObject(backup.data)||!isBackupObject(backup.data.results)||!isBackupObject(backup.data.completed))throw new Error('Formato de backup incompatível');
    const entries=[[STORAGE,{...store,...backup.data}]];
    if(isBackupObject(backup.p1))entries.push(['master_p1_lucas_v4',backup.p1]);
    if(isBackupObject(backup.experience))entries.push([UX_KEY,{...preferences,...backup.experience,notes:{...preferences.notes,...backup.experience.notes},bookmarks:{...preferences.bookmarks,...backup.experience.bookmarks}}]);
    return validateBackupEntries(entries);
  }
  async function importProgress(event){
    const input=event?.target,file=input?.files?.[0];
    if(!file)return;
    const owner=window.MASTER_AUTH?.user?.()?.id;
    try{
      if(file.size>15_000_000)throw new Error('Arquivo muito grande para um backup de progresso');
      const entries=backupEntries(JSON.parse(await file.text()));
      if(!owner||window.MASTER_AUTH?.user?.()?.id!==owner)throw new Error('Entre na sua conta para restaurar o backup');
      if(!confirm('Restaurar os módulos presentes neste backup? As alterações serão sincronizadas com sua conta.'))return;
      if(!window.MASTER_AUTH?.restoreProgress?.(entries,owner))throw new Error('Aguarde a sincronização da conta para restaurar os dados');
      for(const [key] of entries)window.dispatchEvent(new CustomEvent('master-remote-merge',{detail:{key,bulkRestore:true}}));
      ui.flashDeck=[];
      closeOverlay(()=>{render();toast('Backup restaurado com sucesso.');});
    }catch(error){toast('Não foi possível importar o backup. '+error.message);}
    finally{input.value='';}
  }
  function init(){applyPrefs();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change',()=>{if(preferences.theme==='system')applyPrefs()});
    // A ampliação, a rotação do tablet e a saída automática de fullscreen não encerram o modo foco.
    // A preferência persiste no refresh e só o botão superior chama exitFocus().
    document.addEventListener('keydown',e=>{
      if(document.documentElement.classList.contains('master-auth-locked'))return;
      if(document.getElementById('hig-overlay').hidden===false){dialogKeys(e);return}
      if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch();return}
      if(e.target.closest('input,textarea,select,[contenteditable="true"]'))return;
      if(e.key==='/'){e.preventDefault();openSearch()}else if(e.key.toLowerCase()==='f'&&!e.metaKey&&!e.ctrlKey){e.preventDefault();toggleFocus()}else if(e.key==='?'&&!e.metaKey&&!e.ctrlKey){openHelp()}else if(e.key==='Escape'&&preferences.focus){/* Esc pode sair do fullscreen nativo; o foco de leitura permanece. */}
    });
  }
  function reload(resetObservation=false){preferences=load();if(resetObservation)observedLesson='';applyPrefs();}
  return {novidadeVista,questionReview,qlog,qlogSave,reload,init,afterRender,rememberLesson,abrirAula,marcas,marcasTodas,paginasEstudo,registrarPaginaEstudo,marcaAdd,marcaEdita,marcaRemove,setFocus,exitFocus,fullscreenAvailable,openSearch,searchInput,searchKeys,chooseResult,openSettings,openHelp,closeOverlay,setTheme,setFont,togglePref,toggleSidebar,toggleFocus,lessonToolbar,lessonNotes,saveNote,bookmark,viewToday,viewNotes,configureTimer,toggleTimer,resetTimer,exportNotes,exportBackup,importProgress,openLast,resumeInfo,focusTopic,dueCards,focusData,saveFocus,refreshFocus,openTimer};
})();
window.HIG=HIG;
window.addEventListener('DOMContentLoaded',HIG.init);
