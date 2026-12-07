'use strict';

// Ilustrações editoriais originais geradas por IA para o Preparatório Final.
// O atlas de ECG e radiologia usa suas próprias fontes clínicas em guia.js.
// Tema do catálogo: [arquivo, legenda, descrição acessível da cena].
const quadrosPorTema = {
  "Cirrose e complicações": ["cirrose","Ascite e descompensação","Avaliação do abdome distendido na enfermaria."],
  "Arritmias e ECG": ["arritmias","Palpitações e avaliação do ritmo","Paciente relata palpitações durante a avaliação do pulso."],
  "Síncope e convulsão": ["sincope","O relato de quem presenciou a queda","Uma testemunha reconstitui o episódio de perda de consciência."],
  "Síndrome de Guillain-Barré": ["guillain-barre","Fraqueza e pesquisa de reflexos","Avaliação do reflexo patelar com martelo de reflexos."],
  "Doença celíaca": ["doenca-celiaca","Glúten e investigação de má absorção","Trigo e pão acompanham a conversa sobre sintomas e alimentação."],
  "Emergências oncológicas": ["emergencias-onco","Febre durante o tratamento oncológico","Paciente em tratamento oncológico tem a temperatura avaliada."],
  "Lúpus e nefrite": ["nefrite","O rim na avaliação do lúpus","Avaliação de manifestações cutâneas e renais do lúpus."],
  "Miastenia": ["miastenia","Fatigabilidade ocular","Paciente com queda de uma pálpebra durante avaliação do olhar."],
  "Bradiarritmias e bloqueios AV": ["bloqueios","Pulso lento e condução atrioventricular","Avaliação do pulso de um paciente idoso e dispositivo de estimulação cardíaca."],
  "Hipertensão renovascular": ["renovascular","Investigação da hipertensão resistente","Aferição de pressão e modelo de rim com sua artéria."],
  "Hipófise e prolactina": ["hipofise-e-prolactina","Massa selar e campo visual","Avaliação do campo visual na investigação de uma alteração hipofisária."],
  "Mieloma": ["mieloma","Dor óssea persistente","Paciente com dor lombar ao lado de um modelo de vértebra."],
  "Síndrome de Cushing": ["sindrome-de-cushing","Pistas cutâneas de hipercortisolismo","Inspeção de estrias violáceas na pele."],
  "Nódulo tireoidiano": ["nodulo-tireoidiano","Avaliação de um nódulo cervical","Transdutor de ultrassom posicionado no pescoço."],
  "Esclerose múltipla": ["esclerose-multipla","Sintomas neurológicos e visão","Avaliação visual de uma paciente em investigação neurológica."],
  "Leucemia mieloide crônica": ["leucemia-mieloide-cronica","Investigação de esplenomegalia","Exame abdominal e modelo de baço na consulta hematológica."],
  "Tireoidites": ["tireoidites","Dor na região da tireoide","Paciente indica onde sente dor na região anterior do pescoço."],
  "Insuficiência adrenal": ["insuficiencia-adrenal","Hiperpigmentação das pregas palmares","Detalhe da pigmentação das pregas palmares."],
  "Câncer colorretal": ["cancer-colorretal","Investigação do cólon","Discussão de uma lesão em um modelo do cólon."],
  "Doença inflamatória intestinal": ["doenca-inflamatoria-intestinal","Inflamação intestinal e distribuição das lesões","Comparação dos padrões de acometimento intestinal em modelos didáticos."],
  "Linfomas": ["linfomas","Linfonodos e exame das cadeias cervicais","Palpação das cadeias linfonodais cervicais."],
  "Conceitos básicos em telemedicina": ["conceitos-basicos-em-telemedicina","Anamnese por videochamada","Médica conversa por vídeo com um paciente em casa."],
  "Principais infecções na Clínica Médica": ["principais-infeccoes-na-clinica-medica","Busca do foco infeccioso","Frascos de hemocultura junto à equipe que investiga uma infecção."],
  "Hipertensão arterial em situações especiais": ["hipertensao","A pressão no contexto da gestação","Aferição da pressão arterial em consulta da gestante."],
  "Diabetes em situações especiais": ["diabetes","Glicemia capilar e contexto clínico","Glicosímetro e tira de teste na avaliação da glicemia capilar."],
  "Miopatias inflamatórias": ["miopatias-inflamatorias","Fraqueza muscular proximal","Paciente tenta se levantar da cadeira durante avaliação da força."],
  "Esclerose sistêmica": ["esclerose-sistemica","Fenômeno de Raynaud e mãos","Observação da pele e da mudança de cor dos dedos."],
  "Síndrome de Sjögren": ["sindrome-de-sjogren","Secura ocular e oral","Avaliação da secura ocular durante a consulta."],
  "Síndrome antifosfolípide": ["saf","História obstétrica e trombose","Revisão da história obstétrica e representação de trombo venoso."],
  "Vasculites": ["vasculites","Púrpura no exame da pele","Inspeção de lesões purpúricas nas pernas."],
  "Insuficiência cardíaca descompensada": ["ic","Dispneia e congestão","Paciente apoiado em travesseiros durante a avaliação de congestão."],
  "Sepse e delirium no idoso": ["sepse","Mudança aguda da atenção","Familiar descreve à equipe uma alteração recente da atenção."],
  "Pneumonia e consolidação pulmonar": ["pneumonia","Tosse, febre e ausculta focal","Ausculta das bases pulmonares de um paciente com tosse."],
  "Icterícia e colestase": ["ictericia","Escleras ictéricas e colestase","Inspeção das escleras amareladas em luz natural."],
  "Injúria renal aguda e hipercalemia": ["ira","Diurese e potássio na lesão renal aguda","Equipe observa o débito urinário e confere a coleta de sangue."],
  "Doença arterial obstrutiva periférica": ["daop","Claudicação ao caminhar","Paciente interrompe a caminhada por dor na panturrilha."],
  "Pé diabético e infecção profunda": ["pe-diabetico","Sensibilidade plantar no pé diabético","Avaliação de sensibilidade e de pontos de pressão na planta do pé."],
  "Úlceras venosas, arteriais e neuropáticas": ["ulceras","Inspeção da pele e localização da úlcera","Exame de lesão próxima ao maléolo na sala de curativos."],
  "Trombose venosa profunda": ["tvp","Edema unilateral e investigação de trombose","Comparação das panturrilhas na investigação de edema unilateral."],
  "AVC, emergência hipertensiva e HAS secundária": ["avc","Déficit focal de início súbito","Avaliação da simetria facial e da sustentação dos braços."],
  "DPOC exacerbada": ["dpoc","Esforço respiratório na exacerbação","Paciente sentado com o tronco inclinado durante a avaliação respiratória."],
  "Doença renal crônica e agudização": ["drc","Acompanhamento da doença renal crônica","Exame do acesso vascular de um paciente em acompanhamento renal."],
  "ITU sistêmica e pielonefrite": ["itu","Febre e dor lombar","Localização da dor no flanco durante a consulta."],
  "Neoplasia pulmonar e derrame pleural maligno": ["pulmao","Derrame pleural no contexto oncológico","Discussão de um modelo pulmonar com nódulo e líquido pleural."],
  "Metástases ósseas e primário desconhecido": ["metastase","Dor óssea e busca do sítio primário","Paciente e médica localizam a dor em um modelo ósseo."],
  "Derrame pleural de causa a esclarecer": ["derrame","Exame dirigido da base pulmonar","Percussão da base pulmonar na investigação de líquido pleural."],
  "Tromboembolismo pulmonar": ["tep","Dispneia súbita e contexto de imobilização","Paciente com perna imobilizada relata falta de ar."],
  "Pericardite, derrame e tamponamento": ["pericardite","Dor torácica que varia com a posição","Paciente descreve dor torácica com o tronco inclinado para a frente."],
  "Síndrome coronariana aguda": ["sca","Dor torácica e avaliação imediata","Paciente com pressão no peito é avaliado junto ao eletrocardiógrafo."],
  "Hidronefrose e uropatia obstrutiva": ["hidronefrose","Suspeita de obstrução urinária","Modelo do sistema coletor dilatado durante consulta de urologia."],
  "Hepatite associada ao álcool": ["hepatite-alcool","Icterícia e história de consumo de álcool","Avaliação abdominal e investigação da história de exposição ao álcool."],
  "Câncer de próstata, retenção e dor óssea": ["prostata","Retenção urinária no contexto prostático","Modelo da bexiga e da próstata durante investigação de sintomas urinários."],
  "Neoplasia avançada e cuidados paliativos": ["paliativos","Controle de sintomas e objetivos do cuidado","Paciente, familiar e equipe conversam sobre objetivos de cuidado."],
  "Massa anexial e suspeita de neoplasia de ovário": ["ovario","Massa anexial na investigação pélvica","Modelo de pelve usado na investigação de massa anexial."],
  "Endometrite e sepse de foco pélvico": ["endometrite","Febre e dor pélvica no puerpério","Puérpera indica dor no baixo ventre durante a avaliação."],
  "Pré-diabetes e síndrome metabólica": ["prediabetes","Cintura abdominal e risco metabólico","Medida da circunferência abdominal em consulta de prevenção."],
  "Hematoma da parede abdominal e infecção secundária": ["hematoma","Inspeção de equimose na parede abdominal","Avaliação de equimose localizada na parede abdominal."],
  "Macroglobulinemia de Waldenström": ["waldenstrom","Sintomas visuais na investigação de hiperviscosidade","Investigação de queixa visual com oftalmoscópio."],
  "POCUS": ["pocus","Ultrassom à beira do leito","Avaliação com ultrassom portátil na enfermaria."],
  "Transplante de medula e outros temas hematológicos": ["transplante","Transplante de células-tronco hematopoéticas","Paciente e equipe na unidade de transplante."],
  "Doença de Crohn": ["crohn", "Acometimento segmentar", "Modelo de intestino delgado com segmentos destacados."],
  "Retocolite ulcerativa": ["retocolite", "Inflamação colônica contínua", "Médica discute a distribuição da inflamação em um modelo de cólon."],
  "Crise convulsiva": ["crise-convulsiva", "História do evento e recuperação", "A equipe escuta a testemunha ao lado do paciente em recuperação."],
  "Cetoacidose diabética": ["cetoacidose", "Cetose e acidose", "Avaliação respiratória e investigação de cetonas na urgência."],
  "Estado hiperglicêmico hiperosmolar": ["estado-hiperosmolar", "Desidratação e alteração do sensório", "Paciente idoso sonolento recebe avaliação de hidratação."],
  "Hipoglicemia": ["hipoglicemia", "Sudorese e tremor", "Paciente com sudorese durante verificação da glicemia."],
  "Compressão medular neoplásica": ["compressao-medular", "Dor vertebral e déficit motor", "Avaliação da força nas pernas junto a um modelo de coluna."],
  "Síndrome de lise tumoral": ["lise-tumoral", "Eletrólitos e função renal", "Avaliação de amostras de sangue após o início de tratamento oncológico."],
  "Hipercalcemia da malignidade": ["hipercalcemia", "Sintomas e investigação do cálcio", "Consulta de oncologia com amostra de sangue e modelo ósseo."],
  "Hiperleucocitose e leucostase": ["leucostase", "Repercussão respiratória e neurológica", "Paciente dispneico junto a um modelo de células no interior de um vaso."],
  "Endocardite infecciosa": ["endocardite", "Válvula cardíaca e hemoculturas", "Modelo valvar e frascos de hemocultura durante a investigação."],
  "Meningite bacteriana": ["meningite", "Cefaleia e desconforto cervical", "Paciente com cefaleia atendido em ambiente com pouca luz."],
  "Tireoidite pós-parto": ["tireoidite-pos-parto", "Contexto puerperal", "Mãe participa de consulta da tireoide com o bebê no colo."],
  "Úlcera arterial": ["ulcera-arterial", "Perfusão e lesão distal", "Avaliação de lesão distal e pulsos do pé."]
};

