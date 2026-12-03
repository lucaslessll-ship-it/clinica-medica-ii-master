/* Original learning scenarios derived from the existing curriculum. The source IDs
   refer to the site's thematic bibliography, not independently rechecked protocols.
   No drug doses or real patient records are introduced. Legacy case IDs are unchanged. */
window.MASTER_DECISION_CASES=(()=>{
  const step=(title,patient,ask,o,a,why)=>({title,patient,ask,o,a,why});
  return [
    {id:'dl-status',topic:'neuro1',label:'Crise prolongada: sequência',period:'P2',source:'AES',summary:'O tempo e a resposta ao tratamento mudam a próxima intervenção.',stages:[
      step('Etapa 1 — Relógio clínico','Adulto apresenta crise tônico-clônica contínua há seis minutos. A equipe está ao lado do paciente.','Qual é a prioridade?',[
        'Aguardar EEG para demonstrar atividade epiléptica antes de tratar',
        'Proteger ABC, verificar glicemia e tratar estado de mal com primeira linha adequada em paralelo',
        'Encaminhar para consulta ambulatorial após observar mais meia hora'
      ],1,'A duração torna o quadro uma emergência. ABC, avaliação metabólica e benzodiazepínico conforme protocolo não devem esperar EEG; observação prolongada adia tratamento tempo-dependente.'),
      step('Etapa 2 — Primeira linha já feita','A crise persiste apesar da primeira linha adequadamente administrada. A ventilação está sendo monitorada.','Qual mudança é necessária?',[
        'Escalar para um fármaco de segunda linha conforme contraindicações e protocolo',
        'Repetir indefinidamente a mesma intervenção, sem reavaliar a via aérea',
        'Iniciar apenas antiepiléptico oral de manutenção e aguardar'
      ],0,'Persistência após primeira linha exige escalonamento e reavaliação contínua. Repetições sem estratégia atrasam controle e podem agravar depressão respiratória; manutenção oral não substitui tratamento agudo.'),
      step('Etapa 3 — Movimentos cessaram, consciência não','Após o tratamento, cessam os abalos, mas não há recuperação como esperado e persistem alterações de consciência.','Qual raciocínio é mais seguro?',[
        'A ausência de movimentos garante fim da atividade epiléptica',
        'Dar alta porque já não há crise visível',
        'Reavaliar causas e efeitos de medicações, considerar estado não convulsivo e obter EEG em ambiente apropriado'
      ],2,'O exame motor não exclui atividade elétrica persistente. EEG e investigação do estado mental são necessários no contexto; alta ou certeza de resolução com base apenas no fim dos abalos são prematuras.')
    ]},
    {id:'dl-variantes-sgb',topic:'neuro2',label:'Ataxia, olhos e consciência',period:'P2',source:'GBS',summary:'Uma alteração de consciência muda a localização e os diferenciais.',stages:[
      step('Etapa 1 — A tríade','Adulto após infecção apresenta oftalmoplegia, ataxia e arreflexia, com consciência preservada.','Qual hipótese integra melhor os achados?',[
        'Variante de Miller Fisher no espectro de SGB',
        'Miastenia ocular explica obrigatoriamente arreflexia e ataxia',
        'Esclerose múltipla confirmada apenas pela diplopia'
      ],0,'A tríade favorece Miller Fisher. Diplopia isolada não basta para EM, e ataxia/arreflexia não são explicadas pela topografia de uma miastenia ocular pura.'),
      step('Etapa 2 — Um sinal central','Em outro cenário, além de oftalmoplegia e ataxia, há sonolência e sinais piramidais.','Como reformular a hipótese?',[
        'Insistir em Miller Fisher puro, porque consciência não localiza lesão',
        'Considerar Bickerstaff e excluir causas de tronco/encefalopatia conforme apresentação',
        'Atribuir automaticamente os achados a ansiedade'
      ],1,'Consciência e sinais piramidais acrescentam envolvimento central. Bickerstaff entra no espectro, mas AVC de tronco e outras causas precisam ser considerados; não basta repetir o rótulo periférico.'),
      step('Etapa 3 — Sorologia negativa','O anti-GQ1b vem negativo, mas a síndrome clínica persiste.','O resultado permite encerrar a investigação?',[
        'Sim, o anticorpo negativo exclui todo o espectro',
        'Sim, desde que a saturação esteja normal',
        'Não; integrar evolução, exame, testes complementares e vigilância respiratória/autonômica'
      ],2,'O marcador não é perfeitamente sensível. A saturação também não exclui risco ventilatório neuromuscular; o acompanhamento clínico e os diferenciais permanecem necessários.')
    ]},
    {id:'dl-em-infeccao',topic:'neuro3',label:'EM: surto ou pseudossurto?',period:'P2',source:'MS',summary:'Febre e infecção podem recrudescer sintomas antigos sem definir um novo surto.',stages:[
      step('Etapa 1 — Piora durante febre','Pessoa com EM e déficit antigo apresenta piora do mesmo déficit durante febre e disúria.','Qual avaliação deve preceder pulsoterapia automática?',[
        'Presumir falha da terapia de base só pela piora transitória',
        'Ignorar febre e tratar todo sintoma como novo surto',
        'Investigar infecção, examinar neurologicamente e distinguir pseudossurto de nova atividade'
      ],2,'Infecção e temperatura podem agravar sintomas antigos. Isso exige investigação do gatilho e do exame; não confirma novo surto ou falha do tratamento de base por si só.'),
      step('Etapa 2 — O gatilho foi tratado','Após resolução do quadro infeccioso, surge novo déficit focal persistente, distinto do padrão antigo.','Qual próximo passo?',[
        'Reavaliar possível surto e necessidade de investigação e tratamento especializado',
        'Excluir surto para sempre, pois houve infecção antes',
        'Aumentar por conta própria o corticoide de manutenção'
      ],0,'Um déficit novo persistente pede reavaliação; o episódio infeccioso anterior não encerra o diagnóstico. A decisão sobre corticoide e tratamento modificador exige caracterização, não autoadministração.'),
      step('Etapa 3 — Impacto funcional','O novo déficit limita marcha e autocuidado, e a avaliação afasta um gatilho infeccioso ativo.','Qual fundamento orienta o manejo?',[
        'Apenas o número de lesões antigas, sem avaliar a função atual',
        'Gravidade, impacto funcional, diagnóstico do episódio e riscos individuais do tratamento',
        'O desejo de usar sempre a mesma via de medicação em todos os episódios'
      ],1,'A decisão integra impacto clínico e segurança. Lesões antigas ou preferência por uma via não substituem a avaliação do episódio e das comorbidades.')
    ]},
    {id:'dl-saaf',topic:'reuma2',label:'Trombose e anticorpos',period:'P2',source:'APS',summary:'Persistência laboratorial e perfil de risco mudam a interpretação e a escolha terapêutica.',stages:[
      step('Etapa 1 — Um teste isolado','Paciente teve trombose e um anticorpo antifosfolípide positivo durante doença aguda.','O que essa informação permite concluir?',[
        'Qualquer positividade isolada confirma definitivamente SAAF',
        'Há hipótese a investigar; integrar evento clínico, teste e persistência conforme critérios',
        'É preciso suspender todo tratamento da trombose até repetir exames'
      ],1,'Um teste isolado pode ser transitório. A investigação de SAAF considera contexto e persistência; isso não autoriza atrasar o manejo de uma trombose aguda.'),
      step('Etapa 2 — Persistência e alto risco','Os anticorpos permanecem positivos no intervalo apropriado e a avaliação identifica perfil de alto risco.','Qual cuidado muda a escolha de anticoagulante?',[
        'Não presumir equivalência entre anticoagulante direto e varfarina nesse perfil',
        'Escolher qualquer anticoagulante apenas pela comodidade, pois todos são equivalentes na SAAF',
        'Substituir anticoagulação indicada por antiplaquetário sem analisar o evento'
      ],0,'Na SAAF trombótica de alto risco, a escolha não pode ser extrapolada de FA comum. Perfil, evento e contraindicações precisam ser discutidos; comodidade isolada ou troca por antiplaquetário não resolvem essa decisão.'),
      step('Etapa 3 — Gravidez planejada','A paciente informa intenção de engravidar durante tratamento.','O que muda no plano?',[
        'Nenhuma revisão é necessária porque o diagnóstico já foi definido',
        'Interromper toda prevenção por conta própria ao suspeitar de gravidez',
        'Planejar manejo obstétrico/hematológico e rever segurança dos fármacos antes da gestação'
      ],2,'Gestação altera riscos e escolhas. Planejamento especializado reduz interrupções e exposições inadequadas; nem manutenção automática nem abandono de tratamento são respostas seguras.')
    ]},
    {id:'dl-miosite-pulmao',topic:'reuma1',label:'Miopatia: o pulmão muda tudo',period:'P2',source:'MYOSITIS',summary:'A creatinoquinase isolada não mede todo o risco de doença sistêmica.',stages:[
      step('Etapa 1 — Fraqueza objetiva','Pessoa com dificuldade progressiva para levantar da cadeira tem fraqueza proximal ao exame e lesões cutâneas sugestivas.','Qual investigação melhor organiza o caso?',[
        'Síndrome miopática, confirmação de lesão muscular e avaliação de acometimento sistêmico',
        'Rotular como fadiga sem testar força porque não há dor intensa',
        'Solicitar apenas marcador tumoral para definir toda a doença'
      ],0,'Fraqueza demonstrada exige localização e investigação muscular/sistêmica. Ausência de dor não elimina miopatia; marcador tumoral isolado não substitui a avaliação.'),
      step('Etapa 2 — Dispneia progressiva','Surgem tosse e dispneia em progressão, embora a CK esteja pouco elevada.','Qual interpretação é apropriada?',[
        'CK baixa exclui doença pulmonar ligada à miosite',
        'Priorizar apenas reabilitação e adiar avaliação respiratória',
        'Investigar doença intersticial e gravidade respiratória; CK não exclui fenótipo de alto risco'
      ],2,'Alguns fenótipos têm acometimento pulmonar importante com pouca elevação muscular. Exames de tórax e função/gravidade respiratória respondem a outra pergunta, que a CK não resolve.'),
      step('Etapa 3 — Disfagia','A paciente passa a engasgar e relata dificuldade para eliminar secreções.','Qual prioridade deve entrar no plano?',[
        'Aumentar o treino físico antes de avaliar deglutição',
        'Avaliar segurança de deglutição/via aérea, aspiração e necessidade de cuidado hospitalar',
        'Considerar o sintoma irrelevante para doença muscular'
      ],1,'Disfagia e secreções acrescentam risco de aspiração e comprometimento bulbar. A avaliação de segurança precede reabilitação indiscriminada ou espera ambulatorial.')
    ]},
    {id:'dl-sjogren',topic:'reuma1',label:'Sjögren: sicca ou alerta?',period:'P2',source:'SJOG',summary:'Tratamento de secura e investigação de doença sistêmica não são a mesma decisão.',stages:[
      step('Etapa 1 — Sintomas de secura','Adulto apresenta boca e olhos secos, com uso de medicações potencialmente ressecantes.','Qual primeiro raciocínio?',[
        'Diagnosticar Sjögren por um sintoma e iniciar imunossupressão sistêmica',
        'Rever medicamentos, investigar causas e avaliar objetivamente o quadro sicca',
        'Excluir doença porque o sintoma também pode ser medicamentoso'
      ],1,'Sintomas de secura têm diagnósticos diferenciais. Revisão e avaliação objetiva evitam tanto sobrediagnóstico quanto descarte automático da doença autoimune.'),
      step('Etapa 2 — Sintoma isolado confirmado','A avaliação encontra Sjögren com secura, sem manifestação ameaçadora de órgão identificada.','Qual princípio terapêutico é coerente?',[
        'Priorizar medidas locais/sintomáticas e prevenção de dano, ajustadas à avaliação',
        'Indicar sempre pulsoterapia porque a etiologia é autoimune',
        'Dispensar acompanhamento odontológico e ocular quando há tratamento sistêmico'
      ],0,'O manejo de sicca não se equipara ao de doença sistêmica grave. Medidas locais e prevenção ocular/oral permanecem centrais; autoimunidade não é indicação universal de pulsoterapia.'),
      step('Etapa 3 — Aumento glandular persistente','Meses depois há aumento persistente e assimétrico de parótida, linfonodos e perda de peso.','Qual mudança é necessária?',[
        'Renovar apenas tratamento de secura por ser manifestação habitual',
        'Concluir linfoma sem obter investigação',
        'Investigar complicação linfoproliferativa e outras causas, com avaliação especializada e tecido quando indicado'
      ],2,'O padrão é sinal de alerta, não prova isolada de linfoma. Exige investigação dirigida; atribuí-lo automaticamente à sicca também pode atrasar um diagnóstico relevante.')
    ]},
    {id:'dl-colite-grave',topic:'gastro',label:'Colite: gravidade e infecção',period:'P2',source:'UC',summary:'O diagnóstico prévio não dispensa pesquisar gatilhos e complicações.',stages:[
      step('Etapa 1 — Atividade importante','Paciente com retocolite apresenta evacuações sanguinolentas frequentes, taquicardia e prostração.','Qual decisão deve vir antes de uma simples renovação de receita?',[
        'Avaliar gravidade, hidratação, repercussão sistêmica e local de cuidado',
        'Classificar como doença leve apenas por já existir diagnóstico',
        'Recomendar antidiarreico de rotina sem avaliar complicações'
      ],0,'Atividade com repercussão sistêmica exige estratificação e pode necessitar internação. Diagnóstico antigo não define gravidade atual, e suprimir motilidade sem avaliação pode ser inadequado.'),
      step('Etapa 2 — Antibiótico recente','A piora seguiu uso de antibiótico e há febre.','O que deve ser incorporado à investigação?',[
        'A hipótese de DII elimina qualquer infecção associada',
        'Infecção, inclusive C. difficile, além de atividade inflamatória',
        'Apenas sorologia celíaca, porque explica automaticamente a febre'
      ],1,'Infecção pode mimetizar ou agravar o quadro. Ela não é excluída pelo diagnóstico de retocolite, e investigar apenas outra doença crônica ignora um gatilho tratável.'),
      step('Etapa 3 — Abdome distendido','Surgem distensão acentuada, dor e piora sistêmica.','Qual resposta é mais segura?',[
        'Manter manejo ambulatorial sem novo exame',
        'Solicitar colonoscopia completa eletiva como única providência',
        'Avaliar urgentemente complicações como dilatação tóxica/perfuração e acionar cuidado hospitalar multidisciplinar'
      ],2,'Distensão e toxicidade mudam o risco. Complicações requerem avaliação urgente, imagem e discussão especializada; exame endoscópico completo indiscriminado ou espera eletiva não substituem essa avaliação.')
    ]},
    {id:'dl-celiaca-teste',topic:'gastro',label:'Celíaca: teste fora do contexto',period:'P2',source:'CEL',summary:'Exposição ao glúten e imunoglobulinas influenciam a interpretação do exame.',stages:[
      step('Etapa 1 — Dieta antes do teste','Pessoa com diarreia e anemia iniciou dieta sem glúten por conta própria semanas antes da investigação. A sorologia é negativa.','Qual limite precisa ser reconhecido?',[
        'Sorologia negativa sempre exclui celíaca, independentemente da dieta',
        'Menor exposição ao glúten pode reduzir a sensibilidade dos testes; revisar condições da investigação',
        'Melhora com dieta confirma definitivamente o diagnóstico'
      ],1,'Dieta pode alterar testes, e melhora sintomática não é específica. É preciso reconstruir exposição e investigação; não concluir exclusão ou confirmação por um dado isolado.'),
      step('Etapa 2 — Deficiência de IgA','Outra pessoa tem suspeita clínica, tTG-IgA negativa e IgA total muito baixa.','Qual estratégia faz sentido?',[
        'Repetir indefinidamente apenas o mesmo teste IgA',
        'Desconsiderar a anemia porque a sorologia veio negativa',
        'Considerar testes baseados em IgG e avaliação endoscópica/biópsia conforme contexto'
      ],2,'A deficiência de IgA limita a sorologia dessa classe. A estratégia precisa se adaptar à imunoglobulina e ao risco clínico, sem abandonar a investigação de anemia.'),
      step('Etapa 3 — Planejar nova avaliação','A investigação continua inconclusiva após restrição dietética prévia.','Como conduzir o próximo passo?',[
        'Planejar avaliação especializada, exposição/testes quando apropriados e discutir limites e segurança',
        'Recomendar desafio de glúten universal por conta própria, sem avaliar o caso',
        'Registrar diagnóstico definitivo apenas para encerrar a investigação'
      ],0,'A confirmação deve ser planejada no contexto individual. Não há desafio universal para autoadministração, e conveniência administrativa não substitui critérios diagnósticos.')
    ]},
    {id:'dl-ccr-anemia',topic:'gastro',label:'Anemia e mudança intestinal',period:'P2',source:'CRC',summary:'Investigar sintomas é diferente de aplicar rastreamento a pessoa assintomática.',stages:[
      step('Etapa 1 — Sinal de alarme','Adulto mais velho tem anemia ferropriva nova, perda de peso e mudança persistente do hábito intestinal.','Qual enquadramento é adequado?',[
        'Investigação diagnóstica de sinais de alarme, incluindo avaliação colorretal',
        'Apenas aguardar a idade da próxima rodada de rastreamento',
        'Atribuir anemia a hemorroidas sem confirmar a causa'
      ],0,'Sinais de alarme exigem investigação diagnóstica. Calendário de rastreamento de assintomáticos e uma causa presumida de sangramento não explicam automaticamente o quadro.'),
      step('Etapa 2 — Sangue oculto negativo','Um teste fecal veio negativo, mas os sintomas persistem.','Como interpretar?',[
        'O teste negativo encerra toda investigação de anemia',
        'O resultado isolado não elimina indicação de investigação diagnóstica no contexto de risco',
        'É possível afirmar ausência de neoplasia sem examinar o paciente'
      ],1,'Um teste de triagem negativo não substitui avaliação de sinais de alarme. A decisão depende da hipótese e do risco pré-teste, não apenas do resultado isolado.'),
      step('Etapa 3 — Lesão identificada','A investigação encontra lesão colorretal suspeita.','Qual passo organiza a decisão terapêutica?',[
        'Começar o mesmo esquema de quimioterapia de qualquer tumor',
        'Prescrever apenas ferro e considerar a hipótese resolvida',
        'Confirmar histologia, avaliar extensão e discutir tratamento conforme estadiamento e condição clínica'
      ],2,'Identificar uma lesão inicia confirmação e estadiamento. A terapia depende de localização, extensão e características; reposição de ferro não trata a causa por si só.')
    ]},
    {id:'dl-linfoma',topic:'hema',label:'Linfonodo: obter o diagnóstico',period:'P2',source:'LYM',summary:'A qualidade da amostra muda o que se pode concluir sobre o subtipo.',stages:[
      step('Etapa 1 — Linfonodo persistente','Adulto apresenta linfonodomegalia persistente, sudorese noturna e perda ponderal.','O que é apropriado?',[
        'Definir imediatamente um subtipo de linfoma só pelos sintomas',
        'Investigar causas infecciosas, inflamatórias e neoplásicas, com avaliação dirigida e necessidade de tecido',
        'Ignorar a evolução por ausência de dor no linfonodo'
      ],1,'O conjunto merece investigação, mas não é específico. Ausência de dor não afasta doença relevante e sintomas sistêmicos não definem histologia.'),
      step('Etapa 2 — Material insuficiente','Uma punção citológica sugere proliferação linfoide, mas não permite classificar o processo.','Qual limite deve ser reconhecido?',[
        'Amostra adequada, muitas vezes com arquitetura e estudos complementares, é necessária para classificação',
        'Citologia inespecífica basta para todo esquema de linfoma',
        'Repetir apenas hemograma substitui a necessidade de tecido'
      ],0,'Arquitetura, imunofenótipo e outros estudos podem ser decisivos. Um resultado sugestivo, porém insuficiente, não sustenta automaticamente escolha de tratamento; hemograma responde a outra pergunta.'),
      step('Etapa 3 — Subtipo definido','O diagnóstico histológico foi estabelecido.','O tratamento pode ser escolhido apenas pelo nome genérico “linfoma”?',[
        'Sim, todos os subtipos compartilham uma receita universal',
        'Sim, basta a idade para definir o esquema',
        'Não; integrar subtipo, extensão, risco, comorbidades e objetivos do cuidado'
      ],2,'Linfomas são heterogêneos. Histologia e extensão, além das condições da pessoa, orientam a terapia; nome genérico e idade isolada são insuficientes.')
    ]},
    {id:'dl-mieloma',topic:'hema',label:'Pico monoclonal e dano',period:'P2',source:'MYELO',summary:'Um marcador não equivale sozinho a doença sintomática que exige terapia.',stages:[
      step('Etapa 1 — Achado laboratorial','Pessoa sem sintomas tem pico monoclonal identificado durante investigação.','Qual é a leitura inicial?',[
        'Todo pico monoclonal significa mieloma ativo',
        'Não há necessidade de caracterização se não existe dor óssea',
        'Caracterizar a gamopatia e pesquisar critérios de atividade e diagnósticos diferenciais'
      ],2,'Gamopatia monoclonal pode ter diferentes significados. Dor ausente não exclui critérios de atividade; o pico isolado também não confirma mieloma que requer tratamento.'),
      step('Etapa 2 — Rim e cálcio','Surgem disfunção renal e hipercalcemia em paciente com gamopatia.','Qual mudança é necessária?',[
        'Avaliar urgência e possível dano relacionado ao clone, além de outras causas',
        'Continuar apenas vigilância anual sem examinar a nova alteração',
        'Presumir que todas as alterações são obrigatoriamente causadas pelo clone'
      ],0,'Possível dano de órgão muda a urgência e a investigação. A associação precisa ser demonstrada no contexto; nem espera automática nem atribuição causal sem análise são adequadas.'),
      step('Etapa 3 — Critérios integrados','A equipe reúne medula, imagem, proteínas e avaliação de dano de órgão.','Qual fundamento diferencia observação de tratamento?',[
        'Somente o tamanho de um pico, independentemente dos demais achados',
        'Critérios diagnósticos/de atividade aplicáveis e atribuição dos achados, com hematologia',
        'Somente o resultado isolado de uma radiografia normal'
      ],1,'A distinção entre gamopatia, doença indolente e mieloma ativo exige critérios integrados, incluindo biomarcadores quando aplicáveis. Um único exame não substitui esse conjunto.')
    ]},
    {id:'dl-compressao',topic:'onco',label:'Dor lombar e ameaça neurológica',period:'P2',source:'MSCC',summary:'Um déficit novo muda o tempo disponível para investigar e tratar.',stages:[
      step('Etapa 1 — Dor com antecedente oncológico','Pessoa com câncer apresenta dor vertebral nova, progressiva, inclusive em repouso.','Qual raciocínio é apropriado?',[
        'Considerar comprometimento vertebral e investigar sinais neurológicos e estabilidade',
        'Atribuir sempre a contratura por ser um sintoma frequente',
        'Excluir complicação oncológica porque ainda consegue caminhar'
      ],0,'História oncológica e padrão da dor elevam preocupação. Marcha preservada não elimina doença vertebral; exame e sinais de alerta devem ser investigados.'),
      step('Etapa 2 — Fraqueza e retenção','Na evolução surgem fraqueza nas pernas e retenção urinária.','Qual prioridade muda?',[
        'Aguardar resposta a fisioterapia antes de solicitar nova avaliação',
        'Avaliação urgente de possível compressão medular, imagem apropriada e equipe especializada',
        'Tratar apenas a retenção e adiar investigação da coluna'
      ],1,'Déficit motor e esfíncter em risco constituem emergência. Cuidar só de um sintoma ou esperar fisioterapia pode perder tempo para preservar função.'),
      step('Etapa 3 — Enquanto a avaliação é organizada','A hipótese de compressão é forte e há piora funcional.','Qual conduta geral é coerente?',[
        'Esperar histologia definitiva para todas as medidas de proteção',
        'Forçar mobilização para testar estabilidade sem orientação',
        'Coordenar proteção/estabilidade e tratamento urgente segundo avaliação especializada, sem atraso evitável'
      ],2,'Proteção e decisões tempo-dependentes são organizadas em paralelo à confirmação e ao planejamento. Mobilização imprudente e espera indiscriminada podem acrescentar dano.')
    ]}
  ];
})();

