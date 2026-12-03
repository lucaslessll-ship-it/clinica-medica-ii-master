/* Questões ORIGINAIS N2-N3 da revisão P1; não são cópias de avaliações. */
(()=>{
 const q=[]; const Q=(t,caseText,choices,a,why,level=3)=>q.push({t,q:caseText,o:choices,a,why,level});
 // Infecções
 Q('p1inf','Idoso com foco pulmonar, confusão e PA 78/45, lactato 4,3. Qual abordagem inicial é mais adequada?', ['Antimicrobianos oportunos, culturas sem atrasar, cristaloide com reavaliação e vasopressor se necessário','Aguardar identificação do agente para tratar','Usar qSOFA negativo para excluir sepse','Alta com antibiótico oral sem reavaliação'],0,'Choque séptico exige avaliação e ressuscitação imediata; culturas não devem atrasar tratamento.');
 Q('p1inf','Paciente com bacteremia por S. aureus, febre persistente e sopro novo. Qual exame de imagem tem papel central?', ['Ecocardiograma, incluindo transesofágico se suspeita alta','Ultrassom de tireoide isolado','RX de joelho como investigação completa','TC de abdome sem avaliação valvar'],0,'Bacteremia por S. aureus e sopro justificam investigação de endocardite por ECO, com TEE se indicado.');
 Q('p1inf','Endocardite de valva nativa com hemocultura MSSA e sem alergia relevante: melhor antibiótico definitivo dentre as opções?', ['Oxacilina ou cefazolina, segundo protocolo e suscetibilidade','Vancomicina sempre, inclusive se MSSA','Metronidazol isolado','Azitromicina isolada'],0,'Betalactâmicos antiestafilocócicos são preferidos em MSSA, salvo contraindicações.');
 Q('p1inf','Paciente com cálculo obstrutivo, hidronefrose, febre e hipotensão. Qual é a prioridade além de antibiótico?', ['Descompressão urgente do sistema urinário','Nitrofurantoína isolada por 3 dias','Aguardar resolução espontânea durante meses','Tratar bacteriúria sem avaliação de obstrução'],0,'Obstrução infectada é emergência urológica que exige controle do foco.');
 Q('p1inf','Suspeita de meningite bacteriana com instabilidade e déficit focal. Conduta correta?', ['Culturas e antibiótico imediato sem atrasar por TC/PL, com investigação segura subsequente','Punção imediata apesar de risco de herniação','Aguardar TC em 12h antes de qualquer ATB','Tratar apenas cefaleia'],0,'Antibiótico não deve atrasar por neuroimagem ou PL; avaliar risco antes da punção.');
 Q('p1inf','Paciente grave com pneumonia, SpO₂ 85% e CURB-65 = 1. A principal interpretação é:', ['Hipoxemia e gravidade clínica prevalecem sobre escore isolado','Escore baixo impõe alta independentemente da SpO₂','Sem febre significa ausência de infecção','Dispensa imagem e oximetria'],0,'Escore é apoio, não substitui risco de insuficiência respiratória.');
 // Arritmias
 Q('p1arr','Mulher com FA paroxística, 66 anos, hipertensa, sem outros fatores. Pela ESC 2024, CHA₂DS₂-VA é:', ['2, devendo-se avaliar anticoagulação oral','0, porque FA se reverteu','1, pois sexo feminino soma ponto nessa versão','4, por todo episódio de palpitação'],0,'Idade 65–74 vale 1, HAS vale 1; sexo não entra no CHA₂DS₂-VA.');
 Q('p1arr','FA com dor isquêmica e hipotensão atribuídas à arritmia: intervenção inicial prioritária?', ['Cardioversão elétrica sincronizada','Alta após ECG','Verapamil oral isolado antes de estabilizar','Aguardar anticoagulação de 3 meses sem agir'],0,'Instabilidade hemodinâmica por FA requer cardioversão imediata.');
 Q('p1arr','TSV regular de QRS estreito, paciente estável, início súbito. Primeiro tratamento usual?', ['Manobra vagal supervisionada, seguida de adenosina se necessária','Desfibrilação em qualquer ritmo','Amiodarona crônica obrigatória','Anticoagulação imediata sem investigação'],0,'Algoritmo de TSV estável inicia por vagal/adenosina em ambiente monitorizado.');
 Q('p1arr','Paciente com QT longo e TV polimórfica com choque circulatório e pulso: decisão elétrica?', ['Choque não sincronizado imediato','Somente magnésio e espera','Cardioversão sincronizada apesar da impossibilidade de sincronização','Aguardar ECG de 12 derivações em 30 min'],0,'TV polimórfica instável requer choque não sincronizado quando sincronização é impossível.');
 Q('p1arr','Idoso com BAV total, FC 28 e confusão, PA 68/42: conduta?', ['Preparar marcapasso e suporte, tratar bradicardia instável','Observar 48 horas sem monitorizar','Beta-bloqueador IV','Apenas manobra vagal'],0,'BAV avançado instável exige suporte/estimulação; atropina pode ser ineficaz.');
 Q('p1arr','FA com pré-excitação e taquicardia irregular de QRS largo: qual é a conduta insegura?', ['Bloqueio isolado do nó AV com verapamil/diltiazem','Avaliar instabilidade hemodinâmica','Monitorização em serviço de emergência','Consultoria especializada'],0,'Bloqueadores nodais podem acelerar condução pela via acessória em FA pré-excitada.');
 // HAS
 Q('p1has','Paciente controlado em consultório e MRPA, mas utiliza quatro classes para PA adequada. Como classificar?', ['HAS resistente controlada após excluir pseudorresistência','Normotensão sem HAS','Hipertensão mascarada obrigatória','Apenas hipertensão do avental branco'],0,'Controle com ≥4 drogas integra definição operacional de HAS resistente controlada.');
 Q('p1has','HAS difícil controle desde os 30 anos, K 2,3 e câimbras. Triagem apropriada?', ['Aldosterona/renina com K e correção de hipocalemia','TC adrenal isolada como primeiro exame definitivo','Catecolaminas urinárias como exame exclusivo','T4L isolado'],0,'Padrão sugere hiperaldosteronismo; K baixo pode falsear aldosterona.');
 Q('p1has','Paciente com PA 220/120 e edema agudo de pulmão. Qual classificação?', ['Emergência hipertensiva por dano agudo de órgão-alvo','Elevação assintomática sem lesão','Síndrome do avental branco','Hipotensão ortostática'],0,'A gravidade decorre da lesão aguda, não apenas do número da PA.');
 Q('p1has','Hipertenso com cefaleia paroxística, palpitações e sudorese profusa. Exame inicial dirigido?', ['Metanefrinas plasmáticas livres ou urinárias fracionadas','Hemoglobina glicada apenas','Troponina isolada para fechar etiologia','Dosagem única de TSH como diagnóstico definitivo'],0,'Tríade catecolaminérgica sugere feocromocitoma.');
 Q('p1has','Na suspeita de feocromocitoma, qual estratégia farmacológica é perigosamente invertida?', ['Iniciar beta-bloqueio antes do alfa-bloqueio','Preparar avaliação endócrina','Investigar metanefrinas','Aferir pressão em diferentes contextos'],0,'Beta isolado pode precipitar crise por vasoconstrição alfa não oposta.');
 Q('p1has','Paciente assintomático com PA 185/110 sem sinais de lesão aguda: qual raciocínio?', ['Repetir medidas, investigar sintomas/órgãos e ajustar tratamento sem reduzir abruptamente','Administrar IV de rotina para normalizar em 15 minutos','Fazer trombólise imediata','Diagnosticar AVC mesmo sem sintomas'],0,'Não existe indicação de redução agressiva sem emergência de órgão-alvo.');
 // DM
 Q('p1dm','Paciente assintomático, jejum 126 mg/dL e HbA1c 6,3%. Próximo passo mais adequado?', ['Confirmar alteração diagnóstica, considerando limitações de cada teste','Negar DM definitivamente pela HbA1c','Insulina IV imediata','Diagnosticar DM1 autoimune sem exames'],0,'Discordância em assintomáticos requer confirmação por teste adequado.');
 Q('p1dm','DM2 com HbA1c 6,7%, RAC 330 mg/g persistente e TFG reduzida. Conduta conceitual?', ['Otimizar proteção cardiorrenal mesmo com HbA1c próxima da meta','Afirmar ausência de DRC porque EAS não mostrou proteína','Suspend­er todo bloqueio SRAA automaticamente','Ignorar potássio ao considerar finerenona'],0,'Albuminúria persistente aumenta risco e indica terapias protetoras sob critérios.');
 Q('p1dm','Paciente em iSGLT2 com vômitos, dor abdominal, glicemia 230, cetonemia alta e acidose de gap alto:', ['Cetoacidose diabética potencialmente euglicêmica','Hipoglicemia grave','EHH isolado sem acidose','Hipotireoidismo subclínico'],0,'Inibidor SGLT2 pode produzir CAD com glicemia menos elevada.');
 Q('p1dm','CAD com K 2,8 mEq/L, pH 7,12, glicemia 420. Prioridade antes da insulina?', ['Reposição de potássio e monitorização','Insulina IV antes de qualquer eletrólito','Furosemida para baixar K','Bicarbonato rotineiro sem outros critérios'],0,'Insulina desloca K para células e pode causar arritmia com hipocalemia grave.');
 Q('p1dm','Paciente inconsciente com glicemia 32 mg/dL. Melhor conduta imediata?', ['Glicose IV ou glucagon conforme disponibilidade/protocolo','Dar suco por boca','Manter em jejum sem agir','Aguardar HbA1c'],0,'Paciente inconsciente não pode receber carboidrato por via oral devido a aspiração.');
 Q('p1dm','Paciente com DM2 e ASCVD estabelecida, HbA1c 6,9%. Qual escolha reflete ADA/SBD recentes?', ['Considerar terapia GLP-1 RA/iSGLT2 com benefício cardiovascular independentemente da HbA1c','Adicionar sulfonilureia exclusivamente porque A1c <7','Suspender toda terapia por meta alcançada','Não avaliar rim ou coração'],0,'Risco cardiovascular e renal têm metas independentes de controle glicêmico.');
 // Tireóide I
 Q('p1tir1','Mulher com tremor, taquicardia, perda ponderal, TSH suprimido. Melhor avaliação inicial?', ['T4L/T3 e etiologia conforme história e TRAb/TSI','Cortisol sozinho confirma Graves','Antitiroglobulina isolada distingue todas as causas','Não solicitar mais exames'],0,'TSH baixo define necessidade de quantificar hormônio e determinar mecanismo.');
 Q('p1tir1','Em tratamento com metimazol, mulher apresenta febre 39 e odinofagia. Conduta inicial?', ['Suspender fármaco e solicitar hemograma com diferencial com urgência','Aumentar metimazol','Considerar quadro benigno e esperar uma semana','Dar amoxicilina sem investigar neutrófilos'],0,'Agranulocitose por tionamida é emergência potencial.');
 Q('p1tir1','Tireotoxicose acompanhada de dor cervical importante, VHS elevado e baixa captação sugere:', ['Tireoidite subaguda destrutiva','Graves clássico de hiperprodução','Prolactinoma','Síndrome de Cushing'],0,'Destruição glandular libera estoque hormonal; antitireoidianos não ajudam no mecanismo.');
 Q('p1tir1','TSH 8 e T4 livre normal após doença recente. Interpretação correta?', ['Hipotireoidismo subclínico possível, confirmar e contextualizar','Hipotireoidismo clínico inevitável','Crise tireotóxica','Doença de Graves comprovada'],0,'T4L normal diferencia subclínico; repetição e contexto orientam decisão.');
 Q('p1tir1','Hipopituitarismo com T4L baixo e TSH normal. Antes de iniciar levotiroxina, qual eixo deve ser avaliado?', ['Cortisol/ACTH pela possibilidade de insuficiência adrenal','Apenas colesterol LDL','Troponina sem contexto','Calcitonina isolada'],0,'T4 pode precipitar crise adrenal em insuficiência não tratada.');
 Q('p1tir1','Qual fator clínico orienta diferenciar Graves de tireoidite?', ['Oftalmopatia, TRAb e padrão de produção/captação','Somente TSH baixo','Dor abdominal sem outros dados','Potássio plasmático'],0,'TSH suprimido ocorre em ambos, mas fisiopatologia e terapias divergem.');
 // Tireóide II
 Q('p1tir2','Nódulo tireoidiano benigno/baixo risco de 9 mm, TSH normal, sem linfonodos: decisão usual?', ['Não indicar PAAF imediata; seguir sistema TI-RADS e recomendações de vigilância','PAAF obrigatória em qualquer nódulo','Tireoidectomia total imediata','Radioiodo universal'],0,'Indicação é definida por risco ultrassonográfico, tamanho e contexto.');
 Q('p1tir2','Paciente com crise tireotóxica, febre, delirium e FC 165. Melhor princípio de tratamento?', ['UTI e terapia multimodal com sequência apropriada, tratando precipitante','Aguardar normalizar TSH em consulta','Apenas iodo antes de bloquear síntese','Aspirina e alta imediata'],0,'Crise é emergência clínica; iodeto após tionamida se usada e monitorização intensiva.');
 Q('p1tir2','Paciente UTI sepse, T3 baixo, TSH baixo-normal e T4L limítrofe, em amiodarona e corticoide:', ['Síndrome do eutireoideo doente como hipótese prioritária','Hipotireoidismo primário definitivo','Tireotoxicose de Graves confirmada','Câncer medular'],0,'Doença crítica e fármacos interferem no eixo; não repor T3 rotineiramente.');
 Q('p1tir2','Nódulo com Bethesda IV deve ser interpretado como:', ['Lesão folicular de diagnóstico citológico indeterminado, avaliação cirúrgica/molecular conforme caso','Câncer comprovado com invasão histológica','Benigno de rotina em todos os casos','Apenas tireoidite infecciosa'],0,'Invasão capsular/vascular requer histologia em lesões foliculares.');
 Q('p1tir2','Paciente com nódulo e linfonodo cervical suspeito: principal próximo passo?', ['Avaliar citologicamente lesão/linfonodo conforme risco e diretriz','Ignorar linfonodo pois nódulo é menor que 2 cm','Medir apenas T3','Assumir tireotoxicose factícia'],0,'Linfonodo suspeito altera manejo independentemente de alguns limiares do nódulo.');
 Q('p1tir2','Em qual câncer de tireoide radioiodo NÃO é tratamento do tumor por origem celular?', ['Medular','Papilífero diferenciado em cenários elegíveis','Folicular diferenciado em cenários elegíveis','Ambos papilífero/folicular respondem sempre igualmente'],0,'Medular origina-se das células C; não capta iodo terapêutico como diferenciado.');
 // Neuroendócrino
 Q('p1neuro','Pessoa reduziu abruptamente glicocorticoide após uso prolongado; evolui com PA 85/50, Na 126, dor abdominal. Primeira conduta?', ['Hidrocortisona IV e ressuscitação sem aguardar cortisol','Aguardar teste de cosintropina para tratar','Salina 3% como única terapia','Antibiótico oral isolado'],0,'Suspeita de crise adrenal requer reposição imediata de glicocorticoide.');
 Q('p1neuro','Macroadenoma com cefaleia súbita, queda visual e instabilidade: principal ameaça?', ['Apoplexia hipofisária e deficiência corticotrófica aguda','Somente enxaqueca sem imagem','Hipotireoidismo subclínico simples','Insônia por ansiedade'],0,'Ameaça visual e adrenal exige avaliação emergencial.');
 Q('p1neuro','Suspeita de síndrome de Cushing. Qual teste é adequado de rastreio?', ['Cortisol salivar noturno, UFC 24h ou supressão com 1 mg dexametasona','Cortisol aleatório isolado','Tomografia adrenal antes de exames funcionais','Hemoglobina isolada'],0,'Rastreio do hipercortisolismo segue testes dinâmicos/circadianos, não dosagem aleatória.');
 Q('p1neuro','Mulher com galactorreia e amenorreia; prolactina discretamente alta. Qual passo antes da RM?', ['Revisar gravidez, medicamentos, TSH e repetir dosagem conforme contexto','Cirurgia transesfenoidal imediata','Desmopressina diária','Tireoidectomia preventiva'],0,'Causas fisiológicas e medicamentosas são frequentes e devem ser excluídas.');
 Q('p1neuro','Aumento de mãos e pés, prognatismo e diabetes novo: melhor triagem hormonal?', ['IGF-1 sérico','Prolactina isolada','Anti-TPO','Cortisol randomizado'],0,'IGF-1 é teste inicial de acromegalia.');
 Q('p1neuro','Macrotumor de sela com prolactina modesta e compressão. Uma explicação laboratorial importante?', ['Efeito haste ou hook effect: solicitar diluição se discordância','TSH elevado confirma prolactinoma','Hormônio antidiurético sempre elevado','Calcitonina é marcador obrigatório'],0,'Hook effect pode subestimar PRL muito alta quando tumor é grande.');
 // Telemedicina
 Q('p1tele','Durante teleconsulta, paciente relata dor torácica súbita, dispneia e sudorese. Conduta mais segura?', ['Orientar avaliação presencial de urgência, registrar e providenciar encaminhamento','Prescrever sem avaliar sinais de alarme','Concluir exame cardiológico normal pelo vídeo','Aguardar contato em 30 dias'],0,'Telemedicina não substitui atendimento presencial em suspeita de emergência.');
 Q('p1tele','Médico precisa registrar atendimento remoto. Qual afirmação é correta?', ['Anamnese, achados possíveis, limitações e conduta precisam constar no prontuário','Vídeo integral gravado é sempre obrigatório','Prontuário não é necessário','Compartilhar prontuário em rede social é aceitável'],0,'Resolução CFM exige registro clínico; gravação integral não é regra universal.');
 Q('p1tele','O que significa classificar dados de saúde como sensíveis pela LGPD?', ['Maior exigência de bases legais, finalidade, acesso e segurança','Liberação automática para todos','Dispensa de consentimento clínico','Registro público irrestrito'],0,'Dados sensíveis demandam proteção e tratamento legítimo.');
 Q('p1tele','Paciente em teleconsulta quer gravar/compartilhar dados clínicos de terceiro sem autorização. Melhor postura?', ['Proteger sigilo, verificar base legítima e limitar compartilhamento','Encaminhar toda informação imediatamente','Aceitar qualquer aplicativo inseguro','Ignorar identidade dos envolvidos'],0,'Sigilo e segurança de dados têm relevância clínica e legal.');
 Q('p1tele','Sobre exame físico em telemedicina, alternativa mais correta?', ['Documentar o que foi possível observar e o que não pôde ser examinado','Afirmar ausculta normal por videochamada','Dispensar medidas de PA e SpO₂ em qualquer gravidade','Converter toda chamada em consulta definitiva sem avaliação'],0,'Exame remoto tem limites e deve ser descrito fielmente.');
 Q('p1tele','Qual modalidade consiste em troca de informações clínicas entre médicos para auxiliar decisão?', ['Teleinterconsulta','Telecirurgia obrigatória','Telediagnóstico exclusivamente por paciente','Prescrição por chat não documentada'],0,'Teleinterconsulta é troca entre médicos; regras de responsabilidade e sigilo permanecem.');

 // Questões N2/N3 adicionadas pela conferência dos subtemas de infecção na ementa 2026.1.
 Q('p1inf',"Idoso com diarreia aquosa há 24 horas, PA normal, mucosas secas e sem sangue/ febre alta. Conduta inicial?",["Reidratação oral e avaliação da perda volêmica", "Ciprofloxacino obrigatório em todos os casos", "Colonoscopia imediata em todo paciente", "Jejum sem hidratação"],0,"A prioridade é avaliar e tratar desidratação; a maioria das diarreias aquosas sem sinais invasivos não requer antibiótico empírico.");
 Q('p1inf',"Após uso de antibiótico, paciente hospitalizado apresenta cinco evacuações aquosas em 24 h. Qual investigação é apropriada?",["Pesquisa dirigida de C. difficile em fezes não formadas, considerando colonização e teste utilizado", "Teste de controle em fezes formadas de todos internados", "Antígeno urinário para confirmar C. difficile", "Tratar contato assintomático com vancomicina"],0,"Suspeita clínica de C. difficile demanda sintomas compatíveis e teste adequado; NAAT positiva isolada pode detectar colonização.");
 Q('p1inf',"Diarreia sanguinolenta, cólicas intensas e exposição a alimento malcozido. Há suspeita de STEC. Qual cuidado?",["Investigar toxina Shiga e evitar antibiótico indiscriminado, monitorando rim e plaquetas", "Começar antibiótico sempre sem investigação", "Não avaliar função renal", "Administrar antidiarreico inibidor de motilidade independentemente de febre"],0,"Em STEC produtor de toxina Shiga 2 ou genótipo indeterminado, antibiótico pode aumentar risco de síndrome hemolítico-urêmica.");
 Q('p1inf',"Pessoa com diarreia, letargia, hipotensão, oligúria e desidratação grave. Melhor conduta inicial?",["Ressuscitação com cristaloide isotônico IV e reavaliação da perfusão", "Somente reposição oral apesar do choque", "Alta imediata", "Aguardar coprocultura antes de hidratar"],0,"Choque/desidratação grave requer fluidos IV, avaliação de perfusão e investigação da causa.");
 Q('p1inf',"Abscesso cutâneo flutuante pequeno, sem instabilidade. Qual é o componente terapêutico central?",["Incisão e drenagem, avaliando necessidade adicional de antibiótico", "Antibiótico oral isolado sempre dispensa drenagem", "Corticosteroide sistêmico como regra", "Apenas curativo oclusivo por 15 dias"],0,"Abscesso é coleção: drenagem é o elemento central; antibiótico é adicionado conforme gravidade e fatores de risco.");
 Q('p1inf',"Paciente com diabetes e ferida em membro inferior: dor desproporcional, rápida progressão, PA 80/50. Primeira prioridade?",["Avaliação cirúrgica imediata e início de antimicrobiano IV amplo com suporte à sepse", "Aguardar RM para então solicitar cirurgia", "Alta com anti-inflamatório", "Escalonar corticoide para reduzir edema"],0,"Suspeita de fasciíte necrosante requer desbridamento precoce; imagem não deve atrasar intervenção.");
 Q('p1inf',"Celulite bilateral crônica de pernas com edema e dermatite ocre, sem febre. Qual hipótese diferencial?",["Dermatite de estase venosa", "Fasciíte necrosante obrigatória", "Abscesso bilateral com drenagem imediata", "Meningite bacteriana"],0,"Eritema bilateral crônico com estase favorece condição inflamatória/vascular, não celulite infecciosa típica.");
 Q('p1inf',"Em paciente com suspeita clínica forte de fasciíte necrosante, escore LRINEC baixo significa:",["Não exclui a doença; avaliação cirúrgica é guiada pela clínica", "Exclui fasciíte com certeza", "Permite aguardar sem antibiótico ou cirurgia", "Indica que só há infecção viral"],0,"O LRINEC tem limitações de sensibilidade e não substitui investigação e manejo urgente.");
 window.MASTER_P1_QUESTIONS=q;
})();