const quadrosPorId = new Map(Object.values(quadrosPorTema).map(quadro => [quadro[0], quadro]));

function quadroDoTema(nome, idHac) {
  return quadrosPorId.get(idHac) || (Object.hasOwn(quadrosPorTema, nome) ? quadrosPorTema[nome] : null);
}

function miniaturaDoTema(quadro) {
  if (!quadro) return '';
  return '<img class="topic-thumb" loading="lazy" decoding="async" width="330" height="220" alt="" src="quadros/mini/'+quadro[0]+'.webp">';
}

function figuraDoTema(quadro, area='') {
  if (!quadro) return '';
  const [arquivo, legenda, descricao] = quadro;
  return '<figure class="topic-art"><button class="topic-art-view" type="button" data-art-zoom aria-pressed="false" aria-label="Ampliar ilustração do tema">'+
    '<img src="quadros/'+arquivo+'.webp" width="750" height="500" decoding="async" loading="lazy" alt="'+esc(descricao)+'">'+
    '<span class="art-magnify">'+I('zoom')+'</span></button><figcaption>'+
    (area ? '<span class="art-area">'+esc(area)+'</span>' : '')+
    '<strong>'+esc(legenda)+'</strong><small>'+I('image')+'Ilustração de estudo</small></figcaption></figure>';
}