/* Revisões editoriais de dezembro de 2026. As versões anteriores são preservadas. */
window.MASTER_DECISION_REVISIONS = {
  "neuro1:0": {
    "version": 2,
    "title": "Etapa 1 — O relato da testemunha",
    "patient": "Estudante de 20 anos desmaia após permanecer em pé em uma fila abafada. Antes, sente náusea, sudorese e turvação visual. Recupera a lucidez em segundos.",
    "ask": "Qual hipótese e avaliação inicial melhor se ajustam ao relato?",
    "o": [
      "Crise epiléptica. Investigar a sequência dos movimentos e programar um EEG.",
      "Síncope reflexa. Rever antecedentes, medir a pressão postural e obter um ECG.",
      "Síncope arrítmica. Priorizar monitorização ambulatorial para tentar documentar uma arritmia."
    ],
    "a": 1,
    "explanations": [
      "A descrição de movimentos e o EEG ajudam quando a história sugere crise. Neste caso, o pródromo autonômico e a recuperação lúcida em segundos favorecem síncope reflexa.",
      "Permanência em pé em ambiente quente, náusea e sudorese formam um padrão vasovagal. A avaliação inicial inclui história, exame, pressão em ortostase e ECG.",
      "O monitor ambulatorial ganha valor quando há episódios inexplicados ou sinais de risco arrítmico. A história atual sugere um gatilho reflexo e permite começar pela avaliação básica."
    ],
    "why": "A combinação de calor, posição em pé e pródromo autonômico é típica de síncope reflexa. A recuperação rápida e lúcida ajuda a distingui-la de uma crise com período pós-ictal. História, exame e ECG verificam sinais de alerta antes de decidir se será preciso investigar além.",
    "sourceUrl": "https://academic.oup.com/eurheartj/article/39/21/1883/4939241"
  },
  "neuro1:1": {
    "version": 2,
    "title": "Etapa 2 — Um segundo episódio",
    "patient": "O mesmo estudante desmaia em outro momento, desta vez durante treino intenso e sem pródromo. Um familiar próximo morreu subitamente aos 27 anos. O ECG mostra QTc prolongado.",
    "ask": "Como o novo episódio muda a prioridade de investigação?",
    "o": [
      "Priorizar avaliação cardiovascular imediata em ambiente com monitorização eletrocardiográfica.",
      "Priorizar avaliação ambulatorial com Holter, mantendo retorno programado em breve.",
      "Priorizar teste de esforço antes de definir o local da observação."
    ],
    "a": 0,
    "explanations": [
      "Perda de consciência durante esforço, morte súbita precoce na família e QTc prolongado configuram alto risco de causa arrítmica. A avaliação monitorizada é imediata.",
      "Holter pode integrar a investigação de arritmia. Com os sinais atuais, o estudo ambulatorial deixa o paciente sem supervisão na fase inicial de alto risco.",
      "Teste de esforço pode ser considerado na investigação da síncope de esforço, com seleção e supervisão. Antes disso, o conjunto de sinais requer avaliação imediata em ambiente seguro."
    ],
    "why": "O segundo episódio acrescenta sinais de alto risco que mudam a conduta independentemente da hipótese reflexa no primeiro. O QTc prolongado e o antecedente familiar de morte súbita reforçam a suspeita arrítmica e justificam monitorização durante a avaliação urgente.",
    "sourceUrl": "https://academic.oup.com/eurheartj/article/39/21/1883/4939241"
  },
  "neuro2:1": {
    "version": 2,
    "title": "Etapa 2 — O resultado da punção",
    "patient": "A equipe revê o líquor colhido no segundo dia de fraqueza. A proteína está dentro da referência e há 3 leucócitos/mm³. No quinto dia, a fraqueza e a arreflexia persistem.",
    "ask": "Como o líquor deve influenciar a investigação diagnóstica?",
    "o": [
      "Dar maior peso à proteína normal e priorizar investigação de miopatia aguda.",
      "Repetir a punção antes de prosseguir com a investigação de polirradiculoneuropatia.",
      "Manter a hipótese de polirradiculoneuropatia aguda e prosseguir com o eletrodiagnóstico."
    ],
    "a": 2,
    "explanations": [
      "A proteína liquórica normal é possível na primeira semana do Guillain–Barré. A arreflexia e o padrão de fraqueza mantêm uma localização neuropática entre as hipóteses principais.",
      "Uma segunda punção pode mostrar a elevação proteica mais tarde. A investigação clínica e eletrodiagnóstica já pode avançar com a amostra inicial normal.",
      "A colheita no segundo dia tem sensibilidade limitada para dissociação albuminocitológica. A eletroneuromiografia ajuda a sustentar a hipótese e a investigar imitadores."
    ],
    "why": "O achado liquórico clássico do Guillain–Barré pode aparecer após os primeiros dias. A cronologia e o padrão clínico preservam a hipótese. Tanto o líquor quanto o eletrodiagnóstico podem estar normais precocemente e devem ser interpretados no contexto da evolução.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/ene.16073"
  },
  "neuro2:2": {
    "version": 2,
    "title": "Etapa 3 — A evolução nas últimas horas",
    "patient": "Nas últimas quatro horas, a capacidade vital forçada cai de 25 para 17 mL/kg. Surgem voz anasalada, tosse fraca e dificuldade para lidar com a própria saliva. A SpO₂ permanece em 97% em ar ambiente.",
    "ask": "Qual medida de suporte tem prioridade nesta etapa?",
    "o": [
      "Manter na enfermaria, com reavaliação depois da primeira infusão de imunoglobulina.",
      "Transferir à terapia intensiva e preparar avaliação para intubação precoce.",
      "Começar suporte ventilatório por máscara e reavaliar pela evolução da saturação."
    ],
    "a": 1,
    "explanations": [
      "A imunoglobulina pode modificar a evolução da doença. A queda rápida da capacidade vital exige intensificar o suporte enquanto se institui o tratamento específico.",
      "A capacidade vital caiu mais de 30% e está abaixo de 20 mL/kg. Associada à disfunção bulbar, essa evolução exige ambiente intensivo e avaliação precoce da via aérea.",
      "A dificuldade de manejar saliva compromete a segurança do suporte por máscara. A oximetria pode permanecer normal mesmo quando a capacidade ventilatória já está em queda."
    ],
    "why": "A tendência da capacidade vital sinaliza fadiga ventilatória, enquanto tosse fraca e disfagia indicam menor proteção da via aérea. Na suspeita de Guillain–Barré, esses dados indicam avaliação intensiva mesmo com SpO₂ preservada. A decisão de intubar integra exame clínico e evolução ventilatória.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/jns.12594"
  },
  "neuro3:1": {
    "version": 2,
    "title": "Etapa 2 — Próximo exame",
    "patient": "A ptose e a diplopia continuam oscilando ao longo do dia e são reproduzidas com o olhar sustentado. Fora dos episódios, a motilidade ocular melhora. Os reflexos permanecem presentes.",
    "ask": "Qual estratégia inicial sustenta melhor a hipótese construída na etapa anterior?",
    "o": [
      "Solicitar anticorpos contra canais de cálcio e pesquisar facilitação na estimulação repetitiva.",
      "Solicitar ressonância de encéfalo e órbitas para pesquisar alterações estruturais oculomotoras.",
      "Solicitar anticorpos antirreceptor de acetilcolina e complementar com eletrofisiologia conforme a suspeita."
    ],
    "a": 2,
    "explanations": [
      "Anticorpos contra canais de cálcio e facilitação podem apoiar Lambert–Eaton. O predomínio ocular fatigável com reflexos preservados favorece miastenia nesta paciente.",
      "Ressonância ajuda quando a apresentação sugere lesão estrutural ou a investigação inicial fica inconclusiva. A flutuação com esforço e repouso direciona primeiro aos testes de transmissão neuromuscular.",
      "O anti-AChR é um teste inicial para miastenia. Se a sorologia inicial vier negativa e a suspeita continuar alta, outros anticorpos e testes eletrofisiológicos dirigidos ajudam na investigação."
    ],
    "why": "A fatigabilidade ocular aponta para alteração na transmissão neuromuscular. A pesquisa de anti-AChR pode confirmar a etiologia autoimune em contexto compatível. Eletrofisiologia, anti-MuSK conforme cenário e avaliação tímica integram o estudo dirigido, com funções distintas.",
    "sourceUrl": "https://pn.bmj.com/content/25/5/422"
  },
  "neuro3:2": {
    "version": 2,
    "title": "Etapa 3 — Piora após uma infecção",
    "patient": "Após infecção respiratória, surgem voz fraca, engasgos, tosse ineficaz e esforço respiratório em repouso. A paciente tem dificuldade para engolir a própria saliva.",
    "ask": "Qual estratégia é a mais adequada nas primeiras medidas?",
    "o": [
      "Acionar terapia intensiva e avaliar ventilação e proteção da via aérea.",
      "Aumentar piridostigmina e observar o efeito na fala e na deglutição.",
      "Iniciar ventilação não invasiva por máscara e acompanhar resposta clínica inicial."
    ],
    "a": 0,
    "explanations": [
      "Disfagia grave e esforço respiratório indicam risco de crise miastênica. A equipe deve avaliar prontamente ventilação, secreções e necessidade de via aérea definitiva.",
      "O ajuste de piridostigmina pode melhorar sintomas em contexto estável. Na disfunção bulbar grave, a via oral expõe à aspiração e o medicamento pode aumentar secreções.",
      "Ventilação por máscara pode ser opção para pacientes selecionados. A incapacidade de lidar com secreções reduz sua segurança e exige avaliação da proteção da via aérea."
    ],
    "why": "Na miastenia com piora bulbar e ventilatória, prevenir aspiração e sustentar a ventilação têm prioridade. O suporte deve ser organizado em paralelo à pesquisa da infecção precipitante e à avaliação de imunoglobulina ou plasmaférese pela equipe responsável.",
    "sourceUrl": "https://pn.bmj.com/content/25/5/422"
  },
  "reuma2:1": {
    "version": 2,
    "title": "Etapa 2 — O resultado da urina",
    "patient": "Na investigação do mesmo quadro sistêmico, aparecem hematúria dismórfica, cilindros hemáticos e relação proteína/creatinina urinária de 0,9 g/g. A creatinina ainda está próxima do valor basal.",
    "ask": "Qual estratégia melhor define a atividade renal e orienta o tratamento?",
    "o": [
      "Repetir urina e proteinúria no seguimento antes de encaminhar à nefrologia.",
      "Avaliar função renal e complemento e encaminhar para biópsia renal.",
      "Intensificar imunossupressão empírica e reservar biópsia para proteinúria persistente."
    ],
    "a": 1,
    "explanations": [
      "Repetir urina tem utilidade diante de achados isolados ou possivelmente transitórios. Cilindros hemáticos e proteinúria nesta faixa justificam investigação renal tempestiva.",
      "O sedimento glomerular ativo e a proteinúria justificam avaliação nefrológica rápida. A biópsia ajuda a definir classe e lesões ativas ou crônicas.",
      "Tratamento inicial pode ser necessário enquanto se organiza a biópsia, conforme gravidade. Reservar a histologia para falha terapêutica perde informação útil para escolher o esquema já nesta apresentação."
    ],
    "why": "Hemácias dismórficas e cilindros hemáticos indicam origem glomerular em contexto compatível com LES. Proteinúria acima de 0,5 g/g é um dos critérios que favorecem biópsia nessa situação. Creatinina próxima do basal pode coexistir com lesão glomerular ativa. A histologia orienta a classificação e o plano terapêutico.",
    "sourceUrl": "https://acrjournals.onlinelibrary.wiley.com/doi/10.1002/acr.25528"
  },
  "reuma2:2": {
    "version": 2,
    "title": "Etapa 3 — Uma nova manifestação",
    "patient": "Em outra evolução, a paciente com sedimento urinário glomerular ativo apresenta dispneia aguda, hemoptise, queda rápida de hemoglobina e infiltrados alveolares difusos.",
    "ask": "Qual hipótese prioritária melhor integra os achados que exigem avaliação urgente?",
    "o": [
      "Edema pulmonar por sobrecarga secundária ao comprometimento da função renal.",
      "Pneumonia multifocal com lesão renal associada a uma infecção sistêmica.",
      "Hemorragia alveolar difusa e glomerulonefrite em uma síndrome pulmão-rim."
    ],
    "a": 2,
    "explanations": [
      "Sobrecarga pode gerar infiltrados bilaterais e dispneia. Hemoptise com queda rápida de hemoglobina e sedimento urinário ativo aumentam a suspeita de sangramento alveolar.",
      "Infecção pulmonar é um diagnóstico concorrente que exige avaliação. Ela explica menos diretamente a combinação de anemia aguda, hemoptise e sinais glomerulares já presentes.",
      "A queda rápida de hemoglobina junto com hemoptise e infiltrados difusos sugere hemorragia alveolar. O sedimento glomerular ativo acrescenta a possibilidade de síndrome pulmão-rim."
    ],
    "why": "A combinação de provável sangramento alveolar e glomerulonefrite configura suspeita de síndrome pulmão-rim. Priorize suporte respiratório e avaliação urgente. LES ativo, vasculite associada a ANCA, doença anti-membrana basal glomerular e infecção precisam ser avaliados conforme a apresentação, pois a etiologia orienta o tratamento específico.",
    "sourceUrl": "https://www.nature.com/articles/s41584-026-01450-x"
  },
  "onco:0": {
    "version": 2,
    "title": "Etapa 1 — Febre após quimioterapia",
    "patient": "Paciente em quimioterapia apresenta temperatura oral de 38,7 °C e contagem absoluta de neutrófilos de 230/mm³. Está inicialmente com pressão preservada. Pelo regime usado, a equipe prevê neutropenia por mais de sete dias.",
    "ask": "Qual classificação melhor orienta a abordagem inicial?",
    "o": [
      "Neutropenia febril de baixo risco pela pressão arterial inicialmente preservada.",
      "Febre após quimioterapia com neutrófilos acima do limiar para neutropenia febril.",
      "Neutropenia febril de alto risco pela duração esperada da neutropenia."
    ],
    "a": 2,
    "explanations": [
      "Estabilidade na triagem é favorável, mas a neutropenia prolongada esperada aumenta o risco de complicações e afasta uma classificação inicial de baixo risco.",
      "A contagem de 230/mm³ já fica abaixo de 500/mm³. Uma temperatura oral de 38,7 °C atende ao critério febril mesmo em medida isolada.",
      "A febre e a contagem absoluta preenchem os critérios sindrômicos. A duração estimada acima de sete dias acrescenta o critério de alto risco."
    ],
    "why": "Febre com neutrófilos abaixo de 500/mm³ exige avaliação e terapia empírica rápidas. O risco depende também da duração da neutropenia e do estado clínico. A expectativa de mais de sete dias orienta abordagem de alto risco apesar da pressão inicial preservada.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11836497/"
  },
  "onco:1": {
    "version": 2,
    "title": "Etapa 2 — Durante a observação",
    "patient": "Após a coleta de hemoculturas, a pressão cai para 84 × 52 mmHg e permanece baixa. A equipe inicia monitorização e reposição inicial. O paciente tem cateter central e o sítio de inserção não apresenta sinais locais de infecção.",
    "ask": "Qual cobertura empírica deve ser iniciada de imediato?",
    "o": [
      "Iniciar betalactâmico intravenoso com cobertura antipseudomonas, conforme o protocolo local.",
      "Iniciar ceftriaxona intravenosa e ampliar o esquema após identificar o foco.",
      "Iniciar cobertura antiestafilocócica isolada até esclarecer a cultura do cateter."
    ],
    "a": 0,
    "explanations": [
      "Na neutropenia febril com instabilidade, agentes intravenosos antipseudomonas compõem a base empírica. Epidemiologia local, alergia e resistência prévia orientam a seleção e eventuais associações.",
      "Ceftriaxona pode ser adequada em outras infecções, mas não cobre Pseudomonas de forma confiável. O risco imediato exige cobertura adequada antes da definição do foco.",
      "Cobertura adicional contra gram-positivos pode ser pertinente na instabilidade ou se houver sinais de foco relacionado ao cateter. Ela não substitui a cobertura inicial contra gram-negativos."
    ],
    "why": "Hipotensão na neutropenia febril exige abordagem de sepse. Culturas devem ser obtidas rapidamente, e o tratamento empírico intravenoso com atividade antipseudomonas começa sem esperar resultados. A cobertura e o suporte são ajustados à gravidade, ao foco e à microbiologia disponível.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11836497/"
  },
  "onco:2": {
    "version": 2,
    "title": "Etapa 3 — Novos resultados laboratoriais",
    "patient": "Em uma fase posterior do tratamento antitumoral, o potássio é 6,8 mEq/L. O ECG mostra ondas T apiculadas e alargamento do QRS. Fósforo e ácido úrico também estão elevados.",
    "ask": "Qual medida imediata aborda melhor a ameaça elétrica?",
    "o": [
      "Administrar rasburicase intravenosa para corrigir a hiperuricemia e monitorar o ritmo.",
      "Administrar cálcio intravenoso e iniciar medidas rápidas de redução do potássio.",
      "Repor volume e solicitar nova dosagem de eletrólitos e função renal."
    ],
    "a": 1,
    "explanations": [
      "Rasburicase atua sobre o ácido úrico na lise tumoral quando indicada. O risco arrítmico da hipercalemia exige uma intervenção imediata própria.",
      "O cálcio estabiliza o miocárdio diante de alterações eletrocardiográficas. Em paralelo, a redução rápida do potássio e as medidas de remoção devem ser organizadas.",
      "Hidratação e exames seriados ajudam no cuidado da lise tumoral. O QRS alargado com hipercalemia torna inseguro aguardar nova dosagem antes da proteção cardíaca."
    ],
    "why": "Ácido úrico e fósforo elevados no contexto antitumoral sugerem lise tumoral. O risco mais imediato neste momento é a arritmia associada à hipercalemia com repercussão no ECG. Proteja o coração com cálcio intravenoso e trate o potássio em paralelo ao manejo da lise tumoral.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/6-summary-of-clinical-practice-guideline-for-hyperkalaemia/6-2-section-ii-hospital/"
  },
  "hema:1": {
    "version": 2,
    "title": "Etapa 2 — O esfregaço e a coagulação",
    "patient": "O esfregaço mostra promielócitos anormais em paciente com plaquetopenia, sangramento gengival e fibrinogênio muito baixo. A amostra para estudo genético já foi solicitada.",
    "ask": "Que estratégia reduz o risco hemorrágico nas primeiras horas?",
    "o": [
      "Iniciar reposição hemostática e aguardar a confirmação genética para começar ATRA.",
      "Iniciar indução convencional para leucemia mieloide e reavaliar a coagulopatia depois.",
      "Iniciar ATRA e suporte hemostático enquanto se organiza a confirmação genética."
    ],
    "a": 2,
    "explanations": [
      "A reposição hemostática é prioritária. Atrasar ATRA até o resultado mantém ativa a coagulopatia de uma provável leucemia promielocítica aguda.",
      "A indução de leucemia mieloide depende da entidade. O padrão promielocítico com coagulopatia exige ação específica e correção hemostática já na suspeita.",
      "A suspeita forte justifica ácido all-trans-retinoico e suporte da coagulopatia imediatos. A confirmação genética ocorre em paralelo sob a equipe de hematologia."
    ],
    "why": "Promielócitos anormais associados a sangramento e hipofibrinogenemia levantam a suspeita de leucemia promielocítica aguda. As mortes hemorrágicas podem ocorrer precocemente. Comece ATRA e reposição guiada por exames e sangramento enquanto a fusão de referência é investigada.",
    "sourceUrl": "https://doi.org/10.1182/blood-2019-01-894980"
  },
  "hema:2": {
    "version": 2,
    "title": "Etapa 3 — Definição da entidade",
    "patient": "O suporte hemostático e o ATRA foram iniciados. O esfregaço continua fortemente sugestivo da forma promielocítica. A equipe precisa confirmar a entidade para orientar o tratamento.",
    "ask": "Qual teste oferece a confirmação específica esperada nesta hipótese?",
    "o": [
      "Rever a citometria de fluxo para identificar o padrão imunofenotípico promielocítico.",
      "Pesquisar a fusão PML::RARA por RT-PCR ou hibridação in situ apropriada.",
      "Pesquisar mutações em FLT3 e NPM1 para caracterizar a leucemia mieloide."
    ],
    "a": 1,
    "explanations": [
      "A citometria pode reforçar a suspeita ao identificar um fenótipo compatível. A confirmação específica da entidade depende da anormalidade genética correspondente.",
      "A demonstração de PML::RARA confirma a forma clássica. RT-PCR também pode documentar a linha de base para monitorização molecular.",
      "FLT3 e NPM1 ajudam na caracterização de formas de leucemia mieloide. Esses resultados não documentam a alteração que define a forma promielocítica clássica."
    ],
    "why": "A morfologia e a coagulopatia orientam o tratamento de emergência. A demonstração de PML::RARA define a forma clássica e sustenta o plano específico. Se a suspeita persistir com teste inicial negativo, o hematologista pode rever o método e investigar rearranjos menos frequentes.",
    "sourceUrl": "https://doi.org/10.1182/blood-2019-01-894980"
  },
  "gastro:1": {
    "version": 2,
    "title": "Etapa 2 — Piora da diarreia",
    "patient": "A pessoa com acometimento ileocolônico apresenta piora da diarreia após antibiótico recente, acompanhada de febre e leucocitose.",
    "ask": "Qual avaliação deve preceder a decisão de intensificar o tratamento anti-inflamatório?",
    "o": [
      "Pesquisar C. difficile nas fezes e avaliar a gravidade da apresentação.",
      "Dosar calprotectina fecal e usar o valor para decidir sobre imunossupressão.",
      "Priorizar colonoscopia para mapear a extensão antes de pesquisar patógenos nas fezes."
    ],
    "a": 0,
    "explanations": [
      "Exposição a antibiótico, febre e piora da diarreia aumentam a suspeita de C. difficile. A investigação de fezes e a avaliação de gravidade orientam a próxima decisão.",
      "Calprotectina reflete inflamação intestinal e também pode subir em infecções. Seu valor isolado tem utilidade limitada na distinção entre infecção e atividade da DII.",
      "Endoscopia pode ser útil para caracterizar a doença em contextos selecionados. Adiar a pesquisa fecal expõe a atraso evitável diante da suspeita infecciosa."
    ],
    "why": "Infecção pode imitar ou agravar atividade da doença inflamatória intestinal. A piora após antibiótico aumenta a suspeita de C. difficile. A decisão sobre imunossupressão deve integrar o teste de fezes, o estado clínico e a possibilidade de infecção e atividade inflamatória coexistirem.",
    "sourceUrl": "https://gastro.org/clinical-guidance/management-of-clostridioides-difficile-infection-in-ibd/"
  },
  "gastro:2": {
    "version": 2,
    "title": "Etapa 3 — Anemia em outro cenário",
    "patient": "Em um caso independente, adulta com anemia ferropriva e suspeita de doença celíaca ainda consome glúten. A transglutaminase tecidual IgA é negativa e a deficiência de IgA total foi confirmada.",
    "ask": "Qual estratégia é mais adequada para a investigação nessa circunstância?",
    "o": [
      "Repetir transglutaminase IgA com nova amostra e considerar conclusivo se persistir negativa.",
      "Solicitar HLA-DQ2/DQ8 e usar um resultado positivo para confirmar doença celíaca.",
      "Dosar anti-TG2 IgG ou anti-DGP IgG e avaliar necessidade de biópsia duodenal."
    ],
    "a": 2,
    "explanations": [
      "Na deficiência de IgA, a sensibilidade da transglutaminase IgA permanece reduzida. Uma segunda coleta pelo mesmo método pode repetir o resultado falsamente negativo.",
      "HLA-DQ2 ou DQ8 é compatível com predisposição, mas ocorre também em pessoas sem a doença. Seu maior valor é tornar celíaca muito improvável quando ambos estão ausentes.",
      "Ensaios baseados em IgG são adequados na deficiência confirmada de IgA. Se a suspeita persistir, a avaliação de biópsia duodenal continua pertinente mesmo com sorologia IgG negativa."
    ],
    "why": "A dosagem de IgA total revela uma limitação do primeiro teste. A investigação deve usar sorologia baseada em IgG enquanto a pessoa ainda consome glúten e considerar histologia conforme a probabilidade clínica. Anemia ferropriva persistente mantém a necessidade de esclarecer a causa.",
    "sourceUrl": "https://doi.org/10.1136/gutjnl-2025-337747"
  },
  "reuma1:1": {
    "version": 2,
    "title": "Etapa 2 — Mudança aguda no seguimento",
    "patient": "Na mesma mulher, surgem oligúria, elevação rápida da creatinina e pressão arterial de 190 × 110 mmHg, muito acima do habitual.",
    "ask": "Qual estratégia inicial melhor corresponde à complicação mais provável?",
    "o": [
      "Iniciar bloqueador de canal de cálcio como tratamento específico e monitorar a pressão.",
      "Iniciar pulsoterapia para provável nefrite inflamatória e reavaliar a função renal.",
      "Iniciar inibidor da ECA com monitorização estreita da pressão e da função renal."
    ],
    "a": 2,
    "explanations": [
      "Outros anti-hipertensivos podem ser acrescentados conforme a meta de pressão. O bloqueio do canal de cálcio isolado não substitui o papel específico do IECA na crise renal esclerodérmica.",
      "Nefrite inflamatória é um diferencial em outros cenários. Hipertensão nova e grave com lesão renal aguda na esclerose sistêmica favorece crise renal, e doses altas de glicocorticoide podem agravar o risco.",
      "A combinação de esclerose sistêmica, hipertensão abrupta e lesão renal aguda favorece crise renal esclerodérmica. O IECA deve ser iniciado prontamente e titulado sob acompanhamento."
    ],
    "why": "Na crise renal esclerodérmica, vasculopatia renal e ativação do sistema renina-angiotensina alimentam a hipertensão e a disfunção renal. A suspeita de crise indica tratamento hospitalar urgente com IECA, controles seriados e avaliação de complicações e diagnósticos concorrentes.",
    "sourceUrl": "https://academic.oup.com/rheumatology/article/63/11/2956/7750184"
  },
  "reuma1:2": {
    "version": 2,
    "title": "Etapa 3 — Revisão das medicações",
    "patient": "Durante o manejo, discute-se pulsoterapia com glicocorticoide. Até o momento, a equipe não confirmou uma indicação inflamatória independente para o pulso.",
    "ask": "Qual decisão farmacológica é mais segura nas condições descritas?",
    "o": [
      "Iniciar a pulsoterapia pelo risco de perda renal e manter o IECA.",
      "Evitar a pulsoterapia sem indicação estabelecida e manter o manejo da crise renal.",
      "Substituir a pulsoterapia por prednisona em dose alta e acompanhar a pressão."
    ],
    "a": 1,
    "explanations": [
      "Uma indicação bem definida pode justificar imunossupressão. A crise renal esclerodérmica, por si, é manejada com IECA e suporte, e altas doses de glicocorticoide associam-se a maior risco.",
      "Sem indicação independente, a estratégia mais segura é minimizar glicocorticoide e manter o tratamento da crise. Se surgir indicação, a reavaliação deve ponderar benefício e vigilância renal.",
      "Trocar a via ou usar outra formulação em dose alta mantém exposição sistêmica relevante. Aferir a pressão é útil, mas não elimina o risco dessa exposição."
    ],
    "why": "Em adultos com esclerose sistêmica, deve-se minimizar glicocorticoides pela associação com crise renal, especialmente com doses altas. Uma indicação inflamatória adicional exige avaliação individual. O tratamento da crise renal mantém o bloqueio com IECA e a monitorização conforme a evolução.",
    "sourceUrl": "https://academic.oup.com/rheumatology/article/63/11/2956/7750184"
  },
  "p1dm:0": {
    "version": 2,
    "title": "Etapa 1 — Resultados de acompanhamento",
    "patient": "Pessoa com DM2 e DRC tem TFG estimada de 48 mL/min/1,73 m², relação albumina/creatinina de 440 mg/g persistente e potássio de 4,3 mEq/L. Usa losartana na dose máxima tolerada e dapagliflozina. A glicemia está na meta individual.",
    "ask": "Qual ajuste adicional tem melhor respaldo para esse perfil de risco renal?",
    "o": [
      "Trocar dapagliflozina por semaglutida para intensificar a nefroproteção pelo controle glicêmico.",
      "Associar finerenona com monitorização do potássio e da função renal.",
      "Associar um IECA à losartana para ampliar o efeito sobre a albuminúria."
    ],
    "a": 1,
    "explanations": [
      "Agonistas do GLP-1 podem trazer benefício renal e cardiovascular em pessoas selecionadas. A dapagliflozina já é tolerada e tem indicação renal, e a albuminúria residual permite avaliar uma associação específica.",
      "TFG de 48, potássio normal e albuminúria persistente apesar do bloqueio otimizado do sistema renina-angiotensina compõem um perfil elegível para considerar finerenona.",
      "O bloqueio duplo com IECA e BRA pode reduzir albuminúria, mas eleva o risco de hipercalemia e lesão renal aguda. As diretrizes orientam evitar essa combinação."
    ],
    "why": "Em DM2 com DRC albuminúrica apesar do bloqueio do sistema renina-angiotensina na dose tolerada, finerenona pode oferecer proteção adicional em pessoas selecionadas com TFG suficiente e potássio normal. Confira função renal e potássio antes e após iniciar, pois podem limitar a segurança.",
    "sourceUrl": "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=105"
  },
  "p1dm:1": {
    "version": 2,
    "title": "Etapa 2 — Controle após o ajuste",
    "patient": "No controle após início da finerenona, o potássio é 5,9 mEq/L em amostra sem hemólise. O paciente está clinicamente estável.",
    "ask": "Como o novo resultado deve mudar o manejo da finerenona?",
    "o": [
      "Pausar finerenona, avaliar e tratar a hiperpotassemia e programar nova dosagem próxima.",
      "Reduzir finerenona à dose inicial e programar controle no mês seguinte.",
      "Manter finerenona e retirar dapagliflozina para reduzir o risco de hiperpotassemia."
    ],
    "a": 0,
    "explanations": [
      "Potássio confirmado acima de 5,5 mEq/L indica pausa conforme o esquema de monitorização. A avaliação clínica define urgência e tratamento, com nova dosagem antes de considerar reinício.",
      "Reduzir a dose sem pausar mantém a exposição no intervalo que exige suspensão. Um mês também pode ser longo para reavaliar um valor confirmado de 5,9 mEq/L.",
      "O resultado exige ação sobre a finerenona, que pode elevar potássio. Suspender dapagliflozina por esse motivo não trata a causa mais provável e pode retirar proteção renal já estabelecida."
    ],
    "why": "A segurança da finerenona depende do potássio. Um resultado confirmado de 5,9 mEq/L exige pausar o fármaco e avaliar a hiperpotassemia em tempo adequado. Revise função renal e outros fatores contribuintes, trate conforme o quadro e considere reintrodução quando o potássio estiver em faixa segura.",
    "sourceUrl": "https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=105"
  },
  "p1has:1": {
    "version": 2,
    "title": "Etapa 2 — Preparação da coleta",
    "patient": "O paciente com hipertensão resistente segue com potássio de 2,9 mEq/L. Usa losartana, hidroclorotiazida e amlodipino. A equipe planeja medir aldosterona e renina.",
    "ask": "Como preparar a investigação para reduzir o risco de um resultado enganoso?",
    "o": [
      "Colher durante a hipocalemia e interpretar um resultado negativo como conclusivo.",
      "Trocar de imediato o esquema anti-hipertensivo antes de corrigir o potássio.",
      "Corrigir a hipocalemia e considerar as interferências dos anti-hipertensivos na coleta e interpretação."
    ],
    "a": 2,
    "explanations": [
      "A hipocalemia pode reduzir a secreção de aldosterona e produzir resultado falso negativo. Se uma coleta nessas condições vier negativa, corrija o potássio e repita conforme o contexto.",
      "A troca de medicamentos pode melhorar a interpretação em alguns casos. Na hipertensão resistente, ajustes abruptos podem ser inseguros e não substituem a correção do potássio.",
      "Potássio baixo interfere na medida de aldosterona. Diurético e BRA podem elevar renina e alterar a relação. A correção e um plano individual de medicações melhoram a interpretação."
    ],
    "why": "A relação aldosterona/renina depende das condições de coleta. Corrija a hipocalemia, evite restrição recente de sódio e registre o esquema em uso. Considere ajuste de interferentes quando puder ser feito com segurança. Um resultado negativo sob forte suspeita clínica pode exigir repetição em condições mais adequadas.",
    "sourceUrl": "https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2"
  },
  "dl-status:0": {
    "version": 2,
    "title": "Etapa 1 — Na sala de emergência",
    "patient": "Adulto apresenta abalos tônico-clônicos bilaterais contínuos há seis minutos. A equipe está junto ao paciente e a causa ainda é desconhecida.",
    "ask": "Qual intervenção iniciar neste momento?",
    "o": [
      "Iniciar uma carga de levetiracetam intravenoso e reservar o benzodiazepínico para crises após a infusão.",
      "Administrar benzodiazepínico imediatamente, com suporte ventilatório e glicemia capilar em paralelo.",
      "Obter glicemia e eletrólitos antes de escolher o anticonvulsivante, mantendo o suporte respiratório."
    ],
    "a": 1,
    "explanations": [
      "O levetiracetam intravenoso é uma das opções de segunda linha após benzodiazepínico adequado. Inverter a sequência posterga a intervenção inicial com melhor sustentação.",
      "Seis minutos de atividade convulsiva contínua ultrapassam o marco operacional de cinco minutos. O tratamento e a estabilização ocorrem juntos.",
      "A glicemia capilar é imediata e a hipoglicemia deve ser corrigida se encontrada. A coleta e a investigação de distúrbios metabólicos podem ocorrer em paralelo ao controle da crise."
    ],
    "why": "Crise tônico-clônica contínua por cinco minutos ou mais requer tratamento como estado de mal convulsivo. O benzodiazepínico é a primeira linha. A equipe protege oxigenação e ventilação, verifica glicemia e inicia a avaliação etiológica em paralelo.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4749120/"
  },
  "dl-status:2": {
    "version": 2,
    "title": "Etapa 3 — Reavaliação à beira-leito",
    "patient": "Após o benzodiazepínico e a medicação de segunda linha, os abalos cessaram. Trinta e cinco minutos depois, o paciente ainda não obedece a comandos, com oxigenação e glicemia corrigidas.",
    "ask": "Qual investigação deve ter prioridade para esclarecer a alteração de consciência?",
    "o": [
      "Rever o efeito da sedação e programar EEG se a consciência continuar alterada no dia seguinte.",
      "Obter neuroimagem para buscar lesão estrutural e reservar EEG para o retorno de abalos visíveis.",
      "Solicitar EEG urgente para pesquisar crises não convulsivas e rever a sedação em paralelo."
    ],
    "a": 2,
    "explanations": [
      "O efeito sedativo pode contribuir para a alteração, mas não exclui crises elétricas simultâneas. Aguardar até o dia seguinte pode atrasar sua identificação.",
      "Neuroimagem pode ajudar a encontrar a causa da crise. Ela não identifica atividade epiléptica em curso e a investigação eletroencefalográfica não depende da volta dos abalos.",
      "A ausência de recuperação após cessar a atividade motora justifica EEG precoce, preferencialmente contínuo quando disponível. O exame ajuda a distinguir atividade ictal, alteração pós-ictal e efeitos sedativos."
    ],
    "why": "O fim dos abalos não confirma o fim da atividade epiléptica. Persistência da alteração de consciência após tratamento justifica EEG para pesquisar estado de mal não convulsivo enquanto se investigam causas metabólicas, estruturais e efeitos de medicação.",
    "sourceUrl": "https://www.acns.org/UserFiles/file/Consensus_Statement_on_Continuous_EEG_in.1.pdf"
  },
  "dl-variantes-sgb:0": {
    "version": 2,
    "title": "Etapa 1 — Exame neurológico",
    "patient": "Dez dias após uma gastroenterite, um adulto desenvolve oftalmoplegia bilateral, ataxia da marcha e dos membros e arreflexia. Permanece alerta, sem sinais piramidais.",
    "ask": "Qual hipótese integra melhor os achados?",
    "o": [
      "Síndrome de Miller Fisher, uma variante do espectro de Guillain–Barré.",
      "Encefalite de tronco de Bickerstaff, condição do espectro anti-GQ1b.",
      "Miastenia gravis de predomínio ocular, doença da junção neuromuscular."
    ],
    "a": 0,
    "explanations": [
      "Oftalmoplegia, ataxia e arreflexia após infecção formam a tríade de Miller Fisher. A consciência preservada e a ausência de sinais centrais reforçam a hipótese neste cenário.",
      "Bickerstaff compartilha oftalmoplegia e ataxia. A alteração de consciência ou sinais de envolvimento central tornam essa explicação mais provável em uma apresentação diferente.",
      "Miastenia ocular pode causar diplopia e ptose, em geral flutuantes. A disfunção da junção neuromuscular não explica a ataxia de membros com arreflexia."
    ],
    "why": "Ataxia e arreflexia acrescentam informação à oftalmoplegia e deslocam a hipótese do olho ou da junção neuromuscular para o espectro de Guillain–Barré. Miller Fisher integra a tríade sem exigir comprometimento central.",
    "sourceUrl": "https://doi.org/10.1111/ene.16073"
  },
  "dl-variantes-sgb:1": {
    "version": 2,
    "title": "Etapa 2 — Outra apresentação",
    "patient": "Em outro paciente, após infecção respiratória, oftalmoplegia bilateral e ataxia progridem ao longo de quatro dias. Surgem sonolência e respostas plantares extensoras bilaterais. A ressonância de encéfalo inicial não mostra lesão aguda.",
    "ask": "Qual hipótese ganha força com esse conjunto?",
    "o": [
      "Síndrome de Miller Fisher, com alteração de consciência atribuída à fadiga da fase pós-infecciosa.",
      "Encefalite de tronco de Bickerstaff, com sinais centrais associados à síndrome oculomotora e atáxica.",
      "Isquemia vertebrobasilar, com os sinais oculomotores e piramidais localizados no tronco encefálico."
    ],
    "a": 1,
    "explanations": [
      "Miller Fisher explica a oftalmoplegia e a ataxia. Sonolência e respostas plantares extensoras não são bem explicadas por uma variante periférica pura.",
      "A evolução pós-infecciosa subaguda, a ataxia e a oftalmoplegia bilateral, acompanhadas de rebaixamento da consciência, são compatíveis com Bickerstaff. A investigação ainda precisa excluir alternativas.",
      "Isquemia de circulação posterior pode produzir sinais semelhantes e requer avaliação urgente quando suspeitada. A progressão bilateral ao longo de dias após infecção, sem lesão aguda na ressonância inicial, favorece a hipótese inflamatória neste caso."
    ],
    "why": "O rebaixamento da consciência e os sinais piramidais acrescentam envolvimento central à ataxia e à oftalmoplegia. Esse perfil levanta Bickerstaff e exige avaliar causas vasculares, infecciosas e outras encefalites conforme a apresentação.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5066574/"
  },
  "dl-em-infeccao:1": {
    "version": 2,
    "title": "Etapa 2 — Nova avaliação neurológica",
    "patient": "A infecção urinária foi tratada e o déficit antigo voltou ao basal. Após mais de um mês estável, surge fraqueza em braço e perna de um lado antes não afetado. Ela persiste há 48 horas, com paciente afebril e sem disúria.",
    "ask": "Que conduta se justifica neste momento?",
    "o": [
      "Reavaliar como possível surto de esclerose múltipla e investigar outras causas para o déficit novo.",
      "Considerar recrudescimento do déficit anterior e acompanhar a recuperação após a resolução da febre.",
      "Considerar progressão da doença e planejar revisão da terapia de base na próxima consulta programada."
    ],
    "a": 0,
    "explanations": [
      "Sintoma focal novo por mais de 24 horas, após período estável e fora de infecção ativa, exige avaliação de possível surto. A topografia e a forma de início dirigem os diferenciais.",
      "Durante a febre, o déficit antigo podia recrudescer. Aqui ele já voltou ao basal e o novo comprometimento tem outra distribuição, sem febre atual.",
      "Progressão costuma se manifestar como piora acumulada. Uma fraqueza focal nova com evolução em dias pede avaliação do episódio antes de atribuí-la à progressão ou mudar a terapia de base."
    ],
    "why": "A resolução da febre seguida de recuperação do déficit antigo é compatível com pseudossurto na primeira fase. Fraqueza de topografia diferente e duradoura pede avaliação de um novo evento e investigação de causas alternativas conforme o exame.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng220/chapter/Recommendations#recognising-a-relapse"
  },
  "dl-em-infeccao:2": {
    "version": 2,
    "title": "Etapa 3 — Impacto na rotina",
    "patient": "A avaliação neurológica considera o episódio compatível com surto de esclerose múltipla. A fraqueza limita a marcha e o autocuidado. A busca por infecção ativa foi negativa.",
    "ask": "Qual estratégia é mais apropriada para o episódio atual?",
    "o": [
      "Iniciar reabilitação e reservar o corticoide para quando houver realce pelo contraste na ressonância.",
      "Oferecer metilprednisolona pelo prejuízo funcional e escolher a via conforme a gravidade e os riscos.",
      "Otimizar a terapia modificadora de doença para tratar o déficit e reservar corticoide para nova piora."
    ],
    "a": 1,
    "explanations": [
      "Reabilitação pode ajudar na recuperação. A decisão de tratar um surto clinicamente caracterizado que limita atividades não depende obrigatoriamente de realce na ressonância.",
      "O prejuízo nas atividades habituais justifica oferecer tratamento do surto. Gravidade, tolerância e necessidade de monitorização orientam a escolha da via e do local de cuidado.",
      "A terapia de base busca reduzir atividade futura e pode ser revista pelo especialista. Sua otimização não substitui a decisão sobre tratamento da incapacidade aguda."
    ],
    "why": "A intensidade do prejuízo funcional orienta a indicação de metilprednisolona em um surto após excluir infecção ativa. A via intravenosa pode ser considerada se a via oral falhar, se houver intolerância ou quando o quadro grave exigir internação ou monitorização. A revisão da terapia de base é outra decisão.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng220/chapter/Recommendations#treating-acute-relapse-of-ms"
  },
  "dl-miosite-pulmao:1": {
    "version": 2,
    "title": "Etapa 2 — Sintomas respiratórios",
    "patient": "Durante a investigação da miopatia inflamatória, surgem tosse seca e dispneia progressiva em duas semanas, com crepitações inspiratórias bibasais. A creatinoquinase está discretamente elevada.",
    "ask": "Qual avaliação deve ter prioridade para explicar os sintomas?",
    "o": [
      "Priorizar medidas de força inspiratória pela hipótese de fraqueza ventilatória associada à miopatia.",
      "Priorizar ecocardiografia e peptídeo natriurético pela hipótese de disfunção ventricular associada à miopatia.",
      "Priorizar tomografia de alta resolução e avaliação da oxigenação pela suspeita de doença intersticial."
    ],
    "a": 2,
    "explanations": [
      "Fraqueza muscular respiratória pode acompanhar miosite. A avaliação de força é complementar, mas tosse seca e crepitações bibasais favorecem pesquisar acometimento do parênquima.",
      "A avaliação cardíaca pode ser útil diante de sinais de disfunção ventricular. O conjunto respiratório no contexto de miosite dá prioridade à avaliação intersticial e de gravidade.",
      "A tomografia de alta resolução avalia o interstício mesmo quando a creatinoquinase sobe pouco. A avaliação da oxigenação orienta a urgência do suporte, e provas funcionais complementam o estudo quando viáveis."
    ],
    "why": "A creatinoquinase informa sobre lesão muscular, enquanto tosse seca, crepitações e dispneia progressiva sugerem outra dimensão da doença. O acometimento intersticial pode ser importante com pouca elevação de enzimas musculares e requer avaliação direta.",
    "sourceUrl": "https://publications.ersnet.org/content/erj/67/1/2402533"
  },
  "dl-miosite-pulmao:2": {
    "version": 2,
    "title": "Etapa 3 — Um sintoma novo",
    "patient": "A paciente passa a tossir ao beber água, fica com voz úmida e tem dificuldade para eliminar secreções. A saturação periférica em repouso é de 95%.",
    "ask": "Qual é a prioridade imediata diante dos novos achados?",
    "o": [
      "Priorizar a tomografia de tórax e definir a necessidade de oxigênio antes da avaliação da deglutição.",
      "Suspender a via oral e avaliar com urgência a proteção da via aérea e o risco de aspiração.",
      "Planejar nutrição por sonda e reservar a avaliação da via aérea para depois do exame de deglutição."
    ],
    "a": 1,
    "explanations": [
      "A investigação pulmonar continua indicada e pode ocorrer em paralelo. A deglutição e o manejo de secreções exigem avaliação clínica própria.",
      "Engasgos, voz úmida e dificuldade para manejar secreções sugerem disfagia orofaríngea com risco de aspiração. A saturação preservada indica oxigenação naquele momento. A proteção da via aérea exige avaliação própria.",
      "Uma via alternativa de nutrição pode ser necessária após a avaliação inicial. Mesmo com sonda, secreções na orofaringe ainda podem ser aspiradas."
    ],
    "why": "O novo quadro sugere envolvimento orofaríngeo pela miopatia. A avaliação urgente em ambiente hospitalar define proteção da via aérea, investigação de aspiração e avaliação especializada da deglutição.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9398208/"
  },
  "dl-sjogren:1": {
    "version": 2,
    "title": "Etapa 2 — Tratamento inicial",
    "patient": "A avaliação confirma Sjögren. Há secura ocular e oral leve a moderada, sem sinovite ou outra manifestação extraglandular ativa.",
    "ask": "Qual plano inicial melhor combina alívio dos sintomas e prevenção de complicações?",
    "o": [
      "Iniciar lubrificação ocular e medidas para a secura oral, com prevenção odontológica.",
      "Iniciar hidroxicloroquina para a secura e reavaliar a necessidade de medidas locais em três meses.",
      "Iniciar pilocarpina para ambos os sintomas e adiar as medidas locais até avaliar a resposta."
    ],
    "a": 0,
    "explanations": [
      "Lágrimas artificiais e medidas locais orais são opções iniciais para alívio. Higiene, uso de flúor e seguimento odontológico ajudam a prevenir cáries.",
      "A hidroxicloroquina pode ser considerada em algumas manifestações sistêmicas. O benefício para secura isolada é insuficiente para usá-la como primeira estratégia neste perfil.",
      "A pilocarpina pode ser considerada em secura significativa com função glandular residual. A estratégia proposta adia medidas de proteção ocular e oral que continuam necessárias."
    ],
    "why": "Em Sjögren com secura predominante, o tratamento inicial se dirige às superfícies ocular e oral. O quadro extraglandular e a resposta às medidas locais orientam eventuais tratamentos adicionais.",
    "sourceUrl": "https://doi.org/10.1093/rheumatology/keae152"
  },
  "dl-sjogren:2": {
    "version": 2,
    "title": "Etapa 3 — Mudança no seguimento",
    "patient": "Meses depois, surge aumento unilateral da parótida que persiste por seis semanas, associado a linfonodos cervicais e perda de peso não intencional.",
    "ask": "Qual abordagem é mais apropriada nesta consulta?",
    "o": [
      "Prescrever um curso de corticoide para inflamação glandular e investigar se o aumento persistir.",
      "Investigar obstrução do ducto salivar e reavaliar os linfonodos após tratamento sialogogo.",
      "Encaminhar para investigação precoce com imagem e definir a necessidade de amostra tecidual."
    ],
    "a": 2,
    "explanations": [
      "A inflamação glandular faz parte do diferencial, mas a combinação de assimetria persistente, adenopatia e perda ponderal exige investigação precoce. Corticoide empírico pode alterar os achados antes da avaliação diagnóstica.",
      "Uma obstrução pode causar aumento unilateral, frequentemente com sintomas às refeições. Ela não explica adequadamente o conjunto de adenopatia e perda ponderal.",
      "O padrão eleva a suspeita de complicação linfoproliferativa. A avaliação especializada inclui imagem e pode selecionar o melhor local para biópsia, quando indicada."
    ],
    "why": "O novo aumento glandular persistente em Sjögren, especialmente com linfonodos e perda ponderal, exige investigação dirigida de linfoma e de outros diagnósticos possíveis. O diagnóstico depende da avaliação e, quando indicado, do tecido.",
    "sourceUrl": "https://doi.org/10.1093/rheumatology/keae152"
  },
  "dl-colite-grave:1": {
    "version": 2,
    "title": "Etapa 2 — Avaliação na admissão",
    "patient": "Na admissão, a equipe registra oito evacuações com sangue ao dia, febre de 38,4 °C e frequência cardíaca de 112 bpm. O paciente usou antibiótico na semana anterior.",
    "ask": "Qual investigação deve ocorrer em paralelo ao manejo da colite aguda grave?",
    "o": [
      "Dosar calprotectina fecal e usar o valor elevado para separar atividade da retocolite de infecção.",
      "Pesquisar C. difficile e bactérias entéricas nas fezes enquanto se avalia a atividade.",
      "Reservar a pesquisa de enteropatógenos para ausência de resposta ao tratamento inicial da retocolite."
    ],
    "a": 1,
    "explanations": [
      "A calprotectina reflete inflamação intestinal e pode aumentar na retocolite ativa e na colite infecciosa. A distinção etiológica requer investigação microbiológica.",
      "A pesquisa de C. difficile e bactérias entéricas compõe a avaliação de uma piora de DII, em especial após antibiótico. A coleta de fezes ocorre junto às medidas urgentes da colite grave.",
      "Aguardar a resposta pode atrasar a identificação de uma infecção concomitante e de um tratamento que mude o curso clínico."
    ],
    "why": "Uma infecção pode mimetizar ou agravar a atividade da retocolite. A pesquisa fecal de C. difficile e enteropatógenos e o manejo hospitalar da colite aguda grave devem avançar em paralelo.",
    "sourceUrl": "https://doi.org/10.1093/ecco-jcc/jjag071"
  },
  "dl-colite-grave:2": {
    "version": 2,
    "title": "Etapa 3 — Deterioração na enfermaria",
    "patient": "Durante a internação, a dor abdominal aumenta, surge distensão acentuada e o exame mostra defesa abdominal. O paciente permanece febril e fica mais taquicárdico.",
    "ask": "Qual é a conduta prioritária neste momento?",
    "o": [
      "Realizar retossigmoidoscopia para graduar a inflamação antes de solicitar avaliação cirúrgica.",
      "Intensificar a imunossupressão de resgate e acompanhar a distensão com exames clínicos seriados.",
      "Solicitar imagem abdominal urgente e acionar a equipe cirúrgica em paralelo à estabilização."
    ],
    "a": 2,
    "explanations": [
      "A retossigmoidoscopia limitada pode fazer parte da avaliação inicial de pacientes selecionados. Defesa, distensão e toxicidade exigem priorizar complicações como perfuração e dilatação colônica.",
      "Terapia de resgate é considerada em colite grave refratária sem complicação que indique cirurgia urgente. Intensificá-la antes de excluir essas complicações pode atrasar uma intervenção necessária.",
      "A deterioração é compatível com megacólon tóxico ou perfuração. A imagem ajuda a esclarecer a complicação, e o acionamento cirúrgico precoce evita atrasos caso seja necessária intervenção."
    ],
    "why": "Distensão associada a sinais sistêmicos e defesa abdominal muda a prioridade do caso. A imagem urgente e o acionamento da equipe cirúrgica devem ser organizados em paralelo à estabilização diante da possibilidade de dilatação tóxica ou perfuração.",
    "sourceUrl": "https://gut.bmj.com/content/74/Suppl_2/s1/"
  },
  "dl-celiaca-teste:0": {
    "version": 2,
    "title": "Etapa 1 — Primeiros resultados",
    "patient": "Uma pessoa com diarreia e anemia iniciou dieta sem glúten por conta própria semanas antes da primeira sorologia celíaca. A diarreia diminuiu. O anti-transglutaminase IgA foi negativo e a IgA total está normal.",
    "ask": "Como interpretar esse resultado para planejar a investigação?",
    "o": [
      "Reconhecer o limite do teste após a dieta e discutir como prosseguir com a investigação.",
      "Repetir a sorologia mantendo a dieta e usar outro resultado negativo para afastar a hipótese.",
      "Solicitar HLA-DQ2/DQ8 e confirmar a doença se encontrar um haplótipo compatível."
    ],
    "a": 0,
    "explanations": [
      "A exposição ao glúten antes da avaliação influencia sorologia e histologia. É preciso revisar a história alimentar e definir um plano para esclarecer o diagnóstico.",
      "Uma segunda coleta sob a mesma restrição mantém o fator que pode reduzir a sensibilidade. Até um segundo resultado negativo permanece inconclusivo.",
      "HLA compatível permite doença celíaca, mas também ocorre em pessoas sem a doença. A tipagem é útil principalmente pelo valor de um resultado negativo em casos selecionados."
    ],
    "why": "Reduzir a exposição ao glúten pode reduzir a detecção de anticorpos e das alterações histológicas. Alívio sintomático com a dieta também é inespecífico. A investigação pode incluir HLA e desafio com glúten planejado quando indicado.",
    "sourceUrl": "https://doi.org/10.1002/ueg2.70119"
  },
  "dl-celiaca-teste:1": {
    "version": 2,
    "title": "Etapa 2 — Outro perfil sorológico",
    "patient": "Outra pessoa segue ingerindo glúten e apresenta diarreia crônica, perda ponderal e anemia ferropriva. O anti-transglutaminase IgA é negativo e a deficiência de IgA total foi confirmada.",
    "ask": "Qual estratégia é apropriada para investigar doença celíaca neste caso?",
    "o": [
      "Repetir sorologia celíaca IgA por outra técnica e discutir biópsias se houver positividade.",
      "Solicitar sorologia celíaca IgG e planejar biópsias duodenais diante da suspeita clínica.",
      "Pedir anti-transglutaminase IgG e dispensar biópsias se o resultado do anticorpo for negativo."
    ],
    "a": 1,
    "explanations": [
      "Mudar a técnica não corrige a deficiência de IgA. A ausência de resposta nessa classe pode produzir falso negativo apesar de doença ativa.",
      "Anti-transglutaminase IgG ou antipeptídeo de gliadina deamidada IgG são adequados na deficiência confirmada de IgA. Diante de sinais de má absorção, a histologia pode ser indicada mesmo com IgG negativa.",
      "O exame escolhido é aceitável, mas um resultado negativo não exclui a doença com suspeita clínica alta. Dispensa automática de biópsia perderia essa distinção."
    ],
    "why": "A sorologia deve usar uma classe de imunoglobulina interpretável. Com sintomas de má absorção e probabilidade clínica alta, mantenha o glúten durante a investigação e avalie a mucosa duodenal, inclusive quando a sorologia IgG for negativa.",
    "sourceUrl": "https://doi.org/10.1002/ueg2.70119"
  },
  "dl-ccr-anemia:1": {
    "version": 2,
    "title": "Etapa 2 — Resultado fecal",
    "patient": "O teste imunoquímico fecal (FIT) foi negativo. A perda de peso e a mudança do hábito intestinal persistem, e a causa da anemia ferropriva segue desconhecida.",
    "ask": "Como esse resultado deve influenciar a investigação?",
    "o": [
      "Repetir o FIT em curto intervalo para decidir o encaminhamento colorretal.",
      "Priorizar a endoscopia alta e reavaliar a indicação de colonoscopia pelo achado.",
      "Encaminhar para colonoscopia diagnóstica apesar do resultado fecal negativo."
    ],
    "a": 2,
    "explanations": [
      "O FIT ajuda a estratificar risco. Neste quadro, exigir uma repetição para encaminhar atrasaria a avaliação de sintomas persistentes.",
      "A endoscopia alta pode integrar a investigação da ferropriva. Iniciar por ela e condicionar o estudo colorretal ao seu resultado deixa sem avaliação os sintomas intestinais persistentes.",
      "A associação de anemia ferropriva, perda de peso e mudança intestinal mantém a suspeita clínica mesmo com o teste abaixo do limiar."
    ],
    "why": "Após um FIT negativo, a probabilidade residual de câncer colorretal depende do quadro clínico. Os sinais de alarme persistentes mantêm a indicação de encaminhamento diagnóstico.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer#colorectal-cancer"
  },
  "dl-ccr-anemia:2": {
    "version": 2,
    "title": "Etapa 3 — Achado na colonoscopia",
    "patient": "A colonoscopia revela lesão ulceroinfiltrativa no sigmoide. O paciente está estável, sem sinais de obstrução ou sangramento importante.",
    "ask": "Quais são os próximos passos para planejar o tratamento?",
    "o": [
      "Obter biópsias da lesão e pedir PET-TC como exame inicial de estadiamento.",
      "Obter biópsias da lesão e programar TC de tórax, abdome e pelve com contraste.",
      "Programar colectomia e deixar os exames de extensão para o pós-operatório."
    ],
    "a": 1,
    "explanations": [
      "A biópsia é adequada. O PET-TC pode ajudar em situações selecionadas de doença metastática potencialmente ressecável. A avaliação inicial de rotina usa tomografia convencional.",
      "As biópsias confirmam o tipo histológico. A tomografia de tórax, abdome e pelve orienta a avaliação da extensão e o planejamento terapêutico.",
      "A cirurgia urgente pode preceder a investigação completa em caso de complicação. Com o paciente estável, estadiar antes da cirurgia ajuda a definir a estratégia e sua sequência."
    ],
    "why": "O aspecto endoscópico levanta a suspeita. A histologia confirma o diagnóstico e a tomografia investiga a extensão antes da decisão multidisciplinar.",
    "sourceUrl": "https://www.gov.br/conitec/pt-br/midias/protocolos/2026/pcdt-resumido/PCDT_Resumido_Adenocarcinoma_Clon_Retof.pdf#page=1"
  },
  "dl-linfoma:0": {
    "version": 2,
    "title": "Etapa 1 — Linfonodo persistente",
    "patient": "Adulto apresenta linfonodo cervical indolor há seis semanas, com sudorese noturna e perda de peso involuntária. O exame não encontra foco infeccioso na região de drenagem.",
    "ask": "Qual é a melhor conduta inicial?",
    "o": [
      "Investigar infecções frequentes e aguardar os resultados para decidir o encaminhamento.",
      "Solicitar PET-TC e definir a necessidade de biópsia pela captação do linfonodo.",
      "Encaminhar com prioridade para avaliação especializada e planejamento de biópsia."
    ],
    "a": 2,
    "explanations": [
      "Testes guiados pela história podem pesquisar infecções em paralelo. A persistência do linfonodo e os sintomas constitucionais justificam agilizar a avaliação.",
      "O PET-TC pode auxiliar no estadiamento em situações apropriadas. A captação também ocorre em condições inflamatórias e não estabelece a histologia.",
      "A adenopatia inexplicada com sintomas constitucionais merece avaliação prioritária. O estudo de tecido pode definir se há neoplasia e, se houver, qual é o subtipo."
    ],
    "why": "A persistência e os sintomas gerais aumentam a suspeita de doença relevante. Linfoma, outras neoplasias e determinadas infecções continuam no diferencial. O encaminhamento prioritário permite investigar a causa e selecionar a amostra.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer#non-hodgkin-lymphoma"
  },
  "dl-linfoma:1": {
    "version": 2,
    "title": "Etapa 2 — Limite da citologia",
    "patient": "A punção aspirativa realizada na avaliação inicial sugere proliferação linfoide, sem permitir classificação. O linfonodo é superficial e sua remoção é factível, sem risco cirúrgico aumentado.",
    "ask": "Qual método de amostragem deve ser priorizado agora?",
    "o": [
      "Repetir a punção aspirativa com citometria de fluxo para classificar a população.",
      "Realizar biópsia excisional e enviar o linfonodo para estudo anatomopatológico.",
      "Realizar biópsia por agulha grossa para reduzir a extensão do procedimento."
    ],
    "a": 1,
    "explanations": [
      "A citometria pode caracterizar populações celulares. Para classificar o processo, pode ser necessário examinar a arquitetura do linfonodo, ausente na amostra aspirada.",
      "O linfonodo inteiro preserva arquitetura e fornece material para caracterização morfológica, imunofenotípica e molecular conforme a suspeita.",
      "A agulha grossa obtém tecido e pode ser apropriada quando a excisão tem risco relevante ou é impraticável. Aqui a retirada é factível e favorece uma amostra mais representativa."
    ],
    "why": "A classificação do linfoma pode depender da distribuição das células e de sua relação com a arquitetura do linfonodo. Uma amostra excisional de baixo risco permite integrar essas informações aos estudos complementares.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng52/chapter/recommendations#diagnosis"
  },
  "dl-mieloma:1": {
    "version": 2,
    "title": "Etapa 2 — Rim e cálcio",
    "patient": "Durante a investigação da gamopatia, a pessoa passa a ter vômitos e desidratação. A creatinina sobe para 2,5 mg/dL e o cálcio corrigido é de 13 mg/dL.",
    "ask": "Como devem ser conduzidas as alterações novas?",
    "o": [
      "Corrigir a hipercalcemia e investigar em paralelo a causa da disfunção renal.",
      "Corrigir a hipercalcemia e reavaliar a lesão renal após a normalização do cálcio.",
      "Corrigir a hipercalcemia e atribuir a lesão renal ao clone conhecido."
    ],
    "a": 0,
    "explanations": [
      "A hipercalcemia sintomática requer intervenção urgente. Investigar a lesão renal ao mesmo tempo permite identificar uma possível complicação do clone e outras causas reversíveis.",
      "A função renal deve ser reavaliada após o suporte. A investigação inicial ganha importância já na apresentação, pois uma lesão associada à gamopatia pode exigir intervenção hematológica rápida.",
      "O pico monoclonal estabelece a presença da gamopatia. Desidratação e hipercalcemia também podem agravar a função renal, e são necessários dados adicionais para estabelecer o nexo com o clone."
    ],
    "why": "Hipercalcemia sintomática e disfunção renal mudam a urgência. Trate o distúrbio e avalie, em paralelo, volume, medicações, cadeias leves e proteinúria. A classificação do mieloma exige integrar os achados e determinar sua relação com o clone.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/37414019/"
  },
  "dl-compressao:0": {
    "version": 2,
    "title": "Etapa 1 — Dor vertebral nova",
    "patient": "Pessoa em acompanhamento por câncer apresenta dor vertebral nova, progressiva, que a desperta à noite. Nesta avaliação, força, marcha e função esfincteriana estão preservadas.",
    "ask": "Qual é o próximo passo mais adequado?",
    "o": [
      "Acionar o fluxo oncológico prioritário e organizar ressonância da coluna.",
      "Solicitar radiografia da coluna e definir a urgência a partir do laudo.",
      "Ajustar a analgesia e reavaliar a dor na próxima consulta oncológica de rotina."
    ],
    "a": 0,
    "explanations": [
      "O antecedente oncológico e a dor progressiva noturna sustentam suspeita de metástase vertebral. A avaliação prioritária deve ocorrer mesmo com o exame neurológico inicial preservado.",
      "A radiografia tem sensibilidade insuficiente para afastar infiltração vertebral ou epidural. A ressonância é o exame indicado diante da suspeita clínica.",
      "Controle da dor e investigação podem começar em paralelo. Esperar a consulta de rotina atrasa a pesquisa de uma lesão que pode evoluir para instabilidade ou compressão."
    ],
    "why": "Dor progressiva e noturna em paciente com câncer pode preceder o déficit neurológico. Na suspeita de metástase vertebral sem sinais de compressão, a NICE orienta contato com o serviço especializado em até 24 horas e ressonância em até uma semana. Déficit motor ou esfincteriano muda a prioridade para emergência.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng234/chapter/recommendations#recognising-spinal-metastases-or-mscc"
  },
  "dl-compressao:2": {
    "version": 2,
    "title": "Etapa 3 — Medidas enquanto aguarda imagem",
    "patient": "A ressonância urgente já está sendo organizada após o início de fraqueza nas pernas e retenção urinária. A pessoa tem dor intensa ao se movimentar no leito, o que levanta suspeita de instabilidade vertebral.",
    "ask": "Quais medidas devem começar enquanto a avaliação prossegue?",
    "o": [
      "Proteger a coluna e aguardar a ressonância para decidir sobre dexametasona.",
      "Iniciar dexametasona e autorizar deambulação assistida para avaliar a estabilidade.",
      "Proteger a coluna e iniciar dexametasona enquanto prossegue o fluxo urgente."
    ],
    "a": 2,
    "explanations": [
      "A proteção é indicada pela suspeita de instabilidade. O déficit motor e a retenção urinária justificam iniciar dexametasona prontamente, enquanto se organiza a imagem.",
      "A dexametasona é apropriada. A deambulação deve aguardar a avaliação da estabilidade devido à dor mecânica intensa e aos déficits em evolução.",
      "As medidas protegem a coluna e tratam o edema associado à compressão suspeita. Iniciá-las em paralelo ajuda a preservar função sem atrasar ressonância ou avaliação especializada."
    ],
    "why": "O déficit neurológico novo torna a suspeita de compressão medular uma emergência. A combinação de dor ao movimento e possível instabilidade justifica proteção imediata da coluna. A dexametasona e o encaminhamento especializado começam em paralelo à imagem urgente.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng234/chapter/recommendations#corticosteroid-therapy"
  }
};
