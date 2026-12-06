/* Casos autorais de recuperação ativa. IDs estáveis para o histórico do Super Foco. */
window.SuperFocoFinal=(()=>{
 'use strict';
 const sources={
  ascite:{title:'AASLD · Ascite, PBE e síndrome hepatorrenal',url:'https://www.aasld.org/practice-guidelines/diagnosis-evaluation-and-management-ascites-spontaneous-bacterial-peritonitis'},
  cirrose:{title:'AASLD · Manejo ambulatorial da cirrose',url:'https://www.aasld.org/liver-fellow-network/core-series/back-basics/back-basics-outpatient-management-cirrhosis'},
  portal:{title:'Baveno VII · Hipertensão portal',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11090185/'},
  rimCirrose:{title:'ADQI/ICA · Injúria renal aguda na cirrose',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11193657/'},
  fa:{title:'ESC 2024 · Fibrilação atrial',url:'https://academic.oup.com/eurheartj/article/45/36/3314/7738779'},
  ritmo:{title:'AHA 2025 · Suporte avançado de vida em adultos',url:'https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support'},
  potassio:{title:'UK Kidney Association · Hipercalemia em adultos',url:'https://guidelines.ukkidney.org/hyperkalaemia/'},
  has:{title:'ESC 2024 · Pressão arterial elevada e hipertensão',url:'https://academic.oup.com/eurheartj/article/45/38/3912/7741010'},
  aldo:{title:'Endocrine Society · Hiperaldosteronismo primário',url:'https://www.endocrine.org/clinical-practice-guidelines/primary-aldosteronism-2'},
  tiro:{title:'American Thyroid Association · Diretrizes profissionais',url:'https://www.thyroid.org/professionals/ata-professional-guidelines/'},
  tirads:{title:'American College of Radiology · TI-RADS',url:'https://www.acr.org/Clinical-Resources/Reporting-and-Data-Systems/TI-RADS'},
  gastro:{title:'American College of Gastroenterology · Diretrizes de DII e doença celíaca',url:'https://gi.org/guidelines/'},
  ccr:{title:'USPSTF · Rastreamento de câncer colorretal',url:'https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/colorectal-cancer-screening'},
  adrenal:{title:'Endocrine Society · Insuficiência adrenal primária',url:'https://www.endocrine.org/clinical-practice-guidelines/primary-adrenal-insufficiency'},
  cushing:{title:'Endocrine Society · Diagnóstico da síndrome de Cushing',url:'https://www.endocrine.org/clinical-practice-guidelines/diagnosis-of-cushing-syndrome'},
  hipofise:{title:'Endocrine Society · Reposição hormonal no hipopituitarismo',url:'https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism'},
  acromegalia:{title:'Consenso internacional · Critérios diagnósticos da acromegalia',url:'https://pubmed.ncbi.nlm.nih.gov/37923946/'},
  miastenia:{title:'Consenso internacional · Miastenia gravis',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7884987/'},
  guillain:{title:'EAN/PNS 2023 · Guillain-Barré',url:'https://doi.org/10.1111/ene.16073'},
  em:{title:'Comitê internacional · Revisão de 2024 dos critérios de McDonald',url:'https://pubmed.ncbi.nlm.nih.gov/40975101/'},
  sincope:{title:'ESC · Diagnóstico e manejo da síncope',url:'https://academic.oup.com/eurheartj/article/39/21/1883/4939241'},
  epilepsia:{title:'NICE NG217 · Epilepsias',url:'https://www.nice.org.uk/guidance/ng217'},
  neuropatia:{title:'AAN · Avaliação laboratorial da polineuropatia distal simétrica',url:'https://www.aan.com/Guidelines/Home/GetGuidelineContent/322'},
  lmc:{title:'European LeukemiaNet 2025 · Leucemia mieloide crônica',url:'https://doi.org/10.1038/s41375-025-02664-w'},
  lpa:{title:'European LeukemiaNet · Leucemia promielocítica aguda',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC6509567/'},
  llc:{title:'NCI · Leucemia linfocítica crônica',url:'https://www.cancer.gov/types/leukemia/hp/cll-treatment-pdq'},
  linfoma:{title:'NCI · Linfoma de Hodgkin em adultos',url:'https://www.cancer.gov/types/lymphoma/hp/adult-hodgkin-treatment-pdq'},
  mieloma:{title:'International Myeloma Working Group · Critérios diagnósticos',url:'https://www.myeloma.org/international-myeloma-working-group-imwg-criteria-diagnosis-multiple-myeloma'},
  ferro:{title:'AGA · Avaliação gastrointestinal da anemia ferropriva',url:'https://gastro.org/clinical-guidance/gastrointestinal-evaluation-of-iron-deficiency-anemia/'},
  neutro:{title:'ASCO/IDSA · Febre e neutropenia',url:'https://www.idsociety.org/practice-guideline/fever-and-neutropenia-in-adults-with-cancer/'},
  lise:{title:'eviQ · Prevenção e manejo da lise tumoral',url:'https://www.eviq.org.au/clinical-resources/side-effect-and-toxicity-management/prophylaxis-and-treatment/108-prevention-of-tumour-lysis-syndrome'},
  calcio:{title:'Endocrine Society · Hipercalcemia da malignidade',url:'https://www.endocrine.org/clinical-practice-guidelines/hypercalcemia'},
  medula:{title:'NICE NG234 · Metástases vertebrais e compressão medular',url:'https://www.nice.org.uk/guidance/ng234'},
  paliativos:{title:'ASCO · Cuidados paliativos em oncologia',url:'https://doi.org/10.1200/JCO.24.00542'},
  les:{title:'EULAR 2023 · Manejo do LES',url:'https://pubmed.ncbi.nlm.nih.gov/37827694/'},
  saf:{title:'EULAR · Manejo da síndrome antifosfolípide',url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC11034817/'},
  reuma:{title:'ACR · Diretrizes e critérios de classificação',url:'https://rheumatology.org/guidelines'},
  anca:{title:'KDIGO 2024 · Vasculites associadas a ANCA',url:'https://kdigo.org/guidelines/anca-associated-vasculitis/'},
  dm:{title:'ADA · Standards of Care in Diabetes 2026',url:'https://professional.diabetes.org/standards-of-care'},
  sepse:{title:'Surviving Sepsis Campaign 2026 · Diretrizes para adultos',url:'https://survivingsepsis.org/guidelines-and-resources/surviving-sepsis-campaign-adult-guidelines'},
  pac:{title:'IDSA/ATS · Pneumonia adquirida na comunidade',url:'https://www.idsociety.org/practice-guideline/community-acquired-pneumonia-cap-in-adults/'},
  pah:{title:'IDSA/ATS · Pneumonia hospitalar e associada à ventilação',url:'https://www.idsociety.org/practice-guideline/hap_vap/'},
  itu:{title:'IDSA 2025 · ITU complicada',url:'https://www.idsociety.org/practice-guideline/complicated-urinary-tract-infections/'},
  infeccoes:{title:'IDSA · Diretrizes de doenças infecciosas',url:'https://www.idsociety.org/practice-guideline/'},
  kdigo:{title:'KDIGO · Doença renal crônica',url:'https://kdigo.org/guidelines/ckd-evaluation-and-management/'},
  ira:{title:'KDIGO · Injúria renal aguda',url:'https://kdigo.org/guidelines/acute-kidney-injury/'},
  ic:{title:'AHA/ACC/HFSA · Diretriz de insuficiência cardíaca',url:'https://professional.heart.org/en/science-news/2022-guideline-for-the-management-of-heart-failure'},
  pocus:{title:'ASE/ACEP · Ultrassom cardíaco focado na emergência',url:'https://www.asecho.org/wp-content/uploads/2025/04/Focused-Cardiac-US-in-the-Emergent-Setting.pdf'},
  esc:{title:'ESC · Diretrizes de prática clínica cardiovascular',url:'https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/'},
  ep:{title:'ESC · Embolia pulmonar aguda',url:'https://academic.oup.com/eurheartj/article/41/4/543/5556136'},
  dpoc:{title:'GOLD · Relatório 2026 sobre DPOC',url:'https://goldcopd.org/2026-gold-report-and-pocket-guide/'},
  gaso:{title:'Merck Manual Professional · Distúrbios ácido-base',url:'https://www.merckmanuals.com/professional/endocrine-and-metabolic-disorders/acid-base-regulation-and-disorders/acid-base-disorders'},
  sodio:{title:'European Society of Endocrinology · Hiponatremia',url:'https://academic.oup.com/ejendo/article/170/3/G1/6668028'},
  hda:{title:'ACG · Hemorragia digestiva alta',url:'https://doi.org/10.14309/ajg.0000000000001245'},
  delirium:{title:'NICE CG103 · Delirium',url:'https://www.nice.org.uk/guidance/cg103'},
  avc:{title:'AHA/ASA 2026 · AVC isquêmico agudo',url:'https://professional.heart.org/en/science-news/2026-guideline-for-the-early-management-of-patients-with-acute-ischemic-stroke'},
  tele:{title:'CFM · Resolução 2.314/2022 sobre telemedicina',url:'https://sistemas.cfm.org.br/normas/visualizar/resolucoes/BR/2022/2314'}
 };
 function station(id,title,cases){
  return {id,title,cases:cases.map(([key,prompt,criteria,pitfall,refs,kind])=>({
   id:key,prompt,answer:criteria.join(' '),criteria,pitfall,sources:refs,kind
  }))};
 }
 const maxima=[
  station('cirrose','Cirrose, ascite e icterícia',[
   ['ascite','Paciente internado com cirrose, ascite de início recente e dor abdominal leve. Qual exame muda a primeira decisão e o que você pede no líquido?',[
    'Faça paracentese diagnóstica precoce.','Peça contagem de células com diferencial, albumina e proteína total. Colha albumina sérica no mesmo dia.','Se houver suspeita de infecção, inocule o líquido à beira-leito em frascos de hemocultura.','Calcule o GASA: albumina sérica menos albumina ascítica. Valor ≥ 1,1 g/dL aponta para hipertensão portal.'
   ],'GASA alto também ocorre na ascite cardíaca. Proteína ascítica ≥ 2,5 g/dL nesse contexto favorece origem cardíaca.',['ascite','cirrose']],
   ['pbe','Na paracentese de paciente com cirrose, há 410 neutrófilos/mm³ e cultura ainda pendente. Qual diagnóstico e qual decisão imediata?',[
    'Neutrófilos ≥ 250/mm³ em líquido ascítico sustentam tratamento empírico para PBE.','Inicie antibiótico considerando origem comunitária ou hospitalar e resistência local.','Considere albumina IV conforme risco renal e critérios do protocolo.'
   ],'Cultura negativa não exclui PBE. Cultura polimicrobiana ou evolução desfavorável justificam investigar peritonite secundária.',['ascite']],
   ['child-meld','Um paciente com cirrose tem ascite recorrente e encefalopatia. Quais dados compõem Child-Pugh e como seu uso difere do MELD?',[
    'Child-Pugh usa bilirrubina, albumina, INR ou tempo de protrombina, grau de ascite e grau de encefalopatia.','MELD estima mortalidade de curto prazo e participa da priorização para transplante conforme o sistema local.','MELD-Na agrega sódio. MELD 3.0 também incorpora albumina e um ajuste por sexo.'
   ],'Confirme qual versão do MELD a questão pede. Ascite e encefalopatia entram diretamente no Child-Pugh.',['cirrose','portal'],'discriminacao'],
   ['encefalopatia','Paciente cirrótico chega confuso, com asterixe, após constipação e aumento de sedativos. O que investigar e como iniciar o manejo?',[
    'Avalie gravidade, glicemia e diagnósticos alternativos.','Procure precipitantes como infecção, sangramento, constipação, sedativos e distúrbios hidroeletrolíticos.','Trate o gatilho e titule lactulose para cerca de duas a três evacuações amolecidas ao dia. Rifaximina pode ser associada na prevenção de recorrência.'
   ],'Amônia isolada é insuficiente para confirmar ou estadiar a encefalopatia. Lactulose excessiva pode causar desidratação.',['cirrose']],
   ['varizes','Cirrótico com hematêmese volumosa e sinais de hipertensão portal. Quais medidas devem anteceder a hemostasia endoscópica?',[
    'Priorize via aérea quando indicada e estabilização hemodinâmica.','Inicie vasoativo esplâncnico e antibiótico profilático diante da suspeita de sangramento varicoso.','Planeje endoscopia em até 12 horas após apresentação e ressuscitação adequada, com ligadura se forem varizes esofágicas.'
   ],'A terapia farmacológica começa na suspeita clínica. Adiar tudo até a endoscopia perde tempo.',['portal']],
   ['hepatorrenal','Em paciente com cirrose e ascite, creatinina sobe de 0,9 para 1,5 mg/dL após internação. Que elementos favorecem síndrome hepatorrenal e o que deve ser avaliado primeiro?',[
    'Reconheça injúria renal aguda e procure hipovolemia, choque, infecção, nefrotóxicos, lesão tubular e obstrução.','Avalie volemia e resposta à ressuscitação adequada quando indicada.','HRS-AKI é favorecida por ausência de melhora em até 24 horas após reposição indicada e ausência de evidência forte de outra causa primária.'
   ],'O consenso ADQI/ICA de 2024 desaconselha exigir 48 horas de albumina sistemática para definir o diagnóstico.',['rimCirrose','ascite']],
   ['diagnostico','Plaquetopenia, esplenomegalia e fígado nodular são encontrados em paciente com consumo crônico de álcool. Que dados ajudam a sustentar cirrose e como você explora a icterícia?',[
    'Integre sinais de hipertensão portal, imagem, função sintética e investigação etiológica. Elastografia ajuda a estimar fibrose no contexto adequado.','Fracione a bilirrubina e interprete transaminases, fosfatase alcalina e GGT. Na suspeita de obstrução biliar, use ultrassonografia inicial.'
   ],'Transaminases discretas ou normais não excluem cirrose. Inflamação aguda e congestão podem elevar a rigidez hepática.',['cirrose','portal']]
  ]),
  station('arritmias','Arritmias, ECG, BAV e fibrilação atrial',[
   ['bav','ECG com PR progressivamente mais longo antes de uma onda P sem QRS. Em outro traçado o PR permanece constante e um QRS falha. Como classificar e reconhecer BAV total?',[
    'PR progressivo antes da falha sugere Mobitz I.','PR constante com bloqueio abrupto sugere Mobitz II, desde que se excluam imitadores.','No BAV total, os átrios e os ventrículos mantêm ritmos independentes sem condução AV.'
   ],'No bloqueio 2:1, o traçado isolado geralmente não permite distinguir Mobitz I de II.',['ritmo'],'discriminacao'],
   ['bradi','Paciente hipotenso, confuso e bradicárdico com BAV avançado e QRS largo. Qual risco muda a conduta?',[
    'Há bradicardia com hipoperfusão. Monitorize, trate causas reversíveis e siga o algoritmo de bradicardia sintomática.','Prepare estimulação transcutânea precocemente e escalone se necessário, especialmente diante de bloqueio avançado.'
   ],'Não aguarde repetidas doses de atropina diante de deterioração em bloqueio infranodal provável.',['ritmo']],
   ['fa','Pulso irregular e ECG sem ondas P organizadas. Em uma prova que usa a ESC 2024, como decidir anticoagulação após confirmar FA?',[
    'Confirme FA no traçado e avalie risco tromboembólico com CHA₂DS₂-VA.','Segundo a ESC 2024, considere anticoagulação no escore 1 e recomende a partir de 2, na ausência de contraindicação.','Prefira anticoagulante oral direto quando elegível. Válvula mecânica e estenose mitral moderada a importante exigem estratégia com antagonista da vitamina K.'
   ],'Controle de frequência e retorno ao ritmo sinusal não substituem avaliação do risco de embolia. Confira qual escore a banca especifica.',['fa']],
   ['taqui','Taquicardia regular de QRS estreito, paciente estável. O que muda se surgirem hipotensão e sinais de choque atribuíveis à arritmia?',[
    'No paciente estável, inicie manobras vagais e considere adenosina em ritmo regular apropriado.','Instabilidade atribuível à taquiarritmia indica cardioversão sincronizada quando o ritmo é passível de sincronização.'
   ],'Adenosina não é estratégia empírica para taquicardia larga irregular com suspeita de FA pré-excitada.',['ritmo']]
  ]),
  station('tireoide','Tireoide, tireoidites, nódulos e emergências',[
   ['tireotox','Duas pacientes têm TSH suprimido. Uma tem oftalmopatia e TRAb positivo. Outra tem dor cervical intensa, VHS elevado e captação baixa. Compare mecanismo e tratamento inicial.',[
    'Graves cursa com hiperprodução hormonal por estímulo do receptor do TSH.','De Quervain causa tireotoxicose por liberação de hormônio pré-formado. O manejo inicial é sintomático e anti-inflamatório conforme gravidade.'
   ],'Tionamidas atuam na síntese. Elas não tratam a liberação hormonal da tireoidite destrutiva.',['tiro'],'discriminacao'],
   ['hipo','T4 livre está baixo em dois pacientes. Um tem TSH alto e anti-TPO positivo. O outro tem história de massa selar e TSH normal. O que muda?',[
    'TSH elevado com T4 livre baixo indica hipotireoidismo primário, aqui compatível com Hashimoto.','TSH inadequadamente normal com T4 livre baixo e doença selar sugere hipotireoidismo central. Avalie o eixo adrenal antes da levotiroxina.'
   ],'TSH normal não exclui hipotireoidismo central.',['tiro','hipofise'],'discriminacao'],
   ['nodulo','Paciente com nódulo tireoidiano palpável e TSH baixo. Qual exame funcional orienta a indicação de PAAF?',[
    'Faça ultrassonografia para caracterizar o nódulo e cintilografia quando o TSH está suprimido, se não houver contraindicação.','O nódulo hiperfuncionante correspondente geralmente dispensa PAAF. Em nódulos não hiperfuncionantes, siga tamanho e classe de risco do sistema indicado.'
   ],'ACR TI-RADS e classificação ATA têm limiares próprios. Evite combinar a categoria de um sistema com o corte do outro.',['tiro','tirads']],
   ['tempestade','Tireotoxicose acompanhada de febre alta, fibrilação atrial e alteração do sensório. Qual emergência e como ordenar o iodo em relação à tionamida?',[
    'Suspeite de tempestade tireotóxica e trate em ambiente monitorizado, com suporte e tratamento do precipitante.','Use bloqueio adrenérgico quando tolerado, tionamida e corticoide conforme o cenário. Administre o iodo após a tionamida no esquema clássico.'
   ],'Em insuficiência cardíaca com baixo débito, o betabloqueio exige avaliação cuidadosa.',['tiro']]
  ]),
  station('dii-celiaca-ccr','DII, doença celíaca e câncer colorretal',[
   ['dii','Um caso tem lesões intestinais descontínuas e fístula perianal. O outro tem inflamação contínua do reto ao cólon esquerdo. Quais diagnósticos e achados discriminam?',[
    'Crohn é tipicamente segmentar e transmural. Estenose e fístula favorecem essa hipótese.','Retocolite ulcerativa acomete predominantemente a mucosa do cólon, habitualmente começando pelo reto e em continuidade.'
   ],'Granuloma apoia Crohn quando presente. Sua ausência não exclui a doença.',['gastro'],'discriminacao'],
   ['celiaca','Adulto com anemia ferropriva e diarreia crônica mantém glúten na dieta. Quais exames iniciais e quando mudar a classe de anticorpo?',[
    'Solicite anti-transglutaminase tecidual IgA e IgA total durante consumo de glúten.','Em deficiência de IgA, use testes apropriados de classe IgG. Em adultos, biópsias duodenais habitualmente confirmam o diagnóstico.'
   ],'Retirar o glúten antes da investigação pode negativar a sorologia e reduzir o rendimento da biópsia.',['gastro']],
   ['ccr','Uma pessoa assintomática tem teste imunoquímico fecal positivo. Outra apresenta anemia ferropriva inexplicada. Como muda a finalidade da colonoscopia?',[
    'Teste fecal positivo exige colonoscopia para completar a estratégia de rastreamento.','Na anemia ferropriva inexplicada a investigação é diagnóstica. Em homens e mulheres pós-menopausa, costuma incluir endoscopia alta e colonoscopia conforme o contexto.'
   ],'Repetir teste fecal positivo até negativar não encerra a avaliação.',['ccr','ferro']]
  ]),
  station('miastenia','Miastenia gravis e crise miastênica',[
   ['ocular','Ptose flutuante piora ao fim do dia, com diplopia e sem alteração pupilar. Que teste simples apoia a hipótese e como confirmar a investigação?',[
    'Fatigabilidade com pupilas preservadas sugere miastenia. Melhora da ptose após teste do gelo é um achado de apoio.','Investigue anticorpos anti-AChR. Se negativos e a suspeita persistir, considere anti-MuSK e testes eletrofisiológicos conforme o fenótipo.'
   ],'Teste do gelo negativo não exclui miastenia. Interprete-o especialmente no contexto de ptose.',['miastenia'],'discriminacao'],
   ['crise','Paciente com miastenia tem disfagia, tosse fraca e queda da capacidade vital. A saturação ainda está normal. Qual decisão é prioritária?',[
    'Considere crise iminente e intensifique monitorização, com avaliação precoce de via aérea e ventilação.','Trate fatores precipitantes e considere imunoglobulina IV ou plasmaférese em conjunto com a equipe especializada.'
   ],'A oximetria pode permanecer normal até fases tardias de hipoventilação. Avalie força bulbar e tendências de função ventilatória.',['miastenia']]
  ]),
  station('has','HAS secundária, resistente e emergências hipertensivas',[
   ['aldo','HAS resistente com hipocalemia e bicarbonato elevado. Qual hipótese e teste inicial, e quais interferências você checa?',[
    'Suspeite de hiperaldosteronismo primário e avalie aldosterona e renina com sua relação.','Corrija hipocalemia e considere os efeitos das medicações e condições de coleta sobre os resultados.'
   ],'Hipocalemia pode reduzir a aldosterona e mascarar o diagnóstico.',['aldo','has']],
   ['renovascular','Paciente com HAS de início abrupto, sopro abdominal e piora relevante da função renal após bloqueio do SRAA. Que diagnóstico precisa ser considerado e como investigá-lo?',[
    'Considere doença renovascular, especialmente com edema pulmonar abrupto recorrente ou achados vasculares.','Ultrassom Doppler de artérias renais pode ser exame inicial conforme experiência local. Angio-TC ou angio-RM dependem do contexto e da função renal.'
   ],'A alteração de creatinina isolada também ocorre com hipovolemia, diuréticos ou outras causas de injúria renal.',['has']],
   ['pistas-secundarias','Em um caso há crises de cefaleia, sudorese e palpitações. Em outro, roncos, apneias presenciadas e sonolência. Qual hipótese e investigação para cada um?',[
    'No primeiro, considere feocromocitoma e use metanefrinas plasmáticas livres ou urinárias fracionadas em condições adequadas.','No segundo, suspeite de apneia obstrutiva do sono e avalie com estudo do sono apropriado.'
   ],'Resistência aparente também exige conferir técnica de medida, adesão e efeito do avental branco.',['has'],'discriminacao'],
   ['emergencia','Dois pacientes têm PA 220/120 mmHg. Um está assintomático sem lesão aguda. O outro tem edema agudo de pulmão. Qual diferença determina a conduta?',[
    'A emergência hipertensiva é definida por lesão aguda de órgão-alvo.','No edema agudo de pulmão, conduza em ambiente monitorizado com estratégia IV ajustada à síndrome.','Sem lesão aguda, confirme a medida, investigue contexto e programe ajuste e seguimento sem redução IV abrupta.'
   ],'Metas diferem em dissecção aórtica, AVC e outras síndromes. O número isolado da PA não define o plano.',['has']]
  ]),
  station('hemato','Neoplasias hematológicas, linfomas e mieloma',[
   ['lmc','Leucocitose granulocítica com desvio à esquerda, basofilia e esplenomegalia. Qual exame confirma a hipótese principal?',[
    'O padrão favorece LMC. Demonstre BCR::ABL1 e caracterize a doença no contexto hematológico.'
   ],'Leucocitose por si só não distingue LMC de reação leucemoide.',['lmc']],
   ['lma','Paciente sangra, tem plaquetopenia e coagulopatia. O esfregaço mostra promielócitos anormais com feixes de bastonetes de Auer. Qual conduta não pode aguardar confirmação?',[
    'Suspeite de leucemia promielocítica aguda. Acione hematologia, inicie ATRA sob protocolo de emergência e dê suporte à coagulopatia.','Confirme PML::RARA urgentemente em paralelo.'
   ],'Aguardar o resultado molecular antes do ATRA expõe a risco de hemorragia fatal em quadro sugestivo.',['lpa']],
   ['llc-hodgkin','Adulto com linfocitose B clonal persistente e paciente com adenopatia, febre e sudorese noturna encharcante. Que exame discrimina as hipóteses?',[
    'Na suspeita de LLC, use imunofenotipagem do sangue e quantifique os linfócitos B clonais.','Na suspeita de linfoma, obtenha biópsia que preserve a arquitetura quando possível. No Hodgkin, imunofenótipo e células típicas sustentam o diagnóstico.','Sintomas B incluem febre inexplicada, sudorese noturna profusa e perda ponderal >10% em seis meses.'
   ],'Sintomas B ajudam a caracterizar o linfoma, mas não estabelecem subtipo.',['llc','linfoma'],'discriminacao'],
   ['mieloma','Paciente tem dor óssea, anemia normocítica, creatinina elevada e proteína monoclonal. Quais achados mudam gamopatia de vigilância para suspeita de mieloma ativo?',[
    'Procure dano atribuível ao clone pelo CRAB: hipercalcemia, disfunção renal, anemia e lesões ósseas.','Integre demonstração clonal e eventos definidores de mieloma, que também incluem biomarcadores SLiM conforme os critérios IMWG.'
   ],'Uma proteína monoclonal isolada não distingue MGUS de mieloma ativo.',['mieloma']]
  ]),
  station('adrenais','Cushing, Addison e crise adrenal',[
   ['cushing','Fraqueza proximal, equimoses fáceis, estrias violáceas e HAS. Como investigar hipercortisolismo antes de localizar a origem?',[
    'Investigue exposição a glicocorticoides primeiro.','Use teste inicial validado, como dexametasona em baixa dose, cortisol salivar noturno ou cortisol livre urinário conforme o perfil.','Confirme hipercortisolismo e só então use ACTH para orientar a localização.'
   ],'ACTH e cortisol sérico aleatórios não são testes iniciais de rastreio validados.',['cushing']],
   ['addison','Emagrecimento, hiperpigmentação, hipotensão, hiponatremia e hipercalemia. Como diferenciar insuficiência adrenal primária e central?',[
    'Na forma primária, cortisol baixo com ACTH alto e perda mineralocorticoide explicam o conjunto.','No paciente estável, organize avaliação com cortisol matinal e ACTH e confirme com teste de estímulo quando indicado.'
   ],'A aldosterona costuma ser preservada na forma central. Hipercalemia e hiperpigmentação favorecem a forma primária.',['adrenal'],'discriminacao'],
   ['crise','Paciente com suspeita de insuficiência adrenal chega com choque e hipoglicemia. O que fazer antes do resultado do cortisol?',[
    'Dê hidrocortisona IV imediatamente e faça reposição volêmica com solução isotônica. Corrija hipoglicemia prontamente.','Colha cortisol e ACTH antes do corticoide se puder fazê-lo sem retardar a estabilização.'
   ],'A confirmação laboratorial pode ser organizada após o tratamento da situação ameaçadora.',['adrenal']]
  ])
 ];
 const alta=[
  station('guillain-barre','Guillain-Barré e variantes',[
   ['classica','Uma semana após diarreia, adulto desenvolve fraqueza ascendente e arreflexia. Líquor do segundo dia tem proteína normal. Isso muda a hipótese ou a urgência?',[
    'O fenótipo é compatível com Guillain-Barré e a dissociação albuminocitológica pode faltar no início.','Monitore capacidade ventilatória, deglutição e disautonomia. Imunoglobulina IV ou plasmaférese são opções em doença com indicação de tratamento.'
   ],'Corticoide isolado não é tratamento eficaz para GBS. Líquor inicial normal não autoriza alta.',['guillain']],
   ['miller-fisher','Após infecção, paciente tem oftalmoplegia, ataxia e arreflexia sem fraqueza importante. Qual variante e quais sinais mudam a vigilância?',[
    'A tríade sugere síndrome de Miller Fisher. Anti-GQ1b pode apoiar o diagnóstico.','Avalie sobreposição com GBS, disfunção bulbar e respiratória. Alteração do nível de consciência também sugere reconsiderar o diagnóstico, incluindo encefalite de tronco de Bickerstaff.'
   ],'Oftalmoplegia isolada tem diferencial amplo. A tríade é mais informativa.',['guillain'],'discriminacao']
  ]),
  station('les-saf','LES, nefrite lúpica e síndrome antifosfolípide',[
   ['nefrite','Paciente com LES apresenta hematúria glomerular, proteinúria e piora renal. Quais dados sustentam atividade e por que discutir biópsia?',[
    'Quantifique a proteinúria e avalie sedimento, creatinina, anti-dsDNA e complemento.','Discuta biópsia na suspeita de nefrite clinicamente significativa. Classe e cronicidade orientam tratamento e prognóstico.'
   ],'FAN é um critério de entrada na classificação ACR/EULAR 2019 e, isoladamente, tem especificidade insuficiente para diagnosticar LES.',['les']],
   ['saf','Paciente com trombose venosa não provocada tem anticoagulante lúpico positivo uma vez. O que falta para sustentar SAF?',[
    'Documente o evento clínico e confirme persistência de anticorpos antifosfolípides relevantes em coletas separadas por pelo menos 12 semanas.','Considere interferência de anticoagulantes no ensaio. Na SAF trombótica de alto risco, especialmente tripla positividade, antagonista da vitamina K costuma ser preferido.'
   ],'Um teste positivo na fase aguda pode ser transitório. Critérios de classificação não substituem julgamento diagnóstico.',['saf']]
  ]),
  station('esclerose-multipla','Esclerose múltipla',[
   ['neurite','Adulta jovem tem redução visual monocular dolorosa e discromatopsia. A RM mostra lesões periventriculares e infratentoriais. Quais passos sustentam ou enfraquecem EM?',[
    'Reconheça uma síndrome desmielinizante típica e avalie RM cerebral, medular e do nervo óptico conforme a apresentação.','Demonstre o padrão de disseminação e aplique a versão dos critérios solicitada. Dados do líquor podem apoiar o diagnóstico.','Considere diagnósticos alternativos, especialmente NMOSD e MOGAD em apresentação atípica.'
   ],'Lesões inespecíficas na RM sem fenótipo clínico compatível podem gerar sobrediagnóstico.',['em']],
   ['surto','Paciente com EM volta a sentir déficit antigo enquanto está febril por ITU. Qual distinção evita tratamento desnecessário?',[
    'Déficit antigo que reaparece com febre pode ser pseudossurto. Trate o gatilho e reavalie.','Surto verdadeiro envolve sintomas neurológicos novos ou piora sustentada compatível com inflamação, após excluir infecção e outros precipitantes. Corticoide em alta dose pode abreviar surto incapacitante.'
   ],'Inicie avaliação de infecção antes de atribuir toda piora a um novo surto.',['em'],'discriminacao']
  ]),
  station('emergencias-onco','Emergências oncológicas e hematológicas',[
   ['neutropenia','Após quimioterapia, paciente tem 38,5 °C e 200 neutrófilos/mm³, sem foco claro. Qual passo não pode esperar?',[
    'Reconheça neutropenia febril e avalie alto risco e sinais de sepse.','Colete culturas sem atrasar antibiótico empírico. No alto risco, use cobertura antipseudomonas IV conforme protocolo local.'
   ],'A ausência de foco evidente é frequente na neutropenia.',['neutro','sepse']],
   ['lise','Após tratamento de linfoma volumoso, potássio e fosfato sobem, cálcio cai e creatinina aumenta. Qual síndrome e qual prioridade?',[
    'Suspeite de lise tumoral e trate distúrbios que ameaçam a vida, começando pela hipercalemia quando grave.','Avalie função renal, diurese e ácido úrico. Hidratação e estratégia hipouricemiante dependem do risco e da apresentação.'
   ],'Rasburicase é contraindicada na deficiência de G6PD. Suplementar cálcio em hipocalcemia assintomática pode aumentar precipitação cálcio-fosfato.',['lise','potassio']],
   ['hipercalcemia','Paciente oncológico tem sonolência, desidratação e hipercalcemia grave. Qual estratégia combina efeito rápido e controle sustentado?',[
    'Inicie hidratação isotônica conforme tolerância.','Em hipercalcemia grave, associe calcitonina de curta duração a antirreabsortivo adequado, considerando função renal e contexto.'
   ],'A calcitonina tem efeito rápido e perde eficácia após pouco tempo. Ela não substitui o tratamento sustentado.',['calcio']],
   ['compressao','Pessoa com câncer de próstata apresenta nova dor torácica vertebral, fraqueza em pernas e retenção urinária. Qual exame e qual urgência?',[
    'Suspeite de compressão medular metastática. Solicite RM urgente, idealmente de toda a coluna.','Acione a equipe de oncologia e coluna cedo e considere dexametasona prontamente diante de sinais neurológicos, conforme protocolo.'
   ],'Raio X normal não exclui compressão. Déficit esfincteriano aumenta a urgência.',['medula']]
  ]),
  station('diabetes-obesidade','Diabetes e obesidade',[
   ['criterios','Paciente assintomático tem HbA1c de 6,7% e glicemia de jejum de 108 mg/dL. Como confirmar o diagnóstico?',[
    'Na ausência de hiperglicemia inequívoca, confirme um teste alterado. Se os testes discordam, repita prontamente o que ultrapassou o limiar.','Avalie condições que distorcem HbA1c e use critérios de glicemia plasmática quando necessário.'
   ],'Anemia, alterações da sobrevida eritrocitária e variantes de hemoglobina podem interferir na HbA1c.',['dm']],
   ['cad-ehh','Adulto com diabetes em uso de inibidor de SGLT2 tem glicose 190 mg/dL, acidose e cetonemia elevada. Como distinguir esse quadro do estado hiperosmolar?',[
    'Considere cetoacidose com glicemia relativamente baixa. Cetonemia e acidose são decisivas.','No estado hiperosmolar, predominam hiperglicemia e hiperosmolalidade intensas sem cetose ou acidose significativa. Podem ocorrer quadros mistos.','No manejo da cetoacidose, monitore potássio e ajuste fluidos, insulina e dextrose para resolver a cetose com segurança.'
   ],'Glicemia moderada não exclui cetoacidose em quem usa SGLT2.',['dm'],'discriminacao'],
   ['obesidade','Paciente com DM2, obesidade e insuficiência cardíaca pergunta se basta perseguir a meta de HbA1c. Como priorizar?',[
    'Defina objetivos de glicemia, peso e proteção cardiorrenal.','Integre intervenção nutricional e atividade física à escolha de tratamento para obesidade. Considere medicação com benefício em IC, quando indicada, e opções que favoreçam perda de peso conforme perfil e tolerância.'
   ],'Diferentes classes têm benefícios distintos. Pressupor que toda terapia antidiabética beneficia IC ou reduz peso leva a erros.',['dm']],
   ['hipoglicemia','Pessoa com diabetes em uso de insulina tem glicemia 48 mg/dL. O que muda se estiver alerta e engolindo ou se estiver inconsciente?',[
    'Se estiver alerta e deglutindo com segurança, ofereça carboidrato de ação rápida e reavalie em cerca de 15 minutos.','Se não puder deglutir, use glicose IV ou glucagon conforme acesso e contexto. Investigue a causa e o risco de recorrência.'
   ],'Alimento por via oral com consciência rebaixada aumenta risco de aspiração.',['dm']]
  ]),
  station('sincope-crise','Síncope, crise convulsiva e estado de mal',[
   ['diferencial','Pessoa perde consciência em pé, após calor e náusea, tem breves abalos e recupera-se rapidamente. Que perguntas e exame inicial orientam a distinção?',[
    'Pródromo autonômico e recuperação rápida favorecem síncope. Movimentos breves podem acompanhar hipoperfusão cerebral.','Pergunte sobre posição, gatilhos, palpitações, mordedura lateral da língua e duração da confusão. Faça ECG e avalie pressão ortostática e risco cardíaco.'
   ],'Abalos não são exclusivos de epilepsia. Síncope durante esforço ou em decúbito exige atenção à causa cardíaca.',['sincope','epilepsia'],'discriminacao'],
   ['status','Crise tônico-clônica continua após cinco minutos. Qual sequência inicial você precisa lembrar?',[
    'Proteja via aérea, monitore, avalie glicemia e trate como estado de mal convulsivo.','Administre benzodiazepínico de primeira linha e, se persistir, avance para terapia de segunda linha conforme protocolo.'
   ],'A intervenção começa após cinco minutos de atividade convulsiva contínua. Não espere 30 minutos.',['epilepsia']]
  ]),
  station('hipercalemia','Hipercalemia, ECG e distúrbios do potássio',[
   ['ecg','Em paciente com IRA, potássio 7,0 mmol/L e QRS alargando. Em que ordem abordar coração, redistribuição e remoção?',[
    'Administre cálcio IV diante de alteração eletrocardiográfica para estabilizar o miocárdio.','Reduza temporariamente o potássio extracelular com insulina e glicose com monitorização. Considere beta-agonista como adjuvante.','Planeje remoção de potássio e trate a causa. Avalie diálise se grave e refratária ou no contexto renal apropriado.'
   ],'Cálcio não baixa o potássio. ECG normal também não exclui hipercalemia relevante.',['potassio','ritmo']],
   ['pseudo','Potássio 6,2 mmol/L em amostra hemolisada. O paciente está estável e sem história renal. Como conferir sem banalizar?',[
    'Avalie imediatamente o contexto clínico, ECG, medicações e função renal.','Repita rapidamente a coleta com técnica adequada. Se houver evidência de hipercalemia grave verdadeira, trate em paralelo conforme o risco.'
   ],'Hemólise sugere pseudohipercalemia. Ela também pode coexistir com hipercalemia verdadeira.',['potassio']]
  ])
 ];
 const intermediaria=[
  station('vasculites','Vasculites sistêmicas',[
   ['pulmao-rim','Hemoptise, hipoxemia, creatinina em ascensão e cilindros hemáticos. Qual síndrome e exames que alteram o diferencial?',[
    'Reconheça síndrome pulmão-rim com suspeita de hemorragia alveolar e glomerulonefrite rapidamente progressiva.','Investigue ANCA PR3/MPO, anti-MBG e outros marcadores conforme quadro, com avaliação nefrológica urgente e discussão de biópsia.'
   ],'ANCA isolado não fecha o diagnóstico e não exclui infecção ou doença anti-MBG.',['anca']],
   ['arterite','Pessoa com mais de 50 anos tem cefaleia temporal nova, claudicação mandibular e perda visual transitória. Qual conduta imediata?',[
    'Suspeite de arterite de células gigantes com risco visual. Inicie avaliação e tratamento urgente, organizando confirmação por imagem vascular ou biópsia conforme protocolo.'
   ],'Aguardar confirmação quando há isquemia visual pode atrasar o tratamento de uma complicação irreversível.',['reuma']]
  ]),
  station('miopatias','Miopatias inflamatórias',[
   ['dermato','Paciente tem dificuldade de subir escadas, força distal preservada e pápulas de Gottron. Como documentar a hipótese e ampliar a avaliação?',[
    'Fraqueza proximal e manifestações cutâneas típicas favorecem dermatomiosite. Avalie enzimas musculares, anticorpos e testes complementares conforme o caso.','Investigue disfagia e doença pulmonar. Planeje avaliação de neoplasia conforme idade, fenótipo e risco.'
   ],'Mialgia isolada não equivale a fraqueza objetiva. CK normal também não elimina todos os fenótipos.',['reuma']]
  ]),
  station('esclerose-sjogren','Esclerose sistêmica e Sjögren',[
   ['renal','Pessoa com esclerose sistêmica difusa apresenta elevação súbita da pressão e piora renal. Qual complicação e tratamento específico?',[
    'Suspeite de crise renal esclerodérmica. Avalie rapidamente função renal e sinais de microangiopatia.','IECA é o tratamento central da crise, sob monitorização especializada.'
   ],'Doses altas de glicocorticoide estão associadas a maior risco de crise renal.',['reuma']],
   ['sicca','Paciente tem xerostomia, olho seco e aumento persistente de parótida. Como investigar Sjögren e o que acrescenta o achado de parótida?',[
    'Revise medicamentos e outras causas de secura. Use avaliação objetiva lacrimal ou salivar, anti-SSA/Ro e considere biópsia de glândula salivar menor quando indicada.','Aumento parotídeo persistente ou assimétrico pede avaliação de outras causas, incluindo linfoma.'
   ],'Sintomas de secura isolados têm muitas causas e não confirmam a doença.',['reuma']]
  ]),
  station('infeccoes','Infecções, sepse, pneumonia e ITU complicada',[
   ['sepse','Paciente com suspeita de infecção, hipotensão persistente, alteração mental e hipoperfusão. O que você faz em paralelo na primeira avaliação?',[
    'Avalie perfusão, colha lactato e culturas se isso não atrasar a terapia.','Inicie antibiótico imediato quando houver choque séptico ou alta probabilidade de sepse, com fluidos e reavaliações.','Use noradrenalina se indicada para hipotensão persistente e organize controle do foco.'
   ],'Lactato isolado não define sepse. A resposta clínica à reposição orienta sua continuidade.',['sepse']],
   ['pleura','Paciente com pneumonia mantém febre e desenvolve derrame pleural loculado. Qual achado muda a decisão entre antibiótico isolado e drenagem?',[
    'Avalie o derrame por imagem e faça amostragem quando indicada. Pus, microbiologia positiva ou perfil bioquímico compatível com derrame parapneumônico complicado sustentam avaliação para drenagem.','Interprete pH pleural em conjunto com loculações, volume e quadro clínico.'
   ],'O derrame pleural associado à pneumonia pode precisar de controle de foco mesmo com antibiótico adequado.',['pah','sepse']],
   ['pulmao','Infiltrado novo no quarto dia de internação, febre e secreção respiratória. Como difere da abordagem de uma PAC sem fatores de resistência?',[
    'Considere pneumonia hospitalar pelo momento de início e avalie diagnósticos alternativos.','Escolha cobertura conforme gravidade, riscos de resistência e dados locais, colha amostras quando indicadas e ajuste após resultados.'
   ],'A internação ou a broncoaspiração isoladas não justificam automaticamente toda cobertura possível. Considere pneumonite química e complicações pleurais.',['pac','pah']],
   ['itu','Paciente com febre, piúria, cálculo ureteral e hidronefrose chega instável. Além do antibiótico, o que muda o prognóstico?',[
    'Reconheça infecção de trato obstruído. Inicie suporte e antimicrobiano e solicite descompressão urológica urgente como controle de foco.'
   ],'Antibiótico isolado é insuficiente quando persiste foco obstruído e infectado.',['itu','sepse']],
   ['bacteremia','Duas hemoculturas crescem S. aureus em paciente com prótese valvar. Por que não basta repetir o exame e aguardar?',[
    'Trate como bacteremia clinicamente significativa. Investigue endocardite e focos secundários, obtenha culturas de seguimento e avalie controle do foco.','Na presença de prótese ou forte suspeita, considere ecocardiografia transesofágica mesmo com estudo transtorácico negativo.'
   ],'S. aureus em sangue exige avaliação ativa antes de concluir contaminação.',['esc','infeccoes']],
   ['c-difficile','Após antibiótico, paciente apresenta diarreia aquosa nova e dor abdominal. Quem deve ser testado para C. difficile?',[
    'Teste paciente sintomático com diarreia nova clinicamente relevante sem explicação melhor, usando o algoritmo local.','Interprete o resultado molecular com o contexto e, quando utilizado, o teste de toxina.'
   ],'Teste positivo em pessoa assintomática ou com fezes formadas pode refletir colonização.',['infeccoes']]
  ]),
  station('neuropatias','Outras neuropatias periféricas',[
   ['distal','Paciente tem parestesias simétricas em pés há um ano e reflexos aquileus reduzidos. Qual padrão e investigação inicial?',[
    'Localize como polineuropatia distal simétrica. Revise diabetes, álcool, medicações e exposições.','Glicemia, vitamina B12 com metabólitos quando indicados e imunofixação sérica têm rendimento na investigação de causa.'
   ],'Progressão rápida, assimetria, fraqueza proximal importante e disautonomia precoce exigem investigação ampliada.',['neuropatia']]
  ])
 ];
 const complementar=[
  station('ic','Insuficiência cardíaca, dispneia e síndrome congestiva',[
   ['congestao','Paciente com ortopneia, jugulares ingurgitadas, edema e linhas B bilaterais. Que síndrome integra os dados e qual exame define o fenótipo cardíaco?',[
    'O conjunto sugere congestão sistêmica e pulmonar. Integre ECG, radiografia, função renal e peptídeos natriuréticos conforme cenário.','O ecocardiograma avalia função ventricular, valvas, pressão e diagnósticos alternativos.'
   ],'Linhas B mostram síndrome intersticial e também ocorrem em causas não cardiogênicas. Use a distribuição e o restante do exame.',['ic']],
   ['edema-pulmonar','Paciente com edema pulmonar hipertensivo apresenta trabalho respiratório intenso. Como a pressão arterial e a perfusão orientam a conduta inicial?',[
    'Avalie oxigenação e suporte ventilatório precocemente. Ventilação não invasiva pode ser apropriada se não houver contraindicação.','Diurético IV é útil na congestão. Vasodilatador pode ser considerado com pressão adequada, especialmente no cenário hipertensivo.','Hipotensão e sinais de baixo débito mudam a prioridade para avaliação de choque.'
   ],'Uma única estratégia de diurético e vasodilatador para todo paciente dispneico ignora o fenótipo hemodinâmico.',['ic']]
  ]),
  station('pericardio','Pericardite, derrame, tamponamento e constrição',[
   ['pericardite','Dor torácica ventilatório-dependente melhora ao inclinar-se para frente. Há supra de ST difuso e depressão de PR. O que favorece pericardite e o que precisa ser excluído?',[
    'Dor típica, atrito, alterações difusas de ST/PR e derrame novo são achados de apoio para pericardite.','Avalie ECG, troponina e ecocardiograma. Considere SCA e outras causas graves de dor pelo padrão clínico e hemodinâmico.'
   ],'Supra difuso apoia pericardite, mas não autoriza ignorar isquemia diante de padrão regional, alterações recíprocas ou quadro compatível.',['esc'],'discriminacao'],
   ['constricao','Paciente tem ascite, turgência jugular que piora à inspiração e história de pericardite. Como distinguir constrição de doença miocárdica restritiva?',[
    'Considere constrição e avalie a interdependência ventricular e as variações respiratórias ao Doppler.','Use TC ou RM quando indicado para avaliar o pericárdio e complemente com hemodinâmica em casos selecionados.'
   ],'Espessura pericárdica normal não exclui constrição. A interpretação depende da fisiologia de enchimento.',['esc'],'discriminacao'],
   ['tamponamento','Com derrame pericárdico, paciente fica hipotenso e taquicárdico, com jugulares ingurgitadas. Qual dado muda a decisão além do tamanho do derrame?',[
    'Identifique sinais de comprometimento hemodinâmico. Colapso de câmaras direitas e variação respiratória no eco podem apoiar tamponamento.','Em tamponamento instável, acione equipe para drenagem urgente e dê suporte em paralelo.'
   ],'Derrame de pequena monta pode causar tamponamento se instalado rapidamente. Constrição é outro mecanismo de congestão e restrição ao enchimento.',['esc']]
  ]),
  station('tromboembolismo','TVP e tromboembolismo pulmonar',[
   ['probabilidade','Paciente oncológico e acamado desenvolve dispneia súbita e edema unilateral. Em que cenário o dímero-D ajuda e em qual atrasa?',[
    'Estime probabilidade clínica. Em probabilidade baixa ou intermediária e conforme o algoritmo, um dímero-D negativo pode excluir TEP.','Em alta probabilidade, priorize imagem apropriada. Use ultrassom compressivo na investigação de TVP conforme o caso.'
   ],'Dímero-D positivo tem baixa especificidade, especialmente em câncer e internação.',['ep']],
   ['instavel','Há suspeita de TEP em paciente com choque e transporte inseguro para tomografia. Quais dados de beira-leito podem sustentar a decisão urgente?',[
    'Integre a probabilidade clínica, ecocardiograma para sobrecarga ventricular direita e ultrassom de membros inferiores quando possível.','Organize estabilização e avaliação urgente de reperfusão e contraindicações no TEP de alto risco.'
   ],'Sobrecarga de VD isolada também ocorre em hipertensão pulmonar crônica e outras causas de choque.',['ep']]
  ]),
  station('dpoc','DPOC exacerbada, gasometria e insuficiência respiratória',[
   ['ventilacao','Paciente com DPOC tem dispneia, pH 7,28 e PaCO₂ 62 mmHg. Que distúrbio há e quando considerar ventilação não invasiva?',[
    'O quadro mostra acidose respiratória com retenção de CO₂. Compare bicarbonato e gasometrias prévias para avaliar componente crônico.','Considere ventilação não invasiva na insuficiência respiratória hipercápnica acidótica se não houver contraindicações. Titule oxigênio e reavalie a gasometria.'
   ],'Em exacerbação com risco de hipercapnia, alvo habitual inicial de SpO₂ é 88–92%. Deterioração ou incapacidade de proteger via aérea muda a estratégia.',['dpoc','gaso']],
   ['diferencial','Pessoa com DPOC chega com edema, ortopneia e turgência jugular além de sibilos. Como evitar atribuir toda dispneia à obstrução?',[
    'Investigue congestão, pneumonia, TEP e outros gatilhos ou diagnósticos coexistentes conforme clínica.','Compare secreção e padrão respiratório com exame cardiovascular, ECG e imagem torácica.'
   ],'Sibilo pode ocorrer na congestão pulmonar. O rótulo prévio de DPOC não determina a etiologia do episódio.',['dpoc','ic']]
  ]),
  station('renal','IRA, DRC e uropatia obstrutiva',[
   ['obstrucao','Creatinina aumenta em paciente com próstata aumentada, oligúria e globo vesical. Qual ação discrimina e trata a hipótese inicial?',[
    'Investigue retenção e obstrução com exame e ultrassom vesical ou renal conforme o caso. Faça descompressão da retenção quando indicada.','Monitore função renal, eletrólitos e débito após alívio por risco de diurese pós-obstrutiva.'
   ],'Obstrução infectada demanda antibiótico e controle urgente do foco em conjunto com urologia.',['ira','itu']],
   ['drc','Paciente tem eTFG reduzida pela primeira vez e albuminúria. Como estabelecer cronicidade e estratificar risco?',[
    'Procure valores prévios e sinais de cronicidade. DRC requer alteração de estrutura ou função renal por pelo menos três meses.','Classifique por causa, eTFG e albuminúria. Considere causas agudas antes de rotular DRC.'
   ],'Um resultado isolado durante doença aguda pode representar IRA ou IRA sobre DRC.',['kdigo']],
   ['dialise','Paciente com IRA tem hipercalemia refratária e edema pulmonar apesar do manejo inicial. Que dado orienta terapia renal substitutiva urgente?',[
    'Distúrbios hidroeletrolíticos, ácido-base ou volêmicos ameaçadores e refratários sustentam avaliação para terapia renal substitutiva urgente.'
   ],'Um valor isolado de ureia ou creatinina tem utilidade limitada como indicação.',['ira','potassio']]
  ]),
  station('gasometria','Gasometria, sódio e distúrbios ácido-base',[
   ['sodio','Um paciente com sódio 112 mmol/L apresenta convulsão. Qual prioridade e o que monitorar após estabilizar?',[
    'Reconheça hiponatremia gravemente sintomática e use solução salina hipertônica conforme protocolo de emergência.','Monitore sódio e diurese de perto e respeite os limites de correção, especialmente em hiponatremia crônica e alto risco de desmielinização osmótica.'
   ],'A meta inicial é controlar sintomas com elevação limitada do sódio. Normalização rápida aumenta o risco neurológico.',['sodio']],
   ['winter','Gasometria: pH 7,20, bicarbonato 12 mEq/L e PaCO₂ 32 mmHg. A compensação está adequada?',[
    'Trata-se de acidose metabólica. Pela fórmula de Winter, a PaCO₂ esperada é 1,5 × 12 + 8 ± 2, ou 24–28 mmHg.','Em 32 mmHg, há componente respiratório acidótico associado. Investigue causa e calcule o ânion gap com os eletrólitos disponíveis.'
   ],'PaCO₂ abaixo de 40 mmHg pode ainda ser inadequadamente alta para a acidose metabólica.',['gaso']]
  ]),
  station('anemias','Anemias e interpretação do hemograma',[
   ['ferro','Paciente tem anemia microcítica e ferritina baixa. Em outro, há inflamação e ferritina aparentemente normal. O que muda na leitura?',[
    'Ferritina baixa favorece deficiência de ferro. Em inflamação, avalie ferritina junto à saturação de transferrina e ao contexto.','Investigue a origem da deficiência conforme idade e risco, incluindo perda gastrointestinal em adultos com indicação.'
   ],'Reposição de ferro não encerra a investigação de perda oculta.',['ferro']],
   ['reticulocitos','Paciente anêmico tem reticulócitos elevados, icterícia indireta e LDH alto. Como comparar hemólise com perda sanguínea?',[
    'Reticulocitose sugere resposta medular à perda ou destruição. Bilirrubina indireta, LDH, haptoglobina e esfregaço ajudam a identificar hemólise.','Se houver suspeita de hemólise imune, teste direto de antiglobulina ajuda na diferenciação.'
   ],'Interprete reticulócitos em relação à gravidade da anemia. Resposta pode ser atenuada por carência concomitante ou disfunção medular.',['ferro','reuma']]
  ]),
  station('hda','Hemorragia digestiva alta e choque',[
   ['abordagem','Pessoa apresenta melena, hematêmese e hipotensão, sem cirrose conhecida. Quais prioridades vêm antes de definir a etiologia?',[
    'Reavalie via aérea, perfusão e necessidade de ressuscitação. Obtenha acessos e exames incluindo tipagem conforme o caso.','Organize endoscopia após estabilização. Procure pistas de hipertensão portal, pois elas acrescentam medidas específicas precoces.'
   ],'Hemoglobina inicial pode subestimar a magnitude do sangramento agudo. Decida pela hemodinâmica e pelo conjunto clínico.',['hda','portal']]
  ]),
  station('avc-delirium','AVC, disfagia e delirium',[
   ['avc','Paciente tem afasia e hemiparesia súbitas há 70 minutos. Qual dado temporal e qual exame não podem faltar antes de decidir a estratégia?',[
    'Estabeleça quando o paciente foi visto bem pela última vez e cheque glicemia.','Faça neuroimagem urgente para excluir hemorragia. Avalie elegibilidade para reperfusão e imagem vascular conforme protocolo de AVC.'
   ],'Não administre antiagregante antes de excluir hemorragia. Avalie deglutição antes de oferta oral.',['avc']],
   ['delirium','Idoso internado oscila entre sonolência e agitação e não sustenta atenção. Qual síndrome e como abordar precipitantes?',[
    'Alteração aguda e flutuante da atenção e da cognição sugere delirium. Procure infecção, hipóxia, distúrbios metabólicos, dor, retenção urinária e medicamentos.','Priorize medidas ambientais, revisão medicamentosa e tratamento do gatilho.'
   ],'Agitação isolada não define delirium. A forma hipoativa é comum e passa despercebida.',['delirium']]
  ]),
  station('onco-paliativos','Neoplasias avançadas, complicações e paliativos',[
   ['svcs','Pessoa com câncer de pulmão apresenta edema facial, circulação colateral torácica e dispneia. O que priorizar na investigação?',[
    'Considere síndrome da veia cava superior e avalie imediatamente sinais de comprometimento de via aérea, neurológico ou hemodinâmico.','Imagem contrastada do tórax ajuda a localizar obstrução e trombose. Coordene abordagem urgente e investigação etiológica conforme gravidade.'
   ],'Tratamento definitivo depende da causa e da urgência. A mesma apresentação pode ocorrer por trombose associada a cateter.',['paliativos','esc']],
   ['metas','Paciente com neoplasia avançada e dispneia teme que cuidados paliativos signifiquem suspender tratamento. Como conduzir a conversa?',[
    'Explore o sintoma, valores, entendimento do prognóstico e preferências. Avalie causas tratáveis de dispneia compatíveis com os objetivos.','Integre alívio de sintomas e apoio ao paciente e à família junto ao cuidado oncológico quando indicado.'
   ],'Cuidados paliativos podem acompanhar tratamento antineoplásico desde cedo.',['paliativos']]
  ]),
  station('dap','Doença arterial periférica e pé diabético',[
   ['isquemia','Paciente diabético tem úlcera no pé, pulsos reduzidos e índice tornozelo-braquial muito elevado. Como investigar perfusão?',[
    'Índice muito elevado pode sinalizar artérias incompressíveis. Considere pressão digital ou índice dedo-braquial e Doppler conforme disponibilidade.','Avalie infecção, profundidade da ferida e necessidade de avaliação vascular. Controle de pressão no local da úlcera integra o manejo.'
   ],'Neuropatia mascara dor. A ausência de dor não exclui isquemia ou infecção.',['dm','esc']]
  ]),
  station('hipofise','Hipófise, apoplexia e outras doenças neuroendócrinas',[
   ['apoplexia','Pessoa com adenoma hipofisário tem cefaleia súbita, déficit visual, oftalmoplegia e hipotensão. Qual hipótese e qual eixo exige ação imediata?',[
    'Suspeite de apoplexia hipofisária. Estabilize, avalie insuficiência adrenal aguda e administre hidrocortisona se houver instabilidade ou indicação clínica.','Solicite RM da sela com avaliação urgente por endocrinologia e neurocirurgia.'
   ],'Correção do eixo adrenal precede reposição tireoidiana se houver suspeita de comprometimento dos dois eixos.',['hipofise']],
   ['acromegalia','Paciente com crescimento de mãos e pés, sudorese, apneia do sono e diabetes recente. Qual avaliação bioquímica inicia a investigação?',[
    'Dose IGF-1 com referência ajustada para idade. Em resultados equívocos, repita o teste com ensaio validado e considere teste oral de tolerância à glicose com avaliação de GH.','Após avaliação bioquímica coerente, use RM de sela para investigar a etiologia.'
   ],'GH aleatório sofre variação pulsátil. Um valor isolado tem utilidade limitada para rastrear acromegalia.',['acromegalia']],
   ['hiperprl','Paciente com galactorreia tem prolactina elevada e alteração menstrual. Que causas você checa antes de concluir prolactinoma?',[
    'Exclua gestação, hipotireoidismo primário, fármacos e outras causas de elevação. Investigue a hipófise conforme magnitude, persistência e contexto.','Se houver massa grande com prolactina inesperadamente baixa, discuta diluição para investigar efeito gancho.'
   ],'Massa selar pode elevar prolactina por efeito de haste. O achado não define automaticamente prolactinoma.',['hipofise']]
  ]),
  station('pocus','POCUS na dispneia, choque e ascite',[
   ['pulmao','Pessoa com dispneia tem linhas B simétricas em múltiplas regiões. Qual a interpretação e como evitar fechar IC só pelo POCUS?',[
    'Linhas B difusas sugerem síndrome intersticial. Integre distribuição, aspecto da linha pleural, função cardíaca, exame e contexto.','Na investigação à beira-leito, procure derrame, consolidação e outros achados conforme a hipótese.'
   ],'Linhas B também podem ocorrer em pneumonia intersticial e edema não cardiogênico.',['pocus','ic']],
   ['choque','Paciente com choque tem derrame pericárdico e colapso diastólico de VD ao ultrassom focado. Como confirmar a relevância do achado?',[
    'Correlacione derrame e colapso com pressão, perfusão, exame e ventilação. O conjunto pode sustentar tamponamento com necessidade de intervenção urgente.','Se houver dúvida e estabilidade para investigação, complemente com ecocardiografia diagnóstica.'
   ],'Um exame focado tem limitações de janela e não substitui a avaliação completa quando ela muda a conduta.',['pocus','esc']],
   ['ascite','Antes de paracentese, o ultrassom mostra uma pequena lâmina líquida perto de alças. O que a imagem deve permitir que você decida?',[
    'Confirme líquido livre, procure janela acessível com profundidade segura e evite alças, órgãos e vasos da parede.','Se não houver janela adequada, solicite auxílio para abordagem guiada conforme a urgência.'
   ],'Identificar ascite no POCUS não equivale a confirmar que há espaço seguro para punção.',['ascite']]
  ]),
  station('telemedicina','Telemedicina, sigilo e decisão de atendimento presencial',[
   ['triagem','Em teleconsulta, paciente relata dor torácica súbita com sudorese. Qual decisão é prioritária e como registrá-la?',[
    'Reconheça sinal de alarme e oriente atendimento emergencial presencial conforme gravidade e recursos locais.','Registre sintomas, limitações do exame remoto, orientação, consentimento e encaminhamento em prontuário protegido.'
   ],'Prescrição remota ou observação em casa não substitui encaminhamento diante de suspeita de urgência.',['tele']]
  ])
 ];
 return {sources,groups:[
  {id:'maxima',label:'Prioridade máxima',stations:maxima},
  {id:'alta',label:'Prioridade alta',stations:alta},
  {id:'intermediaria',label:'Cobertura obrigatória',stations:intermediaria},
  {id:'complementar',label:'Complementos clínicos e demais temas de P1/P2',stations:complementar}
 ]};
})();
