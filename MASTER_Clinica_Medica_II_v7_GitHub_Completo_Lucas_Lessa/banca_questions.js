/* Questões autorais de transferência — 07/11/2026.
   40 itens para composição global aproximada N1 15%, N2 45%, N3 40%.
   Fontes: associadas por assunto, não garantia de conferência frase a frase. */
window.MASTER_BANK_QUESTIONS = [
// 1. Síncope e crise convulsiva — 1 N1, 3 N2, 1 N3
{t:'neuro1',level:1,tag:'Pista discriminadora',source:'SYN',q:'Mulher de 22 anos desmaia após permanecer de pé em local quente. Relata náusea, turvação visual e sudorese; acorda orientada em segundos. A hipótese principal é:',o:['Crise focal com alteração de consciência','Síncope reflexa vasovagal','Estado de mal não convulsivo','Ataque isquêmico transitório'],a:1,why:'Pródromo autonômico, gatilho ortostático/calor e recuperação rápida favorecem síncope reflexa. Movimentos breves, quando presentes, não definem epilepsia isoladamente.'},
{t:'neuro1',level:2,tag:'Investigação indispensável',source:'SYN',q:'Homem de 67 anos com cardiopatia estrutural apresenta perda súbita da consciência ao subir escadas, sem pródromos. Qual abordagem inicial é mais segura?',o:['Solicitar EEG antes de qualquer avaliação cardíaca','Liberar após glicemia capilar normal','Solicitar apenas TC de crânio','ECG de 12 derivações, avaliação cardíaca e estratificação urgente'],a:3,why:'Síncope durante esforço, sem pródromos e com cardiopatia são sinais de alto risco de causa cardíaca. ECG e avaliação urgente são prioritários; exames neurológicos não substituem a estratificação cardiovascular.'},
{t:'neuro1',level:2,tag:'Diferencial sem simplificação',source:'SYN',q:'Uma testemunha descreve quatro abalos dos braços durante perda breve de consciência, após coleta de sangue, com retorno imediato à orientação. A interpretação mais adequada é:',o:['Abalos isolados não excluem síncope; integrar gatilho, pródromo e recuperação','Qualquer abalo torna epilepsia obrigatória','Apenas EEG define se foi síncope','Mordedura da ponta da língua confirma epilepsia'],a:0,why:'Mioclonias podem ocorrer em síncope convulsiva. Contexto, duração, recuperação e sinais pós-ictais são mais informativos do que a simples presença de abalos.'},
{t:'neuro1',level:2,tag:'Primeira crise',source:'ILAE',q:'Após primeira crise tônico-clônica não provocada em adulto estável, qual estratégia melhor sustenta a avaliação do risco e da causa?',o:['Iniciar antiepiléptico vitalício sem avaliação','Realizar EEG e neuroimagem conforme indicação, buscando fatores de recorrência e causas estruturais','Excluir epilepsia se a TC inicial for normal','Aguardar segunda crise para investigar'],a:1,why:'EEG, imagem cerebral quando indicada e contexto clínico ajudam a estimar recorrência e etiologia. Uma crise isolada não implica automaticamente tratamento crônico.'},
{t:'neuro1',level:3,tag:'Exceção perigosa',source:'AHA',q:'Atleta com síncope durante exercício tem QTc prolongado e monitor mostra taquicardia ventricular polimórfica sem pulso. Qual é a prioridade imediata?',o:['Betabloqueador oral e alta','Aguardar potássio antes de agir','Iniciar RCP e desfibrilação conforme algoritmo de ritmo chocável','Cardioversão sincronizada de rotina'],a:2,why:'TV polimórfica sem pulso exige RCP e desfibrilação; não há pulso nem sincronização confiável. A investigação de QT longo e correção de gatilhos acompanha a ressuscitação.'},
// 2. Guillain-Barré
{t:'neuro2',level:1,tag:'Reconhecimento',source:'GBS',q:'Paciente evolui em 5 dias com fraqueza flácida ascendente simétrica e arreflexia após diarreia. Hipótese mais provável:',o:['Esclerose lateral amiotrófica','Miopatia por corticoide','Síndrome de Guillain-Barré','Lesão medular compressiva isolada'],a:2,why:'Fraqueza progressiva e arreflexia, em curso agudo pós-infecção, sugerem polirradiculoneuropatia inflamatória aguda.'},
{t:'neuro2',level:2,tag:'Exame precoce',source:'GBS',q:'No 3º dia de fraqueza ascendente, o LCR é normal. O que fazer diante de forte suspeita clínica de SGB?',o:['Excluir SGB de forma definitiva','Manter vigilância clínica, respiratória e autonômica e complementar investigação','Liberar sem monitorização','Usar corticoide em pulso isolado'],a:1,why:'A dissociação albuminocitológica pode estar ausente no início. LCR normal precoce não exclui SGB; avaliação respiratória e disautonômica é essencial.'},
{t:'neuro2',level:2,tag:'Prioridade de gravidade',source:'GBS',q:'Paciente com SGB apresenta tosse fraca, voz anasalada e dificuldade crescente de engolir. Qual a prioridade?',o:['Repetir LCR até mostrar hiperproteinorraquia','Solicitar radiografia de mão','Iniciar fisioterapia ambulatorial e rever em um mês','Avaliar imediatamente ventilação, proteção de vias aéreas e necessidade de UTI'],a:3,why:'Disfunção bulbar e piora da força respiratória ameaçam ventilação e proteção de vias aéreas; avaliação seriada e monitorização intensiva podem ser necessárias.'},
{t:'neuro2',level:2,tag:'Terapia específica',source:'GBS',q:'Paciente não consegue caminhar independentemente e está progredindo por SGB. Qual opção é apropriada quando preenchidos critérios?',o:['Imunoglobulina intravenosa OU plasmaférese, com suporte e vigilância','Corticoterapia isolada obrigatória','Antibiótico profilático como terapia específica da neuropatia','Apenas observação domiciliar'],a:0,why:'IVIG ou plasmaférese são terapias específicas com eficácia em situações indicadas; corticoides isolados não são tratamento eficaz da SGB clássica.'},
{t:'neuro2',level:3,tag:'Detalhe N3',source:'GBS',q:'Paciente com SGB tem piora ventilatória apesar de saturação de O₂ ainda normal em repouso. Qual afirmação evita erro grave?',o:['Oximetria isolada descarta fraqueza respiratória iminente','Saturação normal torna desnecessária avaliação bulbar','A deterioração neuromuscular exige medidas seriadas de função ventilatória e avaliação clínica, mesmo com saturação normal','Dispneia só importa se houver infiltrado'],a:2,why:'A oximetria pode permanecer normal no início da falência ventilatória neuromuscular; acompanhar força respiratória seriada e sinais bulbares.'},
// 3. Esclerose múltipla / miastenia
{t:'neuro3',level:1,tag:'Topografia',source:'MG',q:'Ptose e diplopia que pioram com uso repetido, melhoram com repouso e ocorrem sem perda sensitiva. O quadro sugere:',o:['Miastenia gravis','Esclerose múltipla obrigatória','Neuropatia diabética distal','AVC cerebelar'],a:0,why:'Fatigabilidade ocular flutuante sem comprometimento sensitivo caracteriza disfunção da junção neuromuscular.'},
{t:'neuro3',level:2,tag:'Surto ou pseudossurto',source:'MS',q:'Paciente com esclerose múltipla apresenta piora de sintomas antigos durante febre e infecção urinária, sem novos sinais focalizadores. O raciocínio inicial deve considerar:',o:['Indicação automática de corticoide em pulso','Pseudossurto por infecção; tratar gatilho e reavaliar atividade','Nova doença autoimune sistêmica obrigatória','Exclusão definitiva de esclerose múltipla'],a:1,why:'Piora transitória de sintomas prévios diante de infecção/febre pode configurar pseudossurto; excluir infecção antes de tratar como surto verdadeiro.'},
{t:'neuro3',level:2,tag:'Crise miastênica',source:'MG',q:'Pessoa com miastenia desenvolve disfagia progressiva, fala anasalada, tosse débil e dispneia. A conduta prioritária é:',o:['Aguardar resultado de anticorpo anti-AChR','Prescrever colírio e alta','Avaliar proteção de via aérea, função respiratória e suporte intensivo, tratando desencadeante','Solicitar apenas ultrassonografia de tireoide'],a:2,why:'Crise miastênica é ameaça ventilatória e bulbar. Suporte, tratamento de precipitantes e terapia rápida conforme protocolo são prioritários.'},
{t:'neuro3',level:2,tag:'Investigação diagnóstica',source:'MS',q:'Jovem apresenta neurite óptica e RM com lesões sugestivas de desmielinização. Qual afirmação é mais correta?',o:['A RM isolada basta em qualquer caso','Critérios de disseminação e exclusão de diagnósticos alternativos são essenciais; LCR pode complementar em situações indicadas','Todo episódio é secundário a vasculite','Apenas anti-AChR define o diagnóstico'],a:1,why:'O diagnóstico de EM exige avaliação clínica e aplicação dos critérios contemporâneos, considerando imagem, LCR quando útil e exclusões.'},
{t:'neuro3',level:3,tag:'Mudança de conduta',source:'MG',q:'Paciente miastênica com fraqueza bulbar recebe novo fármaco associado à piora da transmissão neuromuscular. Qual atitude integra o detalhe farmacológico ao risco?',o:['Ignorar medicamento por não afetar doença autoimune','Substituir tratamento específico por benzodiazepínico','Aumentar doses de qualquer sedativo','Revisar potencial de exacerbação medicamentosa e monitorar função respiratória e deglutição'],a:3,why:'Certos medicamentos podem piorar a transmissão neuromuscular; exacerbação bulbar exige investigação de desencadeantes e segurança respiratória.'},
// 4. LES/SAAF/vasculites
{t:'reuma2',level:1,tag:'Fenótipo',source:'SLE',q:'Paciente com artrite inflamatória, fotossensibilidade, citopenias e proteinúria. Qual hipótese integra as manifestações?',o:['Osteoartrose','LES com possível comprometimento renal','Fibromialgia sem outra doença','Espondiloartrite isolada'],a:1,why:'Autoimunidade sistêmica com acometimento hematológico, cutâneo e renal favorece LES, que requer avaliação de órgão-alvo.'},
{t:'reuma2',level:2,tag:'Nefrite lúpica',source:'LUPUSK',q:'Mulher com LES apresenta hematúria glomerular, proteinúria nova e queda de função renal. Qual caminho inicial é mais adequado?',o:['Reduzir automaticamente toda imunossupressão','Tratar como cistite sem investigação renal','Urina/sedimento, proteinúria quantificada, função renal, complemento e avaliação nefrológica para possível biópsia','Aguardar seis meses para avaliar função renal'],a:2,why:'Sinais de nefrite exigem investigação tempestiva de atividade e eventual histologia para classificar e tratar conforme comprometimento.'},
{t:'reuma2',level:2,tag:'SAAF persistência',source:'APS',q:'Mulher com trombose não provocada e anticardiolipina positiva isoladamente em uma coleta. Qual elemento é necessário antes de afirmar persistência laboratorial de SAAF?',o:['Repetir anticorpos no intervalo recomendado, em geral pelo menos 12 semanas','Dosar FAN uma única vez','Excluir qualquer trombofilia sem história','Substituir todos os testes por hemograma'],a:0,why:'Resultados transitórios não bastam. A persistência de aPL deve ser avaliada em coletas separadas pelo intervalo recomendado, junto a manifestações clínicas.'},
{t:'reuma2',level:2,tag:'Rim-pulmão',source:'VASC',q:'Paciente com hemoptise, queda de hemoglobina, hematúria dismórfica e creatinina crescente. A primeira hipótese sindrômica e atitude é:',o:['Rinite comum; antihistamínico','Síndrome pulmão-rim potencialmente ameaçadora; avaliação urgente e investigação imunológica/renal','Asma leve; teste broncodilatador apenas','Episódio psicogênico sem exames'],a:1,why:'Hemorragia alveolar e glomerulonefrite rapidamente progressiva exigem avaliação urgente de vasculites, anti-MBG e outras causas.'},
{t:'reuma2',level:3,tag:'Exceção de anticoagulação',source:'APS',q:'Paciente com SAAF trombótica de alto risco e tripla positividade requer anticoagulação crônica. Qual ressalva evita uma escolha potencialmente inadequada?',o:['Todo anticoagulante oral direto é automaticamente equivalente à varfarina','A tripla positividade torna irrelevante o tipo de trombose','Anticoagular apenas se houver novo evento','Em SAAF de alto risco, preferir estratégia baseada em antagonista de vitamina K conforme indicação e evitar DOAC indiscriminado'],a:3,why:'Perfis de alto risco, incluindo tripla positividade, têm recomendações específicas; anticoagulantes diretos não devem ser tratados como intercambiáveis.'},
// 5. Emergências oncológicas
{t:'onco',level:1,tag:'Reconhecimento',source:'TLS',q:'Após iniciar terapia para neoplasia de alta proliferação, paciente tem hiperpotassemia, hiperfosfatemia, hipocalcemia e hiperuricemia. Síndrome principal:',o:['Síndrome de lise tumoral','Síndrome nefrótica isolada','Insuficiência adrenal crônica','Diarreia osmótica'],a:0,why:'Distúrbios metabólicos típicos em contexto de destruição tumoral rápida sugerem síndrome de lise tumoral.'},
{t:'onco',level:2,tag:'Neutropenia febril',source:'FN',q:'Pessoa em quimioterapia com neutrófilos muito reduzidos apresenta febre e hipotensão. Após estabilização inicial, o que não deve ser retardado?',o:['Antibiótico empírico intravenoso com cobertura antipseudomonas conforme risco/protocolo','Aguardar hemoculturas definitivas por dias','Dar alta com sintomáticos','Evitar avaliação de foco'],a:0,why:'Febre neutropênica de alto risco é emergência; colher culturas sem atrasar tratamento antibiótico adequado, fluidos e avaliação de sepse conforme contexto.'},
{t:'onco',level:2,tag:'Compressão medular',source:'MSCC',q:'Paciente oncológico com dor lombar progressiva, retenção urinária e fraqueza nas pernas. Qual a melhor prioridade?',o:['Marcar fisioterapia de rotina','Desconsiderar sintomas sem fratura no raio X','Avaliação neurológica urgente, RM de coluna e equipe especializada para descompressão/tratamento','Dar analgésico e rever em quatro semanas'],a:2,why:'Déficit motor e retenção urinária em câncer sugerem compressão medular. O manejo não deve atrasar investigação e intervenção urgentes.'},
{t:'onco',level:2,tag:'Hipercalcemia grave',source:'HYPERC',q:'Paciente com malignidade apresenta confusão, desidratação e cálcio intensamente elevado. Qual abordagem inicial é apropriada?',o:['Restringir líquidos em todos os casos','Reposição volêmica individualizada, avaliação de gravidade/ECG/rim e tratamento antirreabsortivo conforme protocolo','Prescrever suplemento de cálcio','Aguardar semanas sem monitorização'],a:1,why:'Hipercalcemia sintomática exige tratamento urgente e ajuste à função cardíaca/renal; fluidos, terapia redutora de cálcio e controle da neoplasia são centrais.'},
{t:'onco',level:3,tag:'Ordem temporal',source:'TLS',q:'Na lise tumoral com potássio alto e alterações no ECG, qual prioridade é mais segura?',o:['Iniciar urato-redutor e só então abordar ECG','Tratar imediatamente a hiperpotassemia ameaçadora, com monitorização, além do manejo de lise tumoral','Repor potássio por via oral','Suspender a monitorização se a creatinina estiver normal'],a:1,why:'Hiperpotassemia com alterações eletrocardiográficas ameaça a vida imediatamente; estabilização e tratamento do potássio precedem intervenções metabólicas menos imediatas.'},
// 6. Hematologia — 2 N1 3 N2
{t:'hema',level:1,tag:'Hemograma e síndrome',source:'APL',q:'Indivíduo com petéquias, anemia, plaquetopenia e blastos no sangue periférico. Qual grupo diagnóstico deve ser considerado inicialmente?',o:['Anemia fisiológica','Leucemia aguda','Osteoartrose','Hipotireoidismo subclínico isolado'],a:1,why:'Blastos e citopenias são fortes indícios de neoplasia hematológica aguda, exigindo caracterização e avaliação de gravidade.'},
{t:'hema',level:1,tag:'Síndrome plasmocitária',source:'MYELO',q:'Paciente com anemia, creatinina elevada, lesões ósseas líticas e hipercalcemia. Qual neoplasia é mais sugestiva?',o:['Linfoma de Hodgkin','Leucemia mieloide crônica','Mieloma múltiplo','Leucemia linfoide aguda isolada'],a:2,why:'O padrão CRAB orienta suspeita de mieloma múltiplo; investigação confirma doença clonal e critérios de tratamento.'},
{t:'hema',level:2,tag:'LPA urgência',source:'APL',q:'Pessoa com suspeita morfológica de leucemia promielocítica aguda tem sangramento e fibrinogênio baixo. Qual atitude deve acompanhar a investigação urgente?',o:['Aguardar citogenética definitiva antes de toda terapia','Tratar como plaquetopenia imune simples','Iniciar prontamente ATRA sob suspeita forte e suporte intensivo de coagulopatia conforme hematologia','Dar alta com ferro oral'],a:2,why:'LPA é emergência hematológica pelo risco hemorrágico. Suspeita consistente exige abordagem imediata com ATRA e suporte, sem aguardar confirmação final.'},
{t:'hema',level:2,tag:'Linfoma exame de confirmação',source:'LYM',q:'Paciente com adenomegalia persistente, perda ponderal e sudorese noturna. Qual exame é preferível para confirmar e tipar um possível linfoma?',o:['Sorologia anti-HIV como único exame confirmador','Biópsia de tecido adequada à arquitetura e imuno-histoquímica, conforme sítio','Apenas hemograma normal','Ultrassom isolado sem amostra'],a:1,why:'Classificação de linfoma depende de tecido e métodos histológicos/imunofenotípicos; imagem isolada não fornece tipo histológico.'},
{t:'hema',level:2,tag:'Leucemia risco',source:'APL',q:'Hemograma com hiperleucocitose, dispneia, confusão e blastos sugere qual complicação e prioridade?',o:['Leucostase ameaçadora; avaliação hematológica emergencial e medidas de suporte/citorredução conforme contexto','Quadro sempre benigno com alta segura','Deficiência de ferro isolada','Crise hipoglicêmica obrigatória'],a:0,why:'Leucostase é emergência potencialmente letal em hiperleucocitose, especialmente em certas leucemias agudas, e exige tratamento especializado urgente.'},
// 7. Gastro — 2 N1 2 N2 1 N3
{t:'gastro',level:1,tag:'Topografia GI',source:'CD',q:'Diarreia crônica e dor abdominal com fístula perianal e lesões segmentares em colonoscopia. Qual doença é mais provável?',o:['Doença de Crohn','Retocolite ulcerativa clássica','Celiaquia isolada','Diverticulose assintomática'],a:0,why:'Inflamação transmural, lesões salteadas e doença perianal fistulizante favorecem Crohn.'},
{t:'gastro',level:1,tag:'Doença celíaca',source:'CEL',q:'Paciente com anemia ferropriva, distensão e diarreia crônica apresenta anti-transglutaminase IgA positivo. Qual hipótese é mais compatível?',o:['Síndrome de lise tumoral','Doença celíaca','Insuficiência cardíaca','Vasculite ANCA isolada'],a:1,why:'Má absorção e sorologia compatível sugerem doença celíaca; confirmação e interpretação dependem do contexto, incluindo consumo de glúten.'},
{t:'gastro',level:2,tag:'Diagnóstico celíaco',source:'CEL',q:'Paciente interrompeu glúten antes de fazer investigação de doença celíaca e agora tem sorologia negativa. O que é mais apropriado?',o:['Concluir ausência definitiva de doença','Afirmar diagnóstico apenas pelos sintomas','Considerar efeito da retirada de glúten na acurácia e planejar investigação orientada','Solicitar colonoscopia para excluir qualquer enteropatia'],a:2,why:'Redução de exposição ao glúten pode negativar marcadores e dificultar diagnóstico. Reavaliação deve considerar história, IgA total, sorologia e biópsia/estratégia conforme especialista.'},
{t:'gastro',level:2,tag:'Alarme colorretal',source:'CRC',q:'Homem de 54 anos relata perda de peso, sangue nas fezes e anemia ferropriva. Qual exame deve ser priorizado para esclarecer hipótese de neoplasia colorretal?',o:['Repetir apenas hemograma por um ano','Colonoscopia diagnóstica com biópsias de lesões suspeitas','Somente pesquisa de sangue oculto em vez de avaliação','Tratar empiricamente como hemorroida'],a:1,why:'Sinais de alarme exigem investigação diagnóstica, não simples rastreamento; colonoscopia com biópsia é central quando apropriada.'},
{t:'gastro',level:3,tag:'Imunoglobulina A',source:'CEL',q:'Suspeita forte de celíaca, tTG-IgA negativa e IgA total muito baixa. Qual próxima consideração é correta?',o:['A sorologia negativa exclui doença em deficiência de IgA','Apenas fazer teste de intolerância à lactose','Empregar avaliação sorológica baseada em IgG e/ou endoscopia conforme contexto','Iniciar dieta sem glúten e encerrar investigação'],a:2,why:'Deficiência de IgA pode causar falso-negativo em testes IgA; testes IgG apropriados e investigação histológica quando indicada podem ser necessários.'},
// 8. Miopatias / ES / Sjögren — 3 N1 2 N2
{t:'reuma1',level:1,tag:'Fenótipo cutâneo',source:'MYOSITIS',q:'Fraqueza proximal simétrica associada a pápulas de Gottron e rash heliotrópico sugere:',o:['Miopatia necrosante imunomediada','Dermatomiosite clássica','Miosite por corpos de inclusão','Miopatia por glicocorticoide'],a:1,why:'Manifestações cutâneas características com fraqueza proximal favorecem dermatomiosite.'},
{t:'reuma1',level:1,tag:'Fenótipo vascular',source:'SSC',q:'Raynaud, esclerodactilia, telangiectasias e disfagia por hipomotilidade esofágica são característicos de:',o:['Doença mista do tecido conjuntivo','Esclerose sistêmica','Fasciíte eosinofílica','Doença indiferenciada do tecido conjuntivo'],a:1,why:'Fibrose e vasculopatia em pele e trato gastrointestinal sugerem esclerose sistêmica, com avaliação pulmonar e cardíaca relevante.'},
{t:'reuma1',level:1,tag:'Fenótipo sicca',source:'SJOG',q:'Olhos secos, boca seca, aumento glandular salivar e anti-SSA/Ro positivo sugerem:',o:['Síndrome de Sjögren','Sialadenite por IgG4','Sarcoidose glandular','Sialadenite por hepatite C'],a:0,why:'Síndrome sicca com manifestações glandulares e autoanticorpo compatível apoia Sjögren, devendo integrar avaliação clínica e testes.'},
{t:'reuma1',level:2,tag:'Órgão ameaçado',source:'SSC',q:'Pessoa com esclerose sistêmica difusa desenvolve hipertensão abrupta, oligúria e creatinina em elevação. Qual complicação é crítica?',o:['Crise renal esclerodérmica','Glomerulonefrite associada a ANCA','Necrose tubular aguda por hipoperfusão','Nefrite intersticial medicamentosa'],a:0,why:'Crise renal esclerodérmica é emergência; reconhecer contexto clínico e instituir manejo pressórico com IECA sob monitorização urgente.'},
{t:'reuma1',level:2,tag:'Complicação pulmonar',source:'MYOSITIS',q:'Paciente com síndrome antissintetase e fraqueza muscular relata dispneia progressiva e crepitações bibasais. O eixo de investigação prioritário é:',o:['Hipertensão pulmonar, com ecocardiograma e estimativa de pressão','Doença intersticial, com função pulmonar e tomografia de alta resolução','Disfunção diafragmática, com ultrassom e medidas de pressão inspiratória','Aspiração por disfagia, com avaliação da deglutição e via aérea'],a:1,why:'Miopatias inflamatórias, especialmente síndrome antissintetase, podem cursar com doença pulmonar intersticial, principal determinante prognóstico.'}
];
window.MASTER_QUESTIONS.push(...window.MASTER_BANK_QUESTIONS);

