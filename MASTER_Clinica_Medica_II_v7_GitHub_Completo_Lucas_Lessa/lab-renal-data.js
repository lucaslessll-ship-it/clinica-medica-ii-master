/* Conteúdo autoral. Laudos e pessoas fictícios. Fontes consultadas em 16/11/2026. */
window.MASTER_LAB_RENAL={
  'id': 'lab_renal_eas_v1',
  'title': 'Função renal e interpretação do EAS',
  'version': '2026.11.16.1',
  'status': 'conteúdo autoral para estudo; revisão docente externa pendente',
  'REFS': {
    'kdigo': {
      't': 'Awdishu e colaboradores. KDIGO 2024 clinical practice guideline: a primer on what pharmacists need to know. Am J Health Syst Pharm, 2025;82:660-671.',
      'u': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC12158546/',
      'scope': 'Síntese aberta da KDIGO 2024: cronicidade, categorias G/A, limites da creatinina, cistatina C e ajuste de medicamentos. O PDF primário da KDIGO não pôde ser acessado neste ambiente; não foi declarado como lido.',
      'year': '2025',
      'status': 'texto integral consultado em 16/11/2026'
    },
    'ckd': {
      't': 'NICE NG203. Chronic kidney disease: assessment and management. 2021, versão vigente consultada em 16/11/2026.',
      'u': 'https://www.nice.org.uk/guidance/ng203/chapter/Recommendations',
      'scope': 'Recomendações 1.1.8, 1.1.12 a 1.1.16 e tabela 1: confirmação, RAC, hematúria e categorias G/A. As unidades mg/mmol não são intercambiáveis com mg/g. Fluxo britânico, com aplicação local dependente de supervisão.',
      'year': '2021',
      'status': 'recomendações consultadas em 16/11/2026'
    },
    'aki': {
      't': 'NICE NG148. Acute kidney injury: prevention, detection and management. 2019, atualização de outubro de 2024.',
      'u': 'https://www.nice.org.uk/guidance/ng148/chapter/Recommendations',
      'scope': 'Recomendações 1.3.1, 1.4.3 a 1.4.6 e 1.5.1 a 1.5.9: critérios temporais de LRA, sedimento, obstrução, ultrassom e gravidade.',
      'year': '2019/2024',
      'status': 'recomendações consultadas em 16/11/2026'
    },
    'sed': {
      't': 'Gaggar e Raju. Diagnostic Utility of Urine Microscopy in Kidney Diseases. Indian J Nephrol, 2024;34:213-221.',
      'u': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC11303840/',
      'scope': 'Revisão sobre células, cilindros, padrões glomerulares, tubulares e intersticiais. Associações não são diagnósticos isolados. Texto autoral, sem reprodução de figuras ou tabelas do artigo.',
      'year': '2024',
      'status': 'texto integral consultado em 16/11/2026'
    },
    'pre': {
      't': 'Delanghe e Speeckaert. Preanalytical requirements of urinalysis. Biochem Med, 2014;24:89-104.',
      'u': 'https://pmc.ncbi.nlm.nih.gov/articles/PMC3936984/',
      'scope': 'Mecanismos analíticos e pré-analíticos da fita: coleta, conservação e reação para sangue. Revisão de fundamentos, sem adotar seus tempos de estabilidade como protocolo local.',
      'year': '2014',
      'status': 'texto integral consultado em 16/11/2026'
    },
    'itu': {
      't': 'NICE NG109. Urinary tract infection (lower): antimicrobial prescribing. 2018, versão vigente consultada em 16/11/2026.',
      'u': 'https://www.nice.org.uk/guidance/ng109/chapter/Recommendations',
      'scope': 'Seção 1.2: bacteriúria assintomática, inclusive a distinção para gestação. O módulo de urocultura aprofunda indicação de cultura e tratamento.',
      'year': '2018',
      'status': 'recomendações consultadas em 16/11/2026'
    }
  },
  'MODULES': [
    {
      'id': 'renal_m1',
      'layer': 'Fundamentos e laudo',
      'title': 'Creatinina, ureia e filtração: leia a tendência',
      'summary': 'Entenda produção, filtração, estado não estacionário e o que o número do laudo permite concluir.',
      'goals': [
        'Separar concentração de creatinina de filtração medida.',
        'Reconhecer LRA pela mudança no tempo e pela diurese.',
        'Explicar por que TFGe, ureia e creatinina não definem diálise sozinhas.'
      ],
      'pretest': [
        'Uma creatinina no intervalo do laboratório exclui disfunção renal?',
        'TFGe pode ser interpretada da mesma forma durante elevação rápida da creatinina?',
        'O que falta para chamar uma redução isolada da TFGe de doença renal crônica?'
      ],
      'sections': [
        {
          'h': 'Comece pelo tempo, pelas unidades e pela pessoa',
          'p': [
            'Confirme identificação, data e hora, unidade, creatinina basal, contexto de coleta e tendência. Registre diurese, peso usado para avaliá-la, perdas, pressão, sinais de congestão e medicamentos. A ausência de exame anterior é uma limitação, não prova de normalidade. Todos os laudos deste bloco são fictícios; valores de referência e métodos devem ser lidos no laboratório que realizou a análise.'
          ]
        },
        {
          'h': 'Por que a creatinina sobe e por que às vezes engana',
          'p': [
            'A creatinina deriva do metabolismo muscular. Sua concentração resulta da produção, da eliminação e do volume de distribuição. A redução da filtração tende a elevá-la, mas a subida pode demorar em uma agressão aguda. Sarcopenia pode mascarar perda de função; maior massa muscular, alimentação e interferências analíticas podem deslocar o resultado sem equivaler à mesma lesão renal.',
            'A secreção tubular também importa. Um medicamento pode alterar a creatinina sem produzir queda proporcional da filtração. Isso exige reconciliar exposição e evolução, sem presumir que toda elevação seja apenas efeito do fármaco. Não atribua a mudança a uma causa benigna antes de excluir sinais de gravidade.'
          ]
        },
        {
          'h': 'TFGe é uma estimativa condicionada ao contexto',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Estado estável',
                'Equação validada estima a filtração com erro individual.',
                'Confira a equação e a unidade mL/min/1,73 m².'
              ],
              [
                'Creatinina em rápida mudança',
                'A premissa de equilíbrio não se sustenta.',
                'Use tendência, diurese e avaliação clínica; não classifique a LRA pelo número automático da TFGe.'
              ],
              [
                'Massa muscular muito baixa ou discrepância clínica',
                'A creatinina pode superestimar a função.',
                'Considere avaliação com cistatina C e equação combinada quando isso mudar uma decisão, conforme disponibilidade e supervisão.'
              ],
              [
                'Cistatina C alterada por outros fatores',
                'Inflamação, tireoide e glicocorticoides podem interferir.',
                'A combinação melhora a estimativa em contextos selecionados, sem transformar o biomarcador em medida perfeita.'
              ]
            ]
          },
          'after': 'A síntese de Awdishu de 2025 descreve as recomendações KDIGO 2024. A NG203 de 2021 tem escopo e posição histórica diferentes sobre cistatina C; não a usamos para negar a atualização da KDIGO.'
        },
        {
          'h': 'Ureia não é uma segunda creatinina',
          'p': [
            'A ureia depende de produção hepática, ingestão e catabolismo proteico, reabsorção e eliminação. Hipoperfusão, sangramento digestivo e catabolismo podem aumentar o valor. Doença hepática e baixa ingestão podem atenuá-lo. Ureia elevada não distingue, sozinha, mecanismo pré-renal de lesão tubular.',
            'BUN representa nitrogênio ureico, não a massa de ureia reportada habitualmente no Brasil. Não aplique uma razão BUN/creatinina usando ureia no numerador. Este bloco não oferece um ponto de corte universal nem uma calculadora dessa razão.'
          ]
        },
        {
          'h': 'Critérios de LRA: a janela temporal faz parte do diagnóstico',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Creatinina, critério absoluto',
                'Aumento de pelo menos 26 µmol/L em até 48 horas.',
                'Formulação literal da NICE NG148, recomendação 1.3.1.'
              ],
              [
                'Creatinina, critério relativo',
                'Aumento de pelo menos 50% conhecido ou presumido nos últimos 7 dias.',
                'Compare com uma basal adequada e explicite a janela.'
              ],
              [
                'Diurese no adulto',
                'Menos de 0,5 mL/kg/h por mais de 6 horas.',
                'Confira mensuração, peso e obstrução do sistema de coleta.'
              ]
            ]
          },
          'after': 'Os critérios são alternativos, não cumulativos. A faixa do laboratório não invalida uma elevação relativa importante. A forma em mg/dL depende da diretriz citada; não reescrevemos 26 µmol/L como uma igualdade exata com 0,3 mg/dL.'
        },
        {
          'h': 'Laudo resolvido: mudança pequena em número, grande em contexto',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Creatinina há 4 dias',
                '0,8 mg/dL',
                'Exame basal conhecido no mesmo laboratório.'
              ],
              [
                'Creatinina atual',
                '1,3 mg/dL',
                'Razão 1,3 ÷ 0,8 = 1,625; aumento de 62,5%.'
              ],
              [
                'História fictícia',
                'Diarreia e baixa ingestão',
                'Mecanismo hemodinâmico plausível; ainda faltam perfusão, exame, eletrólitos e exclusão de outras causas.'
              ]
            ]
          },
          'after': 'O critério relativo em 7 dias está preenchido. A ação é avaliar LRA e sua causa, rever exposições e complicações. Não é suficiente dizer que o valor é quase normal nem diagnosticar DRC a partir desse único episódio.'
        },
        {
          'h': 'Primeiros diferenciais e sinais de gravidade',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Hipoperfusão',
                'Perdas, baixa ingestão, sangramento ou baixo débito.',
                'Avaliar perfusão e volemia; congestão pode coexistir e contraindica reposição automática.'
              ],
              [
                'Lesão parenquimatosa',
                'Sedimento ativo, exposição tóxica, infecção ou doença sistêmica.',
                'Integrar EAS, eletrólitos, tendência e avaliação especializada quando indicada.'
              ],
              [
                'Obstrução',
                'Retenção, dor, anúria, fatores urológicos ou dilatação.',
                'Avaliar via urinária; não esperar a creatinina ficar muito alta.'
              ]
            ]
          },
          'after': 'Hipercalemia, acidose, edema pulmonar e manifestações urêmicas podem exigir atendimento imediato. A NG148 orienta terapia renal substitutiva quando complicações não respondem ao tratamento clínico; uma creatinina ou ureia isolada não determina o início.'
        },
        {
          'h': 'Medicamentos: função renal não vira dose por uma regra única',
          'p': [
            'Revise anti-inflamatórios, antimicrobianos, diuréticos e fármacos que interferem na perfusão, além de contraste e suplementos. A presença de um nome no laudo não autoriza suspensão ou ajuste autônomo. O raciocínio considera indicação, gravidade, tendência, volemia e monitorização.',
            'Ao prescrever, confira se a bula usa depuração de creatinina em mL/min ou TFGe indexada. Não troque as duas por equivalência presumida. Durante LRA, as estimativas são especialmente incertas; dose de ataque, manutenção, intervalo e diálise exigem análise específica. O Manual de prescrição traz fichas contextualizadas quando o fármaco é citado, sem aplicar automaticamente uma dose ao valor do laudo.'
          ]
        }
      ],
      'pitfalls': [
        'Confundir resultado dentro do intervalo com ausência de LRA.',
        'Rotular DRC sem demonstrar cronicidade ou outro marcador persistente.',
        'Usar ureia como BUN em uma razão.',
        'Prescrever volume ou diálise apenas pelo número de creatinina.'
      ],
      'refs': [
        'kdigo',
        'ckd',
        'aki'
      ],
      'quiz': [
        {
          'id': 'r1q1',
          'q': 'Creatinina passa de 0,8 para 1,3 mg/dL em 4 dias, após diarreia. Qual interpretação é sustentada?',
          'o': [
            'Há critério relativo de LRA; investigar a causa',
            'O intervalo do laboratório exclui LRA',
            'Já é DRC G3',
            'A ureia decide sozinha se há necessidade de diálise'
          ],
          'a': 0,
          'why': 'Há critério relativo de LRA; investigar a causa: Aumento de 62,5% em 7 dias satisfaz o critério relativo; o mecanismo ainda precisa ser avaliado. O intervalo do laboratório exclui LRA: O diagnóstico depende também da mudança temporal, não só do intervalo. Já é DRC G3: Faltam cronicidade e classificação estável. A ureia decide sozinha se há necessidade de diálise: A decisão depende do estado clínico e de complicações, conforme NG148.',
          'explanations': [
            'Aumento de 62,5% em 7 dias satisfaz o critério relativo; o mecanismo ainda precisa ser avaliado.',
            'O diagnóstico depende também da mudança temporal, não só do intervalo.',
            'Faltam cronicidade e classificação estável.',
            'A decisão depende do estado clínico e de complicações, conforme NG148.'
          ],
          'refs': [
            'aki'
          ]
        },
        {
          'id': 'r1q2',
          'q': 'Pessoa com sarcopenia tem creatinina pouco elevada e sinais discordantes. Qual próximo raciocínio?',
          'o': [
            'Aceitar a creatinina como medida direta',
            'Investigar discordância e considerar estimativa combinada',
            'Multiplicar a creatinina por dois',
            'Usar raça para corrigir a equação'
          ],
          'a': 1,
          'why': 'Aceitar a creatinina como medida direta: A concentração depende também da produção muscular. Investigar discordância e considerar estimativa combinada: A equação com creatinina e cistatina C pode ajudar quando a precisão muda a decisão; há limitações de ambos os marcadores. Multiplicar a creatinina por dois: Não há correção fixa validada por essa operação. Usar raça para corrigir a equação: A síntese KDIGO 2024 recomenda estimativas sem o uso de raça.',
          'explanations': [
            'A concentração depende também da produção muscular.',
            'A equação com creatinina e cistatina C pode ajudar quando a precisão muda a decisão; há limitações de ambos os marcadores.',
            'Não há correção fixa validada por essa operação.',
            'A síntese KDIGO 2024 recomenda estimativas sem o uso de raça.'
          ],
          'refs': [
            'kdigo'
          ]
        },
        {
          'id': 'r1q3',
          'q': 'Durante elevação rápida da creatinina, o laudo mostra TFGe de 38. O que concluir?',
          'o': [
            'É DRC G3b comprovada',
            'A estimativa permite qualquer ajuste automático de dose',
            'O estado não estacionário limita a estimativa',
            'Não há LRA se a diurese estiver preservada'
          ],
          'a': 2,
          'why': 'É DRC G3b comprovada: Um resultado agudo não demonstra persistência. A estimativa permite qualquer ajuste automático de dose: A bula, o contexto e a cinética importam; não há equivalência automática. O estado não estacionário limita a estimativa: A equação pressupõe condições que não se mantêm durante mudança rápida. Não há LRA se a diurese estiver preservada: LRA pode ser não oligúrica e preencher critério de creatinina.',
          'explanations': [
            'Um resultado agudo não demonstra persistência.',
            'A bula, o contexto e a cinética importam; não há equivalência automática.',
            'A equação pressupõe condições que não se mantêm durante mudança rápida.',
            'LRA pode ser não oligúrica e preencher critério de creatinina.'
          ],
          'refs': [
            'kdigo',
            'aki'
          ]
        },
        {
          'id': 'r1q4',
          'q': 'O laudo brasileiro informa ureia e creatinina. Qual erro deve ser evitado?',
          'o': [
            'Comparar os valores anteriores',
            'Ler as unidades',
            'Avaliar sangramento e catabolismo',
            'Usar ureia como se fosse BUN numa razão'
          ],
          'a': 3,
          'why': 'Comparar os valores anteriores: A comparação temporal é essencial. Ler as unidades: Unidades fazem parte da interpretação. Avaliar sangramento e catabolismo: Essas condições podem alterar a produção de ureia. Usar ureia como se fosse BUN numa razão: BUN mede nitrogênio ureico; substituir o analito altera a razão. Não usamos um ponto de corte universal neste bloco.',
          'explanations': [
            'A comparação temporal é essencial.',
            'Unidades fazem parte da interpretação.',
            'Essas condições podem alterar a produção de ureia.',
            'BUN mede nitrogênio ureico; substituir o analito altera a razão. Não usamos um ponto de corte universal neste bloco.'
          ],
          'refs': [
            'kdigo'
          ]
        },
        {
          'id': 'r1q5',
          'q': 'Adulto tem diurese de 0,4 mL/kg/h durante 8 horas. Qual afirmação é correta?',
          'o': [
            'Há critério urinário de LRA, após conferir a mensuração',
            'A diurese nunca faz parte da definição',
            'É necessário aguardar 3 meses',
            'É obrigatório haver também aumento de creatinina'
          ],
          'a': 0,
          'why': 'Há critério urinário de LRA, após conferir a mensuração: O valor é menor que 0,5 por mais de 6 horas, conforme NG148. A diurese nunca faz parte da definição: O critério urinário é uma alternativa reconhecida. É necessário aguardar 3 meses: O período de cronicidade não se aplica ao reconhecimento de LRA. É obrigatório haver também aumento de creatinina: Os critérios são alternativos; a creatinina pode atrasar.',
          'explanations': [
            'O valor é menor que 0,5 por mais de 6 horas, conforme NG148.',
            'O critério urinário é uma alternativa reconhecida.',
            'O período de cronicidade não se aplica ao reconhecimento de LRA.',
            'Os critérios são alternativos; a creatinina pode atrasar.'
          ],
          'refs': [
            'aki'
          ]
        },
        {
          'id': 'r1q6',
          'q': 'LRA com edema pulmonar refratário ao tratamento clínico. O que orienta a prioridade?',
          'o': [
            'Esperar creatinina atingir um valor fixo',
            'Avaliação imediata para suporte renal pela complicação',
            'Calcular somente uma razão ureia/creatinina',
            'Repetir o exame em 3 meses sem outra ação'
          ],
          'a': 1,
          'why': 'Esperar creatinina atingir um valor fixo: Não existe valor isolado que substitua a avaliação clínica. Avaliação imediata para suporte renal pela complicação: NG148 1.5.8 e 1.5.9 priorizam complicações refratárias e o estado global. Calcular somente uma razão ureia/creatinina: A razão não decide terapia renal substitutiva. Repetir o exame em 3 meses sem outra ação: Adiar avaliação em uma complicação grave é inadequado.',
          'explanations': [
            'Não existe valor isolado que substitua a avaliação clínica.',
            'NG148 1.5.8 e 1.5.9 priorizam complicações refratárias e o estado global.',
            'A razão não decide terapia renal substitutiva.',
            'Adiar avaliação em uma complicação grave é inadequado.'
          ],
          'refs': [
            'aki'
          ]
        }
      ]
    },
    {
      'id': 'renal_m2',
      'layer': 'Cronicidade e risco',
      'title': 'DRC e albuminúria: combine categoria G, categoria A e tempo',
      'summary': 'Classifique sem rotular um resultado isolado e transforme RAC, tendência e causa em uma síntese útil.',
      'goals': [
        'Exigir persistência antes de afirmar DRC.',
        'Classificar G e A sem misturar unidades.',
        'Explicar confirmação da RAC e o alcance do risco combinado.'
      ],
      'pretest': [
        'TFGe de 75 sem outros marcadores basta para DRC?',
        'RAC em mg/g e em mg/mmol usa o mesmo número?',
        'Uma RAC aumentada durante febre deve virar um rótulo permanente?'
      ],
      'sections': [
        {
          'h': 'Do resultado isolado à doença crônica',
          'p': [
            'DRC corresponde a anormalidades de estrutura ou função renal presentes por pelo menos 3 meses, com implicações para a saúde. Pode ser reconhecida por TFGe persistentemente abaixo de 60 mL/min/1,73 m² ou por marcadores de dano renal, mesmo com filtração mais alta. A síntese diagnóstica inclui causa, categoria de filtração e albuminúria.',
            'Uma TFGe baixa recém-descoberta pede exclusão de LRA. Na pessoa sem exame prévio, a NG203 orienta repetir TFGe abaixo de 60 em até 2 semanas para confirmar o achado, considerando variabilidade. Esse intervalo não autoriza aguardar em uma pessoa agudamente doente. Depois é preciso documentar a duração ou evidências confiáveis de cronicidade.'
          ]
        },
        {
          'h': 'Categorias de filtração, com unidade explícita',
          'table': {
            'head': [
              'Categoria G',
              'TFGe em mL/min/1,73 m²',
              'Interpretação'
            ],
            'rows': [
              [
                'G1',
                '≥90',
                'Normal ou alta; só configura DRC se houver marcador persistente de dano.'
              ],
              [
                'G2',
                '60 a 89',
                'Levemente reduzida; sozinha não define DRC.'
              ],
              [
                'G3a',
                '45 a 59',
                'Redução leve a moderada, se crônica.'
              ],
              [
                'G3b',
                '30 a 44',
                'Redução moderada a grave, se crônica.'
              ],
              [
                'G4',
                '15 a 29',
                'Redução grave, se crônica.'
              ],
              [
                'G5',
                '<15',
                'Falência renal; a indicação de suporte depende também da situação clínica.'
              ]
            ]
          },
          'after': 'Categorias conferidas na tabela 2 da síntese KDIGO 2024 publicada em 2025. Um estágio não informa sozinho a causa nem substitui a avaliação de urgência.'
        },
        {
          'h': 'RAC: a barreira glomerular e o denominador',
          'p': [
            'A relação albumina/creatinina urinária, chamada RAC ou ACR, ajusta a concentração de albumina pela de creatinina na mesma amostra. Isso reduz a influência da diluição, mas a produção de creatinina urinária também varia. Albumina urinária não é albumina sérica, e RAC não equivale a proteína total urinária.',
            'Aumento persistente da permeabilidade glomerular pode produzir albuminúria antes de uma queda importante da filtração. Por isso, G e A respondem a perguntas complementares: quanto se estima filtrar e que marcador de dano/risco está presente.'
          ]
        },
        {
          'h': 'Categorias de albuminúria: duas convenções, sem misturar números',
          'table': {
            'head': [
              'Categoria A',
              'RAC em mg/g',
              'RAC em mg/mmol'
            ],
            'rows': [
              [
                'A1',
                '<30',
                '<3'
              ],
              [
                'A2',
                '30 a 300',
                '3 a 30'
              ],
              [
                'A3',
                '>300',
                '>30'
              ]
            ]
          },
          'after': 'Faixas de categoria da tabela 3 da síntese KDIGO e da tabela 1 da NG203. São convenções de classificação, não uma fórmula de conversão exata entre unidades. Confira qual unidade o laudo usa antes de classificar.'
        },
        {
          'h': 'Confirmar não é ignorar',
          'p': [
            'Exercício intenso, doença aguda, infecção urinária, hematúria e contaminação podem alterar a interpretação. Confira coleta e contexto; prefira confirmação em primeira urina da manhã quando indicada. Um resultado elevado pede investigação proporcional à gravidade, não apenas uma nova coleta em prazo indefinido.',
            'Segundo NG203 1.1.12, RAC entre 3 e 70 mg/mmol deve ser confirmada em amostra subsequente da manhã; RAC inicial de 70 mg/mmol ou mais dispensa essa repetição confirmatória específica. Essa exceção não demonstra cronicidade automaticamente, não elimina reavaliação clínica e não deve ser aplicada a um laudo em mg/g.'
          ]
        },
        {
          'h': 'Laudo resolvido: a TFGe isolada não conta a história inteira',
          'table': {
            'head': [
              'Dado fictício',
              'Resultado',
              'Leitura'
            ],
            'rows': [
              [
                'TFGe em janeiro, maio e agosto',
                '52, 49 e 50 mL/min/1,73 m²',
                'Redução persistente por mais de 3 meses; categoria G3a.'
              ],
              [
                'RAC em duas amostras adequadas',
                '120 e 135 mg/g',
                'Faixa A2 persistente, sem confundir com mg/mmol.'
              ],
              [
                'Contexto',
                'Sem síndrome aguda; causa ainda em investigação',
                'Síntese: DRC G3a A2, etiologia a esclarecer.'
              ]
            ]
          },
          'after': 'A combinação indica risco maior que G3a A1, mas não produz uma probabilidade individual exata. A causa, tendência, comorbidades e preferências orientam o acompanhamento.'
        },
        {
          'h': 'Diferenciais que mudam o próximo passo',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'TFGe G2 e RAC A1, sem outro marcador',
                'O laudo isolado não preenche DRC.',
                'Investigar apenas conforme contexto e fatores de risco; evitar rótulo excessivo.'
              ],
              [
                'TFGe preservada e albuminúria persistente',
                'Pode haver DRC com G1 ou G2.',
                'Confirmar duração e investigar a causa.'
              ],
              [
                'Queda nova da TFGe em quem já tem DRC',
                'Pode haver LRA sobre DRC.',
                'Comparar com a basal e procurar agressão reversível.'
              ],
              [
                'Hematúria com proteinúria e piora aguda',
                'Padrão pode sugerir doença glomerular.',
                'Avaliar gravidade e necessidade de nefrologia; não atribuir tudo a infecção.'
              ]
            ]
          }
        },
        {
          'h': 'Do laudo ao acompanhamento seguro',
          'p': [
            'Documente o que é conhecido, o que é hipótese e o que falta confirmar. Reveja pressão, diabetes quando presente, risco cardiovascular, exposições e tendência da RAC. A frequência de controle e os critérios locais de encaminhamento dependem do risco global e da evolução; este piloto não define uma periodicidade única para todos.',
            'Tratamentos renoprotetores e ajustes de medicamentos dependem de indicação, potássio, estabilidade e contraindicações. Não selecione um fármaco apenas pela categoria G/A. Para posologia e orientação de uso de um medicamento específico, consulte a ficha contextualizada e a fonte correspondente no Manual de prescrição.'
          ]
        }
      ],
      'pitfalls': [
        'Chamar G2 de DRC sem qualquer marcador persistente.',
        'Usar o limite em mg/mmol em um exame em mg/g.',
        'Confundir a repetição precoce para excluir LRA com a comprovação de cronicidade.',
        'Usar a categoria de risco como diagnóstico da causa.'
      ],
      'refs': [
        'kdigo',
        'ckd',
        'aki'
      ],
      'quiz': [
        {
          'id': 'r2q1',
          'q': 'TFGe de 75, RAC de 12 mg/g e nenhum outro marcador persistente. O laudo isolado permite afirmar:',
          'o': [
            'DRC G2 obrigatoriamente',
            'DRC G3a',
            'Não há critério suficiente de DRC nesses dados',
            'Albuminúria A3'
          ],
          'a': 2,
          'why': 'DRC G2 obrigatoriamente: G2 requer marcador de dano persistente para configurar DRC. DRC G3a: G3a corresponde à faixa 45 a 59, se crônica. Não há critério suficiente de DRC nesses dados: TFGe acima de 60 e RAC A1 sem outro marcador não bastam. Albuminúria A3: RAC de 12 mg/g pertence à faixa A1.',
          'explanations': [
            'G2 requer marcador de dano persistente para configurar DRC.',
            'G3a corresponde à faixa 45 a 59, se crônica.',
            'TFGe acima de 60 e RAC A1 sem outro marcador não bastam.',
            'RAC de 12 mg/g pertence à faixa A1.'
          ],
          'refs': [
            'kdigo'
          ]
        },
        {
          'id': 'r2q2',
          'q': 'TFGe de 52, 49 e 50 ao longo de 7 meses, RAC persistente de 120 mg/g. Qual síntese é adequada?',
          'o': [
            'DRC G3a A2, causa a esclarecer',
            'LRA obrigatória',
            'DRC G4 A3',
            'Não há DRC porque a RAC está abaixo de 300'
          ],
          'a': 0,
          'why': 'DRC G3a A2, causa a esclarecer: Há cronicidade e os valores pertencem a G3a e A2. LRA obrigatória: A série estável não demonstra aumento agudo; uma LRA sobreposta depende de novos dados. DRC G4 A3: Os valores não pertencem a essas faixas. Não há DRC porque a RAC está abaixo de 300: A TFGe persistentemente abaixo de 60 já atende ao critério, e A2 também importa.',
          'explanations': [
            'Há cronicidade e os valores pertencem a G3a e A2.',
            'A série estável não demonstra aumento agudo; uma LRA sobreposta depende de novos dados.',
            'Os valores não pertencem a essas faixas.',
            'A TFGe persistentemente abaixo de 60 já atende ao critério, e A2 também importa.'
          ],
          'refs': [
            'kdigo',
            'ckd'
          ]
        },
        {
          'id': 'r2q3',
          'q': 'Pessoa com doença febril apresenta primeira RAC de 9 mg/mmol. Qual conduta interpretativa?',
          'o': [
            'Rotular DRC permanente pela primeira amostra',
            'Reavaliar contexto e confirmar em amostra matinal',
            'Tratar como 9 mg/g',
            'Ignorar porque só A3 importa'
          ],
          'a': 1,
          'why': 'Rotular DRC permanente pela primeira amostra: Não foi demonstrada duração e há fator transitório possível. Reavaliar contexto e confirmar em amostra matinal: A NG203 recomenda confirmação matinal nessa faixa, com avaliação clínica. Tratar como 9 mg/g: Unidades diferentes não podem ser intercambiadas pelo mesmo número. Ignorar porque só A3 importa: A2 pode ser clinicamente importante e merece avaliação.',
          'explanations': [
            'Não foi demonstrada duração e há fator transitório possível.',
            'A NG203 recomenda confirmação matinal nessa faixa, com avaliação clínica.',
            'Unidades diferentes não podem ser intercambiadas pelo mesmo número.',
            'A2 pode ser clinicamente importante e merece avaliação.'
          ],
          'refs': [
            'ckd'
          ]
        },
        {
          'id': 'r2q4',
          'q': 'RAC inicial de 85 mg/mmol em amostra adequada. Qual afirmação reflete NG203?',
          'o': [
            'Pode ser ignorada',
            'Prova cronicidade por si só',
            'É A1',
            'Dispensa a repetição confirmatória específica, sem dispensar avaliação'
          ],
          'a': 3,
          'why': 'Pode ser ignorada: É um achado relevante, não normal. Prova cronicidade por si só: Uma amostra não demonstra duração de 3 meses. É A1: A faixa é A3 em mg/mmol. Dispensa a repetição confirmatória específica, sem dispensar avaliação: A recomendação 1.1.12 dispensa essa confirmação quando RAC é pelo menos 70 mg/mmol, mas não toda investigação.',
          'explanations': [
            'É um achado relevante, não normal.',
            'Uma amostra não demonstra duração de 3 meses.',
            'A faixa é A3 em mg/mmol.',
            'A recomendação 1.1.12 dispensa essa confirmação quando RAC é pelo menos 70 mg/mmol, mas não toda investigação.'
          ],
          'refs': [
            'ckd'
          ]
        },
        {
          'id': 'r2q5',
          'q': 'TFGe de 58 aparece pela primeira vez em adulto assintomático, sem exame anterior. Qual leitura é melhor?',
          'o': [
            'Já existe DRC G3a confirmada',
            'Aguardar um ano sem controle',
            'Excluir causa aguda e repetir em até 2 semanas, conforme contexto',
            'A idade sozinha define a conduta'
          ],
          'a': 2,
          'why': 'Já existe DRC G3a confirmada: Ainda falta estabelecer persistência ou evidência de cronicidade. Aguardar um ano sem controle: Uma alteração nova precisa de avaliação antes disso. Excluir causa aguda e repetir em até 2 semanas, conforme contexto: NG203 1.1.8 recomenda confirmação precoce; doença aguda exige avaliação mais rápida. A idade sozinha define a conduta: A avaliação considera risco, causa e evolução, não só idade.',
          'explanations': [
            'Ainda falta estabelecer persistência ou evidência de cronicidade.',
            'Uma alteração nova precisa de avaliação antes disso.',
            'NG203 1.1.8 recomenda confirmação precoce; doença aguda exige avaliação mais rápida.',
            'A avaliação considera risco, causa e evolução, não só idade.'
          ],
          'refs': [
            'ckd',
            'aki'
          ]
        },
        {
          'id': 'r2q6',
          'q': 'Pessoa com DRC estável tem súbita elevação de creatinina e redução da diurese. Qual hipótese deve ser considerada?',
          'o': [
            'LRA sobre DRC',
            'Progressão crônica inevitável, sem causa reversível',
            'A TFGe automática exclui urgência',
            'A RAC isolada define a dose de todos os medicamentos'
          ],
          'a': 0,
          'why': 'LRA sobre DRC: A mudança aguda exige avaliação de agressão sobre a doença prévia. Progressão crônica inevitável, sem causa reversível: Atribuir automaticamente à progressão pode perder hipoperfusão, toxicidade ou obstrução. A TFGe automática exclui urgência: TFGe calculada é limitada durante rápida mudança e não avalia todas as complicações. A RAC isolada define a dose de todos os medicamentos: O ajuste depende do fármaco, da estimativa apropriada e da estabilidade clínica.',
          'explanations': [
            'A mudança aguda exige avaliação de agressão sobre a doença prévia.',
            'Atribuir automaticamente à progressão pode perder hipoperfusão, toxicidade ou obstrução.',
            'TFGe calculada é limitada durante rápida mudança e não avalia todas as complicações.',
            'O ajuste depende do fármaco, da estimativa apropriada e da estabilidade clínica.'
          ],
          'refs': [
            'aki',
            'kdigo'
          ]
        }
      ]
    },
    {
      'id': 'renal_m3',
      'layer': 'Urina e integração',
      'title': 'EAS e sedimento: do achado ao mecanismo',
      'summary': 'Integre coleta, fita, microscopia e sintomas para separar contaminação, padrão glomerular, tubular e infecção.',
      'goals': [
        'Ler fita e sedimento como métodos complementares.',
        'Reconhecer padrões que exigem investigação renal ou urológica.',
        'Evitar antibiótico automático por leucocitúria ou bacteriúria isolada.'
      ],
      'pretest': [
        'Sangue positivo na fita sempre significa hemácias intactas no sedimento?',
        'Leucócitos na urina confirmam infecção bacteriana?',
        'Um cilindro isolado identifica com certeza a doença de base?'
      ],
      'sections': [
        {
          'h': 'Qualidade antes de quantidade',
          'p': [
            'Confirme método de coleta, condições de transporte, tempo até processamento, menstruação, instrumentação, sintomas e uso prévio de antimicrobianos. Amostra inadequada pode misturar leucócitos, células e bactérias de outra origem. O comentário do laboratório faz parte do resultado.',
            'Não compare diretamente contagens por campo com contagens por volume. A técnica, a centrifugação e o sistema automatizado alteram o que é reportado. Os intervalos do laboratório e a revisão manual quando necessária valem mais que um limite universal inventado. Em quadro grave, a busca de uma amostra melhor não deve adiar o atendimento.'
          ]
        },
        {
          'h': 'Fita e microscopia respondem a perguntas diferentes',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Reação para sangue',
                'Detecta atividade do grupo heme; pode reagir com hemácias, hemoglobina ou mioglobina.',
                'Correlacione com microscopia e contexto; discrepância não prova rabdomiólise sozinha.'
              ],
              [
                'Proteína na fita',
                'Tem maior sensibilidade para albumina que para algumas outras proteínas.',
                'Quantifique conforme a pergunta clínica; uma fita negativa não substitui RAC quando indicada.'
              ],
              [
                'Esterase leucocitária',
                'Sinal de células inflamatórias.',
                'Inflamação pode ocorrer sem infecção bacteriana.'
              ],
              [
                'Nitrito',
                'Pode apoiar bacteriúria por organismos capazes de produzi-lo.',
                'Resultado negativo não exclui infecção; sintomas, coleta e cultura continuam importantes.'
              ]
            ]
          },
          'after': 'Não usamos a microscopia como etapa obrigatória para confirmar toda fita positiva em rastreamento de DRC: NG203 1.1.16 recomenda investigação da hematúria por fita sem exigir essa confirmação. Aqui, o sedimento é ensinado para caracterizar mecanismos em um contexto clínico, especialmente na LRA.'
        },
        {
          'h': 'O padrão glomerular é uma associação clínica',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Hemácias dismórficas e acantócitos',
                'Favorecem origem glomerular, conforme qualidade e observador.',
                'Integre proteinúria, função renal, pressão e sintomas sistêmicos.'
              ],
              [
                'Cilindros hemáticos',
                'Sugerem fortemente sangramento de origem renal, frequentemente glomerular.',
                'Piora aguda com hematúria e proteinúria pode exigir nefrologia; não são absolutamente exclusivos de uma doença.'
              ],
              [
                'Hemácias isomórficas',
                'Podem ocorrer em sangramento urológico.',
                'Não localizam com certeza nem excluem doença glomerular.'
              ]
            ]
          },
          'after': 'O diagnóstico etiológico pode exigir sorologias, imagem e, em contexto selecionado, biópsia. Não transforme um achado morfológico em indicação automática de imunossupressão.'
        },
        {
          'h': 'O padrão tubular e o intersticial',
          'table': {
            'head': [
              'Achado',
              'O que significa',
              'O que fazer com a informação'
            ],
            'rows': [
              [
                'Células epiteliais tubulares e cilindros granulosos pigmentados',
                'Favorecem lesão tubular no contexto adequado.',
                'Procure isquemia, sepse ou exposição tóxica e acompanhe evolução.'
              ],
              [
                'Leucócitos e cilindros leucocitários',
                'Podem ocorrer em pielonefrite ou nefrite intersticial e em outros processos inflamatórios.',
                'Diferencie pela história, sintomas, exposição e cultura quando indicada.'
              ],
              [
                'Cilindros hialinos',
                'Podem ocorrer em urina concentrada e em situações sem doença renal específica.',
                'Sozinhos não provam necrose tubular nem infecção.'
              ],
              [
                'Cristais',
                'Dependem de pH, concentração, substâncias e conservação da amostra.',
                'Correlacione com cálculo, fármacos e contexto; cristal não equivale automaticamente a cálculo obstrutivo.'
              ]
            ]
          },
          'after': 'A revisão de Gaggar e Raju descreve desempenho variável, dependência do observador e limitações da análise automatizada. Não reproduzimos percentuais de acurácia de estudos selecionados como verdades universais.'
        },
        {
          'h': 'Leucocitúria não é uma prescrição',
          'p': [
            'Uma urina com leucócitos ou bactérias não separa, sozinha, colonização, contaminação e infecção sintomática. Disúria, urgência, febre, dor lombar, instabilidade, gestação, sonda e procedimentos mudam a interpretação. A cultura identifica o organismo e o perfil de sensibilidade quando há indicação, mas não cria uma síndrome clínica ausente.',
            'A NG109 orienta que bacteriúria assintomática em pessoas não grávidas não deve ser tratada rotineiramente. Gestação e contextos urológicos específicos exigem avaliação própria. Este bloco não extrapola essa regra para todas as populações. O Laboratório de Urocultura e antibiograma aprofunda coleta, contexto, resistência e escolha terapêutica sem simulador.'
          ]
        },
        {
          'h': 'Laudo resolvido: sangue e proteína com piora renal',
          'table': {
            'head': [
              'Dado fictício',
              'Resultado',
              'Raciocínio'
            ],
            'rows': [
              [
                'Creatinina',
                '0,9 para 1,8 mg/dL em 5 dias',
                'Há mudança aguda importante.'
              ],
              [
                'Fita e sedimento',
                'Sangue, proteína e cilindros hemáticos',
                'Padrão sugere processo renal, frequentemente glomerular.'
              ],
              [
                'História',
                'Sem sintomas urinários baixos; edema novo',
                'Não basta chamar de cistite; avaliar pressão, volemia, potássio e doença sistêmica.'
              ]
            ]
          },
          'after': 'A NG148 1.4.3 orienta pensar em nefrite aguda e encaminhamento à nefrologia quando LRA sem causa evidente se associa a hematúria e proteinúria, sem ITU ou trauma por sonda. O sedimento reforça o mecanismo, mas a etiologia continua em investigação.'
        },
        {
          'h': 'Não perca obstrução nem gravidade',
          'p': [
            'Na LRA com causa não identificada ou risco de obstrução, NG148 1.4.6 recomenda ultrassom urgente, em até 24 horas da avaliação. Se houver suspeita de rim infectado e obstruído, a recomendação 1.4.5 é ultrassom imediato, em até 6 horas. São prazos do fluxo NICE, não autorização para esperar diante de instabilidade.',
            'Obstrução de rim único, obstrução bilateral e complicações da LRA pedem avaliação imediata. Febre com obstrução pode exigir controle urgente do foco. Antibiótico isolado não resolve a obstrução; a escolha, posologia, via e ajuste renal dependem da síndrome e da fonte específica no módulo de urocultura e no Manual de prescrição.'
          ]
        },
        {
          'h': 'Como apresentar a interpretação em uma prova prática',
          'list': [
            'Valido amostra, unidade e história, e digo o que pode ter interferido.',
            'Descrevo o padrão: fita, células, cilindros e quantificação de proteína quando indicada.',
            'Integro a função renal basal e atual e verifico sinais de urgência.',
            'Apresento duas hipóteses e os dados a favor e contra, sem chamar associação de confirmação.',
            'Proponho a próxima investigação e o grau de prioridade; declaro o que ainda falta saber.'
          ],
          'after': 'Modelo de fala: Há LRA com sedimento ativo e proteinúria, favorecendo mecanismo parenquimatoso. Preciso avaliar gravidade e causa, com apoio da nefrologia conforme o quadro. Não há base para escolher antibiótico apenas pela leucocitúria.'
        }
      ],
      'pitfalls': [
        'Tratar a urina e esquecer os sintomas.',
        'Usar cilindros leucocitários como prova exclusiva de pielonefrite.',
        'Chamar uma fita positiva para sangue de rabdomiólise sem contexto.',
        'Esperar a cultura para avaliar um rim infectado e obstruído.'
      ],
      'refs': [
        'sed',
        'pre',
        'aki',
        'ckd',
        'itu'
      ],
      'quiz': [
        {
          'id': 'r3q1',
          'q': 'Urina escura após lesão muscular, fita para sangue positiva e poucas hemácias. O que é adequado?',
          'o': [
            'Confirmar automaticamente glomerulonefrite',
            'Considerar pigmento heme e correlacionar com história e exames',
            'Excluir lesão renal pela baixa contagem de hemácias',
            'Prescrever antibiótico pela cor'
          ],
          'a': 1,
          'why': 'Confirmar automaticamente glomerulonefrite: A discrepância não estabelece origem glomerular. Considerar pigmento heme e correlacionar com história e exames: Mioglobina ou hemoglobina podem reagir na fita; são hipóteses que exigem correlação e avaliação de função renal e eletrólitos. Excluir lesão renal pela baixa contagem de hemácias: Poucas hemácias não excluem dano renal nem pigmentúria. Prescrever antibiótico pela cor: A cor não demonstra infecção bacteriana.',
          'explanations': [
            'A discrepância não estabelece origem glomerular.',
            'Mioglobina ou hemoglobina podem reagir na fita; são hipóteses que exigem correlação e avaliação de função renal e eletrólitos.',
            'Poucas hemácias não excluem dano renal nem pigmentúria.',
            'A cor não demonstra infecção bacteriana.'
          ],
          'refs': [
            'sed',
            'pre'
          ]
        },
        {
          'id': 'r3q2',
          'q': 'LRA, proteinúria e cilindros hemáticos, sem ITU ou trauma por sonda. Qual prioridade?',
          'o': [
            'Rotular cistite simples',
            'Ignorar os cilindros',
            'Avaliar possível nefrite e necessidade de nefrologia',
            'Iniciar imunossupressão só pelo EAS'
          ],
          'a': 2,
          'why': 'Rotular cistite simples: O padrão não se explica automaticamente por infecção baixa. Ignorar os cilindros: O conjunto pode revelar doença renal relevante. Avaliar possível nefrite e necessidade de nefrologia: É compatível com NG148 1.4.3, integrando gravidade e investigação etiológica. Iniciar imunossupressão só pelo EAS: A morfologia não define sozinha causa nem segurança de imunossupressão.',
          'explanations': [
            'O padrão não se explica automaticamente por infecção baixa.',
            'O conjunto pode revelar doença renal relevante.',
            'É compatível com NG148 1.4.3, integrando gravidade e investigação etiológica.',
            'A morfologia não define sozinha causa nem segurança de imunossupressão.'
          ],
          'refs': [
            'aki',
            'sed'
          ]
        },
        {
          'id': 'r3q3',
          'q': 'Cilindros leucocitários estão presentes. Qual interpretação evita excesso de certeza?',
          'o': [
            'Provam exclusivamente pielonefrite',
            'Podem acompanhar infecção ou inflamação intersticial',
            'Excluem qualquer doença renal',
            'Definem o antibiótico e a dose'
          ],
          'a': 1,
          'why': 'Provam exclusivamente pielonefrite: Também podem ocorrer em nefrite intersticial e outros processos. Podem acompanhar infecção ou inflamação intersticial: É preciso integrar sintomas, exposições, cultura quando indicada e função renal. Excluem qualquer doença renal: São formados nos túbulos e exigem correlação renal. Definem o antibiótico e a dose: Não identificam organismo, sensibilidade nem ajuste de dose.',
          'explanations': [
            'Também podem ocorrer em nefrite intersticial e outros processos.',
            'É preciso integrar sintomas, exposições, cultura quando indicada e função renal.',
            'São formados nos túbulos e exigem correlação renal.',
            'Não identificam organismo, sensibilidade nem ajuste de dose.'
          ],
          'refs': [
            'sed'
          ]
        },
        {
          'id': 'r3q4',
          'q': 'Pessoa adulta não grávida, sem sintomas urinários, tem leucócitos e bactérias em coleta possivelmente inadequada. Qual atitude é melhor?',
          'o': [
            'Tratar toda bacteriúria',
            'Escolher antibiótico só pelo EAS',
            'Ignorar para sempre qualquer sintoma futuro',
            'Reavaliar coleta e contexto, sem antibiótico automático'
          ],
          'a': 3,
          'why': 'Tratar toda bacteriúria: A NG109 não recomenda tratamento rotineiro de bacteriúria assintomática em não grávidas. Escolher antibiótico só pelo EAS: O EAS não determina síndrome nem suscetibilidade. Ignorar para sempre qualquer sintoma futuro: O seguimento depende de novos sintomas e condições especiais. Reavaliar coleta e contexto, sem antibiótico automático: Diferencie contaminação, colonização e infecção; condições especiais exigem avaliação própria.',
          'explanations': [
            'A NG109 não recomenda tratamento rotineiro de bacteriúria assintomática em não grávidas.',
            'O EAS não determina síndrome nem suscetibilidade.',
            'O seguimento depende de novos sintomas e condições especiais.',
            'Diferencie contaminação, colonização e infecção; condições especiais exigem avaliação própria.'
          ],
          'refs': [
            'itu',
            'sed'
          ]
        },
        {
          'id': 'r3q5',
          'q': 'LRA com suspeita de rim infectado e obstruído. Segundo NG148, a imagem deve ser:',
          'o': [
            'Adiada até a cultura final',
            'Imediata, em até 6 horas da avaliação, sem atrasar suporte',
            'Apenas eletiva em 3 meses',
            'Dispensada porque o antibiótico resolve a obstrução'
          ],
          'a': 1,
          'why': 'Adiada até a cultura final: A espera pode atrasar controle do foco. Imediata, em até 6 horas da avaliação, sem atrasar suporte: Recomendação 1.4.5; instabilidade demanda atendimento imediato. Apenas eletiva em 3 meses: É uma situação potencialmente urgente. Dispensada porque o antibiótico resolve a obstrução: Antimicrobiano não substitui avaliação e alívio da obstrução.',
          'explanations': [
            'A espera pode atrasar controle do foco.',
            'Recomendação 1.4.5; instabilidade demanda atendimento imediato.',
            'É uma situação potencialmente urgente.',
            'Antimicrobiano não substitui avaliação e alívio da obstrução.'
          ],
          'refs': [
            'aki'
          ]
        },
        {
          'id': 'r3q6',
          'q': 'Na LRA após choque, aparecem células tubulares e cilindros granulosos pigmentados. Qual leitura é melhor?',
          'o': [
            'Favorecem lesão tubular no contexto, sem fechar toda a etiologia',
            'Provam cálculo ureteral',
            'São sempre achados normais sem importância',
            'Obrigam antibiótico de amplo espectro'
          ],
          'a': 0,
          'why': 'Favorecem lesão tubular no contexto, sem fechar toda a etiologia: O conjunto apoia mecanismo tubular e deve ser integrado à história e à evolução. Provam cálculo ureteral: Não localizam obstrução nem demonstram cálculo. São sempre achados normais sem importância: No contexto descrito merecem investigação e acompanhamento. Obrigam antibiótico de amplo espectro: Não estabelecem infecção bacteriana nem escolhem tratamento.',
          'explanations': [
            'O conjunto apoia mecanismo tubular e deve ser integrado à história e à evolução.',
            'Não localizam obstrução nem demonstram cálculo.',
            'No contexto descrito merecem investigação e acompanhamento.',
            'Não estabelecem infecção bacteriana nem escolhem tratamento.'
          ],
          'refs': [
            'sed',
            'aki'
          ]
        }
      ]
    }
  ],
  'CASES': [
    {
      'id': 'renal_c1',
      'focus': 'Mudança aguda após perdas',
      'stem': 'Adulto de 44 anos com diarreia e baixa ingestão. Todos os dados são fictícios.',
      'stages': [
        {
          'id': 'renal_c1s1',
          'h': 'Primeiro laudo',
          'text': 'Há exame basal há 4 dias. Não há história renal documentada.',
          'ask': 'Qual interpretação é sustentada?',
          'o': [
            'LRA pelo aumento relativo; avaliar causa e gravidade',
            'DRC G4 comprovada',
            'Nenhuma alteração porque o valor é pequeno'
          ],
          'a': 0,
          'explanations': [
            'A creatinina aumentou 62,5% em 4 dias, preenchendo critério relativo.',
            'Faltam cronicidade e dados compatíveis com essa categoria.',
            'A magnitude relativa e o tempo importam.'
          ],
          'refs': [
            'aki'
          ],
          'hint': 'Compare a função basal e atual, confira a unidade e separe o mecanismo provável do diagnóstico confirmado.',
          'table': {
            'head': [
              'Exame ou dado',
              'Resultado fictício'
            ],
            'rows': [
              [
                'Creatinina basal',
                '0,8 mg/dL'
              ],
              [
                'Creatinina atual',
                '1,3 mg/dL'
              ]
            ]
          }
        },
        {
          'id': 'renal_c1s2',
          'h': 'Novos dados',
          'text': 'Há redução de diurese e sinais de perdas; ainda faltam avaliação completa de volemia e eletrólitos.',
          'ask': 'Qual próximo passo evita um atalho perigoso?',
          'o': [
            'Prescrever volume fixo sem examinar',
            'Avaliar perfusão, congestão, eletrólitos, exposições e evolução',
            'Decidir diálise apenas pela ureia'
          ],
          'a': 1,
          'explanations': [
            'Reposição depende do exame e do risco de congestão; não há volume universal no laudo.',
            'O mecanismo hemodinâmico é plausível, mas exige avaliação e acompanhamento da resposta.',
            'A decisão é clínica e baseada também em complicações refratárias.'
          ],
          'refs': [
            'aki',
            'kdigo'
          ],
          'hint': 'Compare a função basal e atual, confira a unidade e separe o mecanismo provável do diagnóstico confirmado.'
        }
      ],
      'ask': 'Sintetize o mecanismo mais provável, o grau de urgência e os dados que ainda faltam.',
      'answer': [
        'Identifique LRA pelo aumento relativo em 7 dias.',
        'Perdas sugerem hipoperfusão, sem excluir lesão tubular ou outra causa.',
        'Avalie volemia, perfusão, eletrólitos, diurese e exposições antes de uma intervenção.',
        'Não use a TFGe automática nem ureia isolada para decidir dose, volume ou diálise.'
      ]
    },
    {
      'id': 'renal_c2',
      'focus': 'Cronicidade e unidades da RAC',
      'stem': 'Adulto em acompanhamento ambulatorial, sem síndrome aguda.',
      'stages': [
        {
          'id': 'renal_c2s1',
          'h': 'Série de exames',
          'text': 'Os exames são de janeiro, maio e agosto, com unidades compatíveis.',
          'ask': 'Qual síntese corresponde aos dados?',
          'o': [
            'DRC G3a A2, etiologia a esclarecer',
            'LRA demonstrada apenas pela TFGe',
            'DRC G2 A3'
          ],
          'a': 0,
          'explanations': [
            'A redução persiste por mais de 3 meses; 120 mg/g está em A2.',
            'Uma série relativamente estável não mostra critério de mudança aguda.',
            'As duas categorias divergem das faixas apresentadas.'
          ],
          'refs': [
            'kdigo',
            'ckd'
          ],
          'hint': 'Compare a função basal e atual, confira a unidade e separe o mecanismo provável do diagnóstico confirmado.',
          'table': {
            'head': [
              'Exame ou dado',
              'Resultado fictício'
            ],
            'rows': [
              [
                'TFGe',
                '52, 49 e 50 mL/min/1,73 m²'
              ],
              [
                'RAC persistente',
                '120 mg/g'
              ]
            ]
          }
        },
        {
          'id': 'renal_c2s2',
          'h': 'Resultado de outra pessoa',
          'text': 'Um segundo laudo, de outra pessoa com febre recente, informa primeira RAC de 12 mg/mmol.',
          'ask': 'Qual comparação é correta?',
          'o': [
            '12 mg/mmol vale numericamente 12 mg/g',
            'É A2 na unidade informada; confirmar contexto e amostra matinal',
            'Um único resultado comprova DRC'
          ],
          'a': 1,
          'explanations': [
            'Unidades não são intercambiáveis pelo mesmo número.',
            'A faixa de 3 a 30 mg/mmol é A2; NG203 recomenda confirmação nessa faixa.',
            'Falta demonstrar persistência ou evidência de cronicidade.'
          ],
          'refs': [
            'ckd',
            'kdigo'
          ],
          'hint': 'Leia a unidade antes de escolher a categoria A. Confirmação da amostra e cronicidade são perguntas diferentes.'
        }
      ],
      'ask': 'Sintetize o mecanismo mais provável, o grau de urgência e os dados que ainda faltam.',
      'answer': [
        'A série da primeira pessoa é compatível com DRC G3a A2.',
        'A classificação não define a etiologia; investigue história, comorbidades e tendência.',
        'O segundo laudo não deve ser misturado à série da primeira pessoa nem convertido pelo mesmo número.',
        'Uma RAC elevada em contexto febril precisa de interpretação e confirmação apropriadas.'
      ]
    },
    {
      'id': 'renal_c3',
      'focus': 'Sedimento ativo e edema',
      'stem': 'Adulto com edema novo, sem disúria e sem instrumentação urinária.',
      'stages': [
        {
          'id': 'renal_c3s1',
          'h': 'Sangue, proteína e função renal',
          'text': 'O laboratório descreve cilindros hemáticos em amostra adequada.',
          'ask': 'Qual mecanismo merece prioridade?',
          'o': [
            'Cistite simples confirmada',
            'Processo renal, frequentemente glomerular, a investigar',
            'Contaminação certa sem investigação'
          ],
          'a': 1,
          'explanations': [
            'Ausência de sintomas baixos e o conjunto renal tornam esse rótulo insuficiente.',
            'LRA com hematúria e proteinúria sugere nefrite; a etiologia ainda não está definida.',
            'A hipótese de contaminação não explica automaticamente um sedimento ativo e a piora renal.'
          ],
          'refs': [
            'aki',
            'sed'
          ],
          'hint': 'Compare a função basal e atual, confira a unidade e separe o mecanismo provável do diagnóstico confirmado.',
          'table': {
            'head': [
              'Exame ou dado',
              'Resultado fictício'
            ],
            'rows': [
              [
                'Creatinina',
                '0,9 para 1,8 mg/dL em 5 dias'
              ],
              [
                'EAS',
                'Sangue, proteína e cilindros hemáticos'
              ]
            ]
          }
        },
        {
          'id': 'renal_c3s2',
          'h': 'Diferencial e prioridade',
          'text': 'Há pressão elevada e edema. Ainda faltam potássio, avaliação de congestão e investigação sistêmica.',
          'ask': 'Como avançar?',
          'o': [
            'Escolher imunossupressão apenas pelo cilindro',
            'Esperar meses porque a creatinina não é muito alta',
            'Avaliar gravidade e nefrologia, com investigação etiológica'
          ],
          'a': 2,
          'explanations': [
            'O cilindro sugere mecanismo, mas não define causa nem segurança do tratamento.',
            'Piora aguda com sedimento ativo exige avaliação em tempo oportuno.',
            'NG148 1.4.3 apoia considerar nefrite e encaminhamento; urgência depende das complicações.'
          ],
          'refs': [
            'aki',
            'sed'
          ],
          'hint': 'O que o sedimento sugere? O que ele ainda não prova? Que complicações exigem avaliação imediata?'
        }
      ],
      'ask': 'Sintetize o mecanismo mais provável, o grau de urgência e os dados que ainda faltam.',
      'answer': [
        'Há mudança aguda da creatinina e sedimento ativo.',
        'O padrão favorece mecanismo parenquimatoso, frequentemente glomerular.',
        'Avalie pressão, volemia, eletrólitos e manifestações sistêmicas; considere nefrologia conforme gravidade.',
        'Não transforme o EAS em prescrição automática de antibiótico ou imunossupressor.'
      ]
    },
    {
      'id': 'renal_c4',
      'focus': 'Inflamação urinária sem síndrome infecciosa',
      'stem': 'Adulta não grávida, sem disúria, febre ou dor lombar, fez EAS sem indicação clínica clara.',
      'stages': [
        {
          'id': 'renal_c4s1',
          'h': 'Amostra questionável',
          'text': 'Há leucócitos, bactérias e comentário de possível contaminação.',
          'ask': 'Qual conclusão é segura?',
          'o': [
            'Infecção que sempre exige antibiótico',
            'O EAS sozinho não distingue contaminação e bacteriúria de infecção sintomática',
            'O nitrito decide toda a avaliação'
          ],
          'a': 1,
          'explanations': [
            'A ausência de síndrome e a coleta inadequada impedem essa conclusão.',
            'Reveja indicação, coleta e condições especiais; não prescreva pela urina isolada.',
            'Mesmo um teste de apoio não substitui história nem condições da amostra.'
          ],
          'refs': [
            'itu',
            'sed'
          ],
          'hint': 'Há sintomas? A amostra é confiável? A pessoa pertence a um grupo com orientação específica?'
        },
        {
          'id': 'renal_c4s2',
          'h': 'E se a história mudar?',
          'text': 'Em outra situação, aparecem febre e dor lombar. A função renal também se altera.',
          'ask': 'Qual próximo raciocínio é adequado?',
          'o': [
            'Manter o rótulo de colonização sem reavaliar',
            'Reavaliar síndrome, gravidade, cultura quando indicada e função renal',
            'Escolher qualquer fármaco apenas pelo nome de bactéria'
          ],
          'a': 1,
          'explanations': [
            'Uma nova síndrome muda a probabilidade e a prioridade.',
            'Sintomas sistêmicos e piora renal exigem avaliação; a decisão terapêutica é contextual.',
            'Local da infecção, suscetibilidade, via e ajuste renal importam.'
          ],
          'refs': [
            'aki',
            'itu'
          ],
          'hint': 'A segunda etapa muda o contexto clínico. Não aplique uma conclusão da etapa anterior a uma situação diferente.'
        }
      ],
      'ask': 'Sintetize o mecanismo mais provável, o grau de urgência e os dados que ainda faltam.',
      'answer': [
        'Leucocitúria e bacteriúria não são sinônimos de ITU sintomática.',
        'Bacteriúria assintomática em não grávidas não é tratada rotineiramente; condições específicas requerem orientação própria.',
        'Uma nova síndrome com febre e dor lombar exige reavaliação, não repetição automática da conclusão anterior.',
        'Aprofunde cultura, suscetibilidade e posologia no Laboratório de Urocultura, sem simulador.'
      ]
    },
    {
      'id': 'renal_c5',
      'focus': 'Obstrução e urgência',
      'stem': 'Adulto com rim único conhecido, redução importante de diurese e desconforto lombar.',
      'stages': [
        {
          'id': 'renal_c5s1',
          'h': 'A história muda a prioridade',
          'text': 'A creatinina subiu em relação à basal e há suspeita de obstrução.',
          'ask': 'O que precisa ser excluído rapidamente?',
          'o': [
            'Obstrução em rim único, com avaliação imediata',
            'Somente DRC estável',
            'Uma alteração irrelevante até a cultura ficar pronta'
          ],
          'a': 0,
          'explanations': [
            'A NG148 1.5.1 orienta encaminhamento imediato nesse contexto obstrutivo.',
            'A mudança aguda e a história não permitem esse rótulo tranquilizador.',
            'Esperar cultura pode atrasar alívio de uma obstrução relevante.'
          ],
          'refs': [
            'aki'
          ],
          'hint': 'Rim único mais obstrução possível deixa pouca margem para perda adicional de função.'
        },
        {
          'id': 'renal_c5s2',
          'h': 'Surge febre',
          'text': 'Agora há suspeita de rim infectado e obstruído.',
          'ask': 'Qual atitude está alinhada à NG148?',
          'o': [
            'Antibiótico isolado e retorno eletivo',
            'Aguardar 24 horas para decidir se precisa de qualquer avaliação',
            'Suporte e avaliação imediatos; ultrassom em até 6 horas no fluxo NICE'
          ],
          'a': 2,
          'explanations': [
            'Antibiótico não remove o obstáculo nem substitui controle do foco.',
            'A recomendação para suspeita de pionefrose é mais urgente; instabilidade exige ação imediata.',
            'NG148 1.4.5 orienta imagem imediata, em até 6 horas; atendimento não deve aguardar o prazo máximo.'
          ],
          'refs': [
            'aki'
          ],
          'hint': 'Diferencie a janela de imagem para LRA sem causa ou risco de obstrução da suspeita de infecção com obstrução.'
        }
      ],
      'ask': 'Sintetize o mecanismo mais provável, o grau de urgência e os dados que ainda faltam.',
      'answer': [
        'Piora aguda em rim único com suspeita de obstrução é prioridade.',
        'Infecção associada à obstrução pode exigir controle urgente do foco e suporte.',
        'NG148 distingue ultrassom em até 24 horas para LRA sem causa ou risco obstrutivo e em até 6 horas quando há suspeita de rim infectado e obstruído.',
        'A gravidade clínica pode exigir ação imediata; esses prazos não autorizam esperar.'
      ]
    }
  ]
};

