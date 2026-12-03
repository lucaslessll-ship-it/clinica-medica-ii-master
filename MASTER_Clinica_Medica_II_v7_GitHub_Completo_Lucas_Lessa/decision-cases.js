/* Original educational decisions. No doses, no claim of official exam questions. */
window.MASTER_MICRO_DECISION_CASES = [
{id:'orthostatic',topic:'neuro1',period:'P2',label:'Ortostatismo',title:'Tontura ao levantar após mudança de medicação',clinical:'Adulto relata escurecimento visual ao levantar. Houve aumento de diurético e redução de ingestão. Está estável, sem déficit focal.',question:'Qual avaliação inicial melhor conecta mecanismo e segurança?',options:['Avaliar história, PA/FC em posições apropriadas, hidratação, medicamentos e ECG','Concluir epilepsia e iniciar tratamento crônico','Pedir apenas TC de crânio antes de examinar'],correct:0,why:'A relação postural e a mudança de medicação sugerem componente ortostático, mas não dispensam avaliação de risco e ECG. A investigação deve ser dirigida; epilepsia não se define por qualquer perda transitória de consciência.',ref:'SYN',short:'Postura e medicamentos ajudam a formular a hipótese; avaliar risco antes de concluir.'},
{id:'normal-eeg',topic:'neuro1',period:'P2',label:'EEG normal',title:'História sugestiva de crise, EEG de rotina normal',clinical:'Após evento com alterações testemunhadas e recuperação confusional, a hipótese clínica de crise epiléptica segue relevante. O EEG inicial não mostra descargas.',question:'Como interpretar o resultado?',options:['O EEG normal exclui epilepsia','Reclassificar automaticamente como síncope reflexa','Não excluir epilepsia; integrar história, diferenciais e investigação indicada'],correct:2,why:'O EEG é uma amostra temporal e pode ser normal. Nem esse resultado exclui epilepsia, nem a história isolada autoriza ignorar causas provocadas e diferenciais. A decisão terapêutica continua contextual.',ref:'AES',sourceUrl:'https://www.nice.org.uk/guidance/ng217/chapter/diagnosis-and-assessment-of-epilepsy',short:'EEG normal não equivale a ausência de epilepsia.'},
{id:'gbs-early-csf',topic:'neuro2',period:'P2',label:'SGB inicial',title:'Líquor normal no começo da fraqueza',clinical:'Paciente apresenta fraqueza bilateral progressiva com arreflexia. Líquor coletado no início do quadro tem proteínas dentro da referência.',question:'Qual interpretação evita falsa exclusão?',options:['Descartar SGB e dar alta pela proteína normal','Manter hipótese clínica, acompanhar função respiratória/autonômica e complementar investigação','Esperar alteração do líquor antes de avaliar a respiração'],correct:1,why:'A alteração proteica pode faltar precocemente. O diagnóstico e a segurança dependem do conjunto clínico; ENMG e acompanhamento ajudam, mas suporte necessário não deve esperar repetição do líquor.',ref:'GBS',short:'Tempo de doença modifica a sensibilidade dos exames.'},
{id:'mg-localization',topic:'neuro3',period:'P2',label:'Topografia da MG',title:'Ptose flutuante, sem alteração sensitiva',clinical:'Diplopia e ptose pioram com repetição e no fim do dia. Reflexos e sensibilidade estão preservados.',question:'Qual topografia é mais compatível?',options:['Neuropatia sensitiva distal como primeira hipótese','Lesão cortical única como explicação obrigatória','Junção neuromuscular; investigar miastenia no contexto clínico'],correct:2,why:'Fatigabilidade ocular com sensibilidade preservada favorece falha de transmissão na junção. Anticorpos e eletrofisiologia podem apoiar a investigação; o padrão não é confirmação automática nem exclui outros diferenciais.',ref:'MG',short:'Localizar a lesão precede escolher o exame.'},
{id:'mg-bulbar',topic:'neuro3',period:'P2',label:'Risco bulbar',title:'Tosse fraca com saturação preservada',clinical:'Pessoa com MG desenvolve disfagia, voz enfraquecida e tosse ineficaz após infecção. A oximetria está normal.',question:'Qual prioridade?',options:['Avaliar urgentemente ventilação e via aérea em ambiente apropriado','Manter apenas seguimento eletivo porque a saturação é normal','Aumentar comprimidos sem examinar a função respiratória'],correct:0,why:'Oximetria preservada não afasta falência ventilatória neuromuscular. Sintomas bulbares e tosse fraca exigem avaliação urgente e suporte conforme necessidade; não se deve reduzir a decisão a um ajuste domiciliar.',ref:'MG',short:'Ventilação e proteção de via aérea não são medidas apenas pela SpO₂.'},
{id:'ms-trigger',topic:'neuro3',period:'P2',label:'Piora na EM',title:'Sintomas antigos pioram durante febre',clinical:'Paciente com EM refere piora transitória de déficit antigo durante quadro febril. Não houve ainda avaliação do foco infeccioso.',question:'Qual conduta inicial é mais fundamentada?',options:['Tratar qualquer piora como novo surto e iniciar pulso automaticamente','Pesquisar gatilho e avaliar se há surto verdadeiro antes de decidir corticoide','Descartar qualquer alteração neurológica por ter diagnóstico prévio'],correct:1,why:'Infecção e febre podem piorar sintomas prévios sem nova atividade inflamatória. É preciso avaliar o gatilho, evolução e déficit; corticoide não é resposta automática, e sinais de gravidade ainda exigem avaliação urgente.',ref:'MS',sourceUrl:'https://www.nice.org.uk/guidance/ng220/chapter/Recommendations',short:'Piora clínica e surto inflamatório não são sinônimos.'},
{id:'sle-kidney',topic:'reuma2',period:'P2',label:'LES e rim',title:'Creatinina normal, mas sedimento alterado',clinical:'Pessoa com LES apresenta proteinúria nova e hematúria glomerular, apesar de creatinina ainda dentro da referência.',question:'Qual decisão é mais apropriada?',options:['Desconsiderar doença renal porque a creatinina é normal','Aguardar edema importante para investigar','Quantificar proteinúria, avaliar sedimento/atividade e encaminhar investigação renal conforme contexto'],correct:2,why:'A creatinina pode permanecer normal no início do acometimento renal. Proteinúria e sedimento ativo em LES justificam investigação tempestiva e discussão de biópsia conforme critérios; não definem sozinhos o regime de tratamento.',ref:'LUPUSK',short:'Função renal e lesão glomerular são dimensões diferentes.'},
{id:'aps-isolated',topic:'reuma2',period:'P2',label:'Anticorpo e SAAF',title:'Anticorpo positivo sem evento clínico',clinical:'Exame isolado detecta anticorpo antifosfolípide. Não há trombose documentada nem história obstétrica compatível.',question:'Qual conclusão evita excesso terapêutico?',options:['Integrar perfil, persistência e história clínica; não diagnosticar SAAF nem anticoagular só por esse resultado','Diagnosticar SAAF trombótica automaticamente','Iniciar anticoagulação plena indefinida para qualquer resultado positivo'],correct:0,why:'Positividade laboratorial isolada não equivale à síndrome clínica. A avaliação de risco e eventual prevenção são individualizadas; não se presume indicação de anticoagulação plena por um teste isolado.',ref:'APS',short:'Distinguir marcador laboratorial de síndrome clínica.'},
{id:'ssc-renal',topic:'reuma1',period:'P2',label:'Crise renal',title:'Esclerose sistêmica, hipertensão e injúria renal',clinical:'Adulto com esclerose sistêmica apresenta elevação importante e recente da PA, oligúria e creatinina em ascensão.',question:'Qual prioridade é mais compatível com a suspeita?',options:['Pulsoterapia isolada sem avaliar o rim','Reconhecer possível crise renal e iniciar manejo urgente com equipe especializada, incluindo IECA quando diagnosticada','Reavaliar apenas na consulta de rotina'],correct:1,why:'Crise renal esclerodérmica é ameaça de órgão. IECA tem papel específico no manejo; doses elevadas de glicocorticoide podem aumentar risco em adultos, não devendo ser extrapoladas do tratamento do LES.',ref:'SSC',short:'A mesma classe de fármaco pode beneficiar uma doença e prejudicar outra.'},
{id:'sicca-medicine',topic:'reuma1',period:'P2',label:'Secura e fármacos',title:'Boca seca após nova medicação',clinical:'Pessoa refere xerostomia após iniciar medicamento com efeito anticolinérgico. Não houve avaliação de outras causas ou sinais sistêmicos.',question:'Qual abordagem evita ancoragem?',options:['Considerar Sjögren comprovado apenas pelo sintoma','Iniciar imunossupressão sem investigar','Revisar medicamentos e contexto, avaliar sinais glandulares/sistêmicos e direcionar investigação'],correct:2,why:'Secura tem causas farmacológicas e não autoimunes. Rever o contexto não exclui Sjögren, mas impede que um sintoma seja tratado como diagnóstico confirmado. A terapia sistêmica não é automática para sicca isolada.',ref:'SJOG',short:'Antes de adicionar tratamento, verificar se um fármaco explica a queixa.'},
{id:'ibd-infection',topic:'gastro',period:'P2',label:'DII ou infecção',title:'Piora da diarreia depois de antibiótico',clinical:'Paciente com DII apresenta aumento de diarreia e febre após uso de antibiótico. Ainda não houve investigação do episódio.',question:'Qual passo evita tratar uma hipótese incompleta?',options:['Investigar infecção associada, inclusive C. difficile quando pertinente, e avaliar gravidade antes de escalar imunossupressão','Atribuir toda piora à DII e aumentar corticoide automaticamente','Suspender acompanhamento porque o diagnóstico de DII já existe'],correct:0,why:'Infecção pode mimetizar ou precipitar piora de DII. A doença de base não elimina esse diferencial; gravidade, exposição e exames apropriados orientam a decisão terapêutica.',ref:'IDSA_DIARRHEA',short:'Diagnóstico prévio não explica obrigatoriamente todo sintoma novo.'},
{id:'celiac-iga',topic:'gastro',period:'P2',label:'Sorologia celíaca',title:'tTG-IgA negativa com IgA total baixa',clinical:'Paciente com má absorção e suspeita de celíaca está ingerindo glúten. tTG-IgA é negativa, mas há deficiência de IgA.',question:'Como prosseguir?',options:['Excluir celíaca pelo teste negativo','Considerar testes baseados em IgG e avaliação endoscópica conforme a suspeita','Interpretar IgA baixa como confirmação isolada de celíaca'],correct:1,why:'Deficiência de IgA limita a interpretação de um teste IgA. A investigação precisa de estratégia apropriada; nem a sorologia negativa exclui nesse contexto, nem a deficiência confirma celíaca.',ref:'CEL',short:'Conhecer a limitação do teste muda o valor do resultado negativo.'},
{id:'crc-symptoms',topic:'gastro',period:'P2',label:'CCR sintomático',title:'Anemia ferropriva e mudança intestinal',clinical:'Adulto apresenta anemia ferropriva sem causa esclarecida, perda ponderal e mudança persistente do hábito intestinal.',question:'Qual distinção organiza a investigação?',options:['Trata-se apenas de escolher um exame de rastreamento de rotina','Sintomas eliminam a necessidade de investigação se idade for baixa','É investigação diagnóstica de sinais de alarme, com avaliação apropriada e colonoscopia quando indicada'],correct:2,why:'Rastreamento de pessoas assintomáticas e investigação de sintomas são processos distintos. Sinais de alarme exigem avaliação clínica; eventual lesão precisa de confirmação histológica e estadiamento conforme achados.',ref:'CRC',short:'Uma estratégia de rastreamento não substitui investigação de sintomas.'},
{id:'myeloma-criteria',topic:'hema',period:'P2',label:'Pico monoclonal',title:'Eletroforese alterada sem avaliação completa',clinical:'Foi detectado pico monoclonal em exame. Ainda não há caracterização medular nem avaliação dos eventos definidores de mieloma.',question:'O que esse resultado permite concluir?',options:['Exige investigação e classificação; não confirma sozinho mieloma ativo','É suficiente para iniciar quimioterapia sem outros dados','Exclui qualquer doença plasmocitária se a pessoa estiver sem dor'],correct:0,why:'O espectro inclui gamopatia monoclonal, mieloma indolente e doença ativa. Clonalidade e critérios definidores, incluindo vínculo causal das alterações, são necessários para classificar; não se trata a eletroforese isoladamente.',ref:'MYELO',short:'Um biomarcador não substitui critérios de doença ativa.'},
{id:'lymphoma-tissue',topic:'hema',period:'P2',label:'Tecido no linfoma',title:'Adenopatia persistente e amostra insuficiente',clinical:'Pessoa com adenopatia persistente e sintomas constitucionais tem PAAF inespecífica. A hipótese de linfoma continua relevante.',question:'Qual próximo raciocínio é mais adequado?',options:['Considerar linfoma descartado por citologia inespecífica','Planejar amostra tecidual adequada para classificação, com a equipe responsável','Escolher esquema de tratamento apenas pelo tamanho do linfonodo'],correct:1,why:'A classificação de linfoma frequentemente requer arquitetura e estudos complementares. Uma amostra insuficiente não encerra investigação nem permite selecionar tratamento de subtipo ainda desconhecido.',ref:'LYM',short:'A qualidade da amostra faz parte do diagnóstico, não só do procedimento.'},
{id:'fn-urgency',topic:'onco',period:'P2',label:'Neutropenia febril',title:'Febre após quimioterapia, cultura ainda sem resultado',clinical:'Paciente em quimioterapia tem febre e neutropenia, com indicação de avaliação hospitalar. Culturas serão coletadas, sem resultado disponível.',question:'Qual sequência é mais segura?',options:['Esperar o agente ser identificado antes de tratar','Aguardar aparecimento de foco visível para reconhecer risco','Avaliar gravidade, coletar culturas sem atraso relevante e iniciar terapia empírica apropriada rapidamente'],correct:2,why:'Neutropenia pode reduzir os sinais locais de inflamação. A terapia empírica é tempo-dependente; cultura orienta ajuste posterior, mas não deve postergar tratamento urgente.',ref:'FN',short:'Investigar o agente e tratar o risco são ações complementares.'},
{id:'tls-potassium',topic:'onco',period:'P2',label:'Lise e eletrólitos',title:'Alteração de potássio e piora renal após terapia',clinical:'Paciente de alto risco apresenta elevação de potássio, fósforo e ácido úrico, com creatinina crescente após tratamento oncológico.',question:'O que tem prioridade?',options:['Avaliação urgente de risco elétrico/renal, monitorização e tratamento das alterações conforme protocolo','Repetir os exames em uma semana sem avaliação clínica','Tratar apenas a dor e ignorar os eletrólitos'],correct:0,why:'O padrão sugere lise tumoral e pode ameaçar ritmo cardíaco e função renal. A ação depende de gravidade, ECG e tendências; fluidos e terapia metabólica precisam ser individualizados.',ref:'TLS',short:'A ameaça imediata é a repercussão metabólica, não apenas o nome da síndrome.'},
{id:'cord-compression',topic:'onco',period:'P2',label:'Compressão medular',title:'Dor axial com déficit progressivo em pessoa com câncer',clinical:'Paciente com neoplasia apresenta dor axial nova, fraqueza progressiva em membros inferiores e alteração urinária.',question:'Qual mudança de prioridade é necessária?',options:['Radiografia normal seria suficiente para excluir compressão','Avaliação urgente para compressão medular, com exame neurológico e RM conforme protocolo','Adiar investigação até completar todo o estadiamento eletivo'],correct:1,why:'Déficit progressivo e alteração esfincteriana são sinais de ameaça neurológica. Investigação e tratamento urgentes não devem esperar estadiamento de rotina; radiografia não exclui compressão.',ref:'MSCC',short:'Preservar função neurológica muda o prazo da investigação.'},
{id:'dka-potassium',topic:'p1dm',period:'P1',label:'CAD e potássio',title:'Cetoacidose com hipocalemia importante',clinical:'Adulto com cetoacidose tem potássio de 2,8 mEq/L antes da insulinoterapia. A equipe está iniciando manejo monitorado.',question:'Qual cuidado modifica a sequência terapêutica?',options:['Iniciar insulina ignorando o potássio','A hipocalemia exclui cetoacidose','Corrigir hipocalemia e adiar insulina até segurança conforme protocolo, com monitorização'],correct:2,why:'A insulina desloca potássio para dentro das células e pode agravar hipocalemia, aumentando risco de arritmia e fraqueza. Correção e monitorização do eletrólito são essenciais; não basta tratar o valor de glicose.',ref:'DKA',short:'O tratamento de um distúrbio pode agravar outro se a sequência estiver errada.'},
{id:'hypogly-swallow',topic:'p1dm',period:'P1',label:'Hipoglicemia',title:'Baixa glicemia e rebaixamento da consciência',clinical:'Pessoa com diabetes está com glicemia baixa, consciência rebaixada e sem deglutição segura.',question:'Qual conduta evita um risco adicional?',options:['Providenciar tratamento por via apropriada e suporte; não oferecer líquidos/alimentos por boca','Dar bebida açucarada mesmo com risco de aspiração','Esperar a refeição seguinte sem intervir'],correct:0,why:'A correção é urgente, mas a via depende da consciência e da deglutição. Oferecer por boca pode causar aspiração; tratamento parenteral e suporte seguem disponibilidade e protocolo, com reavaliação.',ref:'ADA',short:'A via também é uma decisão de segurança.'},
{id:'adrenal-clock',topic:'p1neuro',period:'P1',label:'Crise adrenal',title:'Hipotensão e vômitos após suspensão de corticoide',clinical:'Pessoa com uso prolongado de corticoide desenvolve vômitos e hipotensão após suspensão. Há forte suspeita de crise adrenal.',question:'Qual sequência evita atraso perigoso?',options:['Exigir confirmação de todos os exames antes de agir','Tratar a emergência com glicocorticoide e suporte conforme protocolo; colher exames se isso não atrasar a terapia','Prescrever apenas antiemético e liberar'],correct:1,why:'Crise adrenal é emergência. A coleta pode ajudar a confirmação, mas não deve atrasar reposição e suporte em paciente com suspeita forte e instabilidade. Depois, esclarecer gatilho e estratégia de manutenção.',ref:'ADRENAL',short:'Quando o custo do atraso é alto, confirmação e estabilização têm prazos diferentes.'}
];