/* Revisões editoriais de dezembro de 2026. As versões anteriores são preservadas. */
window.MASTER_BANK_QUESTION_REVISIONS = {
  "2": {
    "q": "Sentada durante uma coleta de sangue, uma paciente sente calor e náusea, empalidece e perde a consciência por poucos segundos. A testemunha conta quatro abalos dos braços após a queda. A paciente recobra a orientação imediatamente. Qual interpretação melhor integra os achados?",
    "o": [
      "Síncope vasovagal com abalos, dado o pródromo autonômico e a recuperação rápida",
      "Crise epiléptica bilateral, dada a associação de amnésia do evento com abalos nos braços",
      "Síncope ortostática com abalos, dada a recuperação da consciência após cair ao chão",
      "Pseudosíncope psicogênica, dada a exposição a um gatilho emocional durante o procedimento"
    ],
    "a": 0,
    "explanations": [
      "Dor ou apreensão durante a punção, náusea, palidez e orientação imediata favorecem síncope reflexa. A hipoperfusão cerebral transitória pode causar poucos abalos após a perda de consciência.",
      "Amnésia do momento da perda de consciência e abalos também aparecem na síncope. Abalos numerosos e rítmicos ou confusão prolongada na recuperação favoreceriam crise epiléptica.",
      "Deitar pode melhorar vários tipos de síncope. Ocorreu perda de consciência durante a punção com a paciente sentada e sem mudança postural, o que desfavorece hipotensão ortostática.",
      "Estresse pode desencadear pseudosíncope ou síncope reflexa. A palidez, o pródromo autonômico e a perda de consciência de segundos favorecem o mecanismo vasovagal. Fechamento ocular persistente e episódios mais longos favorecem pseudosíncope."
    ],
    "why": "Para diferenciar síncope e crise epiléptica, reconstrua a sequência entre gatilho, pródromo, perda de consciência, abalos e recuperação. Poucos abalos depois da queda com reorientação imediata são compatíveis com síncope vasovagal.",
    "sourceUrl": "https://academic.oup.com/eurheartj/article/39/21/1883/4939241"
  },
  "3": {
    "q": "Um adulto estável recuperou-se de uma primeira crise tônico-clônica, sem provocador agudo identificado. Qual estratégia ambulatorial melhor avalia a causa e o risco de recorrência?",
    "o": [
      "Priorizar TC de crânio e dispensar os demais exames se a imagem for normal",
      "Planejar EEG e neuroimagem apropriada, integrando os achados aos fatores clínicos de recorrência",
      "Iniciar tratamento de manutenção pelo padrão motor e adiar a investigação etiológica",
      "Estimar o risco por história familiar e iniciar a investigação após uma segunda crise"
    ],
    "a": 1,
    "explanations": [
      "Uma TC normal pode afastar algumas lesões agudas. Ela tem sensibilidade menor para certas lesões epileptogênicas e não informa se há atividade epileptiforme no EEG.",
      "Descargas epileptiformes no EEG e alterações estruturais pertinentes na imagem aumentam o risco de recorrência. A RM é mais sensível para diversas causas estruturais, quando indicada. O contexto inclui lesão cerebral remota e crise noturna.",
      "O padrão tônico-clônico auxilia a descrição do evento. A decisão de usar medicação de manutenção depende do risco individual, dos efeitos adversos e da preferência do paciente, além da investigação etiológica.",
      "A história familiar é útil, mas não substitui a avaliação após a primeira crise. EEG e neuroimagem podem detectar fatores prognósticos que mudam a conduta antes de uma recorrência."
    ],
    "why": "A investigação da primeira crise não provocada pode identificar uma causa tratável e fatores de recorrência. A decisão sobre tratamento contínuo usa esse risco individual e as preferências do paciente.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/25901057/"
  },
  "4": {
    "q": "Um atleta desmaia durante o exercício. ECG prévio mostrava QTc prolongado. Agora está inconsciente, sem pulso, com taquicardia ventricular polimórfica sustentada no monitor. O desfibrilador está disponível. Qual sequência inicial é indicada?",
    "o": [
      "Iniciar compressões, administrar magnésio intravenoso e preparar o choque após o bolus",
      "Iniciar compressões, administrar epinefrina intravenosa e preparar o choque após a dose",
      "Iniciar compressões, desfibrilar assim que possível e retomar imediatamente as compressões",
      "Iniciar compressões, preparar cardioversão sincronizada e retomar as compressões após o choque"
    ],
    "a": 2,
    "explanations": [
      "Magnésio pode ser útil na torsades de pointes associada a QT longo, especialmente para recorrências. A administração não deve atrasar a desfibrilação de uma taquicardia ventricular sem pulso.",
      "Epinefrina integra a ressuscitação. Em ritmo chocável, a AHA orienta priorizar as tentativas iniciais de desfibrilação e as compressões antes de administrá-la.",
      "Taquicardia ventricular polimórfica sem pulso é um ritmo de parada chocável. Desfibrile sem sincronizar assim que disponível e retome a RCP imediatamente após o choque.",
      "Na taquicardia polimórfica a morfologia e a amplitude do QRS variam. A sincronização pode falhar e atrasar o choque indicado para o paciente sem pulso."
    ],
    "why": "A ausência de pulso define a prioridade. RCP de alta qualidade e desfibrilação precoce vêm antes da correção dos gatilhos do QT longo.",
    "sourceUrl": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-advanced-life-support"
  },
  "6": {
    "q": "No terceiro dia de parestesias e fraqueza ascendente simétrica com arreflexia, o líquor tem celularidade e proteínas normais. A força continua diminuindo. Qual é o próximo passo mais apropriado?",
    "o": [
      "Manter o paciente em observação e decidir sobre monitorização após repetir o líquor",
      "Internar, acompanhar função respiratória e autonômica e prosseguir a investigação neurológica",
      "Priorizar ressonância de coluna e definir a vigilância respiratória conforme a imagem",
      "Solicitar eletroneuromiografia e iniciar vigilância intensiva apenas se houver desmielinização"
    ],
    "a": 1,
    "explanations": [
      "O líquido cefalorraquidiano pode ter proteínas normais na primeira semana. A monitorização indicada pela suspeita clínica não deve aguardar uma nova punção.",
      "A combinação de fraqueza progressiva e arreflexia sustenta a suspeita de Guillain–Barré. Monitorar ventilação, deglutição e disautonomia em ambiente hospitalar permite identificar deterioração enquanto se investiga a causa.",
      "A ressonância pode ser útil diante de sinais de lesão medular ou outro diagnóstico alternativo. O exame não determina o momento de vigiar a respiração em uma neuropatia periférica rapidamente progressiva.",
      "A eletroneuromiografia pode ajudar na confirmação e na caracterização. A síndrome também tem variantes axonais e o exame pode ser inicialmente pouco informativo. A vigilância depende do risco clínico."
    ],
    "why": "Proteínas normais no líquor precoce não afastam Guillain–Barré. A progressão clínica determina a necessidade imediata de vigilância respiratória e autonômica.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/jns.12594"
  },
  "7": {
    "q": "Uma pessoa internada por síndrome de Guillain–Barré desenvolve tosse fraca, voz anasalada e dificuldade crescente para engolir secreções. Qual medida tem prioridade agora?",
    "o": [
      "Iniciar a imunoterapia indicada e reavaliar a força respiratória após a infusão",
      "Solicitar gasometria e indicar terapia intensiva após o aparecimento de hipercapnia",
      "Instituir jejum e encaminhar para avaliação da deglutição como primeira intervenção",
      "Avaliar imediatamente ventilação e proteção das vias aéreas com a equipe de terapia intensiva"
    ],
    "a": 3,
    "explanations": [
      "A imunoterapia trata a neuropatia, mas a resposta não é imediata. Tosse ineficaz e dificuldade de lidar com secreções exigem avaliação respiratória sem esperar melhora com a infusão.",
      "A hipercapnia pode aparecer tardiamente na fraqueza neuromuscular. Usá-la como condição para avaliação intensiva pode atrasar o suporte diante de sinais bulbares claros.",
      "O jejum reduz a exposição à aspiração alimentar. O paciente ainda pode aspirar saliva ou perder a capacidade de ventilar. Avaliar a via aérea e a ventilação precede definir segurança da alimentação.",
      "Os sinais bulbares ameaçam a proteção das vias aéreas. Avalie a capacidade de eliminar secreções e a função ventilatória e acione a equipe que pode prover monitorização e suporte precoce."
    ],
    "why": "Disfagia progressiva e tosse ineficaz são sinais de risco ventilatório em Guillain–Barré. Avalie a necessidade de terapia intensiva antes de esperar alterações gasométricas ou resposta à imunoterapia.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/jns.12594"
  },
  "9": {
    "q": "Em uma pessoa com síndrome de Guillain–Barré, surgem ortopneia e dificuldade para completar frases. A SpO₂ em ar ambiente permanece em 98%. Qual estratégia melhor identifica deterioração ventilatória precoce?",
    "o": [
      "Priorizar a tendência da oximetria e solicitar gasometria quando houver dessaturação",
      "Medir gases arteriais e reservar os testes de força para após confirmação de hipercapnia",
      "Medir capacidade vital e força inspiratória de forma seriada e reavaliar a função bulbar",
      "Acompanhar a imagem torácica e usar sinais de atelectasia como primeiro marcador de deterioração"
    ],
    "a": 2,
    "explanations": [
      "A oximetria mede oxigenação. Ela pode permanecer normal enquanto a força dos músculos ventilatórios diminui, de modo que esperar dessaturação atrasa a avaliação.",
      "Gasometria é útil para medir as trocas gasosas e identificar hipoventilação estabelecida. Hipercapnia pode ser tardia e não deve determinar quando começar a medir força ventilatória.",
      "A queda da capacidade vital ou da força inspiratória permite reconhecer perda de reserva. A avaliação bulbar e da tosse complementa essas medidas ao identificar risco de aspiração e secreções retidas.",
      "A imagem pode detectar consequências ou diagnósticos concorrentes, como atelectasia ou aspiração. Uma radiografia normal não mede reserva ventilatória."
    ],
    "why": "SpO₂ normal não mede a força para ventilar. Em fraqueza neuromuscular progressiva, a tendência de capacidade vital e força inspiratória, junto aos sinais bulbares, orienta a avaliação precoce.",
    "sourceUrl": "https://onlinelibrary.wiley.com/doi/full/10.1111/jns.12594"
  },
  "12": {
    "q": "Uma pessoa com miastenia gravis apresenta dispneia em repouso, voz anasalada, tosse ineficaz e dificuldade para eliminar secreções. Ao chegar à emergência, qual intervenção tem prioridade?",
    "o": [
      "Iniciar imunoglobulina intravenosa e definir o suporte ventilatório conforme a resposta inicial",
      "Iniciar corticosteroide e reavaliar a deglutição e a força ventilatória após a primeira dose",
      "Avaliar ventilação e proteção de vias aéreas, acionando suporte intensivo e investigando precipitantes",
      "Ajustar a piridostigmina e usar a resposta clínica para decidir sobre internação monitorizada"
    ],
    "a": 2,
    "explanations": [
      "Imunoglobulina é opção de tratamento rápido da exacerbação grave. Sua administração não protege de imediato a via aérea, e a avaliação respiratória deve ocorrer sem aguardar efeito.",
      "Corticosteroide pode compor o tratamento imunossupressor, mas seu início pode causar piora transitória e ele não resolve a ameaça ventilatória naquele momento.",
      "Os sinais bulbares e respiratórios indicam risco de aspiração e falência ventilatória. É prioritário avaliar proteção de via aérea e força respiratória, preparar suporte intensivo e tratar o precipitante em paralelo.",
      "Piridostigmina é tratamento sintomático. Sua resposta não define segurança ventilatória e o aumento pode elevar secreções em quem já tem tosse débil."
    ],
    "why": "Na exacerbação miastênica com deterioração bulbar e respiratória, a segurança da via aérea e da ventilação precede a resposta à terapia específica.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4977114/"
  },
  "13": {
    "q": "Uma adulta jovem tem primeiro episódio de neurite óptica unilateral e lesões periventriculares sugestivas de desmielinização na RM cerebral. Qual abordagem melhor sustenta uma eventual confirmação de esclerose múltipla?",
    "o": [
      "Confirmar pela RM cerebral e usar a avaliação do nervo óptico para documentar apenas a gravidade",
      "Aplicar critérios atuais, documentar o acometimento óptico e avaliar LCR e diagnósticos alternativos conforme indicação",
      "Confirmar pela presença de bandas oligoclonais no LCR, mesmo sem correlação com o padrão de lesões",
      "Aguardar uma nova crise clínica para decidir se os critérios de esclerose múltipla podem ser aplicados"
    ],
    "a": 1,
    "explanations": [
      "Lesões periventriculares podem contribuir para o diagnóstico, desde que tenham características típicas. O nervo óptico pode contar como localização adicional pelos critérios atuais, se o acometimento for documentado de forma apropriada.",
      "O diagnóstico integra quadro clínico, topografia e características dos achados, com apoio do LCR quando indicado. Neurite óptica também pode decorrer de outras doenças, como NMOSD ou MOGAD, especialmente diante de achados atípicos.",
      "Bandas oligoclonais restritas ao LCR apoiam o diagnóstico em um contexto compatível. Elas ocorrem em outras doenças inflamatórias e não substituem a avaliação do padrão clínico e anatômico.",
      "Os critérios atuais permitem diagnóstico na primeira apresentação quando as combinações requeridas de evidências estão presentes. Uma segunda crise não é pré-requisito para aplicar os critérios."
    ],
    "why": "Os critérios de McDonald de 2024, publicados em 2025, incluem o nervo óptico entre as localizações diagnósticas. A impressão final depende do conjunto de achados e da avaliação de explicações alternativas.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/40975101/"
  },
  "14": {
    "q": "Uma paciente com miastenia gravis começa ciprofloxacino para uma infecção e, no dia seguinte, surgem disfagia e voz anasalada progressivas. Qual plano aborda melhor a exposição farmacológica e a piora clínica?",
    "o": [
      "Manter o ciprofloxacino para tratar o provável gatilho infeccioso e aumentar a medicação sintomática",
      "Suspender o ciprofloxacino e adiar a substituição do antibiótico até a avaliação neurológica",
      "Revisar a dose renal do ciprofloxacino e decidir sobre troca se a próxima dose piorar os sintomas",
      "Trocar o ciprofloxacino por cobertura adequada e avaliar imediatamente deglutição e força ventilatória"
    ],
    "a": 3,
    "explanations": [
      "Infecção pode precipitar exacerbação, e ciprofloxacino também pode agravar a fraqueza miastênica. Aumentar tratamento sintomático não corrige a exposição nem avalia a via aérea.",
      "Suspender um possível precipitante é apropriado. A infecção permanece um possível gatilho, de modo que deve receber um esquema alternativo clinicamente adequado em vez de ser deixada sem cobertura.",
      "A dose renal correta não elimina o risco de exacerbação da miastenia pelas fluoroquinolonas. Com sintomas bulbares progressivos, aguardar uma nova exposição deixa de abordar um risco já reconhecível.",
      "Use alternativa eficaz para o foco e a suscetibilidade quando disponíveis. Sintomas bulbares progressivos exigem avaliação imediata da proteção da via aérea e da reserva ventilatória."
    ],
    "why": "A infecção e a fluoroquinolona podem contribuir para a piora. Corrija a exposição mantendo o tratamento adequado da infecção e avalie imediatamente a função bulbar e respiratória.",
    "sourceUrl": "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=888dc7f9-ad9c-4c00-8d50-8ddfd9bd27c0"
  },
  "16": {
    "q": "Uma mulher com LES, sem nefrite prévia, tem hematúria com hemácias dismórficas, proteinúria nova e elevação progressiva da creatinina. Qual caminho inicial esclarece melhor o comprometimento renal?",
    "o": [
      "Investigar obstrução por ultrassonografia e usar o resultado para definir o seguimento renal",
      "Iniciar imunossupressão de manutenção pela sorologia do LES, sem caracterizar a lesão renal",
      "Quantificar proteinúria, avaliar sedimento, função renal e complemento e encaminhar para possível biópsia",
      "Iniciar bloqueio do sistema renina-angiotensina e repetir função renal e urina ao fim do seguimento programado"
    ],
    "a": 2,
    "explanations": [
      "A ultrassonografia avalia anatomia e obstrução. Hemácias dismórficas e proteinúria favorecem origem glomerular e exigem investigação mesmo com imagem renal normal.",
      "Complemento e anti-DNA de dupla hélice ajudam a avaliar atividade. A sorologia não caracteriza a classe histológica, a atividade e a cronicidade da lesão, elementos que podem modificar a escolha do esquema.",
      "Sedimento ativo, proteinúria nova e piora da filtração justificam avaliação nefrológica tempestiva. A avaliação clínica e laboratorial caracteriza o comprometimento e orienta a indicação de biópsia.",
      "Bloqueio do sistema renina-angiotensina pode reduzir proteinúria em situações selecionadas. A creatinina em elevação com sedimento ativo exige esclarecer a causa prontamente, com avaliação da segurança do fármaco."
    ],
    "why": "A suspeita de nefrite lúpica exige caracterizar atividade glomerular e função renal prontamente. Quando indicada, a biópsia classifica a lesão e orienta a terapia.",
    "sourceUrl": "https://kdigo.org/wp-content/uploads/2024/01/KDIGO-2024-Lupus-Nephritis-Guideline.pdf"
  },
  "17": {
    "q": "Uma mulher com trombose venosa não provocada tem anticardiolipina IgG positiva em título significativo em uma única coleta. Qual estratégia documenta se esse anticorpo está persistentemente positivo?",
    "o": [
      "Repetir a anticardiolipina IgG após intervalo mínimo de 12 semanas e avaliar se permanece positiva",
      "Repetir a anticardiolipina IgG após seis semanas e interpretar dois resultados positivos como persistência",
      "Confirmar o resultado em outro laboratório na mesma semana e usar a concordância para estabelecer persistência",
      "Dosar anti-β₂-glicoproteína I na primeira avaliação e usá-lo como confirmação da anticardiolipina"
    ],
    "a": 0,
    "explanations": [
      "A positividade do mesmo anticorpo em coletas separadas por pelo menos 12 semanas documenta persistência laboratorial, que deve ser interpretada junto ao evento clínico e ao perfil completo de anticorpos.",
      "Dois resultados concordantes com intervalo de seis semanas ainda podem refletir positividade transitória. O intervalo aceito para documentar persistência é de pelo menos 12 semanas.",
      "A confirmação por outro laboratório pode ajudar a resolver uma dúvida analítica. Duas amostras em datas próximas não demonstram persistência ao longo do tempo.",
      "Anti-β₂-glicoproteína I integra a avaliação dos anticorpos antifosfolípides. Seu resultado não substitui a confirmação temporal da anticardiolipina IgG específica."
    ],
    "why": "Persistência é um critério temporal. Repita o anticorpo após pelo menos 12 semanas e integre o resultado ao quadro clínico, sem aguardar essa confirmação para tratar a trombose aguda.",
    "sourceUrl": "https://ard.bmj.com/content/82/10/1258"
  },
  "18": {
    "q": "Um paciente apresenta hemoptise, infiltrados pulmonares bilaterais, queda de hemoglobina, hematúria com cilindros hemáticos e creatinina em ascensão. Qual hipótese sindrômica melhor organiza a primeira abordagem?",
    "o": [
      "Pneumonia bilateral com lesão renal séptica, priorizando investigação infecciosa antes de caracterizar o sedimento",
      "Síndrome pulmão-rim, com avaliação respiratória e renal urgente e investigação de vasculite e doença anti-MBG",
      "Embolia pulmonar com infarto e hipoperfusão renal, priorizando angiotomografia para decidir anticoagulação",
      "Edema pulmonar cardiogênico com síndrome cardiorrenal, com avaliação cardíaca e teste de resposta à diurese"
    ],
    "a": 1,
    "explanations": [
      "Infecção pode causar infiltrados pulmonares e lesão renal e deve ser avaliada conforme o contexto. Cilindros hemáticos apontam para glomerulonefrite e tornam inadequado adiar a caracterização renal.",
      "A combinação favorece hemorragia alveolar com glomerulonefrite rapidamente progressiva. Avalie oxigenação, hemorragia e função renal, pesquise ANCA e anti-MBG e envolva urgentemente equipes especializadas.",
      "Embolia com infarto pode causar hemoptise. Hipoperfusão isolada tem dificuldade para explicar cilindros hemáticos, e presumir embolia pode levar a anticoagulação em uma possível hemorragia alveolar.",
      "Congestão pode produzir infiltrados bilaterais e disfunção renal. A queda da hemoglobina e o sedimento glomerular ativo favorecem uma hipótese que inclua hemorragia alveolar e glomerulonefrite."
    ],
    "why": "Hemoptise com infiltrados e queda de hemoglobina, associada a sedimento nefrítico, aponta para uma emergência pulmão-rim e exige avaliação respiratória, renal e etiológica simultâneas.",
    "sourceUrl": "https://kdigo.org/wp-content/uploads/2024/05/KDIGO-2024-ANCA-Vasculitis-Guideline-Update.pdf"
  },
  "19": {
    "q": "Um adulto com síndrome antifosfolípide trombótica, tripla positividade persistente e primeira trombose venosa profunda não provocada precisa de anticoagulação de manutenção. Não há evento arterial prévio nem recorrência. Qual plano é preferido?",
    "o": [
      "Manter rivaroxabana em dose terapêutica por longo prazo pelo esquema usual de trombose venosa",
      "Manter varfarina por longo prazo com alvo inicial de INR entre 3 e 4 pela tripla positividade",
      "Manter varfarina com INR entre 2 e 3 e suspender após seis meses sem recorrência",
      "Manter varfarina por longo prazo com alvo de INR entre 2 e 3 e acompanhamento regular"
    ],
    "a": 3,
    "explanations": [
      "Rivaroxabana é utilizada em muitas tromboses venosas. Em SAAF com tripla positividade, observou-se maior risco de recorrência com rivaroxabana, e as diretrizes recomendam evitá-la nesse perfil.",
      "Para um primeiro evento venoso, a faixa de INR de 2 a 3 é o padrão. Intensificação pode ser discutida em contextos específicos, como recorrência apesar de tratamento adequado, e aumenta a exposição a sangramento.",
      "A intensidade está apropriada, mas a natureza não provocada do evento e o perfil antifosfolípide sustentam anticoagulação de longo prazo. A ausência de recorrência nos primeiros meses não indica suspensão programada.",
      "O antagonista da vitamina K é a estratégia preferida para uma primeira trombose venosa não provocada em SAAF de alto risco. O alvo inicial recomendado é INR de 2 a 3 com seguimento regular."
    ],
    "why": "A tripla positividade persistente muda a escolha do anticoagulante. Para o primeiro evento venoso não provocado, prefira antagonista da vitamina K de longo prazo com INR de 2 a 3.",
    "sourceUrl": "https://ard.bmj.com/content/early/2019/05/14/annrheumdis-2019-215213.long"
  },
  "21": {
    "q": "Oito dias após quimioterapia, um adulto apresenta temperatura de 39 °C, neutrófilos de 80/mm³ e pressão de 86/54 mmHg após o início da reposição volêmica. A equipe está colhendo hemoculturas. Qual estratégia antibiótica deve ser iniciada agora?",
    "o": [
      "Iniciar betalactâmico antipseudomonas intravenoso e adaptar a cobertura ao risco microbiológico",
      "Introduzir ceftriaxona intravenosa e ampliar a cobertura se as culturas mostrarem resistência",
      "Introduzir ciprofloxacino com amoxicilina-clavulanato por via oral e reavaliar após observação",
      "Introduzir vancomicina intravenosa enquanto se aguarda a identificação de bacilos gram-negativos"
    ],
    "a": 0,
    "explanations": [
      "Neutropenia profunda com instabilidade indica alto risco. Inicie cobertura empírica intravenosa antipseudomonas sem esperar culturas, adaptada a exposição prévia, foco e epidemiologia local. Mantenha o manejo da sepse em paralelo.",
      "Ceftriaxona pode ser apropriada em algumas infecções documentadas ou contextos ambulatoriais selecionados. Sua cobertura não é adequada para Pseudomonas neste quadro de alto risco.",
      "A terapia oral é reservada a pacientes cuidadosamente selecionados, estáveis e de baixo risco. A hipotensão torna inadequado começar com um esquema ambulatorial.",
      "Vancomicina pode complementar o esquema quando houver indicação de cobertura gram-positiva adicional. Sozinha não cobre bacilos gram-negativos e não substitui o betalactâmico antipseudomonas."
    ],
    "why": "Febre com neutropenia profunda e hipotensão exige antibiótico intravenoso empírico imediato com cobertura antipseudomonas. Colha culturas rapidamente, sem retardar a primeira dose.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11836497/"
  },
  "22": {
    "q": "Uma pessoa com câncer de mama metastático tem dor lombar progressiva, fraqueza nas pernas e retenção urinária nova. Há acesso à RM e nenhuma contraindicação conhecida ao exame. Qual abordagem é prioritária?",
    "o": [
      "Solicitar TC lombar e reservar a RM para confirmar metástase vertebral visível na tomografia",
      "Iniciar dexametasona e decidir sobre a RM após observar a resposta dos sintomas ao corticoide",
      "Acionar equipe especializada, solicitar RM urgente de toda a coluna e iniciar dexametasona",
      "Pedir RM lombar programada e priorizar avaliação urológica para determinar a causa da retenção"
    ],
    "a": 2,
    "explanations": [
      "A TC avalia osso e pode ser alternativa se a RM for contraindicada. Ela não deve ser usada como filtro antes da RM disponível em uma suspeita de compressão medular.",
      "Dexametasona é indicada diante dos sinais neurológicos, mas melhora clínica após corticoide não exclui compressão. A investigação e a avaliação especializada continuam urgentes.",
      "Dor, fraqueza e disfunção vesical em pessoa com câncer sugerem compressão medular metastática. A RM urgente de toda a coluna busca localizar o comprometimento, e a equipe define prontamente cirurgia ou radioterapia conforme o caso.",
      "A retenção pode exigir suporte, mas o conjunto de sintomas sugere causa neurológica. Uma RM programada restrita à região lombar pode atrasar tratamento e deixar de identificar outros níveis afetados."
    ],
    "why": "Novos déficits neurológicos ou disfunção vesical em pessoa com câncer e dor vertebral exigem condução urgente como suspeita de compressão medular. A RM de toda a coluna deve ser obtida o mais cedo possível.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng234/chapter/recommendations"
  },
  "23": {
    "q": "Uma pessoa com câncer de pulmão apresenta confusão, hipovolemia e cálcio sérico corrigido de 15,2 mg/dL. Não há sinais de congestão. Qual abordagem inicial é mais apropriada?",
    "o": [
      "Iniciar solução isotônica e furosemida de rotina como estratégia principal de redução do cálcio",
      "Iniciar solução isotônica com reavaliação, calcitonina de curto prazo e terapia antirreabsortiva",
      "Iniciar terapia antirreabsortiva e reservar reposição volêmica para persistência da hipercalcemia",
      "Iniciar solução isotônica e glicocorticoide empírico antes de considerar terapia antirreabsortiva"
    ],
    "a": 1,
    "explanations": [
      "A reposição trata a hipovolemia. Furosemida não é o tratamento principal da hipercalcemia e pode piorar a depleção de volume. Pode ser considerada se houver sobrecarga durante o tratamento.",
      "Hidratação individualizada corrige a hipovolemia. Calcitonina tem início rápido e uso breve por taquifilaxia, enquanto denosumabe ou bisfosfonato intravenoso tem efeito mais sustentado. A função renal ajuda a orientar a escolha.",
      "Antirreabsortivos são apropriados, mas sua ação não é imediata. Na presença de hipovolemia, adiar a reposição mantém um fator que agrava a hipercalcemia e a disfunção renal.",
      "Glicocorticoides são especialmente úteis quando a hipercalcemia é mediada por calcitriol, como em alguns linfomas. Usá-los como tratamento empírico principal pode atrasar a redução adequada do cálcio neste contexto."
    ],
    "why": "Hipercalcemia maligna sintomática acima de 14 mg/dL exige redução urgente. Inicie hidratação individualizada e associe agente rápido, por curto prazo, a terapia antirreabsortiva mais duradoura.",
    "sourceUrl": "https://academic.oup.com/jcem/article/108/3/507/6916871"
  },
  "24": {
    "q": "Após quimioterapia, uma pessoa com lise tumoral tem pulso presente, potássio de 7,1 mmol/L e alargamento novo do QRS. Qual sequência de conduta aborda o risco mais imediato?",
    "o": [
      "Iniciar rasburicase e hidratação intravenosa antes de tratar o potássio de forma dirigida",
      "Iniciar cálcio intravenoso sob monitorização e tratar prontamente o potássio com insulina e glicose",
      "Iniciar insulina e glicose e reservar o cálcio intravenoso para persistência das alterações no ECG",
      "Iniciar avaliação para diálise e aguardar a definição do procedimento para administrar cálcio intravenoso"
    ],
    "a": 1,
    "explanations": [
      "Rasburicase reduz ácido úrico e hidratação pode compor o manejo da lise tumoral. Nenhuma delas estabiliza imediatamente o miocárdio diante do alargamento do QRS por hiperpotassemia.",
      "O QRS alargado indica toxicidade elétrica. Cálcio intravenoso estabiliza o miocárdio, enquanto insulina com glicose desloca potássio para dentro da célula. Monitorize ritmo, potássio e glicemia, e trate a lise tumoral em paralelo.",
      "Insulina com glicose reduz temporariamente o potássio circulante, mas não substitui a estabilização elétrica rápida pelo cálcio quando já há alterações relevantes no ECG.",
      "Diálise pode ser necessária para remover potássio, especialmente se o caso for refratário ou houver disfunção renal importante. A avaliação pode ocorrer em paralelo, sem adiar a estabilização cardíaca."
    ],
    "why": "Na lise tumoral com toxicidade eletrocardiográfica por potássio, a ameaça imediata é arrítmica. Proteja o miocárdio e reduza o potássio prontamente, enquanto trata as demais alterações metabólicas.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/"
  },
  "27": {
    "q": "Uma pessoa apresenta sangramento gengival, fibrinogênio muito baixo e promielócitos anormais com feixes de bastonetes de Auer no sangue periférico. A equipe suspeita fortemente de leucemia promielocítica aguda. O teste de PML::RARA está pendente. Qual abordagem é apropriada agora?",
    "o": [
      "Iniciar suporte hemostático e reservar o ATRA para depois do resultado de PML::RARA",
      "Iniciar indução convencional da leucemia mieloide aguda e adaptar o tratamento após o teste molecular",
      "Iniciar ATRA e suporte imediato da coagulopatia sob hematologia enquanto se busca a confirmação",
      "Iniciar trióxido de arsênio e aguardar confirmação molecular para decidir se associa ATRA"
    ],
    "a": 2,
    "explanations": [
      "O suporte hemostático é urgente. A forte suspeita também justifica ATRA imediato, pois aguardar confirmação para iniciá-lo prolonga a exposição ao risco hemorrágico precoce.",
      "A morfologia e a coagulopatia apontam para leucemia promielocítica aguda, que exige abordagem inicial específica. A escolha definitiva do esquema depende da confirmação e da estratificação pela hematologia.",
      "Comece ATRA quando a suspeita é forte e corrija a coagulopatia com suporte guiado por clínica e exames seriados. A confirmação de PML::RARA deve ser buscada em paralelo.",
      "Trióxido de arsênio integra esquemas de leucemia promielocítica confirmada em contextos selecionados. Ele não substitui a indicação de ATRA já na suspeita."
    ],
    "why": "Na forte suspeita de leucemia promielocítica aguda, o risco hemorrágico exige iniciar ATRA e suporte da coagulopatia enquanto se confirma PML::RARA.",
    "sourceUrl": "https://doi.org/10.1182/blood-2019-01-894980"
  },
  "28": {
    "q": "Uma pessoa tem linfonodo cervical superficial persistente, perda ponderal e sudorese noturna. Suspeita-se de linfoma, e o linfonodo pode ser retirado com baixo risco. Qual exame é preferido para confirmar e tipar o diagnóstico?",
    "o": [
      "Realizar punção por agulha fina para citologia e complementar com imunofenotipagem do aspirado",
      "Realizar biópsia excisional para avaliar arquitetura do linfonodo, histologia e imunofenótipo",
      "Realizar biópsia por agulha grossa guiada por imagem para obter cilindros de tecido",
      "Realizar PET-CT para definir distribuição e intensidade da captação e inferir o subtipo"
    ],
    "a": 1,
    "explanations": [
      "A punção por agulha fina pode ajudar na triagem em alguns contextos. O aspirado não preserva adequadamente a arquitetura necessária à classificação inicial de muitos linfomas.",
      "A excisão do linfonodo acessível fornece tecido amplo e preserva a arquitetura. Permite combinar histologia, imuno-histoquímica e testes complementares para classificar a doença.",
      "Biópsia por agulha grossa é alternativa quando o risco ou a dificuldade da excisão é relevante. Em um linfonodo superficial de baixo risco, a excisão costuma prover amostra diagnóstica mais completa.",
      "PET-CT é útil no estadiamento de subtipos apropriados e pode orientar o sítio da biópsia. Padrões de captação não substituem análise histológica e imunofenotípica."
    ],
    "why": "Tipar um linfoma geralmente exige tecido e avaliação da arquitetura. Diante de um linfonodo acessível e de baixo risco, a biópsia excisional é a primeira escolha.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng52/chapter/recommendations"
  },
  "29": {
    "q": "Uma pessoa com suspeita de leucemia aguda tem 180.000 leucócitos/mm³, predomínio de blastos, hipoxemia e confusão de início recente. Eletrólitos e coagulograma iniciais não mostram alterações relevantes. Qual complicação deve ser priorizada e com qual abordagem?",
    "o": [
      "Leucostase, com suporte de órgãos e avaliação hematológica imediata para citorredução orientada pelo subtipo",
      "Lise tumoral espontânea, com redução de urato e reavaliação neurológica após corrigir alterações metabólicas",
      "Infiltração meníngea, com investigação por neuroimagem e líquor antes da citorredução sistêmica",
      "Coagulação intravascular disseminada, com reposição hemostática antes da avaliação pulmonar e hematológica"
    ],
    "a": 0,
    "explanations": [
      "Hiperleucocitose por blastos com disfunção pulmonar e neurológica sugere leucostase clínica. A prioridade é suporte imediato, hematologia emergencial e citorredução apropriada ao subtipo.",
      "Lise tumoral pode coexistir ou surgir com o tratamento. Ela exige vigilância metabólica, mas o quadro pulmonar e neurológico com eletrólitos iniciais sem alteração favorece leucostase como ameaça imediata.",
      "Infiltração meníngea pode causar sintomas neurológicos. Ela explica menos bem a associação aguda com hipoxemia e não justifica postergar a citorredução em uma provável leucostase.",
      "Coagulopatia deve ser acompanhada, mas sem evidência hemostática inicial a reposição de hemoderivados não é a melhor prioridade para esse conjunto de sintomas."
    ],
    "why": "Suspeite de leucostase quando a hiperleucocitose por blastos vem acompanhada de comprometimento pulmonar ou neurológico. O quadro clínico orienta a urgência da citorredução e do suporte.",
    "sourceUrl": "https://ashpublications.org/blood/article/140/12/1345/485817/Diagnosis-and-management-of-AML-in-adults-2022"
  },
  "32": {
    "q": "Um adulto com suspeita de doença celíaca retirou o glúten há meses antes da investigação. A IgA total é normal e o anticorpo IgA antitransglutaminase é negativo durante a dieta. O que melhor orienta a próxima etapa diagnóstica?",
    "o": [
      "Repetir antitransglutaminase e antiendomísio mantendo a dieta e encerrar a investigação se ambos forem negativos",
      "Solicitar HLA e confirmar doença celíaca se houver DQ2 ou DQ8, mesmo com sorologia negativa",
      "Considerar a menor sensibilidade na dieta, avaliar HLA e planejar desafio supervisionado quando indicado",
      "Fazer biópsia duodenal mantendo a dieta e usar histologia normal para encerrar a investigação"
    ],
    "a": 2,
    "explanations": [
      "Sorologias dependentes da exposição podem ser negativas após restrição de glúten. Repetir testes durante a mesma dieta pode reproduzir um falso negativo, mesmo com IgA total normal.",
      "HLA é útil principalmente pelo valor de exclusão quando os genótipos associados estão ausentes. A presença de DQ2 ou DQ8 indica predisposição e não confirma doença ativa ou passada.",
      "A retirada do glúten reduz a sensibilidade tanto da sorologia quanto da histologia. O HLA pode evitar um desafio desnecessário se negativo. Quando indicado, o desafio deve ser planejado com seguimento e desfecho diagnóstico definidos.",
      "A mucosa duodenal pode se recuperar com a dieta. Biópsia normal durante restrição de glúten, sem investigação diagnóstica adequada antes, não exclui a doença."
    ],
    "why": "Sorologia negativa após retirar glúten tem valor de exclusão reduzido. Use HLA de forma seletiva e planeje a confirmação com reexposição orientada quando necessária.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC12704582/"
  }
};