document.addEventListener('click', event => {
  const button = event.target.closest('button[data-art-zoom]');
  if (!button) return;
  const expanded = button.closest('figure').classList.toggle('art-expanded');
  button.setAttribute('aria-pressed', String(expanded));
  button.setAttribute('aria-label', expanded ? 'Reduzir ilustração do tema' : 'Ampliar ilustração do tema');
});

function iniciarVisualDoCatalogo() {
  let modo;
  try { modo = localStorage.getItem(window.preparatorio.key+'.visual-catalogo'); } catch {}
  document.body.dataset.catalogView = modo === 'lista' ? 'lista' : 'quadros';
}

function escolherVisualDoCatalogo(modo) {
  document.body.dataset.catalogView = modo;
  document.querySelectorAll('[data-catalog-view-button]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.catalogViewButton === modo));
  });
  try { localStorage.setItem(window.preparatorio.key+'.visual-catalogo', modo); } catch {}
}

function controleVisualDoCatalogo() {
  const atual = document.body.dataset.catalogView;
  return '<div class="catalog-view" role="group" aria-label="Apresentação do catálogo">'+
    [['quadros','grid','Quadros'],['lista','list','Lista']].map(([modo,icone,rotulo]) =>
      '<button type="button" data-catalog-view-button="'+modo+'" aria-pressed="'+(modo===atual)+'" onclick="escolherVisualDoCatalogo('+arg(modo)+')">'+I(icone)+rotulo+'</button>'
    ).join('')+'</div>';
}