/* Revisões autorais de 2026.12. Cada versão mantém seu próprio gabarito e progresso. */
window.MASTER_MICRO_DECISION_REVISIONS = [
  {
    "id": "qrs",
    "version": 2,
    "label": "Ritmo cardíaco",
    "title": "Colapso durante uma corrida",
    "clinical": "Mulher de 26 anos, com QT prolongado documentado, cai durante uma corrida. Está confusa, com pulso carotídeo presente e PA de 72 × 40 mmHg. O monitor mostra taquicardia de QRS largo sustentada, com os complexos variando continuamente em amplitude e direção ao redor da linha de base.",
    "question": "Qual intervenção tem prioridade para interromper o ritmo?",
    "options": [
      "Aplicar cardioversão elétrica sincronizada com os complexos ventriculares.",
      "Administrar sulfato de magnésio intravenoso como primeira intervenção.",
      "Aplicar choque não sincronizado com energia de desfibrilação."
    ],
    "correct": 2,
    "optionComments": [
      "A cardioversão sincronizada é indicada na taquicardia monomórfica instável com pulso. A variação dos complexos na forma polimórfica compromete a sincronização confiável.",
      "O magnésio pode ajudar a controlar recorrências de torsades de pointes no contexto de QT longo. Com o ritmo sustentado e a perfusão comprometida, a intervenção elétrica tem prioridade.",
      "A taquicardia ventricular polimórfica sustentada exige choque não sincronizado imediato. A presença de pulso permite avaliar a perfusão, mas a morfologia do ritmo determina o modo do choque."
    ],
    "why": "A hipotensão e a confusão indicam hipoperfusão. A variação dos complexos em taquicardia de QRS largo sugere taquicardia ventricular polimórfica. A AHA orienta choque não sincronizado imediato para interromper esse ritmo sustentado. Após a reversão, o QT longo orienta a investigação e o controle de recorrências.",
    "short": "TV polimórfica sustentada exige choque não sincronizado imediato.",
    "sourceUrl": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
  },
  {
    "id": "gb",
    "version": 2,
    "label": "Suporte neurológico",
    "title": "Fraqueza progressiva no hospital",
    "clinical": "Homem de 54 anos apresenta cinco dias de fraqueza ascendente e arreflexia após diarreia. Durante a observação, a tosse fica fraca e ele passa a engasgar com a própria saliva. A capacidade vital forçada cai de 22 para 15 mL/kg em quatro horas. A SpO₂ é de 97% em ar ambiente.",
    "question": "Qual medida de suporte tem prioridade agora?",
    "options": [
      "Preparar intubação precoce e acionar a terapia intensiva.",
      "Iniciar ventilação não invasiva e observar a resposta.",
      "Iniciar imunoglobulina e reavaliar ventilação após a infusão."
    ],
    "correct": 0,
    "optionComments": [
      "A queda de mais de 30% da capacidade vital, o valor atual de 15 mL/kg e os engasgos indicam risco de deterioração ventilatória e perda de proteção da via aérea.",
      "Neste quadro, o comprometimento bulbar dificulta o manejo de secreções e eleva o risco de aspiração. A máscara pode atrasar o estabelecimento de uma via aérea protegida.",
      "A imunoglobulina é uma opção de tratamento da síndrome de Guillain–Barré. Sua ação leva tempo, enquanto o risco de falência ventilatória já exige suporte."
    ],
    "why": "Na suspeita de Guillain–Barré, a tendência da função ventilatória e a capacidade de proteger a via aérea ajudam a definir o nível de suporte. A queda rápida da capacidade vital e o comprometimento bulbar exigem avaliação intensiva e planejamento da via aérea. A saturação pode estar preservada no início da falência ventilatória neuromuscular.",
    "short": "Capacidade vital em queda e dificuldade com secreções exigem suporte intensivo.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/jns.12594"
  },
  {
    "id": "lpa",
    "version": 2,
    "label": "Hematologia",
    "title": "Sangramento gengival e equimoses",
    "clinical": "Mulher de 36 anos procura atendimento por sangramento gengival e equimoses espontâneas. Tem 2.100 leucócitos/mm³, 19.000 plaquetas/mm³ e fibrinogênio de 90 mg/dL. O esfregaço mostra promielócitos anormais com feixes de bastonetes de Auer. A pesquisa de PML::RARA está em andamento.",
    "question": "O que iniciar enquanto a confirmação molecular está pendente?",
    "options": [
      "Corrigir a coagulopatia e iniciar tretinoína após o laudo molecular.",
      "Corrigir a coagulopatia e iniciar tretinoína na suspeita de LPA.",
      "Corrigir a coagulopatia e iniciar trióxido de arsênio na suspeita clínica."
    ],
    "correct": 1,
    "optionComments": [
      "O suporte hemostático deve começar já. Adiar a tretinoína até o laudo prolonga a exposição à coagulopatia associada à leucemia promielocítica aguda.",
      "A morfologia e a coagulopatia sustentam suspeita forte. A tretinoína (ATRA) e o suporte com hemocomponentes são iniciados imediatamente, com avaliação hematológica e confirmação em paralelo.",
      "O trióxido de arsênio pode compor a indução após confirmação genética. Na fase de suspeita, a medicação indicada imediatamente é a tretinoína."
    ],
    "why": "A hemorragia grave é uma causa de morte precoce na leucemia promielocítica aguda. A tretinoína induz diferenciação dos promielócitos, enquanto o suporte transfusional corrige a depleção de plaquetas e fibrinogênio.",
    "short": "Suspeita de LPA com coagulopatia pede tretinoína e suporte hemostático imediatos.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/"
  },
  {
    "id": "orthostatic",
    "version": 2,
    "label": "Pré-síncope",
    "title": "Mal-estar ao sair da cama",
    "clinical": "Mulher de 67 anos, em uso de anti-hipertensivos, refere escurecimento visual no primeiro minuto após ficar de pé. Melhora ao sentar. A dose de diurético aumentou há quatro dias e ela tem bebido menos água. Está estável, com exame neurológico e ECG de repouso sem alterações.",
    "question": "Qual avaliação inicial testa melhor o mecanismo sugerido pela história?",
    "options": [
      "Medir pressão e frequência cardíaca em decúbito e durante os três primeiros minutos em pé.",
      "Solicitar monitorização eletrocardiográfica ambulatorial para correlacionar os sintomas com o ritmo cardíaco.",
      "Solicitar teste de inclinação em mesa basculante para documentar a resposta à mudança de postura."
    ],
    "correct": 0,
    "optionComments": [
      "Compare os valores após cerca de cinco minutos em decúbito com medidas por volta de um e três minutos em pé. Observe se a alteração de pressão coincide com os sintomas.",
      "A monitorização ambulatorial é útil quando há suspeita arrítmica. O padrão postural repetido e a relação com diurese aumentada tornam a medida ortostática mais informativa como primeiro passo.",
      "O teste de inclinação pode esclarecer quadros reflexos ou ortostáticos quando a avaliação inicial fica inconclusiva. A ortostase ativa é a primeira medida disponível neste caso."
    ],
    "why": "O ortostatismo desloca volume para os membros inferiores. Diurético e ingestão reduzida podem limitar a compensação. Uma queda sustentada de pelo menos 20 mmHg na sistólica ou 10 mmHg na diastólica até três minutos em pé caracteriza hipotensão ortostática clássica. Correlacione o achado com os sintomas e o contexto dos medicamentos.",
    "short": "A medida postural compara a pressão em decúbito com a dos primeiros três minutos em pé.",
    "sourceUrl": "https://academic.oup.com/eurheartj/article/39/21/1883/4939241"
  },
  {
    "id": "normal-eeg",
    "version": 2,
    "label": "Evento paroxístico",
    "title": "Episódio testemunhado em casa",
    "clinical": "Mulher de 31 anos tem um episódio testemunhado de abalos no braço direito seguidos de perda de consciência. Depois, permanece confusa por cerca de 20 minutos. Glicemia, ECG e exame neurológico após recuperação estão normais. O EEG de rotina em vigília feito após o episódio não mostra descargas epileptiformes.",
    "question": "Qual é a melhor próxima estratégia para complementar o EEG?",
    "options": [
      "Manter a hipótese de crise e repetir um EEG de rotina em vigília.",
      "Manter a hipótese de crise e considerar EEG após privação de sono.",
      "Manter a hipótese de crise e solicitar de imediato EEG ambulatorial prolongado."
    ],
    "correct": 1,
    "optionComments": [
      "Repetir o registro em vigília pode captar alterações intermitentes. Após um EEG de rotina normal, o registro com privação de sono é a estratégia complementar favorecida neste contexto.",
      "O início motor focal e a confusão após o evento sustentam a hipótese de crise. A privação de sono pode aumentar o rendimento do próximo EEG.",
      "O EEG ambulatorial pode ser considerado se os registros de rotina e após privação de sono forem normais e a incerteza diagnóstica persistir."
    ],
    "why": "O EEG de rotina amostra apenas parte da atividade cerebral entre eventos. Um exame normal pode ocorrer em pessoas que tiveram crise epiléptica. Neste caso, a descrição testemunhada sustenta a investigação, incluindo a possibilidade de EEG após privação de sono. O diagnóstico e a decisão terapêutica continuam dependentes da avaliação clínica e do risco de recorrência.",
    "short": "Ao interpretar um EEG normal, mantenha em vista a história testemunhada.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng217/chapter/diagnosis-and-assessment-of-epilepsy"
  },
  {
    "id": "gbs-early-csf",
    "version": 2,
    "label": "Investigação neurológica",
    "title": "Fraqueza que começou nas pernas",
    "clinical": "Homem de 40 anos apresenta parestesias distais, fraqueza bilateral progressiva e reflexos profundos ausentes. O líquor coletado no terceiro dia de fraqueza tem 3 leucócitos/mm³ e proteína de 34 mg/dL, dentro do intervalo de referência. Não há nível sensitivo nem alteração esfincteriana.",
    "question": "Como interpretar a proteína normal ao investigar a causa da fraqueza?",
    "options": [
      "Priorizar miopatia aguda diante do líquor sem elevação da proteína.",
      "Repetir a punção antes de caracterizar a hipótese neuropática.",
      "Manter a hipótese neuropática e prosseguir com o eletrodiagnóstico."
    ],
    "correct": 2,
    "optionComments": [
      "Uma proteína normal na primeira semana pode ocorrer na síndrome de Guillain–Barré. As parestesias e a arreflexia sustentam a investigação neuropática.",
      "Uma punção posterior pode mostrar dissociação albuminocitológica. A hipótese clínica e o eletrodiagnóstico já podem ser avaliados enquanto o líquor está normal.",
      "A elevação da proteína pode surgir após os primeiros dias de fraqueza. Estudos eletrodiagnósticos ajudam a sustentar a topografia e a avaliar diagnósticos diferenciais."
    ],
    "why": "A dissociação albuminocitológica, elevação da proteína com pouca ou nenhuma pleocitose, apoia a síndrome de Guillain–Barré quando presente. Na primeira semana o líquor e a eletroneuromiografia ainda podem estar normais. Interprete ambos à luz do tempo de evolução e do padrão clínico.",
    "short": "A sensibilidade da proteína no líquor aumenta com o tempo de doença.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/ene.16073"
  },
  {
    "id": "mg-localization",
    "version": 2,
    "label": "Sintomas oculares",
    "title": "Visão dupla que varia ao longo do dia",
    "clinical": "Mulher de 34 anos nota visão dupla e queda alternante das pálpebras. Ao manter o olhar para cima, a pálpebra desce progressivamente e melhora após breve repouso. Pupilas, reflexos tendíneos e sensibilidade estão preservados.",
    "question": "Qual localização explica melhor a combinação de achados?",
    "options": [
      "Falha da transmissão na placa motora dos músculos oculares.",
      "Comprometimento dos nervos oculomotores no seio cavernoso.",
      "Comprometimento primário das fibras dos músculos extraoculares."
    ],
    "correct": 0,
    "optionComments": [
      "A força diminui com uso sustentado e melhora com repouso, um padrão de fatigabilidade compatível com falha de transmissão neuromuscular.",
      "Uma lesão no seio cavernoso costuma produzir déficits de nervos cranianos com distribuição anatômica mais fixa. A alternância de lados e a melhora rápida após repouso favorecem outra topografia.",
      "Miopatias extraoculares podem causar ptose e diplopia. A flutuação rápida com esforço seguido de repouso aponta mais fortemente para uma falha de transmissão."
    ],
    "why": "Na miastenia, a margem de segurança da transmissão entre nervo e músculo cai, e o esforço repetido torna a fraqueza aparente. Ptose e diplopia fatigáveis com pupilas preservadas favorecem essa topografia. Anticorpos e estudos neurofisiológicos podem apoiar o diagnóstico após a avaliação clínica.",
    "short": "Fatigabilidade ocular reversível com repouso localiza a falha na junção neuromuscular.",
    "sourceUrl": "https://pn.bmj.com/content/25/5/422"
  },
  {
    "id": "mg-bulbar",
    "version": 2,
    "label": "Piora neuromuscular",
    "title": "Piora da fala após uma infecção",
    "clinical": "Mulher de 49 anos com miastenia gravis tem voz anasalada e engasgos repetidos após uma infecção respiratória. A tosse é fraca e ela precisa cuspir a saliva porque tem dificuldade para engoli-la. A SpO₂ é de 98% em ar ambiente.",
    "question": "Qual conduta tem prioridade nesta avaliação?",
    "options": [
      "Iniciar ventilação não invasiva e acompanhar a resposta pela oximetria.",
      "Acionar cuidados intensivos e avaliar a proteção imediata da via aérea.",
      "Aumentar piridostigmina por via oral e acompanhar a resposta da deglutição."
    ],
    "correct": 1,
    "optionComments": [
      "A ventilação não invasiva pode ser útil em casos selecionados. Dificuldade importante com secreções e tosse fraca aumentam o risco de aspiração e exigem avaliação da via aérea.",
      "O manejo ineficaz de saliva indica risco bulbar mesmo com saturação normal. A equipe precisa avaliar ventilação, tosse e capacidade de proteger a via aérea em ambiente apropriado.",
      "A via oral oferece risco neste grau de disfagia. A piridostigmina pode aumentar secreções e seu ajuste não resolve a necessidade imediata de proteção da via aérea."
    ],
    "why": "A oximetria mede oxigenação. A dificuldade de manejar secreções é um sinal clínico de risco para a via aérea, mesmo antes de alterações da SpO₂. A equipe de terapia intensiva deve avaliar ventilação e capacidade de proteger a via aérea, podendo indicar intubação precoce.",
    "short": "Secreções acumuladas e tosse fraca exigem avaliação da via aérea apesar da SpO₂ preservada.",
    "sourceUrl": "https://pn.bmj.com/content/25/5/422"
  },
  {
    "id": "ms-trigger",
    "version": 2,
    "label": "Mudança funcional",
    "title": "Dificuldade para caminhar durante febre",
    "clinical": "Mulher de 38 anos com esclerose múltipla e discreta fraqueza residual na perna esquerda estava estável havia seis meses. Nas últimas 12 horas, apresentou febre de 38,6 °C, disúria e piora da força na mesma perna. Está hemodinamicamente estável e sem novos achados neurológicos além da piora do déficit antigo.",
    "question": "Qual é o primeiro passo mais adequado?",
    "options": [
      "Iniciar pulso de metilprednisolona e investigar a febre em paralelo.",
      "Solicitar ressonância para determinar se surgiu nova atividade inflamatória.",
      "Investigar e tratar provável infecção urinária e reavaliar a força."
    ],
    "correct": 2,
    "optionComments": [
      "O pulso pode ser indicado para um surto incapacitante após avaliação. Neste início febril com sintomas urinários, é prioritário investigar a infecção antes de decidir pelo corticoide.",
      "A ressonância pode ajudar se a piora persistir ou surgirem achados atípicos. Neste momento, febre, disúria e retorno de um déficit antigo favorecem investigar o gatilho primeiro.",
      "Infecção e febre podem agravar temporariamente a condução em vias já desmielinizadas. A evolução após controle do gatilho ajuda a distinguir essa piora de um surto inflamatório."
    ],
    "why": "O início do déficit antigo junto à febre e disúria sugere exacerbação transitória associada a infecção. Investigue o foco urinário e reavalie o exame neurológico após tratar o gatilho. Piora persistente após controle da infecção, déficit novo ou sinais de gravidade exigem nova avaliação com atenção à possibilidade de surto ou outra causa.",
    "short": "Na piora de déficit antigo com febre, investigue o gatilho e reavalie a função.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng220/chapter/Recommendations"
  },
  {
    "id": "sle-kidney",
    "version": 2,
    "label": "Seguimento do LES",
    "title": "Retorno ambulatorial",
    "clinical": "Mulher de 28 anos com lúpus eritematoso sistêmico tem relação proteína/creatinina urinária de 0,85 g/g em duas amostras e cilindros hemáticos. A creatinina permanece em 0,8 mg/dL.",
    "question": "Qual é a melhor próxima conduta diante desses achados?",
    "options": [
      "Iniciar um IECA para a proteinúria e repetir os exames renais após oito semanas.",
      "Encaminhar para avaliação nefrológica e biópsia renal, investigando atividade do lúpus em paralelo.",
      "Definir nefrite proliferativa pelo sedimento e escolher o esquema de indução sem biópsia."
    ],
    "correct": 1,
    "optionComments": [
      "O bloqueio do sistema renina-angiotensina pode reduzir a proteinúria. Aguardar sua resposta, porém, atrasa a investigação dos cilindros hemáticos.",
      "Proteinúria acima de 0,5 g/g em LES sustenta a avaliação para biópsia. Cilindros hemáticos reforçam a suspeita mesmo com filtração preservada.",
      "O sedimento aponta lesão glomerular. A ACR orienta glicocorticoide inicial prontamente na suspeita de nefrite enquanto se aguarda a biópsia. A classe histológica e a atividade da nefrite orientam o esquema definitivo."
    ],
    "why": "A proteinúria persistente e o sedimento ativo indicam lesão renal mesmo com creatinina normal. A biópsia ajuda a definir a classe, a atividade e a cronicidade da lesão, dados que mudam o tratamento.",
    "short": "Sedimento e proteinúria mostram lesão glomerular. Creatinina ajuda a estimar filtração.",
    "sourceUrl": "https://doi.org/10.1002/acr.25528"
  },
  {
    "id": "aps-isolated",
    "version": 2,
    "label": "Achado laboratorial",
    "title": "Um anticorpo positivo",
    "clinical": "Mulher de 37 anos, sem doença autoimune, trombose ou morbidade obstétrica, tem anticardiolipina IgM em título baixo numa amostra colhida durante infecção respiratória. Anticoagulante lúpico e anti-β₂-glicoproteína I são negativos.",
    "question": "Qual é a melhor conduta diante desse primeiro resultado?",
    "options": [
      "Prescrever AAS em baixa dose e confirmar a persistência antes de decidir se mantém.",
      "Reavaliar o painel após pelo menos 12 semanas e orientar controle dos fatores de risco vascular.",
      "Repetir o painel em quatro semanas e definir a persistência se o segundo exame for positivo."
    ],
    "correct": 1,
    "optionComments": [
      "AAS para prevenção primária é recomendado pela EULAR para portadores assintomáticos com perfil de alto risco. Uma IgM isolada de baixo título não preenche esse perfil.",
      "O intervalo mínimo de 12 semanas diferencia persistência de positividade transitória. Sem manifestação compatível ou perfil de alto risco, o manejo inicial é conservador.",
      "Um segundo resultado em quatro semanas ainda pode refletir a mesma positividade transitória. O intervalo exigido para demonstrar persistência é de pelo menos 12 semanas."
    ],
    "why": "O significado clínico de anticorpos antifosfolípides depende do tipo, título, persistência e história clínica. Uma anticardiolipina IgM isolada de baixo título durante infecção tem valor limitado para definir risco e não justifica antitrombótico de rotina.",
    "short": "Interprete o anticorpo pelo perfil e pela história clínica.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11034817/"
  },
  {
    "id": "ssc-renal",
    "version": 2,
    "label": "Esclerose sistêmica",
    "title": "Elevação recente da pressão",
    "clinical": "Mulher de 48 anos com esclerose sistêmica cutânea difusa apresenta pressão de 188/114 mmHg, antes em torno de 115/75. A creatinina subiu de 0,9 para 2,1 mg/dL em três dias, com oligúria.",
    "question": "Qual estratégia deve ter prioridade no manejo hospitalar?",
    "options": [
      "Introduzir captopril e titular em ambiente monitorizado, acompanhando pressão e função renal.",
      "Introduzir nicardipino sob monitorização e adiar o IECA até a recuperação renal.",
      "Introduzir losartana no lugar do IECA para reduzir o risco de elevação da creatinina."
    ],
    "correct": 0,
    "optionComments": [
      "O quadro sugere crise renal esclerodérmica. O IECA deve ser iniciado prontamente, com titulação e monitorização hospitalar.",
      "Outros anti-hipertensivos podem ser associados se necessário. Adiar o IECA até a creatinina cair perde a oportunidade de tratar o mecanismo central da crise.",
      "O IECA é a primeira escolha na crise. A evidência para substituí-lo de rotina por um bloqueador do receptor de angiotensina é insuficiente."
    ],
    "why": "Hipertensão abrupta e lesão renal aguda na esclerose sistêmica difusa sugerem crise renal esclerodérmica. A isquemia vascular renal intensifica a ativação do sistema renina-angiotensina. O IECA trata esse componente e deve ser iniciado mesmo com a creatinina elevada.",
    "short": "No contexto certo, hipertensão abrupta e lesão renal mudam a escolha inicial.",
    "sourceUrl": "https://doi.org/10.1136/ard-2024-226430"
  },
  {
    "id": "sicca-medicine",
    "version": 2,
    "label": "Sintomas glandulares",
    "title": "Boca seca recente",
    "clinical": "Mulher de 57 anos começou a usar oxibutinina para bexiga hiperativa há um mês. Duas semanas depois passou a sentir boca seca. Ela não refere secura ocular nem tem aumento de glândulas salivares.",
    "question": "Qual é a estratégia inicial mais adequada para esclarecer a queixa?",
    "options": [
      "Solicitar anti-SSA e programar biópsia de glândula salivar mantendo o esquema medicamentoso atual.",
      "Medir o fluxo salivar durante o uso da oxibutinina e usar um valor baixo para atribuir causa autoimune.",
      "Rever opções de tratamento com o prescritor e reavaliar a secura após um ajuste seguro."
    ],
    "correct": 2,
    "optionComments": [
      "Anti-SSA e biópsia têm papel quando a suspeita clínica de Sjögren é consistente. A relação temporal com oxibutinina torna útil avaliar primeiro uma causa reversível.",
      "O fluxo salivar reduzido documenta hipofunção, mas o efeito anticolinérgico também reduz esse fluxo. O teste durante a exposição tem interpretação limitada.",
      "A oxibutinina tem efeito antimuscarínico e pode reduzir a secreção salivar. Rever o tratamento com o prescritor permite avaliar uma possível causa sem interromper o cuidado urológico."
    ],
    "why": "A relação temporal e o efeito antimuscarínico tornam a oxibutinina uma causa provável. Se a secura persistir após ajuste seguro ou surgirem achados oculares, glandulares ou sistêmicos, a investigação de Sjögren ganha prioridade. A avaliação objetiva da secura precisa considerar a exposição a anticolinérgicos.",
    "short": "A sequência temporal e a farmacologia ajudam a interpretar a xerostomia.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5650478/"
  },
  {
    "id": "ibd-infection",
    "version": 2,
    "label": "Retocolite em acompanhamento",
    "title": "Aumento recente das evacuações",
    "clinical": "Homem de 34 anos com retocolite ulcerativa em remissão clínica sob vedolizumabe passa a ter quatro evacuações líquidas por dia há quatro dias, depois de usar amoxicilina com clavulanato. Está afebril, hidratado, com sinais vitais normais, sem sangramento ou dor intensa. A calprotectina fecal está elevada.",
    "question": "Qual é a melhor próxima etapa da avaliação?",
    "options": [
      "Intensificar o tratamento da colite e repetir a calprotectina em duas semanas.",
      "Colher fezes para pesquisar C. difficile e enteropatógenos bacterianos antes de intensificar o tratamento.",
      "Solicitar retossigmoidoscopia com biópsias para investigar colite por CMV antes de ajustar o imunobiológico."
    ],
    "correct": 1,
    "optionComments": [
      "Calprotectina elevada indica inflamação intestinal. Pode aumentar na atividade da retocolite e na colite infecciosa, e por isso não distingue as duas causas.",
      "Diarreia após antibiótico torna C. difficile prioritário. Em piora de DII, investigar também enteropatógenos bacterianos ajuda a orientar a escalada do tratamento.",
      "Colite por CMV é um diagnóstico relevante sobretudo em retocolite grave ou refratária, por exemplo a corticoide. O imunobiológico por si só não torna a biópsia a primeira etapa deste cenário estável."
    ],
    "why": "A remissão prévia da retocolite, a exposição a antibiótico e o início recente pedem investigação infecciosa em fezes. A calprotectina informa que há inflamação. Testes microbiológicos investigam sua etiologia. A investigação de infecção oportunista, como CMV em biópsias colônicas, é dirigida pelo contexto, particularmente na colite grave ou refratária.",
    "short": "Calprotectina mede inflamação. Teste de fezes pesquisa o agente.",
    "sourceUrl": "https://academic.oup.com/ecco-jcc/article/20/7/jjag071/8728072"
  },
  {
    "id": "celiac-iga",
    "version": 2,
    "label": "Má absorção",
    "title": "Uma sorologia negativa",
    "clinical": "Mulher de 34 anos, ainda ingerindo glúten diariamente, tem diarreia crônica, perda de peso e deficiência de ferro. Anti-transglutaminase IgA é negativo, e IgA total confirmada é inferior a 7 mg/dL, com IgG e IgM normais.",
    "question": "Como a deficiência de IgA muda a estratégia diagnóstica?",
    "options": [
      "Solicitar sorologia baseada em IgG e programar biópsias duodenais mantendo o glúten na dieta.",
      "Repetir o anti-transglutaminase IgA com outro método e reservar as biópsias para resultado positivo.",
      "Solicitar HLA-DQ2/DQ8 e confirmar a doença sem biópsia se houver um haplótipo de risco."
    ],
    "correct": 0,
    "optionComments": [
      "Anti-transglutaminase IgG ou antipeptídeo de gliadina deamidada IgG contornam a deficiência. A suspeita alta de má absorção sustenta biópsias mesmo com IgG negativa.",
      "Trocar o método de detecção não corrige a baixa produção de IgA. Condicionar a endoscopia à positividade IgA pode atrasar o diagnóstico.",
      "A ausência de HLA compatível pode ajudar a excluir doença celíaca em situações selecionadas. A presença de DQ2 ou DQ8, sozinha, é insuficiente para confirmar."
    ],
    "why": "A deficiência de IgA reduz o valor de uma sorologia IgA negativa. Utilize testes validados em IgG e complemente com biópsias duodenais diante de forte suspeita de má absorção. Manter glúten até a investigação preserva o rendimento dos exames.",
    "short": "A imunoglobulina disponível define qual sorologia é interpretável.",
    "sourceUrl": "https://doi.org/10.1002/ueg2.70119"
  },
  {
    "id": "crc-symptoms",
    "version": 2,
    "label": "Avaliação digestiva",
    "title": "Consulta por perda de peso",
    "clinical": "Homem de 59 anos perdeu 6 kg sem intenção e tem mudança do hábito intestinal há três meses. Hemoglobina é 9,8 g/dL e ferritina 7 ng/mL, sem causa conhecida para a perda de ferro. O teste imunoquímico fecal (FIT) foi negativo no mês passado.",
    "question": "Que conduta é mais apropriada para investigar o conjunto de achados?",
    "options": [
      "Repetir o FIT em curto intervalo e encaminhar para colonoscopia se houver resultado positivo.",
      "Repor ferro e encaminhar para endoscopia se a hemoglobina deixar de responder ao tratamento.",
      "Encaminhar para investigação endoscópica, incluindo colonoscopia diagnóstica apesar do FIT negativo."
    ],
    "correct": 2,
    "optionComments": [
      "O FIT pode ajudar na triagem, mas um resultado negativo não encerra a investigação diante de suspeita clínica alta. Repeti-lo como pré-requisito pode atrasar o diagnóstico.",
      "A reposição pode normalizar a hemoglobina mesmo com uma lesão ainda presente. A investigação da causa deve ocorrer em paralelo.",
      "Anemia ferropriva sem causa, perda de peso e mudança persistente do hábito intestinal indicam avaliação diagnóstica. A colonoscopia permite identificar e biopsiar uma lesão."
    ],
    "why": "Este paciente tem sinais de alarme que exigem investigação diagnóstica. Um FIT negativo reduz, mas não elimina, a probabilidade de câncer colorretal. A avaliação da anemia ferropriva em homem adulto também pode exigir endoscopia digestiva alta, conforme o conjunto clínico.",
    "short": "Sinais de alarme mantêm a indicação de investigar mesmo com FIT negativo.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng12/chapter/Recommendations-organised-by-site-of-cancer#colorectal-cancer"
  },
  {
    "id": "myeloma-criteria",
    "version": 2,
    "label": "Doenças plasmocitárias",
    "title": "Avaliação do pico monoclonal",
    "clinical": "Homem de 64 anos tem proteína monoclonal de 2,3 g/dL e 32% de plasmócitos clonais na medula. Cálcio, hemoglobina e função renal estão normais, e a tomografia não mostra lesões líticas. A ressonância demonstra duas lesões focais medulares inequívocas de 7 e 9 mm.",
    "question": "Como esse quadro deve ser classificado pelos critérios do IMWG?",
    "options": [
      "Gamopatia monoclonal de significado indeterminado, pelo pico sérico abaixo de 3 g/dL.",
      "Mieloma indolente, pela ausência de critérios CRAB na avaliação clínica e tomográfica.",
      "Mieloma ativo, pela presença de duas lesões focais medulares na ressonância."
    ],
    "correct": 2,
    "optionComments": [
      "O valor sérico atende a um dos limites de gamopatia monoclonal de significado indeterminado, mas 32% de plasmócitos clonais supera seu limite medular de menos de 10%.",
      "A ausência de CRAB, isoladamente, não define mieloma indolente. As lesões na ressonância já são um evento definidor de mieloma.",
      "Com pelo menos 10% de plasmócitos clonais, mais de uma lesão focal de pelo menos 5 mm na ressonância satisfaz um critério SLiM."
    ],
    "why": "O diagnóstico de mieloma ativo pode ser feito diante de plasmócitos clonais medulares em pelo menos 10% e um evento definidor de mieloma. Mesmo sem lesões líticas na tomografia ou outras alterações CRAB, duas lesões focais de 7 e 9 mm na ressonância atendem ao componente de imagem dos critérios SLiM.",
    "short": "Além de CRAB, biomarcadores SLiM podem definir doença ativa.",
    "sourceUrl": "https://www.myeloma.org/international-myeloma-working-group-imwg-criteria-diagnosis-multiple-myeloma"
  },
  {
    "id": "lymphoma-tissue",
    "version": 2,
    "label": "Hematologia",
    "title": "Adenopatia cervical persistente",
    "clinical": "Homem de 57 anos tem sudorese noturna, perda ponderal e um linfonodo supraclavicular de 3 cm, palpável e em crescimento há seis semanas. A punção aspirativa mostrou células linfoides atípicas sem classificação. Há suspeita de linfoma, e a avaliação cirúrgica considera o linfonodo acessível e o risco baixo.",
    "question": "Qual estratégia de amostragem é preferível agora?",
    "options": [
      "Realizar biópsia excisional do linfonodo para classificação do subtipo histológico.",
      "Realizar biópsia por agulha grossa para classificação do subtipo histológico.",
      "Repetir a punção aspirativa do linfonodo com citometria de fluxo."
    ],
    "correct": 0,
    "optionComments": [
      "O linfonodo íntegro permite examinar o padrão de crescimento e fornece material para estudos complementares. Diante de acesso fácil e baixo risco cirúrgico, é a amostra preferida.",
      "A agulha grossa pode obter tecido útil, sobretudo quando a excisão traz risco relevante. Neste cenário, a excisão oferece melhor avaliação da arquitetura.",
      "A citometria pode caracterizar uma população celular, porém a punção aspirativa limita a avaliação da arquitetura e pode deixar o subtipo indefinido."
    ],
    "why": "O subtipo de linfoma depende do aspecto das células, da maneira como ocupam o linfonodo e dos marcadores identificados em estudos complementares. Uma amostra que preserva a arquitetura melhora a classificação.",
    "short": "Linfonodo acessível e suspeita de linfoma favorecem amostra excisional.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng52/chapter/Recommendations#type-of-biopsy"
  },
  {
    "id": "fn-urgency",
    "version": 2,
    "label": "Oncologia",
    "title": "Febre após quimioterapia",
    "clinical": "Homem de 64 anos apresenta temperatura de 38,6 °C nove dias após quimioterapia para leucemia mieloide aguda. A contagem de neutrófilos é de 90/mm³, com previsão de permanecer abaixo de 500/mm³ por mais de sete dias. Está hemodinamicamente estável, sem foco ao exame e sem alergia a betalactâmicos. As hemoculturas já foram colhidas.",
    "question": "Qual cobertura empírica iniciar durante a avaliação hospitalar?",
    "options": [
      "Iniciar imediatamente piperacilina-tazobactam intravenosa.",
      "Iniciar imediatamente ceftriaxona intravenosa.",
      "Iniciar imediatamente ertapenem intravenoso."
    ],
    "correct": 0,
    "optionComments": [
      "A neutropenia profunda e prolongada indica alto risco. Piperacilina-tazobactam é um dos betalactâmicos intravenosos com atividade antipseudomonas adequados para cobertura empírica, conforme a microbiologia local.",
      "A ceftriaxona cobre vários agentes comunitários, mas não oferece cobertura confiável contra Pseudomonas, um patógeno relevante neste cenário.",
      "O ertapenem tem espectro amplo, incluindo muitas enterobactérias, mas não é ativo contra Pseudomonas. A cobertura antipseudomonas é necessária neste cenário de alto risco."
    ],
    "why": "A neutropenia profunda reduz a capacidade de conter uma infecção e pode atenuar os sinais de foco. As culturas ajudam a ajustar o esquema depois, e o antibiótico empírico deve ser iniciado na avaliação inicial.",
    "short": "Neutropenia febril de alto risco pede cobertura antipseudomonas imediata.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11836497/"
  },
  {
    "id": "tls-potassium",
    "version": 2,
    "label": "Oncologia",
    "title": "Oligúria após início do tratamento",
    "clinical": "Homem de 49 anos com linfoma agressivo desenvolve oligúria 18 horas após a primeira quimioterapia. Tem potássio de 7,2 mmol/L, fósforo de 6,8 mg/dL, ácido úrico de 12 mg/dL e creatinina de 2,4 mg/dL, ante 0,9 mg/dL no dia anterior. Mantém pulso e pressão arterial, com ondas T apiculadas e alargamento novo do QRS.",
    "question": "Qual medida protege de imediato o miocárdio enquanto se organiza a redução do potássio?",
    "options": [
      "Administrar insulina intravenosa com glicose.",
      "Providenciar hemodiálise de urgência.",
      "Administrar cálcio intravenoso sob monitorização."
    ],
    "correct": 2,
    "optionComments": [
      "Insulina com glicose deve ser usada para deslocar potássio para o interior das células. O efeito leva tempo, e o QRS alargado já indica toxicidade cardíaca.",
      "Diálise pode ser necessária para remover potássio diante da lesão renal e da oligúria. Sua preparação leva tempo, durante o qual o efeito elétrico precisa ser tratado.",
      "O cálcio intravenoso antagoniza rapidamente o efeito da hipercalemia sobre a excitabilidade cardíaca. O nível sérico de potássio ainda requer medidas de redução e remoção."
    ],
    "why": "A lise tumoral explica a elevação combinada de potássio, fósforo e ácido úrico. Na presença de alargamento do QRS pela hipercalemia, a proteção elétrica é imediata e as medidas para reduzir o potássio seguem em paralelo.",
    "short": "QRS alargado na hipercalemia pede proteção cardíaca imediata.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/6-summary-of-clinical-practice-guideline-for-hyperkalaemia/6-2-section-ii-hospital/"
  },
  {
    "id": "cord-compression",
    "version": 2,
    "label": "Oncologia",
    "title": "Dor dorsal e alteração urinária",
    "clinical": "Mulher de 62 anos em tratamento de câncer de mama apresenta dor na região torácica da coluna há dez dias. Desde ontem, tem dificuldade para caminhar e retenção urinária. Ao exame, há fraqueza em ambas as pernas e um nível sensitivo no tronco. A ressonância está disponível e não há contraindicação.",
    "question": "Qual exame de imagem deve receber prioridade?",
    "options": [
      "Solicitar tomografia urgente de toda a coluna.",
      "Solicitar ressonância urgente de toda a coluna.",
      "Solicitar ressonância urgente da coluna torácica."
    ],
    "correct": 1,
    "optionComments": [
      "A tomografia é alternativa quando a ressonância é contraindicada. Neste caso, a ressonância está disponível e oferece melhor avaliação da medula e do componente epidural.",
      "A ressonância de toda a coluna deve ser feita o quanto antes, sempre em até 24 horas na suspeita de compressão medular metastática. A extensão do exame permite localizar mais de um foco.",
      "Limitar o exame à coluna torácica pode deixar focos adicionais sem avaliação. O nível sensitivo ajuda no exame neurológico, mas a imagem inicial deve cobrir toda a coluna."
    ],
    "why": "Fraqueza bilateral, nível sensitivo e retenção urinária em pessoa com câncer indicam possível compressão medular metastática. A avaliação urgente da equipe e a dexametasona diante de déficit neurológico devem ser providenciadas enquanto se organiza a imagem.",
    "short": "Déficit neurológico novo com câncer exige avaliação e ressonância urgente de toda a coluna.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng234/chapter/recommendations#imaging-investigations"
  },
  {
    "id": "dka-potassium",
    "version": 2,
    "label": "Endocrinologia",
    "title": "Vômitos e respiração profunda",
    "clinical": "Mulher de 24 anos com diabetes tipo 1 interrompeu a insulina após um dia de vômitos. Chega com respiração profunda, glicose de 460 mg/dL, pH venoso de 7,21, beta-hidroxibutirato de 5,1 mmol/L e potássio de 2,8 mmol/L. A reposição volêmica e a monitorização já começaram.",
    "question": "Como sequenciar o tratamento da cetoacidose após esse resultado?",
    "options": [
      "Iniciar potássio e insulina juntos, com ajuste após os primeiros controles.",
      "Iniciar potássio e bicarbonato e aguardar correção da acidemia para usar insulina.",
      "Repor potássio e iniciar insulina quando a concentração ultrapassar 3,5 mmol/L."
    ],
    "correct": 2,
    "optionComments": [
      "A insulina iniciada com potássio em 2,8 mmol/L pode agravar a hipocalemia antes que a reposição faça efeito, com risco de arritmia e fraqueza muscular.",
      "Com pH de 7,21, bicarbonato não é indicado de rotina e pode agravar a hipocalemia. O critério para iniciar insulina neste caso é a recuperação do potássio.",
      "O consenso de 2024 orienta reposição quando o potássio inicial está abaixo de 3,5 mmol/L e início da insulina quando exceder 3,5 mmol/L, com monitorização."
    ],
    "why": "A diurese osmótica e os vômitos depletam o potássio corporal. A insulina desloca potássio para dentro das células, o que agrava a hipocalemia já presente na admissão.",
    "short": "Potássio inicial de 2,8 mmol/L na cetoacidose exige reposição antes da insulina.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  {
    "id": "hypogly-swallow",
    "version": 2,
    "label": "Endocrinologia",
    "title": "Sonolência antes da refeição",
    "clinical": "Homem de 63 anos com diabetes recebeu insulina rápida, mas o almoço atrasou. Na enfermaria está sonolento, não consegue engolir sob comando e tem glicemia capilar de 34 mg/dL. O acesso venoso está pérvio, e a equipe inicia o suporte de via aérea.",
    "question": "Qual é a primeira escolha para corrigir a glicemia nesta situação?",
    "options": [
      "Administrar glicose pela via intravenosa.",
      "Administrar gel de glicose pela via bucal.",
      "Administrar glucagon pela via intramuscular."
    ],
    "correct": 0,
    "optionComments": [
      "Com o acesso venoso já disponível, a glicose intravenosa eleva prontamente a glicemia sem depender da deglutição. Reavalie a glicemia e a consciência após a correção.",
      "O gel requer deglutição segura. Na sonolência descrita, a via bucal expõe o paciente a aspiração.",
      "Glucagon intramuscular é uma alternativa útil se o acesso venoso estiver indisponível ou demorar. Um acesso pérvio favorece a oferta direta de glicose."
    ],
    "why": "O rebaixamento do nível de consciência é compatível com neuroglicopenia. O manejo da via aérea e a correção da glicose devem ocorrer prontamente, usando a via disponível que evita aspiração.",
    "short": "Deglutição insegura e acesso pérvio favorecem glicose intravenosa.",
    "sourceUrl": "https://aci.health.nsw.gov.au/ecat/adult/hypoglycaemia"
  },
  {
    "id": "adrenal-clock",
    "version": 2,
    "label": "Endocrinologia",
    "title": "Vômitos, fraqueza e pressão baixa",
    "clinical": "Homem de 52 anos interrompeu a prednisona, que usava diariamente havia seis meses, há quatro dias. Tem vômitos repetidos, fraqueza, pressão de 78/46 mmHg e sódio de 128 mmol/L. O acesso intravenoso foi obtido e os resultados de cortisol e ACTH podem demorar.",
    "question": "Ao suspeitar de crise adrenal, qual é a sequência inicial?",
    "options": [
      "Iniciar solução salina intravenosa e aguardar cortisol e ACTH para dar hidrocortisona.",
      "Iniciar solução salina e hidrocortisona intravenosas durante a avaliação inicial.",
      "Iniciar solução salina intravenosa e repor a prednisona habitual por via oral."
    ],
    "correct": 1,
    "optionComments": [
      "O soro ajuda a restaurar o volume circulante. Aguardar o resultado para repor glicocorticoide deixa parte da causa do choque sem tratamento.",
      "Hipotensão e vômitos após suspensão do glicocorticoide justificam hidrocortisona parenteral e reposição volêmica imediatas. Colha exames se isso puder ser feito sem atrasar a terapia.",
      "Os vômitos comprometem a absorção oral, e a dose habitual pode ser insuficiente na crise. Instabilidade hemodinâmica exige glicocorticoide parenteral."
    ],
    "why": "O uso prolongado de prednisona pode suprimir o eixo hipotálamo-hipófise-adrenal. Com a suspensão, a deficiência de cortisol prejudica a resposta vascular ao estresse e contribui para a hipotensão.",
    "short": "Suspeita de crise adrenal com instabilidade pede hidrocortisona parenteral e volume imediatos.",
    "sourceUrl": "https://www.endocrine.org/clinical-practice-guidelines/glucocorticoid-induced-adrenal-insufficiency"
  }
];
