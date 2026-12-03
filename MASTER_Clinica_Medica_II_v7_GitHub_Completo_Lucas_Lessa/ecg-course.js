window.MASTER_ECG_QUESTION_REVISIONS = {
  "m1_1": {
    "version": 2,
    "q": "Na velocidade de 25 mm/s, o pulso de calibração de 1 mV mede 5 mm. Como isso afeta as medidas no traçado?",
    "o": [
      "Interpretar voltagens e tempos como se o traçado tivesse o ganho convencional.",
      "Ajustar a interpretação das voltagens e manter a medida dos tempos.",
      "Ajustar a interpretação dos tempos e manter a medida das voltagens.",
      "Ajustar a interpretação das voltagens e dos tempos pelo mesmo fator."
    ],
    "a": 1,
    "rationales": [
      "Os critérios em milímetros pressupõem ganho de 10 mm/mV. Neste traçado, 1 mV é representado por 5 mm.",
      "O ganho de 5 mm/mV reduz a dimensão vertical à metade. A base horizontal segue a velocidade de 25 mm/s.",
      "O ganho atua na altura das ondas. Para mudar a conversão dos intervalos, seria preciso mudar a velocidade.",
      "O ganho vertical e a velocidade horizontal são controles independentes. Apenas o primeiro difere do padrão descrito."
    ],
    "why": "A conversão vertical é 5 mm por mV. Para aplicar critérios em milímetros definidos em 10 mm/mV, converta a voltagem ou ajuste a amplitude aparente. Os intervalos permanecem interpretáveis na escala de tempo impressa.",
    "sourceUrl": "https://doi.org/10.1161/CIRCULATIONAHA.106.180200"
  },
  "m2_2": {
    "version": 2,
    "o": [
      "Usar a estabilidade de uma alteração para afastar uma síndrome coronariana aguda.",
      "Identificar alterações novas ao compará-las com o padrão basal do paciente.",
      "Usar a frequência prévia para corrigir a medida dos intervalos no exame atual.",
      "Classificar a gravidade de um achado pelo intervalo de tempo entre os exames."
    ],
    "a": 1,
    "rationales": [
      "A cronicidade de um achado ajuda a interpretá-lo, mas sintomas novos podem ter causa aguda mesmo com ECG semelhante.",
      "A comparação esclarece se alterações de condução ou repolarização já eram conhecidas ou apareceram no contexto atual.",
      "Intervalos dependentes da frequência devem ser avaliados com a frequência do traçado atual.",
      "A distância entre exames não define gravidade. Integre o tipo de alteração, sintomas e evolução."
    ],
    "why": "Um ECG anterior é particularmente útil quando bloqueios ou alterações de repolarização dificultam interpretar o exame atual. A comparação complementa a avaliação clínica e não deve retardar atendimento urgente.",
    "sourceUrl": "https://www.jacc.org/doi/full/10.1016/j.jacc.2022.08.750"
  },
  "m3_2": {
    "version": 2,
    "q": "O ECG mostra taquicardia regular de QRS estreito a 150 bpm. Ao examinar as derivações inferiores, observam-se ondas atriais contínuas em serrilha a aproximadamente 300/min. Qual ritmo explica o traçado?",
    "o": [
      "Taquicardia atrial focal com condução atrioventricular em proporção fixa.",
      "Flutter atrial com condução atrioventricular em proporção de 2 para 1.",
      "Taquicardia por reentrada nodal atrioventricular com ativação atrial retrógrada.",
      "Fibrilação atrial com transmissão ventricular regular em frequência elevada."
    ],
    "a": 1,
    "rationales": [
      "Taquicardia focal pode ter bloqueio AV. A atividade atrial contínua, sem linha isoelétrica clara e com serrilha inferior, favorece flutter.",
      "Atividade atrial regular próxima de 300/min e ventricular de 150/min descreve duas ondas atriais para cada QRS, no padrão de flutter.",
      "Na reentrada nodal típica, a ativação atrial retrógrada se relaciona a cada ciclo da reentrada. Serrilha atrial sustentada a 300/min sugere outro mecanismo.",
      "A fibrilação atrial tem atividade atrial desorganizada. As ondas regulares e repetitivas deste exame sustentam flutter."
    ],
    "why": "Uma taquicardia estreita regular a 150/min deve levantar suspeita de flutter, mas a frequência isolada não o diagnostica. A morfologia e a relação da atividade atrial com os QRS resolvem o caso.",
    "sourceUrl": "https://doi.org/10.1093/eurheartj/ehz467"
  },
  "m4_0": {
    "version": 2,
    "q": "Onda P, QRS e onda T são predominantemente negativos em DI. aVR é globalmente positivo e a progressão de R nas precordiais esquerdas está preservada. Qual explicação é mais provável?",
    "o": [
      "Dextrocardia com orientação direita do coração no plano torácico.",
      "Troca entre os eletrodos do braço direito e do braço esquerdo.",
      "Troca entre o eletrodo do braço esquerdo e o da perna esquerda.",
      "Ritmo atrial ectópico com ativação atrial dirigida para a direita."
    ],
    "a": 1,
    "rationales": [
      "A dextrocardia também pode tornar DI negativo e aVR positivo. Em precordiais esquerdas, a progressão de R costuma estar invertida ou atenuada.",
      "A troca entre os braços inverte DI e permuta aVR com aVL sem alterar as precordiais.",
      "A troca do braço com a perna altera outro conjunto de derivações dos membros. Ela não produz a inversão típica de DI com permuta esperada de aVR e aVL.",
      "Ritmo ectópico pode mudar a onda P, mas não explica a inversão simultânea das polaridades de P, QRS e T em DI."
    ],
    "why": "A polaridade invertida de DI com precordiais preservadas sugere reversão dos eletrodos dos braços. Confirme o posicionamento e repita o ECG.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10685096/"
  },
  "m7_0": {
    "version": 2,
    "o": [
      "A soma é de 37 mm e fica abaixo do limiar de 40 mm.",
      "A soma é de 37 mm e ultrapassa o limiar de 35 mm.",
      "A diferença é de 7 mm e fica abaixo do limiar de 35 mm.",
      "O resultado é inconclusivo até obter a altura de R em V6."
    ],
    "a": 1,
    "rationales": [
      "O corte clássico para Sokolow–Lyon é 35 mm no ganho padrão, portanto 37 mm o ultrapassam.",
      "Some a profundidade de S em V1 à maior R entre V5 e V6. A soma disponível de 37 mm já atinge o critério.",
      "O método soma a magnitude de duas deflexões. Subtrair a profundidade da onda S altera o cálculo.",
      "V6 pode oferecer uma onda R maior, mas não torna negativa uma soma que já passa do limiar usando V5."
    ],
    "why": "S em V1 mais a maior R de V5 ou V6 é o índice de Sokolow–Lyon. A soma atinge o critério eletrocardiográfico de voltagem, que não confirma isoladamente hipertrofia anatômica.",
    "sourceUrl": "https://doi.org/10.1161/CIRCULATIONAHA.108.191097"
  },
  "m8_2": {
    "version": 2,
    "o": [
      "Inversão da onda T em V5 e V6, com QRS predominantemente positivo.",
      "Alargamento do QRS para 150 ms, com onda R entalhada em DI.",
      "Supradesnivelamento do ST de 2 mm na mesma direção do QRS.",
      "Ausência de onda q em V6, acompanhada de onda R alargada."
    ],
    "a": 2,
    "rationales": [
      "Onda T em direção oposta ao QRS pode ser alteração secundária do bloqueio.",
      "QRS alargado e entalhes fazem parte da morfologia do BRE. Eles não demonstram oclusão aguda.",
      "O supra concordante de pelo menos 1 mm integra os critérios de Sgarbossa. Com sintomas compatíveis, ele reforça fortemente a suspeita de infarto agudo.",
      "Ausência de q lateral é esperada pela sequência de ativação septal no BRE."
    ],
    "why": "No bloqueio de ramo esquerdo é comum haver discordância secundária de ST e T. Supra concordante favorece lesão coronariana aguda e deve ser valorizado no contexto clínico.",
    "sourceUrl": "https://doi.org/10.1056/NEJM199602223340801"
  },
  "m9_0": {
    "version": 2,
    "q": "Em ECG de repouso com linha de base estável e segmento TP bem visível, onde medir o desvio de ST para aplicar o critério de supra na suspeita de oclusão coronariana?",
    "o": [
      "Medir no pico de R e usar o segmento TP como referência.",
      "Medir no ponto J e usar o segmento TP como referência.",
      "Medir 80 ms após o ponto J e usar o segmento TP como referência.",
      "Medir no início da onda T e usar o segmento TP como referência."
    ],
    "a": 1,
    "rationales": [
      "O pico de R ainda pertence ao QRS e mede uma deflexão de despolarização ventricular.",
      "O ponto J é a junção entre o fim do QRS e o início do ST. Com TP bem visível, compare com essa linha isoelétrica.",
      "Tempos fixos após J podem ser usados em outros protocolos. Os limiares de supra para o ECG inicial de síndrome coronariana são definidos no ponto J.",
      "O início de T varia com a forma do traçado. Ele não é o instante de medição padronizado para o critério perguntado."
    ],
    "why": "Na avaliação inicial de oclusão coronariana, a elevação de ST é quantificada no ponto J em relação à linha de base. Um segmento TP bem definido ajuda a reconhecê-la.",
    "sourceUrl": "https://doi.org/10.1161/CIR.0000000000000617"
  },
  "m9_1": {
    "version": 2,
    "o": [
      "Isquemia subendocárdica anterior, com alterações primárias nas precordiais direitas.",
      "Infarto de parede posterior, registrado em imagem de espelho nas precordiais anteriores.",
      "Sobrecarga ventricular direita, com alterações secundárias nas precordiais direitas.",
      "Bloqueio de ramo direito, com alteração secundária do ST em V1 a V3."
    ],
    "a": 1,
    "rationales": [
      "Infradesnivelamento anterior pode ocorrer por isquemia subendocárdica. A combinação com R proeminente e T positiva torna importante pesquisar acometimento posterior.",
      "As derivações anteriores podem registrar a lesão posterior em espelho. V7–V9 acrescentam uma observação direta do território.",
      "Sobrecarga direita pode dar onda R proeminente, mas o padrão de repolarização secundária frequentemente inclui T negativa. Integre eixo e demais derivações.",
      "Bloqueio de ramo direito teria alteração de condução compatível, como QRS largo e R terminal proeminente. O conjunto descrito favorece pesquisar lesão posterior."
    ],
    "why": "Infra de ST em V1–V3 com T positiva e R proeminente deve levantar a hipótese de oclusão com acometimento posterior. As derivações V7–V9 podem demonstrar supra nesse território.",
    "sourceUrl": "https://doi.org/10.1093/eurheartj/ehad191"
  },
  "m10_0": {
    "version": 2,
    "q": "Homem de 35 anos com dor torácica tem elevação de ST de 2,0 mm no ponto J em V2 e V3, sem bloqueio de ramo ou hipertrofia ventricular esquerda. Como interpretar esse valor pelo limiar eletrocardiográfico convencional?",
    "o": [
      "Preenche o critério por atingir o limiar de 1,0 mm em V2 e V3.",
      "Fica abaixo do limiar de 2,5 mm aplicável às derivações V2 e V3.",
      "Preenche o critério por atingir o limiar de 2,0 mm em V2 e V3.",
      "Fica abaixo do limiar de 3,0 mm aplicável às derivações V2 e V3."
    ],
    "a": 1,
    "rationales": [
      "O corte geral de 1,0 mm não se aplica a V2–V3, que têm limiares específicos por idade e sexo.",
      "Para homens com menos de 40 anos, o limiar convencional em V2–V3 é 2,5 mm. Dois milímetros ficam abaixo dele.",
      "O valor de 2,0 mm em V2–V3 aplica-se a homens a partir de 40 anos.",
      "O caso fica abaixo do limiar correto, mas 3,0 mm não é o ponto de corte adotado para essa faixa."
    ],
    "why": "Em homem de 35 anos, 2,0 mm em V2 e V3 não preenchem o limiar isolado de 2,5 mm. A ausência desse critério não exclui oclusão. Integre o quadro e repita a avaliação conforme necessidade.",
    "sourceUrl": "https://doi.org/10.1161/CIR.0000000000000617"
  },
  "m10_1": {
    "version": 2,
    "q": "Em paciente com supradesnivelamento de ST em DII, DIII e aVF, qual complemento do ECG ajuda a pesquisar extensão direita sem atrasar o fluxo de reperfusão?",
    "o": [
      "Registrar V7–V9 e avaliar se há extensão da lesão para a parede posterior.",
      "Registrar V3R e V4R para avaliar possível acometimento do ventrículo direito.",
      "Registrar V1 e V2 em espaços mais altos para investigar padrão precordial alto.",
      "Registrar V5 e V6 e investigar se há extensão da lesão para a parede lateral."
    ],
    "a": 1,
    "rationales": [
      "V7–V9 podem identificar extensão posterior, mas não são as derivações direitas que respondem à pergunta.",
      "As derivações precordiais direitas, em especial V4R, avaliam infarto de ventrículo direito associado ao infarto inferior.",
      "Precordiais direitas altas são usadas em contextos específicos, como investigação de padrão de Brugada. Não substituem V3R e V4R.",
      "V5–V6 são precordiais laterais esquerdas. Elas não foram desenhadas para pesquisar diretamente acometimento do ventrículo direito."
    ],
    "why": "Infarto inferior pode se estender ao ventrículo direito. Registre as derivações direitas em paralelo ao atendimento, sem atrasar o fluxo de reperfusão.",
    "sourceUrl": "https://doi.org/10.1093/eurheartj/ehad191"
  },
  "m10_2": {
    "version": 2,
    "o": [
      "Injúria epicárdica difusa, como na pericardite com elevação difusa de ST.",
      "Isquemia subendocárdica extensa, possível em doença multiarterial ou de tronco.",
      "Injúria inferior focal, como na oclusão associada a supra em DII, DIII e aVF.",
      "Lesão posterior localizada, registrada por imagem de espelho apenas em V1–V3."
    ],
    "a": 1,
    "rationales": [
      "Na pericardite típica o supra é difuso e aVR tende a mostrar infra. A combinação perguntada tem outro significado.",
      "O padrão sugere isquemia subendocárdica global. Pode ocorrer em doença multiarterial ou de tronco, sem localizar sozinho a anatomia.",
      "Lesão aguda inferior costuma ter elevação nas derivações inferiores, diferente do infra disseminado.",
      "Lesão posterior pode causar infra anterior localizado. A distribuição difusa aponta para outro padrão."
    ],
    "why": "Infra difuso de ST com supra em aVR é um padrão de alto risco no contexto apropriado. Doença coronária extensa e desequilíbrio importante de oferta e consumo são causas possíveis. O traçado não estabelece, sozinho, oclusão aguda do tronco.",
    "sourceUrl": "https://doi.org/10.1093/eurheartj/ehad191"
  },
  "m11_0": {
    "version": 2,
    "q": "Em uma mulher com ritmo regular a 60 bpm, o QT medido é de 480 ms. Qual QT corrigido se obtém pela fórmula de Bazett?",
    "o": [
      "440 ms.",
      "480 ms.",
      "500 ms.",
      "530 ms."
    ],
    "a": 1,
    "rationales": [
      "O ajuste não encurta o QT a essa frequência. O RR é de um segundo.",
      "QTc por Bazett é QT dividido pela raiz de RR em segundos. Para RR de um segundo, o divisor é um.",
      "O valor de 500 ms é um marcador clínico de risco usado em outros contextos, mas não é o resultado do cálculo.",
      "Esse valor exigiria um RR mais curto para o mesmo QT medido. O ritmo regular de 60 bpm fornece RR de um segundo."
    ],
    "why": "No ritmo regular a 60 bpm, RR = 1 s. Pela fórmula de Bazett, QTc = 480 ms. O valor requer interpretação com o contexto, a qualidade da medida e outras informações clínicas.",
    "sourceUrl": "https://doi.org/10.1161/CIRCULATIONAHA.108.191096"
  },
  "m12_2": {
    "version": 2,
    "q": "Idosa com fibrilação atrial teve a dose do betabloqueador aumentada. O ECG mostra frequência ventricular de 35 bpm, intervalos RR irregularmente irregulares e ausência de ondas P organizadas. Como classificar o ritmo?",
    "o": [
      "Fibrilação atrial com bloqueio AV total e escape ventricular regular.",
      "Fibrilação atrial com resposta ventricular lenta e intervalos irregulares.",
      "Ritmo juncional de escape com ativação atrial retrógrada após os QRS.",
      "Bradicardia sinusal com condução preservada entre ondas P sinusais e QRS."
    ],
    "a": 1,
    "rationales": [
      "Bloqueio AV completo durante FA costuma produzir escape regular, mesmo com atividade atrial fibrilatória.",
      "Atividade atrial desorganizada e RR irregular mantêm o diagnóstico de FA. A frequência de 35 bpm caracteriza resposta lenta.",
      "Escape juncional tende a ser regular e pode ter P retrógrada. Ele não explica o padrão irregular descrito.",
      "Na bradicardia sinusal, esperam-se ondas P sinusais antes dos QRS. O traçado descrito não as apresenta."
    ],
    "why": "O aumento do betabloqueador pode contribuir para reduzir condução pelo nó AV, mas o traçado não estabelece sozinho a causa. Avalie medicações, sintomas e doença de condução conforme o quadro.",
    "sourceUrl": "https://doi.org/10.1093/eurheartj/ehae176"
  },
  "m14_2": {
    "version": 2,
    "q": "Paciente com QT longo adquirido tem episódios recorrentes e autolimitados de taquicardia ventricular polimórfica, com QRS que gira em torno da linha de base. Entre os episódios mantém pulso e perfusão. Qual medida inicial ajuda a prevenir recorrências?",
    "o": [
      "Iniciar amiodarona intravenosa e corrigir o potássio, com monitorização do QT.",
      "Administrar magnésio intravenoso e corrigir o potássio, removendo fatores do QT longo.",
      "Iniciar betabloqueador intravenoso e corrigir o potássio, mantendo a frequência baixa.",
      "Iniciar lidocaína intravenosa para isquemia e reservar magnésio para outra recorrência."
    ],
    "a": 1,
    "rationales": [
      "Amiodarona pode prolongar o QT e agravar torsades no contexto de QT longo adquirido.",
      "Magnésio intravenoso, correção eletrolítica e retirada de gatilhos tratam recorrências de torsades com QT longo.",
      "Bradicardia e pausas podem favorecer recorrências no QT longo adquirido. Betabloqueio agudo com bradicardia não é a estratégia do caso.",
      "Lidocaína pode ter papel na TV polimórfica por isquemia com QT normal. O traçado basal com QT prolongado favorece magnésio."
    ],
    "why": "Trate recorrências de torsades associada a QT longo com magnésio e correção dos precipitantes. Se os episódios persistirem associados a pausas, discuta aumento da frequência. Uma TV polimórfica sustentada requer choque não sincronizado imediato.",
    "sourceUrl": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
  },
  "m15_0": {
    "version": 2,
    "o": [
      "Colher potássio sérico e iniciar tratamento após confirmação laboratorial.",
      "Colher potássio em paralelo e administrar cálcio intravenoso sob monitorização.",
      "Iniciar insulina com glicose e reservar cálcio para persistência do QRS largo.",
      "Administrar bicarbonato como primeira medida e repetir o ECG antes do cálcio."
    ],
    "a": 1,
    "rationales": [
      "A confirmação é útil, mas o conjunto de insuficiência renal e alterações elétricas graves exige tratamento imediato.",
      "O cálcio estabiliza a membrana miocárdica na suspeita de hipercalemia com alterações significativas de ECG. Colheita e tratamento podem andar em paralelo.",
      "Insulina e glicose deslocam potássio para o intracelular. São complementares e não substituem a estabilização elétrica imediata com cálcio.",
      "Bicarbonato pode ser adjuvante em contextos selecionados, especialmente em acidemia. Não substitui cálcio para proteger o miocárdio nesse ECG."
    ],
    "why": "QRS alargado, ondas T apiculadas e ondas P não identificáveis em insuficiência renal sugerem toxicidade elétrica por hipercalemia. O cálcio age sobre o miocárdio sem reduzir o potássio, e as medidas para reduzi-lo devem ser organizadas em paralelo.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC7448835/"
  }
};
/* Fim das revisões editoriais. */
/* Curso de ECG em camadas. Texto autoral, com as referências de base em REFS.
   Progresso salvo dentro de store.study.ecg. Imagens reais vêm da base privada
   (LessonImages), nunca do repositório. */