function quadrosDaDisciplina(nome, temas) {
  const principal = quadroDoTema(nome);
  if (principal) return miniaturaDoTema(principal);
  const relacionados = temas.map(tema=>quadroDoTema(tema)).filter(Boolean).slice(0,2);
  if (relacionados.length) return '<span class="curriculum-art">'+relacionados.map(miniaturaDoTema).join('')+'</span>';
  if (nome === 'Prática clínica e apresentação de caso') return '<img class="topic-thumb" loading="lazy" decoding="async" src="final-pratica.webp" alt="">';
  return '';
}

function quadroNaCorrecao(nome, idHac) {
  const quadro = quadroDoTema(nome, idHac);
  if (!quadro) return '';
  return '<details class="guide-fold art-review"><summary>Ver quadro de '+esc(nome)+'</summary>'+
    figuraDoTema(quadro)+'</details>';
}

function cabecalhoDaEspecialidade(area, temas) {
  const quadros = temas.map(nome=>quadroDoTema(nome)).filter(Boolean).slice(0,3);
  if (!quadros.length) return head('Temas prioritários',area);
  return '<header class="specialty-cover"><div><h1>'+esc(area)+'</h1><p>'+
    temas.length+(temas.length===1?' tema':' temas')+' em ordem de revisão</p></div><div class="specialty-strip" aria-hidden="true">'+
    quadros.map(miniaturaDoTema).join('')+'</div></header>';
}

const comparacoesVisuais = {
  'Síncope e convulsão': [
    ['Síncope','sincope'], ['Crise convulsiva','crise-convulsiva']
  ],
  'Doença inflamatória intestinal': [
    ['Doença de Crohn','crohn'], ['Retocolite ulcerativa','retocolite']
  ],
  'Diabetes em situações especiais': [
    ['Cetoacidose diabética','cetoacidose'], ['Estado hiperglicêmico hiperosmolar','estado-hiperosmolar'], ['Hipoglicemia','hipoglicemia']
  ],
  'Emergências oncológicas': [
    ['Febre e neutropenia','emergencias-onco'], ['Compressão medular neoplásica','compressao-medular'],
    ['Síndrome de lise tumoral','lise-tumoral'], ['Hipercalcemia da malignidade','hipercalcemia'], ['Hiperleucocitose e leucostase','leucostase']
  ],
  'Principais infecções na Clínica Médica': [
    ['Pneumonia','pneumonia'], ['Pielonefrite','itu'], ['Endocardite infecciosa','endocardite'], ['Meningite bacteriana','meningite']
  ],
  'Tireoidites': [
    ['Tireoidite subaguda dolorosa','tireoidites'], ['Tireoidite pós-parto','tireoidite-pos-parto']
  ],
  'Úlceras venosas, arteriais e neuropáticas': [
    ['Úlcera venosa','ulceras'], ['Úlcera arterial','ulcera-arterial'], ['Úlcera neuropática','pe-diabetico']
  ]
};

function quadrosComparativos(nome) {
  if (!Object.hasOwn(comparacoesVisuais, nome)) return '';
  const itens = comparacoesVisuais[nome];
  return '<details class="guide-fold compare-fold"><summary>Comparar quadros clínicos ('+itens.length+')</summary>'+
    '<div class="compare-art">'+itens.map(([rotulo,id])=>figuraDoTema(quadrosPorId.get(id),rotulo)).join('')+'</div></details>';
}