/* Revisões editoriais de dezembro de 2026. As versões anteriores são preservadas. */
window.MASTER_P1_QUESTION_REVISIONS = {
  "0": {
    "q": "Idoso com pneumonia provável apresenta confusão, PA 78 × 45 mmHg e lactato de 4,3 mmol/L. Qual estratégia melhor organiza o atendimento inicial?",
    "o": [
      "Colher culturas sem atraso, iniciar antibiótico e cristaloide e reavaliar a perfusão.",
      "Colher culturas e iniciar cristaloide, reservando antibiótico para identificação microbiológica.",
      "Iniciar antibiótico e aguardar novo lactato para decidir sobre ressuscitação volêmica.",
      "Iniciar noradrenalina e adiar antibiótico até normalizar a perfusão periférica."
    ],
    "a": 0,
    "explanations": [
      "Infecção provável e hipoperfusão exigem ressuscitação e tratamento antimicrobiano rápidos. Culturas precoces ajudam quando obtidas sem atraso relevante.",
      "Culturas são importantes para identificar o agente, mas o tratamento empírico do choque não deve depender de seu resultado.",
      "Lactato seriado ajuda a avaliar a evolução. A hipotensão e a alteração mental já indicam comprometimento da perfusão.",
      "Noradrenalina pode ser necessária precocemente em choque. Estabilização e antimicrobianos devem avançar em paralelo."
    ],
    "why": "O quadro indica hipoperfusão associada a provável infecção. Inicie antimicrobianos e cristaloide isotônico prontamente e reavalie a resposta. Diante de hipotensão importante ou persistente, considere vasopressor sem demora adicional conforme avaliação hemodinâmica.",
    "sourceUrl": "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"
  },
  "4": {
    "q": "Adulto com febre, rigidez de nuca, déficit focal novo e instabilidade circulatória tem suspeita de meningite bacteriana. Como sequenciar o atendimento inicial?",
    "o": [
      "Estabilizar, colher hemoculturas se viável e iniciar antibiótico antes da neuroimagem e da punção.",
      "Estabilizar e realizar punção lombar de imediato para colher líquor antes do antibiótico.",
      "Estabilizar e completar neuroimagem e punção antes de começar a cobertura antimicrobiana.",
      "Estabilizar e iniciar dexametasona, reservando antibiótico até a neuroimagem definir o risco."
    ],
    "a": 0,
    "explanations": [
      "O déficit focal indica neuroimagem antes da punção neste contexto. Estabilização e antibiótico precisam avançar enquanto a investigação é organizada.",
      "O líquor é importante para o diagnóstico. Déficit focal novo e instabilidade impõem avaliar a segurança antes de puncionar.",
      "A sequência de exames vale quando a investigação pode seguir com rapidez e segurança. Aqui, as condições exigem tratamento antes da conclusão dos exames.",
      "Dexametasona pode ter indicação como adjuvante no momento apropriado. Seu uso não substitui nem justifica adiar o antibiótico empírico."
    ],
    "why": "Na suspeita de meningite bacteriana, déficit focal novo exige avaliar causas e risco associados à punção. Corrija a instabilidade, colha sangue se isso não atrasar o tratamento e comece antibiótico empírico. Organize neuroimagem e colha líquor assim que for seguro.",
    "sourceUrl": "https://www.ncbi.nlm.nih.gov/books/NBK614844/"
  },
  "8": {
    "q": "Mulher de 34 anos chega com palpitações de início súbito. ECG mostra taquicardia regular de QRS estreito a 182 bpm. Está lúcida, PA 124/76 mmHg, sem dor isquêmica ou sinais de congestão. Qual é a sequência inicial em ambiente monitorizado?",
    "o": [
      "Realizar Valsalva modificada e administrar adenosina IV se a taquicardia persistir.",
      "Administrar metoprolol IV e tentar Valsalva modificada se a taquicardia persistir.",
      "Realizar cardioversão sincronizada e reservar adenosina IV se a taquicardia recorrer.",
      "Administrar amiodarona IV e reservar adenosina IV se a primeira infusão falhar."
    ],
    "a": 0,
    "explanations": [
      "Valsalva modificada pode interromper a reentrada dependente do nó AV. Se a taquicardia regular persistir, adenosina é a próxima intervenção usual.",
      "Betabloqueadores são opções em cenários selecionados. Neste quadro estável, Valsalva e adenosina devem preceder essa escolha.",
      "Cardioversão elétrica é urgente se houver instabilidade atribuível à arritmia. Também cabe após falha ou contraindicação das medidas iniciais.",
      "Amiodarona não integra a sequência inicial habitual da taquicardia regular de QRS estreito em paciente estável."
    ],
    "why": "A estabilidade permite começar com a intervenção menos invasiva. A adenosina bloqueia transitoriamente a condução pelo nó AV, interrompendo circuitos que dependem dele. Confirmar regularidade e largura do QRS faz parte da decisão.",
    "sourceUrl": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
  },
  "11": {
    "q": "Homem de 28 anos com pré-excitação documentada apresenta palpitações. O ECG mostra fibrilação atrial pré-excitada, com QRS largos, muito rápidos e irregulares. PA 118/72 mmHg, lúcido e sem dispneia. Qual intervenção aumenta o risco de fibrilação ventricular nesse ritmo?",
    "o": [
      "Administrar diltiazem IV para reduzir a frequência ventricular.",
      "Administrar procainamida IV para tentar conversão farmacológica.",
      "Administrar ibutilida IV para tentar conversão farmacológica.",
      "Realizar cardioversão elétrica sincronizada para restaurar o ritmo sinusal."
    ],
    "a": 0,
    "explanations": [
      "O diltiazem bloqueia a condução pelo nó AV e pode favorecer a transmissão pela via acessória, precipitando resposta ventricular extrema ou fibrilação ventricular.",
      "A procainamida IV é uma opção de cardioversão farmacológica para FA pré-excitada em paciente estável, com monitorização apropriada.",
      "A ibutilida IV também é opção nesse ritmo em paciente estável, após avaliar QT e outros fatores de risco de torsades.",
      "A cardioversão sincronizada encerra a arritmia e é imediata quando a FA pré-excitada causa instabilidade. Pode ser considerada também no paciente estável."
    ],
    "why": "Na FA pré-excitada, a via acessória permite que os impulsos atriais contornem o filtro fisiológico do nó AV. A contraindicação é específica desse ritmo e inclui fármacos habitualmente utilizados para controle da frequência na FA sem pré-excitação.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11104284/"
  },
  "14": {
    "q": "Homem de 66 anos tem PA 220/120 mmHg, ortopneia de início há duas horas e SpO₂ 85% em ar ambiente. O exame mostra estertores bilaterais e a radiografia indica edema pulmonar novo. Como classificar a elevação da pressão arterial?",
    "o": [
      "Emergência hipertensiva com lesão aguda cardíaca manifestada por edema pulmonar.",
      "Elevação grave da pressão arterial sem evidência de lesão aguda de órgão-alvo.",
      "Hipertensão crônica com lesão cardíaca estável, manifestada por remodelamento ventricular.",
      "Elevação transitória da pressão arterial associada a estresse, sem lesão de órgão-alvo."
    ],
    "a": 0,
    "explanations": [
      "Edema pulmonar novo com hipoxemia é manifestação de lesão aguda de órgão-alvo no contexto da hipertensão grave.",
      "Essa classificação cabe quando a investigação não identifica lesão aguda. Aqui há evidência de congestão pulmonar de instalação rápida.",
      "Remodelamento ventricular poderia coexistir. Isoladamente, ele não explica o quadro agudo de edema pulmonar e insuficiência respiratória.",
      "Estresse pode elevar a pressão, mas o achado objetivo de edema pulmonar agudo muda a classificação e a urgência."
    ],
    "why": "O diagnóstico de emergência hipertensiva depende da lesão aguda de órgão-alvo em contexto de pressão muito elevada. No edema pulmonar hipertensivo, o aumento da pós-carga e das pressões de enchimento eleva a pressão capilar pulmonar.",
    "sourceUrl": "https://abccardiol.org/wp-content/uploads/2025/09/2025-0624_Diretriz_Hipertensao_2025_ing.x66747.pdf"
  },
  "18": {
    "q": "Mulher de 51 anos, assintomática, apresenta glicemia plasmática de jejum de 126 mg/dL e HbA1c de 6,3% na mesma coleta. Não há diabetes prévio nem condição conhecida que interfira na HbA1c. Qual é o próximo passo para esclarecer a divergência?",
    "o": [
      "Repetir prontamente a glicemia plasmática de jejum em laboratório.",
      "Firmar o diagnóstico de diabetes com a glicemia de jejum atual.",
      "Repetir prontamente a HbA1c laboratorial e decidir pelo novo resultado.",
      "Firmar o diagnóstico de pré-diabetes e reavaliar a glicemia em um ano."
    ],
    "a": 0,
    "explanations": [
      "Com dois testes discordantes, a ADA orienta repetir o que atingiu o critério de diabetes. Outra glicemia de jejum ≥126 mg/dL confirma o diagnóstico.",
      "Em uma pessoa assintomática sem hiperglicemia inequívoca, o resultado isolado requer confirmação por um segundo resultado anormal.",
      "A HbA1c de 6,3% ficou abaixo do ponto de corte para diabetes. É a glicemia de jejum que precisa ser confirmada neste caso.",
      "A HbA1c está na faixa de pré-diabetes, mas a glicemia já cruzou o ponto de corte para diabetes. Adiar a confirmação pode atrasar o diagnóstico."
    ],
    "why": "Glicemia de jejum e HbA1c capturam aspectos diferentes da exposição à glicose. Um teste abaixo do limiar diagnóstico não invalida o outro. Repita o teste que atingiu o critério e, em caso de discrepância relevante e persistente, investigue interferentes.",
    "sourceUrl": "https://doi.org/10.2337/dc26-s002"
  },
  "23": {
    "q": "Homem de 59 anos com diabetes tipo 2, infarto prévio e HbA1c 6,9% usa metformina. Tem TFGe de 78 mL/min/1,73 m², sem insuficiência cardíaca ou contraindicação conhecida às principais classes. Qual estratégia farmacológica melhor aborda o risco cardiovascular residual?",
    "o": [
      "Incluir agonista de GLP-1 ou inibidor de SGLT2 com benefício cardiovascular demonstrado.",
      "Manter metformina e reavaliar terapia adicional se a HbA1c superar a meta individual.",
      "Incluir sulfonilureia para obter HbA1c mais baixa como estratégia de proteção cardiovascular.",
      "Incluir inibidor de DPP-4 para reduzir a HbA1c e prevenir novos eventos ateroscleróticos."
    ],
    "a": 0,
    "explanations": [
      "Na doença cardiovascular aterosclerótica estabelecida, há indicação de incluir uma classe com benefício cardiovascular comprovado, independentemente da HbA1c inicial.",
      "A metformina pode ser mantida. Condicionar a adição de terapia à elevação de HbA1c ignora o benefício cardiovascular em prevenção secundária.",
      "Sulfonilureia pode baixar a HbA1c, mas não tem o mesmo benefício cardiovascular demonstrado para esta indicação e pode causar hipoglicemia.",
      "Inibidores de DPP-4 podem ajudar no controle glicêmico, mas não substituem uma opção com redução demonstrada de eventos ateroscleróticos."
    ],
    "why": "Controle glicêmico e redução de eventos cardiovasculares são objetivos relacionados, com escolhas farmacológicas próprias. Selecione um agente específico com benefício demonstrado e considere perfil clínico, tolerância, preferência e acesso.",
    "sourceUrl": "https://doi.org/10.2337/dc26-s010"
  },
  "24": {
    "q": "Mulher de 36 anos apresenta perda ponderal, palpitações, tremor fino e TSH <0,01 mUI/L. Não usa hormônio tireoidiano e não há oftalmopatia ou nódulo palpável. Qual avaliação laboratorial inicial confirma e caracteriza a suspeita?",
    "o": [
      "Dosar T4 livre e T3 total, usando o TRAb para investigar a causa se houver tireotoxicose.",
      "Dosar T4 livre e anti-TPO, usando o TSH para distinguir as causas se o T4 livre for normal.",
      "Dosar T3 total e tireoglobulina, usando a tireoglobulina para confirmar hipertireoidismo.",
      "Dosar TSH e TRAb, usando o resultado do anticorpo para graduar o excesso hormonal."
    ],
    "a": 0,
    "explanations": [
      "T4 livre e T3 total estabelecem se a tireotoxicose é manifesta. O TRAb ajuda a identificar doença de Graves quando a causa ainda está incerta.",
      "T4 livre normal não exclui tireotoxicose por T3. Anti-TPO pode refletir autoimunidade, mas tem utilidade limitada para definir a causa da tireotoxicose.",
      "T3 total é útil, mas não substitui T4 livre. Tireoglobulina pode ajudar em cenários etiológicos selecionados e não confirma o excesso hormonal.",
      "TRAb apoia o diagnóstico etiológico de Graves, mas não mede o excesso hormonal. T4 livre e T3 total ajudam a caracterizar a apresentação."
    ],
    "why": "TSH suprimido indica que o eixo precisa ser investigado. Na tireotoxicose inicial, o T3 pode subir antes do T4 livre. É útil responder em sequência a duas perguntas: há excesso hormonal manifesto e qual é a causa provável?",
    "sourceUrl": "https://journals.sagepub.com/doi/full/10.1089/thy.2016.0229"
  },
  "28": {
    "q": "Homem de 49 anos com hipopituitarismo após cirurgia selar tem T4 livre baixo com TSH de 1,8 mUI/L. Está estável e sem reposição hormonal. Qual avaliação tem prioridade antes de iniciar levotiroxina?",
    "o": [
      "Avaliar reserva adrenal com cortisol matinal e teste complementar se indicado.",
      "Avaliar a secreção de TSH com estimulação por TRH para confirmar o diagnóstico.",
      "Avaliar IGF-1 e confirmar deficiência de GH antes da reposição tireoidiana.",
      "Avaliar testosterona, LH e FSH para definir a sequência de reposição tireoidiana."
    ],
    "a": 0,
    "explanations": [
      "O hipopituitarismo pode comprometer a produção de cortisol. Iniciar levotiroxina na insuficiência adrenal não tratada pode precipitar crise adrenal.",
      "T4 livre baixo com TSH inapropriadamente normal em doença hipofisária já sustenta hipotireoidismo central. Teste com TRH não resolve o risco imediato.",
      "O eixo GH pode precisar de investigação, mas uma alteração nele não impõe a mesma prioridade de segurança antes da levotiroxina.",
      "Os gonadotrofinos e a testosterona fazem parte da avaliação global do hipopituitarismo. Seus resultados não afastam insuficiência adrenal."
    ],
    "why": "O TSH normal é inadequado para a concentração baixa de T4 livre. A avaliação adrenal vem primeiro porque a levotiroxina pode aumentar a depuração do cortisol. Se o eixo adrenal não puder ser avaliado a tempo, o guia orienta cobertura glicocorticoide até esclarecimento.",
    "sourceUrl": "https://www.endocrine.org/clinical-practice-guidelines/hormone-replacement-in-hypopituitarism"
  },
  "30": {
    "q": "Mulher de 45 anos, assintomática, tem nódulo tireoidiano incidental de 9 mm classificado como ACR TI-RADS TR4. TSH normal, sem linfonodos suspeitos, irradiação cervical ou história familiar de câncer de tireoide. Segundo os limiares do ACR TI-RADS, qual conduta o nódulo indica hoje?",
    "o": [
      "Dispensar PAAF e ultrassonografia de rotina com base nessa categoria e dimensão.",
      "Adiar a PAAF, mas programar ultrassonografia anual pela categoria TR4.",
      "Realizar PAAF guiada por ultrassom porque TR4 atinge o limiar de biópsia.",
      "Solicitar cintilografia antes de decidir entre ultrassonografia e PAAF."
    ],
    "a": 0,
    "explanations": [
      "No ACR TI-RADS, um TR4 de 9 mm fica abaixo dos limiares para acompanhamento ultrassonográfico de rotina e PAAF, no contexto clínico apresentado.",
      "Para TR4, o limiar de acompanhamento ultrassonográfico pelo ACR é 1,0 cm. Um nódulo de 9 mm fica abaixo desse valor.",
      "A categoria TR4 por si não indica punção. O ACR indica PAAF a partir de 1,5 cm, na ausência de contexto especial.",
      "O TSH normal e a ausência de outros sinais de alerta não favorecem cintilografia como etapa inicial nesse cenário."
    ],
    "why": "A categoria indica o grau de suspeição ultrassonográfica, e as dimensões definem o que fazer com esse grau. A recomendação está vinculada ao sistema ACR, pois outros sistemas podem adotar limiares diferentes.",
    "sourceUrl": "https://www.acr.org/-/media/ACR/Files/Registries/QCDR/2023-QCDR-Measure-Specification-Details.pdf#page=62"
  },
  "31": {
    "q": "Mulher de 37 anos com doença de Graves sem tratamento chega com pneumonia, temperatura de 39,6 °C, FC 165 bpm e delirium. Com suspeita de tempestade tireotóxica, qual plano inicial é mais adequado?",
    "o": [
      "Iniciar suporte intensivo e tratar a pneumonia, dando a tionamida antes do iodeto.",
      "Iniciar suporte intensivo e tratar a pneumonia, dando o iodeto antes da tionamida.",
      "Iniciar suporte intensivo e usar tionamida, tratando a pneumonia após controle da frequência.",
      "Iniciar suporte intensivo e tratar a pneumonia, aguardando confirmação hormonal para dar tionamida."
    ],
    "a": 0,
    "explanations": [
      "O gatilho infeccioso e a tireotoxicose exigem tratamento concomitante. O consenso recomenda esperar uma hora após a tionamida antes de dar o iodeto.",
      "Dar iodeto antes de bloquear a síntese deixa disponível um substrato que pode agravar o hipertireoidismo, conforme a etiologia.",
      "Adiar o tratamento do provável precipitante prolonga um fator de descompensação, mesmo se a frequência começar a cair.",
      "Febre, taquicardia extrema e delirium em pessoa com Graves sustentam tratamento urgente. Hormônios séricos ajudam na avaliação, mas sua disponibilidade não deve atrasar a terapia."
    ],
    "why": "A descompensação é clínica. A tionamida inibe a síntese, o iodeto administrado em seguida reduz a liberação, o glicocorticoide reduz a conversão de T4 em T3 e o betabloqueador, quando tolerado, atenua os efeitos adrenérgicos. A escolha do betabloqueio exige cautela se houver disfunção ventricular ou choque.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC13506520/"
  },
  "32": {
    "q": "Homem de 68 anos, internado na UTI por sepse, recebe amiodarona e hidrocortisona. Tem T3 total baixo, TSH no limite inferior da faixa e T4 livre no limite inferior da normalidade. TSH e T4 livre eram normais há dois meses. Qual interpretação inicial é mais provável?",
    "o": [
      "Síndrome da doença não tireoidiana com efeito farmacológico nas dosagens.",
      "Hipotireoidismo primário manifesto por falência da glândula durante a internação.",
      "Hipotireoidismo central manifesto por deficiência hipofisária de secreção de TSH.",
      "Tireotoxicose induzida pela amiodarona com elevação da atividade hormonal periférica."
    ],
    "a": 0,
    "explanations": [
      "A doença crítica costuma reduzir o T3. A evolução pode reduzir o TSH e o T4 livre. Amiodarona e glicocorticoides também alteram esse perfil.",
      "No hipotireoidismo primário manifesto, espera-se T4 livre baixo e TSH elevado. O padrão atual e os exames recentes favorecem efeito da doença crítica.",
      "TSH baixo ou normal com T4 livre baixo pode sugerir doença central em outro contexto. Aqui o T4 livre ainda está na faixa e o contexto favorece doença não tireoidiana.",
      "Amiodarona pode causar tireotoxicose, mas faltam evidências de excesso hormonal neste perfil. A própria amiodarona pode reduzir a conversão periférica de T4 em T3."
    ],
    "why": "Valor de T3 isoladamente baixo na UTI não estabelece uma nova doença tireoidiana. A trajetória dos exames e o contexto são essenciais. Em geral, reavalia-se após recuperação, com investigação mais precoce se surgirem achados específicos de disfunção tireoidiana.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4267409/"
  },
  "33": {
    "q": "Mulher de 53 anos tem nódulo tireoidiano de 2,4 cm e TSH normal. A PAAF foi classificada como Bethesda IV, neoplasia folicular. Qual interpretação deve orientar a discussão sobre a próxima etapa?",
    "o": [
      "A citologia é indeterminada. Considerar teste molecular ou cirurgia diagnóstica, conforme o contexto.",
      "A citologia confirma carcinoma folicular. Definir a extensão da cirurgia pelo tamanho do nódulo.",
      "A citologia confirma adenoma folicular. Definir apenas o intervalo do próximo ultrassom.",
      "A citologia classifica a amostra como insuficiente. Repetir a PAAF para obter células foliculares."
    ],
    "a": 0,
    "explanations": [
      "Bethesda IV descreve um padrão folicular com risco de malignidade, mas a citologia não avalia invasão capsular ou vascular.",
      "Confirmar carcinoma folicular exige examinar a arquitetura da lesão e identificar invasão. Isso não é possível na amostra citológica isolada.",
      "Adenoma é um desfecho possível, mas não está confirmado. Tratar o laudo como benigno desconsidera o risco associado à categoria.",
      "A categoria IV requer material interpretável. Amostra insuficiente corresponde à categoria I e tem outra abordagem."
    ],
    "why": "A distinção entre adenoma e carcinoma folicular depende de histologia. Para escolher entre cirurgia diagnóstica e avaliação molecular quando disponível, considere risco clínico, ultrassom e preferências da pessoa.",
    "sourceUrl": "https://journals.sagepub.com/doi/full/10.1089/thy.2023.0141"
  },
  "38": {
    "q": "Mulher de 43 anos desenvolveu fraqueza proximal progressiva, equimoses fáceis, estrias violáceas largas e hipertensão. Nega glicocorticoides exógenos por qualquer via. Não usa estrogênios orais nem fármacos que alterem o metabolismo da dexametasona. Qual teste bioquímico é apropriado para a avaliação inicial?",
    "o": [
      "Cortisol sérico pela manhã após 1 mg de dexametasona na noite anterior.",
      "Cortisol sérico matinal e ACTH plasmático dosados na mesma coleta.",
      "Cortisol sérico após teste de estímulo com ACTH sintético.",
      "Cortisol sérico pela manhã após 8 mg de dexametasona na noite anterior."
    ],
    "a": 0,
    "explanations": [
      "O teste noturno com 1 mg de dexametasona avalia a supressão do cortisol por retroalimentação e é uma opção validada para a pesquisa inicial.",
      "Cortisol sérico matinal e ACTH isolados não demonstram hipercortisolismo. O ACTH é útil para classificar sua causa quando o excesso de cortisol já foi confirmado.",
      "O teste com ACTH avalia a capacidade de resposta adrenal quando se suspeita de insuficiência, e não de hipercortisolismo.",
      "A dexametasona em dose alta foi estudada para diferenciação etiológica e não deve ser usada como teste de rastreio inicial."
    ],
    "why": "Estrias violáceas largas, equimoses e fraqueza proximal progressiva aumentam a suspeita. As opções validadas incluem supressão com 1 mg de dexametasona, cortisol salivar tardio e cortisol livre urinário. Um resultado anormal costuma exigir confirmação por outro teste apropriado antes de localizar a causa.",
    "sourceUrl": "https://www.endocrine.org/clinical-practice-guidelines/diagnosis-of-cushing-syndrome"
  },
  "39": {
    "q": "Mulher de 29 anos com amenorreia e galactorreia tem prolactina de 36 ng/mL (limite superior de 25). Está estável, sem cefaleia nova ou alterações visuais. Antes de indicar ressonância selar, qual é a avaliação inicial mais apropriada?",
    "o": [
      "Solicitar teste de gravidez e TSH, revisar medicamentos e confirmar a prolactina se necessário.",
      "Repetir prolactina e usar a persistência da elevação como critério direto para ressonância.",
      "Dosar macroprolactina e atribuir os sintomas ao resultado antes de investigar outras causas.",
      "Solicitar LH, FSH e estradiol para determinar se a prolactina elevada tem origem tumoral."
    ],
    "a": 0,
    "explanations": [
      "Gravidez, hipotireoidismo e medicamentos estão entre as causas a pesquisar. Elevação discreta merece confirmação, em particular se houver estresse na coleta.",
      "Uma elevação persistente orienta a investigação, mas não demonstra adenoma. As causas secundárias precisam ser consideradas, mesmo se houver uma segunda dosagem alta.",
      "Macroprolactina é útil em hiperprolactinemia moderada, sobretudo quando há discordância com o quadro. Sua pesquisa não substitui a avaliação de gravidez, medicamentos e função tireoidiana.",
      "Os hormônios gonadais podem ajudar a caracterizar hipogonadismo, mas não distinguem aumento reacional ou medicamentoso de prolactinoma."
    ],
    "why": "A prolactina inibe o eixo gonadal e explica a associação de galactorreia com amenorreia. Com elevação modesta e sem sinais de massa, avalie causas comuns e interferentes. Se o aumento persistir e continuar sem explicação, a ressonância ajuda a investigar a hipófise.",
    "sourceUrl": "https://www.nature.com/articles/s41574-023-00886-5"
  },
  "41": {
    "q": "Homem de 51 anos com redução da libido e hemianopsia bitemporal apresenta massa selar de 4,2 cm comprimindo o quiasma. A prolactina é de 48 ng/mL em imunoensaio. Em paralelo à avaliação especializada urgente, qual medida testa uma causa analítica dessa discordância?",
    "o": [
      "Repetir a dosagem de prolactina em amostra diluída para pesquisar efeito gancho.",
      "Dosar macroprolactina para saber se ela provocou subestimação da prolactina total.",
      "Repetir a dosagem de prolactina em amostra sem diluição após repouso em decúbito.",
      "Dosar prolactina e gonadotrofinas na mesma coleta para confirmar o efeito de haste."
    ],
    "a": 0,
    "explanations": [
      "Antígeno em concentração muito elevada pode saturar um imunoensaio e gerar um resultado falsamente baixo. Diluir a amostra permite detectar esse artefato.",
      "Macroprolactina pode contribuir para uma prolactina total elevada com pouca expressão clínica. Essa análise não é o teste indicado para revelar efeito gancho.",
      "Reduzir estresse da coleta é útil quando a preocupação é uma elevação discreta verdadeira. Repetir o mesmo imunoensaio sem diluição pode reproduzir o valor falsamente baixo.",
      "O efeito de haste é fisiológico e resulta da redução da inibição dopaminérgica. A medida de gonadotrofinas não o distingue de um prolactinoma com interferência no ensaio."
    ],
    "why": "Uma massa selar volumosa com prolactina desproporcionalmente baixa pode refletir efeito de haste ou dosagem falsamente baixa por efeito gancho. A diluição ajuda a distinguir essas hipóteses, que mudam a estratégia terapêutica. O déficit visual exige avaliação urgente independentemente do resultado.",
    "sourceUrl": "https://www.nature.com/articles/s41574-023-00886-5"
  },
  "42": {
    "q": "Em teleconsulta no Brasil, homem de 58 anos refere dor torácica súbita persistente, dispneia e sudorese. Está em casa, acompanhado, e fala frases curtas. Qual é a melhor conduta imediata?",
    "o": [
      "Orientar acionamento do serviço de emergência, apoiar o encaminhamento e registrá-lo.",
      "Obter pressão e oximetria domiciliares antes de decidir se precisa de urgência.",
      "Solicitar ECG ambulatorial para o mesmo dia e reavaliar a prioridade com seu resultado.",
      "Manter telemonitoramento até determinar se a dor muda com repouso ou posição."
    ],
    "a": 0,
    "explanations": [
      "Há sinais de possível emergência cardiorrespiratória. O profissional deve indicar avaliação presencial imediata, apoiar o acionamento de socorro e documentar a decisão.",
      "Medidas domiciliares podem agregar informação durante o encaminhamento. Valores aparentemente normais tampouco afastariam uma causa grave.",
      "ECG é importante, mas o agendamento ambulatorial atrasa avaliação e tratamento. O exame deve ocorrer na linha de atendimento de emergência.",
      "Telemonitoramento não permite excluir uma emergência. Esperar a evolução da dor pode atrasar a assistência necessária."
    ],
    "why": "Dor súbita persistente com dispneia e sudorese exige triagem urgente antes de se conhecer a etiologia. A modalidade remota ajuda a reconhecer o risco e organizar o acesso ao atendimento presencial.",
    "sourceUrl": "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2022/2314_2022.pdf#page=4"
  },
  "43": {
    "q": "Após teleconsulta de seguimento, a médica discutiu sintomas novos, avaliou um exame recebido e ajustou a prescrição. Qual registro atende à documentação clínica exigida no Brasil?",
    "o": [
      "Registrar em prontuário história, achados, limitações relevantes, exames e conduta.",
      "Anexar em prontuário consentimento e prescrição, mantendo a conversa na plataforma.",
      "Arquivar a gravação em área protegida e usar o vídeo como registro clínico da consulta.",
      "Registrar em prontuário diagnóstico e prescrição, deixando a avaliação nas mensagens."
    ],
    "a": 0,
    "explanations": [
      "O prontuário deve documentar a avaliação remota, incluindo os dados clínicos, os exames considerados e a conduta. Limitações relevantes contextualizam a decisão.",
      "Consentimento e prescrição são documentos úteis, mas não registram os sintomas, a avaliação e o raciocínio que motivou o ajuste.",
      "Uma gravação, quando cabível, não substitui o registro em prontuário. O vídeo também não é requisito geral da teleconsulta.",
      "Diagnóstico e prescrição são insuficientes se os dados em que se apoiam ficam dispersos em mensagens, fora do registro clínico exigido."
    ],
    "why": "A documentação preserva a continuidade do cuidado. Quem atende depois precisa saber o que foi possível avaliar, quais informações sustentaram a decisão e qual conduta foi pactuada.",
    "sourceUrl": "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2022/2314_2022.pdf#page=3"
  },
  "44": {
    "q": "Uma clínica pretende receber laudos identificáveis pela plataforma de teleconsulta, exclusivamente para assistência à saúde. Como deve tratar esses laudos segundo a LGPD?",
    "o": [
      "Identificar uma hipótese legal aplicável a dados sensíveis e limitar os acessos à finalidade assistencial.",
      "Basear todo o tratamento no aceite genérico do cadastro e liberar acesso conforme o vínculo com a clínica.",
      "Usar o legítimo interesse como base geral e restringir os acessos aos profissionais com conta na plataforma.",
      "Substituir os nomes por códigos internos e passar a aplicar as regras de dados anônimos aos laudos."
    ],
    "a": 0,
    "explanations": [
      "Laudos identificáveis são dados de saúde sensíveis. O art. 11 prevê hipóteses próprias, entre elas tutela da saúde nas condições legais, com observância da necessidade e segurança.",
      "Aceite genérico de cadastro não cobre todas as operações. Quando consentimento é a base para dados sensíveis, deve ser específico e destacado para finalidades determinadas.",
      "O legítimo interesse previsto para dados pessoais no art. 7º não é, por si, uma hipótese de tratamento de dados sensíveis no art. 11.",
      "Se a clínica consegue vincular o código à pessoa, os dados continuam identificáveis. A codificação pode reduzir risco, mas não os torna anônimos."
    ],
    "why": "A LGPD classifica dados relativos à saúde de pessoa identificada ou identificável como sensíveis. Distinguir hipótese legal, finalidade e controle de acesso evita tratar o aceite da plataforma como autorização irrestrita.",
    "sourceUrl": "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm"
  },
  "45": {
    "q": "Durante teleconsulta, paciente pede que a médica lhe envie o laudo de sua irmã adulta, também atendida na clínica. A irmã não participa do atendimento e não há autorização ou justificativa legal apresentada. Como a médica deve responder?",
    "o": [
      "Preservar o sigilo e verificar autorização da irmã ou outra justificativa válida antes de compartilhar.",
      "Compartilhar o laudo em canal institucional após confirmar a identidade e o vínculo familiar do solicitante.",
      "Enviar um resumo diagnóstico à família, mantendo o laudo completo sob guarda no prontuário.",
      "Compartilhar o laudo com o nome oculto, mantendo os demais dados clínicos para orientar a família."
    ],
    "a": 0,
    "explanations": [
      "O parentesco não autoriza o acesso. Sem consentimento escrito da pessoa, dever legal ou motivo justo, a informação segue protegida pelo sigilo.",
      "Canal seguro e identidade verificada reduzem riscos de transmissão, mas não criam autorização de acesso a dados de outra pessoa.",
      "O conteúdo diagnóstico também é sigiloso. Reduzir o volume do documento não resolve a falta de justificativa para o compartilhamento.",
      "O solicitante sabe de quem é o laudo e pode associar o conteúdo à irmã, mesmo se o nome for ocultado."
    ],
    "why": "O sigilo protege informações clínicas divulgadas por qualquer meio. Autorização da pessoa titular, dever legal ou motivo justo devem ser avaliados antes de divulgar, com acesso limitado ao necessário quando houver base.",
    "sourceUrl": "https://transparencia.cfm.org.br/codigo-de-etica-medica/"
  },
  "46": {
    "q": "Em teleconsulta por tosse, a médica observa que a paciente fala frases completas sem esforço respiratório visível. A paciente relata SpO₂ de 97% em oxímetro próprio. Não foi possível auscultar. Como registrar o componente do exame remoto?",
    "o": [
      "Registrar a observação pelo vídeo, identificar a origem do valor de SpO₂ e explicitar a falta de ausculta.",
      "Registrar exame pulmonar sem alterações, usando a fala e a SpO₂ relatada para inferir ausculta normal.",
      "Registrar SpO₂ como aferida pela médica, mantendo a avaliação visual separada da ausculta.",
      "Registrar somente os sintomas relatados, deixando os achados visuais para confirmar presencialmente."
    ],
    "a": 0,
    "explanations": [
      "Esse registro separa achado observado, medida informada e componente que não pôde ser examinado. Cada informação tem alcance e confiabilidade próprios.",
      "Fala e oximetria não permitem inferir ausência de ruídos adventícios. Registrar ausculta normal criaria um dado que não foi obtido.",
      "A medida pode ter utilidade, mas a origem deve permanecer explícita. Foi aferida pela paciente com dispositivo domiciliar.",
      "Achados que puderam ser observados por vídeo pertencem ao registro. A limitação deve ser declarada sem descartar observações pertinentes."
    ],
    "why": "A consulta remota permite observação, mas não equivale ao exame físico completo. Explique as limitações à paciente, registre-as e indique avaliação presencial se os elementos faltantes forem relevantes para a segurança.",
    "sourceUrl": "https://sistemas.cfm.org.br/normas/arquivos/resolucoes/BR/2022/2314_2022.pdf#page=4"
  },
  "49": {
    "q": "Adulto internado apresenta cinco evacuações aquosas novas em 24 horas após antibiótico, sem uso recente de laxante. Qual abordagem diagnóstica é a mais apropriada?",
    "o": [
      "Testar fezes não formadas para C. difficile, conforme o algoritmo do serviço.",
      "Usar cultura específica para C. difficile e interpretar crescimento como doença ativa.",
      "Aguardar fezes voltarem a ser formadas para testar C. difficile no episódio.",
      "Solicitar coprocultura convencional e interpretar resultado estéril como exclusão de C. difficile."
    ],
    "a": 0,
    "explanations": [
      "Diarreia nova e não explicada, após antibiótico, é indicação de pesquisa em amostra não formada. O algoritmo depende do teste e dos critérios de envio.",
      "A detecção do microrganismo pode refletir colonização. A interpretação precisa considerar a síndrome clínica e a metodologia utilizada.",
      "O exame deve ser feito durante o quadro compatível, em fezes não formadas. Fezes formadas após melhora não confirmam o episódio.",
      "Coprocultura convencional tem outros alvos. Um resultado negativo não substitui a pesquisa específica de C. difficile."
    ],
    "why": "Três ou mais evacuações não formadas em 24 horas, sem causa alternativa evidente, definem a população preferencial para testar. Combine sintomas com o algoritmo local, pois um teste molecular positivo pode detectar colonização.",
    "sourceUrl": "https://www.idsociety.org/practice-guideline/clostridium-difficile/"
  },
  "50": {
    "q": "Adulto estável tem diarreia sanguinolenta e cólicas intensas após comer carne malpassada. Há forte suspeita de E. coli produtora de toxina Shiga. Qual plano inicial é o mais apropriado?",
    "o": [
      "Pesquisar toxina Shiga, evitar antibiótico empírico e acompanhar hemograma e função renal.",
      "Pesquisar toxina Shiga e iniciar ciprofloxacino pela presença de sangue nas fezes.",
      "Pesquisar enteropatógenos e iniciar antiperistáltico para controlar a frequência das evacuações.",
      "Solicitar sorologia bacteriana e avaliar a função renal quando a diarreia melhorar."
    ],
    "a": 0,
    "explanations": [
      "Exame fecal dirigido sustenta a etiologia. Hemograma, plaquetas e creatinina ajudam a reconhecer sinais precoces de síndrome hemolítico-urêmica.",
      "Algumas disenterias podem ter indicação de antibiótico. Em provável STEC, principalmente com toxina Shiga 2 ou genótipo desconhecido, o uso pode aumentar o risco de complicações.",
      "Antiperistálticos devem ser evitados em suspeita de STEC ou diarreia inflamatória sanguinolenta. Hidratação e avaliação clínica têm prioridade.",
      "Sorologia não é o exame inicial habitual. Alterações renais ou hematológicas podem aparecer durante a evolução e justificam acompanhamento precoce."
    ],
    "why": "Diarreia sanguinolenta com cólica intensa após exposição alimentar exige investigar STEC no material fecal. Neste quadro estável, evite decisões empíricas que possam aumentar o risco de síndrome hemolítico-urêmica, mantenha hidratação e acompanhe função renal e plaquetas.",
    "sourceUrl": "https://www.idsociety.org/practice-guideline/infectious-diarrhea/"
  },
  "51": {
    "q": "Adulto com diarreia volumosa apresenta letargia, hipotensão, oligúria e sinais de desidratação grave. Qual é a estratégia inicial de reposição?",
    "o": [
      "Administrar cristaloide isotônico intravenoso e reavaliar pressão, diurese e perfusão.",
      "Iniciar solução de reidratação por sonda e aguardar resposta circulatória.",
      "Administrar glicose a 5% intravenosa como primeiro fluido de ressuscitação.",
      "Iniciar infusão intravenosa em taxa de manutenção e reavaliar a diurese."
    ],
    "a": 0,
    "explanations": [
      "A hipoperfusão exige expansão intravascular rápida com cristaloide isotônico e reavaliações seriadas.",
      "Reidratação enteral pode ser usada em quadros menos graves. Choque e alteração da consciência tornam insuficiente essa estratégia inicial.",
      "A glicose a 5% se comporta predominantemente como oferta de água livre após metabolização, inadequada como primeiro fluido de ressuscitação do choque.",
      "Taxa de manutenção cobre necessidades basais. A hipotensão com oligúria e letargia exige reposição destinada a corrigir hipoperfusão."
    ],
    "why": "Alteração mental, hipotensão e oligúria indicam perdas com hipoperfusão. Comece fluidos intravenosos isotônicos e ajuste a reposição à condição clínica e à resposta. A investigação da causa prossegue em paralelo à estabilização.",
    "sourceUrl": "https://www.idsociety.org/practice-guideline/infectious-diarrhea/"
  },
  "53": {
    "q": "Pessoa com diabetes tem ferida na perna, dor desproporcional, progressão rápida da alteração cutânea e PA 80 × 50 mmHg. Qual plano tem prioridade diante da suspeita de infecção necrosante?",
    "o": [
      "Acionar cirurgia e iniciar antimicrobiano intravenoso amplo e suporte circulatório em paralelo.",
      "Iniciar antimicrobiano e obter ressonância antes de pedir avaliação pela cirurgia.",
      "Iniciar antimicrobiano intravenoso e avaliar progressão antes de discutir desbridamento cirúrgico.",
      "Realizar drenagem superficial da ferida e tratar inicialmente como abscesso localizado."
    ],
    "a": 0,
    "explanations": [
      "O padrão clínico indica infecção profunda e toxicidade sistêmica. Avaliação cirúrgica urgente, tratamento empírico e suporte devem avançar ao mesmo tempo.",
      "Imagem pode esclarecer casos duvidosos. Na suspeita forte com instabilidade, a obtenção de ressonância não deve atrasar a avaliação do foco.",
      "Aguardar resposta isolada aos antibióticos pode atrasar controle de tecido necrosado. A avaliação cirúrgica é imediata.",
      "Abscesso superficial pode responder à drenagem local. Dor desproporcional, progressão e choque sugerem acometimento mais profundo."
    ],
    "why": "Infecção necrosante é uma emergência cirúrgica. A rápida progressão com dor intensa e hipotensão exige organização precoce do controle de foco junto com antimicrobianos intravenosos de amplo espectro e ressuscitação.",
    "sourceUrl": "https://www.idsociety.org/practice-guideline/skin-and-soft-tissue-infections/"
  },
  "55": {
    "q": "Paciente com dor desproporcional e rápida progressão de eritema tem LRINEC baixo na triagem. Qual efeito o escore deve ter sobre a investigação de infecção necrosante?",
    "o": [
      "Manter a suspeita e solicitar avaliação cirúrgica urgente pelo quadro clínico.",
      "Reduzir a suspeita e obter tomografia antes de acionar a cirurgia.",
      "Monitorar o escore em série e encaminhar se a pontuação aumentar.",
      "Reclassificar o quadro como celulite e acompanhar resposta ao tratamento inicial."
    ],
    "a": 0,
    "explanations": [
      "A sensibilidade do LRINEC é insuficiente para excluir infecção necrosante. A decisão de avaliação urgente depende dos achados no paciente.",
      "Tomografia pode ajudar em situações selecionadas. O LRINEC baixo não torna adequado condicionar a avaliação cirúrgica ao exame.",
      "Laboratórios podem ser acompanhados, mas aguardar aumento da pontuação pode atrasar o controle de foco.",
      "Celulite é um diferencial. Dor desproporcional e avanço rápido sustentam a necessidade de avaliar infecção profunda, apesar da pontuação baixa."
    ],
    "why": "O LRINEC pode complementar a avaliação, com desempenho limitado para descartar infecção necrosante. Quando a clínica sustenta forte suspeita, organize avaliação cirúrgica urgente e medidas pertinentes em vez de esperar confirmação por escore.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/29672405/"
  }
};