const ECGCourse=(()=>{
'use strict';

const REFS={
  esc2023:{t:'Byrne RA, et al. 2023 ESC Guidelines for the management of acute coronary syndromes. Eur Heart J. 2023;44(38):3720-826.',u:'https://doi.org/10.1093/eurheartj/ehad191'},
  udmi4:{t:'Thygesen K, et al. Fourth Universal Definition of Myocardial Infarction (2018). Circulation. 2018;138(20):e618-51.',u:'https://doi.org/10.1161/CIR.0000000000000617'},
  aha2009:{t:'Rautaharju PM, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, parte IV: o segmento ST, a onda T e U e o intervalo QT. Circulation. 2009;119(10):e241-50.',u:'https://doi.org/10.1161/CIRCULATIONAHA.108.191096'},
  surawicz:{t:'Surawicz B, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, parte III: distúrbios de condução intraventricular. Circulation. 2009;119(10):e235-40.',u:'https://doi.org/10.1161/CIRCULATIONAHA.108.191095'},
  hancock:{t:'Hancock EW, et al. AHA/ACCF/HRS recommendations for the standardization and interpretation of the electrocardiogram, parte V: hipertrofia e aumento de câmaras. Circulation. 2009;119(10):e251-61.',u:'https://doi.org/10.1161/CIRCULATIONAHA.108.191097'},
  sgarbossa:{t:'Sgarbossa EB, et al. Electrocardiographic diagnosis of evolving acute myocardial infarction in the presence of left bundle-branch block. N Engl J Med. 1996;334(8):481-7.',u:'https://doi.org/10.1056/NEJM199602223340801'},
  smith:{t:'Smith SW, et al. Diagnosis of ST-elevation myocardial infarction in the presence of left bundle branch block with the ST-elevation to S-wave ratio in a modified Sgarbossa rule. Ann Emerg Med. 2012;60(6):766-76.',u:'https://doi.org/10.1016/j.annemergmed.2012.07.119'},
  esc2022va:{t:'Zeppenfeld K, et al. 2022 ESC Guidelines for the management of patients with ventricular arrhythmias and the prevention of sudden cardiac death. Eur Heart J. 2022;43(40):3997-4126.',u:'https://doi.org/10.1093/eurheartj/ehac262'},
  esc2021pace:{t:'Glikson M, et al. 2021 ESC Guidelines on cardiac pacing and cardiac resynchronization therapy. Eur Heart J. 2021;42(35):3427-520.',u:'https://doi.org/10.1093/eurheartj/ehab364'},
  esc2024af:{t:'Van Gelder IC, et al. 2024 ESC Guidelines for the management of atrial fibrillation. Eur Heart J. 2024;45(36):3314-414.',u:'https://doi.org/10.1093/eurheartj/ehae176'},
  brugada2019:{t:'Brugada J, et al. 2019 ESC Guidelines for the management of patients with supraventricular tachycardia. Eur Heart J. 2020;41(5):655-720.',u:'https://doi.org/10.1093/eurheartj/ehz467'},
  litfl:{t:'Life in the Fast Lane. ECG Library: QT interval.',u:'https://litfl.com/qt-interval-ecg-library/'}
};

const MODULES=[

{id:'m1',layer:'Camada 1 · Fundamentos',title:'Como o ECG é registrado',min:20,
 summary:'O papel, a calibração e as doze derivações. Sem isso, qualquer medida que você fizer depois está errada.',
 goals:['Converter quadradinhos em milissegundos e em milivolts.','Dizer o que cada derivação enxerga e em que plano.','Checar calibração e velocidade antes de interpretar.'],
 sections:[
  {h:'O papel',p:['Na velocidade padrão de 25 mm/s, cada quadradinho de 1 mm vale 0,04 s (40 ms) e cada quadradão de 5 mm vale 0,20 s (200 ms). Cinco quadradões seguidos são 1 segundo. Na amplitude padrão de 10 mm/mV, cada quadradinho vale 0,1 mV e cada quadradão vale 0,5 mV.','O pulso de calibração aparece no início do traçado como um degrau retangular. Com 10 mm/mV ele sobe 10 mm, ou dois quadradões. Se o degrau estiver pela metade, o aparelho está em 5 mm/mV e todas as amplitudes estão reduzidas à metade: critérios de sobrecarga e de baixa voltagem passam a não valer. Olhe o degrau antes de qualquer outra coisa.']},
  {h:'O layout padrão',p:['O traçado de 12 derivações é impresso em quatro colunas de 2,5 segundos cada, totalizando 10 segundos. A primeira coluna traz I, II e III; a segunda, aVR, aVL e aVF; a terceira, V1, V2 e V3; a quarta, V4, V5 e V6. Embaixo vem uma ou mais tiras de ritmo, geralmente II ou V1, que cobrem os 10 segundos inteiros.','Isso tem uma consequência prática: o número de QRS na tira de ritmo multiplicado por 6 é a frequência cardíaca média, e isso vale mesmo quando o ritmo é irregular.']},
  {h:'As derivações',table:{head:['Plano','Derivações','O que enxergam'],rows:[['Frontal','I, II, III, aVR, aVL, aVF','Vetores para cima e para baixo, para a direita e para a esquerda'],['Horizontal','V1 a V6','Vetores para frente e para trás, para a direita e para a esquerda']]},after:'As derivações do plano frontal vêm dos eletrodos dos membros; as do plano horizontal, dos eletrodos do tórax.'},
  {h:'Onde colocar os eletrodos precordiais',list:['V1: quarto espaço intercostal, borda esternal direita.','V2: quarto espaço intercostal, borda esternal esquerda.','V4: quinto espaço intercostal, linha hemiclavicular esquerda.','V3: entre V2 e V4.','V5: mesma altura de V4, linha axilar anterior.','V6: mesma altura de V4, linha axilar média.','Posição errada é a causa mais comum de pseudo-alteração. V1 e V2 colocados alto demais simulam padrão de Brugada e apagam a onda R inicial.']},
  {h:'Agrupamentos por parede',table:{head:['Parede','Derivações','Artéria mais associada'],rows:[['Inferior','II, III, aVF','Coronária direita na maioria; circunflexa em parte dos casos'],['Lateral alta','I, aVL','Circunflexa ou primeiro ramo diagonal'],['Anterosseptal','V1 a V2','Ramos septais da descendente anterior'],['Anterior','V3 a V4','Descendente anterior'],['Lateral baixa','V5 a V6','Circunflexa ou descendente anterior distal'],['Posterior','V7 a V9 (imagem em espelho em V1 a V3)','Circunflexa ou coronária direita'],['Ventrículo direito','V3R e V4R','Coronária direita proximal']]},after:'aVR não olha uma parede: ela olha a cavidade por dentro, de cima. Por isso costuma ser a imagem espelhada das demais.'}
 ],
 pitfalls:['Interpretar amplitude sem conferir o pulso de calibração.','Medir intervalos sem conferir a velocidade do papel.','Chamar de alteração o que é troca de eletrodo.','Esquecer que V1 a V3 altos demais produzem traçado falsamente anormal.','Laudar sem olhar a tira de ritmo, que é onde a arritmia aparece.'],
 quiz:[
  {q:'Um intervalo mede 5 quadradinhos na velocidade padrão. Quanto tempo ele representa?',o:['40 ms','100 ms','200 ms','500 ms'],a:2,why:'Cada quadradinho vale 40 ms a 25 mm/s, então 5 quadradinhos somam 200 ms, que é também o tamanho de um quadradão.'},
  {q:'O pulso de calibração sobe apenas 5 mm. O que isso muda na sua leitura?',o:['Nada, a calibração não afeta o traçado','As amplitudes estão pela metade e os critérios de voltagem não se aplicam diretamente','Os intervalos estão pela metade','O ritmo não pode ser avaliado'],a:1,why:'Calibração de 5 mm/mV reduz todas as amplitudes à metade. Os tempos continuam corretos, mas critérios de sobrecarga e de baixa voltagem precisam ser corrigidos.'},
  {q:'Qual derivação olha a cavidade ventricular de cima e costuma ser a imagem espelhada das demais?',o:['aVL','aVF','aVR','V1'],a:2,why:'aVR não representa uma parede. Em geral mostra o inverso do vetor principal, e por isso o QRS normal em aVR é negativo.'}
 ],refs:['aha2009']},

{id:'m2',layer:'Camada 1 · Fundamentos',title:'Ondas, intervalos e a ordem de leitura',min:22,
 summary:'O vocabulário do traçado e a sequência fixa que impede você de ver o óbvio e perder o resto.',
 goals:['Nomear corretamente cada deflexão do QRS.','Separar segmento de intervalo.','Aplicar a mesma ordem de leitura em todo traçado, sempre.'],
 sections:[
  {h:'As deflexões',p:['A onda P é a despolarização atrial. O complexo QRS é a despolarização ventricular. A onda T é a repolarização ventricular. A onda U, quando aparece, vem logo depois da T e é mais evidente nas precordiais médias e na bradicardia.','Segmento não inclui onda: o segmento PR vai do fim da P ao início do QRS, e o segmento ST vai do fim do QRS ao início da T. Intervalo inclui onda: o intervalo PR vai do início da P ao início do QRS, e o intervalo QT vai do início do QRS ao fim da T.']},
  {h:'Como nomear o QRS',list:['Q é a primeira deflexão negativa, quando ela vem antes de qualquer positiva.','R é qualquer deflexão positiva.','S é a deflexão negativa que vem depois de uma R.','Uma segunda positiva é R linha. Um complexo só negativo é QS.','Letras maiúsculas para deflexões grandes e minúsculas para pequenas: rS, qR, Rs, rSR linha.']},
  {h:'Valores de referência no adulto',table:{head:['Medida','Normal','Onde medir'],rows:[['Onda P','Menos de 120 ms de duração e menos de 0,25 mV de amplitude','D2 e V1'],['Intervalo PR','120 a 200 ms','A derivação onde a P é mais larga'],['QRS','Menos de 120 ms','A derivação onde o QRS é mais largo'],['QT corrigido','Até 450 ms no homem e 460 ms na mulher','D2 ou V5, na derivação com T melhor definida'],['Segmento ST','Isoelétrico, medido no ponto J','Comparar com o segmento TP']]},after:'Valores do intervalo QT corrigido conforme as referências listadas no módulo de QT.'},
  {h:'A ordem de leitura',list:['1. Qualidade: calibração, velocidade, artefatos, posição dos eletrodos.','2. Frequência.','3. Ritmo: há onda P antes de cada QRS, com eixo compatível com origem sinusal?','4. Eixo do QRS.','5. Onda P e intervalo PR.','6. QRS: duração, amplitude, morfologia, onda Q.','7. Segmento ST e onda T.','8. Intervalo QT.','9. Conclusão em uma frase, integrada ao quadro clínico.'],after:'A ordem importa mais do que a velocidade. Quem começa pelo achado chamativo perde o resto do traçado.'},
  {h:'Comparar salva',p:['Um ECG isolado responde menos do que dois ECGs em sequência. Supradesnivelamento novo, bloqueio de ramo novo e inversão de onda T nova mudam a conduta; os mesmos achados estáveis há anos, muitas vezes, não mudam nada. Procure o traçado antigo antes de concluir.']}
 ],
 pitfalls:['Pular a checagem de qualidade e laudar artefato como arritmia.','Confundir segmento PR com intervalo PR.','Chamar de onda Q o que é a primeira deflexão negativa depois de uma R.','Dar o laudo pelo achado que salta aos olhos, sem completar a sequência.','Deixar de procurar o ECG anterior.'],
 quiz:[
  {q:'Um complexo totalmente negativo, sem nenhuma deflexão positiva, chama-se:',o:['QS','rS','QR','Rs'],a:0,why:'Sem qualquer deflexão positiva o complexo é QS. rS tem uma pequena positiva inicial, e QR e Rs têm positivas evidentes.'},
  {q:'O intervalo PR difere do segmento PR porque:',o:['São sinônimos','O intervalo inclui a onda P e o segmento não','O segmento inclui a onda P e o intervalo não','O intervalo é medido só em V1'],a:1,why:'Intervalo inclui onda; segmento é o trecho entre ondas. O intervalo PR começa no início da onda P.'},
  {q:'Qual é a melhor razão para procurar um ECG antigo antes de concluir?',o:['Economizar tempo na emergência','Diferenciar achado novo de achado crônico, o que muda a conduta','Substituir a avaliação clínica','Confirmar a identidade do paciente'],a:1,why:'Bloqueio de ramo e alteração de repolarização mudam de significado conforme sejam novos ou antigos.'}
 ],refs:['aha2009']},

{id:'m3',layer:'Camada 2 · Medidas',title:'Frequência cardíaca',min:16,
 summary:'Três formas de calcular, e saber qual usar quando o ritmo é irregular.',
 goals:['Usar a regra dos quadradões em ritmos regulares.','Contar em 10 segundos quando o ritmo é irregular.','Reconhecer quando frequência atrial e ventricular diferem.'],
 sections:[
  {h:'Ritmo regular: a regra dos 300',p:['Ache um QRS que caia em cima de uma linha grossa. Conte os quadradões até o próximo QRS e divida 300 por esse número. Um quadradão dá 300 bpm, dois dão 150, três dão 100, quatro dão 75, cinco dão 60, seis dão 50.','Decore a sequência 300, 150, 100, 75, 60, 50. Para refinar, cada quadradinho a mais dentro do intervalo corresponde a 60 dividido pelo RR em segundos.']},
  {h:'Ritmo irregular: conte em 10 segundos',p:['Na fibrilação atrial e em qualquer ritmo irregular, a regra dos 300 mede apenas um batimento e engana. Conte todos os QRS da tira de ritmo, que cobre 10 segundos, e multiplique por 6. Esse é o único número que representa a média.']},
  {h:'Frequência atrial e ventricular podem ser diferentes',p:['Em bloqueios atrioventriculares avançados, no flutter atrial e na taquicardia ventricular com dissociação, existem duas frequências. Conte as ondas P e os QRS separadamente e diga as duas no laudo. Frequência atrial em torno de 300 com ventricular em 150 sugere flutter com condução 2 para 1.']},
  {h:'A armadilha dos 150',p:['Taquicardia regular de QRS estreito em torno de 150 bpm merece desconfiança específica: pode ser taquicardia sinusal, pode ser taquicardia supraventricular por reentrada, e pode ser flutter atrial conduzindo 2 para 1. Procure ondas de flutter em II, III, aVF e V1, e considere manobra vagal ou adenosina, que desmascaram o flutter ao reduzir a condução pelo nó.']}
 ],
 pitfalls:['Usar a regra dos 300 em ritmo irregular.','Relatar uma frequência só quando existem duas.','Aceitar 150 bpm como sinusal sem procurar flutter.','Contar em uma tira com artefato de movimento.','Esquecer que a frequência pode estar dentro do normal e o ritmo não ser sinusal.'],
 quiz:[
  {q:'Em ritmo regular, há 4 quadradões entre dois QRS. A frequência é:',o:['50 bpm','60 bpm','75 bpm','100 bpm'],a:2,why:'300 dividido por 4 é 75. A sequência 300, 150, 100, 75, 60, 50 corresponde a 1, 2, 3, 4, 5 e 6 quadradões.'},
  {q:'Na fibrilação atrial, qual método dá a frequência média correta?',o:['Dividir 300 pelo número de quadradões de um intervalo','Contar os QRS em 10 segundos e multiplicar por 6','Medir o intervalo mais curto','Medir o intervalo mais longo'],a:1,why:'Em ritmo irregular, um intervalo isolado não representa a média. A contagem em 10 segundos, sim.'},
  {q:'Taquicardia regular de QRS estreito a 150 bpm. O diagnóstico que não pode ser esquecido é:',o:['Fibrilação atrial','Flutter atrial com condução 2 para 1','Ritmo juncional','Bloqueio atrioventricular total'],a:1,why:'O flutter tem frequência atrial em torno de 300. Com condução 2 para 1, a ventricular fica próxima de 150 e o ritmo é regular.'}
 ],refs:['brugada2019']},

{id:'m4',layer:'Camada 2 · Medidas',title:'Ritmo: é sinusal?',min:18,
 summary:'Três perguntas definem ritmo sinusal, e cada falha aponta para um grupo de arritmias.',
 goals:['Aplicar os critérios de ritmo sinusal.','Reconhecer ritmo atrial ectópico e ritmo juncional.','Diferenciar irregularidade fisiológica de arritmia.'],
 sections:[
  {h:'Os critérios',list:['Existe onda P antes de cada QRS, com relação constante.','A onda P tem eixo compatível com origem no nó sinusal: positiva em D1, D2 e aVF, e negativa em aVR.','Cada onda P é seguida por um QRS.','A frequência está entre 60 e 100 bpm; fora disso é bradicardia ou taquicardia sinusal, mas o ritmo continua sinusal.']},
  {h:'Quando a onda P não é sinusal',table:{head:['Achado','Interpretação provável'],rows:[['P negativa em D2 e aVF','Ritmo atrial ectópico baixo ou ritmo juncional com condução retrógrada'],['P ausente, linha de base irregular','Fibrilação atrial'],['Ondas em dente de serra a cerca de 300 por minuto','Flutter atrial'],['P com três ou mais morfologias diferentes','Taquicardia atrial multifocal, clássica na doença pulmonar avançada'],['P negativa em D1 com QRS também invertido em D1','Inversão de eletrodos dos membros superiores, ou dextrocardia'],['P sem relação fixa com o QRS','Dissociação atrioventricular']]}},
  {h:'Inversão de eletrodo ou dextrocardia',p:['As duas dão onda P negativa em D1. A diferença está no plano horizontal: na inversão de eletrodos dos membros, as precordiais estão normais, com progressão de R preservada. Na dextrocardia, as precordiais também são anormais, com R que diminui de V1 para V6.']},
  {h:'Irregularidade que é normal',p:['A arritmia sinusal respiratória acelera na inspiração e desacelera na expiração, mantendo onda P sinusal e PR constante. É fisiológica, sobretudo em jovens, e não precisa de investigação.']}
 ],
 pitfalls:['Chamar de sinusal todo ritmo com QRS estreito e regular.','Não olhar a onda P em V1, onde ela costuma ser mais visível.','Confundir fibrilação atrial de resposta regularizada com ritmo juncional sem investigar.','Interpretar inversão de eletrodos como infarto ou dextrocardia.','Tratar arritmia sinusal respiratória como doença.'],
 quiz:[
  {q:'Onda P negativa em D1 com progressão de R normal nas precordiais sugere:',o:['Dextrocardia','Inversão dos eletrodos dos membros superiores','Infarto anterior','Sobrecarga atrial direita'],a:1,why:'Na dextrocardia as precordiais também ficam anormais. Com precordiais normais, a troca de eletrodos é a explicação mais provável.'},
  {q:'Linha de base irregular, sem onda P identificável, com RR irregular. O ritmo é:',o:['Sinusal com extrassístoles','Fibrilação atrial','Flutter atrial 4 para 1','Taquicardia atrial multifocal'],a:1,why:'Ausência de onda P com irregularidade do RR define fibrilação atrial. Na taquicardia atrial multifocal existem ondas P, com morfologias diferentes.'},
  {q:'Um ritmo sinusal a 48 bpm é:',o:['Não sinusal, por definição','Sinusal, com bradicardia sinusal','Ritmo juncional','Bloqueio atrioventricular de segundo grau'],a:1,why:'A origem no nó sinusal define o ritmo; a frequência define se há bradicardia ou taquicardia.'}
 ],refs:['esc2021pace']},

{id:'m5',layer:'Camada 2 · Medidas',title:'Eixo elétrico do QRS',min:20,
 summary:'Dois olhares em D1 e aVF resolvem a maioria dos casos, e o desvio aponta causas específicas.',
 goals:['Classificar o eixo em quatro quadrantes com D1 e aVF.','Refinar pela derivação isoelétrica.','Ligar cada desvio às suas causas mais frequentes.'],
 sections:[
  {h:'O método rápido',p:['Olhe o QRS em D1 e em aVF e some os quadradinhos positivos e negativos de cada um. Se ambos forem positivos, o eixo está no quadrante normal, entre 0 e mais 90 graus. Se D1 for positivo e aVF negativo, o eixo está desviado para a esquerda; confirme com D2, porque entre 0 e menos 30 graus ainda se considera normal. Se D1 for negativo e aVF positivo, o eixo está desviado para a direita. Se ambos forem negativos, o desvio é extremo.']},
  {h:'O método preciso',p:['Ache a derivação em que o QRS é isoelétrico, ou seja, com positivo e negativo de tamanhos parecidos. O eixo é perpendicular a ela. Depois decida qual dos dois sentidos perpendiculares é o certo olhando uma derivação que aponte para esse lado: se o QRS lá for positivo, o eixo aponta para ela.','No plano frontal, D1 fica a 0 grau, D2 a mais 60, aVF a mais 90, D3 a mais 120, aVR a menos 150 e aVL a menos 30.']},
  {h:'O que cada desvio sugere',table:{head:['Eixo','Faixa','Causas frequentes'],rows:[['Normal','Menos 30 a mais 90 graus','Nenhuma'],['Desvio para a esquerda','Menos 30 a menos 90 graus','Bloqueio divisional anterossuperior, infarto inferior prévio, sobrecarga ventricular esquerda, obesidade e gestação'],['Desvio para a direita','Mais 90 a mais 180 graus','Sobrecarga ventricular direita, doença pulmonar, embolia pulmonar, bloqueio divisional posteroinferior, biotipo longilíneo e infarto lateral'],['Desvio extremo','Menos 90 a menos 180 graus','Ritmo ventricular, hipercalemia grave, inversão de eletrodos e dextrocardia']]}},
  {h:'Bloqueios divisionais',p:['O bloqueio divisional anterossuperior esquerdo é o mais comum: eixo entre menos 45 e menos 90 graus, padrão qR em aVL, padrão rS em D2, D3 e aVF, e QRS de duração normal ou pouco alargado. O bloqueio divisional posteroinferior é raro e exige excluir as outras causas de desvio para a direita: eixo entre mais 90 e mais 180, padrão qR em D3 e aVF, e padrão rS em D1 e aVL.']}
 ],
 pitfalls:['Chamar de desvio para a esquerda tudo que tem aVF negativo, sem checar D2.','Diagnosticar bloqueio divisional posteroinferior sem excluir doença pulmonar e biotipo.','Esquecer que inversão de eletrodos produz eixo bizarro.','Medir o eixo em um traçado com calibração alterada.','Ignorar que o eixo normal da criança é mais à direita que o do adulto.'],
 quiz:[
  {q:'QRS positivo em D1 e negativo em aVF e em D2. O eixo está:',o:['Normal','Desviado para a esquerda','Desviado para a direita','Com desvio extremo'],a:1,why:'D1 positivo com aVF negativo aponta para a esquerda; D2 negativo confirma que o eixo passou de menos 30 graus.'},
  {q:'Mulher de 44 anos com esclerose sistêmica e dispneia, com QRS negativo em D1 e positivo em D3. O achado mais provável é:',o:['Desvio para a esquerda por bloqueio divisional anterossuperior','Desvio para a direita, compatível com sobrecarga de ventrículo direito','Eixo normal','Inversão de eletrodos'],a:1,why:'D1 negativo com aVF ou D3 positivo define desvio para a direita, que nesse contexto sugere hipertensão pulmonar.'},
  {q:'A derivação em que o QRS é isoelétrico é aVL, a menos 30 graus. O eixo está, então, próximo de:',o:['Menos 30 graus','Mais 60 graus','Mais 90 graus','Mais 120 graus'],a:1,why:'O eixo é perpendicular à derivação isoelétrica. A perpendicular de menos 30 graus é mais 60 graus, e escolhe-se esse sentido se D2 for positivo.'}
 ],refs:['surawicz']},

{id:'m6',layer:'Camada 3 · Análise',title:'Onda P e intervalo PR',min:20,
 summary:'Sobrecargas atriais, PR curto e PR longo, cada um com seu critério objetivo.',
 goals:['Aplicar os critérios de sobrecarga atrial esquerda e direita.','Reconhecer PR curto com onda delta.','Interpretar PR longo no contexto.'],
 sections:[
  {h:'A onda P normal',p:['As melhores derivações para ver a onda P são D2 e V1. Em D2 ela é positiva e arredondada, com menos de 120 ms e menos de 0,25 mV. Em V1 costuma ser bifásica, com uma primeira parte positiva, que representa o átrio direito, e uma segunda negativa, que representa o átrio esquerdo.']},
  {h:'Sobrecarga atrial esquerda',list:['Onda P com 120 ms ou mais em D2, muitas vezes com entalhe, chamada de P mitrale.','Parte negativa da onda P em V1 com duração maior que 40 ms e amplitude maior que 0,1 mV, ou seja, mais de um quadradinho em cada dimensão. Esse é o índice de Morris.','Causas comuns: hipertensão, valvopatia mitral, disfunção diastólica e miocardiopatias.']},
  {h:'Sobrecarga atrial direita',list:['Onda P com amplitude igual ou maior que 0,25 mV em D2, chamada de P pulmonale.','A duração da onda P permanece normal, porque o átrio direito despolariza primeiro.','Causas comuns: doença pulmonar obstrutiva crônica, hipertensão pulmonar e cardiopatias congênitas.']},
  {h:'Intervalo PR',table:{head:['PR','Significado','O que procurar'],rows:[['Menor que 120 ms com onda delta','Pré-excitação ventricular','QRS alargado com empastamento inicial, alterações secundárias da repolarização'],['Menor que 120 ms sem onda delta','Ritmo juncional ou atrial baixo','Onda P ausente ou negativa em D2'],['120 a 200 ms','Normal','Nada'],['Maior que 200 ms, todas as P conduzidas','Bloqueio atrioventricular de primeiro grau','Conferir o uso de medicamentos e o contexto'],['Variável, com P bloqueadas','Bloqueio de segundo grau','Ver o módulo de bradiarritmias']]}},
  {h:'Infradesnivelamento do segmento PR',p:['Infradesnivelamento do segmento PR em várias derivações, com elevação do PR em aVR, é um achado útil de pericardite aguda e costuma acompanhar o supradesnivelamento difuso e côncavo do ST.']}
 ],
 pitfalls:['Procurar a onda P só em D2 e perder a informação de V1.','Chamar de sobrecarga atrial esquerda uma P larga sem medir.','Esquecer de procurar onda delta diante de PR curto.','Atribuir PR longo isolado a doença sem conferir medicamentos.','Não valorizar o infra de PR na suspeita de pericardite.'],
 quiz:[
  {q:'Parte negativa da onda P em V1 com 60 ms e 0,15 mV indica:',o:['Sobrecarga atrial direita','Sobrecarga atrial esquerda','Ritmo juncional','Normalidade'],a:1,why:'O índice de Morris exige parte negativa maior que 40 ms e maior que 0,1 mV; esses valores caracterizam sobrecarga atrial esquerda.'},
  {q:'Onda P de 0,3 mV em D2, com duração de 100 ms, sugere:',o:['Sobrecarga atrial esquerda','Sobrecarga atrial direita','Bloqueio interatrial','Fibrilação atrial'],a:1,why:'Amplitude aumentada com duração normal é o padrão da sobrecarga atrial direita, a chamada P pulmonale.'},
  {q:'Diante de PR de 100 ms, o achado que você precisa procurar antes de tudo é:',o:['Onda U','Onda delta','Onda J','Onda épsilon'],a:1,why:'PR curto com onda delta indica pré-excitação, que muda o risco e a conduta, sobretudo se houver fibrilação atrial.'}
 ],refs:['hancock','brugada2019']},

{id:'m7',layer:'Camada 3 · Análise',title:'Complexo QRS: duração, amplitude e onda Q',min:24,
 summary:'Quando o QRS é largo, quando é grande demais, quando é pequeno demais e quando a onda Q importa.',
 goals:['Classificar o QRS como estreito ou largo e listar as causas de alargamento.','Aplicar critérios de sobrecarga ventricular esquerda e de baixa voltagem.','Reconhecer onda Q patológica e progressão anormal de R.'],
 sections:[
  {h:'Duração',p:['QRS com menos de 120 ms é estreito e indica que os ventrículos foram ativados pelo sistema de condução normal. Com 120 ms ou mais, o QRS é largo, e as causas principais são bloqueio de ramo, ritmo de origem ventricular, marca-passo, pré-excitação, hipercalemia e intoxicação por bloqueadores de canal de sódio.']},
  {h:'Amplitude aumentada: sobrecarga ventricular esquerda',list:['Sokolow-Lyon: onda S em V1 somada à onda R em V5 ou V6 com 35 mm ou mais.','Cornell: onda R em aVL somada à onda S em V3 com mais de 28 mm no homem e mais de 20 mm na mulher.','Onda R em aVL com 11 mm ou mais isoladamente também é sugestiva.','O padrão de strain, que é infradesnivelamento de ST com onda T negativa assimétrica em V5, V6, D1 e aVL, aumenta muito a especificidade.','Esses critérios têm boa especificidade e sensibilidade baixa: critério negativo não afasta hipertrofia, e o ecocardiograma é o exame de referência.']},
  {h:'Sobrecarga ventricular direita',list:['Onda R maior que a onda S em V1, na ausência de bloqueio de ramo direito, de infarto posterior e de pré-excitação.','Desvio do eixo para a direita.','Padrão de strain em V1 a V3 e nas inferiores.','Padrão S1Q3T3, que é pouco sensível e pouco específico para embolia pulmonar e nunca deve ser usado isoladamente.']},
  {h:'Baixa voltagem',p:['Define-se baixa voltagem quando o QRS tem menos de 5 mm em todas as derivações dos membros, ou menos de 10 mm em todas as precordiais. As causas incluem derrame pericárdico, obesidade, enfisema, derrame pleural, mixedema e amiloidose. Em derrame pericárdico volumoso, a baixa voltagem pode vir acompanhada de alternância elétrica, que é a variação batimento a batimento da amplitude do QRS.']},
  {h:'Onda Q patológica',list:['Duração igual ou maior que 40 ms, ou profundidade maior que um quarto da onda R seguinte, em duas derivações contíguas.','Indica área eletricamente inativa, em geral infarto prévio, e nas derivações correspondentes identifica a parede acometida.','Onda q pequena e estreita em D1, aVL, V5 e V6 é fisiológica e representa a despolarização septal.','Em aVR, uma onda Q profunda é normal.','Ausência de progressão da onda R de V1 a V4 pode indicar infarto anterior prévio, mas também aparece em posicionamento alto dos eletrodos, enfisema e sobrecarga ventricular esquerda.']}
 ],
 pitfalls:['Diagnosticar sobrecarga ventricular esquerda só pela amplitude em um paciente magro e jovem.','Aplicar critérios de voltagem com calibração em 5 mm/mV.','Chamar de onda Q patológica a onda q septal fisiológica.','Usar S1Q3T3 como se fosse diagnóstico de embolia pulmonar.','Esquecer a alternância elétrica diante de baixa voltagem com taquicardia.'],
 quiz:[
  {q:'Onda S em V1 de 15 mm e onda R em V5 de 22 mm, com calibração normal. O critério de Sokolow-Lyon está:',o:['Negativo, porque soma 37 mm','Positivo, porque soma 37 mm e o ponto de corte é 35 mm','Indeterminado, porque é preciso medir V6','Positivo apenas em mulheres'],a:1,why:'A soma de 37 mm ultrapassa o ponto de corte de 35 mm. O critério tem alta especificidade e baixa sensibilidade.'},
  {q:'Paciente com dispneia, taquicardia, QRS de baixa amplitude em todas as derivações e variação da altura do QRS batimento a batimento. A hipótese principal é:',o:['Enfisema','Derrame pericárdico volumoso','Hipotireoidismo','Infarto anterior extenso'],a:1,why:'Baixa voltagem com alternância elétrica e taquicardia é o conjunto clássico do derrame pericárdico volumoso, com risco de tamponamento.'},
  {q:'Complexos QS em V1, V2 e V3 em homem de 58 anos com infarto prévio indicam:',o:['Bloqueio de ramo direito','Área eletricamente inativa anterosseptal','Sobrecarga de ventrículo direito','Pericardite crônica'],a:1,why:'A ausência completa de onda R nessas derivações, com história de infarto, corresponde a área eletricamente inativa anterosseptal.'}
 ],refs:['hancock','surawicz']},

{id:'m8',layer:'Camada 3 · Análise',title:'Bloqueios de ramo',min:20,
 summary:'Direito e esquerdo têm critérios objetivos, e a diferença muda tudo na leitura da repolarização.',
 goals:['Aplicar os critérios de bloqueio de ramo direito e esquerdo.','Entender por que o bloqueio de ramo altera ST e T de forma secundária.','Reconhecer quando ainda é possível diagnosticar isquemia.'],
 sections:[
  {h:'Bloqueio de ramo direito',list:['QRS com 120 ms ou mais.','Padrão rSR linha em V1 ou V2, com a segunda positiva mais alta que a primeira.','Onda S alargada em D1 e V6.','Alteração secundária da repolarização em V1 a V3: infra de ST e onda T negativa.','Com QRS entre 110 e 120 ms fala-se em bloqueio incompleto, que pode ser variante da normalidade.']},
  {h:'Bloqueio de ramo esquerdo',list:['QRS com 120 ms ou mais.','Onda R alargada e com entalhe ou platô em D1, aVL, V5 e V6.','Ausência de onda q em V5 e V6.','Padrão QS ou rS em V1.','Alteração secundária da repolarização em D1, aVL, V5 e V6: infra de ST e onda T negativa, sempre na direção oposta à do QRS.']},
  {h:'Secundário e primário',p:['No bloqueio de ramo, a sequência de ativação ventricular está alterada, e por isso a repolarização também fica alterada. A regra é a discordância: o ST e a onda T apontam para o lado oposto ao do QRS predominante. Essa é a alteração secundária, esperada, e não indica isquemia por si.','Alteração primária é aquela que não se explica pela despolarização: ST e T concordantes com o QRS, ou desproporcionais. Essa merece atenção.']},
  {h:'Isquemia com bloqueio de ramo esquerdo',p:['Os critérios de Sgarbossa ajudam a identificar infarto agudo na presença de bloqueio de ramo esquerdo: supradesnivelamento de ST de 1 mm ou mais concordante com o QRS vale 5 pontos; infradesnivelamento de 1 mm ou mais em V1, V2 ou V3 vale 3 pontos; supradesnivelamento discordante de 5 mm ou mais vale 2 pontos. Pontuação de 3 ou mais é bastante específica.','A modificação de Smith troca o terceiro critério por um critério proporcional: supradesnivelamento discordante igual ou maior que 25% da profundidade da onda S precedente. Com isso, a presença de qualquer um dos três critérios ganha sensibilidade sem perder muito da especificidade.']}
 ],
 pitfalls:['Chamar de isquemia a alteração secundária esperada do bloqueio de ramo.','Esquecer que o bloqueio de ramo esquerdo invalida os critérios de voltagem para sobrecarga.','Diagnosticar infarto apenas por bloqueio de ramo esquerdo novo, sem outros critérios.','Confundir padrão rSR linha fisiológico em V1 com bloqueio completo.','Não medir a duração do QRS antes de classificar.'],
 quiz:[
  {q:'QRS de 140 ms, rSR linha em V1, onda S alargada em D1 e V6. O diagnóstico é:',o:['Bloqueio de ramo esquerdo','Bloqueio de ramo direito','Ritmo ventricular','Pré-excitação'],a:1,why:'O padrão rSR linha em V1 com S alargada em D1 e V6 é o bloqueio de ramo direito.'},
  {q:'No bloqueio de ramo esquerdo, o comportamento esperado do ST e da onda T é:',o:['Concordante com o QRS','Discordante do QRS','Isoelétrico em todas as derivações','Igual ao de um traçado normal'],a:1,why:'A alteração secundária é discordante: o ST e a T apontam para o lado oposto ao do QRS predominante.'},
  {q:'Qual achado, em paciente com bloqueio de ramo esquerdo e dor torácica, mais sugere infarto agudo?',o:['Onda T negativa em V5 e V6','QRS de 150 ms','Supradesnivelamento de ST de 2 mm concordante com o QRS','Ausência de onda q em V6'],a:2,why:'Supradesnivelamento concordante é o critério de Sgarbossa de maior peso. Os demais achados são esperados no próprio bloqueio.'}
 ],refs:['surawicz','sgarbossa','smith']},

{id:'m9',layer:'Camada 4 · Repolarização',title:'Segmento ST e onda T',min:24,
 summary:'Como medir o desvio do ST, que morfologias importam e o que cada onda T está dizendo.',
 goals:['Medir supradesnivelamento e infradesnivelamento no ponto J.','Diferenciar morfologias de supra e de infra.','Separar alteração primária de secundária da onda T.'],
 sections:[
  {h:'Onde medir',p:['O desvio do segmento ST é medido no ponto J, que é a junção entre o fim do QRS e o início do ST, e tem como referência o segmento TP ou o segmento PR do mesmo batimento. O desvio precisa estar presente em pelo menos duas derivações contíguas para ter valor.']},
  {h:'Morfologia do supradesnivelamento',table:{head:['Morfologia','Sugere'],rows:[['Convexa, em abóbada','Oclusão coronária aguda'],['Côncava, com elevação do ponto J','Repolarização precoce, pericardite; também pode ocorrer em fase muito inicial de oclusão'],['Difusa, côncava, com infra de PR e infra de ST em aVR','Pericardite aguda'],['Localizada em uma parede, com imagem em espelho em outra','Oclusão coronária aguda']]},after:'A morfologia orienta, mas não decide sozinha. O contexto clínico e a evolução no tempo decidem.'},
  {h:'Morfologia do infradesnivelamento',list:['Descendente e horizontal: mais associadas a isquemia.','Ascendente: menos específica, comum em taquicardia.','O infra que aparece durante esforço e desaparece no repouso tem valor diagnóstico maior.','Infra em V1 a V3 com onda T positiva e onda R alta pode ser imagem em espelho de infarto posterior: peça V7 a V9.','Infra difuso com supra em aVR sugere isquemia por lesão de tronco de coronária esquerda ou doença multiarterial.']},
  {h:'Onda T',table:{head:['Padrão','Significado'],rows:[['Apiculada, estreita e simétrica','Hipercalemia'],['Ampla, alta e larga','Fase hiperaguda de oclusão coronária'],['Negativa, simétrica e profunda','Isquemia; nas precordiais anteriores, considerar padrão de Wellens'],['Negativa, assimétrica, com infra de ST','Alteração secundária: sobrecarga ventricular, bloqueio de ramo, marca-passo'],['Negativa e muito larga, com QT longo','Onda T cerebral, descrita em hemorragia subaracnoide e em outras lesões do sistema nervoso central'],['Achatada, com onda U proeminente','Hipocalemia']]}},
  {h:'Repolarização precoce',p:['Elevação do ponto J com supradesnivelamento côncavo, entalhe ou empastamento no fim do QRS, sobretudo nas precordiais médias, em pessoa jovem e assintomática, é padrão frequente. A diferenciação em relação à pericardite e à oclusão coronária depende de clínica, de distribuição e de evolução do traçado, não de um único achado.']}
 ],
 pitfalls:['Medir o ST fora do ponto J.','Laudar supradesnivelamento em uma derivação só.','Esquecer de procurar imagem em espelho.','Tratar infra em V1 a V3 como isquemia anterior sem considerar infarto posterior.','Chamar de isquemia a alteração secundária de um bloqueio de ramo ou de uma sobrecarga.'],
 quiz:[
  {q:'O desvio do segmento ST deve ser medido:',o:['No pico da onda R','No ponto J, em relação ao segmento TP','No meio da onda T','No início da onda P'],a:1,why:'O ponto J é a referência padronizada, comparado com a linha de base do segmento TP ou PR.'},
  {q:'Infradesnivelamento de ST em V1 a V3 com onda T positiva e onda R alta em V2 deve levantar a hipótese de:',o:['Isquemia anterior','Infarto posterior, com imagem em espelho','Pericardite','Hipocalemia'],a:1,why:'As precordiais anteriores veem a parede posterior em espelho. Derivações V7 a V9 confirmam.'},
  {q:'Onda T negativa, assimétrica, com infra de ST em V5 e V6, em paciente com onda R muito alta nessas derivações, representa:',o:['Alteração primária por isquemia','Alteração secundária à sobrecarga ventricular esquerda','Hipercalemia','Pericardite'],a:1,why:'O padrão de strain é alteração secundária da repolarização, explicada pela própria sobrecarga.'}
 ],refs:['aha2009','esc2023']},

{id:'m10',layer:'Camada 4 · Repolarização',title:'Isquemia e infarto: critérios e paredes',min:26,
 summary:'Os pontos de corte que definem supradesnivelamento, as paredes, os equivalentes e os diferenciais.',
 goals:['Aplicar os pontos de corte de supradesnivelamento por derivação, idade e sexo.','Localizar a parede e prever a artéria.','Reconhecer equivalentes de oclusão que não têm supra clássico.'],
 sections:[
  {h:'Os pontos de corte',p:['O critério eletrocardiográfico é supradesnivelamento novo do ST no ponto J em duas derivações contíguas, na ausência de sobrecarga ventricular esquerda e de bloqueio de ramo esquerdo. Em V2 e V3 o ponto de corte é de 2 mm ou mais em homens com 40 anos ou mais, 2,5 mm ou mais em homens com menos de 40 anos, e 1,5 mm ou mais em mulheres de qualquer idade. Nas demais derivações, o ponto de corte é de 1 mm ou mais.','Nas derivações posteriores V7 a V9, o ponto de corte é de 0,5 mm ou mais, e de 1 mm ou mais em homens com menos de 40 anos.']},
  {h:'Paredes e artérias',table:{head:['Supra em','Parede','Artéria provável','Procure também'],rows:[['II, III, aVF','Inferior','Coronária direita, ou circunflexa','Infra em aVL; V3R e V4R para ventrículo direito'],['V1 a V2','Anterosseptal','Ramos septais da descendente anterior','Progressão de R'],['V3 a V4','Anterior','Descendente anterior','Extensão para V5 e V6'],['V1 a V6, D1, aVL','Anterior extensa','Descendente anterior proximal','Bloqueio de ramo ou bloqueio divisional novo'],['D1, aVL, V5, V6','Lateral','Circunflexa ou diagonal','Infra em II, III e aVF'],['V7 a V9 (infra em V1 a V3)','Posterior','Circunflexa ou coronária direita','Acompanha infarto inferior em boa parte dos casos'],['V3R, V4R','Ventrículo direito','Coronária direita proximal','Hipotensão com nitrato; cuidado com vasodilatador e diurético']]}},
  {h:'Equivalentes de oclusão',list:['Infradesnivelamento difuso com supradesnivelamento em aVR: sugere lesão de tronco de coronária esquerda ou doença multiarterial.','Infarto posterior isolado: infra em V1 a V3 com onda R alta e T positiva.','Padrão de De Winter: infra ascendente no ponto J em V1 a V6 com ondas T altas e simétricas, associado a oclusão proximal da descendente anterior.','Bloqueio de ramo esquerdo com critérios de Sgarbossa ou de Smith positivos.','Onda T hiperaguda, ampla e larga, antes de aparecer qualquer supra.']},
  {h:'Padrão de Wellens',p:['Em paciente que teve dor e está sem dor no momento do exame, onda T bifásica em V2 e V3, do tipo A, ou onda T profundamente negativa e simétrica, do tipo B, com onda R preservada e sem onda Q, indica estenose crítica da descendente anterior proximal. Teste ergométrico está contraindicado nesse cenário.']},
  {h:'Evolução no tempo',table:{head:['Fase','Achado'],rows:[['Minutos iniciais','Onda T hiperaguda, ampla e simétrica'],['Primeiras horas','Supradesnivelamento convexo, com imagem em espelho'],['Horas a dias','Aparecimento de onda Q, redução do supra, inversão de T'],['Semanas em diante','Onda Q persistente; supra que não regride sugere aneurisma ventricular']]}},
  {h:'Diferenciais do supradesnivelamento',list:['Pericardite aguda: supra difuso, côncavo, infra de PR, infra de ST em aVR e ausência de imagem em espelho.','Repolarização precoce: jovem, assintomático, côncavo, entalhe no ponto J, estável no tempo.','Sobrecarga ventricular esquerda e bloqueio de ramo esquerdo: discordância esperada.','Síndrome de Brugada: padrão em V1 e V2, com elevação descendente e T negativa no tipo 1.','Aneurisma ventricular: supra persistente com onda Q bem formada.','Hipercalemia, hipotermia com onda J de Osborn, miocardite e Takotsubo.']}
 ],
 pitfalls:['Usar 1 mm como ponto de corte em V2 e V3.','Não pedir V7 a V9 diante de infra em V1 a V3.','Não pedir V3R e V4R no infarto inferior antes de usar nitrato.','Esperar a onda Q para acionar a reperfusão.','Confiar em um único traçado quando a dor persiste: repita o ECG.'],
 quiz:[
  {q:'Homem de 35 anos com dor torácica e supradesnivelamento de 2 mm em V2 e V3. Pelo critério eletrocardiográfico:',o:['Já preenche o critério, porque o corte é 1 mm','Não preenche, porque para homens com menos de 40 anos o corte em V2 e V3 é 2,5 mm','Preenche apenas se houver onda Q','O critério não se aplica a jovens'],a:1,why:'Em V2 e V3 o corte é de 2,5 mm em homens com menos de 40 anos. Isso não afasta o diagnóstico clínico: repetir o ECG e integrar troponina e quadro.'},
  {q:'Diante de supradesnivelamento em II, III e aVF, a conduta imediata no ECG é:',o:['Pedir apenas troponina','Registrar V3R e V4R e procurar infra em aVL','Repetir em 6 horas','Pedir ecocardiograma antes de qualquer coisa'],a:1,why:'O acometimento do ventrículo direito muda a conduta, sobretudo quanto a nitrato e volume, e o infra em aVL reforça o diagnóstico.'},
  {q:'Infradesnivelamento difuso com supradesnivelamento em aVR sugere:',o:['Pericardite','Lesão de tronco de coronária esquerda ou doença multiarterial','Infarto inferior','Repolarização precoce'],a:1,why:'Esse padrão indica isquemia subendocárdica extensa e é considerado de alto risco.'}
 ],refs:['esc2023','udmi4','sgarbossa']},

{id:'m11',layer:'Camada 4 · Repolarização',title:'Intervalo QT',min:18,
 summary:'Medir certo, corrigir certo e saber a partir de que valor o risco muda.',
 goals:['Medir o QT na derivação adequada e corrigir pela frequência.','Usar os pontos de corte de normalidade e de risco.','Listar as causas reversíveis de QT longo.'],
 sections:[
  {h:'Como medir',p:['O intervalo QT vai do início do complexo QRS até o fim da onda T. Meça na derivação em que a onda T termina de forma mais nítida, em geral D2, V5 ou V6, e escolha o maior QT entre as derivações avaliadas. Quando a onda T se funde com a onda U, trace a tangente pelo ramo descendente da T e marque o fim onde ela cruza a linha de base.','Regra prática rápida: em frequências próximas de 60 bpm, o QT normal costuma ser menor que a metade do intervalo RR precedente.']},
  {h:'Corrigir pela frequência',p:['A fórmula de Bazett divide o QT pela raiz quadrada do intervalo RR em segundos. É a mais usada por ser simples, mas superestima o QT corrigido em frequências altas e subestima em frequências baixas. Em fibrilação atrial, a fórmula de Fridericia, que usa a raiz cúbica do RR, tem sido descrita como mais adequada; em ritmos irregulares, uma prática é medir vários batimentos e usar a média.']},
  {h:'Pontos de corte',table:{head:['QT corrigido','Interpretação'],rows:[['Até 450 ms no homem e até 460 ms na mulher','Dentro do limite superior do normal'],['Acima desses valores','Prolongado; revisar medicamentos e eletrólitos'],['Acima de 500 ms','Risco bem maior de torsades de pointes'],['Aumento de mais de 60 ms em relação ao basal do próprio paciente','Sinal de alerta, mesmo sem atingir 500 ms'],['Abaixo de 350 ms','QT curto; merece nova avaliação']]},after:'Valores conforme as referências listadas ao final do módulo. Fora da faixa de 60 a 100 bpm, a correção de Bazett perde confiabilidade.'},
  {h:'Causas de QT longo',list:['Medicamentos: antiarrítmicos, macrolídeos, quinolonas, antipsicóticos, antidepressivos, antieméticos e antifúngicos, entre outros.','Distúrbios eletrolíticos: hipocalemia, hipomagnesemia e hipocalcemia.','Bradicardia e bloqueio atrioventricular.','Isquemia miocárdica, que costuma elevar o QT corrigido de forma moderada.','Hipotermia, hipotireoidismo e lesões do sistema nervoso central.','Síndrome do QT longo congênito, que deve ser lembrada diante de síncope ao esforço ou ao susto, e de história familiar de morte súbita precoce.']},
  {h:'Por que isso importa na prática',p:['A combinação de QT longo com hipocalemia e com uma droga nova é a receita clássica de torsades de pointes no paciente internado. Antes de iniciar um medicamento que prolonga o QT, vale ter um ECG basal e corrigir potássio e magnésio.']}
 ],
 pitfalls:['Medir o QT em uma derivação onde o fim da T é indefinido.','Incluir a onda U na medida.','Confiar no QT corrigido de Bazett em taquicardia acentuada.','Esquecer de somar os efeitos de duas drogas que prolongam o QT.','Atribuir síncope ao esforço a causa benigna sem medir o QT.'],
 quiz:[
  {q:'QT de 480 ms com frequência de 60 bpm, em uma mulher. O QT corrigido por Bazett:',o:['É menor que o QT medido','É igual ao QT medido, porque o RR é 1 segundo','Não pode ser calculado','É sempre maior que 500 ms'],a:1,why:'A 60 bpm o intervalo RR é 1 segundo, e a raiz quadrada de 1 é 1. O QT corrigido fica igual ao QT medido, aqui acima do limite de 460 ms.'},
  {q:'A partir de que valor de QT corrigido o risco de torsades de pointes aumenta de forma marcante?',o:['Acima de 400 ms','Acima de 440 ms','Acima de 500 ms','Acima de 600 ms'],a:2,why:'Acima de 500 ms há concordância entre as referências de que o risco sobe de forma importante.'},
  {q:'Mulher de 28 anos com síncope ao fim de uma corrida e irmão com morte súbita. O primeiro item a medir no ECG é:',o:['Eixo do QRS','Intervalo QT corrigido','Amplitude da onda P','Progressão da onda R'],a:1,why:'Síncope ao esforço com história familiar de morte súbita precoce obriga a medir o QT e a pensar em síndrome do QT longo congênito.'}
 ],refs:['litfl','esc2022va','aha2009']},

{id:'m12',layer:'Camada 5 · Arritmias',title:'Bradiarritmias e bloqueios atrioventriculares',min:22,
 summary:'Separar os quatro tipos de bloqueio pelo comportamento do PR e decidir quem precisa de marca-passo.',
 goals:['Classificar bloqueios atrioventriculares de primeiro, segundo e terceiro graus.','Diferenciar Mobitz I de Mobitz II.','Reconhecer o escape e estimar o nível do bloqueio.'],
 sections:[
  {h:'Classificação',table:{head:['Tipo','Comportamento','Nível habitual'],rows:[['Primeiro grau','PR maior que 200 ms, todas as P conduzidas','Nó atrioventricular'],['Segundo grau Mobitz I','PR aumenta progressivamente até uma P bloquear; o RR encurta antes da pausa','Nó atrioventricular'],['Segundo grau Mobitz II','PR constante e, de repente, uma P bloqueia','Abaixo do nó, no sistema His-Purkinje'],['Segundo grau 2 para 1','Uma P conduzida e uma bloqueada, alternadamente; não dá para classificar em I ou II só com isso','Depende do QRS e do contexto'],['Bloqueio avançado','Duas ou mais P consecutivas bloqueadas','Em geral infranodal'],['Terceiro grau','Dissociação completa: P e QRS em frequências próprias, sem relação','Qualquer nível']]}},
  {h:'Como estimar o nível',p:['QRS estreito com escape em torno de 40 a 60 bpm sugere bloqueio no nó com escape juncional, em geral mais estável e muitas vezes responsivo à atropina. QRS largo com escape em torno de 20 a 40 bpm sugere bloqueio infranodal com escape ventricular, instável e pouco responsivo à atropina.','Mobitz I costuma ser benigno e pode ser fisiológico em atletas e durante o sono. Mobitz II e bloqueio avançado costumam progredir e, em geral, levam à indicação de marca-passo definitivo quando não há causa reversível.']},
  {h:'Causas reversíveis, sempre antes do marca-passo',list:['Medicamentos: betabloqueador, bloqueadores de canal de cálcio não di-hidropiridínicos, digoxina, amiodarona e outros antiarrítmicos.','Hipercalemia.','Isquemia aguda, especialmente infarto inferior.','Hipotireoidismo e hipotermia.','Doença de Lyme, endocardite com abscesso valvar e miocardite.','Tônus vagal aumentado.']},
  {h:'Outras bradiarritmias',list:['Bradicardia sinusal: ritmo sinusal com frequência abaixo de 60 bpm.','Pausa sinusal: ausência de onda P e de QRS por um intervalo, sem múltiplo do ciclo basal.','Bloqueio sinoatrial: pausa que é múltiplo do intervalo PP basal.','Ritmo juncional de escape: QRS estreito a 40 a 60 bpm, com onda P ausente ou negativa em D2.','Fibrilação atrial de resposta ventricular lenta: ausência de onda P com RR irregular e frequência baixa, quadro comum em excesso de medicamento frenador.','Fibrilação atrial com resposta regularizada e lenta sugere bloqueio atrioventricular total associado.']}
 ],
 pitfalls:['Classificar bloqueio 2 para 1 como Mobitz I ou II sem mais informação.','Tratar bradicardia sem revisar a lista de medicamentos.','Esquecer hipercalemia diante de bradicardia com QRS largo.','Indicar marca-passo antes de corrigir a causa reversível.','Confundir extrassístole atrial bloqueada com bloqueio atrioventricular: procure a P prematura escondida na onda T.'],
 quiz:[
  {q:'O PR aumenta progressivamente até uma onda P não conduzir. Esse é o padrão de:',o:['Bloqueio de primeiro grau','Mobitz I','Mobitz II','Bloqueio de terceiro grau'],a:1,why:'O alongamento progressivo do PR antes da P bloqueada caracteriza o Mobitz I, que costuma ser nodal e benigno.'},
  {q:'Dissociação completa entre ondas P e QRS, com QRS largo a 30 bpm. A conduta mais provável é:',o:['Observação, porque o padrão é benigno','Atropina resolve na maioria dos casos','Suporte com marca-passo, após afastar causa reversível','Apenas suspender diurético'],a:2,why:'Bloqueio total com escape ventricular lento é instável e pouco responsivo à atropina. Antes de indicar marca-passo definitivo, afaste causa reversível.'},
  {q:'Idosa com fibrilação atrial que teve a dose do betabloqueador aumentada e agora tem frequência de 35 bpm com RR irregular. O achado é:',o:['Bloqueio atrioventricular total','Fibrilação atrial com resposta ventricular lenta','Ritmo juncional','Bradicardia sinusal'],a:1,why:'Ausência de onda P com RR irregular mantém o diagnóstico de fibrilação atrial; a frequência baixa reflete o excesso de frenação do nó. Se o RR ficasse regular, pensaríamos em bloqueio total associado.'}
 ],refs:['esc2021pace','esc2024af']},

{id:'m13',layer:'Camada 5 · Arritmias',title:'Taquiarritmias de QRS estreito',min:22,
 summary:'Regular ou irregular é a primeira bifurcação, e ela já separa a maioria dos diagnósticos.',
 goals:['Separar taquicardias de QRS estreito em regulares e irregulares.','Reconhecer flutter, fibrilação e reentrada nodal.','Saber o que a manobra vagal e a adenosina revelam.'],
 sections:[
  {h:'O primeiro corte',table:{head:['Regularidade','Diagnósticos mais prováveis'],rows:[['Regular','Taquicardia sinusal, taquicardia por reentrada nodal, taquicardia por reentrada atrioventricular, flutter atrial com condução fixa, taquicardia atrial'],['Irregular','Fibrilação atrial, flutter com condução variável, taquicardia atrial multifocal']]}},
  {h:'Pistas de cada uma',list:['Taquicardia sinusal: onda P sinusal visível, aceleração e desaceleração graduais, e quase sempre uma causa (febre, dor, hipovolemia, anemia, embolia, tireotoxicose).','Reentrada nodal: início e fim súbitos, frequência de 150 a 250, onda P frequentemente não visível ou vista como pseudo-onda S em D2, D3 e aVF ou pseudo-R linha em V1.','Reentrada atrioventricular: onda P retrógrada visível depois do QRS, com RP menor que PR; procure pré-excitação no ECG de ritmo sinusal.','Flutter atrial: ondas em dente de serra a cerca de 300 por minuto, mais visíveis em II, III, aVF e V1; a condução 2 para 1 dá frequência próxima de 150.','Fibrilação atrial: ausência de onda P, linha de base irregular e RR irregular.','Taquicardia atrial multifocal: pelo menos três morfologias de P diferentes, típica de doença pulmonar avançada.']},
  {h:'Manobra vagal e adenosina',p:['Ao reduzir a condução pelo nó atrioventricular, as duas podem terminar as taquicardias que usam o nó no circuito, como a reentrada nodal e a reentrada atrioventricular. Nas que não dependem do nó, como flutter e taquicardia atrial, elas não terminam a arritmia, mas desmascaram a atividade atrial e fecham o diagnóstico. Registre um traçado contínuo durante a manobra: esse traçado é o exame.','Cuidado específico: na fibrilação atrial pré-excitada, bloquear o nó pode acelerar a condução pela via acessória. Nessa situação, não se usam bloqueadores do nó.']},
  {h:'Fibrilação atrial pré-excitada',p:['Taquicardia irregular, de QRS largo e muito rápida, com morfologia variável, levanta a suspeita de fibrilação atrial conduzida por via acessória. É uma emergência: o tratamento de escolha, no paciente instável, é a cardioversão elétrica.']}
 ],
 pitfalls:['Chamar de sinusal uma taquicardia a 150 bpm sem procurar flutter.','Usar bloqueador do nó em fibrilação atrial pré-excitada.','Não registrar o ECG durante a manobra vagal e perder o diagnóstico.','Esquecer de procurar a causa da taquicardia sinusal em vez de tratar a frequência.','Diagnosticar taquicardia atrial multifocal sem documentar três morfologias de P.'],
 quiz:[
  {q:'Taquicardia regular de QRS estreito a 180 bpm, de início e término súbitos, sem onda P visível. A hipótese principal é:',o:['Taquicardia sinusal','Taquicardia por reentrada nodal','Fibrilação atrial','Flutter 4 para 1'],a:1,why:'Início e fim súbitos, frequência nessa faixa e onda P escondida no QRS compõem o quadro típico da reentrada nodal.'},
  {q:'Após adenosina, a frequência ventricular cai e aparecem ondas em dente de serra a cerca de 300 por minuto, sem término da arritmia. O diagnóstico é:',o:['Reentrada nodal','Flutter atrial','Taquicardia sinusal','Fibrilação atrial'],a:1,why:'A adenosina não termina arritmias que não usam o nó no circuito, mas expõe a atividade atrial: aqui, o flutter.'},
  {q:'Taquicardia irregular, de QRS largo, muito rápida e com morfologia variável, em paciente jovem. A conduta que não deve ser tomada é:',o:['Cardioversão elétrica se instável','Administrar bloqueador do nó atrioventricular','Monitorização contínua','Acesso venoso e preparo para cardioversão'],a:1,why:'O quadro sugere fibrilação atrial pré-excitada, em que bloquear o nó pode acelerar a condução pela via acessória.'}
 ],refs:['brugada2019','esc2024af']},

{id:'m14',layer:'Camada 5 · Arritmias',title:'Taquiarritmias de QRS largo',min:20,
 summary:'Na dúvida, é taquicardia ventricular. E existem critérios objetivos para reduzir a dúvida.',
 goals:['Assumir a postura correta diante de taquicardia de QRS largo.','Reconhecer os sinais que confirmam origem ventricular.','Diferenciar taquicardia ventricular monomórfica de polimórfica.'],
 sections:[
  {h:'A regra que não muda',p:['Taquicardia regular de QRS largo em adulto com cardiopatia estrutural, sobretudo com infarto prévio, é taquicardia ventricular até prova em contrário. Tratar uma taquicardia ventricular como se fosse supraventricular com aberrância é um erro perigoso; tratar uma supraventricular como ventricular raramente causa dano.']},
  {h:'Sinais que confirmam origem ventricular',list:['Dissociação atrioventricular: ondas P marchando em frequência própria, independentes do QRS.','Batimentos de captura: um QRS estreito no meio da taquicardia.','Batimentos de fusão: um QRS com morfologia intermediária.','Concordância das precordiais: todos os QRS de V1 a V6 positivos, ou todos negativos.','Duração do QRS muito aumentada e eixo bizarro, no quadrante superior direito.','Comparação com um ECG prévio em ritmo sinusal: se a morfologia do QRS largo for diferente do bloqueio de ramo prévio, a origem ventricular fica mais provável.']},
  {h:'Monomórfica e polimórfica',table:{head:['Tipo','Morfologia','Contexto típico'],rows:[['Monomórfica sustentada','QRS iguais entre si','Cicatriz de infarto, miocardiopatia'],['Polimórfica com QT normal','QRS variáveis','Isquemia aguda'],['Torsades de pointes','QRS que giram em torno da linha de base, com QT longo no ritmo basal','Drogas, hipocalemia, hipomagnesemia, bradicardia, QT longo congênito'],['Fibrilação ventricular','Atividade caótica, sem QRS identificável','Parada cardíaca']]},after:'Separar polimórfica com QT longo de polimórfica com QT normal muda o tratamento: na torsades, a prioridade é magnésio, correção eletrolítica e aumento da frequência; na isquêmica, é reperfusão.'},
  {h:'Ritmo idioventricular acelerado',p:['Ritmo de QRS largo, regular, entre 60 e 120 bpm, frequentemente visto após reperfusão em infarto. Em geral é bem tolerado e autolimitado, e costuma não exigir tratamento antiarrítmico.']}
 ],
 pitfalls:['Assumir aberrância porque o paciente está estável: estabilidade não define o mecanismo.','Usar verapamil em taquicardia de QRS largo de origem indefinida.','Não procurar dissociação atrioventricular na tira de ritmo.','Esquecer de medir o QT no traçado basal diante de taquicardia polimórfica.','Confundir artefato de movimento com taquicardia ventricular: procure QRS marchando por baixo do artefato.'],
 quiz:[
  {q:'Taquicardia regular de QRS largo a 170 bpm em homem de 68 anos com infarto prévio. A conduta inicial correta é:',o:['Assumir aberrância e usar bloqueador de canal de cálcio','Tratar como taquicardia ventricular','Aguardar, porque está estável','Fazer massagem do seio carotídeo e liberar'],a:1,why:'Idade, cardiopatia estrutural e infarto prévio tornam a origem ventricular muito provável. O tratamento deve seguir essa hipótese.'},
  {q:'Qual achado praticamente confirma origem ventricular?',o:['Frequência acima de 150 bpm','Dissociação atrioventricular com batimentos de captura','QRS de 130 ms','Paciente estável'],a:1,why:'Dissociação com capturas e fusões demonstra que os ventrículos estão sendo ativados independentemente dos átrios.'},
  {q:'Taquicardia polimórfica com QRS girando em torno da linha de base e QT longo no traçado basal. O tratamento prioritário inclui:',o:['Amiodarona em dose alta','Sulfato de magnésio, correção de potássio e aumento da frequência','Verapamil','Digoxina'],a:1,why:'Em torsades de pointes, magnésio, correção eletrolítica e encurtamento do QT pelo aumento da frequência são as medidas centrais; drogas que prolongam o QT devem ser evitadas.'}
 ],refs:['esc2022va']},

{id:'m15',layer:'Camada 5 · Arritmias',title:'Eletrólitos, drogas e padrões que salvam vida',min:22,
 summary:'Os traçados que mudam a conduta em minutos, mesmo antes de qualquer exame laboratorial.',
 goals:['Reconhecer a progressão eletrocardiográfica da hipercalemia.','Identificar hipocalemia e distúrbios do cálcio.','Listar padrões de risco que precisam ser vistos à primeira leitura.'],
 sections:[
  {h:'Hipercalemia',table:{head:['Fase','Achado'],rows:[['Inicial','Onda T apiculada, estreita e simétrica, mais evidente nas precordiais'],['Intermediária','Achatamento e desaparecimento da onda P, alargamento progressivo do QRS, prolongamento do PR'],['Avançada','QRS muito largo e bizarro, fusão com a onda T em padrão de onda sinusoidal'],['Terminal','Bradicardia, ritmo idioventricular, assistolia ou fibrilação ventricular']]},after:'A correlação entre o nível de potássio e o traçado é imperfeita. O ECG orienta a urgência do tratamento, e não substitui a dosagem; QRS alargado com onda T apiculada exige estabilização de membrana imediata.'},
  {h:'Hipocalemia',list:['Achatamento e inversão da onda T.','Infradesnivelamento do segmento ST.','Onda U proeminente, que pode se fundir com a T e simular QT longo.','Aumento do risco de extrassístoles e de torsades de pointes, sobretudo com drogas que prolongam o QT.']},
  {h:'Cálcio',p:['A hipocalcemia prolonga o segmento ST e, com isso, o intervalo QT, deixando a onda T em geral com morfologia preservada. A hipercalcemia encurta o segmento ST e o QT, e em valores muito altos pode produzir onda J.']},
  {h:'Padrões que precisam ser vistos na primeira leitura',list:['Supradesnivelamento de ST com morfologia convexa e imagem em espelho.','Infradesnivelamento difuso com supradesnivelamento em aVR.','Padrão de De Winter e onda T hiperaguda.','Padrão de Wellens em paciente sem dor no momento.','QT corrigido acima de 500 ms.','Hipercalemia com QRS alargado.','Taquicardia de QRS largo.','Bloqueio atrioventricular avançado ou total com escape lento.','Padrão de Brugada tipo 1 em V1 e V2.','Pré-excitação com fibrilação atrial.','Baixa voltagem com alternância elétrica e taquicardia.']},
  {h:'Outros padrões úteis',table:{head:['Padrão','Contexto'],rows:[['Onda J de Osborn','Hipotermia; também descrita em hipercalcemia'],['Efeito digitálico: infra de ST em colher','Uso de digoxina; não indica intoxicação por si'],['Alargamento do QRS com onda R terminal em aVR','Intoxicação por bloqueadores de canal de sódio, como antidepressivos tricíclicos'],['Onda épsilon em V1 a V3','Cardiomiopatia arritmogênica do ventrículo direito'],['Ondas T cerebrais, negativas e muito largas, com QT longo','Hemorragia subaracnoide e outras lesões do sistema nervoso central']]}}
 ],
 pitfalls:['Esperar a dosagem de potássio para tratar hipercalemia com QRS alargado.','Confundir onda U proeminente com QT longo e perder a hipocalemia.','Chamar de intoxicação digitálica o efeito digitálico esperado.','Não medir o QT em quem usa várias drogas que o prolongam.','Deixar de reconhecer os padrões de alto risco na triagem.'],
 quiz:[
  {q:'Homem com insuficiência renal aguda, QRS alargado, ondas T apiculadas e onda P não identificável. A conduta imediata é:',o:['Aguardar o potássio sérico','Tratar como hipercalemia grave, com estabilização de membrana','Dar betabloqueador','Fazer cardioversão elétrica'],a:1,why:'Esse conjunto indica hipercalemia com instabilidade elétrica. O tratamento começa antes do resultado laboratorial.'},
  {q:'Onda U proeminente com achatamento da onda T e infra de ST sugere:',o:['Hipercalemia','Hipocalemia','Hipercalcemia','Hipotermia'],a:1,why:'A hipocalemia produz esse conjunto e aumenta o risco de torsades, especialmente com drogas que prolongam o QT.'},
  {q:'Prolongamento do segmento ST com onda T de morfologia preservada aponta para:',o:['Hipocalcemia','Hipercalemia','Hipocalemia','Efeito digitálico'],a:0,why:'A hipocalcemia alonga o segmento ST, e com isso o QT, sem alterar muito a forma da onda T.'}
 ],refs:['aha2009','esc2022va']}

];

/* Banco de traçados reais. As imagens ficam na base privada e aparecem só para quem está logado.
   Casos com resposta conferida trazem o campo answer; os demais trazem apenas o roteiro. */
const TRACINGS=[
{id:'t16',code:'B2',focus:'Frequência cardíaca',stem:'Mulher de 22 anos, estudante de medicina, com síncope durante a aula de técnica operatória.',
 ask:'Calcule a frequência cardíaca pelos dois métodos e diga se o ritmo é sinusal.',
 answer:['Ritmo sinusal, com onda P positiva em D2 precedendo cada QRS e relação constante.','Frequência em torno de 70 a 75 bpm: conte os QRS da tira de ritmo de 10 segundos e multiplique por 6, ou divida 300 pelo número de quadradões entre dois QRS.','QRS estreito e sem alteração grosseira de repolarização. O traçado serve ao treino de cálculo de frequência; a investigação da síncope depende do quadro clínico.']},
{id:'t17',code:'B4',focus:'Frequência cardíaca',stem:'Homem de 49 anos, hospitalizado com insuficiência respiratória, covid-19 positivo.',
 ask:'Qual a frequência e o que precisa ser afastado antes de chamar de sinusal?',
 answer:['Taquicardia regular de QRS estreito, com frequência em torno de 150 a 165 bpm.','Nessa faixa, não basta dizer taquicardia sinusal: é obrigatório procurar flutter atrial com condução 2 para 1, cuja frequência atrial fica próxima de 300.','Procure ondas em dente de serra em D2, D3, aVF e V1. Manobra vagal ou adenosina, com traçado contínuo, resolvem a dúvida.','No paciente com insuficiência respiratória, lembre também das causas de taquicardia sinusal: hipoxemia, febre, dor, hipovolemia e embolia pulmonar.']},
{id:'t18',code:'B7',focus:'Frequência cardíaca',stem:'Mulher de 65 anos com hipotireoidismo, que parou a reposição por conta própria, admitida com hipotensão e hipotermia, 12 dias após cateterismo coronário.',
 ask:'Calcule a frequência e procure uma segunda alteração, de amplitude.',
 answer:['Bradicardia sinusal, com frequência em torno de 40 a 45 bpm.','As amplitudes do QRS são baixas. Aplique o critério: menos de 5 mm em todas as derivações dos membros, ou menos de 10 mm em todas as precordiais, sempre conferindo antes o pulso de calibração.','Bradicardia com baixa voltagem, hipotermia e hipotensão em paciente sem reposição de hormônio tireoidiano compõem um quadro que exige tratamento urgente. Derrame pericárdico também entra no diferencial da baixa voltagem.']},
{id:'t19',code:'B8',focus:'Frequência cardíaca',stem:'Mulher de 64 anos, obesa, hipertensa, com apneia do sono, admitida com palpitações de início súbito há 2 horas.',
 ask:'O ritmo é regular? Qual o diagnóstico e como calcular a frequência aqui?',
 answer:['Fibrilação atrial com resposta ventricular rápida, em torno de 140 a 150 bpm.','Não há onda P identificável, a linha de base é irregular, sobretudo em V1, e os intervalos RR variam.','Em ritmo irregular, a frequência só pode ser estimada contando os QRS em 10 segundos e multiplicando por 6.','Obesidade, hipertensão e apneia do sono são fatores de risco bem estabelecidos para fibrilação atrial.']},
{id:'t20',code:'B11',focus:'Frequência cardíaca',stem:'Mulher de 78 anos, com fibrilação atrial persistente e aumento recente da dose de metoprolol.',
 ask:'Qual a frequência e o que explica o achado?',
 answer:['Fibrilação atrial com resposta ventricular lenta, com frequência em torno de 35 a 40 bpm.','Ausência de onda P com RR irregular mantém o diagnóstico de fibrilação atrial. A frequência baixa reflete frenação excessiva do nó atrioventricular.','Pergunta obrigatória: se o RR estivesse regular, o diagnóstico mudaria para fibrilação atrial com bloqueio atrioventricular total e ritmo de escape.','Conduta imediata é revisar a dose do frenador e pesquisar outras causas reversíveis de bradicardia.']},
{id:'t29',code:'C1',focus:'Eixo elétrico',stem:'Mulher de 68 anos com dispneia em repouso há 3 dias.',
 ask:'Determine o eixo do QRS pelo método de D1 e aVF e refine pela derivação isoelétrica.'},
{id:'t30',code:'C2',focus:'Eixo elétrico',stem:'Homem de 54 anos, assintomático, fez ECG de rotina.',
 ask:'Determine o eixo e diga se há desvio. Depois percorra a sequência completa de leitura.'},
{id:'t31',code:'C4',focus:'Eixo elétrico',stem:'Mulher de 78 anos, tabagista, com dislipidemia, admitida com dor torácica aguda. Troponina I de 23 ng/mL.',
 ask:'Determine o eixo e relacione o achado ao quadro clínico.',
 answer:['Desvio do eixo para a esquerda: QRS positivo em D1 e predominantemente negativo em D2, D3 e aVF.','A causa mais comum desse padrão é o bloqueio divisional anterossuperior esquerdo. Para firmar o diagnóstico, confira os critérios completos: eixo entre menos 45 e menos 90 graus, padrão qR em aVL e padrão rS em D2, D3 e aVF.','Outras causas de desvio para a esquerda que precisam ser consideradas são infarto inferior prévio e sobrecarga ventricular esquerda.','Com troponina elevada e dor aguda, o traçado deve ser lido inteiro em busca de alteração isquêmica de ST e T, e comparado com traçado anterior.']},
{id:'t32',code:'C5',focus:'Eixo elétrico',stem:'Mulher de 82 anos com dispneia aos mínimos esforços e sopro sistólico em crescendo e decrescendo, irradiado para as carótidas.',
 ask:'Determine o eixo e procure critérios de sobrecarga ventricular esquerda.'},
{id:'t33',code:'C10',focus:'Eixo elétrico',stem:'Mulher de 44 anos com esclerose sistêmica cutânea limitada, com dispneia de esforço.',
 ask:'Determine o eixo e diga o que ele sugere nesse contexto.',
 answer:['Desvio do eixo para a direita: QRS predominantemente negativo em D1 e positivo em D3 e aVF.','No contexto de esclerose sistêmica com dispneia de esforço, o achado aponta para sobrecarga de ventrículo direito por hipertensão pulmonar.','Procure os achados que reforçam a hipótese: onda R maior que S em V1, padrão de strain em V1 a V3 e nas inferiores, e sobrecarga atrial direita com onda P de 0,25 mV ou mais em D2.','O ecocardiograma é o próximo passo; o ECG levanta a suspeita, não fecha o diagnóstico.']},
{id:'t37',code:'D1',focus:'Onda P e intervalo PR',stem:'Mulher de 34 anos, sem comorbidades, com queixa de palpitações.',
 ask:'Analise a onda P em D2 e V1 e meça o intervalo PR.'},
{id:'t38',code:'D4',focus:'Onda P e intervalo PR',stem:'Mulher de 62 anos, obesa, diabética, com insuficiência cardíaca classe funcional II e fração de ejeção preservada.',
 ask:'Procure critérios de sobrecarga atrial esquerda, incluindo o índice de Morris em V1.'},
{id:'t39',code:'D5',focus:'Onda P e intervalo PR',stem:'Mulher de 38 anos, de El Salvador, com dispneia de esforço e sopro diastólico.',
 ask:'Analise a onda P. Que doença valvar o sopro diastólico e o achado atrial sugerem juntos?'},
{id:'t43',code:'E2',focus:'Complexo QRS',stem:'Homem de 32 anos, assintomático, ECG para ingresso em concurso público.',
 ask:'Meça a duração e a amplitude do QRS e aplique os critérios de sobrecarga ventricular esquerda.'},
{id:'t44',code:'E5',focus:'Complexo QRS',stem:'Homem de 58 anos com infarto prévio.',
 ask:'Analise a progressão da onda R e procure onda Q patológica.',
 answer:['Complexos QS em V1, V2 e V3, isto é, ausência completa de onda R nessas derivações.','O achado corresponde a área eletricamente inativa anterosseptal, compatível com o infarto prévio referido.','Critério de onda Q patológica: duração de 40 ms ou mais, ou profundidade maior que um quarto da onda R seguinte, em duas derivações contíguas.','Antes de concluir, afaste as outras causas de má progressão de R: posicionamento alto dos eletrodos precordiais, enfisema e sobrecarga ventricular esquerda.']},
{id:'t45',code:'E6',focus:'Complexo QRS',stem:'Mulher de 62 anos, primeiro dia de pós-operatório de colecistectomia.',
 ask:'Percorra a sequência completa. Há alteração do QRS? Há arritmia na tira de ritmo?'},
{id:'t46',code:'E7',focus:'Complexo QRS',stem:'Mulher de 45 anos com índice de massa corporal de 48 kg/m2 e insuficiência cardíaca.',
 ask:'Meça as amplitudes. Qual critério está preenchido e quais causas você precisa considerar?',
 answer:['Baixa voltagem: as amplitudes do QRS são pequenas em todas as derivações.','Critério: QRS menor que 5 mm em todas as derivações dos membros, ou menor que 10 mm em todas as precordiais. Confira o pulso de calibração antes de aplicar.','Causas a considerar neste caso: obesidade, derrame pericárdico, derrame pleural, enfisema, mixedema e amiloidose.','Procure alternância elétrica, que é a variação da amplitude do QRS batimento a batimento: ela aponta para derrame pericárdico volumoso.']},
{id:'t53',code:'F2',focus:'ST, onda T e onda U',stem:'Mulher de 25 anos com palpitações paroxísticas frequentes.',
 ask:'Meça o intervalo PR e procure onda delta antes de analisar a repolarização.'},
{id:'t54',code:'F3',focus:'ST, onda T e onda U',stem:'Homem de 31 anos, pós-operatório imediato de cirurgia de urgência por choque hemorrágico, após ferimento por faca em hemitórax anterior direito.',
 ask:'Analise ST e onda T em todas as paredes e considere o mecanismo do trauma.'},
{id:'t55',code:'F6',focus:'ST, onda T e onda U',stem:'Homem de 32 anos com dor precordial forte.',
 ask:'Descreva a distribuição e a morfologia do supradesnivelamento. Há imagem em espelho?',
 answer:['Supradesnivelamento de ST difuso, com morfologia côncava, presente em derivações de mais de uma parede.','Infradesnivelamento do segmento PR acompanha o quadro, e aVR mostra infradesnivelamento de ST.','Ausência de imagem em espelho e distribuição difusa, em homem jovem com dor precordial, compõem o padrão de pericardite aguda.','Diferenciais que precisam ser percorridos antes de concluir: oclusão coronária aguda, que costuma ter supra convexo, localizado e com espelho, e repolarização precoce, em geral estável e assintomática. A dúvida se resolve com o quadro clínico e com a evolução do traçado.']},
{id:'t56',code:'F8',focus:'ST, onda T e onda U',stem:'Homem de 54 anos com suspeita de doença coronariana e angina estável, após 5 minutos no teste ergométrico.',
 ask:'Descreva a morfologia do infradesnivelamento e diga por que ela importa.',
 answer:['Infradesnivelamento de ST com morfologia horizontal e descendente em várias derivações, acompanhado de supradesnivelamento em aVR.','A morfologia importa: infra horizontal e descendente tem maior associação com isquemia do que infra ascendente, que é menos específico e comum na taquicardia.','O infra que aparece durante o esforço e desaparece no repouso tem valor diagnóstico maior ainda; por isso o teste deve ser interrompido e o paciente acompanhado.','Infra difuso com supra em aVR levanta a possibilidade de lesão de tronco de coronária esquerda ou de doença multiarterial, cenário de alto risco.']},
{id:'t57',code:'F12',focus:'ST, onda T e onda U',stem:'Homem de 52 anos com dor precordial em repouso há 4 horas.',
 ask:'Antes de concluir infarto, analise a voltagem do QRS e a repolarização em todas as paredes. O supra de V1 a V3 tem morfologia de infarto?',
 answer:['Ondas S muito profundas em V1 a V3, com ondas R altas nas precordiais esquerdas e nas derivações dos membros: o QRS tem voltagem aumentada, compatível com sobrecarga ventricular esquerda.','O ST sobe depois da S profunda em V1 a V3 e há infradesnivelamento de ST com onda T negativa em V4 a V6 e nas inferiores. Esse padrão é o strain da sobrecarga, e o supra de V1 a V3 é em grande parte secundário à S profunda, não ao infarto.','Não há morfologia convexa e monofásica nem imagem em espelho que sustente infarto com supradesnivelamento. Ainda assim, a dor em repouso exige comparar com ECG anterior, repetir o traçado em 15 a 30 minutos e dosar troponina.','Lição do caso: supradesnivelamento em V1 a V3 com S profunda não é, por si só, critério de infarto. Aplique os cortes de ST (2 mm em V2 e V3 em homens de 40 anos ou mais) só depois de afastar a sobrecarga ventricular esquerda.']},
{id:'t58',code:'F13',focus:'ST, onda T e onda U',stem:'Homem de 45 anos com insuficiência cardíaca, em uso de espironolactona, com insuficiência renal aguda.',
 ask:'Analise onda P, duração do QRS e morfologia da onda T em conjunto.',
 answer:['Onda P não identificável, QRS alargado e bizarro e ondas T apiculadas: o conjunto é de hipercalemia grave.','A progressão eletrocardiográfica é T apiculada, depois achatamento e perda da onda P com alargamento do QRS, e por fim fusão do QRS com a T em padrão sinusoidal.','Espironolactona com insuficiência renal aguda é uma combinação clássica para hipercalemia.','Com QRS alargado, o tratamento começa antes do resultado do potássio: estabilização de membrana com cálcio, deslocamento intracelular e remoção do potássio do organismo.']},
{id:'t59',code:'F14',focus:'ST, onda T e onda U',stem:'Homem de 51 anos com valva aórtica bicúspide.',
 ask:'Aplique os critérios de voltagem e classifique a alteração de repolarização como primária ou secundária.',
 answer:['Ondas S profundas em V1 e V2 com ondas R altas em V5 e V6: aplique Sokolow-Lyon, somando S em V1 com R em V5 ou V6, com corte de 35 mm.','Em V5 e V6 há infradesnivelamento de ST com onda T negativa e assimétrica: esse é o padrão de strain.','Classificação: alteração secundária da repolarização, explicada pela própria sobrecarga ventricular esquerda, e não por isquemia.','A valva aórtica bicúspide é causa frequente de estenose ou insuficiência aórtica, que levam à sobrecarga de pressão ou de volume do ventrículo esquerdo. O ecocardiograma é o exame de referência.']},
{id:'t60',code:'F17',focus:'ST, onda T e onda U',stem:'Mulher de 56 anos, hipertensa, com stent prévio em descendente anterior e fração de ejeção normal.',
 ask:'Compare a morfologia da onda T nas precordiais anteriores com o padrão de Wellens.'},
{id:'t64',code:'G1',focus:'Intervalo QT',stem:'Mulher de 58 anos, assintomática.',
 ask:'Meça o QT, calcule o QT corrigido por Bazett e compare com o limite para mulheres.'},
{id:'t65',code:'G8',focus:'Intervalo QT',stem:'Mulher de 28 anos, com síncope ao fim de uma corrida de 10 km. Irmão teve morte súbita.',
 ask:'Meça o QT e o QT corrigido. O que o conjunto clínico mais o traçado sugerem?',
 answer:['Ondas T largas com intervalo QT visivelmente prolongado: use a regra prática de que o QT normal costuma ser menor que metade do RR precedente.','Meça na derivação com fim de T mais nítido, em geral D2, V5 ou V6, e corrija por Bazett dividindo o QT pela raiz quadrada do RR em segundos.','Limites: até 450 ms no homem e até 460 ms na mulher; acima de 500 ms, o risco de torsades de pointes sobe de forma marcante.','Síncope ao esforço, em jovem, com irmão que teve morte súbita, aponta para síndrome do QT longo congênito. Antes de firmar, afaste causas adquiridas: medicamentos, hipocalemia, hipomagnesemia e hipocalcemia.']}
];

let view=null,tracing=null;
const previousQuiz=new Map();
const quizId=(m,index)=>m.id+'_'+index+(m.quiz[index].version?'-v'+m.quiz[index].version:'');
const quizText=value=>String(value).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
for(const m of MODULES){
 m.quiz=m.quiz.map((question,index)=>{
  const key=m.id+'_'+index;
  const change=window.MASTER_ECG_QUESTION_REVISIONS?.[key];
  if(!change)return question;
  previousQuiz.set(key,question);
  return {...question,...change};
 });
}

function st(){const s=store.study||(store.study={version:1,since:new Date().toISOString(),reviews:{},steps:{},settings:{intervals:[1,3,7],dailyLimit:20}});const p=s.ecg||(s.ecg={});p.done=p.done||{};p.quiz=p.quiz||{};p.seen=p.seen||{};return p;}
if(window.ReadingTime)MODULES.forEach(m=>{m.min=ReadingTime.minutes(m);});
const doneCount=()=>MODULES.filter(m=>st().done[m.id]).length;
const seenCount=()=>TRACINGS.filter(t=>st().seen[t.id]).length;
function quizScore(m){const q=st().quiz;let right=0,answered=0;m.quiz.forEach((x,i)=>{const v=q[quizId(m,i)];if(Number.isInteger(v)){answered++;if(v===x.a)right++;}});return {right,answered,total:m.quiz.length};}

// Display positions are independent of the original numeric option IDs.
const displayedAnswers=[1,0,3,2,0,2,1,3,1,3,0,2,3,2,1,0,3,1,2,0,1,2,0,3,0,1,2,3,2,0,3,1,0,2,3,1,2,1,0,3,2,1,3,0,2];
function optionOrder(mi,qi,question){
 const index=MODULES.slice(0,mi).reduce((sum,m)=>sum+m.quiz.length,0)+qi;
 const target=displayedAnswers[index]%question.o.length;
 const order=question.o.map((_,i)=>i);
 if(Number.isInteger(target))[order[question.a],order[target]]=[order[target],order[question.a]];
 return order;
}
function quizItem(mi,qi){
 const m=MODULES[mi],x=m.quiz[qi],oldKey=m.id+'_'+qi,chosen=st().quiz[quizId(m,qi)],answered=Number.isInteger(chosen);
 const renderText=x.version?quizText:String;
 const history=previousQuiz.get(oldKey),previousAnswer=st().quiz[oldKey];
 const order=optionOrder(mi,qi,x);
 const options=order.map((oi,visible)=>{
  const o=x.o[oi];
  const state=answered?(oi===x.a?' right':x.version||oi===chosen?' wrong':''):'';
  const label=answered&&x.version?`<small class="pocus-quiz-verdict">${oi===x.a?'Correta':'Incorreta'}${oi===chosen?' · Sua escolha':''}</small>`:'';
  const reason=answered&&x.rationales?.[oi]?`<p class="pocus-quiz-comment">${quizText(x.rationales[oi])}</p>`:'';
  return `<div><button type="button" class="pocus-q-opt${state}" aria-pressed="${chosen===oi}" onclick="ECGCourse.answer(${mi},${qi},${oi})"><b>${'ABCD'[visible]}</b><span>${renderText(o)}${label}</span></button>${reason}</div>`;
 }).join('');
 const archive=history&&Number.isInteger(previousAnswer)?`<details class="pocus-quiz-history"><summary>Ver minha resposta anterior</summary><p>${history.q}</p><p><strong>Sua escolha:</strong> ${history.o[previousAnswer]||''}</p><p><strong>Gabarito anterior:</strong> ${history.o[history.a]}</p><p>${history.why}</p></details>`:'';
 return `<fieldset class="pocus-q" id="eq-${mi}-${qi}">
  <legend><span>Questão ${qi+1}</span>${renderText(x.q)}</legend>
  ${archive}<div class="pocus-q-options">${options}</div>
  ${answered?`<p class="pocus-q-why" role="status"><strong>${chosen===x.a?'Correto.':'Resposta: '+'ABCD'[order.indexOf(x.a)]+'.'}</strong> ${renderText(x.why)}</p>${x.sourceUrl?`<a href="${quizText(x.sourceUrl)}" target="_blank" rel="noopener noreferrer">Abrir referência desta questão ↗</a>`:''}`:''}
 </fieldset>`;
}
function sectionMarkup(s){
  return `<section class="pocus-sec"><h3>${s.h}</h3>${(s.p||[]).map(t=>`<p>${t}</p>`).join('')}${s.list?`<ul>${s.list.map(t=>`<li>${t}</li>`).join('')}</ul>`:''}${s.table?`<div class="pocus-table-wrap"><table class="pocus-table"><thead><tr>${s.table.head.map(h=>`<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${s.table.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${c}</td>`:`<th scope="row">${c}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:''}${s.after?`<p>${s.after}</p>`:''}</section>`;
}
function moduleView(mi){
  const m=MODULES[mi],done=!!st().done[m.id];window.MasterActivity?.setContext('ecg'+':'+m.id);
  return `<nav class="pocus-crumb" aria-label="Curso de ECG"><button type="button" class="btn" onclick="ECGCourse.open(null)">← Todos os módulos</button><span>Módulo ${mi+1} de ${MODULES.length}</span></nav>
  <article class="card pad pocus-module ecg-course"><span class="kicker">${m.layer}</span><h1 class="pocus-title">${m.title}</h1><p class="pocus-lead">${m.summary}</p>
  ${mi?`<p class="info-notice">Este módulo usa o que foi visto em "${MODULES[mi-1].title}". Se algo parecer novo, volte um passo.</p>`:''}
  <section class="pocus-goals"><h3>Ao final, você deve conseguir</h3><ul>${m.goals.map(g=>`<li>${g}</li>`).join('')}</ul></section>
  ${m.sections.map(sectionMarkup).join('')}
  ${window.LessonImages?LessonImages.slot('ecg_'+m.id,'pocus-sec'):''}
  <section class="pocus-sec pocus-pitfalls"><h3>Erros comuns</h3><ul>${m.pitfalls.map(t=>`<li>${t}</li>`).join('')}</ul></section>
  <section class="pocus-sec"><h3>Fixação</h3><p class="subtle">Responda antes de ver o comentário. As respostas ficam salvas no seu progresso.</p>${m.quiz.map((_,qi)=>quizItem(mi,qi)).join('')}</section>
  <section class="pocus-sec pocus-refs"><h3>Fontes deste módulo</h3><ul>${m.refs.map(r=>REFS[r].u?`<li><a href="${REFS[r].u}" target="_blank" rel="noopener">${REFS[r].t}</a></li>`:`<li>${REFS[r].t}</li>`).join('')}</ul><p>Texto autoral. Pontos de corte e condutas devem ser conferidos na diretriz vigente e no protocolo do seu serviço antes de qualquer aplicação clínica.</p></section>
  <label class="pocus-done"><input type="checkbox" ${done?'checked':''} onchange="ECGCourse.complete('${m.id}',this.checked)"> Estudei este módulo e respondi às questões</label>
  <div class="pocus-pager">${mi?`<button type="button" class="btn" onclick="ECGCourse.open(${mi-1})">← ${MODULES[mi-1].title}</button>`:'<span></span>'}${mi<MODULES.length-1?`<button type="button" class="btn primary" onclick="ECGCourse.open(${mi+1})">${MODULES[mi+1].title} →</button>`:`<button type="button" class="btn primary" onclick="ECGCourse.open(null)">Concluir e voltar ao curso</button>`}</div></article>`;
}
function tracingView(ti){
  const t=TRACINGS[ti],seen=!!st().seen[t.id];
  return `<nav class="pocus-crumb" aria-label="Banco de traçados"><button type="button" class="btn" onclick="ECGCourse.bank()">← Todos os traçados</button><span>Traçado ${ti+1} de ${TRACINGS.length}</span></nav>
  <article class="card pad pocus-module ecg-course"><span class="kicker">${t.focus}</span><h1 class="pocus-title">Traçado ${t.code}</h1><p class="pocus-lead">${t.stem}</p>
  <section class="pocus-sec"><h3>Sua tarefa</h3><p>${t.ask}</p><p class="subtle">Antes de abrir a resposta, percorra a sequência inteira: qualidade, frequência, ritmo, eixo, onda P e PR, QRS, ST e T, QT. Diga o laudo em voz alta.</p></section>
  ${window.LessonImages?LessonImages.slot('ecg_'+t.id,'pocus-sec'):'<p class="info-notice">Entre na sua conta para ver o traçado.</p>'}
  ${t.answer?`<details class="pocus-script"><summary>Ver a leitura comentada</summary><ul>${t.answer.map(a=>`<li>${a}</li>`).join('')}</ul><p class="subtle">Leitura feita a partir da imagem, para estudo. Confirme com o professor antes de usar como gabarito.</p></details>`:`<section class="pocus-sec"><h3>Sem gabarito conferido</h3><p>Este traçado entra como treino livre: descreva o que você vê seguindo a sequência e leve a sua leitura ao professor. Preferimos não publicar uma resposta de que não temos certeza.</p></section>`}
  <label class="pocus-done"><input type="checkbox" ${seen?'checked':''} onchange="ECGCourse.markSeen('${t.id}',this.checked)"> Laudei este traçado</label>
  <div class="pocus-pager">${ti?`<button type="button" class="btn" onclick="ECGCourse.tracing(${ti-1})">← Traçado ${TRACINGS[ti-1].code}</button>`:'<span></span>'}${ti<TRACINGS.length-1?`<button type="button" class="btn primary" onclick="ECGCourse.tracing(${ti+1})">Traçado ${TRACINGS[ti+1].code} →</button>`:`<button type="button" class="btn primary" onclick="ECGCourse.bank()">Voltar ao banco</button>`}</div></article>`;
}
function bankView(){
  const n=seenCount(),pct=Math.round(n/TRACINGS.length*100),withAnswer=TRACINGS.filter(t=>t.answer).length;
  return `<nav class="pocus-crumb" aria-label="Curso de ECG"><button type="button" class="btn" onclick="ECGCourse.open(null)">← Curso de ECG</button><span>Banco de traçados</span></nav>
  ${header('TREINO','Banco de <em>traçados reais</em>','Traçados de 12 derivações com o caso clínico. Laude antes de abrir o comentário.')}
  <div class="info-notice">${TRACINGS.length} traçados, ${withAnswer} com leitura comentada e ${TRACINGS.length-withAnswer} como treino livre. As imagens ficam na base privada e aparecem só para quem está logado.</div>
  ${section('Seu progresso',`<div class="card pad pocus-progress"><div class="pocus-progress-head"><strong>${n} de ${TRACINGS.length} traçados laudados</strong><span>${pct}%</span></div><div class="progress-track" role="progressbar" aria-label="Progresso no banco de traçados" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-fill" style="width:${pct}%"></div></div></div>
  <ol class="pocus-grid">${TRACINGS.map((t,i)=>{const d=!!st().seen[t.id];return `<li><button type="button" class="pocus-card${d?' done':''}" onclick="ECGCourse.tracing(${i})"><span class="pocus-card-n">${t.code}</span><span class="pocus-card-body"><small>${t.focus}</small><strong>${t.stem}</strong><em>${t.answer?'com leitura comentada':'treino livre'}${d?' · laudado':''}</em></span></button></li>`}).join('')}</ol>`)}`;
}
function home(){
  const n=doneCount(),pct=Math.round(n/MODULES.length*100),total=MODULES.reduce((s,m)=>s+m.quiz.length,0);
  return header('CURSO','Curso de <em>ECG</em>','Dos fundamentos ao laudo completo, em camadas. Cada módulo depende do anterior.')
  +`<div class="info-notice">${MODULES.length} módulos e ${total} questões, mais um banco de ${TRACINGS.length} traçados reais de 12 derivações. Material educacional: pontos de corte e condutas devem ser conferidos na diretriz vigente.</div>`
  +section('Seu percurso',`<div class="card pad pocus-progress"><div class="pocus-progress-head"><strong>${n} de ${MODULES.length} módulos concluídos</strong><span>${pct}%</span></div><div class="progress-track" role="progressbar" aria-label="Progresso no curso de ECG" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><div class="progress-fill" style="width:${pct}%"></div></div><p class="subtle">Siga a ordem: a sequência de leitura do módulo 2 se repete em todos os outros.</p></div>
  <ol class="pocus-grid">${MODULES.map((m,i)=>{const q=quizScore(m),d=!!st().done[m.id];return `<li><button type="button" class="pocus-card${d?' done':''}" onclick="ECGCourse.open(${i})"><span class="pocus-card-n">${i+1}</span><span class="pocus-card-body"><small>${m.layer}</small><strong>${m.title}</strong><span>${m.summary}</span><em>${m.min} min · ${q.answered?`${q.right}/${q.total} questões certas`:`${q.total} questões`}${d?' · concluído':''}</em></span></button></li>`}).join('')}</ol>`)
  +section('Banco de traçados',`<div class="card pad"><p>${TRACINGS.length} traçados reais de 12 derivações, cada um com o caso clínico e uma tarefa de leitura. ${seenCount()} laudados até agora.</p><button type="button" class="btn primary" onclick="ECGCourse.bank()">Abrir o banco de traçados</button></div>`)
  +section('Fontes e curadoria',`<div class="card pad pocus-refs"><p>Texto autoral, com as referências de base listadas abaixo. As imagens reais vêm de material de estudo e ficam em base privada, acessível apenas com login. Nada aqui substitui a aula, o protocolo do serviço e a supervisão docente.</p><ul>${Object.values(REFS).map(r=>r.u?`<li><a href="${r.u}" target="_blank" rel="noopener">${r.t}</a></li>`:`<li>${r.t}</li>`).join('')}</ul></div>`);
}
function page(){
  if(tracing!==null&&TRACINGS[tracing])return tracingView(tracing);
  if(view==='bank')return bankView();
  return view===null||!MODULES[view]?home():moduleView(view);
}
function focusTop(){window.scrollTo({top:0,behavior:'instant'});const h=document.querySelector('#main-content h1');if(h){h.tabIndex=-1;h.focus({preventScroll:true});}}
function open(i){tracing=null;view=i===null?null:Math.max(0,Math.min(MODULES.length-1,Number(i)||0));render();focusTop();}
function bank(){tracing=null;view='bank';render();focusTop();}
function openTracing(i){tracing=Math.max(0,Math.min(TRACINGS.length-1,Number(i)||0));render();focusTop();}
function answer(mi,qi,oi){const m=MODULES[mi],q=m?.quiz[qi];if(!q||!Number.isInteger(oi)||oi<0||oi>=q.o.length)return false;const id=quizId(m,qi);st().quiz[id]=oi;window.QNav?.registrar('ecg',id,oi===q.a,{tid:m.id,tema:m.title,q:q.q,resource:'ecg:'+m.id+':'+qi+(q.version?':v'+q.version:'')});stateSave();const el=document.getElementById(`eq-${mi}-${qi}`);if(el)el.outerHTML=quizItem(mi,qi);}
function complete(id,value){st().done[id]=!!value;if(value)window.MasterActivity?.track('lesson_complete','ecg'+':'+id);stateSave();}
function markSeen(id,value){st().seen[id]=!!value;stateSave();}
function searchItems(){
  return MODULES.map((m,i)=>({type:'Módulo de ECG',label:m.title,sub:'Curso de ECG · '+m.layer,icon:'♡',action:()=>{navigate('ecg');open(i);},text:[m.title,m.summary,m.layer]}))
    .concat(TRACINGS.map((t,i)=>({type:'Traçado de ECG',label:'Traçado '+t.code,sub:t.focus,icon:'♡',action:()=>{navigate('ecg');openTracing(i);},text:[t.stem,t.focus,t.code]})));
}
window.QuestionReview?.registerCourse({bank:'ecg',label:'ECG',modules:MODULES,state:st,itemId:quizId,answer,open:mi=>{navigate('ecg');open(mi);} });
return {page,open,bank,tracing:openTracing,answer,complete,markSeen,searchItems,modules:()=>MODULES.length,tracings:()=>TRACINGS.length,findId:id=>MODULES.findIndex(m=>m.id===id),titleOf:id=>MODULES.find(m=>m.id===id)?.title||''};
})();
window.ECGCourse=ECGCourse;
