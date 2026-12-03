/* MASTER Clínica Médica II — Radar da Banca & Laboratório de Transferência.
   Exercícios autorais com fontes temáticas, sem alegar predição estatística ou gabarito oficial. */
'use strict';
const BANCA=(()=>{
 const KEY='master_clinica_banca_v7';
 let state={answers:{},rubrics:{},errors:{},current:'neuro1',stage:0,filter:'P2'};
 try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch(_e){}
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_e){}};
 const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const bookSource=id=>window.MASTER_REVIEW?.sources?.[id];
 const source=id=>{const x=bookSource(id);return x?`<a class="banca-source" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer">↗ ${esc(x.label)} (${esc(x.year||'fonte')})</a>`:''};
 const cases=[
  {id:'neuro1',topic:'neuro1',label:'Síncope × crise',period:'P2',source:'SYN',summary:'Uma única mudança nos sinais de risco altera inteiramente a conduta.',stages:[
   {title:'Etapa 1 — Apresentação clássica',patient:'Estudante desmaia em fila abafada, com náusea, sudorese, turvação visual e recuperação lúcida em segundos.',ask:'Qual hipótese e investigação básica fazem mais sentido?',o:['Epilepsia confirmada: apenas EEG','Síncope reflexa; história, exame, ortostatismo e ECG conforme avaliação','AIT: TC obrigatória em todo episódio'],a:1,why:'O gatilho, pródromo autonômico e recuperação imediata sugerem síncope reflexa. Avaliar sinais de alerta e realizar investigação inicial apropriada.'},
   {title:'Etapa 2 — A pista muda',patient:'Agora o evento ocorre DURANTE treino intenso, sem pródromo. Familiar próximo morreu subitamente aos 27 anos; ECG mostra QTc prolongado.',ask:'O que muda na classificação de risco?',o:['Risco cardiovascular alto: monitorização e investigação imediata','Continua vasovagal pela idade','Encaminhar apenas a psicologia'],a:0,why:'Exercício, ausência de pródromos, história familiar e QT longo tornam a causa arrítmica potencialmente fatal; não é síncope de baixo risco.'},
   {title:'Etapa 3 — Emergência real',patient:'Durante a avaliação surge colapso, ausência de pulso e taquicardia ventricular polimórfica no monitor.',ask:'Qual a primeira ação decisiva?',o:['EEG urgente','Cardioversão sincronizada em paciente sem pulso','RCP com desfibrilação imediata conforme ACLS'],a:2,why:'TV sem pulso = ritmo chocável; ressuscitação e desfibrilação têm prioridade sobre exames e investigação etiológica.',source:'AHA'}]},
  {id:'neuro2',topic:'neuro2',label:'Fraqueza progressiva',period:'P2',source:'GBS',summary:'LCR inicial normal não afasta doença; o dado respiratório muda a urgência.',stages:[
   {title:'Etapa 1 — Topografia',patient:'Após gastroenterite, adulto evolui em cinco dias com fraqueza proximal e distal progressiva, bilateral, com arreflexia.',ask:'Qual hipótese melhor explica o padrão?',o:['Polirradiculoneuropatia inflamatória aguda (SGB)','Esclerose múltipla típica','Acidente vascular cerebral cortical único'],a:0,why:'Progressão aguda de fraqueza simétrica e redução de reflexos favorece SGB, que pode comprometer nervos cranianos e respiração.'},
   {title:'Etapa 2 — Exame enganoso',patient:'Punção no segundo dia de sintomas: proteínas do LCR dentro da referência. A fraqueza segue progredindo.',ask:'Qual decisão é mais segura?',o:['Excluir SGB por LCR normal','Manter hipótese, complementar com eletroneuromiografia e monitorar ventilação/autonomia','Esperar 30 dias sem acompanhamento'],a:1,why:'O LCR pode ser normal precocemente. O diagnóstico não depende de dissociação albuminocitológica imediata.'},
   {title:'Etapa 3 — Mudança no risco',patient:'Paciente agora apresenta tosse débil, voz anasalada e disfagia progressiva, apesar de SpO₂ normal.',ask:'Qual prioridade clínica?',o:['Alta, pois SpO₂ normal exclui crise respiratória','Apenas repetir a punção lombar','Avaliar suporte ventilatório e via aérea urgentemente, com monitorização intensiva'],a:2,why:'Falência ventilatória neuromuscular pode anteceder hipoxemia. Sintomas bulbares exigem avaliação seriada e possível UTI.'}]},
  {id:'neuro3',topic:'neuro3',label:'Miastenia × EM',period:'P2',source:'MG',summary:'A localização da lesão separa investigação e urgência respiratória.',stages:[
   {title:'Etapa 1 — Identifique a topografia',patient:'Mulher com ptose, diplopia flutuante, fraqueza após repetição e reflexos preservados, sem alteração sensitiva.',ask:'A topografia mais provável é:',o:['Desmielinização multifocal da medula','Junção neuromuscular, sugerindo miastenia','Neuropatia sensitiva distal'],a:1,why:'Fatigabilidade com sinais oculares e sensibilidade preservada favorece miastenia gravis.'},
   {title:'Etapa 2 — Confirmação',patient:'A hipótese é forte, mas ainda há investigação etiológica e de extensão.',ask:'Qual exame complementa a investigação?',o:['Anti-AChR e testes eletrofisiológicos apropriados, além de avaliar timo conforme indicação','Somente radiografia do joelho','Teste de lactose'],a:0,why:'Anticorpos e eletrofisiologia auxiliam o diagnóstico; a investigação tímica depende do contexto.'},
   {title:'Etapa 3 — Escalada bulbar',patient:'Após infecção respiratória, surgem disfagia, voz fraca, tosse ineficaz e esforço respiratório.',ask:'O manejo imediato deve priorizar:',o:['Alta e ajuste em consulta eletiva','Exame de anticorpos antes de avaliar respiração','Segurança da via aérea, função ventilatória e suporte intensivo; terapia de resgate conforme avaliação'],a:2,why:'Crise miastênica tem risco ventilatório; monitorização e tratamento de precipitantes precedem espera por novos marcadores.'}]},
  {id:'reuma2',topic:'reuma2',label:'LES / vasculites',period:'P2',source:'LUPUSK',summary:'O órgão ameaçado muda o exame e a necessidade de intervenção.',stages:[
   {title:'Etapa 1 — Fenótipo sistêmico',patient:'Jovem com fotossensibilidade, poliartrite, leucopenia e FAN positivo.',ask:'Qual síndrome deve ser investigada?',o:['LES com possível atividade sistêmica','Gota monoarticular obrigatória','Miastenia gravis'],a:0,why:'Conjunto multissistêmico sugere LES; o FAN isolado não confirma diagnóstico, devendo integrar critérios e clínica.'},
   {title:'Etapa 2 — O rim entra no caso',patient:'Agora apresenta hematúria dismórfica, cilindros hemáticos e proteinúria crescente.',ask:'Qual prioridade?',o:['Rever em um ano','Avaliar atividade renal, proteinúria, função renal, complemento e necessidade de biópsia','Tratar como ansiedade'],a:1,why:'Sinais glomerulares em LES exigem investigação tempestiva de nefrite e definição de tratamento por classe/gravidade.'},
   {title:'Etapa 3 — Ameaça de órgão',patient:'Em outro cenário, a mesma paciente desenvolve hemoptise, anemia aguda e infiltrados alveolares difusos.',ask:'Qual mudança de hipótese e conduta?',o:['Hemorragia alveolar e síndrome pulmão-rim; avaliação urgente com suporte e investigação etiológica','Asma leve; alta com broncodilatador','Apenas endoscopia digestiva'],a:0,why:'Hemorragia pulmonar associada a glomerulonefrite pode refletir vasculite/LES grave; a ameaça de órgão requer avaliação imediata.',source:'VASC'}]},
  {id:'onco',topic:'onco',label:'Emergências onco',period:'P2',source:'FN',summary:'Primeira medida, tratamento da alteração letal e causa de fundo.',stages:[
   {title:'Etapa 1 — Reconheça o risco',patient:'Paciente em quimioterapia tem febre 38,7 °C e neutrófilos 230/mm³.',ask:'Qual classificação inicial?',o:['Infecção viral autolimitada confirmada','Neutropenia febril de alto risco até estratificação','Doença celíaca'],a:1,why:'Febre em neutropênico exige abordagem urgente de foco e antibiótico empírico conforme estabilidade e risco.'},
   {title:'Etapa 2 — Tratamento sem atraso',patient:'Após coleta de hemoculturas, o paciente permanece hipotenso. Ainda não há cultura definitiva.',ask:'O que não deve esperar?',o:['Antibioticoterapia IV adequada com cobertura antipseudomonas e medidas de sepse conforme contexto','Resultado definitivo da cultura para depois decidir','Alta com antitérmico'],a:0,why:'Colher culturas sem atrasar antibióticos em neutropenia febril de alto risco; avaliar ressuscitação e foco.',source:'SEPSIS'},
   {title:'Etapa 3 — Novo risco metabólico',patient:'Agora há potássio 6,8 mEq/L, alterações no ECG, fósforo e ácido úrico elevados após início de tratamento antitumoral.',ask:'Qual alteração define a prioridade imediata?',o:['Investigar sorologia celíaca','Observar apenas a creatinina','Tratar imediatamente a hiperpotassemia com alteração no ECG, junto ao protocolo de lise tumoral'],a:2,why:'A hiperpotassemia com repercussão elétrica é ameaça imediata; suporte, monitorização e tratamento específico de lise tumoral seguem em paralelo.',source:'TLS'}]},
  {id:'hema',topic:'hema',label:'Neoplasias hemato',period:'P2',source:'APL',summary:'O hemograma abre a hipótese; a coagulopatia pode exigir ação antes da confirmação.',stages:[
   {title:'Etapa 1 — Hemograma',patient:'Adulto com fadiga, equimoses, anemia, plaquetopenia e blastos circulantes.',ask:'Qual grupo de doença priorizar?',o:['Leucemia aguda','Osteoartrite','Hipotireoidismo isolado'],a:0,why:'Blastos periféricos e citopenias exigem investigação hematológica urgente, incluindo esfregaço, imunofenotipagem e medula.'},
   {title:'Etapa 2 — Complicação não pode esperar',patient:'Esfregaço sugere promielócitos anormais; há sangramento gengival e fibrinogênio muito baixo.',ask:'Qual conduta clínica crítica?',o:['Encerrar investigação, pois é plaquetopenia imune','Suspeitar LPA e iniciar ATRA prontamente com suporte da coagulopatia, em conjunto com hematologia','Somente transfusão de ferro oral'],a:1,why:'Leucemia promielocítica aguda é emergência hemorrágica; suspeita forte justifica início rápido de ATRA e suporte.'},
   {title:'Etapa 3 — Confirmação',patient:'A estabilização e o tratamento inicial foram iniciados. Ainda é necessário confirmar a entidade e planejar terapia.',ask:'Qual exame apoia confirmação específica?',o:['Testes moleculares/citogenéticos para rearranjo PML::RARA, sem atrasar o tratamento já indicado','Sorologia de dengue isolada','Audiometria'],a:0,why:'A confirmação molecular/citogenética define LPA, mas a abordagem urgente não deve aguardar o resultado.'}]},
  {id:'gastro',topic:'gastro',label:'DII / celíaca / CCR',period:'P2',source:'CD',summary:'Topografia de lesão, gravidade e limitações do teste mudam a resposta.',stages:[
   {title:'Etapa 1 — Fenótipo intestinal',patient:'Diarreia crônica, dor em fossa ilíaca direita, fístula perianal e lesões descontínuas no íleo/colo.',ask:'Qual hipótese principal?',o:['Retocolite ulcerativa isolada','Doença de Crohn','Doença hemorroidária'],a:1,why:'Lesões salteadas e envolvimento perianal fistulizante favorecem Crohn.'},
   {title:'Etapa 2 — Antes da imunossupressão',patient:'A diarreia piora após antibiótico recente, com febre e leucocitose.',ask:'Que dado precisa ser reavaliado antes de tratar como surto inflamatório puro?',o:['Infecção associada, inclusive C. difficile, e gravidade clínica','Solicitar só PAAF de tireoide','Descartar sempre infecção se paciente tem DII'],a:0,why:'Infecções podem mimetizar ou precipitar piora de DII e precisam ser consideradas antes de ampliar imunossupressão.',source:'UC'},
   {title:'Etapa 3 — Diagnóstico celíaco em outro cenário',patient:'Paciente com anemia ferropriva e suspeita de celíaca tem tTG-IgA negativa e IgA total muito baixa.',ask:'Qual exceção de exame é fundamental?',o:['Sorologia IgA sempre exclui doença','Usar testes apropriados baseados em IgG e avaliar biópsia conforme contexto','Solicitar ECG e ignorar intestino'],a:1,why:'Deficiência de IgA pode falsamente negativar tTG-IgA. A investigação deve considerar IgG e contexto de exposição a glúten.',source:'CEL'}]},
  {id:'reuma1',topic:'reuma1',label:'Miopatias / esclerose',period:'P2',source:'SSC',summary:'Reconheça fenótipo e complicação potencialmente reversível se tratada cedo.',stages:[
   {title:'Etapa 1 — Fenótipo',patient:'Mulher com Raynaud, esclerodactilia, telangiectasias e refluxo refratário.',ask:'Qual hipótese é mais coerente?',o:['Esclerose sistêmica','Guillain-Barré','Dermatite de contato isolada'],a:0,why:'Vasculopatia e fibrose cutânea/GI sugerem esclerose sistêmica.'},
   {title:'Etapa 2 — Novo dado decisivo',patient:'Aparecem PA 190/110 mmHg, oligúria e creatinina rapidamente crescente.',ask:'Qual prioridade terapêutica?',o:['Aguardar uma semana','Reconhecer crise renal esclerodérmica e iniciar manejo urgente baseado em IECA, com monitorização','Prescrever corticoide em alta dose isoladamente'],a:1,why:'Crise renal esclerodérmica exige tratamento rápido e monitorização intensa; IECA é eixo terapêutico específico.'},
   {title:'Etapa 3 — Exceção farmacológica',patient:'Há discussão sobre começar pulsoterapia de glicocorticoide sem indicação confirmada.',ask:'Qual informação deve entrar na decisão?',o:['Altas doses de corticoide podem aumentar o risco de crise renal; ponderar indicação e segurança','Corticoide em pulso sempre resolve a crise renal','Risco renal não depende de medicamentos'],a:0,why:'Esclerose sistêmica, sobretudo difusa, exige cautela com altas doses de glicocorticoides por associação ao risco renal.'}]},
  {id:'p1dm',topic:'p1dm',label:'DM / rim / potássio',period:'P1',source:'DM',summary:'Caso cumulativo: albuminúria e potássio mudam seleção farmacológica.',stages:[
   {title:'Etapa 1 — Fenótipo renal',patient:'DM2 com DRC albuminúrica persistente, mesmo após terapia otimizada. Potássio sérico dentro da referência.',ask:'Qual classe pode entrar na avaliação de nefroproteção, conforme critérios?',o:['Finerenona em paciente elegível, com monitorização de potássio e rim','Suplemento de potássio em qualquer caso','Antibiótico indefinido'],a:0,why:'Antagonista não esteroidal do receptor mineralocorticoide pode ser opção em DRC de DM2 selecionada, com TFG/potássio e terapia basal considerados.'},
   {title:'Etapa 2 — Dado novo',patient:'Após algum tempo, potássio sérico passa para 5,9 mEq/L.',ask:'Qual exceção muda a escolha?',o:['Manter/iniciar finerenona independentemente de K','Reavaliar e tratar hiperpotassemia; finerenona exige limites e monitorização de K','Prescrever potássio por via oral'],a:1,why:'Hiperpotassemia altera segurança do tratamento e pode contraindicar início ou exigir suspensão/ajustes do antagonista mineralocorticoide.'}]},
  {id:'p1has',topic:'p1has',label:'HAS + hipocalemia',period:'P1',source:'ALDO',summary:'Integre diagnóstico, interferentes laboratoriais e tratamento seguro.',stages:[
   {title:'Etapa 1 — Síndrome de hipertensão secundária',patient:'Hipertensão resistente associada a potássio 2,9 mEq/L e fraqueza.',ask:'Qual hipótese é importante investigar?',o:['Hiperaldosteronismo primário','Miastenia ocular exclusiva','Doença de Crohn'],a:0,why:'HAS resistente e hipocalemia sugerem excesso mineralocorticoide, sobretudo hiperaldosteronismo primário.'},
   {title:'Etapa 2 — Detalhe de laboratório',patient:'Equipe pretende avaliar aldosterona e renina. O paciente está hipocalêmico e usa múltiplos anti-hipertensivos.',ask:'Como evitar interpretação enganosa?',o:['Ignorar potássio e qualquer interferência','Corrigir hipocalemia e considerar efeito de medicamentos/condições de coleta conforme protocolo antes de interpretar','Substituir exames por radiografia de mão'],a:1,why:'Hipocalemia e fármacos podem interferir no rastreio e na interpretação da relação aldosterona/renina.'}]}
 ];
 cases.push(...(window.MASTER_DECISION_CASES||[]));
 const legacyStages=new Map();
 for(const item of cases) {
  item.stages=item.stages.map((stage,i)=>{
   const key=item.id+':'+i;
   const revision=window.MASTER_DECISION_REVISIONS?.[key];
   if(!revision)return stage;
   legacyStages.set(key,stage);
   return {...stage,...revision};
  });
 }
 const byId=Object.fromEntries(cases.map(x=>[x.id,x]));
 const stageKey=(id,index,stage)=>id+':'+index+(stage?.version?':v'+stage.version:'');
 let showPrevious=false;
 function activeStage(){
  const c=byId[state.current]||cases[0];
  const index=Math.min(Math.max(0,Number(state.stage)||0),c.stages.length-1);
  const stage=c.stages[index],key=stageKey(c.id,index);
  const previous=legacyStages.get(key);
  const hasHistory=Boolean(previous&&state.answers[key]);
  return {c,index,stage:showPrevious&&hasHistory?previous:stage,hasHistory,
   showingHistory:showPrevious&&hasHistory};
 }
 const criteria=[['Diagnóstico explícito',2,'Síndrome e hipótese mais provável, sem ambiguidade.'],['Dado discriminador',2,'Achado que separa a hipótese do principal imitador.'],['Exame e interpretação',2,'Qual exame pedir e o que se espera encontrar.'],['Conduta e segurança',2,'A primeira ação com indicação, gravidade e monitorização.'],['Exceção N3',1,'Limite, contraindicação ou fato que mudaria a escolha.'],['Justificativa causal',1,'Explique a relação fisiopatológica em uma frase.']];
 function adaptive(){const rank=window.MASTER_DEEP?.ranking||[];return rank.map(r=>{const t=window.MASTER_DATA.topics.find(x=>x.id===r.id);const idx=ACTIVE_P2_QUESTION_IDS.filter(i=>window.MASTER_QUESTIONS[i].t===r.id);const rows=idx.map(i=>store.results[i]).filter(Boolean);const correct=rows.filter(x=>x.correct).length;const coverage=Math.min(1,rows.length/Math.max(6,Math.min(10,idx.length)));const mastery=rows.length?correct/rows.length*coverage:0;const deck=FLASH_DECK.filter(x=>x.t===r.id);const due=deck.filter(flashDue).length;const until=(new Date('2026-11-26T12:00:00')-Date.now())/86400000;const urgency=(until<=14?1.3:1.12)*(1+.2*due/Math.max(1,deck.length));const weight=(9-r.order);return {id:r.id,title:t?.title||r.id,order:r.order,priority:r.priority,difficulty:r.difficulty,answered:rows.length,total:idx.length,accuracy:rows.length?Math.round(correct/rows.length*100):null,mastery:Math.round(mastery*100),score:Math.round(weight*(1-mastery)*urgency*100)/100,due};}).sort((a,b)=>b.score-a.score);}
 function adaptivePanel(){return `<section class="banca-adaptive" aria-label="Prioridade adaptativa"><div class="banca-adaptive-head"><div><span class="banca-overline">MASTER · PRIORIDADE ADAPTATIVA</span><h3>Qual é a próxima melhor matéria para estudar?</h3><p>Fórmula ilustrativa: peso do tema × lacuna registrada × urgência. Sem dados suficientes, a ordem inicial segue a matriz pedagógica do Notion.</p></div><span class="banca-scope">P2 · 8 temas</span></div><div class="banca-adaptive-rows">${adaptive().map((r,i)=>`<button type="button" onclick="openTopic('${r.id}')" class="banca-adaptive-row"><span class="banca-rank">${String(i+1).padStart(2,'0')}</span><span class="banca-adaptive-main"><b>${esc(r.title)}</b><small>${r.answered}/${r.total} respondidas · ${r.accuracy===null?'domínio não medido':r.accuracy+'% de acerto no material respondido'} · ${r.due} cartões para revisão</small></span><span class="banca-adaptive-weight">${r.score.toFixed(1)}<small>índice</small></span><span aria-hidden="true">↗</span></button>`).join('')}</div><p class="banca-footnote">O índice organiza sua revisão; não é nota oficial, predição da banca nem validação de competência clínica. Refaça erros em 48–72 h e confirme retenção no D+7.</p></section>`;}
 function dashboard(){const attempted=Object.keys(state.answers).length;return `<section class="banca-hero" aria-labelledby="banca-hero-title"><div><span class="banca-overline">NOVO · ENGENHARIA REVERSA 2026.2</span><h2 id="banca-hero-title">A banca mudou. <em>Seu treino também.</em></h2><p>Casos com pistas que mudam, respostas com vários componentes e prioridade da primeira conduta. Evidência direta, relato retrospectivo e simulação autoral são identificados separadamente.</p><div class="banca-mini-kpis"><span><b>80</b> questões P2</span><span><b>15 / 45 / 40</b> N1 · N2 · N3</span><span><b>${attempted}</b> decisões treinadas</span></div><div class="btn-row"><button class="btn primary" onclick="navigate('banca')">Explorar Radar e Casos Mutantes →</button><button class="btn secondary" onclick="navigate('reverse')">Metodologia e fontes</button></div></div><div class="banca-visual" aria-hidden="true"><span class="banca-visual-label">PISTA CLÍNICA</span><strong>01 <i>→</i> 02 <i>→</i> 03</strong><span>Síndrome · Discriminador · Conduta</span><div class="banca-visual-bars"><b></b><b></b><b></b></div><small>Treino de transferência N3</small></div></section>`;}
 function provenance(){return `<section class="banca-provenance"><h3>De onde saiu esta estratégia?</h3><div class="banca-source-grid"><article><span class="banca-tag direct">EVIDÊNCIA DIRETA</span><h4>Compilação anotada da P1 recente</h4><p>Casos reais/reconstruídos da P1 evidenciam comandos com dois ou mais componentes. Respostas anotadas não são tratadas como gabarito oficial.</p></article><article><span class="banca-tag historical">RELATO HISTÓRICO</span><h4>Estratégias P1 · turmas 58–61</h4><p>Análise retrospectiva do Notion; PDFs integrais das quatro turmas não foram localizados no Drive acessível nesta auditoria.</p><a href="https://app.notion.com/p/3d977b5ddf6a818798affe3b55f9bc95" target="_blank" rel="noopener noreferrer">Abrir análise P1 ↗</a></article><article><span class="banca-tag simulation">SIMULAÇÃO AUTORAL</span><h4>MASTER v7 · casos mutantes</h4><p>Os exercícios abaixo são inéditos; treinam a lógica clínica da banca sem alegar que são questões passadas ou previsões de prova.</p><a href="https://app.notion.com/p/3f277b5ddf6a817996cdd3b399d1ff1b" target="_blank" rel="noopener noreferrer">Abrir estratégia P2 ↗</a></article></div></section>`;}
 function chooseCase(id){
  if(!byId[id])return;
  state.current=id;state.stage=0;showPrevious=false;save();refresh();
 }
 function chooseFilter(value){
  const chosen=cases.find(c=>c.period===value);
  if(!chosen)return;
  state.filter=value;chooseCase(chosen.id);
 }
 function togglePrevious(){
  if(!activeStage().hasHistory)return;
  showPrevious=!showPrevious;refresh();
  document.querySelector('.banca-version-toggle')?.focus();
 }
 function answer(index){
  const {c,index:step,stage,showingHistory}=activeStage();
  const key=stageKey(c.id,step,stage);
  if(showingHistory||!Number.isInteger(index)||index<0||index>=stage.o.length||state.answers[key])return;
  const correct=index===stage.a;
  window.MasterActivity?.track('question_answer','decisionlab:'+key,{correct});
  state.answers[key]={picked:index,correct,at:new Date().toISOString()};
  save();refresh();
  document.querySelector('.banca-explain b')?.focus();
 }
 function nextStage(){
  const {c,index,stage}=activeStage();
  if(!state.answers[stageKey(c.id,index,stage)])return;
  showPrevious=false;
  if(index<c.stages.length-1){state.stage=index+1;save();refresh();return;}
  const group=cases.filter(x=>x.period===state.filter);
  const i=group.findIndex(x=>x.id===c.id);
  chooseCase(group[(i+1)%group.length]?.id||c.id);
 }
 function resetStage(){
  const {c,index,stage,showingHistory}=activeStage();
  if(showingHistory)return;
  delete state.answers[stageKey(c.id,index,stage)];
  save();refresh();
 }
 function stageOptions(stage,answer){
  return stage.o.map((option,i)=>{
   const stateClass=answer?(i===stage.a?'right':'wrong'):'';
   const verdict=answer?`<small class="banca-answer-verdict">${i===stage.a?'Correta':'Incorreta'}${i===answer.picked?' · Sua escolha':''}</small>`:'';
   const comment=answer&&stage.explanations?.[i]?`<p class="banca-alternative-comment">${esc(stage.explanations[i])}</p>`:'';
   return `<div><button type="button" class="banca-answer ${stateClass}" ${answer?'disabled':''} onclick="BANCA.answer(${i})"><span class="banca-answer-letter">${'ABC'[i]}</span><span>${esc(option)}${verdict}</span></button>${comment}</div>`;
  }).join('');
 }
 function lab(){
  const {c,index,stage,hasHistory,showingHistory}=activeStage();
  const answer=state.answers[stageKey(c.id,index,stage)];
  const filterButtons=['P2','P1'].map((period,i)=>`<button class="banca-filter ${state.filter===period?'selected':''}" onclick="BANCA.chooseFilter('${period}')">${i?'P1 · cumulativa':'P2 · principal'}</button>`).join('');
  const tabs=cases.filter(x=>x.period===state.filter).map(x=>`<button type="button" onclick="BANCA.chooseCase('${x.id}')" class="banca-case-tab ${x.id===c.id?'selected':''}"><span>${x.id===c.id?'◉':'○'}</span><strong>${esc(x.label)}</strong><small>${x.stages.filter((s,i)=>state.answers[stageKey(x.id,i,s)]).length}/${x.stages.length}</small></button>`).join('');
  const historyButton=hasHistory?`<button type="button" class="btn secondary banca-version-toggle" onclick="BANCA.togglePrevious()">${showingHistory?'Voltar à etapa atualizada':'Ver minha resposta anterior'}</button>`:'';
  const reference=stage.sourceUrl?`<a class="banca-source" href="${esc(stage.sourceUrl)}" target="_blank" rel="noopener noreferrer">↗ Abrir referência desta decisão</a>`:source(stage.source||c.source);
  const feedback=answer?`<div class="banca-explain ${answer.correct?'':'needs-review'}"><b tabindex="-1">${answer.correct?'✓ Decisão adequada':'↻ Atenção ao dado discriminador'}</b><p>${esc(stage.why)}</p>${reference}</div>
    <div class="btn-row"><button class="btn primary" onclick="BANCA.nextStage()">${index+1===c.stages.length?'Próximo caso →':'O paciente mudou →'}</button>${showingHistory?'':'<button class="btn secondary" onclick="BANCA.resetStage()">Refazer esta decisão</button>'}</div>`:
    '<p class="banca-hint">Responda para ver a correção e avançar.</p>';
  return `<section class="banca-lab" id="banca-lab" aria-label="Casos que mudam com os novos dados">
    <div class="banca-lab-top"><div><span class="banca-overline">DECISION LAB · CASOS MUTANTES</span><h2>Decision Lab <em>— a mesma pista não vale para sempre.</em></h2>
      <p>${cases.filter(x=>x.period==='P2').length} casos P2 e ${cases.filter(x=>x.period==='P1').length} casos P1, com decisões em sequência. Um dado novo exige refazer hipótese, investigação ou conduta.</p></div>
      <span class="banca-case-progress">${Object.keys(state.answers).filter(key=>!legacyStages.has(key)).length} decisões registradas</span>
    </div><div class="banca-filters">${filterButtons}</div>
    <div class="banca-case-grid"><nav class="banca-case-list" aria-label="Selecionar caso">${tabs}</nav>
      <div class="banca-case-active">
       <div class="banca-case-stage"><span>${c.period} · ${esc(c.label)}${showingHistory?' · VERSÃO ANTERIOR':''}</span><span>Etapa ${index+1} de ${c.stages.length}</span></div>
       <div class="banca-sequence" aria-label="Etapas do caso">${c.stages.map((_,i)=>`<span class="${i===index?'current':i<index?'passed':''}" title="Etapa ${i+1}"></span>`).join('')}</div>
       <h3>${esc(stage.title)}</h3><div class="banca-case-patient"><b>EVOLUÇÃO DO PACIENTE</b><p>${esc(stage.patient)}</p></div>
       ${historyButton}<p class="banca-case-question">${esc(stage.ask)}</p><div class="banca-case-options">${stageOptions(stage,answer)}</div>${feedback}
      </div>
    </div><div class="banca-lab-bottom"><b>O que está sendo avaliado:</b> hipótese → dado discriminador → exame → primeira conduta → contraindicação.</div>
   </section>`;
 }
 function refresh(){const root=document.getElementById('banca-lab-root');if(root){const nav=root.querySelector('.banca-case-list'),top=nav?.scrollTop||0,left=nav?.scrollLeft||0;root.innerHTML=lab();window.MasterActivity?.setContext('decisionlab:'+state.current,'case_open');window.MasterActivity?.afterRender();const next=root.querySelector('.banca-case-list');if(next){next.scrollTop=top;next.scrollLeft=left;}}else if(typeof render==='function')render();}
 function rubric(key){const values=state.rubrics[key]||[];const earned=criteria.reduce((n,x,i)=>n+(values[i]?x[1]:0),0);return `<section class="banca-rubric" aria-label="Autoavaliação discursiva por componentes"><div class="banca-rubric-head"><div><span class="banca-overline">ESPELHO DA BANCA · PROPOSTA FORMATIVA</span><h3>A resposta está realmente completa?</h3><p>Compare com o espelho antes de marcar. Uma frase bonita não compensa a ausência de um componente pedido.</p></div><div class="banca-rubric-score"><strong>${earned}<small>/10</small></strong><span>autoavaliação</span></div></div><div class="banca-rubric-items">${criteria.map(([title,points,desc],i)=>`<label class="banca-rubric-item ${values[i]?'checked':''}"><input type="checkbox" onchange="BANCA.setRubric('${esc(key)}',${i},this.checked)" ${values[i]?'checked':''}><span><b>${esc(title)}</b><small>${esc(desc)}</small></span><em>+${points}</em></label>`).join('')}</div><p class="banca-footnote">Pontuação exclusivamente autoatribuída (não é correção docente nem nota oficial). Se faltar exame, via ou justificativa solicitados, deixe o componente desmarcado.</p></section>`;}
 function setRubric(key,i,value){if(i<0||i>=criteria.length)return;const a=state.rubrics[key]||Array(criteria.length).fill(false);a[i]=Boolean(value);state.rubrics[key]=a;save();const box=document.querySelector('.banca-rubric');if(box)box.outerHTML=rubric(key)}
 const errorTypes=[['knowledge','Não sabia'],['concept','Confundi conceitos'],['algorithm','Errei o algoritmo'],['reading','Li mal o enunciado']];
 function errorWidget(qi,wrong){return `<div class="banca-error"><p><b>Por que ${wrong?'errou':'quase poderia errar'}?</b> Registrar o motivo orienta a revisão em 48–72 horas.</p><div class="banca-error-actions">${errorTypes.map(([id,label])=>`<button type="button" class="banca-error-btn ${state.errors[qi]?.type===id?'chosen':''}" onclick="BANCA.logError(${qi},'${id}')">${label}</button>`).join('')}</div>${state.errors[qi]?`<small>Registrado. Refaça este conceito em 48–72 h; confira retenção no D+7.</small>`:''}</div>`;}
 function logError(qi,type){if(!errorTypes.some(x=>x[0]===type))return;state.errors[qi]={type,at:new Date().toISOString()};save();if(typeof render==='function')render();}
 function errorSummary(){const errs=Object.values(state.errors),due=errs.filter(e=>Date.now()>=new Date(e.at).getTime()+48*3600000).length;return `<div class="banca-error-summary"><b>${errs.length} erros/classificações registrados</b><span>${due} para reteste após 48 h · conferir no caderno o que mudou na resposta</span></div>`;}
 function page(){return header('ENGENHARIA REVERSA · 2026.2','A decisão certa <em>quando o caso muda.</em>','Simulação autoral N1/N2/N3 baseada nos padrões documentados da P1, com prioridade didática da P2.')+provenance()+adaptivePanel()+errorSummary()+`<div id="banca-lab-root">${lab()}</div>`+`<div class="banca-outro"><div><span class="banca-overline">PROTOCOLO DE PREPARAÇÃO</span><h2>Critério MASTER de consolidação</h2><p>≥85–90% em questões mistas, cinco discursivas completas, três casos orais e recuperação D+7. Objetivos pedagógicos do Notion, não critério oficial da cadeira.</p></div><div class="btn-row"><button class="btn primary" onclick="navigate('discursive')">Treinar discursivas</button><button class="btn secondary" onclick="navigate('oral')">Prova oral</button><button class="btn secondary" onclick="navigate('qb-p2-exam')">Simulado de 20 questões</button></div></div>`;}
 function reload(){showPrevious=false;state={answers:{},rubrics:{},errors:{},current:'neuro1',stage:0,filter:'P2'};try{state={...state,...JSON.parse(localStorage.getItem(KEY)||'{}')}}catch{}}
 return {reload,dashboard,page,adaptivePanel,provenance,lab,chooseCase,chooseFilter,answer,nextStage,resetStage,togglePrevious,rubric,setRubric,errorWidget,logError,errorSummary,refresh,cases,criteria,adaptive};
})();
window.BANCA=BANCA;