/* Revisões editoriais de dezembro de 2026. As versões anteriores são preservadas. */
window.MASTER_LAB_RENAL_REVISIONS = {
  "eq_c1s1": {
    "ask": "Como interpretar a variação do sódio ao planejar as próximas horas?",
    "o": [
      "Subiu 6 mmol/L e já alcançou a meta usual do grupo, exigindo reavaliar o ritmo.",
      "Subiu 6 mmol/L e ainda está abaixo da meta mínima de aumento, justificando manter o ritmo.",
      "Subiu 6 mmol/L e já excedeu o limite diário do grupo, confirmando sobrecorreção."
    ],
    "a": 0,
    "explanations": [
      "A desnutrição confere alto risco de desmielinização. Uma subida de 4 a 6 mmol/L é a meta usual no grupo, e a tendência deve ser acompanhada de perto.",
      "O limite de 8 mmol/L em 24 horas não serve como meta mínima. Manter a trajetória pode ultrapassá-lo.",
      "Seis mmol/L já é suficiente como objetivo inicial, mas ainda não excede o limite de 8 mmol/L em 24 horas sugerido para alto risco."
    ],
    "why": "A variação é 114 − 108 = 6 mmol/L. Reavalie as medidas que elevam o sódio e observe sódio e diurese para prevenir sobrecorreção.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10843202/"
  },
  "eq_c3s2": {
    "ask": "Que mecanismo deve orientar a monitorização depois da queda inicial?",
    "o": [
      "A insulina aumentou a eliminação renal, então o risco principal agora é perda adicional de potássio.",
      "A insulina redistribuiu o potássio, então basta acompanhar o potássio e espaçar a glicemia.",
      "A insulina redistribuiu o potássio, então é preciso avaliar eliminação e acompanhar possível rebote."
    ],
    "a": 2,
    "explanations": [
      "A ação aguda da insulina é aumentar a entrada de potássio nas células. A excreção continua limitada pela lesão renal aguda.",
      "O efeito redistributivo pode ser transitório e a insulina pode causar hipoglicemia. A queda do potássio não autoriza espaçar a glicemia imediatamente.",
      "À medida que a ação redistributiva diminui, o potássio sérico pode voltar a subir. Siga monitorando potássio e glicose e avalie meios de eliminação conforme gravidade."
    ],
    "why": "A redistribuição compra tempo. A lesão renal limita a excreção, a hipercalemia pode recorrer e a insulina também pode causar hipoglicemia.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/6-summary-of-clinical-practice-guideline-for-hyperkalaemia/6-2-section-ii-hospital/"
  },
  "eq_c4s1": {
    "ask": "Qual hipótese melhor explica a resposta incompleta à reposição?",
    "o": [
      "Deficiência de magnésio e perdas renais de potássio ligadas ao diurético.",
      "Deficiência de magnésio e retenção de potássio pelos rins induzida pelo diurético.",
      "Redistribuição do potássio e menor excreção renal causada pelo magnésio baixo."
    ],
    "a": 0,
    "explanations": [
      "Magnésio baixo favorece perda renal de potássio. O diurético também pode sustentar perdas, por isso é preciso reavaliar ambos.",
      "A deficiência de magnésio pode contribuir, mas retenção de potássio não explica bem a persistência da hipocalemia neste cenário.",
      "Magnésio baixo tende a facilitar a secreção renal de potássio, em vez de reduzir sua excreção."
    ],
    "why": "Na hipocalemia refratária, avalie magnésio, diurese, função renal e perdas em curso. A correção do potássio pode ser difícil enquanto persistir a deficiência de magnésio.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5881435/"
  },
  "eq_c4s2": {
    "ask": "Qual resultado combina a conversão correta com a finalidade do exercício?",
    "o": [
      "250 mL/h como resultado aritmético, com adequação clínica a verificar separadamente.",
      "25 mL/h como resultado aritmético, com adequação clínica a verificar separadamente.",
      "250 mL/h como resultado aritmético suficiente para confirmar a taxa clínica de infusão."
    ],
    "a": 0,
    "explanations": [
      "10 mEq/h ÷ 40 mEq/L = 0,25 L/h. A concentração final e a via, o volume e o protocolo continuam sujeitos a conferência.",
      "Com a concentração informada, 25 mL/h fornecem 1 mEq/h. Falta um fator de 10 na conversão.",
      "O valor numérico está correto, mas não valida a vazão para um paciente. Avalie volume, acesso, função renal e monitorização."
    ],
    "why": "Na divisão, mEq se cancela e sobra L/h. Converter para mL/h finaliza a aritmética, sem definir a prescrição.",
    "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8367a2ae-dfd9-4515-838c-529920291ca0"
  },
  "eq_c5s1": {
    "ask": "O que explica melhor a diferença entre as duas medidas de cálcio?",
    "o": [
      "O cálcio total reduzido mostra queda da fração ionizada apesar do valor direto normal.",
      "A albumina baixa pode reduzir a fração ligada, mantendo o ionizado dentro do intervalo.",
      "A albumina baixa pode reduzir o cálcio total ao aumentar a quantidade de cálcio ligado."
    ],
    "a": 1,
    "explanations": [
      "O cálcio total inclui frações distintas. O valor direto de ionizado informa a fração livre nas condições da coleta.",
      "Menos albumina pode significar menos cálcio ligado. Avalie o ionizado junto ao pH e aos sintomas.",
      "Albumina baixa reduz a disponibilidade de locais de ligação. A hipótese de aumento da fração ligada não explica o total baixo."
    ],
    "why": "A concentração total inclui cálcio ligado e livre. Cálcio total baixo e ionizado normal podem coexistir na hipoalbuminemia.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/42479742/"
  },
  "eq_c6s1": {
    "ask": "Qual alternativa reúne o ânion gap (AG), a correção pela albumina e a comparação da PaCO₂ com a fórmula de Winter?",
    "o": [
      "AG 24, AG corrigido 29 e PaCO₂ acima do intervalo previsto.",
      "AG 24, AG corrigido 19 e PaCO₂ dentro do intervalo previsto.",
      "AG 12, AG corrigido 17 e PaCO₂ abaixo do intervalo previsto."
    ],
    "a": 0,
    "explanations": [
      "AG = 140 − 104 − 12 = 24. Corrigindo a albumina de 2 g/dL, soma-se 5. A PaCO₂ esperada é de 24 a 28 mmHg, abaixo dos 40 medidos.",
      "A baixa albumina exige adicionar, não subtrair, 5 do valor calculado. A PaCO₂ medida também excede a esperada.",
      "Do sódio subtraem-se cloreto e bicarbonato, o que resulta em 24. A PaCO₂ de 40 mmHg está acima da previsão."
    ],
    "why": "O ânion gap corrigido está elevado. A PaCO₂ acima de 1,5 × 12 + 8 ± 2 mmHg indica componente de acidose respiratória junto à acidose metabólica.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6695455/"
  },
  "eq_c6s2": {
    "ask": "Que uso do lactato é mais apropriado agora?",
    "o": [
      "Usar a concentração para inferir hipovolemia e definir a quantidade inicial de fluido.",
      "Interpretar a concentração com perfusão, causas prováveis e tendência após a avaliação.",
      "Usar a concentração para atribuir a acidose à sepse e confirmar o mecanismo do choque."
    ],
    "a": 1,
    "explanations": [
      "Uma elevação pode acompanhar hipovolemia. O valor isolado não demonstra esse mecanismo nem define o volume de reposição.",
      "Exame de perfusão, história, fármacos e função orgânica ajudam a interpretar produção e depuração. A tendência agrega informação.",
      "Lactato elevado pode aparecer na sepse e em outros quadros. A concentração não confirma infecção nem identifica sozinha o mecanismo de choque."
    ],
    "why": "O lactato é um dado de gravidade e evolução. É preciso interpretar por que está alto e observar a resposta clínica, sem confundir o marcador com o diagnóstico.",
    "sourceUrl": "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"
  },
  "eq1q1": {
    "q": "Paciente com insuficiência cardíaca descompensada tem edema, congestão, sódio de 127 mmol/L e osmolalidade sérica baixa. Quais mudanças no conteúdo corporal de água e sódio explicam melhor o achado?",
    "o": [
      "Água corporal aumentada, com sódio corporal total reduzido.",
      "Água e sódio corporais aumentados, com ganho proporcionalmente maior de água.",
      "Água corporal reduzida, com perda proporcionalmente maior de sódio.",
      "Água e sódio corporais aumentados, com ganho proporcionalmente maior de sódio."
    ],
    "a": 1,
    "explanations": [
      "A retenção de água pode baixar a concentração, mas a insuficiência cardíaca congestiva também costuma reter sódio.",
      "A retenção de ambos favorece edema, e o ganho relativo maior de água reduz a concentração de sódio.",
      "Perder mais sódio que água pode gerar hiponatremia hipovolêmica. Edema e congestão favorecem outro padrão.",
      "Um ganho proporcionalmente maior de sódio tenderia a aumentar sua concentração, em vez de reduzi-la."
    ],
    "why": "Sódio sérico é uma concentração. Na hiponatremia congestiva, a água corporal aumenta proporcionalmente mais que o sódio corporal, apesar da retenção de ambos.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5407738/"
  },
  "eq1q2": {
    "q": "Pessoa desnutrida internada com hiponatremia crônica grave melhorou dos sintomas iniciais. O sódio passou de 108 para 114 mmol/L em 12 horas. Qual interpretação orienta a próxima etapa?",
    "o": [
      "Como o sódio ainda está abaixo de 120, manter a velocidade de correção nas próximas 12 horas.",
      "Como não atingiu 8 mmol/L de aumento, acelerar a correção para chegar à meta em 12 horas.",
      "Como a subida já foi de 6 mmol/L, reavaliar a correção e acompanhar sódio e diurese de perto.",
      "Como a subida já foi de 6 mmol/L, tratar como sobrecorreção confirmada e reduzir o sódio imediatamente."
    ],
    "a": 2,
    "explanations": [
      "A segurança depende da variação acumulada e dos fatores de risco. A concentração absoluta ainda baixa não autoriza manter o mesmo ritmo.",
      "Em pacientes de alto risco, 8 mmol/L em 24 horas é um limite e não uma meta mínima.",
      "A subida já alcançou a faixa usual de 4 a 6 mmol/L para alto risco. Reavaliar a correção e a diurese ajuda a prevenir ultrapassar o limite.",
      "Uma subida de 6 mmol/L pode estar dentro da meta em alto risco. A decisão de reduzir o sódio depende do limite, da trajetória e da evolução clínica."
    ],
    "why": "Em hiponatremia crônica com alto risco de desmielinização osmótica, vise uma correção inicial modesta e monitore de perto. Diurese aquosa pode acelerar a subida mesmo depois de ajustar a infusão.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10843202/"
  },
  "eq1q3": {
    "q": "As recomendações americana e europeia compiladas no módulo usam NaCl a 3% para sintomas graves de hiponatremia. Como interpretar os bolus iniciais de 100 e 150 mL?",
    "o": [
      "São volumes iniciais de protocolos diferentes, com reavaliação para eventual repetição.",
      "São volumes consecutivos de um protocolo único, com reavaliação após o segundo.",
      "São volumes definidos pelo sódio basal, com 150 mL reservado aos valores mais baixos.",
      "São volumes definidos pela cronicidade, com 100 mL reservado aos quadros agudos."
    ],
    "a": 0,
    "explanations": [
      "A recomendação americana usa bolus inicial de 100 mL e a europeia, de 150 mL. A equipe segue o protocolo escolhido e reavalia a resposta.",
      "Os volumes iniciais pertencem a esquemas distintos. Somá-los de rotina aumenta a oferta e pode acelerar demais a correção.",
      "O valor absoluto de sódio não seleciona o volume entre dois protocolos diferentes. Sintomas e resposta ajudam a guiar o manejo.",
      "A hiponatremia crônica muda o risco de sobrecorreção, mas não é o critério que explica a diferença entre esses bolus."
    ],
    "why": "Os bolus são alternativas de documentos distintos. Reavalie sintomas e sódio após tratamento inicial e siga o protocolo escolhido para decidir repetição.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC5407738/"
  },
  "eq1q4": {
    "q": "Em um cálculo didático, a água corporal total é de 36 L e o sódio é de 154 mmol/L. Qual é o déficit de água estimado para um sódio de referência de 140 mmol/L, antes de incluir perdas em curso?",
    "o": [
      "0,36 L.",
      "3,27 L.",
      "39,6 L.",
      "3,60 L."
    ],
    "a": 3,
    "explanations": [
      "Como 154/140 − 1 é 0,10, o produto por 36 L é 3,60 L e não 0,36 L.",
      "Esse valor resulta de usar 154 no denominador da variação relativa. A fórmula de déficit usa a concentração de referência de 140.",
      "39,6 L é a água total após acrescentar o déficit calculado. A questão pede o volume faltante.",
      "Déficit = 36 × (154/140 − 1) = 36 × 0,10 = 3,60 L."
    ],
    "why": "O cálculo estima um déficit estático. Na prática, perdas contínuas, estado circulatório e evolução do sódio influenciam o plano de reposição.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10175862/"
  },
  "eq2q4": {
    "q": "Em cálculo didático, uma solução final contém 40 mEq de potássio por litro. Qual vazão corresponde aritmeticamente a 10 mEq/h, sem avaliar a adequação clínica?",
    "o": [
      "25 mL/h.",
      "250 mL/h.",
      "400 mL/h.",
      "4.000 mL/h."
    ],
    "a": 1,
    "explanations": [
      "A 25 mL/h, a solução forneceria 1 mEq/h, um décimo do valor do exercício.",
      "10 mEq/h ÷ 40 mEq/L = 0,25 L/h, ou 250 mL/h.",
      "A 400 mL/h, a solução forneceria 16 mEq/h.",
      "A razão é dose por hora dividida por concentração. Invertê-la não produz a vazão correta."
    ],
    "why": "Converta dose por tempo em volume por tempo dividindo pela concentração final. Verificar o cálculo não dispensa conferir a apresentação, o acesso, o volume e a monitorização antes de prescrever.",
    "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=8367a2ae-dfd9-4515-838c-529920291ca0"
  },
  "eq2q6": {
    "q": "Adulto com cetoacidose diabética inicia hidratação e monitorização. O potássio antes da insulina é de 3,0 mmol/L. Qual sequência está de acordo com o consenso de 2024?",
    "o": [
      "Começar insulina e reposição de potássio ao mesmo tempo.",
      "Começar insulina em taxa reduzida e repor potássio após a primeira reavaliação.",
      "Repor potássio e iniciar insulina após o valor superar 3,5 mmol/L.",
      "Repor potássio e iniciar insulina assim que o ECG estiver sem alterações."
    ],
    "a": 2,
    "explanations": [
      "A insulina pode baixar ainda mais o potássio antes de a reposição corrigir a hipocalemia.",
      "Uma taxa reduzida ainda favorece a entrada celular de potássio. A reposição deve começar antes.",
      "O consenso orienta repor quando o valor inicial é inferior a 3,5 mmol/L e aguardar que ultrapasse esse limiar antes da insulina.",
      "Um ECG normal não exclui risco de arritmia se a insulina acentuar a hipocalemia."
    ],
    "why": "Potássio inicial de 3,0 mmol/L altera a ordem da terapia. A insulina desloca potássio para dentro das células e pode agravar a hipocalemia.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "eq3q1": {
    "q": "Pessoa com albumina baixa tem cálcio total abaixo da referência, cálcio ionizado medido dentro da referência e pH normal no mesmo momento. Qual interpretação é mais adequada?",
    "o": [
      "O cálcio total baixo estabelece redução da fração livre mesmo com ionizado normal.",
      "A hipoalbuminemia eleva a fração ligada e esconde uma elevação da fração livre.",
      "A menor fração ligada pode reduzir o cálcio total, com cálcio livre ainda normal.",
      "O cálcio total corrigido por albumina deve prevalecer sobre a medida da fração livre."
    ],
    "a": 2,
    "explanations": [
      "O total inclui as frações livre e ligadas. Sua redução não estabelece que a fração livre esteja baixa.",
      "Com menor concentração de albumina, a quantidade de cálcio ligada a ela tende a diminuir.",
      "A albumina carrega parte do cálcio circulante. Sua redução pode baixar o total sem hipocalcemia ionizada.",
      "Fórmulas de correção são estimativas e podem classificar incorretamente o cálcio. Uma medida direta tecnicamente adequada informa melhor a fração livre."
    ],
    "why": "Interprete a discordância separando cálcio total de ionizado. O pH, a qualidade da amostra e os sintomas ajudam a contextualizar a medida.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/42479742/"
  },
  "eq3q3": {
    "q": "Segundo a bula da apresentação de gluconato de cálcio a 100 mg/mL usada no módulo, quanto do sal e quanto de cálcio elementar há em 10 mL?",
    "o": [
      "1.000 mg do sal e 46,5 mg de cálcio elementar.",
      "1.000 mg do sal e 93 mg de cálcio elementar.",
      "1.000 mg do sal e 273 mg de cálcio elementar.",
      "100 mg do sal e 9,3 mg de cálcio elementar."
    ],
    "a": 1,
    "explanations": [
      "A massa do sal está correta. A bula informa 9,3 mg de cálcio elementar por mL, o que dá 93 mg em 10 mL.",
      "Multiplique cada conteúdo por mL por 10 mL. O resultado é 1.000 mg do sal e 93 mg de cálcio elementar.",
      "A quantidade de cálcio elementar depende do sal. Nessa apresentação de gluconato, 10 mL fornecem 93 mg.",
      "Os valores correspondem a 1 mL. O volume solicitado é de 10 mL."
    ],
    "why": "A concentração do sal e o conteúdo de cálcio elementar são informações diferentes da mesma apresentação. Converta ambas pelo volume e confira a bula do produto em uso.",
    "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3cbf6bf7-2415-4435-b3df-41855514a05d"
  },
  "eq3q4": {
    "q": "Durante o tratamento da cetoacidose diabética em adulto, o fosfato cai para 0,8 mmol/L. O paciente está melhorando, sem fraqueza muscular ou comprometimento cardíaco ou respiratório. Qual conduta está de acordo com o consenso de 2024?",
    "o": [
      "Iniciar fosfato intravenoso pelo resultado estar abaixo de 1,0 mmol/L.",
      "Monitorar o fosfato e a evolução clínica, sem reposição intravenosa de rotina.",
      "Iniciar fosfato intravenoso antes de manter a insulina para prevenir nova queda.",
      "Iniciar fosfato de potássio para prevenir acidose residual apesar da melhora."
    ],
    "a": 1,
    "explanations": [
      "O valor deve ser interpretado em conjunto com sintomas e repercussão clínica. Isoladamente, ele não determina reposição nesse contexto.",
      "O consenso não recomenda reposição de rotina durante a cetoacidose. Fraqueza com comprometimento respiratório ou cardíaco muda a avaliação.",
      "A queda isolada nesse patamar não exige interromper a insulina que trata a cetoacidose.",
      "Fosfato não é a medida para prevenir acidose residual. A formulação com potássio também exige avaliar a carga desse eletrólito."
    ],
    "why": "A concentração de fosfato pode cair durante o tratamento. A indicação de reposição depende do quadro clínico, da concentração e da segurança da formulação.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "eq3q5": {
    "q": "A equipe avalia uma prescrição de fosfato de potássio intravenoso. Qual conferência verifica melhor tanto a dose quanto o risco da formulação?",
    "o": [
      "Conferir a dose de fósforo, o volume final e o cálcio sérico, usando a taxa padrão do setor.",
      "Conferir o potássio total, o fósforo sérico e a função renal, sem revisar a mistura proposta.",
      "Conferir fósforo, concentração final e compatibilidade, considerando o potássio separadamente.",
      "Conferir fósforo, carga de potássio, função renal, concentração final e compatibilidade."
    ],
    "a": 3,
    "explanations": [
      "O volume e o cálcio são relevantes. Ainda é preciso contabilizar o potássio junto da função renal e conferir a preparação.",
      "Esses dados orientam risco do paciente, mas não confirmam concentração e compatibilidade da preparação.",
      "Potássio precisa entrar na mesma conferência. O sal escolhido já fornece uma carga que se soma às outras fontes.",
      "A conferência relaciona a quantidade de cada eletrólito, a capacidade de excreção e a compatibilidade da infusão. Cálcio sérico e outros eletrólitos também entram na avaliação clínica."
    ],
    "why": "O fosfato de potássio fornece fósforo e potássio. Além da monitorização dos eletrólitos e da função renal, confira a concentração e a compatibilidade da preparação.",
    "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=41a85cca-c463-4f39-9335-177b04c290a9"
  },
  "eq3q6": {
    "q": "Durante alcalemia aguda, uma pessoa apresenta parestesias. O cálcio total permanece estável, mas o ionizado medido cai. Qual mecanismo explica melhor a diferença?",
    "o": [
      "Menor ligação à albumina com menor fração livre de cálcio.",
      "Maior ligação à albumina com menor fração livre de cálcio.",
      "Maior perda urinária com menor massa total de cálcio circulante.",
      "Menor absorção intestinal com perda aguda da fração livre de cálcio."
    ],
    "a": 1,
    "explanations": [
      "Diminuir a ligação tenderia a aumentar a fração livre. A alcalemia favorece a alteração em sentido contrário.",
      "O pH mais alto favorece a ligação do cálcio à albumina, podendo reduzir o ionizado sem mudar o total.",
      "Perda urinária não explica bem a redistribuição imediata com cálcio total mantido.",
      "Alteração da absorção pode influir nas reservas ao longo do tempo. Ela não é o mecanismo dessa mudança aguda entre as frações."
    ],
    "why": "O cálcio ionizado representa a fração livre. A alcalemia pode alterar seu equilíbrio com a fração ligada, e a possibilidade de sintomas deve ser interpretada com a medida e o contexto.",
    "sourceUrl": "https://www.ncbi.nlm.nih.gov/books/NBK279129/"
  },
  "eq4q5": {
    "q": "Um paciente em avaliação no pronto atendimento tem lactato de 4,1 mmol/L. A causa do quadro ainda está em investigação. Qual interpretação orienta a conduta inicial?",
    "o": [
      "Usar o grau da elevação para identificar hipovolemia como mecanismo predominante.",
      "Usar a elevação para classificar o quadro como sepse antes de avaliar possível foco.",
      "Usar o lactato inicial como meta suficiente para definir o volume de ressuscitação.",
      "Integrar a elevação aos sinais de perfusão, às causas possíveis e a medidas seriadas."
    ],
    "a": 3,
    "explanations": [
      "Hipovolemia é uma possibilidade. Outros mecanismos podem aumentar a produção ou reduzir a depuração, e o exame isolado não distingue essas causas.",
      "Lactato pode apoiar a avaliação de gravidade, mas o diagnóstico de sepse exige considerar infecção e disfunção orgânica.",
      "A necessidade de volume depende também da perfusão, da causa e da resposta a intervenções.",
      "Contexto clínico e tendência do lactato ajudam a orientar a avaliação de perfusão sem atribuir uma etiologia antecipadamente."
    ],
    "why": "Lactato elevado pode ocorrer com hipoperfusão e por outros mecanismos. Examine perfusão, história e evolução, e use medidas seriadas quando pertinentes.",
    "sourceUrl": "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"
  },
  "eq4q6": {
    "q": "A equipe precisa quantificar a PaO₂ e comparar a PaCO₂ medida com a compensação prevista pela fórmula de Winter em acidose metabólica. Qual estratégia de amostragem atende aos dois objetivos?",
    "o": [
      "Usar gasometria venosa periférica para obter os dois valores de pressão parcial.",
      "Usar oximetria para estimar a PaO₂ e gasometria venosa periférica para medir a PaCO₂.",
      "Usar gasometria arterial e registrar condições de coleta e suporte de oxigênio.",
      "Usar a gasometria venosa para prever a PaCO₂ e estimar a PaO₂ pela diferença venosa."
    ],
    "a": 2,
    "explanations": [
      "A amostra venosa pode ajudar a avaliar pH em alguns contextos. Suas pressões parciais não são valores arteriais.",
      "A oximetria mede saturação, não pressão arterial de oxigênio. A PCO₂ venosa também não é a PaCO₂ exigida pela comparação.",
      "Uma amostra arterial fornece PaO₂ e PaCO₂. Conhecer suporte de oxigênio e condições de coleta ajuda a interpretar o resultado.",
      "A PO₂ venosa depende da extração de oxigênio e não pode ser convertida de modo confiável em PaO₂ por diferença fixa."
    ],
    "why": "A fórmula de Winter compara a PaCO₂ arterial medida com a resposta esperada para o bicarbonato. PaO₂ também exige amostra arterial para medida direta.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC6695455/"
  },
  "renal_c4s1": {
    "ask": "Qual é a interpretação inicial mais segura diante desse EAS?",
    "o": [
      "Classificar como cistite pela associação de leucócitos e bactérias.",
      "Rever coleta e quadro clínico antes de classificar o achado.",
      "Usar o nitrito para decidir se há indicação de antibiótico."
    ],
    "a": 1,
    "explanations": [
      "Piúria e bactérias podem ocorrer em amostra contaminada ou bacteriúria assintomática. A paciente não apresenta a síndrome clínica de cistite.",
      "A ausência de sintomas e a suspeita de contaminação exigem rever indicação e qualidade da coleta antes de atribuir o resultado a uma ITU.",
      "Nitrito pode apoiar uma hipótese de bacteriúria em contexto apropriado. Seu resultado isolado não estabelece a necessidade de tratamento."
    ],
    "why": "Em adulta não grávida sem sintomas urinários, EAS alterado não caracteriza por si só ITU sintomática. Considere a indicação do exame e o modo de coleta. Em outros contextos, como gestação ou procedimento urológico com trauma de mucosa, a bacteriúria tem recomendações próprias.",
    "sourceUrl": "https://www.idsociety.org/practice-guideline/asymptomatic-bacteriuria"
  },
  "r1q4": {
    "q": "O laboratório informa ureia total de 60 mg/dL e creatinina de 1,5 mg/dL. Qual estimativa da razão BUN/creatinina usa o analito correto?",
    "o": [
      "Cerca de 40, dividindo diretamente a ureia total pela creatinina.",
      "Cerca de 7, usando a concentração molar de ureia no numerador.",
      "Cerca de 86, dividindo pela fração de nitrogênio antes de calcular.",
      "Cerca de 19, convertendo a ureia total em nitrogênio ureico."
    ],
    "a": 3,
    "explanations": [
      "60 ÷ 1,5 fornece a razão ureia total/creatinina. O valor muda quando o numerador é nitrogênio ureico.",
      "Ureia de 60 mg/dL equivale a cerca de 10 mmol/L. Misturar esse valor com creatinina em mg/dL não produz a razão pedida.",
      "Dividir por 0,467 faz a conversão de BUN para ureia total. A operação aqui é a inversa.",
      "60 × 0,467 ≈ 28 mg/dL de nitrogênio ureico. A divisão por 1,5 resulta em aproximadamente 19."
    ],
    "why": "BUN é a massa de nitrogênio da ureia, cerca de 46,7% da massa da molécula. Identifique o analito e confira as unidades antes de dividir. A razão é um dado de contexto, influenciado, por exemplo, pelo catabolismo e pelo sangramento digestivo.",
    "sourceUrl": "https://elabdoc-prod.roche.com/LifeScience/Document/36a21972-f3c5-e511-739a-00215a9b3428#page=2"
  },
  "r2q1": {
    "q": "Adulto tem TFGe de 75 mL/min/1,73 m² e RAC de 12 mg/g, sem outro marcador de dano renal. Qual registro melhor descreve os dados?",
    "o": [
      "Confirmar DRC pela TFGe abaixo do intervalo da categoria G1.",
      "Confirmar DRC pela albumina detectável na amostra de urina.",
      "Descrever G2 e A1, com dados insuficientes para diagnosticar DRC.",
      "Diagnosticar DRC se a mesma TFGe permanecer estável por três meses."
    ],
    "a": 2,
    "explanations": [
      "TFGe de 75 situa-se em G2. Nessa faixa, a classificação de DRC exige evidência de dano renal.",
      "RAC de 12 mg/g pertence à faixa A1. Detectar albumina em baixa quantidade é comum e tem significado diferente de albuminúria aumentada.",
      "Os valores correspondem às categorias G2 e A1. Sem outro marcador de dano, eles não satisfazem os critérios diagnósticos.",
      "A persistência importa quando existe alteração que preenche critério de DRC. Uma TFGe estável em G2 com RAC A1 precisa de outro marcador de dano."
    ],
    "why": "Use a categoria de filtração junto com a de albuminúria e os demais dados clínicos. Uma TFGe entre 60 e 89 mL/min/1,73 m², com RAC abaixo de 30 mg/g e sem outro marcador de dano renal, é insuficiente para estabelecer DRC.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng203/chapter/Recommendations"
  },
  "r2q4": {
    "q": "A relação albumina/creatinina inicial é de 85 mg/mmol em amostra adequada. Segundo a NICE NG203, qual é o próximo passo?",
    "o": [
      "Repetir a primeira urina da manhã antes de iniciar a avaliação.",
      "Registrar DRC estabelecida pela magnitude da albuminúria nesta amostra.",
      "Adiar investigação até verificar a persistência do resultado por três meses.",
      "Prosseguir a avaliação sem exigir segunda amostra para confirmar a proteinúria."
    ],
    "a": 3,
    "explanations": [
      "A confirmação em amostra da manhã é recomendada para RAC inicialmente elevada abaixo de 70 mg/mmol. O valor do caso ultrapassa esse limiar.",
      "O resultado indica albuminúria importante. A cronicidade requer duração documentada ou outras evidências, conforme o contexto.",
      "A duração ajuda a caracterizar DRC. Na presença de albuminúria importante, a avaliação pode avançar enquanto se esclarece a persistência.",
      "A NG203 dispensa essa confirmação específica quando a RAC inicial é de pelo menos 70 mg/mmol. A função renal e a origem do achado ainda precisam de avaliação."
    ],
    "why": "Na NG203, uma RAC inicial de 85 mg/mmol permite investigar a proteinúria sem aguardar a amostra confirmatória prevista para valores menores. O resultado não estabelece por si só a duração da alteração.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng203/chapter/Recommendations"
  },
  "r2q5": {
    "q": "Adulto clinicamente estável e sem resultados anteriores apresenta TFGe de 58 mL/min/1,73 m². Qual plano inicial segue a NICE NG203?",
    "o": [
      "Registrar DRC G3a e iniciar acompanhamento anual após o primeiro resultado.",
      "Programar nova TFGe após três meses como primeiro controle da alteração.",
      "Rever fatores agudos e repetir a TFGe em até duas semanas.",
      "Solicitar uma medida de filtração por referência antes da reavaliação clínica."
    ],
    "a": 2,
    "explanations": [
      "A filtração está na faixa G3a. A denominação DRC exige evidência de cronicidade, que ainda não está presente.",
      "A avaliação aos três meses pode estabelecer persistência. Também é necessário confirmar precocemente um primeiro resultado abaixo de 60.",
      "A NG203 orienta repetir em até duas semanas. Sinais de lesão renal aguda antecipam a avaliação conforme a gravidade.",
      "A medida de referência pode ser útil quando alta precisão muda uma decisão. Aqui, a prioridade é avaliar causas agudas e acompanhar a tendência."
    ],
    "why": "Uma TFGe reduzida pela primeira vez pode refletir variação analítica, alteração aguda ou doença crônica. A repetição precoce em paciente estável esclarece a tendência inicial. O diagnóstico de DRC depende de evidência separada de cronicidade.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng203/chapter/Recommendations"
  },
  "r3q5": {
    "q": "Paciente com lesão renal aguda e suspeita de infecção em sistema urinário obstruído está em avaliação. Qual estratégia inicial de imagem segue a NICE NG148?",
    "o": [
      "Fazer ultrassonografia em até 24 horas, após o primeiro antibiótico.",
      "Fazer ultrassonografia em até seis horas, com suporte em paralelo.",
      "Fazer tomografia após a cultura para definir a necessidade de drenagem.",
      "Fazer radiografia inicial e ultrassonografia após reavaliar a diurese."
    ],
    "a": 1,
    "explanations": [
      "A janela de 24 horas pode se aplicar à LRA com risco de obstrução sem a suspeita de pionefrose. Infecção associada exige imagem mais imediata.",
      "A suspeita de pionefrose justifica ultrassonografia imediata, dentro de seis horas da avaliação. Suporte e abordagem infecciosa avançam em paralelo.",
      "A tomografia pode complementar casos selecionados. A cultura não deve atrasar a avaliação de um foco que pode exigir drenagem.",
      "Radiografia simples e tendência da diurese não avaliam prontamente uma possível obstrução infectada. A prioridade é a ultrassonografia urgente."
    ],
    "why": "A associação de infecção e obstrução pode levar a deterioração rápida. Na LRA com suspeita de pionefrose, a NG148 orienta ultrassonografia em até seis horas. Conforme a avaliação, acione a equipe responsável pelo controle do foco.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng148/chapter/Recommendations"
  },
  "r3q6": {
    "q": "Após choque, paciente desenvolve lesão renal aguda. O sedimento contém células epiteliais tubulares e cilindros granulosos castanhos. Qual mecanismo o sedimento mais favorece?",
    "o": [
      "Lesão tubular aguda no contexto de hipoperfusão renal.",
      "Alteração pré-renal transitória com sedimento pouco ativo.",
      "Glomerulonefrite aguda com cilindros de origem glomerular.",
      "Obstrução ureteral com lesão de origem pós-renal."
    ],
    "a": 0,
    "explanations": [
      "Células epiteliais tubulares e cilindros granulosos castanhos resultam de lesão e descamação do epitélio tubular. O choque oferece um mecanismo compatível.",
      "A hipoperfusão pode produzir LRA pré-renal com sedimento pouco ativo. Células tubulares e cilindros granulosos sustentam lesão tubular estabelecida.",
      "Hemácias dismórficas e cilindros hemáticos apoiariam origem glomerular. Os elementos descritos têm predomínio tubular.",
      "Obstrução exige avaliação anatômica no contexto clínico. O sedimento descrito sinaliza lesão tubular, sem indicar onde estaria uma obstrução."
    ],
    "why": "A lesão tubular pode fazer parte da evolução de um episódio de choque. O padrão combinado do sedimento sustenta essa hipótese. Integre a microscopia à creatinina, à diurese e às demais causas possíveis de LRA.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11303840/"
  },
  "cl_c1s1": {
    "ask": "Somando a dor descrita no caso e a lipase, o que já se pode concluir?",
    "o": [
      "Dor típica e lipase quatro vezes o limite atendem a dois critérios diagnósticos.",
      "Lipase quatro vezes o limite atende a um critério e exige confirmação por imagem.",
      "Dor típica e lipase quatro vezes o limite caracterizam pancreatite aguda grave."
    ],
    "a": 0,
    "explanations": [
      "240 ÷ 60 = 4. Dor compatível e valor enzimático acima de três vezes o limite preenchem dois critérios de Atlanta.",
      "A imagem pode ser necessária quando o diagnóstico está incerto. Neste caso, a dor típica já fornece o segundo critério.",
      "Esses dados sustentam o diagnóstico inicial. Gravidade pela Atlanta depende especialmente da presença e duração da falência orgânica."
    ],
    "why": "Dor compatível e enzima de pelo menos três vezes o limite superior são suficientes para sustentar pancreatite aguda. A próxima etapa usa a evolução clínica para avaliar gravidade e necessidade de imagem.",
    "sourceUrl": "https://gut.bmj.com/content/62/1/102"
  },
  "cl_c1s2": {
    "ask": "Qual classificação de gravidade é compatível com os dados disponíveis até agora?",
    "o": [
      "Forma grave porque a coleção local determina a categoria de gravidade.",
      "Forma moderadamente grave pela complicação local, conforme a evolução orgânica.",
      "Forma leve porque ainda não há falência orgânica persistente documentada."
    ],
    "a": 1,
    "explanations": [
      "Coleção local é uma complicação relevante. A forma grave é definida por falência orgânica persistente.",
      "Complicação local na ausência de falência orgânica persistente é compatível com forma moderadamente grave. A classificação precisa ser revista se a função orgânica piorar.",
      "A forma leve exige ausência de falência orgânica e de complicações locais ou sistêmicas. A coleção muda essa classificação."
    ],
    "why": "Atlanta distingue complicação local de falência orgânica persistente. Uma coleção pode acompanhar pancreatite moderadamente grave e, por si só, não demonstra infecção. Reavalie a categoria à luz da evolução clínica.",
    "sourceUrl": "https://gut.bmj.com/content/62/1/102"
  },
  "cl_c2s2": {
    "ask": "Como usar o valor do laudo para avaliar o critério de BUN do BISAP?",
    "o": [
      "Registrar um ponto porque o valor informado de ureia supera 25 mg/dL.",
      "Converter ureia total em BUN antes de comparar com o limite do escore.",
      "Registrar um ponto se a creatinina estiver alta, em substituição ao valor ausente."
    ],
    "a": 1,
    "explanations": [
      "O limite de 25 mg/dL usa nitrogênio ureico, com valor aproximado menor que o da ureia total na mesma unidade.",
      "Ureia total de 30 mg/dL corresponde a BUN de cerca de 14 mg/dL. Com a conversão conferida, esse critério não pontua.",
      "Creatinina ajuda a avaliar função renal, mas o BISAP atribui o ponto desse item pelo BUN acima de 25 mg/dL."
    ],
    "why": "O item do BISAP pede BUN acima de 25 mg/dL nas primeiras 24 horas. Multiplicar ureia total por cerca de 0,467 fornece o nitrogênio ureico na mesma unidade. A interpretação da função renal continua além do escore.",
    "sourceUrl": "https://gut.bmj.com/content/57/12/1698.short"
  },
  "cl_c3s2": {
    "ask": "Qual estratificação da ASGE corresponde à suspeita de coledocolitíase neste cenário?",
    "o": [
      "Risco intermediário pela dilatação do colédoco sem cálculo visualizado.",
      "Alto risco pela associação de bilirrubina elevada e colédoco dilatado.",
      "Alto risco pela demonstração direta de cálculo na imagem do colédoco."
    ],
    "a": 1,
    "explanations": [
      "Dilatação isolada pode colocar a pessoa em risco intermediário. Junto com bilirrubina total acima de 4 mg/dL, ela satisfaz o critério composto de alto risco.",
      "Bilirrubina de 5,2 mg/dL supera 4 e colédoco de 8 mm supera 6, com vesícula in situ. O conjunto preenche o critério.",
      "Visualizar um cálculo é outro critério de alto risco. O laudo desta etapa fornece a medida do ducto e a bilirrubina, sem mostrar diretamente um cálculo."
    ],
    "why": "A ASGE considera alto risco quando bilirrubina total acima de 4 mg/dL se associa à dilatação do colédoco. Com vesícula in situ, a dilatação usada nesse critério é superior a 6 mm. A equipe interpreta o conjunto para planejar a abordagem endoscópica.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC8594622/"
  },
  "cl_c4s1": {
    "ask": "Como os achados são classificados pelos critérios TG18?",
    "o": [
      "Suspeita de colangite, ainda aguardando um achado do grupo de imagem.",
      "Diagnóstico de colangite sustentado pelos três grupos presentes no caso.",
      "Suspeita de obstrução biliar, com dados insuficientes de inflamação sistêmica."
    ],
    "a": 1,
    "explanations": [
      "Colestase e inflamação já justificariam suspeita. Nesta etapa, também há imagem compatível, que completa os grupos.",
      "Inflamação sistêmica, colestase e achado de imagem preenchem a combinação A + B + C da TG18.",
      "A febre com calafrios constitui evidência clínica de inflamação. O padrão colestático e a dilatação devem ser interpretados em conjunto com ela."
    ],
    "why": "Os três grupos da TG18 estão representados, o que sustenta o diagnóstico de colangite no quadro clínico. A gravidade e a necessidade de suporte ou drenagem devem ser avaliadas separadamente.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/10.1002/jhbp.512"
  },
  "cl_c4s2": {
    "ask": "Diante da piora hemodinâmica e da alteração da consciência, qual plano tem prioridade?",
    "o": [
      "Iniciar suporte e antibiótico, reservando drenagem até a normalização dos exames.",
      "Iniciar suporte e antibiótico e organizar drenagem biliar com urgência.",
      "Completar estudo por ressonância antes de definir suporte, antibiótico e drenagem."
    ],
    "a": 1,
    "explanations": [
      "Suporte e antibiótico são necessários. Condicionar controle do foco à normalização laboratorial pode prolongar a disfunção orgânica.",
      "A evolução sugere disfunção orgânica e exige suporte imediato. Organize controle urgente do foco após as medidas iniciais de estabilização.",
      "Ressonância pode esclarecer anatomia em casos selecionados. A instabilidade exige iniciar suporte e articular a drenagem sem depender de exame eletivo."
    ],
    "why": "Hipotensão e alteração da consciência sinalizam possível colangite grave. A conduta integra ressuscitação e antibiótico precoces com controle do foco biliar assim que possível após o suporte inicial, de acordo com as condições do paciente.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1002/jhbp.509"
  },
  "cl_c5s2": {
    "ask": "Como interpretar a unidade e o resultado para orientar a hemostasia nesta etapa?",
    "o": [
      "O resultado é 12 mg/dL e aponta para reposição dirigida do componente.",
      "O resultado é 120 mg/dL e apoia reposição dirigida, com reavaliação.",
      "O resultado é 120 mg/dL e permite aguardar normalização sem reposição."
    ],
    "a": 1,
    "explanations": [
      "O fator de conversão de g/L para mg/dL é 100. Portanto, 1,2 g/L corresponde a 120 mg/dL.",
      "O valor fica abaixo do limiar de 150 mg/dL usado na diretriz em trauma com sangramento maior. A reposição e o controle do foco são paralelos.",
      "A unidade está correta. O sangramento maior com 120 mg/dL constitui déficit documentado e justifica avaliar reposição e monitorar resposta."
    ],
    "why": "Cada g/L equivale a 100 mg/dL. A conversão situa 1,2 g/L abaixo do limiar de reposição no quadro hemorrágico descrito. A recomendação europeia sugere 3 a 4 g iniciais ou crioprecipitado equivalente, com controle de foco e reavaliação.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/"
  },
  "cl_c6s2": {
    "ask": "Que dado orienta melhor o plano perioperatório para o anticoagulante?",
    "o": [
      "Autorizar o procedimento pelo INR normal e seguir os cuidados habituais.",
      "Conferir o fármaco, última dose, função renal e risco do procedimento.",
      "Programar reversão antes da cirurgia eletiva com base no uso informado."
    ],
    "a": 1,
    "explanations": [
      "INR normal pode coexistir com efeito de um anticoagulante oral direto. A informação não libera a cirurgia por si só.",
      "O plano depende do agente, da última tomada, do clearance renal e do risco hemorrágico. Exames específicos podem ser úteis em situações selecionadas.",
      "Reversão pode ter indicação em hemorragia grave ou procedimento inadiável. Na situação eletiva, a decisão costuma depender de um plano de interrupção individualizado."
    ],
    "why": "Testes de coagulação de rotina não quantificam de forma confiável o efeito dos anticoagulantes orais diretos. A decisão perioperatória deve identificar a exposição e integrar características do fármaco e do procedimento conforme protocolo clínico.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng45/chapter/Recommendations"
  },
  "clp_q1": {
    "q": "Pessoa com dor epigástrica típica de pancreatite tem lipase de 240 U/L, com limite superior de 60 U/L. Qual interpretação está correta?",
    "o": [
      "Dor típica e lipase quatro vezes o limite preenchem dois critérios.",
      "Dor típica e lipase quatro vezes o limite definem pancreatite grave.",
      "Dor típica preenche um critério e a lipase exige cinco vezes o limite.",
      "Lipase preenche um critério e a imagem é necessária para o segundo."
    ],
    "a": 0,
    "explanations": [
      "A lipase é quatro vezes o limite superior. O limiar enzimático é de pelo menos três vezes. A dor típica fornece o segundo critério.",
      "A magnitude da lipase ajuda a preencher o critério diagnóstico. Gravidade depende de evolução, complicações e falência orgânica.",
      "O limite aceito na classificação de Atlanta é de pelo menos três vezes, e o valor descrito já o ultrapassa.",
      "A imagem pode somar um critério quando necessária. Com dor típica e enzima no limiar, os dois critérios já estão presentes."
    ],
    "why": "Na classificação de Atlanta revisada, dois entre três elementos sustentam o diagnóstico de pancreatite aguda. Dor típica e lipase de 240/60 = quatro vezes o limite já preenchem dois. A necessidade de imagem depende das dúvidas diagnósticas e da evolução.",
    "sourceUrl": "https://gut.bmj.com/content/62/1/102"
  },
  "clp_q6": {
    "q": "Pessoa com pancreatite aguda e diagnóstico estabelecido tem leucocitose e lipase elevada na admissão. Está estável, sem sinais de colangite ou outra infecção. Qual plano inicial faz mais sentido?",
    "o": [
      "Iniciar antibiótico preventivo e acompanhar a evolução dos marcadores inflamatórios.",
      "Solicitar CPRE precoce e acompanhar a evolução dos exames pancreáticos.",
      "Avaliar gravidade e etiologia, com suporte e reavaliação clínica seriada.",
      "Solicitar tomografia contrastada na admissão para classificar gravidade pela imagem."
    ],
    "a": 2,
    "explanations": [
      "Leucocitose pode decorrer de inflamação estéril. Antibiótico profilático não é recomendado pelo diagnóstico de pancreatite.",
      "CPRE é útil quando existe indicação biliar, como colangite. Lipase elevada e leucocitose isoladas não fornecem essa indicação.",
      "A avaliação inicial deve considerar sinais vitais, função orgânica e causas possíveis, incluindo causas biliares. A conduta acompanha a evolução.",
      "Tomografia é útil diante de dúvida diagnóstica ou evolução desfavorável. Seu uso rotineiro na admissão não melhora a classificação inicial neste caso."
    ],
    "why": "Lipase elevada e resposta inflamatória podem ocorrer na pancreatite sem infecção. Priorize suporte, avaliação da gravidade e investigação etiológica. Antibióticos, CPRE e tomografia entram conforme indicações clínicas próprias.",
    "sourceUrl": "https://webfiles.gi.org/links/journals/AJG-Clinical-Guidelines-Highlights-Acute-Pancreatitis-2024-FINAL.pdf"
  },
  "clb_q3": {
    "q": "Qual combinação mínima da TG18 permite classificar o quadro como suspeita de colangite aguda?",
    "o": [
      "Um dado de colestase associado a um achado de imagem.",
      "Um dado de inflamação associado a colestase ou imagem compatível.",
      "Inflamação sistêmica e dor biliar sem dados de colestase ou imagem.",
      "Inflamação sistêmica, colestase e imagem compatível documentadas no mesmo quadro."
    ],
    "a": 1,
    "explanations": [
      "Colestase e imagem correspondem aos grupos B e C. A tabela requer um achado do grupo A, de inflamação sistêmica.",
      "A combinação mínima é A mais B ou C. Basta um item de inflamação e um de colestase ou imagem compatível.",
      "Dor pode apoiar a hipótese clínica. Na tabela, ela não substitui os grupos de colestase e imagem exigidos junto com a inflamação.",
      "Os três grupos presentes preenchem o conjunto de diagnóstico definido na tabela. A pergunta pede a combinação mínima de suspeita."
    ],
    "why": "A TG18 organiza os achados em inflamação sistêmica, colestase e imagem. Para suspeita, combine inflamação com pelo menos um dos outros grupos. Quando os três grupos estão presentes, o diagnóstico é sustentado pelos critérios no contexto clínico.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/10.1002/jhbp.512"
  },
  "clb_q5": {
    "q": "Pessoa com febre e colestase laboratorial não tem dor típica e aguarda a ultrassonografia. Pela TG18, como interpretar uma tríade de Charcot incompleta?",
    "o": [
      "Registrar colestase extra-hepática com dados insuficientes para suspeitar de colangite.",
      "Confirmar colangite pela presença conjunta de febre e colestase laboratorial.",
      "Priorizar colecistite pela combinação entre febre e alteração bioquímica biliar.",
      "Manter suspeita de colangite e avaliar imagem e gravidade clínica."
    ],
    "a": 3,
    "explanations": [
      "Febre representa inflamação sistêmica. Junto com colestase, já alcança o conjunto mínimo de suspeita na TG18.",
      "A combinação sustenta suspeita. O conjunto de diagnóstico definido pela tabela acrescenta dado de imagem compatível.",
      "Colecistite pode causar febre, mas requer avaliação de sinais locais e imagem da vesícula. Os achados atuais exigem considerar a via biliar.",
      "Febre e colestase mantêm a hipótese mesmo sem dor típica. A imagem e a avaliação de disfunção orgânica orientam as decisões seguintes."
    ],
    "why": "A tríade de Charcot pode estar incompleta. A TG18 combina inflamação, colestase e imagem para orientar a classificação, com avaliação separada da gravidade. Uma tríade incompleta não deve atrasar essa investigação.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/10.1002/jhbp.512"
  },
  "clc_q4": {
    "q": "Adulto com sangramento traumático importante chega 90 minutos após a lesão, com indicação de TXA. Qual esquema segue a diretriz europeia de trauma de 2023?",
    "o": [
      "1 g IV em 10 minutos, seguido de 1 g IV em 8 horas.",
      "1 g IV em 10 minutos, seguido de 1 g IV após 30 minutos.",
      "2 g IV em 10 minutos como esquema único no atendimento inicial.",
      "1 g IV em uma hora, seguido de 1 g IV em 8 horas."
    ],
    "a": 0,
    "explanations": [
      "É o esquema da recomendação 23. Inicie assim que possível e dentro de três horas do trauma.",
      "O esquema europeu de trauma usa infusão de manutenção ao longo de oito horas. Uma repetição precoce em bolus pertence a outros protocolos.",
      "A recomendação citada distribui a dose entre ataque e infusão de manutenção. Dose total semelhante não equivale a esse regime.",
      "A velocidade de ataque recomendada é de dez minutos. Esse plano prolonga a primeira infusão em relação ao esquema solicitado."
    ],
    "why": "No trauma com sangramento ou risco significativo, a diretriz indica TXA precoce dentro de três horas, com ataque em dez minutos e manutenção em oito horas. A administração acompanha a ressuscitação e o controle do foco hemorrágico.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/"
  },
  "clc_q6": {
    "q": "Adulto com sangramento maior após trauma tem fibrinogênio de Clauss de 1,2 g/L. Qual estratégia inicial segue a diretriz europeia de 2023?",
    "o": [
      "Repor inicialmente 1 g de fibrinogênio e reavaliar após essa dose.",
      "Repor inicialmente 3 a 4 g de fibrinogênio e reavaliar.",
      "Repor inicialmente 6 a 8 g de fibrinogênio e reavaliar.",
      "Aguardar fibrinogênio abaixo de 1,0 g/L antes de iniciar reposição."
    ],
    "a": 1,
    "explanations": [
      "A situação justifica repor fibrinogênio. A dose inicial sugerida pelo protocolo de referência é de 3 a 4 g.",
      "Sangramento maior com fibrinogênio de 1,2 g/L satisfaz o critério de reposição. A dose sugerida é de 3 a 4 g, com novas doses guiadas pela resposta e pelo laboratório.",
      "Quantidades adicionais podem ser necessárias conforme evolução e novos exames. Esse volume supera a dose inicial sugerida para o cenário descrito.",
      "A recomendação usa até 1,5 g/L como um dos critérios de reposição no sangramento maior. Esperar nível inferior a 1,0 g/L atrasaria o tratamento."
    ],
    "why": "Na hemorragia maior do trauma, déficit documentado por fibrinogênio de Clauss ≤1,5 g/L ou evidência viscoelástica orienta reposição. A diretriz sugere começar com 3 a 4 g de concentrado ou quantidade equivalente de crioprecipitado e reavaliar, em paralelo ao controle do foco.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/"
  }
};
