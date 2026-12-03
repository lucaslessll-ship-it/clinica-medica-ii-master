/* Itens autorais suplementares. Cada registro traz chave e revisão, conceito, nível, competência, caso e
   cinco pares opção/comentário. A primeira opção de origem é o gabarito sem embaralhar. */
(()=>{
'use strict';
function add(id,records){
 for(const record of records.trim().split(/\n\s*\n/)){
  const [meta,stem,...options]=record.trim().split('\n').map(line=>line.trim());
  const [revisionKey,concept,level,competency]=meta.split('|');
  const choices=options.map(entry=>entry.split('|'));
  if(choices.length!==5||choices.some(pair=>pair.length!==2||pair.some(text=>!text)))throw new Error('Questão incompleta: '+id+' · '+stem);
  window.UE_MASTERY_ASSESSMENTS[id].push([revisionKey,concept,Number(level),competency,stem,...choices]);
 }
}
add('sca',`
08-v1|primeiros-minutos|1|Triagem
Adulto chega com desconforto torácico sugestivo de isquemia. Qual objetivo temporal orienta o primeiro ECG?
Obter ECG de 12 derivações em até 10 minutos|O primeiro traçado pode mudar imediatamente o fluxo de reperfusão.
Esperar primeiro resultado de troponina|A coleta complementa o ECG.
Agendar para até duas horas|Esse intervalo pode atrasar decisões tempo-dependentes.
Obter apenas após analgesia completa|O registro durante a dor é informativo.
Substituir por monitor de uma derivação|O monitor auxilia vigilância, mas não substitui o ECG diagnóstico.

09-v1|primeiros-minutos|1|Reconhecimento
Mulher idosa com diabetes relata dispneia e sudorese súbitas, sem dor típica. Qual ação evita subdiagnóstico?
Incluir equivalente isquêmico e avaliar com ECG e estratificação|A manifestação pode ocorrer sem dor torácica clássica.
Excluir isquemia pela ausência de dor|Equivalentes anginosos são possíveis.
Diagnosticar hipoglicemia sem medir glicemia|Hipoglicemia é hipótese concorrente, não conclusão.
Usar idade como prova de infarto|Idade é fator de risco.
Solicitar teste ambulatorial sem avaliação atual|O início agudo requer triagem imediata.

10-v1|territorio|2|Interpretação do ECG
Dor isquêmica em curso, com infradesnível em V1–V3 e ondas R proeminentes. Que extensão do ECG pode esclarecer uma oclusão posterior?
Obter derivações V7–V9|Alterações anteriores podem ser a imagem recíproca do supra posterior.
Obter somente DII longo|Ajuda a estudar ritmo, sem visualizar a parede posterior.
Usar somente V3R|É uma derivação direita.
Descartar IAM com supra pela ausência de supra anterior|Parede posterior está pouco representada no ECG padrão.
Interpretar o infradesnível como troca de eletrodos sem conferência|Verifique técnica, mas o padrão é clínico e requer investigação.

11-v1|troponina|2|Interpretação
Dor começou há uma hora e primeira troponina de alta sensibilidade está abaixo do limite. ECG não diagnóstico. Qual próximo passo?
Seguir algoritmo seriado validado para o ensaio e tempo de sintomas|Uma amostra muito precoce pode anteceder a elevação.
Excluir SCA em qualquer caso|Tempo, contexto e intervalo entre amostras importam.
Pedir CK-MB como regra em lugar da série|Não substitui de rotina o protocolo com troponina.
Ignorar ECG se a troponina estiver baixa|ECG mantém valor independente.
Repetir só se ocorrer hipotensão|O quadro suspeito já sustenta seguimento.

12-v1|reperfusao|3|Decisão de reperfusão
Paciente chega com IAM com supra e acesso rápido a angioplastia primária. Tem história de hemorragia intracraniana anterior. O que favorece a estratégia mecânica?
Angioplastia no tempo apropriado e alto risco associado à fibrinólise|A história de hemorragia intracraniana contraindica fibrinólise, e a intervenção mecânica é o caminho quando disponível.
Dar fibrinolítico e angioplastia como rotina sem revisar risco|O antecedente é contraindicação crítica para fibrinólise.
Esperar necrose documentada para encaminhar|A reperfusão é tempo-dependente.
Dar anticoagulante isolado como reperfusão definitiva|Ele não substitui a abertura da artéria.
Realizar teste de isquemia eletivo|Há diagnóstico agudo compatível no caso.

13-v1|reperfusao|2|Estratificação
SCA sem supra com dor recorrente apesar de tratamento, instabilidade e alteração dinâmica no ECG. O que essa evolução indica?
Avaliação invasiva urgente conforme rede e risco|Instabilidade e isquemia recorrente favorecem intervenção urgente.
Alta com teste para a próxima semana|Há sinais de risco imediato.
Fibrinólise rotineira sem critérios de oclusão|A estratégia padrão neste cenário é avaliação invasiva.
Observar sem repetir ECG|A evolução elétrica orienta a urgência.
Esperar resultado isolado da CK-MB|Marcador não substitui avaliação da instabilidade.

14-v1|antiagregacao|1|Farmacologia
Em SCA, qual ação do AAS fundamenta a antiagregação?
Inibição irreversível da COX-1 plaquetária|Reduz a síntese de tromboxano A₂ e a ativação.
Bloqueio primário de receptores P2Y12|Esse é o alvo de outra classe.
Ativação direta da plasmina|É mecanismo de fibrinolíticos.
Inibição direta da trombina circulante|É ação de anticoagulantes específicos.
Quelação de cálcio no sangue|Não é a ação terapêutica do AAS.

15-v1|antiagregacao|2|Segurança
SCA confirmada com hipoxemia. Qual princípio orienta administrar oxigênio?
Titular quando há hipoxemia ou comprometimento respiratório|A indicação decorre da oxigenação e do contexto.
Oferecer alto fluxo a todos mesmo com SpO₂ normal|Não há benefício de rotina em normoxemia.
Evitar todo oxigênio em síndrome coronariana|Hipoxemia é indicação de suporte.
Aguardar troponina para corrigir hipoxemia|Suporte deve avançar em paralelo.
Usar oxigênio no lugar da reperfusão|Suporte não substitui tratamento causal.

16-v1|aorta|3|Segurança
Pessoa com provável dissecção tem diferença de PA entre braços e deteriora logo após ECG com alterações isquêmicas. Que relação é possível?
Envolvimento coronariano pela dissecção|A dissecção pode afetar óstio coronariano e produzir sinais de isquemia.
Um ECG isquêmico exclui lesão aórtica|As duas condições podem coexistir.
Déficit de pulso nunca ocorre em lesão aórtica|Má perfusão de ramos é uma complicação.
Uma troponina alta distingue com certeza as duas causas|Lesão miocárdica pode resultar de ambas.
A imagem aórtica é irrelevante após alteração do ECG|O diagnóstico pode mudar completamente a abordagem.

17-v1|tep|2|Exames
Paciente jovem, estável e com baixa probabilidade de TEP segundo avaliação validada tem dímero D negativo abaixo do limite apropriado. Que papel o resultado costuma ter?
Apoiar exclusão de TEP nessa faixa de probabilidade|O valor preditivo depende da probabilidade e do limiar.
Confirmar embolia crônica|O teste negativo não confirma embolia.
Excluir TEP com a mesma segurança em alta probabilidade|Alta probabilidade pede estratégia diferente.
Medir a dimensão do êmbolo|Dímero D não mede carga trombótica.
Afastar toda causa de dor|Avaliação do restante do diferencial continua.

18-v1|primeiros-minutos|2|Diferencial
Homem apresenta dor intensa após vômitos repetidos, dispneia e crepitação subcutânea na região cervical. Além de SCA, qual emergência precisa avançar no diferencial?
Perfuração esofágica|Vômitos seguidos de dor e enfisema subcutâneo levantam essa suspeita.
Angina estável como explicação completa|Não explica enfisema cervical.
Hiperglicemia como prova de causa do quadro|É inespecífica e pode ser reacional.
Hiperventilação funcional como primeira conclusão|Não explica crepitação subcutânea.
Somente dor muscular pela força dos vômitos|A presença de ar em tecidos muda a urgência.

19-v1|ecg|3|Diferencial de ECG
Dor piora ao deitar e melhora sentado inclinado para frente. ECG mostra supra difuso e depressão de PR. Qual leitura integra os achados sem encerrar a avaliação?
Pericardite é hipótese forte e o ECG deve ser correlacionado com clínica e exames|Padrão difuso e PR apoiam inflamação, com avaliação de causas graves concorrentes.
Todo supra corresponde a um único território coronariano|A distribuição é uma pista importante.
Excluir envolvimento miocárdico sem examinar|Miopericardite pode coexistir.
Fibrinólise automática pelo supra|Indicação depende de diagnóstico e critérios.
Usar só a dor postural como prova|A interpretação é integrada.

20-v1|troponina|3|Classificação
Durante hemorragia aguda com anemia grave, a troponina sobe e cai e surgem sinais de isquemia ao ECG. Sem evidência de evento aterotrombótico, qual conceito pode explicar?
IAM tipo 2 por desequilíbrio oferta-demanda|Há evidência de isquemia associada a estresse de oferta, mas o mecanismo deve ser investigado.
Toda elevação dinâmica é IAM tipo 1|Tipo 1 pressupõe mecanismo aterotrombótico.
Lesão não isquêmica obrigatória|Há evidência isquêmica no cenário.
Angina estável sem lesão|Elevação e queda acima do limite indicam lesão.
Tromboembolismo pulmonar confirmado|Troponina e ECG não confirmam essa etiologia.
`);
add('hipertensiva',`
08-v1|orgao|1|Avaliação
Paciente chega com leitura oscilométrica muito alta e manguito pequeno. Está estável. Que medida melhora a avaliação inicial?
Repetir com manguito adequado e avaliar lesão aguda|Medida correta e avaliação clínica reduzem erro de classificação.
Aceitar o valor sem confirmar técnica|Manguito pequeno pode elevar artificialmente a leitura.
Usar pulsação do relógio como substituto da PA|Frequência não mede pressão.
Iniciar droga IV só pelo aparelho|A identificação de lesão define emergência.
Adiar toda avaliação até consulta futura|É preciso avaliar risco e sintomas atuais.

09-v1|orgao|2|Diagnóstico
PA 210/115 com confusão nova, cefaleia e alteração visual. Que investigação deve avançar com monitorização?
Busca de lesão neurológica aguda e diagnósticos concorrentes|Encefalopatia hipertensiva, AVC e outras causas exigem avaliação dirigida.
Presumir cefaleia habitual e dar alta|Alteração mental é sinal de alarme.
Tratar exclusivamente a dor e repetir em uma semana|Há possível lesão de órgão-alvo.
Excluir processo neurológico se a pessoa não tiver dor torácica|São eixos independentes.
Solicitar teste ergométrico como prioridade|Não responde à urgência neurológica.

10-v1|orgao|2|Estratificação
Pessoa com PA muito elevada, creatinina que dobrou recentemente e oligúria. Como interpretar a disfunção renal?
Avaliar se há lesão renal aguda relacionada à emergência|A tendência temporal importa e modifica o manejo.
Atribuir a alteração obrigatoriamente a DRC antiga|A piora recente sugere componente agudo.
Excluir lesão porque não há cefaleia|Lesão pode ser renal isolada.
Usar creatinina como medidor direto de perfusão cerebral|Não avalia o sistema nervoso.
Normalizar a pressão de forma abrupta em todos os casos|Pode agravar hipoperfusão.

11-v1|velocidade|2|Fisiologia
Hipertenso crônico teve queda abrupta de PA após intervenção e desenvolveu sinais de má perfusão. Que princípio ajuda a explicar?
Deslocamento da autorregulação e risco de isquemia com queda rápida|Metas e titulação buscam reduzir o dano mantendo perfusão.
A perfusão de órgãos é invariável com PA|A autorregulação tem limites.
O valor alvo de consultório serve a toda fase aguda|Urgência exige metas adaptadas ao fenótipo.
Piora implica obrigatoriamente necessidade de cair ainda mais a PA|Pode indicar excesso de redução.
A PAM é irrelevante à perfusão|Ela fornece contexto junto aos sinais clínicos.

12-v1|ventilacao|3|Escalada
Paciente em VNI por EAP passa a vomitar, fica estuporoso e não protege a via aérea. Que decisão deve ser priorizada?
Reavaliar imediatamente via aérea e necessidade de suporte invasivo|A perda de proteção compromete a segurança da máscara.
Manter VNI e aprofundar sedação|Sedação pode piorar ventilação e proteção.
Aumentar pressão e aguardar uma hora|Não responde à aspiração iminente.
Retirar suporte sem outra estratégia|É preciso garantir ventilação e oxigenação.
Presumir melhor adaptação porque a pessoa se mexe menos|Redução de atividade pode representar deterioração.

13-v1|diuretico|2|Farmacologia
Paciente com EAP apresenta ortopneia, jugulares elevadas, edema periférico e ganho de peso recente. O que favorece considerar diurético de alça?
Sinais convergentes de congestão com excesso de volume|A natriurese pode ajudar, com vigilância de perfusão e função renal.
Edema de início abrupto exige diurético isolado para todos|Redistribuição e hipertensão podem exigir outras medidas.
A natriurese dispensa suporte se há hipoxemia|Ventilação e oxigenação continuam prioritárias.
Eletrólitos nunca mudam com diurético de alça|Perdas de K e outras alterações são plausíveis.
A dose pode ser escolhida sem contexto renal|Função renal e exposição prévia importam.

14-v1|nitrato|2|Segurança
Dispneia e sinais de congestão acompanham PA 78/50, extremidades frias e confusão. Qual cautela farmacológica?
Evitar iniciar nitrato enquanto há hipotensão e má perfusão|Vasodilatação pode reduzir ainda mais pressão e retorno venoso.
Usar nitrato porque toda congestão responde igual|O fenótipo hemodinâmico muda a segurança.
Dobrar dose se as extremidades estão frias|Pode agravar instabilidade.
Usar nitrato como substituto da avaliação de choque|Choque requer suporte e causa a investigar.
Usar PA sistólica sem examinar perfusão depois|Ambos orientam titulação.

15-v1|pocus|2|Integração
Coração com função sistólica reduzida, linhas B bilaterais difusas e ortopneia. Como usar o conjunto?
Apoia congestão cardiogênica no contexto apropriado|Padrões pulmonares ganham especificidade ao integrar clínica e avaliação cardíaca.
Confirma infecção independentemente da história|Linhas B são inespecíficas.
Descarta valvopatia|Ultrassom focado não substitui avaliação valvar detalhada.
Quantifica diretamente a pressão de enchimento|Os artefatos não medem pressão diretamente.
Exclui outros mecanismos de hipoxemia|Pode haver causas concomitantes.

16-v1|congestao|1|Mecanismo
Qual alteração produz edema pulmonar hidrostático cardiogênico?
Elevação da pressão capilar pulmonar|O gradiente favorece saída de líquido para interstício e alvéolos.
Redução isolada da pressão venosa pulmonar|Tende a reduzir filtração hidrostática.
Aumento obrigatório da permeabilidade por lesão inflamatória|É mecanismo típico de outras síndromes, não requisito para edema hidrostático.
Bloqueio da ventilação exclusivamente por secreção|Obstrução brônquica isolada não define edema.
Queda da pressão de enchimento esquerda em todos os casos|Pressão esquerda elevada pode se transmitir aos pulmões.

17-v1|reavaliacao|2|Monitorização
Após suporte em EAP, que conjunto indica resposta clínica mais consistente?
Melhora do trabalho respiratório e oxigenação com perfusão sustentada|Integra ventilação, oxigenação e efeito hemodinâmico.
Queda da PA com piora da consciência|Pode sinalizar hipoperfusão.
Aumento do esforço com saturação isolada semelhante|Pode sinalizar falha ventilatória.
Apenas diminuição de estertores sem mudança clínica|A ausculta isolada é insuficiente.
Diurese única sem acompanhar eletrólitos|Não resume resposta ou segurança.

18-v1|velocidade|3|Segurança
Gestante com hipertensão grave e sintomas neurológicos novos chega ao serviço. Qual estratégia é adequada?
Seguir fluxo obstétrico urgente com avaliação materna e fetal e metas específicas|Pré-eclâmpsia e eclâmpsia têm manejo próprio.
Usar protocolo geral para alta de hipertensão assintomática|Há sintomas e contexto obstétrico de alto risco.
Aguardar a próxima consulta pré-natal|O quadro é potencialmente tempo-dependente.
Usar qualquer anti-hipertensivo crônico sem revisar gestação|Segurança e indicação variam.
Avaliar apenas pressão fetal e ignorar sinais maternos|A estabilização materna é essencial.

19-v1|orgao|1|Reconhecimento
Em hipertensão marcada, qual é um exemplo de lesão aguda de órgão-alvo?
Edema pulmonar cardiogênico de instalação recente|É lesão aguda com repercussão respiratória.
História familiar de hipertensão|É fator de risco.
Retinopatia documentada anos atrás sem alteração nova|É achado crônico no cenário informado.
Tratamento antigo com duas drogas|O número de medicamentos não estabelece lesão.
Falta recente de renovação da receita sem sintomas ou lesão|É uma barreira terapêutica, sem definir emergência.

20-v1|ventilacao|3|Raciocínio
Paciente com edema pulmonar hipertensivo melhora dispneia logo após início de pressão positiva. Que efeito pode contribuir?
Menor trabalho respiratório e redução da carga transmural do ventrículo esquerdo|A pressão positiva altera mecânica e interações coração-pulmão.
Aumento garantido de retorno venoso em qualquer paciente|Pressão intratorácica positiva pode reduzir retorno.
Resolução instantânea de todo excesso corporal de fluido|A melhora pode preceder remoção de água.
Desligamento do estímulo ventilatório pela hipoxemia|O suporte melhora troca gasosa e trabalho respiratório.
Efeito invariável mesmo em choque não reconhecido|Perfusão e tolerância precisam ser reavaliadas.
`);
add('acidobase',`
08-v1|primario|1|Interpretação
Gasometria: pH 7,24, PaCO₂ 62, HCO₃ 26. Qual desvio melhor explica a acidemia?
Elevação de PaCO₂|O CO₂ elevado acidifica o meio, com bicarbonato próximo da referência.
Queda grande de bicarbonato|Ele não está baixo.
Hipocapnia acentuada|A PaCO₂ está elevada.
Alcalose metabólica isolada|Não explica pH baixo nesse padrão.
Elevação de PaO₂ comprovada|Não há dado de PaO₂ no caso.

09-v1|primario|1|Interpretação
Gasometria: pH 7,51, PaCO₂ 47, bicarbonato 36. Que processo explica melhor a alcalemia?
Alcalose metabólica|O bicarbonato aumentado tem efeito alcalinizante. CO₂ maior pode representar compensação.
Alcalose respiratória|Esperaria PaCO₂ baixa.
Acidose hiperclorêmica|Esperaria bicarbonato baixo.
Acidose respiratória como única causa do pH|CO₂ alto acidifica, não alcaliniza.
Normalidade porque há dois valores alterados|pH alto indica alcalemia.

10-v1|winter|2|Cálculo
Acidose metabólica com bicarbonato 10 e PaCO₂ 23 mmHg. Qual leitura da compensação?
PaCO₂ dentro da faixa de Winter|A previsão é 23 ± 2 mmHg.
Acidose respiratória adicional demonstrada|PaCO₂ não está acima do esperado.
Alcalose respiratória adicional demonstrada|PaCO₂ não está abaixo do esperado.
O cálculo exige PaO₂ em lugar de PaCO₂|Winter compara PaCO₂.
Normalidade do metabolismo porque compensou|A acidose metabólica permanece.

11-v1|winter|3|Misto
Acidose metabólica com bicarbonato 14 e PaCO₂ 21. Qual componente adicional a fórmula de Winter sugere?
Alcalose respiratória|PaCO₂ prevista é 29 ± 2. A medida é inferior.
Compensação apropriada|21 não está entre 27 e 31.
Acidose respiratória adicional|Exigiria medida acima da faixa.
Compensação metabólica por hipercapnia crônica isolada|A PaCO₂ é baixa.
Nenhum porque 21 mmHg é PaCO₂ aceitável em todo caso|A interpretação depende do bicarbonato.

12-v1|primario|2|Semiologia
Vômitos prolongados, hipovolemia e pH 7,49 com bicarbonato 34. Qual mecanismo é mais plausível?
Perda de ácido gástrico com manutenção da alcalose na depleção de volume e cloreto|As perdas reduzem carga ácida e a resposta renal ajuda a sustentar a alteração.
Perda predominante de bicarbonato por diarreia|Tende a acidose hiperclorêmica.
Hiperventilação definida pela concentração de bicarbonato|Avalie PaCO₂ para determinar componente respiratório.
Retenção primária de CO₂ como causa da alcalemia|CO₂ elevado produz efeito acidificante.
Acidose láctica isolada|Esperaria consumo de bicarbonato.

13-v1|albumina|2|Limitações
Duas pessoas com a mesma carga de ânions não medidos têm albumina muito diferente. Em qual delas o AG não corrigido pode parecer falsamente baixo?
Na pessoa com albumina mais baixa|A menor contribuição de um ânion não medido reduz o basal.
Na pessoa com albumina mais alta|Isso tende a aumentar o AG basal.
Em nenhuma porque AG depende apenas do sódio|Cloreto, bicarbonato e ânions não medidos influenciam.
Na pessoa com maior PaO₂|Oxigenação não entra diretamente no cálculo.
O efeito só existe se o K for incluído|A albumina influencia ambas as convenções.

14-v1|misto|3|Mecanismo
Adulto com salicilato e taquipneia tem bicarbonato muito baixo e PaCO₂ ainda menor que a esperada. Qual padrão é compatível?
Acidose metabólica associada a alcalose respiratória|O contexto e a PaCO₂ abaixo da compensação sustentam processo misto.
Acidose metabólica e respiratória|Acidose respiratória elevaria PaCO₂ acima da previsão.
Alcalose metabólica isolada|Bicarbonato baixo não a sustenta.
Acidose respiratória isolada|PaCO₂ muito baixa contraria a hipótese.
Compensação apropriada pela fórmula|A comparação descrita já mostra desvio.

15-v1|delta|3|Interpretação
Constatado AG corrigido elevado, o aumento do AG é muito menor que a queda do bicarbonato. Que hipótese adicional deve ser considerada?
Componente de acidose metabólica com AG normal|Déficit de bicarbonato extra pode indicar distúrbio hiperclorêmico concomitante.
Alcalose metabólica como única causa do delta baixo|Alcalose tenderia a atenuar a queda do bicarbonato.
Acidose respiratória comprovada|Para avaliar componente respiratório, compare PaCO₂.
Hipoxemia comprovada|Delta ratio não mede oxigenação.
Indicação automática de bicarbonato IV|O cálculo não prescreve terapia.

16-v1|cloreto|2|Etiologia
Após grande volume de solução rica em cloreto, bicarbonato cai e cloreto aumenta, sem evidência de gap alto. Que hipótese integrar?
Componente de acidose hiperclorêmica|Carga relativa de cloreto pode contribuir para a alteração.
Produção necessariamente alta de cetonas|É preciso investigar por outros dados.
Alcalose metabólica por ganho de bicarbonato|Bicarbonato caiu.
Identificação automática de toda causa da acidose|Choque e outras causas podem coexistir.
Acidose respiratória comprovada sem PaCO₂|O componente respiratório exige gasometria.

17-v1|respiratorio|2|Mecanismo
Hipoventilação aguda após sedativo produz rápido aumento da PaCO₂. O que diferencia a fase aguda da crônica?
Na fase aguda, o aumento de bicarbonato tende a ser menor|Os rins precisam de tempo para adaptação sustentada.
Na fase aguda, a retenção renal completa é instantânea|A adaptação se desenvolve com o tempo.
Na crônica, bicarbonato nunca aumenta|O aumento pode ser parte da compensação.
Na aguda, PaCO₂ obrigatoriamente cai|Hipoventilação eleva CO₂.
A distinção se faz só com PaO₂|História, pH, PaCO₂ e HCO₃ ajudam.

18-v1|gap|1|Cálculo
Na fórmula do AG sem potássio, de qual concentração se subtrai a soma de cloreto e bicarbonato?
Sódio|AG = Na − (Cl + HCO₃).
Potássio|A convenção descrita exclui K.
Magnésio|Não entra nessa fórmula.
PaCO₂|É usada na análise ventilatória.
Albumina|Pode corrigir o resultado depois do cálculo.

19-v1|misto|3|Leitura integrada
Pessoa com sepse, lactato elevado e diarreia tem pH quase normal com taquipneia. Que estratégia é a mais informativa?
Calcular AG com contexto de albumina e checar PaCO₂ frente ao bicarbonato|Processos metabólicos e respiratórios podem coexistir com pH quase normal.
Encerrar avaliação pelo pH|O pH pode refletir efeitos que se contrabalançam.
Interpretar lactato alto como prova de causa exclusivamente anaeróbia|O lactato pode subir por mecanismos variados.
Usar apenas o bicarbonato para excluir alteração ventilatória|Compare com a PaCO₂.
Deduzir que toda diarreia eleva AG|A perda digestiva de bicarbonato costuma gerar componente de AG normal.

20-v1|delta|2|Limitações
Bicarbonato e AG estão no intervalo de referência. Um estudante propõe calcular delta ratio para diagnosticar alteração respiratória. Qual correção?
Delta ratio é ferramenta de mistura metabólica quando existe acidose com AG elevado|Avaliação respiratória exige pH, PaCO₂ e comparação apropriada.
O delta ratio substitui PaCO₂|Não mede ventilação.
Ele é obrigatório em toda gasometria|É aplicado a cenários selecionados.
Um denominador próximo de zero torna o resultado mais robusto|Pode tornar a razão instável ou sem sentido.
O resultado determina dose de bicarbonato|A ferramenta é interpretativa.
`);
add('eletrolitos',`
08-v1|k|1|Mecanismo
Após cálcio e insulina por hipercalemia, qual intervenção remove efetivamente K do organismo?
Hemodiálise quando indicada|Retira potássio do compartimento corporal.
Cálcio IV|Protege eletricamente sem remover K.
Insulina|Desloca K para dentro da célula.
Agonista beta-2|Pode promover deslocamento temporário.
Glicose isolada|Não é técnica de eliminação.

09-v1|k|2|Segurança
K inesperadamente alto em coleta hemolisada de adulto assintomático. Qual abordagem conserva segurança diagnóstica?
Repetir coleta adequada, avaliar ECG e gravidade ao mesmo tempo|Hemólise pode elevar K artificialmente. Suspeita de risco real exige ação sem atraso.
Aceitar todo resultado hemolisado como verdadeiro|Há possibilidade de pseudohipercalemia.
Descartar o achado sem nova coleta|Hipercalemia real pode coexistir.
Usar ECG normal como exclusão absoluta|ECG tem sensibilidade limitada.
Administrar K antes de repetir|Pode causar dano se o resultado for real.

10-v1|calcio|2|Monitorização
QRS segue alargado após a primeira medida de estabilização na hipercalemia. O que revisar?
ECG, resposta ao cálcio e necessidade de nova estabilização conforme protocolo|Persistência elétrica exige reavaliação. Remoção e deslocamento devem avançar.
Concluir que K normalizou apenas porque cálcio foi administrado|Cálcio não reduz o K.
Retirar monitor para evitar artefato|A vigilância elétrica é essencial.
Repor K pela largura do QRS|Pode agravar a toxicidade.
Considerar a coleta desnecessária|K seriado acompanha resposta.

11-v1|insulina|2|Mecanismo
Por que K pode voltar a subir algumas horas após uma resposta inicial à insulina?
O deslocamento é temporário e K pode ainda não ter sido eliminado|Trate causa, reavalie e use meios de eliminação quando indicados.
Toda resposta inicial significa eliminação completa|O mecanismo é redistribuição.
Cálcio provoca liberação tardia obrigatória de K|Esse não é seu mecanismo.
O primeiro K pós-tratamento define alta automaticamente|A recorrência precisa de avaliação.
Elevação posterior prova hemólise em todos os casos|Pode refletir rebote verdadeiro.

12-v1|na|1|Diagnóstico
Que condição torna falsa a premissa de que todo sódio plasmático baixo representa hipo-osmolalidade efetiva?
Hiperglicemia importante|Glicose extracelular pode deslocar água e reduzir Na medido com tonicidade elevada.
Perda de bicarbonato isolada|Não demonstra esse mecanismo.
Potássio normal|Não define tonicidade.
Edema periférico isolado|Precisa de contexto osmótico.
Magnésio normal|Não explica deslocamento hídrico por osmóis.

13-v1|na|2|Investigação
Confirmada hiponatremia hipotônica sem emergência neurológica em contexto estável. Que dados ajudam a classificar mecanismo?
Osmolalidade urinária, sódio urinário e contexto clínico|Orientam excreção de água e resposta renal, com interpretação contextual.
Somente PA sistólica|Não caracteriza excreção de água e soluto.
Somente idade|Não define mecanismo.
Apenas cálcio ionizado|Não é o eixo principal do diagnóstico.
Um único Na repetido sem contexto|A tendência é útil, mas insuficiente para a causa.

14-v1|cronico|3|Decisão
Paciente com hiponatremia crônica recebe terapia e o Na sobe muito mais rápido que o planejado. Qual ação?
Interromper a contribuição corrigível e chamar equipe experiente para manejo do excesso|Reavalie diurese, trajetória e medidas específicas sob monitorização.
Continuar terapia na mesma velocidade|Aumenta risco osmótico.
Usar ausência de sinais neurológicos imediatos como segurança|Complicações podem ser tardias.
Cessar todas as coletas|É preciso monitorar a trajetória.
Normalizar Na imediatamente assim que subir|O objetivo é evitar ultrapassar a correção segura.

15-v1|hiperna|2|Cálculo
Adulto de 70 kg, fração estimada de água corporal 0,5, Na 154. Que déficit de água livre a fórmula simplificada estima?
3,5 L|35 × (154 ÷ 140 − 1). Não inclui perdas contínuas.
35 L|É a água corporal total estimada.
7 L|Usaria fração corporal ou diferença incorreta.
14 L|É a diferença numérica em mEq/L, sem conversão válida.
0 L|Há Na acima da referência usada.

16-v1|hiperna|3|Segurança
Hipernatremia de duração incerta com perdas persistentes. Por que uma estimativa inicial de água livre não basta?
A duração, perdas em curso e medidas seriadas mudam o plano|A fórmula é um ponto de partida.
Fórmula já incorpora toda produção urinária futura|Ela não estima perdas futuras.
Todo paciente com Na igual precisa do mesmo volume|Peso, fração de água e comorbidades influem.
A trajetória do sódio é irrelevante|Monitoração evita desvio.
O volume deve ser infundido integralmente sem reavaliação|A estratégia precisa ser ajustada.

17-v1|mag|1|Mecanismo
Qual distúrbio pode manter hipocalemia por perda renal apesar de reposição de K?
Hipomagnesemia|A deficiência de Mg favorece excreção renal de potássio.
Hipernatremia isolada como regra|Não explica esse mecanismo usual.
Hipercloremia isolada como diagnóstico|Cloreto não substitui medida de Mg.
Hiperfosfatemia isolada|Não é a associação clássica.
Hiperglicemia leve como única conclusão|Outros fatores devem ser avaliados.

18-v1|mag|3|Interpretação
Após diarreia prolongada, paciente tem QT prolongado, K baixo e Mg baixo. O que o contexto implica?
Rever eletrólitos e fármacos que prolongam QT e acompanhar ritmo|Déficits simultâneos podem favorecer arritmia e dificultar correção.
Corrigir apenas K e ignorar Mg|Mg baixo pode perpetuar perdas.
Prescrever droga que alongue QT sem revisar risco|Pode aumentar risco arrítmico.
Considerar seguro porque não houve síncope|A predisposição elétrica existe.
Interpretar QT como teste direto de volemia|É medida elétrica.

19-v1|ca|2|Fisiologia
Em alcalose aguda, paciente desenvolve parestesias com cálcio total sem grande mudança. O que pode acontecer com cálcio ionizado?
Redução por maior ligação a proteínas|pH mais alto pode diminuir a fração livre.
Aumento obrigatório por menor ligação|A direção mais típica é a oposta.
Valor invariável enquanto o cálcio total estável|Frações podem mudar.
Elevação igual à do bicarbonato|São medidas diferentes.
Não há efeito do pH sobre cálcio ligado|A ligação depende do pH.

20-v1|k|2|Reconhecimento
Qual contexto favorece considerar eliminação extracorpórea de K?
Hipercalemia grave persistente em paciente com depuração renal muito baixa|Controle definitivo depende de eliminação. Avalie emergência e indicação de diálise.
K normal e perfusão normal como regra|Não estabelece indicação.
Resposta elétrica ao cálcio como garantia de que diálise nunca será necessária|O risco metabólico pode persistir.
Hipoglicemia isolada após insulina|Exige correção, não indica por si remoção de K.
Uma única leitura suspeita sem avaliação adicional|Contexto e confirmação orientam a decisão.
`);
add('glicemia',`
08-v1|cad|1|Reconhecimento
Qual marcador mede mais diretamente a cetonemia avaliada em CAD?
Beta-hidroxibutirato|É cetona predominante na CAD e útil na avaliação.
Sódio total|Mede eletrólito.
Creatinina|Ajuda a avaliar função renal.
Lactato isolado|Não mede cetonas.
Dímero D|Relaciona-se a degradação de fibrina.

09-v1|ehh|1|Reconhecimento
Qual característica predomina no estado hiperosmolar hiperglicêmico típico?
Hiperglicemia intensa com hiperosmolalidade e desidratação|Cetonemia e acidose marcantes sustentam CAD ou sobreposição.
Hipoglicemia por definição|Contradiz o fenótipo.
Cetonemia elevada obrigatória|Pode haver pouca cetonemia no EHH típico.
Acidose respiratória obrigatória|Não é critério.
Hiponatremia hipotônica obrigatória|Tonicidade pode estar alta com Na medido baixo.

10-v1|cad|2|Misto
Cetonemia significativa e acidose coexistem com hiperglicemia intensa e osmolalidade efetiva muito alta. Como organizar a hipótese?
Avaliar sobreposição CAD/EHH|Marcadores dos dois fenótipos podem coexistir e exigem manejo atento a ambos.
Classificar como EHH puro pela glicemia elevada|A acidose com cetonemia indica componente de CAD.
Excluir hiperosmolalidade se há cetonemia|As duas podem ocorrer juntas.
Tratar só a acidose até normalizar o pH|Volume, K e tonicidade também importam.
Diagnosticar hipoglicemia devido à alteração mental|A glicemia medida está elevada.

11-v1|ehh|3|Monitorização
Glicemia vem caindo no EHH, mas o sódio medido sobe e osmolalidade pouco muda. Que interpretação é mais útil?
Acompanhar tendência de osmolalidade, perfusão e Na em conjunto|A queda da glicose pode elevar Na medido. Isso não define sozinho a escolha de fluido.
Interromper manejo porque sódio subiu|O contexto osmótico e hemodinâmico orienta.
Tratar Na isoladamente com água rápida|Pode alterar tonicidade de forma insegura.
Usar apenas glicemia para declarar resolução|Osmolalidade e estado clínico importam.
Presumir erro de laboratório|Mudança é fisiologicamente possível.

12-v1|potassio|2|Fisiologia
No início de CAD, K sérico está normal apesar de poliúria e vômitos. Qual risco ao iniciar tratamento?
K pode cair porque reservas corporais estão reduzidas e insulina desloca K|Concentração sérica inicial não mede o estoque total.
K normal exclui perda corporal|Pode haver perda significativa.
Insulina só altera glicose|Tem efeito sobre distribuição de K.
Vômitos sempre causam hipercalemia|Podem contribuir para depleção.
O ECG inicial substitui coletas seriadas|Monitorização bioquímica continua necessária.

13-v1|resolucao|3|Transição
CAD resolveu bioquimicamente e a equipe vai trocar insulina IV por subcutânea. O que essa transição deve prever?
Sobreposição apropriada de insulina conforme esquema e protocolo|Evita intervalo sem insulina efetiva e risco de recorrência da cetogênese.
Retirar toda insulina por várias horas|Pode recidivar CAD.
Usar glicemia isolada como autorização de alta|Critérios clínicos e bioquímicos precisam ser avaliados.
Dispensar plano de alimentação|Esquema também depende de alimentação e seguimento.
Suspender monitorização de K antes da transição|Depende do curso e risco residual.

14-v1|glicose|2|Farmacologia
Por que insulina deve continuar no protocolo de CAD após a queda inicial de glicemia, enquanto houver cetogênese?
Suprime lipólise e produção de cetonas|O objetivo metabólico vai além de corrigir a glicemia.
Só reduz concentração de glicose no plasma|A insulina afeta lipólise e cetogênese.
Corrige acidose por ser um tampão direto|Seu efeito na acidose é principalmente pela reversão do mecanismo.
Substitui qualquer necessidade de monitorização de K|Aumenta necessidade de atenção ao K.
É desnecessária se a pessoa voltar a urinar|Diurese não define resolução metabólica.

15-v1|hipo|1|Segurança
Em hipoglicemia sintomática, qual critério prático ajuda a escolher via oral?
Consciência e deglutição seguras|Reduz risco de aspiração e permite absorção apropriada.
Presença de hálito cetônico|Não indica via segura.
Uso prévio de insulina isolado|Não informa deglutição.
Hipertensão isolada|Não determina escolha de via.
Valor de sódio isolado|Não estabelece segurança de via oral.

16-v1|hipo|3|Reavaliação
Pessoa melhora após glicose, mas usou sulfonilureia de longa ação. Qual motivo sustenta observação e controle seriado?
Risco de hipoglicemia recorrente pela duração do efeito secretagogo|Resposta inicial não garante estabilidade.
A primeira glicemia normal encerra risco|A medicação pode seguir atuando.
O mecanismo é apenas perda alimentar|O fármaco estimula liberação de insulina.
O risco depende só de cetonemia|Cetonas não orientam recorrência nesse caso.
Necessidade de insulina adicional de rotina|Pode piorar hipoglicemia.

17-v1|volume|2|Cálculo
Glicemia 500 mg/dL, Na medido 130. Usando 1,6 mEq/L a cada 100 mg/dL de glicose acima de 100, qual Na corrigido aproximado?
136,4 mEq/L|130 + 1,6 × 4. É estimativa, não meta de tratamento.
123,6 mEq/L|Aplica a correção com sinal inverso.
138 mEq/L|Usa cinco incrementos em vez de quatro.
130 mEq/L|É o Na medido.
141 mEq/L|Não corresponde ao fator descrito no enunciado.

18-v1|resolucao|3|Limitação
Após muito cloreto em tratamento de CAD, paciente tem cetonemia resolvida e bicarbonato ainda baixo, com padrão hiperclorêmico. O que revisar?
Critérios específicos de resolução e a presença de acidose hiperclorêmica concorrente|Bicarbonato, cetonemia e pH ajudam a distinguir persistência de CAD de outra acidose.
A cetonemia não informa a resolução|É componente importante do acompanhamento.
Todo bicarbonato baixo após fluidos significa nova CAD|Pode haver componente hiperclorêmico.
Aumentar insulina sem avaliar outros dados|Risco de hipoglicemia e hipocalemia.
Desconsiderar evolução dos eletrólitos|Ajuda a explicar mudança do padrão.

19-v1|causa|2|Prevenção
Após CAD associada a dificuldade de acesso à insulina, qual medida de alta aborda o principal risco de recorrência?
Garantir plano viável de acesso, aplicação, monitorização e sinais de alarme|Recorrência depende também de barreiras práticas.
Prescrever sem verificar disponibilidade|Repete a barreira.
Suspender seguimento porque acidose resolveu|O risco permanece após alta.
Orientar suspender insulina em toda doença aguda|A interrupção pode precipitar crise.
Usar apenas valor glicêmico de saída|O plano deve abordar continuidade.

20-v1|ehh|3|Diagnóstico diferencial
Adulto em EHH permanece com déficit focal após melhora inicial da perfusão. Qual cuidado?
Investigar evento neurológico concorrente|A hiperosmolalidade pode alterar sensório, mas não exclui AVC ou outra causa focal.
Atribuir obrigatoriamente todo déficit ao EHH|Pode perder diagnóstico tempo-dependente.
Esperar vários dias antes de examinar|A persistência exige avaliação.
Interpretar cetonas como substituto da avaliação neurológica|São dados de outro eixo.
Encerrar investigação só porque glicose caiu|A evolução clínica ainda é relevante.
`);
add('intox',`
07-v1|suporte|1|Prioridade
Ao chegar a cena de exposição com vapores desconhecidos, qual prioridade precede o exame?
Garantir segurança e acionar recursos adequados|Evita exposição secundária e permite abordagem coordenada.
Entrar sem proteção para identificar o produto|Pode criar novas vítimas.
Iniciar exame sem comunicar o cenário|A equipe precisa de informações de risco.
Esperar diagnóstico laboratorial para acionar ajuda|A suspeita de risco já justifica acionamento.
Priorizar nome comercial à segurança|O agente importa depois do controle da cena.

08-v1|suporte|2|Investigação
Paciente apresenta alteração mental após ingestão desconhecida. Que avaliação inicial é de alto rendimento?
ABC, glicemia, ECG e história dirigida conforme apresentação|Identifica ameaças rápidas e pistas toxicodinâmicas.
Solicitar apenas painel urinário|O painel é limitado e pode atrasar decisões.
Obter só o rótulo da embalagem|Exame, exposição e ventilação continuam centrais.
Confiar na ausência de odor|Não exclui intoxicação.
Esperar identificação definitiva para tratar hipotensão|Trate o comprometimento em paralelo.

09-v1|colinergico|3|Segurança
Vítima contaminada e ainda com roupa molhada após exposição cutânea chega com secreções abundantes. Como organizar equipe e suporte?
Proteger equipe, descontaminar conforme protocolo e tratar ameaças respiratórias|Contaminação secundária e insuficiência respiratória exigem abordagem coordenada.
Descontaminar sem proteção|Expõe a equipe.
Usar só atropina e ignorar ventilação|Antídoto não substitui suporte.
Aguardar atividade de colinesterase para ventilar|O risco respiratório é imediato.
Dar alta após retirar roupas sem observação|O quadro sistêmico exige cuidado.

10-v1|colinergico|2|Monitorização
Em síndrome colinérgica com broncorreia, qual dado acompanha mais diretamente resposta clínica ao tratamento de sinais muscarínicos?
Melhora das secreções e da ventilação|Pulmões e oxigenação têm prioridade imediata.
Pupila isolada atingindo tamanho normal|Miose pode persistir e não é o alvo principal.
Normalização de qualquer exame urinário|Não mede rapidamente resposta respiratória.
Queda obrigatória da frequência cardíaca|O foco é suporte e sinais clínicos.
Desaparecimento instantâneo de toda fraqueza|Fraqueza nicotínica pode exigir avaliação própria.

11-v1|anticolinergico|2|Diferencial
Que achado favorece intoxicação antimuscarínica em vez de simpatomimética num paciente agitado e midriático?
Pele seca e retenção urinária|O bloqueio muscarínico reduz secreção e motilidade.
Sudorese profusa como regra|Favorece ativação simpatomimética.
Midríase isolada|Pode ocorrer nos dois.
Taquicardia isolada|É comum nos dois.
Hipertermia isolada|Não discrimina adequadamente.

12-v1|opioide|1|Farmacologia
Qual alvo explica a utilidade da naloxona na depressão respiratória por opioide?
Receptores opioides|O antagonismo pode reverter depressão respiratória.
Receptores muscarínicos|São alvo de outros fármacos.
Transportador de serotonina|Não explica o efeito da naloxona.
Receptores adrenérgicos alfa|Não é o mecanismo principal.
Canais gástricos de prótons|Não se relacionam à reversão.

13-v1|opioide|3|Reavaliação
Após naloxona, a frequência respiratória melhora e depois cai novamente. Qual hipótese orienta conduta?
Recorrência da ação opioide com necessidade de reavaliar suporte e antagonismo|O efeito do agonista pode durar mais que o do antagonista.
A primeira resposta exclui nova depressão|A duração é variável.
A piora prova falta de opioide|Pode representar recorrência.
Usar carvão em sonolento como primeira ação|Risco de aspiração.
Aguardar teste urinário antes de ventilar|Ventilação não pode esperar.

14-v1|canal|2|Interpretação
Em intoxicação medicamentosa, que achado no ECG pede avaliação de bloqueio de canais de sódio?
Alargamento novo do QRS|Indica retardo de condução intraventricular em contextos compatíveis.
Frequência respiratória elevada|Não é achado de ECG.
QTc normal como prova de bloqueio|Uma medida normal não demonstra o mecanismo.
Onda P normal isolada|Não define condução ventricular.
Ritmo sinusal isolado|Pode coexistir com várias alterações, mas não indica bloqueio por si.

15-v1|carvao|2|Limitações
Por que o carvão ativado não é solução universal de descontaminação?
Adsorção varia com o agente e o risco de aspiração deve ser considerado|O tempo e a gravidade também influem.
Adsorve todos os produtos igualmente|Há agentes mal adsorvidos.
É útil mesmo com via aérea insegura em qualquer paciente|Aspiração pode causar dano grave.
Substitui suporte respiratório|Não restaura ventilação.
Apenas a pressão define indicação|É necessária avaliação da exposição.

16-v1|paracetamol|2|Cronologia
Pessoa procurou atendimento muito cedo após uma ingestão aguda única conhecida de paracetamol. Qual cuidado na interpretação da concentração inicial?
Verificar se o tempo de coleta é válido para o nomograma|Amostra muito precoce pode anteceder absorção suficiente.
Usar a qualquer tempo sem verificar horário|O nomograma relaciona tempo e concentração.
Excluir risco sempre que dosagem precoce é baixa|O resultado pode não representar o pico.
Trocar concentração por opinião sobre a dose|História ajuda, mas não substitui dados adequados.
Considerar testes hepáticos iniciais normais como alta automática|Lesão pode aparecer depois.

17-v1|retorno|2|Monitorização
Paciente assintomático após ingestão de formulação de liberação prolongada. O que modifica observação?
Possibilidade de absorção e toxicidade tardias|O manejo depende de agente, dose, formulação, exames e orientação toxicológica.
Ausência inicial de sintomas encerra avaliação|A latência pode ser importante.
Todas as formulações têm a mesma curva|Liberação prolongada altera cinética.
O tempo relatado não importa|Tempo orienta testes e observação.
Apenas hidratação oral elimina todo risco|Não substitui avaliação específica.

18-v1|suporte|2|Comunicação
Ao buscar apoio toxicológico, qual conjunto de informações melhora a decisão?
Substância, via, quantidade possível, tempo, formulação e estado atual|Permite estimar risco e orientar monitorização e tratamento.
Somente nome do paciente|Não informa exposição.
Apenas a suspeita de intoxicação|O apoio depende de dados mais específicos.
Somente fotografia sem horário|A imagem pode ajudar a identificar, mas não define cronologia.
Somente o último sinal vital|Faltam fonte e evolução.

19-v1|retorno|3|Decisão de alta
Qual critério é mais útil em conjunto após resolução clínica de intoxicação intencional?
Estabilidade após período apropriado e avaliação de riscos médicos e psicossociais|Plano seguro depende de toxicidade tardia e risco de recorrência.
Antídoto administrado como único critério|Não garante resolução sustentada.
Alta automaticamente se exames iniciais normais|Podem ocorrer complicações posteriores.
Observar exclusivamente pupilas|Não resume risco individual.
Dispensar avaliação psicossocial pela melhora física|A intenção modifica seguimento e segurança.

20-v1|canal|3|Farmacologia
Por que a resposta ao bicarbonato IV em bloqueio por tricíclico requer reavaliação seriada?
Há risco de persistência elétrica, distúrbios de pH e eletrólitos|Titulação exige ECG, hemodinâmica e exames.
O QRS nunca muda com a estratégia|Pode melhorar ou persistir.
A dose independe de resposta em todo cenário|A estratégia é monitorada.
Alcalinização não interfere em nenhuma variável|pH e eletrólitos podem mudar.
Bicarbonato elimina sistemicamente o agente de imediato|O objetivo é tratar toxicidade elétrica.
`);
add('tireoide',`
07-v1|tempestade|1|Reconhecimento
Qual sinal é compatível com tempestade tireotóxica em quadro de tireotoxicose grave?
Taquiarritmia com febre|Hiperatividade adrenérgica e disfunção sistêmica apoiam a hipótese.
Hipotermia e bradicardia como padrão típico|Esses sinais favorecem mixedema.
Apenas aumento estável de peso|Não caracteriza tempestade.
Apenas TSH normal sem sintomas|Não caracteriza tireotoxicose grave.
Somente bócio antigo|Não define descompensação.

08-v1|mixedema|1|Reconhecimento
Que alteração ventilatória é especialmente importante no mixedema grave?
Hipoventilação com retenção de CO₂|Déficit de estímulo ventilatório e fraqueza podem comprometer trocas.
Alcalose respiratória obrigatória|O fenômeno típico pode ser o oposto.
Hiperventilação por definição|O esforço pode estar reduzido.
Ventilação sempre normal|A insuficiência respiratória é possível.
Apenas aumento de PaO₂|Não representa o risco primário.

09-v1|exames|2|Interpretação
Paciente crítico com suspeita de hipotireoidismo central tem T4 livre baixo e TSH sem elevação apropriada. Qual inferência?
TSH isolado não exclui disfunção central|Interprete T4 livre, eixo hipofisário e quadro clínico.
TSH normal exclui qualquer hipotireoidismo|Não vale na disfunção central.
T4 livre baixo confirma tempestade|Tempestade é tireotoxicose.
Usar só frequência para classificar o eixo|Exames e contexto importam.
Concluir doença tireoidiana sem considerar doença crítica|Doença não tireoidiana pode interferir.

10-v1|ventilacao|3|Suporte
Pessoa com mixedema provável e obnubilação progride para hipercapnia e hipoxemia. Qual próximo raciocínio?
Priorizar suporte ventilatório e proteção de via aérea conforme gravidade|A investigação endócrina corre em paralelo.
Esperar efeito de hormônio antes de ventilar|A falência respiratória é imediata.
Retirar oxigênio para avaliar PaCO₂|Não trata risco atual.
Medir TSH novamente antes de examinar|Não deve atrasar suporte.
Atribuir hipercapnia a erro em todos os casos|Hipoventilação faz parte da síndrome.

11-v1|precipitante|2|Causa concorrente
Paciente com mixedema grave e suspeita de infecção tem temperatura abaixo de 36 °C. Que cuidado?
Investigar infecção apesar de não haver febre|A doença e o estado global podem alterar resposta térmica.
Excluir infecção pelo frio|Não é um critério de exclusão.
Tratar exclusivamente temperatura|Suporte e causa devem ser abordados.
Usar só TSH para diagnosticar infecção|É outro eixo.
Adiar avaliação de perfusão por prever melhora hormonal|Perfusão requer monitorização atual.

12-v1|iodo|2|Mecanismo
Qual ação diferencia tionamidas do uso de iodo na estratégia clássica de tempestade?
Tionamida reduz a síntese de novos hormônios|A sequência terapêutica aproveita alvos distintos.
Tionamida é apenas vasopressor|Não é seu mecanismo.
Iodo e tionamida são intercambiáveis|Têm ações e cuidados próprios.
Tionamida substitui ventilação|Suporte é independente.
Tionamida só corrige desidratação|Não é um fluido de ressuscitação.

13-v1|cortisol|3|Segurança
Qual dado torna relevante preparar avaliação de insuficiência adrenal antes de reposição tireoidiana no mixedema grave?
Choque associado e possibilidade de deficiência concomitante|A reposição pode elevar a necessidade de cortisol.
TSH elevado exclui doença adrenal|São eixos distintos.
Ausência de hipercalemia exclui toda insuficiência adrenal|A apresentação é variável.
Pressão baixa é indicação de esperar todo exame antes de suporte|Instabilidade exige cuidado imediato.
A tireoide produz cortisol quando recebe levotiroxina|Cortisol é adrenal.

14-v1|beta|2|Interpretação
Paciente com tempestade, taquicardia e perfusão preservada está sendo monitorizado. O que o controle adrenérgico aborda?
Manifestações como frequência elevada, em contexto de avaliação da função cardíaca|É parte do controle sintomático, com cautelas hemodinâmicas.
Elimina instantaneamente o gatilho infeccioso|Não trata infecção.
Não precisa considerar asma ou choque|Condições concorrentes afetam segurança.
Substitui controle tireoidiano em todos os casos|O manejo depende de várias medidas.
Trata apenas hiponatremia|Não é seu alvo.

15-v1|tempestade|3|Diagnóstico diferencial
Pessoa com antecedentes tireoidianos chega febril e taquicárdica, com pneumonite e confusão. Como usar escores de tempestade?
Como apoio à avaliação, com atenção a sobreposição com sepse e outras causas|Sintomas podem ser compartilhados e o tratamento pode ser paralelo.
Escala positiva exclui sepse|Os quadros podem coexistir.
Escala baixa torna toda tireotoxicose irrelevante|O contexto clínico continua necessário.
Escala substitui avaliação hemodinâmica|Não mede todas as necessidades de suporte.
Escala determina um fármaco único para todos|A escolha depende da etiologia e do risco.

16-v1|exames|1|Exames
Qual combinação é mais informativa que TSH sozinho na avaliação tireoidiana aguda?
TSH, T4 livre e quadro clínico|Interpretação depende do eixo hormonal e da gravidade.
TSH e grupo sanguíneo|Grupo sanguíneo não avalia eixo.
TSH e altura|Altura não esclarece disfunção aguda.
TSH e creatinina isolada|Não substitui medida hormonal e clínica.
TSH e temperatura sem demais dados|A temperatura é inespecífica.

17-v1|ventilacao|2|Monitorização
Durante tratamento de mixedema, que evolução exige atenção urgente ainda que a temperatura melhore?
Piora da ventilação ou da consciência|Melhora de um marcador não indica resolução de falência sistêmica.
Temperatura subindo gradualmente com estabilidade|Pode ser favorável no contexto.
Repetição de um valor sem mudança clínica|Tendência é útil, mas não é ameaça isolada.
Presença de antecedente de hipotireoidismo|É informação basal.
Ausência de taquicardia|Não define sozinha deterioração.

18-v1|precipitante|2|Investigar história
Que dado de adesão muda a interpretação em pessoa com tempestade provável?
Interrupção recente de tratamento antitireoidiano|Pode favorecer descompensação.
Vacinação antiga sem sintomas|Isoladamente não estabelece gatilho.
Uso de óculos|Não tem relação causal.
Grupo sanguíneo|Não caracteriza descompensação.
História de dieta isolada sem contexto|Não substitui exposição medicamentosa e exames.

19-v1|mixedema|2|Diferencial
Pessoa hipotérmica, hiponatrêmica e rebaixada tem glicemia de 45 mg/dL. Qual medida evita dano enquanto se investiga mixedema?
Corrigir hipoglicemia e sustentar funções vitais em paralelo|Hipoglicemia pode contribuir para o sensório e é reversível.
Aguardar exame tireoidiano para corrigir glicemia|A hipoglicemia exige ação.
Atribuir todo rebaixamento à tireoide|Causas simultâneas são possíveis.
Administrar glicose oral com deglutição insegura|A via deve respeitar proteção da via aérea.
Considerar glicemia baixa um critério de exclusão de mixedema|Pode coexistir.

20-v1|beta|3|Segurança
Após medicamento para reduzir frequência na tempestade, a PA cai, a perfusão piora e a frequência diminui. Qual leitura mais segura?
Reavaliar baixo débito, efeito do fármaco e necessidade de suporte|Frequência menor não garante benefício se perfusão piorou.
Interpretar dose como bem-sucedida só pela frequência|Perfusão é desfecho central.
Aumentar dose automaticamente|Pode agravar disfunção.
Aguardar TSH para agir|Instabilidade exige resposta imediata.
Ignorar avaliação cardíaca porque a causa é endócrina|Disfunção cardíaca pode complicar tempestade.
`);
add('catastrofes',`
07-v1|capacidade|1|Conceito
Qual objetivo central da triagem quando o número de vítimas excede a capacidade imediata?
Ordenar intervenções segundo urgência, benefício provável e recursos|A avaliação é rápida e sujeita a reclassificação.
Fechar diagnóstico completo de cada vítima|O tempo inicial é limitado.
Classificar apenas por ordem de chegada|Não considera urgência ou benefício.
Prever a evolução com certeza|Categorias mudam.
Enviar todas ao mesmo destino|Pode comprometer a rede.

08-v1|start|1|Reconhecimento
Que três eixos fisiológicos o START adulto avalia nas vítimas que não deambulam?
Respiração, perfusão e capacidade de obedecer comandos|A decisão usa marcadores rápidos segundo protocolo.
Temperatura, peso e alergias|São dados úteis em outros contextos, não a sequência inicial.
Laboratório, tomografia e eletrocardiograma|Não são pré-requisitos da triagem.
Dor, idade e tempo de espera isoladamente|Não resumem fisiologia.
Documento, seguro e endereço|São dados administrativos.

09-v1|start|2|Aplicação
No START adulto, vítima que não deambula não respira inicialmente, mas retoma respiração após abertura de via aérea. Qual prioridade no algoritmo padrão?
Imediata|A retomada após intervenção simples indica categoria imediata.
Mínima|A retomada não torna a vítima de baixa prioridade.
Atrasada|Comprometimento respiratório inicial altera a classificação.
Categoria de vítima que segue apneica|A vítima recuperou ventilação.
Sem classificação até radiografia|A decisão é clínica na cena.

10-v1|start|2|Aplicação
Adulto que não deambula respira a 34/min no protocolo START clássico. Qual classificação inicial?
Imediata|Respiração acima de 30/min aciona essa categoria no START adulto clássico.
Mínima|O padrão ventilatório é anormal para a regra.
Atrasada só porque respira espontaneamente|Frequência acima do limiar muda prioridade.
Sem classificação até medir temperatura|A medida respiratória já orienta.
Categoria de apneia persistente|A vítima respira.

11-v1|start|3|Aplicação
No START adulto clássico, vítima não deambula, respira a 22/min, tem pulso radial presente e não obedece a comandos. Qual categorização inicial?
Imediata|Incapacidade de obedecer comandos é critério mesmo com respiração e perfusão dentro da faixa de decisão.
Atrasada pois tem pulso radial|O critério mental ainda precisa ser aplicado.
Mínima porque está acordada|Deambulação e exame fisiológico importam.
Sem observação se não há sangramento externo|Lesões críticas podem ser ocultas.
Categoria de apneia persistente|Há respiração.

12-v1|start|2|Aplicação
Adulto que não deambula, respira a 20/min, tem perfusão adequada e obedece a comandos. No START clássico, qual categoria inicial?
Atrasada|Os marcadores imediatos do algoritmo não foram acionados, mas não deambula.
Mínima pela respiração dentro do limiar|A vítima está no grupo não deambulante.
Imediata apenas por não deambular|O método segue para marcadores fisiológicos.
Sem categoria por falta de exames|A triagem é clínica.
Categoria de apneia persistente|A vítima respira.

13-v1|cena|3|Coordenação
Área com risco químico segue insegura quando chegam mais ambulâncias. Qual intervenção de comando é apropriada?
Restringir acesso e coordenar controle do risco e fluxo de descontaminação|A resposta exige proteção das equipes e da rede.
Abrir acesso a todos os socorristas|Pode ampliar a exposição.
Transportar contaminados sem avisar destino|Pode haver contaminação secundária.
Adiar aviso até conhecer o agente exato|O risco suspeito já exige comunicação.
Transferir coordenação para cada veículo isoladamente|A resposta precisa de comando comum.

14-v1|comando|2|Comunicação
Qual mensagem inicial ajuda regulação sem exigir contagem perfeita?
Local, tipo de incidente, riscos, estimativa de vítimas, acessos e recursos necessários|Dados acionáveis permitem resposta antecipada.
Apenas número depois de identificação completa|Atrasa mobilização.
Apenas nome do primeiro socorrista|Não orienta logística.
Somente lista de lesões após diagnóstico definitivo|Dados iniciais são necessários antes disso.
Somente destino do primeiro transporte|Não dimensiona incidente.

15-v1|retriagem|2|Monitorização
No posto de tratamento, vítima deambulante inicialmente verde passa a ficar dispneica e confusa. O que fazer?
Reavaliar fisiologia e atualizar categoria e plano|A deambulação inicial é triagem, não garantia de estabilidade.
Manter verde até o hospital|Deterioração exige nova decisão.
Ignorar porque andou|Lesões podem evoluir.
Mudar cor sem comunicar o posto|A equipe receptora precisa de atualização.
Considerar novo quadro como simples ansiedade sem examinar|Há sinais de alarme.

16-v1|transporte|3|Capacidade
Vítima grave precisa de intervenção especializada indisponível no hospital mais próximo. Que decisão é proporcional?
Regular destino conforme urgência, capacidade e condições de transporte|Distância conta, junto da capacidade de resolver a ameaça.
Enviar automaticamente a unidade mais próxima|Ela pode não oferecer o cuidado necessário.
Escolher sempre o hospital mais distante|Distância não garante capacidade.
Aguardar vaga sem reavaliar|A prioridade e o estado podem mudar.
Ignorar informação clínica na regulação|A necessidade específica deve ser comunicada.

17-v1|etiqueta|2|Continuidade
A categoria de uma vítima mudou após controle de sangramento. Como manter rastreabilidade?
Registrar categoria nova, tempo, intervenção e comunicação|Permite recuperar evolução sem depender de memória.
Apagar toda classificação anterior sem horário|Perde a trajetória.
Registrar apenas cor sem intervenção|Não explica a mudança.
Manter etiqueta sem conferência no embarque|Informação pode estar desatualizada.
Comunicar só verbalmente e omitir registro|Perde rastreabilidade em transições.

18-v1|pediatria|2|Segurança
Criança em incidente coletivo tem padrão respiratório cujo significado muda com idade. Que dado deve orientar o algoritmo?
Usar critérios fisiológicos e ferramenta pediátrica de referência local|A fisiologia não é equivalente à do adulto.
Usar limiar adulto em toda idade|Pode produzir categorias incorretas.
Colocar todas as crianças em categoria mínima|Não considera fisiologia.
Classificar apenas pelo peso|Não resume gravidade.
Aguardar exame complementar de rotina|A triagem inicial é clínica.

19-v1|capacidade|3|Conflito de recursos
Chegam duas vítimas com necessidades distintas e apenas um meio avançado de transporte imediato. Como decidir?
Reavaliar gravidade, benefício esperado, tempo e capacidade da rede conforme protocolo|A decisão se baseia em necessidade e recurso disponível, com documentação.
Transportar quem fez o primeiro pedido|A ordem do pedido não determina urgência.
Classificar apenas pela idade|Idade isolada não mede benefício ou ameaça imediata.
Fixar categorias sem reavaliação|A situação é dinâmica.
Omitir discussão com regulação|A rede coordena destinos e recursos.

20-v1|cena|1|Priorização
Qual diferença prática entre triagem e tratamento no cenário inicial?
Triagem classifica rapidamente e inclui intervenções imediatas previstas; tratamento aprofundado segue o fluxo|A divisão mantém capacidade de avaliar muitas vítimas.
A triagem exige completar todo tratamento antes da vítima seguinte|Isso bloqueia a classificação rápida.
Triagem significa nunca intervir|Intervenções rápidas podem ser previstas.
Tratamento e transporte dispensam registro|A rastreabilidade continua necessária.
O primeiro examinador define diagnóstico definitivo para todos|A avaliação é inicial e revisável.
`);
add('paliativos',`
07-v1|objetivos|1|Conceito
Quem pode se beneficiar de cuidado paliativo?
Pessoa com doença grave e sofrimento relevante, inclusive durante tratamento da doença|Cuidados paliativos podem coexistir com terapias modificadoras.
Apenas quem interrompeu todos os tratamentos|O cuidado pode ser integrado.
Somente pessoas nas últimas horas|Pode ser iniciado antes.
Somente pacientes com câncer|Outras doenças graves também geram necessidades.
Apenas quem tem ordem de não reanimar|São decisões diferentes.

08-v1|objetivos|2|Proporcionalidade
Pessoa com doença avançada deseja ficar lúcida para conversar, mas refere dor. Qual abordagem melhor combina os objetivos?
Titular medidas de alívio avaliando dor, sedação e preferência por lucidez|Proporcionalidade considera o desfecho que importa à pessoa.
Aumentar sedativos sem discutir lucidez|Pode contrariar a prioridade.
Deixar dor sem tratamento para manter vigília|Há opções que podem equilibrar os objetivos.
Usar apenas sinais vitais como medida de sucesso|Experiência de sofrimento e lucidez importam.
Definir objetivo exclusivamente pelo diagnóstico|Preferências individuais orientam.

09-v1|dor|2|Reavaliação
Após ajuste de analgésico, paciente tem menos dor, mas sedação maior do que deseja. Qual ação?
Reavaliar benefício, efeitos adversos e alternativas com a pessoa e a equipe|Alívio e tolerância orientam titulação.
Declarar melhora completa pelo escore de dor|Ignora efeito valorizado pelo paciente.
Aumentar automaticamente dose|Pode agravar sedação.
Interromper todo cuidado proporcional|Há ajustes possíveis.
Substituir diálogo por protocolo único|Metas e contexto importam.

10-v1|dor|3|Farmacologia
Paciente em conforto tem dor e disfunção renal progressiva. Qual cautela ao escolher opioide?
Revisar substância, metabólitos, função renal e resposta antes de titular|Acúmulo e toxicidade variam com o fármaco.
Considerar todos os opioides iguais na disfunção renal|Propriedades e metabólitos diferem.
Titular sem examinar sedação e ventilação|Efeitos adversos precisam de vigilância.
Usar apenas idade para calcular escolha|Função orgânica e exposição também importam.
Evitar qualquer analgesia independentemente de sofrimento|Analgesia proporcional segue relevante.

11-v1|dispneia|2|Proporcionalidade
Pessoa com dispneia em fim de vida tem secreção e derrame pleural provável. Que pergunta orienta considerar procedimento?
O potencial de alívio justifica a carga e corresponde às metas?|Avalie benefício esperado, riscos e preferências.
Causa reversível obriga intervenção invasiva sempre|Reversibilidade não é o único critério.
Cuidado paliativo proíbe qualquer procedimento|Procedimentos podem ser apropriados para alívio.
Imagem isolada decide a preferência|A decisão requer diálogo e contexto.
Somente normalizar a imagem define sucesso|Conforto e objetivos são centrais.

12-v1|comunicacao|2|Comunicação
Família ouve que o paciente está em deterioração e pede uma previsão exata. Qual resposta preserva confiança?
Explicar o que é conhecido, explicitar a incerteza e dizer como a equipe acompanhará|Comunicação franca evita falsa precisão e mantém plano.
Prometer um horário exato sem dados|Cria falsa certeza.
Evitar qualquer informação difícil|Impede participação informada.
Usar apenas termos técnicos|Pode dificultar compreensão.
Adiar sempre até o momento de morrer|Discussões antecipadas orientam cuidado.

13-v1|comunicacao|2|Escuta
Antes de explicar prognóstico, qual pergunta ajuda a adaptar a conversa?
O que a pessoa já entende e quanto quer saber agora?|Permite calibrar informação e respeitar preferências.
Quem tem a opinião mais forte na sala?|Não identifica compreensão nem autonomia.
Qual intervenção prefere sem explicar opções?|A decisão precisa de contexto.
Quer que não falemos mais disso?|Pode fechar diálogo antes de explorar necessidades.
Podemos assumir que todos entenderam?|É melhor confirmar explicitamente.

14-v1|registro|1|Continuidade
Qual dado é essencial no registro de metas de cuidado?
Intervenções específicas, participantes, preferência conhecida e plano de revisão|Promove continuidade entre equipes.
Somente a expressão “paliativo”|É ambígua para decisões concretas.
Somente o diagnóstico|Não descreve metas.
Somente o nome de um profissional|Não orienta conduta.
Apenas a data de internação|Não esclarece decisões.

15-v1|dnr|2|Escopo
Pessoa tem ordem documentada de não reanimar, mas chega com hipoglicemia sintomática e pulso. Qual distinção importa?
Ordem de RCP não define sozinha o manejo da hipoglicemia antes da parada|Cuidado proporcional segue o plano e a necessidade atual.
A ordem transforma hipoglicemia em evento sem tratamento possível|O escopo é específico.
Toda intervenção antes de parada viola a ordem|Confunde decisões diferentes.
É preciso iniciar compressões por ter ordem não reanimar|Há pulso e não há indicação.
A ordem dispensa avaliar preferências adicionais|Outros limites precisam ser conhecidos.

16-v1|delirium|2|Ambiente
Paciente paliativo piora confusão à noite, sem ameaça imediata. Que medida de baixa carga pode integrar a abordagem?
Revisar medicamentos, orientar e reduzir fatores ambientais desorganizadores|Medidas não farmacológicas e causas reversíveis podem aliviar.
Restringir fisicamente como rotina imediata|Pode agravar sofrimento e exige indicação específica.
Manter estímulos intensos continuamente|Pode piorar desorganização.
Atribuir toda confusão a demência antiga|Delirium é flutuante e pode ter causas tratáveis.
Usar sedação profunda automática|É medida distinta com critérios próprios.

17-v1|sedacao|3|Objetivo
Qual desfecho orienta titulação de sedação paliativa quando indicada?
Alívio proporcional de sofrimento refratário, com monitorização|A profundidade é ajustada ao alívio necessário.
Perda obrigatória da consciência em todos os casos|A profundidade depende do objetivo e da resposta.
Normalização de todos os exames|A intervenção visa sofrimento.
Atender pedido isolado sem avaliação|Refratariedade e decisão precisam de avaliação.
Substituir toda comunicação com a família|Explicação e seguimento são essenciais.

18-v1|objetivos|3|Incerto
Uma intervenção potencialmente reversível tem benefício incerto e carga moderada. A pessoa aceita tentar se houver critérios de parada. Qual estratégia?
Acordar tentativa limitada no tempo com objetivos e reavaliação|Permite avaliar resposta e respeitar preferências.
Prometer benefício certo|O benefício é incerto.
Iniciar sem combinar quando reavaliar|Pode prolongar carga sem objetivo.
Recusar discussão porque a pessoa está em paliativos|Cuidado paliativo admite tentativas proporcionais.
Converter automaticamente em terapia indefinida|Contraria a condição da pessoa.

19-v1|registro|2|Transferência
Na mudança de plantão, o que protege melhor uma decisão de metas pactuada?
Transmitir e documentar limites, cuidados mantidos e gatilhos de nova conversa|Evita interpretação inconsistente entre equipes.
Repassar apenas código abreviado sem contexto|Pode ser ambíguo.
Assumir que todos lerão todo o prontuário antes de agir|Comunicação direta ajuda continuidade.
Omitir intervenções aceitas|Pode levar à omissão de cuidado.
Evitar reavaliar quando o estado mudar|Preferências e contexto devem ser revisitados.

20-v1|objetivos|2|Autonomia
Pessoa sem capacidade decisória atual deixou preferências conhecidas antes da deterioração. Que fonte deve orientar a discussão com representante?
Valores e preferências documentados, integrados à situação clínica|O representante ajuda a expressar a vontade previamente conhecida.
Apenas a intervenção mais invasiva disponível|Disponibilidade não define adequação.
A preferência do profissional como regra única|A decisão deve considerar a pessoa.
Excluir preferências antigas sem razão|Elas ajudam a orientar representação.
Decidir exclusivamente pelo tempo estimado de internação|Tempo não substitui valores e prognóstico.
`);
})();

/* Revisões editoriais de dezembro de 2026. As versões anteriores são preservadas. */
window.UE_MASTERY_QUESTION_REVISIONS = {
  "ue-mastery-arr-07-v1": {
    "q": "Durante taquicardia regular de QRS estreito a 150 bpm, um bloqueio AV transitório reduz a frequência ventricular. A atividade atrial segue regular a 300 bpm, com ondas em serrilha negativas em DII, DIII e aVF. Qual ritmo explica o traçado inicial?",
    "o": [
      "Taquicardia atrial focal com bloqueio AV 2:1",
      "Flutter atrial típico com condução AV 2:1",
      "Fibrilação atrial com resposta ventricular rápida",
      "Taquicardia por reentrada AV ortodrômica",
      "Taquicardia por reentrada nodal com condução 1:1"
    ],
    "a": 1,
    "rationales": [
      "Uma taquicardia focal tipicamente produz ondas P discretas, com intervalos isoelétricos. Atividade contínua, regular e em serrilha nas derivações inferiores favorece flutter.",
      "A razão atrial:ventricular é 300:150, ou 2:1. O circuito atrial continua ativo durante o bloqueio AV e suas ondas ficam mais visíveis quando há menos complexos ventriculares.",
      "A fibrilação atrial produz atividade atrial desorganizada, sem sequência regular de ondas idênticas a 300 bpm.",
      "Na reentrada AV ortodrômica, o nó AV integra o circuito. Seu bloqueio costuma interromper essa taquicardia, em vez de revelar uma atividade atrial que segue em frequência própria.",
      "A frequência ventricular e a atrial costumam ser relacionadas 1:1. As ondas contínuas em serrilha a 300 bpm com ventrículos a 150 bpm sustentam o circuito de flutter."
    ],
    "memory": "No flutter 2:1, a frequência ventricular costuma ser a metade da atrial. O bloqueio AV transitório pode revelar as ondas de flutter.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11104284/"
  },
  "ue-mastery-arr-12-v1": {
    "q": "Paciente estável apresenta fibrilação atrial contínua há pelo menos 72 horas, sem anticoagulação. A equipe planeja cardioversão eletiva. Qual estratégia reduz o risco tromboembólico do procedimento?",
    "o": [
      "Iniciar anticoagulação no dia do procedimento e cardioverter sem investigar trombo prévio.",
      "Iniciar anticoagulação terapêutica por uma semana e cardioverter sem imagem se a frequência estiver controlada.",
      "Anticoagular por três semanas ou excluir trombo por imagem com anticoagulação já iniciada.",
      "Excluir trombo por imagem e reservar a anticoagulação para eventual recorrência da arritmia.",
      "Usar antiagregação no pré-procedimento e iniciar anticoagulação terapêutica depois da cardioversão."
    ],
    "a": 2,
    "rationales": [
      "A anticoagulação recém-iniciada não exclui trombo formado durante os dias anteriores. Sem três semanas de anticoagulação terapêutica efetiva, utilize imagem apropriada antes da cardioversão eletiva.",
      "O controle da frequência alivia sintomas, mas não define se há trombo. Uma semana de anticoagulação, sem imagem, fica aquém da estratégia indicada.",
      "Na FA com duração ≥48 horas, a estratégia ACC/AHA 2023 é anticoagulação terapêutica ininterrupta por três semanas ou imagem adequada para excluir trombo, com anticoagulação terapêutica estabelecida antes do procedimento. Mantenha-a sem interrupção por pelo menos quatro semanas depois e reavalie indicação a longo prazo pelo risco individual.",
      "Uma imagem negativa permite abreviar a espera, mas a anticoagulação periprocedimento continua indicada pelo risco pós-cardioversão, inclusive durante a disfunção contrátil atrial transitória.",
      "A antiagregação não substitui a anticoagulação na prevenção do tromboembolismo associado à cardioversão. A proteção começa antes do procedimento."
    ],
    "memory": "Na FA prolongada, planeje anticoagulação antes e por pelo menos quatro semanas depois da cardioversão, mesmo quando a imagem prévia afasta trombo.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11104284/"
  },
  "ue-mastery-arr-19-v1": {
    "q": "Durante infusão de procainamida para TV monomórfica antes tolerada, o QRS alarga de 140 para 220 ms. A TV persiste com pulso, pressão arterial de 83/48 mmHg e confusão nova. Qual é a próxima conduta?",
    "o": [
      "Suspender a procainamida e iniciar amiodarona antes da intervenção elétrica.",
      "Suspender a procainamida e realizar cardioversão elétrica sincronizada.",
      "Reduzir a procainamida para manutenção e reavaliar pressão e QRS após a infusão.",
      "Suspender a procainamida e aplicar choque inicialmente sem sincronização.",
      "Suspender a procainamida e testar adenosina antes de preparar cardioversão."
    ],
    "a": 1,
    "rationales": [
      "Suspender a procainamida é apropriado. Infundir outro antiarrítmico primeiro atrasa a correção da instabilidade e pode agravar a hipotensão.",
      "O QRS aumentou cerca de 57% e há hipotensão, dois critérios para interromper a infusão. A TV monomórfica persiste com pulso e instabilidade, portanto a próxima intervenção é cardioversão sincronizada.",
      "Aumento do QRS acima de 50% e hipotensão são critérios de interrupção, não de passagem à manutenção. Não espere a infusão para corrigir a instabilidade.",
      "Na TV monomórfica com pulso em que há sincronização disponível, sincronize o choque. Choque não sincronizado é usado, por exemplo, em TV polimórfica instável ou na ausência de pulso.",
      "Em taquicardia regular monomórfica de QRS largo estável, adenosina pode ser considerada em circunstâncias selecionadas. Hipotensão e alteração mental tornam a cardioversão a prioridade."
    ],
    "memory": "Hipotensão ou aumento do QRS acima de 50% interrompem a procainamida. TV monomórfica instável com pulso indica cardioversão sincronizada.",
    "sourceUrl": "https://cpr.heart.org/-/media/CPR-Files/CPR-Guidelines-Files/2025-Algorithms/Algorithm-ACLS-Tachycardia-250514.pdf"
  },
  "ue-mastery-sca-06-v1": {
    "q": "Paciente com suspeita de SCA sem supra apresenta hematêmese ativa. Está estável, sem dor refratária, e a coronariografia está em discussão, com anatomia ainda desconhecida. Qual estratégia inicial orienta o uso de P2Y12 e de anticoagulação?",
    "o": [
      "Adiar o P2Y12 e iniciar heparina em dose terapêutica enquanto se define a coronariografia.",
      "Fazer carga de clopidogrel e adiar a anticoagulação até o estudo coronariano.",
      "Associar P2Y12 e heparina antes de avaliar o foco hemorrágico por se tratar de SCA.",
      "Coordenar hemostasia e estratégia coronariana antes de iniciar empiricamente P2Y12 ou anticoagulação.",
      "Adiar os antitrombóticos e a avaliação cardiológica até a hemoglobina permanecer estável."
    ],
    "a": 3,
    "rationales": [
      "A heparina pode fazer parte da estratégia invasiva em condições usuais, mas a anticoagulação terapêutica empírica durante hemorragia ativa pode agravá-la.",
      "Clopidogrel pode ser uma alternativa em contextos de maior risco hemorrágico, mas a hemorragia ativa muda a decisão de fazer carga antes da definição coronariana.",
      "As indicações habituais de antitrombóticos não se aplicam automaticamente durante hematêmese ativa. O risco de agravar a hemorragia deve fazer parte da decisão imediata.",
      "A hemorragia ativa muda a relação benefício–dano. Neste paciente estável e sem dor refratária, investigue e trate o sangramento e priorize avaliação cardiológica em paralelo para definir a urgência invasiva e o momento dos antitrombóticos.",
      "Evitar exposição empírica imediata é razoável, mas postergar a avaliação cardiológica pode atrasar a estratificação isquêmica e a estratégia invasiva."
    ],
    "memory": "Em SCA com sangramento ativo, pese risco isquêmico e hemorrágico e coordene a hemostasia e o momento dos antitrombóticos com a estratégia invasiva.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2024.11.009"
  },
  "ue-mastery-sca-07-v1": {
    "q": "Seis dias após cirurgia pélvica, mulher apresenta dispneia súbita, dor ventilatório-dependente, FC 114 bpm e edema unilateral da perna. Está normotensa, sem contraindicação ao contraste iodado, e a probabilidade clínica de TEP é alta por escore validado. Qual é a melhor estratégia diagnóstica imediata?",
    "o": [
      "Usar o dímero D ajustado à idade para decidir se pede imagem pulmonar.",
      "Solicitar Doppler venoso da perna e encerrar a investigação pulmonar se não houver TVP.",
      "Realizar ecocardiograma e dispensar imagem pulmonar se o ventrículo direito for normal.",
      "Pedir troponina primeiro e reservar a imagem pulmonar para valores elevados.",
      "Solicitar diretamente angiotomografia das artérias pulmonares, sem aguardar dímero D."
    ],
    "a": 4,
    "rationales": [
      "O ajuste por idade foi validado para pacientes selecionados com probabilidade baixa ou intermediária. Probabilidade alta exige imagem quando viável.",
      "O Doppler positivo pode confirmar tromboembolismo venoso em determinados contextos. Um Doppler negativo não exclui TEP.",
      "A ausência de disfunção ventricular direita não exclui TEP em paciente estável. O ecocardiograma pode contribuir para a estratificação após o diagnóstico ou em outros contextos de instabilidade.",
      "A troponina pode sinalizar lesão miocárdica e auxiliar na estratificação de gravidade, mas não funciona como filtro diagnóstico nesse cenário.",
      "Com probabilidade clínica alta, estabilidade e contraste viável, a angiotomografia é o exame de escolha para investigar TEP, sem aguardar dímero D."
    ],
    "memory": "Estratifique a probabilidade de TEP. Com probabilidade alta, prossiga à imagem se viável, mesmo sem dímero D.",
    "sourceUrl": "https://www.jacc.org/doi/full/10.1016/j.jacc.2025.11.005"
  },
  "ue-mastery-sca-08-v1": {
    "q": "Adulto chega ao pronto atendimento com desconforto torácico sugestivo de isquemia. Qual meta deve orientar a obtenção e a interpretação do primeiro ECG de 12 derivações?",
    "o": [
      "Em até 10 minutos da chegada ao serviço, com leitura imediata.",
      "Em até 20 minutos da chegada, junto com a primeira coleta de troponina.",
      "Em até 30 minutos da chegada, depois de documentar a resposta à analgesia.",
      "Em até 10 minutos após a primeira avaliação médica, independentemente do tempo de triagem.",
      "Em até 10 minutos da chegada se houver alteração no monitor de ritmo."
    ],
    "a": 0,
    "rationales": [
      "O ECG adquirido e avaliado em até dez minutos identifica padrões que podem exigir reperfusão imediata. A troponina deve ser colhida em paralelo.",
      "É adequado realizar avaliação elétrica e coleta em paralelo. A meta de vinte minutos, porém, excede a janela recomendada para o ECG.",
      "A melhora da dor não exclui SCA. Aguardar analgesia antes do ECG pode perder sinais dinâmicos e atrasar reperfusão.",
      "A contagem começa na chegada ao serviço, e não ao término da espera por avaliação médica.",
      "O monitor de ritmo pode ajudar na vigilância, mas um traçado sem alteração no monitor não dispensa o ECG de 12 derivações na janela inicial."
    ],
    "memory": "Em suspeita de SCA, obtenha e interprete o primeiro ECG em até dez minutos da chegada. Colha troponina em paralelo.",
    "sourceUrl": "https://www.jacc.org/doi/full/10.1016/j.jacc.2021.07.053"
  },
  "ue-mastery-sca-09-v1": {
    "q": "Mulher de 74 anos, com diabetes e hipertensão, procura a emergência por dispneia e sudorese súbitas ao subir uma escada. Os sintomas melhoraram em repouso. Ela nega dor torácica. Qual avaliação reduz o risco de perder o diagnóstico de síndrome coronariana aguda?",
    "o": [
      "Medir glicemia e investigar isquemia apenas se o resultado estiver na faixa habitual.",
      "Tratar os sintomas como possível equivalente anginoso e iniciar avaliação de SCA com ECG e troponina.",
      "Realizar ECG e reservar troponina para quando o traçado mostrar alterações isquêmicas.",
      "Fazer avaliação pulmonar inicial e investigar SCA apenas se reaparecer dor retroesternal.",
      "Estimar risco cardiovascular crônico e programar teste de isquemia ambulatorial se os sintomas melhorarem."
    ],
    "a": 1,
    "rationales": [
      "Hipoglicemia é diagnóstico concorrente e pode ser pesquisada em paralelo. Uma glicemia alterada não exclui isquemia diante de sintomas aos esforços e fatores de risco.",
      "Dispneia e sudorese aos esforços podem representar isquemia mesmo sem dor torácica. O ECG precoce e a troponina seriada conforme protocolo contribuem para a estratificação.",
      "Um primeiro ECG sem alterações pode ocorrer na SCA sem supra. Se a apresentação sustenta suspeita, a troponina faz parte da avaliação.",
      "Causas pulmonares devem ser consideradas, mas a ausência de dor clássica não é critério seguro para postergar avaliação coronariana.",
      "O risco crônico ajuda na prevenção. Uma manifestação aguda sugestiva exige estratificação imediata antes de definir eventual avaliação ambulatorial."
    ],
    "memory": "Dispneia e sudorese podem ser equivalentes anginosos. A ausência de dor típica não dispensa ECG e estratificação quando há suspeita de SCA.",
    "sourceUrl": "https://www.jacc.org/doi/full/10.1016/j.jacc.2021.07.053"
  },
  "ue-mastery-sca-19-v1": {
    "q": "Homem de 46 anos, hemodinamicamente estável, apresenta dor torácica que piora em decúbito e melhora ao inclinar-se para frente. O ECG mostra elevação difusa do ST e depressão do PR, sem padrão territorial. Qual interpretação orienta a avaliação inicial?",
    "o": [
      "Priorizar oclusão coronariana territorial e indicar fibrinólise pelo supradesnível atual.",
      "Priorizar pericardite e avaliar envolvimento miocárdico e complicações com troponina e ecocardiograma.",
      "Priorizar miocardite isolada e reservar ecocardiograma para sinais clínicos de insuficiência cardíaca.",
      "Priorizar repolarização precoce e considerar o traçado benigno se um ECG de controle não mudar.",
      "Priorizar pericardite isolada e usar a ausência de hipotensão para dispensar pesquisa de derrame."
    ],
    "a": 1,
    "rationales": [
      "A oclusão aguda costuma causar elevação territorial e pode produzir alterações recíprocas. O padrão apresentado favorece inflamação pericárdica, embora a avaliação de SCA permaneça guiada pelo contexto.",
      "A dor posicional e o padrão eletrocardiográfico difuso favorecem pericardite. Troponina ajuda a identificar lesão miocárdica associada, e ecocardiograma avalia derrame, função e repercussão hemodinâmica.",
      "Miocardite pode coexistir e deve ser investigada. O padrão não define miocardite isolada, e o ecocardiograma é útil já na avaliação inicial.",
      "Repolarização precoce pode causar supra em alguns padrões, mas a dor típica e a depressão de PR pedem investigação de pericardite. Um traçado estável sozinho não resolve o caso.",
      "A estabilidade não exclui derrame nem lesão miocárdica. Ecocardiograma e biomarcadores refinam o diagnóstico e ajudam a avaliar riscos."
    ],
    "memory": "Dor posicional com supra difuso e depressão de PR sugere pericardite. Integre troponina, ecocardiograma e avaliação de causas concorrentes.",
    "sourceUrl": "https://www.escardio.org/guidelines/clinical-practice-guidelines/all-esc-practice-guidelines/myocarditis-and-pericarditis/"
  },
  "ue-mastery-hipertensiva-06-v1": {
    "q": "Pessoa com fibrose pulmonar conhecida apresenta dispneia nova. A ultrassonografia mostra linhas B bilaterais. O exame ainda não caracterizou a linha pleural nem pesquisou sinais cardíacos de congestão. Qual interpretação do achado é mais adequada?",
    "o": [
      "O achado favorece edema cardiogênico, porque o caráter bilateral distingue edema de fibrose.",
      "O achado estima a volemia intravascular e antecipa a resposta hemodinâmica à diurese.",
      "O achado apoia um padrão intersticial. A causa depende da pleura, da distribuição e do contexto.",
      "O achado favorece descompensação da fibrose, porque o diagnóstico prévio distingue a origem das linhas.",
      "O achado favorece edema hidrostático se não houver derrame pleural à ultrassonografia."
    ],
    "a": 2,
    "rationales": [
      "Edema cardiogênico pode produzir linhas B difusas e bilaterais. Fibrose e outras causas intersticiais também podem produzir bilateralidade.",
      "Linhas B mostram alterações no pulmão periférico. A presença delas não mede diretamente volemia intravascular nem prevê por si só a resposta a diurético.",
      "Linhas B podem ocorrer por alteração da aeração intersticial em congestão, fibrose e outras condições. Integre distribuição, aspecto pleural, sinais cardíacos e quadro clínico.",
      "A fibrose pode contribuir para o achado, mas não afasta congestão simultânea. O aspecto das linhas B deve ser interpretado com dados novos e prévios.",
      "Edema hidrostático pode ocorrer com ou sem derrame. A ausência de líquido pleural não diferencia edema de fibrose."
    ],
    "memory": "Linhas B sinalizam alteração intersticial. Padrão de distribuição, pleura, coração e quadro clínico orientam a etiologia.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11032195/"
  },
  "ue-mastery-hipertensiva-18-v1": {
    "q": "Gestante de 32 semanas tem cefaleia intensa persistente, escotomas e pressão arterial de 172/114 mmHg, confirmada após 15 minutos. A frequência cardíaca fetal inicial é tranquilizadora. Qual conduta reduz o risco imediato?",
    "o": [
      "Colher proteinúria e aguardar o resultado antes de decidir a redução aguda da pressão arterial.",
      "Iniciar sulfato de magnésio e aguardar resposta da pressão antes de escolher um anti-hipertensivo.",
      "Tratar inicialmente com um anti-hipertensivo de manutenção e repetir a pressão após algumas horas.",
      "Aplicar o protocolo geral de hipertensão aguda e definir depois se precisa de avaliação fetal.",
      "Tratar a pressão pelo fluxo obstétrico urgente e avaliar em paralelo mãe, feto e indicação de magnésio."
    ],
    "a": 4,
    "rationales": [
      "Proteinúria pode ajudar na investigação, mas hipertensão grave persistente exige tratamento mesmo antes dos exames. Sintomas visuais e cefaleia preocupam para pré-eclâmpsia com sinais graves.",
      "Magnésio pode ser indicado para prevenção de convulsões, mas não substitui o tratamento urgente da pressão grave. Essas ações podem ocorrer em paralelo.",
      "A manutenção ajuda no controle subsequente. A pressão grave confirmada exige tratamento de ação rápida e reavaliação frequente para reduzir risco de AVC materno.",
      "O manejo tem parâmetros e opções farmacológicas próprios na gestação. Uma frequência fetal inicial tranquilizadora não reduz urgência materna nem dispensa avaliação obstétrica.",
      "Pressão sistólica ≥160 ou diastólica ≥110 mmHg persistente requer anti-hipertensivo apropriado o mais cedo possível, dentro de 30–60 minutos da confirmação e sem aguardar proteinúria. Avalie danos maternos, condição fetal e sulfato de magnésio para prevenção de eclâmpsia quando indicado."
    ],
    "memory": "Pressão grave sustentada em gestante exige anti-hipertensivo urgente e avaliação obstétrica. Sulfato de magnésio previne convulsões quando indicado.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2025.05.007"
  },
  "ue-mastery-hipertensiva-20-v1": {
    "q": "Adulto com edema agudo pulmonar hipertensivo, ortopneia e esforço respiratório recebe ventilação não invasiva com pressão positiva. Em poucos minutos, a dispneia e o esforço melhoram, antes de ocorrer diurese. Qual mecanismo melhor explica essa resposta?",
    "o": [
      "Aumenta o retorno venoso e reduz o esforço por elevar a pré-carga ventricular esquerda.",
      "Reduz o trabalho respiratório e diminui a pressão transmural do ventrículo esquerdo.",
      "Diminui a pressão intratorácica e facilita a ejeção por reduzir a pressão externa ao coração.",
      "Aumenta a pós-carga ventricular esquerda e alivia a dispneia pela redistribuição do débito cardíaco.",
      "Aumenta a excreção renal de água e reduz rapidamente a quantidade total de líquido corporal."
    ],
    "a": 1,
    "rationales": [
      "A pressão intratorácica positiva tende a reduzir o retorno venoso. A pré-carga elevada pode agravar congestão e não explica o alívio imediato.",
      "A pressão positiva pode recrutar alvéolos, facilitar ventilação e reduzir o esforço respiratório. Ao elevar a pressão ao redor do coração, pode diminuir a pressão transmural sistólica que o ventrículo esquerdo precisa gerar.",
      "O aumento da pressão aplicada eleva a pressão intratorácica durante o suporte. Para a mesma pressão intracavitária, reduzir a pressão externa aumentaria a pressão transmural.",
      "Em edema hipertensivo, aumentar a carga do ventrículo esquerdo pode dificultar ejeção. O efeito relevante da pressão intratorácica positiva é em sentido oposto, embora a resposta hemodinâmica varie.",
      "A ventilação melhora mecânica e interações coração–pulmão antes de ocorrer diurese. Ela não retira imediatamente líquido do organismo."
    ],
    "memory": "A pressão positiva pode reduzir o trabalho respiratório e a pós-carga transmural esquerda. Reavalie a perfusão, pois ela também altera a pré-carga.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/34447992/"
  },
  "ue-mastery-acidobase-04-v1": {
    "q": "Adulto com diarreia volumosa tem pH 7,30, PaCO₂ 31 mmHg e bicarbonato 15 mEq/L. Na 140 mEq/L, Cl 115 mEq/L e albumina 4 g/dL. O laboratório informa ânion gap normal de 8–12 mEq/L, calculado sem K. Qual padrão explica melhor os achados?",
    "o": [
      "Acidose metabólica com ânion gap elevado pela perda gastrointestinal de bicarbonato.",
      "Alcalose respiratória primária com redução compensatória do bicarbonato pelo rim.",
      "Acidose metabólica hiperclorêmica por perda digestiva de bicarbonato, com ânion gap normal.",
      "Acidose respiratória primária com redução secundária da concentração sérica de bicarbonato.",
      "Acidose metabólica hiperclorêmica com retenção primária de CO₂ associada."
    ],
    "a": 2,
    "rationales": [
      "O ânion gap é 140 − 115 − 15 = 10 mEq/L. Perda de bicarbonato na diarreia costuma elevar relativamente o cloreto, mantendo o gap na faixa de referência.",
      "A alcalose respiratória primária tende a elevar o pH. Aqui há acidemia e a PaCO₂ de 31 mmHg é compatível com compensação da acidose metabólica.",
      "O bicarbonato baixo e o pH ácido indicam acidose metabólica. O ânion gap de 10 mEq/L e a hipercloremia sustentam perda digestiva de base, com PaCO₂ dentro da faixa compensatória esperada.",
      "Na acidose respiratória primária, PaCO₂ fica elevada. A compensação renal tende a elevar o bicarbonato, em sentido contrário ao observado.",
      "A fórmula de Winter estima PaCO₂ de aproximadamente 30,5 ± 2 mmHg. O valor observado de 31 mmHg não demonstra retenção adicional de CO₂."
    ],
    "memory": "Na perda digestiva de bicarbonato, o cloreto sobe relativamente e o ânion gap pode permanecer normal.",
    "sourceUrl": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/acid-base-regulation-and-disorders/acid-base-disorders"
  },
  "ue-mastery-acidobase-12-v1": {
    "q": "Paciente com vômitos há quatro dias, hipotensão postural e mucosas secas tem pH 7,49, PaCO₂ 46 mmHg, bicarbonato 34 mEq/L e cloreto urinário 8 mEq/L. Nega diurético recente e não teve episódio prévio de hipercapnia. Qual mecanismo predomina?",
    "o": [
      "Perda de ácido gástrico com retenção de bicarbonato pela depleção de volume e cloreto.",
      "Perda renal de cloreto por diurético em ação, com contração do volume extracelular.",
      "Excesso primário de mineralocorticoide, com perda renal de hidrogênio e expansão do volume.",
      "Retenção primária de CO₂ com aumento renal compensatório do bicarbonato.",
      "Alcalose pós-hipercápnica pela persistência de bicarbonato após normalização da PaCO₂."
    ],
    "a": 0,
    "rationales": [
      "Vômitos removem ácido clorídrico, elevando o bicarbonato. Hipovolemia e depleção de cloreto limitam a excreção renal do bicarbonato e sustentam a alcalose.",
      "Diuréticos podem causar alcalose por perda de cloreto. Durante o efeito ativo, o cloreto urinário tende a estar elevado, e o enunciado não indica exposição recente.",
      "O excesso primário de mineralocorticoide pode aumentar secreção de hidrogênio, mas costuma associar-se a hipertensão e cloreto urinário elevado, em vez do quadro de hipovolemia descrito.",
      "Uma PaCO₂ primariamente elevada tende a produzir pH baixo ou próximo do basal após compensação. Aqui a alcalemia e os vômitos apontam para aumento primário do bicarbonato.",
      "Esse mecanismo exige hipercapnia prévia com retenção renal compensatória de bicarbonato e redução subsequente de PaCO₂. O quadro fornece uma causa digestiva com depleção de cloreto."
    ],
    "memory": "Vômitos removem ácido clorídrico. A depleção de cloreto e volume limita a excreção renal de bicarbonato.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10947768/"
  },
  "ue-mastery-acidobase-19-v1": {
    "q": "Paciente com sepse e diarreia apresenta pH 7,40, PaCO₂ 26 mmHg, bicarbonato 16 mEq/L, Na 140 mEq/L, Cl 112 mEq/L, albumina 2,0 g/dL e lactato 4,5 mmol/L. Considere AG de referência de 8–12 mEq/L sem K e albumina normal de 4 g/dL. Quais componentes esses dados demonstram?",
    "o": [
      "Alcalose respiratória isolada, com redução renal esperada do bicarbonato.",
      "Acidose metabólica de gap normal com compensação respiratória apropriada.",
      "Acidose metabólica com gap corrigido elevado, associada a alcalose respiratória.",
      "Acidose metabólica de gap elevado com acidose respiratória sobreposta.",
      "Alcalose respiratória com acidose hiperclorêmica como único componente metabólico."
    ],
    "a": 2,
    "rationales": [
      "O gap corrigido fica elevado e o lactato também. A compensação renal isolada de alcalose respiratória não explica o componente metabólico demonstrado.",
      "O gap medido de 12 mEq/L chega a cerca de 17 após correção pela albumina. A PaCO₂ de 26 mmHg está abaixo de 32 ± 2 mmHg esperados pela fórmula de Winter.",
      "AG medido = 12 mEq/L e AG corrigido ≈ 17, evidenciando componente de gap elevado. A PaCO₂ está abaixo da compensação prevista, demonstrando alcalose respiratória associada. A diarreia também pode contribuir para uma perda de base.",
      "A acidose respiratória associada elevaria a PaCO₂ acima da compensação esperada. Neste caso ocorre o inverso.",
      "Há alcalose respiratória e a diarreia pode acrescentar acidose hiperclorêmica, mas corrigir o gap pela albumina evidencia também o componente de ânions não medidos."
    ],
    "memory": "Um pH normal pode esconder distúrbios simultâneos. Corrija o gap pela albumina e compare a PaCO₂ com a compensação prevista.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/9824071/"
  },
  "ue-mastery-acidobase-20-v1": {
    "q": "Gasometria de paciente taquipneico mostra pH 7,47, PaCO₂ 33 mmHg e bicarbonato 23 mEq/L. O ânion gap corrigido está na faixa de referência. Um estudante propõe usar a razão delta para investigar um componente respiratório. Qual orientação é adequada?",
    "o": [
      "Comparar a razão delta com a queda da PaCO₂ para confirmar compensação ventilatória.",
      "Usar o bicarbonato de referência no denominador para aplicar a razão delta mesmo com gap normal.",
      "Usar a razão delta para diferenciar alcalose respiratória aguda de crônica com gap normal.",
      "Usar PaCO₂ e compensação. Aplicar razão delta para misturas em acidose com gap elevado.",
      "Interpretar um valor próximo de zero como critério para excluir distúrbios respiratórios associados."
    ],
    "a": 3,
    "rationales": [
      "A razão delta compara alterações de concentrações metabólicas, não serve de padrão para a queda da PaCO₂. Use a regra compensatória do distúrbio primário.",
      "Quando não há elevação do gap nem queda relevante do bicarbonato, a razão deixa de representar uma relação metabólica útil. Trocar o denominador altera o significado da fórmula.",
      "A diferença entre padrão agudo e crônico depende da relação entre PaCO₂ e resposta renal do bicarbonato. Ela não é estabelecida pela razão delta.",
      "Em acidose metabólica de AG elevado, a razão delta ajuda a pesquisar outro componente metabólico. Aqui, pH, PaCO₂ e bicarbonato orientam a avaliação respiratória.",
      "Um delta baixo não informa por si só se a resposta ventilatória é apropriada. Se o bicarbonato efetivamente caiu pouco, a razão ainda pode ser instável."
    ],
    "memory": "A razão delta compara a elevação do AG à queda do bicarbonato em acidose com AG aumentado. A PaCO₂ e a compensação apropriada orientam a avaliação respiratória.",
    "sourceUrl": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/acid-base-regulation-and-disorders/acid-base-disorders"
  },
  "ue-mastery-eletrolitos-02-v1": {
    "q": "Adulto com alcoolismo, desnutrição e hiponatremia de duração desconhecida inicia tratamento por sintomas neurológicos com Na 108 mEq/L. Em três horas, os sintomas neurológicos graves cessam e o Na chega a 112 mEq/L. Em seguida inicia diurese diluída de 350 mL/h. Qual é a prioridade agora?",
    "o": [
      "Manter a salina hipertônica no ritmo inicial até atingir Na 120 mEq/L.",
      "Trocar para salina isotônica e repetir o Na no próximo controle rotineiro.",
      "Reavaliar a infusão e monitorar sódio e diurese com frequência para prevenir sobrecorreção.",
      "Fazer novo bolus de salina hipertônica para consolidar a melhora dos sintomas neurológicos.",
      "Restringir água livre para compensar as perdas urinárias e manter a correção planejada."
    ],
    "a": 2,
    "rationales": [
      "Após melhora clínica e ganho inicial de 4 mEq/L, mantenha vigilância antes de continuar contribuindo para a subida. Uma meta fixa em 120 implicaria ganho de 12 mEq/L neste caso.",
      "Ocorre perda rápida de água livre. Mudar a solução sem monitorar a trajetória pode permitir sobrecorreção, ainda que a nova solução seja isotônica.",
      "Diurese aquosa súbita pode elevar rapidamente o Na, mesmo com redução ou pausa da solução hipertônica. Alcoolismo e desnutrição aumentam o risco de desmielinização osmótica e justificam vigilância intensiva.",
      "O bolus pode ser necessário enquanto sintomas graves persistem. A melhora após a elevação inicial e a aquarese emergente mudam o balanço em favor de reavaliação frequente.",
      "Diante de aquarese, restringir água aumenta o balanço negativo de água e pode acelerar a subida do Na. A decisão deve acompanhar diurese e sódio seriado."
    ],
    "memory": "Na hiponatremia profunda, aquarese súbita pode acelerar a elevação do Na. Intensifique o controle de sódio e diurese, sobretudo com risco de desmielinização.",
    "sourceUrl": "https://academic.oup.com/ejendo/article/170/3/G1/6668028"
  },
  "ue-mastery-eletrolitos-06-v1": {
    "q": "Paciente com perdas gastrointestinais e hipernatremia de duração desconhecida apresenta Na 161 mEq/L, pressão arterial de 82/48 mmHg, extremidades frias e enchimento capilar lento. Qual é a sequência inicial mais adequada?",
    "o": [
      "Iniciar glicose a 5% para corrigir água livre e acrescentar solução isotônica após melhora do Na.",
      "Restaurar a perfusão com cristaloide isotônico e depois corrigir o déficit hídrico com monitorização.",
      "Iniciar salina a 0,45% para corrigir hipovolemia e hipernatremia na mesma etapa.",
      "Restringir o volume inicial e usar o déficit calculado de água para definir toda a reposição.",
      "Iniciar reposição enteral do déficit hídrico e reservar a expansão venosa para sintomas persistentes."
    ],
    "a": 1,
    "rationales": [
      "Glicose a 5% fornece água livre após o metabolismo da glicose. A distribuição dessa água torna a solução inadequada como reposição inicial do volume circulante no choque.",
      "Na hipotensão com hipoperfusão, a expansão com cristaloide isotônico tem prioridade. Após estabilização, ajuste água livre ao tempo de evolução, às perdas em curso e ao ritmo de correção observado.",
      "Solução hipotônica pode servir na fase de correção hídrica. Na hipoperfusão inicial, a expansão com solução isotônica é a estratégia prioritária.",
      "O déficit calculado é estimativa e não trata por si só o choque, nem incorpora completamente perdas em curso e mudanças ao longo da reposição.",
      "A via enteral pode ser útil após estabilização e se segura. Os sinais atuais de choque exigem reposição venosa apropriada sem esperar normalização do sódio."
    ],
    "memory": "Na hipernatremia com choque, restaure primeiro a perfusão. Depois reponha o déficit de água conforme duração, perdas e sódio seriado.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10175862/"
  },
  "ue-mastery-eletrolitos-09-v1": {
    "q": "Adulto estável e assintomático, com creatinina habitual, tem K de 6,1 mmol/L em amostra descrita pelo laboratório como francamente hemolisada. Ainda não foi realizado ECG. Qual é a conduta inicial mais segura?",
    "o": [
      "Tratar com insulina e glicose conforme o primeiro resultado e repetir o K após o efeito.",
      "Fazer o ECG e liberar o paciente sem nova coleta se o traçado estiver normal.",
      "Repetir a coleta ao fim da observação, se surgirem sintomas ou sinais de disfunção renal.",
      "Administrar cálcio para estabilização preventiva antes de obter ECG ou nova dosagem.",
      "Repetir o K sem hemólise, obter ECG agora e reavaliar o risco em paralelo."
    ],
    "a": 4,
    "rationales": [
      "Insulina pode ser necessária com hipercalemia real conforme gravidade. Neste caso estável, repetir imediatamente a coleta enquanto se avalia o ECG evita tratamento desnecessário e hipoglicemia.",
      "Um ECG inicial normal não exclui hipercalemia real. A confirmação laboratorial continua necessária.",
      "Hipercalemia pode ser inicialmente assintomática e a creatinina habitual não a exclui. Confirme a concentração sem aguardar sintomas.",
      "O cálcio é indicado diante de toxicidade cardíaca em contextos apropriados. Nesta amostra hemolisada e sem sinais atuais de instabilidade, ECG urgente e repetição da coleta definem melhor a prioridade.",
      "Uma coleta apropriada distingue elevação espúria de hipercalemia real. ECG urgente e contexto clínico orientam necessidade de intervenção antes de esperar nova dosagem se houver sinais de toxicidade."
    ],
    "memory": "Hemólise pode elevar o K medido. Repita a coleta e avalie ECG e risco em paralelo, pois um ECG normal isolado não exclui hipercalemia real.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/6-summary-of-clinical-practice-guideline-for-hyperkalaemia/6-2-section-ii-hospital/"
  },
  "ue-mastery-eletrolitos-11-v1": {
    "q": "Em paciente com disfunção renal, o K cai após insulina e glicose e volta a subir quatro horas depois. Ainda não houve medida efetiva para remover potássio do organismo. Qual mecanismo explica melhor a evolução?",
    "o": [
      "A queda inicial depende de perda renal rápida de K, que diminui quando a glicose acaba.",
      "A insulina desloca K para dentro da célula sem promover eliminação, e o efeito diminui.",
      "A glicose infundida retém K dentro da célula, e sua metabolização reverte o efeito.",
      "A queda inicial decorre de hemodiluição, e a redistribuição do líquido infundido restaura o K.",
      "A normalização da glicemia reduz a filtração renal e causa nova retenção tardia de K."
    ],
    "a": 1,
    "rationales": [
      "O efeito imediato no K decorre sobretudo de redistribuição. A insulina não precisa de excreção renal para baixar temporariamente o potássio sérico.",
      "A insulina estimula captação celular de K. Se o excesso não for eliminado, o K sérico pode voltar a subir quando o efeito de redistribuição se dissipa.",
      "A glicose é usada principalmente para reduzir o risco de hipoglicemia durante o tratamento. A redistribuição terapêutica decorre predominantemente da ação da insulina.",
      "A reposição de líquido pode alterar concentrações em contextos específicos, mas a dinâmica típica após insulina é a transferência de K para o meio intracelular.",
      "A função renal comprometida contribui para a retenção basal. O padrão de queda seguida de elevação em horas é explicado pela perda do efeito transitório de redistribuição."
    ],
    "memory": "Insulina ganha tempo ao redistribuir K. Monitore K e glicemia e planeje remoção do potássio quando indicada.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/11-1-ii-hyperkalaemia-in-hospital/11-1-5-ii-hyperkalaemia-in-hospital-17-1-17-2/"
  },
  "ue-mastery-eletrolitos-14-v1": {
    "q": "Adulto com hiponatremia crônica, alcoolismo e desnutrição recebeu salina hipertônica por sintomas graves. Agora está sem sintomas graves, com diurese aquosa e Na de 110 para 121 mEq/L em oito horas. Qual é a próxima conduta?",
    "o": [
      "Reduzir a velocidade da salina e acompanhar se o Na permanece abaixo de 125 mEq/L.",
      "Suspender a salina e só considerar medidas adicionais se aparecer déficit neurológico.",
      "Trocar para solução isotônica e manter a diurese para concluir o tratamento do déficit de volume.",
      "Suspender a salina e restringir água livre até estabilizar o sódio de forma espontânea.",
      "Interromper a salina, monitorar de perto e discutir rebaixamento controlado com equipe experiente."
    ],
    "a": 4,
    "rationales": [
      "A elevação de 11 mEq/L em oito horas já ultrapassa o limite relevante, apesar do valor absoluto abaixo de 125. Diminuir a solução sem interrompê-la não corrige o excesso já ocorrido.",
      "Suspender a contribuição de Na é necessário. O dano pode ter manifestação tardia, por isso o excesso deve ser avaliado antes de surgirem sintomas.",
      "A diurese aquosa pode continuar elevando a concentração de Na. Manter aporte de sódio sem reavaliar a trajetória pode piorar o excesso de correção.",
      "Restringir água durante aquarese pode agravar o balanço negativo de água e a elevação de Na. O plano deve permitir deter a progressão e considerar rebaixamento controlado.",
      "A subida de 11 mEq/L em oito horas excede o limite de segurança, especialmente com desnutrição e alcoolismo. Interrompa a contribuição corrigível e discuta rebaixamento com solução glicosada a 5% por via intravenosa e/ou desmopressina, sob monitorização estreita."
    ],
    "memory": "Uma correção excessiva em paciente de alto risco exige intervenção precoce e monitorização. A desmielinização osmótica pode ter apresentação tardia.",
    "sourceUrl": "https://academic.oup.com/ejendo/article/170/3/G1/6668028"
  },
  "ue-mastery-glicemia-01-v1": {
    "q": "Adulto com cetoacidose diabética recebe reposição volêmica. O potássio é de 2,9 mmol/L e a diurese está preservada. Segundo o consenso internacional de 2024, qual limiar de potássio deve ser superado após a reposição para iniciar insulina intravenosa?",
    "o": [
      "Iniciar a insulina após o potássio superar 4,5 mmol/L.",
      "Iniciar a insulina após o potássio superar 4,0 mmol/L.",
      "Iniciar a insulina após o potássio superar 3,7 mmol/L.",
      "Iniciar a insulina após o potássio superar 3,5 mmol/L.",
      "Iniciar a insulina após o potássio superar 3,3 mmol/L."
    ],
    "a": 3,
    "rationales": [
      "O valor de 4,5 mmol/L está dentro da faixa de manutenção. Usá-lo como limiar inicial adia a insulina além do recomendado após corrigir a hipocalemia.",
      "A faixa de manutenção durante o tratamento é de 4 a 5 mmol/L. O consenso usa um limiar diferente para iniciar a insulina após hipocalemia inicial.",
      "O valor de 3,7 mmol/L já supera o limiar de segurança de 3,5 mmol/L, mas não é o ponto de corte estabelecido pelo consenso.",
      "Se K estiver abaixo de 3,5 mmol/L na apresentação, faça reposição monitorizada e aguarde o potássio superar 3,5 mmol/L antes de iniciar insulina.",
      "O valor de 3,3 mmol/L aparece em protocolos anteriores. O consenso internacional de 2024 orienta aguardar o potássio superar 3,5 mmol/L."
    ],
    "memory": "Potássio baixo na admissão pode mudar a ordem da reposição e da insulina.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-02-v1": {
    "q": "Durante o tratamento de cetoacidose diabética, a glicemia cai a 190 mg/dL. O beta-hidroxibutirato é de 3,1 mmol/L, o pH é 7,24 e o potássio é 4,2 mmol/L. Qual ajuste permite continuar a correção metabólica?",
    "o": [
      "Suspender insulina intravenosa e retomar quando a glicemia voltar a subir.",
      "Trocar a infusão de insulina por bicarbonato até normalizar o pH.",
      "Trocar a infusão pela dose basal habitual de insulina e reavaliar após a refeição.",
      "Manter insulina intravenosa sem glicose até a cetonemia normalizar.",
      "Adicionar glicose à infusão e manter insulina intravenosa na taxa ajustada."
    ],
    "a": 4,
    "rationales": [
      "A interrupção guiada apenas pela glicemia deixa a produção de cetonas sem controle.",
      "Com pH de 7,24, o bicarbonato não substitui a supressão da cetogênese pela insulina.",
      "A dose basal pode compor a transição, mas a cetose e a acidemia persistentes exigem continuar o tratamento agudo.",
      "Manter insulina sem oferta de glicose nesse patamar aumenta o risco de hipoglicemia.",
      "A glicose permite continuar a insulina até a resolução da cetoacidose, com ajuste de taxa e monitorização dos eletrólitos."
    ],
    "memory": "A glicemia pode normalizar antes que a cetoacidose resolva.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-07-v1": {
    "q": "Adulto internado com cetoacidose diabética tem disúria, febre e relata ter interrompido a insulina por dificuldade de obtê-la. Qual abordagem do precipitante deve acompanhar o tratamento metabólico?",
    "o": [
      "Priorizar investigação urinária e assumir que a infecção explica a interrupção da insulina.",
      "Priorizar restauração do acesso à insulina e reavaliar os sintomas urinários após a acidose resolver.",
      "Investigar a infecção durante a crise e adiar a busca de barreiras de acesso até o próximo retorno.",
      "Colher culturas e ajustar a insulina depois de esclarecer se a infecção precedeu a crise.",
      "Investigar a infecção durante a crise e abordar a barreira de acesso antes da alta."
    ],
    "a": 4,
    "rationales": [
      "A infecção pode contribuir, mas existe uma barreira de acesso já relatada que também exige intervenção.",
      "A febre com disúria justifica investigação sem esperar a resolução da cetoacidose.",
      "Postergar a avaliação do acesso pode deixar o paciente sem insulina após a alta.",
      "O manejo metabólico começa enquanto a equipe investiga a infecção e revisa o uso de insulina.",
      "O tratamento metabólico, a investigação de foco e a elaboração de um plano viável de insulina podem avançar em paralelo."
    ],
    "memory": "Procure precipitantes simultâneos e trate barreiras de acesso antes da alta.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-09-v1": {
    "q": "Qual perfil laboratorial caracteriza melhor o estado hiperosmolar hiperglicêmico típico, sem sobreposição com cetoacidose?",
    "o": [
      "Hiperglicemia intensa, osmolalidade normal e acidose com cetonemia alta.",
      "Hiperglicemia intensa, hiperosmolalidade e ausência de cetose ou acidose significativas.",
      "Hiperglicemia intensa, hiperosmolalidade e acidose com cetonemia alta.",
      "Glicemia discretamente elevada, osmolalidade normal e acidose com cetonemia alta.",
      "Hiperglicemia intensa, osmolalidade normal e ausência de cetose ou acidose significativas."
    ],
    "a": 1,
    "rationales": [
      "Cetonemia significativa com acidose indica cetoacidose diabética. A osmolalidade normal não sustenta o estado hiperosmolar.",
      "Há insulina residual suficiente para limitar a cetogênese, mas insuficiente para conter a hiperglicemia e a diurese osmótica.",
      "Cetose e acidose significativas junto à hiperosmolalidade sugerem uma crise mista.",
      "O perfil pode ocorrer na cetoacidose com pouca elevação da glicose. A ausência de hiperosmolalidade afasta o padrão perguntado.",
      "Hiperglicemia sem hiperosmolalidade não preenche os critérios para o estado hiperosmolar."
    ],
    "memory": "Em EHH típico, hiperosmolalidade domina e a cetose significativa está ausente.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-11-v1": {
    "q": "Durante a reposição inicial de um estado hiperosmolar, a glicose cai, o sódio medido sobe e a osmolalidade efetiva quase não se altera. O balanço hídrico ainda é negativo. Qual interpretação deve orientar a próxima reavaliação?",
    "o": [
      "Usar o aumento do sódio medido como indicação imediata de solução hipotônica.",
      "Usar a queda da glicose como indicação de que a tonicidade já corrigiu.",
      "Reduzir a reposição volêmica até o sódio medido voltar ao valor inicial.",
      "Interpretar a osmolalidade com a perfusão e o balanço hídrico antes de mudar os fluidos.",
      "Intensificar a insulina com a meta primária de reduzir rapidamente o sódio medido."
    ],
    "a": 3,
    "rationales": [
      "A queda da glicose pode elevar o sódio medido. Isoladamente, isso não justifica mudar a tonicidade do fluido.",
      "A glicose e o sódio contribuem para a tonicidade. A glicemia isolada pode cair enquanto a osmolalidade pouco muda.",
      "O balanço ainda negativo exige reavaliar o déficit hídrico, com atenção à perfusão e à tolerância à reposição.",
      "A composição e a velocidade dos fluidos devem levar em conta a trajetória da osmolalidade e a resposta hemodinâmica.",
      "A insulina reduz glicose e pode modificar a osmolalidade rapidamente. A meta é corrigir a tonicidade de modo controlado, não baixar o sódio isoladamente."
    ],
    "memory": "Acompanhe a osmolalidade e a perfusão enquanto glicose e sódio mudam.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-12-v1": {
    "q": "Adulto com cetoacidose e história de poliúria e vômitos apresenta potássio inicial de 4,6 mmol/L. Qual mecanismo explica o risco de hipocalemia durante o tratamento?",
    "o": [
      "Reservas corporais preservadas e diluição do potássio apenas pela hidratação.",
      "Reservas corporais aumentadas e eliminação do excesso apenas pela melhora renal.",
      "Reservas corporais reduzidas e saída de potássio das células estimulada pela insulina.",
      "Reservas corporais preservadas e queda do potássio apenas por erro da medida inicial.",
      "Reservas corporais reduzidas e entrada de potássio nas células durante a insulinoterapia."
    ],
    "a": 4,
    "rationales": [
      "A reposição volêmica influencia a medida sérica, mas poliúria e vômitos favorecem depleção corporal de potássio.",
      "Um valor sérico normal não indica excesso corporal. As perdas podem ser importantes antes do tratamento.",
      "A insulina estimula a entrada, não a saída, de potássio nas células.",
      "O potássio inicial pode ser corretamente normal mesmo com estoque corporal reduzido.",
      "As perdas reduzem o estoque corporal, e a deficiência de insulina favorece a manutenção de potássio fora da célula na apresentação."
    ],
    "memory": "Potássio sérico normal não garante estoque corporal normal na cetoacidose.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-16-v1": {
    "q": "Pessoa em uso de sulfonilureia de ação prolongada, com funções renal e hepática preservadas, teve hipoglicemia sintomática e melhorou com glicose intravenosa. Qual mecanismo justifica observação e controles seriados?",
    "o": [
      "O efeito residual da sulfonilureia reduz a liberação de glicose pelo fígado diretamente.",
      "O fármaco inibe a contrarregulação por bloqueio de receptores adrenérgicos.",
      "A melhora inicial indica depleção de glicogênio como causa específica da recorrência.",
      "O efeito secretagogo da sulfonilureia pode persistir depois da correção da glicemia.",
      "A depuração renal de insulina diminui como efeito direto da sulfonilureia."
    ],
    "a": 3,
    "rationales": [
      "O principal efeito das sulfonilureias é estimular a secreção de insulina pelas células beta.",
      "O bloqueio adrenérgico pode modificar a percepção e a contrarregulação da hipoglicemia em outros contextos. A sulfonilureia atua sobre a secreção de insulina.",
      "A resposta à glicose confirma a reversibilidade dos sintomas, mas não identifica depleção de glicogênio.",
      "A ação secretagoga pode causar nova queda da glicemia depois do resgate inicial e exige observação ajustada ao fármaco e ao contexto.",
      "A função renal está preservada. A sulfonilureia estimula liberação de insulina pelas células beta em vez de reduzir diretamente sua depuração."
    ],
    "memory": "A duração do efeito secretagogo pode superar a do resgate com glicose.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4767194/"
  },
  "ue-mastery-glicemia-18-v1": {
    "q": "Após tratamento de cetoacidose com reposição rica em cloreto, paciente clinicamente estável tem beta-hidroxibutirato de 0,4 mmol/L, pH de 7,31, bicarbonato de 16 mmol/L e hipercloremia nova. Qual interpretação explica melhor o bicarbonato ainda baixo?",
    "o": [
      "A cetoacidose preenche critérios bioquímicos de resolução, com acidose hiperclorêmica residual.",
      "A cetoacidose persiste porque o bicarbonato isoladamente está abaixo de 18 mmol/L.",
      "A cetose está resolvida e o pH demonstra alcalose metabólica induzida pela reposição.",
      "A amostra de cetonemia indica persistência de cetose e exige intensificar a insulina.",
      "A resolução da cetoacidose depende de normalizar o cloreto antes de reinterpretar o pH."
    ],
    "a": 0,
    "rationales": [
      "Cetonemia abaixo de 0,6 mmol/L com pH venoso de pelo menos 7,30 atende ao critério de resolução, mesmo com bicarbonato ainda baixo.",
      "O consenso requer cetonemia abaixo de 0,6 e pH de pelo menos 7,30 ou bicarbonato de pelo menos 18. O pH já atende ao componente ácido-base.",
      "Com bicarbonato baixo e pH de 7,31, o quadro não caracteriza alcalose metabólica.",
      "Beta-hidroxibutirato de 0,4 mmol/L está abaixo do limiar de resolução.",
      "O cloreto ajuda a explicar a acidose residual, mas sua normalização não é critério específico de resolução da cetoacidose."
    ],
    "memory": "Cetonemia direta e pH ajudam a separar resolução da cetoacidose de acidose hiperclorêmica residual.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-glicemia-19-v1": {
    "q": "Após resolução de cetoacidose precipitada por falta de insulina, a pessoa relata que não consegue pagar a apresentação prescrita e ficou sem tiras. Qual medida reduz de modo mais direto o risco de recorrência?",
    "o": [
      "Ajustar a dose na prescrição e rever o preço na primeira consulta de retorno.",
      "Combinar fornecimento de insulina e insumos, conferir a técnica e pactuar seguimento.",
      "Providenciar orientação dietética e deixar a obtenção dos insumos para o seguimento.",
      "Manter a apresentação habitual e combinar controle de glicemia na unidade quando houver sintomas.",
      "Marcar consulta precoce e orientar retorno imediato se voltar a sentir sede ou náuseas."
    ],
    "a": 1,
    "rationales": [
      "Uma prescrição farmacologicamente adequada ainda deixa o paciente exposto se a apresentação segue inacessível.",
      "Isso trata as barreiras informadas, verifica a aplicação e permite acompanhar sinais de alarme e o plano em dias de doença.",
      "A orientação alimentar ajuda, mas não substitui insulina e insumos para monitorização.",
      "Reagir aos sintomas é insuficiente se a pessoa não consegue aplicar o tratamento ou medir a glicemia em casa.",
      "Consulta e orientações de retorno ajudam, mas o acesso ao tratamento precisa ser viável na alta."
    ],
    "memory": "Planeje a alta a partir da barreira que precipitou a crise.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC11272983/"
  },
  "ue-mastery-intox-05-v1": {
    "q": "Paciente chega sonolento após provável ingestão de substância ainda desconhecida. A tosse é ineficaz e há secreções acumuladas. Como decidir sobre descontaminação com carvão ativado?",
    "o": [
      "Oferecer carvão por via oral após posicionar o paciente em decúbito lateral.",
      "Administrar carvão por sonda após confirmar sua posição no estômago.",
      "Checar o horário provável da ingestão antes de reavaliar a via aérea.",
      "Proteger a via aérea e administrar carvão com base apenas na suspeita de ingestão.",
      "Proteger a via aérea e reavaliar o carvão conforme a exposição e o risco."
    ],
    "a": 4,
    "rationales": [
      "Posicionamento pode ajudar no suporte imediato, mas não torna segura a administração oral com reflexos protetores comprometidos.",
      "A posição gástrica da sonda não protege a via aérea. O risco de aspiração permanece.",
      "O horário informa a indicação, mas a perda de proteção da via aérea precisa ser abordada antes.",
      "Mesmo depois de proteger a via aérea, a indicação depende de benefício esperado para a substância e o contexto.",
      "A proteção da via aérea é prioritária. A indicação de carvão depende de toxicidade prevista, adsorção e possibilidade de absorção gastrointestinal."
    ],
    "memory": "A indicação de carvão exige benefício toxicológico e via aérea segura.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/41906697/"
  },
  "ue-mastery-intox-13-v1": {
    "q": "Paciente com pulso melhorou da bradipneia após naloxona. Em observação, volta a ficar sonolento, com seis respirações por minuto. Qual conduta imediata é mais apropriada?",
    "o": [
      "Oferecer oxigênio por máscara e reavaliar após o efeito inicial da naloxona.",
      "Ventilar e aguardar o rastreio toxicológico antes de redosar naloxona.",
      "Ventilar e reavaliar a necessidade de redosar naloxona pela recorrência.",
      "Redosar naloxona e observar antes de retomar o suporte ventilatório.",
      "Ventilar e encerrar o antagonismo porque a resposta inicial já ocorreu."
    ],
    "a": 2,
    "rationales": [
      "Oxigênio suplementar pode melhorar a saturação, mas não corrige a ventilação gravemente reduzida.",
      "O rastreio urinário não precisa estar disponível para tratar depressão respiratória recorrente compatível.",
      "A ventilação é imediata. A recorrência após resposta inicial sustenta reavaliar e repetir naloxona conforme a resposta.",
      "A naloxona não age instantaneamente. A ventilação deve ser oferecida durante esse intervalo.",
      "A resposta inicial foi transitória. A bradipneia recorrente justifica novo antagonismo em vez de presumir que o efeito opioide terminou."
    ],
    "memory": "A melhora após naloxona pode ser transitória. Reavalie a ventilação durante a observação.",
    "sourceUrl": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation/"
  },
  "ue-mastery-intox-15-v1": {
    "q": "Dois pacientes chegam após exposições orais distintas. Ambos estão estáveis e alertas. Qual conjunto de informações mais contribui para decidir se o carvão ativado trará benefício?",
    "o": [
      "A presença de sintomas digestivos, sem caracterizar a substância envolvida.",
      "O tempo desde a exposição, sem estimar a toxicidade do agente envolvido.",
      "A intensidade do vômito, usando-a como medida da absorção prevista.",
      "O volume de líquido ingerido, usando-o como estimativa direta de adsorção.",
      "A adsorção da substância, a toxicidade esperada e o risco de aspiração."
    ],
    "a": 4,
    "rationales": [
      "Sintomas digestivos ajudam na avaliação, mas não demonstram que o carvão liga a substância envolvida.",
      "O tempo é relevante, porém uma exposição recente a substância não adsorvida ou com toxicidade baixa pode não se beneficiar.",
      "O vômito não quantifica absorção. Ele também pode elevar o risco de aspiração.",
      "O volume ingerido não indica afinidade da substância pelo carvão.",
      "Caracterizar o agente permite estimar se haverá adsorção clinicamente relevante. A decisão também considera tempo, absorção e segurança."
    ],
    "memory": "Selecione o carvão pelo agente, pelo contexto e pela segurança da via aérea.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/41906697/"
  },
  "ue-mastery-intox-16-v1": {
    "q": "Após exposição aguda única a paracetamol de liberação imediata, com horário bem estabelecido, a amostra colhida duas horas depois mostrou concentração detectável. Qual estratégia permite interpretar o resultado para estratificar o risco?",
    "o": [
      "Colher nova concentração a partir de quatro horas da exposição para aplicar o nomograma.",
      "Aplicar o nomograma à concentração de duas horas usando o horário real da coleta.",
      "Aplicar à concentração de duas horas o ponto de corte correspondente a quatro horas.",
      "Combinar a concentração de duas horas com transaminases iniciais para substituir o nomograma.",
      "Estimar a concentração de quatro horas pela concentração inicial e pelo peso corporal."
    ],
    "a": 0,
    "rationales": [
      "O nomograma para exposição aguda com horário conhecido usa amostra obtida a partir de quatro horas. A toxicologia orienta a conduta enquanto se investiga.",
      "O nomograma não foi validado para interpretar amostras obtidas antes de quatro horas.",
      "Uma coleta precoce pode anteceder a concentração máxima. Usar o ponto de corte de quatro horas não corrige essa limitação.",
      "Transaminases podem permanecer normais no início, inclusive quando uma concentração posterior indica risco.",
      "O peso não permite prever a evolução da concentração antes de a absorção estar suficientemente avançada."
    ],
    "memory": "Confirme o horário de exposição e de coleta antes de usar o nomograma.",
    "sourceUrl": "https://www.ontariopoisoncentre.ca/siteassets/pdfs/english/apap/rumack-matthew-nomogram_mpc.pdf#page=1"
  },
  "ue-mastery-intox-18-v1": {
    "q": "Um adulto com sintomas após possível exposição oral a medicamento é avaliado no pronto atendimento. A equipe já iniciou suporte e vai consultar o centro de informação toxicológica. Qual relato facilita mais a orientação inicial?",
    "o": [
      "Sintomas atuais, ECG, eletrólitos e resposta às primeiras medidas de suporte.",
      "Nome da substância, foto da embalagem e resultado do rastreio urinário.",
      "Substância e formulação, via, quantidade estimada, horário e condição clínica.",
      "Horário dos sintomas, antecedentes e lista completa de medicamentos habituais.",
      "Quantidade máxima possível, peso corporal e lista de exames ainda pendentes."
    ],
    "a": 2,
    "rationales": [
      "Esses dados descrevem a repercussão, mas sem caracterizar a exposição dificultam estimar toxicidade esperada e tempo de risco.",
      "A embalagem ajuda a identificar o agente, mas omite aspectos como horário, quantidade e estado clínico.",
      "Os dados descrevem a exposição, a janela temporal e o estado do paciente. Quando houver incerteza, comunique-a explicitamente.",
      "Antecedentes e medicamentos ajudam a contextualizar. A conduta inicial depende também do agente e das circunstâncias da exposição.",
      "Peso e quantidade ajudam, mas a estimativa não pode ser interpretada sem o agente, a formulação e o horário."
    ],
    "memory": "Descreva o agente, a exposição, o horário e o que está acontecendo com a pessoa.",
    "sourceUrl": "https://ciatox.saude.sc.gov.br/index.php/servicos/primeiros-socorros"
  },
  "ue-mastery-intox-19-v1": {
    "q": "Após intoxicação intencional, uma paciente recupera a consciência, tem sinais vitais estáveis e pede para sair imediatamente. Qual passo oferece o melhor critério para planejar a alta?",
    "o": [
      "Usar o retorno ao estado basal e um ECG normal como critério para encerrar a observação.",
      "Usar o término do antídoto e agendar avaliação psicossocial para depois da alta.",
      "Priorizar entrevista psicossocial e basear a liberação na ausência de ideação atual.",
      "Confirmar estabilidade após observação apropriada e combinar avaliação psicossocial e seguimento.",
      "Usar exames normais na admissão e checar apenas se a família pode acompanhá-la."
    ],
    "a": 3,
    "rationales": [
      "Melhora clínica e ECG sem alterações podem ser insuficientes diante de toxicidade tardia.",
      "O fim do antídoto não define segurança médica e não substitui a avaliação psicossocial antes da alta.",
      "A entrevista deve integrar contexto, necessidades e segurança, sem substituir a avaliação toxicológica.",
      "O plano requer considerar a janela de toxicidade, a avaliação psicossocial, medidas de segurança e seguimento pactuado.",
      "Exames iniciais normais e rede familiar disponível não excluem recorrência, toxicidade tardia ou necessidade de apoio."
    ],
    "memory": "A recuperação física e a segurança psicossocial precisam ser avaliadas antes da alta.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng225/chapter/recommendations"
  },
  "ue-mastery-tireoide-01-v1": {
    "q": "Paciente com provável tempestade tireotóxica tem taquicardia a 152/min, PA de 84/52 mmHg, edema pulmonar e extremidades frias. Qual estratégia reduz o risco ao decidir pelo betabloqueio?",
    "o": [
      "Administrar propranolol antes de avaliar a função ventricular, pela frequência muito elevada.",
      "Iniciar esmolol com alvo fixo de frequência antes de esclarecer o perfil hemodinâmico.",
      "Substituir o betabloqueador por diltiazem antes de avaliar a função ventricular.",
      "Tratar a hipoperfusão, avaliar a função ventricular e reconsiderar o betabloqueio sob monitorização.",
      "Adiar a definição do perfil de choque até conhecer a magnitude da elevação do T4 livre."
    ],
    "a": 3,
    "rationales": [
      "Propranolol reduz contratilidade e frequência. Em baixo débito, pode retirar um mecanismo compensatório e piorar a hipoperfusão.",
      "A duração curta do esmolol facilita ajuste quando indicado. O bloqueio ainda pode causar instabilidade importante quando já há choque.",
      "Diltiazem também tem efeito inotrópico negativo e pode agravar insuficiência cardíaca com disfunção sistólica.",
      "Frialdade e hipotensão com congestão sugerem baixo débito. Avaliação hemodinâmica e suporte têm prioridade antes de titular um fármaco que reduz a resposta cardíaca.",
      "A intensidade da elevação hormonal não distingue perfil de choque nem define se o paciente tolerará betabloqueio."
    ],
    "memory": "Congestão com hipoperfusão exige avaliar o débito antes do betabloqueio.",
    "sourceUrl": "https://www.jstage.jst.go.jp/article/endocrj/63/12/63_EJ16-0336/_article"
  },
  "ue-mastery-tireoide-14-v1": {
    "q": "Paciente com tempestade tireotóxica está em monitorização, com pulso de 138/min, perfusão preservada e sem sinais de insuficiência cardíaca descompensada. O que o betabloqueio busca controlar mais diretamente?",
    "o": [
      "A síntese de novos hormônios pela tireoide.",
      "A taquicardia e outras manifestações adrenérgicas.",
      "A liberação de hormônios já armazenados na tireoide.",
      "A recuperação do volume circulante perdido com febre.",
      "A inflamação sistêmica que acompanha o fator precipitante."
    ],
    "a": 1,
    "rationales": [
      "O bloqueio da síntese é ação das tionamidas. O betabloqueador tem outra função no esquema.",
      "O antagonismo beta-adrenérgico diminui manifestações como taquicardia e tremor, com ajuste conforme tolerância.",
      "O iodeto integra o esquema para inibir liberação hormonal. O efeito cronotrópico do betabloqueador é distinto.",
      "A reposição hídrica apropriada é medida de suporte e deve ser ajustada à condição circulatória.",
      "Identificar e tratar fatores precipitantes, como infecção, é uma frente paralela ao controle adrenérgico."
    ],
    "memory": "O betabloqueio trata hiperatividade adrenérgica como parte do esquema combinado.",
    "sourceUrl": "https://www.jstage.jst.go.jp/article/endocrj/63/12/63_EJ16-0336/_article"
  },
  "ue-mastery-tireoide-15-v1": {
    "q": "Paciente com doença de Graves e T4 livre elevado chega com pneumonia, febre, fibrilação atrial rápida e confusão. O escore de Burch–Wartofsky está elevado. Qual é a interpretação mais apropriada?",
    "o": [
      "Considerar o escore confirmação suficiente para atribuir a disfunção orgânica à tireotoxicose.",
      "Recalcular o escore sem pontuar febre ou confusão porque a pneumonia já foi identificada.",
      "Usar o escore como apoio e avaliar tempestade tireotóxica e sepse em paralelo.",
      "Interpretar a elevação como marcador de intensidade da alteração hormonal.",
      "Usar o escore para escolher entre tratar a infecção ou a descompensação tireoidiana."
    ],
    "a": 2,
    "rationales": [
      "Parte dos achados também pode ser explicada por sepse. A atribuição de disfunção orgânica requer julgamento clínico.",
      "A infecção pode desencadear tempestade. Excluir manifestações compartilhadas por regra pode subestimar o quadro.",
      "Os escores organizam a suspeita. Como infecção e tempestade podem coexistir, monitorização, investigação e condutas indicadas devem avançar em paralelo.",
      "O escore pondera manifestações clínicas e precipitantes. A pontuação não quantifica diretamente a concentração hormonal.",
      "O tratamento de um quadro não elimina a necessidade de avaliar o outro."
    ],
    "memory": "Um precipitante infeccioso pode coexistir com tempestade tireotóxica.",
    "sourceUrl": "https://www.jstage.jst.go.jp/article/endocrj/63/12/63_EJ16-0336/_article"
  },
  "ue-mastery-catastrofes-13-v1": {
    "q": "Em incidente com suspeita de contaminação, o perímetro inseguro ainda está sendo delimitado e novas ambulâncias chegam ao local. Qual decisão de comando tem prioridade?",
    "o": [
      "Organizar o estacionamento de ambulâncias dentro do perímetro para abreviar a retirada.",
      "Enviar vítimas diretamente a hospitais próximos e iniciar a descontaminação na chegada.",
      "Autorizar a entrada de equipes assistenciais após inspeção visual da área pelas próprias equipes.",
      "Manter equipes em área segura e organizar acesso controlado e fluxo de descontaminação.",
      "Distribuir as equipes entre rotas de acesso e transferir a coordenação a cada ambulância."
    ],
    "a": 3,
    "rationales": [
      "Posicionar ambulâncias em área insegura pode expor equipes e comprometer os meios de transporte.",
      "O transporte descoordenado pode transferir o risco para equipes e serviços receptores. O destino precisa estar ciente das condições da vítima.",
      "A entrada deve seguir decisão do comando e avaliação especializada do risco. Inspeção visual isolada não determina segurança.",
      "A resposta controla o acesso, mantém assistência fora de área insegura e coordena o manejo de vítimas com equipes habilitadas.",
      "A gestão do risco e do fluxo de vítimas exige coordenação comum entre resposta, transporte e destinos."
    ],
    "memory": "Segurança da cena e fluxo coordenado vêm antes da entrada de equipes assistenciais.",
    "sourceUrl": "https://chemm.hhs.gov/incident-primer/scope-hazard"
  },
  "ue-mastery-catastrofes-14-v1": {
    "q": "A primeira equipe confirma um incidente com múltiplas vítimas, mas ainda não tem uma contagem exata. Quais dados deve transmitir à central para mobilizar a resposta?",
    "o": [
      "Local e tipo do incidente, identificação das equipes presentes e nomes das vítimas já encontradas.",
      "Tipo de incidente, identificação das vítimas graves e destino previsto da primeira ambulância.",
      "Número estimado e lesões observadas, com detalhes do acesso após completar a triagem.",
      "Local, lesões prioritárias e relação nominal das equipes a destacar após assumir o atendimento.",
      "Local, tipo de incidente, riscos, acesso seguro, estimativa de vítimas e recursos necessários."
    ],
    "a": 4,
    "rationales": [
      "Uma lista nominal pode ser útil mais tarde. Avaliar riscos, acesso e escala ajuda a central a mobilizar recursos agora.",
      "O destino de um veículo não substitui a comunicação sobre necessidades e riscos da cena.",
      "Acesso seguro deve ser informado no início, quando conhecido, para orientar a chegada de equipes.",
      "Identificação de equipes não supre a estimativa da escala, os riscos e as condições de acesso.",
      "A informação inicial permite dimensionar a resposta e dirigir equipes por acesso seguro. A estimativa deve ser atualizada conforme a avaliação avança."
    ],
    "memory": "Acione com os dados disponíveis e atualize a central conforme a cena fica mais clara.",
    "sourceUrl": "https://www.jesip.org.uk/joint-doctrine/m-ethane/"
  },
  "ue-mastery-catastrofes-16-v1": {
    "q": "Após a avaliação inicial de um incidente com múltiplas vítimas, uma pessoa com trauma grave mantém ventilação e perfusão sob suporte e precisa de cirurgia indisponível no hospital mais próximo. Há um centro cirúrgico de referência alcançável dentro do tempo previsto pela rede. Qual encaminhamento é mais apropriado?",
    "o": [
      "Priorizar a unidade mais próxima para repetir a estabilização antes de definir a transferência.",
      "Regular destino capaz de oferecer a cirurgia, confirmando tempo, suporte e disponibilidade.",
      "Priorizar o hospital com mais leitos vagos, mesmo sem confirmar capacidade cirúrgica.",
      "Priorizar transporte imediato sem regulação e informar o destino depois da partida.",
      "Priorizar a confirmação diagnóstica por imagem em unidade intermediária antes de solicitar vaga."
    ],
    "a": 1,
    "rationales": [
      "A unidade mais próxima pode ser necessária quando o suporte no trajeto é insuficiente. Aqui, uma parada extra pode atrasar o tratamento definitivo.",
      "A regulação combina necessidade clínica, tempo e condições de transporte com a capacidade efetiva do hospital receptor.",
      "Leitos disponíveis não garantem acesso ao procedimento necessário dentro do prazo.",
      "Partir sem coordenação pode levar a serviço sem capacidade e prejudicar o fluxo das demais vítimas.",
      "A imagem prévia pode auxiliar situações específicas. Neste caso, a passagem intermediária atrasa o acesso a uma equipe capaz de reavaliar e operar."
    ],
    "memory": "O destino é definido pela necessidade clínica e pela capacidade da rede.",
    "sourceUrl": "https://www.gov.br/saude/pt-br/composicao/saes/samu-192/publicacoes/protocolo-de-suporte-avancado-de-vida-1.pdf#page=604"
  },
  "ue-mastery-catastrofes-19-v1": {
    "q": "Em um incidente com múltiplas vítimas, duas pessoas foram classificadas como imediatas e só há uma ambulância de suporte avançado disponível agora. Qual método deve orientar a prioridade de saída?",
    "o": [
      "Dar preferência à pessoa cuja classificação de prioridade foi registrada primeiro.",
      "Dar preferência à pessoa com maior gravidade, mesmo se o transporte não modificar o desfecho esperado.",
      "Dar preferência à pessoa cujo destino previsto é o mais perto da cena.",
      "Manter a ordem da triagem inicial e encaminhar a decisão somente após nova ambulância chegar.",
      "Reavaliar gravidade e benefício dependente do tempo, considerando suporte e destino com a regulação."
    ],
    "a": 4,
    "rationales": [
      "A ordem de registro não mede quem depende mais da saída imediata.",
      "A gravidade é central, mas a prioridade de um recurso escasso também considera o benefício esperado.",
      "Distância influencia tempo e segurança. Ela não substitui a comparação de necessidade clínica e benefício.",
      "As condições podem mudar entre triagem e transporte. A reavaliação deve ocorrer enquanto a regulação coordena os recursos.",
      "A decisão combina urgência, benefício provável de antecipar transporte, capacidade do destino e alternativas de manejo para ambas."
    ],
    "memory": "A categoria inicial orienta a fila. A reavaliação confirma quem mais se beneficia de sair agora.",
    "sourceUrl": "https://www.who.int/teams/integrated-health-services/clinical-services-and-systems/emergency-and-critical-care/mass-casualty-management"
  },
  "ue-mastery-catastrofes-20-v1": {
    "q": "Qual descrição distingue melhor a triagem primária do tratamento definitivo num incidente com múltiplas vítimas?",
    "o": [
      "Classificar rapidamente e realizar intervenções salvadoras breves previstas pelo protocolo.",
      "Completar o exame secundário de cada vítima antes de classificar a próxima.",
      "Definir o tratamento definitivo de cada lesão antes de classificar sua gravidade.",
      "Concluir os procedimentos de estabilização avançada antes de atribuir uma categoria.",
      "Organizar as categorias após reunir todos os diagnósticos na área de tratamento."
    ],
    "a": 0,
    "rationales": [
      "A finalidade é priorizar rapidamente. Medidas imediatas breves previstas pelo protocolo podem integrar essa etapa.",
      "O exame secundário detalhado é valioso depois da classificação inicial e conforme a disponibilidade de recursos.",
      "A categoria primária se apoia em sinais e ameaças imediatas. O diagnóstico completo pode vir em etapa posterior.",
      "A estabilização avançada pode consumir tempo e recursos. A triagem inicial usa intervenções breves que sejam apropriadas e viáveis.",
      "A equipe pode reclassificar na área de tratamento, mas esperar diagnósticos completos atrasa a divisão inicial de prioridades."
    ],
    "memory": "Triagem inicial classifica e admite intervenções salvadoras breves conforme o protocolo.",
    "sourceUrl": "https://chemm.hhs.gov/incident-primer/triage/salt-triage"
  },
  "ue-mastery-paliativos-05-v1": {
    "q": "Uma pessoa nos últimos dias de vida refere dispneia moderada e desconforto ao deitar. A SpO₂ é de 96% em ar ambiente. A meta pactuada é conforto e ainda não houve avaliação dos fatores que agravam o sintoma. Qual é a melhor abordagem inicial?",
    "o": [
      "Oferecer oxigênio por cânula como primeira medida e titular pela oximetria.",
      "Prescrever um ansiolítico como primeira medida e reavaliar a frequência respiratória.",
      "Iniciar suporte ventilatório não invasivo e ajustar o fluxo até cair o esforço.",
      "Programar investigação por imagem antes de iniciar medidas de alívio à beira do leito.",
      "Avaliar o sintoma, ajustar posição e fluxo de ar e buscar causas tratáveis conforme as metas."
    ],
    "a": 4,
    "rationales": [
      "A oxigenoterapia não é usada de rotina para dispneia com oxigenação preservada. Considere-a quando houver hipoxemia sintomática suspeita ou conhecida.",
      "Ansiedade pode contribuir, mas a escolha de fármacos depende da avaliação da dispneia e do objetivo de conforto.",
      "Ventilação não invasiva tem indicações específicas e pode gerar desconforto. Neste momento, há medidas simples de alívio a oferecer.",
      "Medidas de baixo ônus podem começar antes de qualquer exame. A investigação deve ter potencial de mudar a conduta e servir às metas.",
      "Posição e fluxo de ar podem aliviar o sintoma. A intensidade relatada orienta a avaliação, junto da busca de causas reversíveis cujo tratamento seja proporcional."
    ],
    "memory": "Trate a experiência de falta de ar e use a saturação como parte da avaliação.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-07-v1": {
    "q": "Uma pessoa com insuficiência cardíaca avançada tem dispneia e internações repetidas, apesar do tratamento cardiológico. Ela quer manter as medidas modificadoras da doença. Qual é a melhor justificativa para oferecer cuidados paliativos agora?",
    "o": [
      "A integração é indicada depois que houver decisão de interromper a terapia cardiológica.",
      "A carga de sintomas e as necessidades de apoio justificam cuidado integrado ao tratamento cardiológico.",
      "A integração é indicada depois de confirmar que a expectativa de vida se mede em poucos dias.",
      "A possibilidade de ajustar a medicação cardiológica orienta deixar a avaliação paliativa para a alta final.",
      "A decisão prévia sobre reanimação é o critério principal para encaminhar ao cuidado paliativo."
    ],
    "a": 1,
    "rationales": [
      "Cuidados paliativos podem ser oferecidos simultaneamente ao tratamento da doença.",
      "Alívio de sintomas, apoio ao paciente e à família e alinhamento das metas são úteis durante o curso de uma doença grave.",
      "Limitar o cuidado aos últimos dias perde a oportunidade de lidar com sofrimento relevante desde antes.",
      "Medidas modificadoras da doença e medidas de alívio podem ser integradas durante a internação e no seguimento.",
      "Preferências sobre reanimação são parte possível do planejamento. A indicação de cuidados paliativos se apoia nas necessidades da pessoa."
    ],
    "memory": "Cuidados paliativos podem acompanhar o tratamento modificador da doença.",
    "sourceUrl": "https://www.who.int/europe/news-room/fact-sheets/item/palliative-care"
  },
  "ue-mastery-paliativos-08-v1": {
    "q": "Paciente com doença avançada relata dor persistente e diz que permanecer lúcido para conversar com a família nas próximas horas é muito importante. Qual estratégia melhor incorpora os dois objetivos?",
    "o": [
      "Ajustar o analgésico com meta de dor zero e reavaliar a sonolência depois da visita.",
      "Adiar a próxima intervenção para dor até que a pessoa termine a conversa com a família.",
      "Pactuar um alívio aceitável e titular a analgesia reavaliando dor e nível de alerta.",
      "Manter a analgesia atual e orientar que a família organize a visita no horário de maior vigília.",
      "Escolher a intervenção mais rápida pela intensidade da dor e discutir o nível de alerta após a aplicação."
    ],
    "a": 2,
    "rationales": [
      "Uma meta de dor zero pode gerar carga inaceitável se comprometer a lucidez que a pessoa prioriza.",
      "Adiar sem discutir alternativas pode prolongar sofrimento mesmo quando há medidas compatíveis com permanecer alerta.",
      "A meta é definida com o paciente e pode guiar o tipo e o ritmo da intervenção. Dor e alerta devem ser reavaliados juntos.",
      "Ajustar o horário pode ajudar, mas não atende a dor persistente relatada nem explora alternativas para aliviá-la.",
      "Rapidez importa, porém discutir efeitos esperados antes da intervenção permite escolher com a pessoa."
    ],
    "memory": "O desfecho relevante pode combinar alívio da dor e lucidez.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-09-v1": {
    "q": "Após ajuste de um opioide, paciente com doença avançada passou de dor intensa para leve. Está despertável, ventila adequadamente e relata que a sonolência dificulta a interação que deseja manter. Qual conduta é mais apropriada?",
    "o": [
      "Manter a dose por causa do alívio e acrescentar nova avaliação após alguns dias.",
      "Suspender a analgesia de manutenção e aguardar retorno da dor para recomeçar.",
      "Solicitar um adjuvante para vigília e manter a dose atual antes de revisar a causa.",
      "Rever o esquema e outras causas de sonolência, pactuando ajuste e reavaliação com a pessoa.",
      "Manter a dose total e deslocar os horários antes de esclarecer quando a sonolência começou."
    ],
    "a": 3,
    "rationales": [
      "O alívio obtido é importante, mas a sonolência que limita uma atividade valorizada merece avaliação agora.",
      "A interrupção abrupta pode trazer retorno da dor. Ajuste, troca ou associação devem ser individualizados.",
      "Adicionar outro fármaco antes de investigar dose, interações e causas reversíveis pode aumentar a carga sem corrigir o problema.",
      "A reavaliação inclui dose, horário, outros sedativos, função orgânica e opções de alívio. A preferência da pessoa informa o próximo ajuste.",
      "Horários podem fazer parte da solução. Alterá-los sem investigar o padrão e a causa dificulta prever benefício e segurança."
    ],
    "memory": "Dor menor com sonolência indesejada exige reavaliar a proporção entre benefício e ônus.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-11-v1": {
    "q": "Pessoa em fim de vida tem dispneia e derrame pleural confirmado. A equipe considera uma punção com finalidade de alívio. A pessoa quer conforto e evita procedimentos que acrescentem desconforto sem benefício perceptível. Qual avaliação deve orientar a decisão?",
    "o": [
      "Comparar chance de alívio e tempo até o benefício com os riscos e as preferências da pessoa.",
      "Comparar o volume do derrame ao tamanho usado como referência para indicar punção.",
      "Comparar a melhora esperada na oximetria com a possibilidade de controle radiológico do derrame.",
      "Comparar a capacidade de drenar o derrame com a probabilidade de mantê-lo ausente na imagem.",
      "Comparar a presença do derrame e de secreções para decidir pelo achado mais fácil de tratar."
    ],
    "a": 0,
    "rationales": [
      "A reversibilidade é uma oportunidade. A decisão depende da probabilidade de aliviar o sintoma em tempo útil e da carga do procedimento para a pessoa.",
      "O volume ajuda a planejar a intervenção, mas não define quem terá alívio proporcional.",
      "Oxigenação e imagem podem informar aspectos da doença. O objetivo pactuado é aliviar o desconforto, que precisa ser avaliado diretamente.",
      "Redução radiológica não garante ganho percebido ou duração de benefício suficiente para justificar a carga.",
      "Facilidade técnica é uma informação de viabilidade. A indicação deve seguir benefício esperado, risco e preferências."
    ],
    "memory": "Considere procedimento pelo alívio provável e pelo ônus para aquela pessoa.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-12-v1": {
    "q": "Uma pessoa em fim de vida deteriorou nas últimas horas. A família pergunta se ela vai morrer naquela noite para decidir quando chamar parentes. A equipe considera a morte próxima, com horário imprevisível. Qual resposta é mais apropriada?",
    "o": [
      "Informar que a evolução é variável e sugerir aguardar um sinal clínico mais conclusivo para avisar os parentes.",
      "Explicar que a morte pode estar próxima, reconhecer a incerteza e combinar como apoiar e atualizar a família.",
      "Indicar o horário mais provável com base no ritmo recente da deterioração para facilitar os deslocamentos.",
      "Explicar os sinais fisiológicos observados e deixar a estimativa para a equipe do próximo plantão.",
      "Confirmar que a equipe avisará se houver uma mudança e evitar falar do que já é possível antecipar."
    ],
    "a": 1,
    "rationales": [
      "A variabilidade é real, mas a família pode precisar agir agora com a informação disponível e apoio da equipe.",
      "O relato inclui o que se sabe, o limite da previsão e um plano para acompanhar a situação. Isso ajuda a família a tomar decisões práticas.",
      "Uma hora específica sugere precisão maior que a sustentada pelo quadro e pode orientar decisões inadequadamente.",
      "Os sinais podem fundamentar a explicação. A conversa ganha sentido quando são traduzidos para a situação da pessoa.",
      "Combinar atualizações é útil, mas omitir a proximidade possível da morte limita o planejamento da família."
    ],
    "memory": "A honestidade sobre a incerteza pode ajudar a família a se organizar.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-13-v1": {
    "q": "Uma paciente lúcida e seu acompanhante aceitaram conversar sobre a progressão da doença. A paciente ainda não disse o que entendeu nem quanto deseja saber. Qual pergunta abre melhor a explicação do prognóstico?",
    "o": [
      "Quais procedimentos você escolheria se precisar voltar ao hospital?",
      "Quais explicações os outros médicos já deram ao seu acompanhante?",
      "O que você entende sobre como a doença está agora e quanto gostaria de saber hoje?",
      "Você prefere que eu apresente primeiro os resultados dos exames ou as taxas de sobrevida?",
      "Com qual familiar você quer que eu combine o que será explicado sobre o prognóstico?"
    ],
    "a": 2,
    "rationales": [
      "A participação em decisões terapêuticas depende de informação compartilhada. A pergunta antecipa escolhas antes de conhecer o entendimento da paciente.",
      "O relato do acompanhante pode complementar, mas a conversa deve partir da compreensão e das preferências da paciente.",
      "A pergunta identifica a compreensão atual e permite calibrar detalhes e ritmo. A paciente pode indicar o que gostaria de compartilhar com o acompanhante.",
      "Escolher a ordem dos dados não esclarece quanto a paciente deseja saber nem o que já compreende da situação.",
      "Familiares podem contribuir conforme preferência da paciente. Ela pode indicar diretamente o que deseja ouvir."
    ],
    "memory": "Comece pelo que a pessoa compreende e pelo que deseja saber agora.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-14-v1": {
    "q": "A equipe pactuou metas e limites de intervenções com um paciente e sua pessoa de referência. Qual registro dá maior continuidade no plantão seguinte?",
    "o": [
      "Diagnóstico, prognóstico, escala funcional e plano farmacológico para a próxima avaliação.",
      "Objetivo geral de conforto, nome do acompanhante e lista de medicamentos em uso.",
      "Descrição da reunião, nomes dos presentes e orientações gerais para procurar a equipe.",
      "Preferências, participantes, decisões específicas sobre intervenções e situações que pedem revisão.",
      "Intervenções do plantão, previsão de alta e contato do profissional que iniciou a conversa."
    ],
    "a": 3,
    "rationales": [
      "Dados clínicos orientam manejo, mas não dizem quais intervenções foram pactuadas ou em que condições mudam.",
      "Uma meta de conforto precisa ser traduzida em decisões de cuidado e em um plano acessível para situações previsíveis.",
      "Registrar quem participou é importante. A continuidade depende do conteúdo das decisões e de como serão revistas.",
      "Documentar a preferência e as decisões aplicáveis permite que a próxima equipe as use e confirme se o contexto mudou.",
      "Medidas anteriores e contatos ajudam, mas não substituem o registro das preferências e do plano acordado."
    ],
    "memory": "Metas registradas precisam orientar decisões concretas no próximo atendimento.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-15-v1": {
    "q": "Pessoa com ordem documentada de não realizar reanimação cardiopulmonar apresenta sudorese, tremor e glicemia de 48 mg/dL. Está com pulso, consciente e deglute com segurança. O plano não traz limite para tratar causas reversíveis. Qual interpretação deve guiar a equipe?",
    "o": [
      "Adiar a correção até revisar a ordem, pois ela restringe tratamento imediato antes de uma parada.",
      "Oferecer medidas de conforto e aguardar melhora espontânea para respeitar a ordem existente.",
      "Solicitar nova autorização formal para glicose, pois ela substituiria temporariamente a ordem.",
      "Suspender a ordem de não reanimar antes de iniciar o tratamento da causa reversível.",
      "Tratar a hipoglicemia de modo proporcional e manter a ordem no escopo da reanimação."
    ],
    "a": 4,
    "rationales": [
      "A ordem diz respeito à reanimação se ocorrer parada. Sua revisão não é pré-requisito para corrigir hipoglicemia com pulso.",
      "Corrigir uma causa reversível pode aliviar sofrimento e é compatível com o plano descrito.",
      "Tratar hipoglicemia antes de parada não altera automaticamente a decisão sobre futura reanimação.",
      "A ordem pode permanecer válida enquanto se oferecem tratamentos indicados antes de parada.",
      "Com pulso e deglutição segura, a equipe pode corrigir prontamente a hipoglicemia de acordo com o plano e reavaliar a resposta."
    ],
    "memory": "Uma ordem de não reanimar não define sozinha o manejo de uma pessoa com pulso.",
    "sourceUrl": "https://www.resus.org.uk/professional-library/faqs/faqs-decision-making-cpr"
  },
  "ue-mastery-sca-16-v1": {
    "q": "Homem com dor torácica súbita irradiada ao dorso tem diferença de pressão entre os braços e pulso radial reduzido à esquerda. Durante a investigação urgente de síndrome aórtica aguda, desenvolve elevação de ST em derivações inferiores. Qual hipótese integra os achados?",
    "o": [
      "Ruptura de placa com hipoperfusão sistêmica, explicando a assimetria dos pulsos.",
      "Hipertensão com isquemia por demanda, explicando as alterações vasculares segmentares.",
      "Embolia pulmonar com sobrecarga direita, provocando a diferença de pressão nos braços.",
      "Má perfusão coronariana por dissecção proximal envolvendo o óstio da coronária.",
      "Pericardite com inflamação miocárdica inferior, explicando o déficit radial unilateral."
    ],
    "a": 3,
    "rationales": [
      "A hipoperfusão sistêmica pode reduzir pulsos, mas não explica bem o déficit unilateral e a dor irradiada ao dorso. O novo supra também pode resultar de má perfusão coronariana por dissecção.",
      "Demanda aumentada pode causar isquemia. A combinação de início abrupto, dor dorsal e assimetria de pulso pede investigação aórtica, mesmo se houver hipertensão.",
      "TEP pode causar dor e alterações no ECG. A diferença de pulsos e pressão entre os braços torna a síndrome aórtica uma hipótese que integra melhor o caso.",
      "Uma dissecção que atinge a raiz da aorta pode comprometer um óstio coronariano e causar isquemia territorial. O supra não afasta a urgência do diagnóstico aórtico.",
      "Miopericardite pode alterar o ST, mas não unifica o déficit radial e a dor súbita para o dorso."
    ],
    "memory": "Isquemia territorial pode ser consequência de dissecção proximal. Sinais aórticos mantêm a indicação de investigação urgente.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2022.08.004"
  },
  "ue-mastery-hipertensiva-04-v1": {
    "q": "Adulto com PA 230/128 mmHg desenvolve ortopneia e hipoxemia em minutos. Não ganhou peso recentemente. Qual mecanismo explica o edema pulmonar apesar da ausência de sobrecarga hídrica evidente?",
    "o": [
      "Elevação da pós-carga e redistribuição vascular, com aumento abrupto da pressão capilar pulmonar.",
      "Expansão lenta do volume por retenção renal, com depleção intravascular no início do quadro.",
      "Aumento da permeabilidade por inflamação pulmonar, com pressão de enchimento preservada.",
      "Falência isolada do ventrículo direito, com pressão venosa sistêmica elevada e pressão pulmonar baixa.",
      "Queda da pós-carga esquerda com redução da pressão capilar durante retenção de líquido."
    ],
    "a": 0,
    "rationales": [
      "Na apresentação hipertensiva, a elevação súbita da pós-carga e das pressões de enchimento pode causar congestão antes de haver aumento relevante da água corporal total.",
      "Retenção renal pode causar congestão progressiva, geralmente com ganho ponderal. O intervalo de minutos favorece redistribuição e mudança abrupta de pressões.",
      "Esse mecanismo é possível em edema não cardiogênico. O início associado à pressão muito elevada favorece o mecanismo hidrostático hipertensivo.",
      "Insuficiência direita isolada tende a congestionar a circulação sistêmica. O edema alveolar hidrostático é explicado pela elevação de pressão capilar pulmonar.",
      "Uma pressão capilar menor reduz a força de filtração hidrostática. Neste contexto, a pressão de enchimento aumenta sob a carga hipertensiva."
    ],
    "memory": "Elevação súbita da pós-carga e redistribuição de volume podem elevar rapidamente a pressão de enchimento e causar edema pulmonar.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/34447992/"
  },
  "ue-mastery-hipertensiva-05-v1": {
    "q": "Dois adultos têm PA 215/115 mmHg. O primeiro tem provável dissecção aórtica aguda. O segundo tem AVC isquêmico com avaliação para trombólise IV. Qual comparação orienta a redução inicial da pressão arterial?",
    "o": [
      "Aplicar nos dois a mesma meta percentual de redução, pois os valores iniciais coincidem.",
      "Reduzir o impulso aórtico na dissecção e atingir o limiar de segurança para trombólise no AVC.",
      "Permitir PA elevada na dissecção e reduzir rapidamente a pressão no AVC até nível ambulatorial.",
      "Aplicar o limiar de trombólise aos dois e adiar medidas sobre a frequência no caso aórtico.",
      "Reduzir a PA do AVC somente após a trombólise e usar vasodilatação isolada na dissecção."
    ],
    "a": 1,
    "rationales": [
      "Metas genéricas ficam em segundo plano quando o diagnóstico tem um alvo específico. No AVC candidato à trombólise, o limiar de segurança é próprio.",
      "Dissecção demanda terapia anti-impulso rápida e titulação para preservar a perfusão. No AVC elegível para trombólise IV, reduza a PA para abaixo de 185/110 mmHg antes do tratamento, conforme AHA/ASA 2026.",
      "Na dissecção, PA e frequência elevadas aumentam o estresse aórtico. No AVC, normalizar agressivamente a pressão pode reduzir perfusão cerebral.",
      "O limiar de trombólise é específico de AVC. Controle de frequência quando tolerado faz parte da terapia anti-impulso, junto com o ajuste da pressão.",
      "A pressão precisa atender ao limiar antes da trombólise. Na dissecção, vasodilatação sem controle inicial do impulso pode provocar taquicardia reflexa."
    ],
    "memory": "Na dissecção, reduza rapidamente o estresse da aorta preservando perfusão. No AVC, use os limiares próprios da reperfusão.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2025.05.007"
  },
  "ue-mastery-hipertensiva-09-v1": {
    "q": "Adulto chega com PA 210/115 mmHg, cefaleia, alteração visual e confusão de início recente. Não há história de sintomas semelhantes. Que investigação deve avançar enquanto é mantida a monitorização?",
    "o": [
      "Pesquisar lesão neurológica aguda com exame dirigido, glicemia e neuroimagem conforme a suspeita.",
      "Priorizar investigação ambulatorial de hipertensão secundária ao término da observação inicial.",
      "Concentrar a investigação em retinopatia e usar o fundo de olho para excluir lesão cerebral.",
      "Confirmar a queda da pressão após analgesia antes de considerar neuroimagem.",
      "Atribuir a alteração mental à encefalopatia pela pressão e reservar exames para sintomas persistentes."
    ],
    "a": 0,
    "rationales": [
      "Confusão e alteração visual podem refletir encefalopatia hipertensiva, AVC ou outro diagnóstico. Exame, glicemia e imagem em tempo oportuno ajudam a definir o manejo.",
      "O estudo de causas de hipertensão pode ser pertinente depois. A mudança neurológica exige investigação aguda e ambiente monitorado.",
      "Fundo de olho pode ajudar a caracterizar lesão hipertensiva. Um exame ocular não exclui AVC ou encefalopatia.",
      "Dor pode elevar a pressão, mas a resposta à analgesia não explica com segurança uma confusão nova. Isso não deve atrasar avaliação neurológica.",
      "Encefalopatia hipertensiva é uma hipótese, não um diagnóstico definido pelo valor da pressão. Hemorragia, isquemia e imitadores precisam de avaliação precoce."
    ],
    "memory": "Hipertensão com alteração neurológica nova exige avaliar lesão aguda e causas concorrentes antes de definir metas.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2025.05.007"
  },
  "ue-mastery-hipertensiva-10-v1": {
    "q": "Pessoa com PA 224/122 mmHg, oligúria e creatinina de 1,2 para 2,5 mg/dL em três dias chega à emergência. O valor anterior está documentado. Qual interpretação orienta a avaliação inicial?",
    "o": [
      "Classificar como doença renal crônica descompensada até obter uma nova medida de creatinina.",
      "Investigar lesão renal aguda como potencial lesão de órgão-alvo e buscar causas concorrentes.",
      "Atribuir a lesão renal à hipertensão e restringir a avaliação à resposta da pressão ao tratamento.",
      "Usar a taxa de filtração estimada atual para classificar a alteração como nefropatia crônica.",
      "Tratar como hipertensão grave sem lesão aguda até surgirem sintomas extrarrenais."
    ],
    "a": 1,
    "rationales": [
      "A elevação rápida documentada e a oligúria já indicam componente agudo, mesmo se houver nefropatia prévia.",
      "A trajetória sustenta lesão aguda. Na hipertensão grave pode haver lesão renal de órgão-alvo, mas também devem ser avaliadas causas renais e obstrutivas, exposições e volemia.",
      "Hipertensão pode causar ou acompanhar a lesão renal. Avaliação de urina, volume, fármacos e obstrução pode distinguir condições que exigem cuidados diferentes.",
      "A estimativa convencional pressupõe creatinina relativamente estável. Durante uma rápida elevação, o valor isolado não estabelece estágio crônico.",
      "Lesão renal aguda pode ser o único órgão-alvo inicialmente identificado. Não é preciso haver cefaleia, dor torácica ou outro sintoma para investigar emergência."
    ],
    "memory": "A tendência da creatinina e da diurese indica caráter agudo. Estabeleça causas e a relação da lesão com a hipertensão.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2025.05.007"
  },
  "ue-mastery-hipertensiva-11-v1": {
    "q": "Hipertenso crônico tem queda rápida da PA após tratamento e logo desenvolve piora do sensório e extremidades frias. Qual mecanismo ajuda a explicar a deterioração apesar de a pressão atingir valores usuais de consultório?",
    "o": [
      "Adaptação a pressões mais baixas, com excesso de fluxo cerebral quando a PA se normaliza.",
      "Aumento da pós-carga sistêmica após a redução da PA, com menor ejeção ventricular.",
      "Deslocamento da faixa autorregulatória, com hipoperfusão após cair abaixo do limite individual.",
      "Inibição renal da vasopressina com piora imediata da perfusão cerebral por diurese.",
      "Falha do barorreflexo decorrente de edema vascular, com redução do fluxo apesar da PA estável."
    ],
    "a": 2,
    "rationales": [
      "Na hipertensão crônica a faixa de autorregulação pode deslocar-se em direção a pressões maiores, e a queda abrupta favorece baixo fluxo.",
      "A elevação da pós-carga não é o mecanismo esperado pela redução da pressão. A cronologia e os sinais de baixo fluxo sustentam investigar hipoperfusão após a queda.",
      "A adaptação a pressão elevada pode deslocar a autorregulação para pressões mais altas. Uma meta de consultório não é necessariamente bem tolerada em transição aguda.",
      "Alterações renais e de volume podem influenciar a pressão. A piora logo após uma queda abrupta é explicada mais diretamente pela perda da pressão de perfusão.",
      "O caso documenta queda de pressão, não estabilidade. A autorregulação regional explica por que órgãos podem perder fluxo apesar de uma PA aparentemente aceitável."
    ],
    "memory": "Na hipertensão crônica, uma queda abrupta pode ultrapassar o limite inferior de autorregulação e comprometer perfusão.",
    "sourceUrl": "https://www.jacc.org/doi/10.1016/j.jacc.2025.05.007"
  },
  "ue-mastery-hipertensiva-13-v1": {
    "q": "Adulto com edema agudo de pulmão tem ortopneia, turgência jugular, edema de pernas e ganho de três quilos na semana. Qual conjunto sustenta mais diretamente o uso de diurético de alça neste caso?",
    "o": [
      "Hipoxemia e taquipneia por maior trabalho respiratório durante a apresentação.",
      "PA elevada e início súbito, sugerindo aumento de pós-carga ventricular esquerda.",
      "Linhas B difusas e dispneia sem outros dados sobre volemia.",
      "Melhora com pressão positiva e queda do esforço inspiratório nos primeiros minutos.",
      "Turgência jugular, edema periférico e ganho de peso, sugerindo excesso de volume."
    ],
    "a": 4,
    "rationales": [
      "Esses dados apoiam avaliação imediata de oxigenação e suporte ventilatório. Eles não distinguem excesso de volume de redistribuição isolada.",
      "Pós-carga alta pode apontar para vasodilatação titulada no contexto apropriado. Não é suficiente, sozinha, para demonstrar hipervolemia.",
      "Linhas B podem apoiar congestão, mas não medem diretamente volume intravascular nem distinguem todas as causas de dispneia.",
      "A resposta à ventilação pode refletir recrutamento e menor esforço, sem depender de remoção de sódio ou água.",
      "Os sinais convergem para congestão e acúmulo de líquido, sustentando diurético de alça com monitorização. Suporte ventilatório ou vasodilatador pode ser necessário em paralelo."
    ],
    "memory": "Quando há congestão por excesso de volume, diurético de alça ajuda na descongestão. Avalie perfusão, eletrólitos e função renal.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/34447992/"
  },
  "ue-mastery-hipertensiva-16-v1": {
    "q": "Qual alteração explica diretamente o edema pulmonar cardiogênico hidrostático quando sobe a pressão de enchimento do ventrículo esquerdo?",
    "o": [
      "Redução da pressão venosa pulmonar por maior drenagem para o átrio esquerdo.",
      "Aumento primário da permeabilidade capilar por inflamação do endotélio.",
      "Elevação da pressão capilar pulmonar pela transmissão retrógrada da pressão.",
      "Queda da pressão capilar pulmonar por redução da pré-carga direita.",
      "Queda primária da pressão oncótica plasmática por redução de albumina."
    ],
    "a": 2,
    "rationales": [
      "A queda da pressão venosa pulmonar tende a reduzir a pressão capilar e a filtração hidrostática.",
      "É um mecanismo de edema não cardiogênico. No edema hidrostático, a pressão elevada é a força inicial predominante.",
      "A pressão elevada do lado esquerdo é transmitida às veias e aos capilares pulmonares. A força hidrostática aumenta a saída de líquido.",
      "A menor pré-carga direita pode alterar o fluxo pulmonar, mas não é a elevação hidrostática responsável pelo edema.",
      "Pressão oncótica baixa pode contribuir para edema. A hipótese não explica o efeito hemodinâmico direto de maior pressão de enchimento esquerda."
    ],
    "memory": "A elevação da pressão capilar pulmonar aumenta a filtração de líquido para interstício e alvéolos.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/34447992/"
  },
  "ue-mastery-acidobase-02-v1": {
    "q": "Na 140, Cl 109 e HCO₃⁻ 17 mEq/L. A albumina é 2 g/dL e o AG medido sem potássio é 14 mEq/L. Use referência local de 8–12 mEq/L e albumina de 4 g/dL. Qual interpretação resulta da correção da albumina?",
    "o": [
      "AG corrigido de cerca de 19 mEq/L, com elevação maior que a sugerida pelo valor medido.",
      "AG corrigido de cerca de 9 mEq/L, dentro da faixa de referência do laboratório.",
      "AG corrigido de cerca de 14 mEq/L, com elevação igual à do valor medido.",
      "AG corrigido de cerca de 16,5 mEq/L, após ajuste de um único incremento.",
      "AG corrigido de cerca de 24 mEq/L, somando a contribuição da albumina de referência."
    ],
    "a": 0,
    "rationales": [
      "A albumina está 2 g/dL abaixo da referência. Some aproximadamente 2 × 2,5 = 5 mEq/L ao AG medido de 14.",
      "Esse cálculo subtrai os 5 mEq/L. Na hipoalbuminemia, a correção deve ser adicionada porque a albumina baixa reduz o AG medido.",
      "Esse é o AG sem ajuste, que já está elevado. A contribuição negativa da hipoalbuminemia oculta parte da elevação.",
      "Somar 2,5 corrige déficit de 1 g/dL, mas o déficit informado é de 2 g/dL. A estimativa aproximada é 19 mEq/L.",
      "O ajuste usa a diferença entre a albumina normal e a medida, e não toda a contribuição teórica a 4 g/dL."
    ],
    "memory": "Albumina baixa reduz o AG observado. Some aproximadamente 2,5 mEq/L por g/dL de albumina abaixo de 4.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/9824071/"
  },
  "ue-mastery-acidobase-03-v1": {
    "q": "Paciente com diabetes apresenta vômitos repetidos, glicose 310 mg/dL, beta-hidroxibutirato 5,0 mmol/L e pH 7,38. Qual abordagem interpreta melhor um pH próximo do normal nessa apresentação?",
    "o": [
      "Classificar a cetose como simples perda alimentar pelo pH quase normal e seguir o pH isolado.",
      "Calcular o AG e comparar bicarbonato e PaCO₂ para pesquisar distúrbios concomitantes.",
      "Usar PaCO₂ para classificar o componente respiratório sem considerar bicarbonato ou AG.",
      "Classificar o quadro como alcalose de vômitos com base apenas no cloreto urinário.",
      "Acompanhar a cetonemia e diagnosticar acidose metabólica apenas se o pH ficar abaixo de 7,20."
    ],
    "a": 1,
    "rationales": [
      "Cetose com hiperglicemia importante pede avaliação metabólica completa. Um pH quase normal pode resultar de alterações em sentidos opostos.",
      "Vômitos podem causar alcalose metabólica que atenue a acidemia da cetose. Eletrólitos e compensação esperada ajudam a identificar a combinação.",
      "PaCO₂ ajuda na leitura quando relacionada ao distúrbio primário. A medida isolada não caracteriza componentes metabólicos coexistentes.",
      "Cloreto urinário pode apoiar a classificação de alcalose, mas não avalia a contribuição metabólica da cetonemia.",
      "Não existe esse limiar de pH para pesquisar acidose com gap elevado. A mistura de processos pode manter o pH perto do normal."
    ],
    "memory": "A alcalose dos vômitos pode atenuar a acidemia da cetose. Calcule gap e confira eletrólitos e compensação mesmo com pH quase normal.",
    "sourceUrl": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/acid-base-regulation-and-disorders/acid-base-disorders"
  },
  "ue-mastery-acidobase-11-v1": {
    "q": "Acidose metabólica já foi documentada. O bicarbonato é 14 mEq/L e a PaCO₂ medida é 21 mmHg. Qual leitura da fórmula de Winter é adequada?",
    "o": [
      "Compensação apropriada porque a PaCO₂ medida fica abaixo da faixa de referência geral.",
      "Acidose respiratória associada porque a PaCO₂ está abaixo da compensação esperada.",
      "Compensação apropriada porque a PaCO₂ prevista coincide com o valor medido de 21.",
      "Distúrbio respiratório indefinido porque o bicarbonato está abaixo da faixa habitual.",
      "Alcalose respiratória associada porque a PaCO₂ mede menos que a compensação esperada."
    ],
    "a": 4,
    "rationales": [
      "PaCO₂ baixa pode compensar acidose, mas deve ser comparada à faixa calculada pelo bicarbonato, não à faixa de pessoas sem acidose.",
      "Acidose respiratória adicional elevaria a PaCO₂ em relação ao valor previsto, em vez de reduzi-la.",
      "Winter inclui o termo +8. Para HCO₃⁻ de 14, 1,5 × 14 + 8 = 29 mmHg, com margem de ±2.",
      "A fórmula usa justamente o bicarbonato baixo para estimar compensação quando há acidose metabólica.",
      "A faixa esperada é 27–31 mmHg. A PaCO₂ de 21 mostra redução adicional de CO₂, compatível com alcalose respiratória."
    ],
    "memory": "Na acidose metabólica, PaCO₂ abaixo da compensação de Winter indica alcalose respiratória associada.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/6016545/"
  },
  "ue-mastery-acidobase-16-v1": {
    "q": "Após grande volume de salina 0,9%, paciente tem pH 7,30, PaCO₂ 32 mmHg, HCO₃⁻ 15, Na 140 e Cl 115 mEq/L. Albumina normal e lactato sem elevação. Qual componente metabólico deve ser considerado?",
    "o": [
      "Acidose de ânion gap elevado por acúmulo de lactato durante a reposição.",
      "Alcalose metabólica por aumento do bicarbonato após expansão com solução isotônica.",
      "Acidose de ânion gap elevado por acúmulo de cetonas atribuído ao jejum.",
      "Acidose respiratória primária com queda secundária da concentração de bicarbonato.",
      "Acidose metabólica hiperclorêmica de ânion gap normal, favorecida pela carga de cloreto."
    ],
    "a": 4,
    "rationales": [
      "O AG sem K é 10 mEq/L e o lactato não está elevado. Esses achados não apoiam acúmulo de lactato como explicação principal.",
      "O bicarbonato está reduzido e há acidemia. O efeito da carga relativa de cloreto é em sentido oposto.",
      "Jejum pode produzir cetonas, mas o perfil informado não demonstra AG elevado nem dados que sustentem cetose como mecanismo principal.",
      "A PaCO₂ não está elevada. Na acidose respiratória, a compensação tenderia a elevar bicarbonato, e não reduzi-lo.",
      "O AG calculado é 140 − 115 − 15 = 10 mEq/L. Bicarbonato baixo com cloreto elevado após salina sustenta contribuição hiperclorêmica."
    ],
    "memory": "Carga relativa de cloreto pode reduzir o bicarbonato com AG normal. Calcule o gap e procure outras causas se o contexto exigir.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4377741/"
  },
  "ue-mastery-acidobase-17-v1": {
    "q": "Após sedativo, paciente hipoventila e a PaCO₂ sobe em poucos minutos. Ao comparar com alguém que tem elevação de PaCO₂ semelhante há vários dias, qual diferença no bicarbonato é esperada?",
    "o": [
      "O bicarbonato costuma elevar-se menos na fase aguda do que na crônica.",
      "O bicarbonato costuma elevar-se mais na fase aguda do que na crônica.",
      "O bicarbonato costuma cair na fase aguda e retornar ao basal durante a crônica.",
      "O bicarbonato tende a subir na mesma proporção nas duas, se a PaCO₂ for semelhante.",
      "O bicarbonato tende a ficar no basal após vários dias, apesar de persistir hipercapnia."
    ],
    "a": 0,
    "rationales": [
      "Na fase aguda domina tamponamento imediato, com elevação modesta de bicarbonato. Na crônica, os rins aumentam a excreção de ácido e retêm mais bicarbonato.",
      "A adaptação renal mais extensa se desenvolve ao longo do tempo. É a fase crônica que tende a ter bicarbonato mais elevado para a mesma PaCO₂.",
      "Na retenção de CO₂, a resposta esperada sobe discretamente de início e pode subir mais com a adaptação renal. Queda sugere outro componente.",
      "Há diferenças de tempo e mecanismo da compensação. PaCO₂ semelhante não implica bicarbonato igual nas apresentações aguda e crônica.",
      "Após vários dias, a adaptação renal tende a elevar o bicarbonato, atenuando a acidemia sem corrigir a causa ventilatória."
    ],
    "memory": "Para elevações semelhantes de PaCO₂, o bicarbonato sobe menos na fase aguda. A resposta renal plena leva dias.",
    "sourceUrl": "https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/acid-base-regulation-and-disorders/acid-base-disorders"
  },
  "ue-mastery-eletrolitos-20-v1": {
    "q": "Qual cenário apresenta a indicação mais forte de avaliar hemodiálise urgente para remover potássio?",
    "o": [
      "K de 6,9 mmol/L confirmado após medidas temporárias em paciente com anúria.",
      "K de 6,3 mmol/L na primeira amostra hemolisada, com nova coleta em andamento.",
      "K de 5,7 mmol/L em declínio após tratamento de uma causa reversível, com diurese mantida.",
      "K de 5,2 mmol/L com hipoglicemia sintomática após insulina para hipercalemia.",
      "K de 5,5 mmol/L e ondas T altas em traçado idêntico ao ECG basal."
    ],
    "a": 0,
    "rationales": [
      "Hipercalemia grave persistente e ausência de eliminação renal efetiva sustentam avaliação urgente de diálise, junto ao manejo imediato do risco cardíaco.",
      "A hemólise pode simular hipercalemia. Confirme prontamente e avalie ECG e gravidade em paralelo antes de concluir que há indicação dialítica.",
      "Esse cenário exige acompanhamento. A tendência com diurese e causa reversível não representa a mesma necessidade de eliminação extracorpórea urgente.",
      "Corrija a hipoglicemia e acompanhe K porque o efeito da insulina é temporário. A hipoglicemia, por si só, não indica hemodiálise.",
      "O traçado deve ser interpretado com clínica e evolução do K. Ondas T basais sem hipercalemia grave persistente não têm a mesma indicação de remoção urgente."
    ],
    "memory": "Cálcio protege o miocárdio e insulina redistribui potássio. Hipercalemia grave persistente pode exigir remoção extracorpórea.",
    "sourceUrl": "https://guidelines.ukkidney.org/hyperkalaemia/6-summary-of-clinical-practice-guideline-for-hyperkalaemia/6-2-section-ii-hospital/"
  },
  "ue-mastery-glicemia-20-v1": {
    "q": "Adulto em tratamento de estado hiperglicêmico hiperosmolar está com perfusão inicial restabelecida, mas mantém afasia e hemiparesia novas. Qual é a conduta mais apropriada enquanto prossegue o tratamento metabólico?",
    "o": [
      "Atribuir o déficit à hiperosmolalidade e reavaliar após normalização da glicose.",
      "Acompanhar a osmolaridade seriada e adiar neuroimagem até atingir a meta metabólica.",
      "Acionar avaliação neurológica urgente, considerando AVC, sem interromper o suporte do EHH.",
      "Obter cetonemia de controle e usar o resultado para decidir se o exame neurológico é confiável.",
      "Priorizar investigação eletroencefalográfica e adiar a avaliação vascular até excluir crise epiléptica."
    ],
    "a": 2,
    "rationales": [
      "EHH pode afetar o exame neurológico, mas não torna seguro adiar investigação de um déficit focal novo. AVC pode coexistir ou precipitar o quadro.",
      "Osmolaridade orienta o tratamento do EHH. Aguardar sua normalização pode atrasar o diagnóstico de uma condição neurológica tempo-dependente.",
      "Afasia e hemiparesia novas pedem investigação urgente de AVC ou outra causa focal. Estabeleça o último horário sem déficit e avalie neuroimagem em paralelo ao suporte metabólico.",
      "Cetonemia ajuda a identificar sobreposição com cetoacidose. Ela não explica ou exclui lesão neurológica focal.",
      "Crise e déficit pós-ictal entram no diferencial. Isso não dispensa avaliação imediata de AVC, especialmente se os déficits são novos."
    ],
    "memory": "Hiperosmolalidade pode produzir manifestações neurológicas. Déficit focal novo exige avaliação de AVC e de outras causas em paralelo.",
    "sourceUrl": "https://www.ahajournals.org/doi/10.1161/STR.0000000000000513"
  },
  "ue-mastery-intox-20-v1": {
    "q": "Pessoa com intoxicação por antidepressivo tricíclico, QRS largo e hipotensão recebe bicarbonato IV. O QRS estreita parcialmente e a perfusão melhora. Quais parâmetros devem guiar a titulação e a avaliação de segurança?",
    "o": [
      "pH e bicarbonato isolados, mantendo a infusão mesmo após normalização do QRS e da perfusão.",
      "QRS e frequência cardíaca isolados, reservando eletrólitos para reaparecimento de arritmia.",
      "Pressão e concentração sérica do tricíclico, com ECG apenas ao final da infusão.",
      "Gasometria e lactato, usando melhora metabólica para interromper a monitorização do ECG.",
      "ECG, perfusão, pH e eletrólitos seriados, com reavaliação da necessidade de bicarbonato."
    ],
    "a": 4,
    "rationales": [
      "A resposta elétrica e hemodinâmica também orienta a estratégia. Ignorá-la favorece excesso de bicarbonato, alcalemia e hipernatremia.",
      "ECG seriado é essencial, mas alterações de Na e K e alcalemia podem ocorrer antes de recorrência arrítmica.",
      "Níveis séricos do tricíclico não substituem a avaliação eletrocardiográfica seriada da cardiotoxicidade. Pressão isolada não mostra bloqueio residual.",
      "Lactato pode refletir perfusão, mas melhora metabólica não comprova resolução do bloqueio de canal de sódio.",
      "Busque melhora do QRS e da perfusão, evite alcalemia ou cargas excessivas de sódio e acompanhe potássio. A resposta parcial requer reavaliação, não uma dose fixa."
    ],
    "memory": "No bloqueio de canal de sódio por tricíclico, use ECG e perfusão como resposta clínica e acompanhe pH, Na e K durante alcalinização.",
    "sourceUrl": "https://cpr.heart.org/en/resuscitation-science/cpr-and-ecc-guidelines/adult-and-pediatric-special-circumstances-of-resuscitation"
  },
  "ue-mastery-tireoide-04-v1": {
    "q": "Na tempestade tireotóxica, a equipe adota o esquema clássico da ATA com tionamida e iodeto. As demais medidas estão em andamento. Qual sequência corresponde a esse protocolo?",
    "o": [
      "Iniciar iodeto antes da tionamida para intensificar precocemente o bloqueio da liberação.",
      "Administrar a tionamida primeiro e programar o iodeto após um intervalo mínimo de uma hora.",
      "Administrar tionamida e iodeto juntos na primeira etapa para abreviar o tempo de ação.",
      "Iniciar tionamida e reservar iodeto até T4 livre demonstrar queda nas coletas seriadas.",
      "Iniciar iodeto durante a estabilização e adiar a tionamida até resposta dos sinais vitais."
    ],
    "a": 1,
    "rationales": [
      "O iodeto reduz a liberação hormonal. A ATA recomenda bloquear primeiro a síntese para evitar fornecer iodo como substrato antes desse bloqueio.",
      "A tionamida bloqueia a síntese de novos hormônios. O iodeto subsequente reduz a liberação, após a janela indicada no esquema clássico da ATA.",
      "A administração simultânea aparece em outras diretrizes de tempestade associada a Graves. O esquema clássico nomeado no enunciado prevê intervalo após a tionamida.",
      "A estratégia clássica programa o iodeto após o intervalo farmacológico, sem esperar queda laboratorial que pode demorar.",
      "O suporte ocorre em paralelo. O uso antecipado de iodeto seguido de tionamida posterior inverte a sequência definida nesse esquema."
    ],
    "memory": "No protocolo clássico da ATA, bloqueie a organificação com tionamida antes de administrar o iodeto.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/27521067/"
  },
  "ue-mastery-tireoide-08-v1": {
    "q": "Em paciente com hipotireoidismo grave descompensado, qual padrão ventilatório merece procura ativa à beira do leito e na gasometria?",
    "o": [
      "Hipoventilação alveolar com retenção de CO₂ e risco de acidose respiratória.",
      "Hiperventilação alveolar com baixa PaCO₂ e alcalose respiratória primária.",
      "Hipoxemia por alteração de difusão com ventilação alveolar preservada.",
      "Aumento compensatório da ventilação por acidose metabólica primária.",
      "Padrão obstrutivo com aprisionamento aéreo e fluxo expiratório reduzido."
    ],
    "a": 0,
    "rationales": [
      "Depressão do estímulo ventilatório e fraqueza podem reduzir ventilação e levar à retenção de CO₂.",
      "Esse padrão sugere hiperventilação. No mixedema, preocupação característica é depressão ventilatória com hipercapnia.",
      "Hipoxemia pode coexistir, mas alteração isolada de difusão não representa o efeito ventilatório típico do hipotireoidismo grave.",
      "Esse padrão pode ocorrer com outro distúrbio associado. A alteração típica a procurar no mixedema é hipoventilação alveolar.",
      "Obstrução pode coexistir. A alteração mais diretamente ligada ao mixedema é a depressão ventilatória, e não obstrução primária ao fluxo expiratório."
    ],
    "memory": "No mixedema grave, estímulo ventilatório e força muscular podem cair. Procure hipoventilação e hipercapnia.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4267409/"
  },
  "ue-mastery-tireoide-10-v1": {
    "q": "Paciente com suspeita de coma mixedematoso fica progressivamente obnubilado, hipoxêmico e hipercápnico. Há piora do esforço ventilatório e dificuldade para proteger a via aérea. Qual prioridade orienta a próxima ação?",
    "o": [
      "Iniciar reposição hormonal e aguardar uma resposta clínica antes de escalonar a ventilação.",
      "Oferecer oxigênio isolado e usar a melhora da saturação para adiar suporte ventilatório.",
      "Estabilizar via aérea e ventilação imediatamente, conduzindo o tratamento etiológico em paralelo.",
      "Testar ventilação não invasiva prolongada até repetir a gasometria e a avaliação neurológica.",
      "Manter estímulos para aumentar ventilação e repetir hormônios tireoidianos antes de mudar a estratégia."
    ],
    "a": 2,
    "rationales": [
      "A correção hormonal é urgente, mas não age rápido o suficiente para proteger a via aérea na falência já instalada.",
      "Oxigênio pode melhorar saturação sem corrigir ventilação, retenção de CO₂ ou perda da proteção de via aérea.",
      "Rebaixamento do sensório, falência ventilatória e perda de proteção justificam pronta intervenção. Investigue e trate precipitantes e hipotireoidismo simultaneamente.",
      "Ventilação não invasiva pode servir em pacientes selecionados. Incapacidade de proteger via aérea torna inadequado adiar a abordagem invasiva indicada.",
      "O quadro de deterioração já justifica suporte. Repetir exames não deve retardá-lo."
    ],
    "memory": "Na falência ventilatória do mixedema, proteja via aérea e ofereça suporte sem aguardar o efeito da reposição.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4267409/"
  },
  "ue-mastery-tireoide-11-v1": {
    "q": "Paciente com coma mixedematoso provável tem temperatura de 35,2 °C, secreção respiratória nova e infiltrado focal no tórax. Qual conduta integra melhor a alteração térmica e o possível fator precipitante?",
    "o": [
      "Interpretar a hipotermia como achado endócrino e adiar avaliação infecciosa até reaquecimento.",
      "Tratar a descompensação tireoidiana e reavaliar o infiltrado apenas se a função hormonal melhorar.",
      "Usar ausência de febre e de resposta térmica como critérios para excluir pneumonia.",
      "Investigar infecção precipitante em paralelo ao suporte e tratar conforme a suspeita clínica.",
      "Usar o título de TSH como critério para distinguir pneumonia de alteração pulmonar pelo mixedema."
    ],
    "a": 3,
    "rationales": [
      "A hipotermia é compatível com mixedema, mas não afasta infecção. Esperar reaquecimento pode atrasar investigação de um precipitante importante.",
      "O infiltrado e a secreção justificam avaliação infecciosa simultânea à reposição. Duas causas podem coexistir.",
      "Hipotireoidismo grave pode amortecer febre. O padrão clínico e a imagem são mais informativos que ausência de febre isoladamente.",
      "Infecção é precipitante reconhecido e pode ocorrer sem febre. Achados respiratórios novos sustentam investigação e tratamento oportunos em paralelo ao suporte.",
      "TSH ajuda na avaliação endócrina, mas não diagnostica nem exclui pneumonia."
    ],
    "memory": "Mixedema grave pode atenuar a resposta febril. Procure infecção concorrente mesmo se houver hipotermia.",
    "sourceUrl": "https://www.ncbi.nlm.nih.gov/books/NBK279007/"
  },
  "ue-mastery-tireoide-20-v1": {
    "q": "Pessoa com tempestade tireotóxica e dispneia recebe betabloqueador. A frequência cai de 150 para 105 bpm, mas há hipotensão nova, extremidades frias e piora do sensório. Qual interpretação muda a próxima conduta?",
    "o": [
      "Interpretar a redução da frequência como resposta desejada e manter a mesma intensidade do bloqueio.",
      "Intensificar o betabloqueio porque a frequência residual ainda está acima da faixa de repouso.",
      "Reavaliar baixo débito e a contribuição do fármaco, ajustando o bloqueio e instituindo suporte.",
      "Atribuir a hipotensão à vasodilatação da tireotoxicose e manter o controle da frequência.",
      "Trocar de imediato para bloqueador de canal de cálcio antes de caracterizar o débito cardíaco."
    ],
    "a": 2,
    "rationales": [
      "A meta não é apenas a frequência. Hipotensão, pele fria e alteração do sensório sugerem piora do fluxo e exigem reavaliação imediata.",
      "A taquicardia pode ser parcialmente compensatória no baixo débito. Intensificar o bloqueio diante de hipoperfusão pode agravar a instabilidade.",
      "O betabloqueio pode precipitar deterioração hemodinâmica em disfunção ventricular. Reavalie a perfusão e a função cardíaca, ajuste o fármaco e trate a instabilidade prontamente.",
      "Vasodilatação pode contribuir na tireotoxicose, mas a ligação temporal e sinais de baixo fluxo exigem considerar disfunção cardíaca e efeito farmacológico.",
      "Outro fármaco com efeito sobre pressão ou contratilidade pode piorar a hipoperfusão. A prioridade é caracterizar e tratar a instabilidade."
    ],
    "memory": "Frequência menor com perfusão pior sinaliza risco. Reavalie débito e a tolerância ao betabloqueio antes de prosseguir.",
    "sourceUrl": "https://pubmed.ncbi.nlm.nih.gov/27521067/"
  },
  "ue-mastery-catastrofes-03-v1": {
    "q": "Durante incidente com múltiplas vítimas, médicos e veículos de transporte adicionais chegam. Algumas vítimas também mudaram de condição desde a triagem inicial. Qual ação coordena melhor a nova capacidade?",
    "o": [
      "Manter as categorias iniciais e usar o reforço apenas para acelerar o transporte já planejado.",
      "Distribuir os novos recursos segundo a ordem de chegada das vítimas ao posto médico.",
      "Destinar o reforço às categorias prioritárias originais sem examinar quem ainda aguarda.",
      "Reavaliar vítimas e capacidade, atualizar prioridades e comunicar a nova classificação.",
      "Reclassificar todas as vítimas por disponibilidade de transporte sem considerar nova avaliação fisiológica."
    ],
    "a": 3,
    "rationales": [
      "A ordem inicial pode se tornar inadequada após evolução clínica ou mudança de capacidade. O novo transporte é oportunidade para reavaliar a fila.",
      "Ordem de chegada não reflete gravidade, chance de benefício ou urgência de transporte.",
      "A alocação inicial pode ter sido adequada, mas não detecta piora ou melhora subsequente. Redistribuir recursos depende de reavaliação.",
      "A prioridade depende de condição atual, intervenções possíveis e recursos. Registre as mudanças e compartilhe-as com cuidado e transporte.",
      "Capacidade é uma variável da triagem, mas não substitui avaliação do estado clínico e da necessidade de intervenção."
    ],
    "memory": "Triagem em incidente é dinâmica. Reavalie a fisiologia, a disponibilidade de recursos e registre mudanças de categoria.",
    "sourceUrl": "https://www.ems.gov/assets/National_Implementation_Model_Uniform_Core_Criteria_Mass_Casualty_Incident_Triage_Mar2014_.pdf"
  },
  "ue-mastery-catastrofes-05-v1": {
    "q": "Em incidente com várias vítimas, uma criança pequena que ainda não anda por desenvolvimento é avaliada por equipe que usa START nos adultos. O serviço dispõe de protocolo pediátrico de triagem. Qual abordagem inicial é adequada?",
    "o": [
      "Aplicar a triagem pediátrica adotada e considerar a mobilidade esperada para a idade.",
      "Aplicar limiares respiratórios do START adulto e corrigir a categoria após o transporte.",
      "Usar incapacidade de andar como indicativo suficiente de prioridade imediata na criança.",
      "Realizar escala neurológica detalhada antes de avaliar respiração e perfusão na triagem.",
      "Classificar como leve por ausência inicial de lesão visível e reavaliar depois dos adultos."
    ],
    "a": 0,
    "rationales": [
      "Criança pequena pode não deambular normalmente. Use algoritmo pediátrico local, com avaliação respiratória, perfusional e neurológica adaptada, e reavalie conforme evolução.",
      "Critérios respiratórios e respostas a manobras variam com idade. Adiar o ajuste pode classificar incorretamente a urgência.",
      "Não andar por desenvolvimento não tem o mesmo significado que perder mobilidade por lesão. A categoria requer os demais dados do algoritmo.",
      "Em múltiplas vítimas, a avaliação primária precisa ser rápida. Use a medida neurológica prevista no algoritmo após avaliar ameaças imediatas.",
      "A ausência de lesão visível não garante ventilação e perfusão adequadas. Inicie a triagem pediátrica no local."
    ],
    "memory": "A ferramenta pediátrica considera idade, desenvolvimento e resposta ventilatória. A capacidade de andar deve ser interpretada no contexto.",
    "sourceUrl": "https://www.remm.hhs.gov/startpediatric.htm"
  },
  "ue-mastery-paliativos-01-v1": {
    "q": "Paciente lúcido com ordem documentada de não iniciar RCP em caso de parada tem dispneia intensa e pede alívio. A ordem não registra limites adicionais. Qual resposta respeita o documento e a preferência atual?",
    "o": [
      "Aliviar a dispneia de forma proporcional e confirmar as metas para outras intervenções.",
      "Oferecer medidas de conforto e excluir avaliação de causas reversíveis em função da ordem.",
      "Priorizar ventilação invasiva pelo risco de parada e confirmar objetivos após a estabilização.",
      "Adiar medidas de alívio até que a equipe formalize um plano completo de limitação de suporte.",
      "Usar a ordem existente para iniciar sedação profunda diante da intensidade do sintoma."
    ],
    "a": 0,
    "rationales": [
      "A ordem se aplica a RCP durante parada. O cuidado ativo do sintoma deve prosseguir e decisões sobre outros suportes dependem das metas e da preferência.",
      "Conforto é apropriado, mas a ordem de RCP não determina que causas reversíveis deixem de ser avaliadas quando o paciente deseja abordagem proporcionada.",
      "O paciente está lúcido e expressa uma meta. A indicação e os limites de suporte devem ser avaliados com ele, enquanto se oferece alívio já.",
      "É possível tratar sofrimento imediato em paralelo à conversa. O plano mais amplo pode ser esclarecido sem retardar cuidado proporcional.",
      "Ordem de RCP não equivale a consentimento para sedação. A sedação paliativa tem critérios próprios, incluindo sofrimento refratário e profundidade proporcional."
    ],
    "memory": "Não iniciar RCP em parada é uma decisão específica. Dispneia merece alívio e outras intervenções seguem objetivos próprios.",
    "sourceUrl": "https://code-medical-ethics.ama-assn.org/ethics-opinions/orders-not-attempt-resuscitation-dnar"
  },
  "ue-mastery-paliativos-02-v1": {
    "q": "Durante conversa sobre doença avançada, um familiar pede que a equipe “faça tudo”. A pessoa e a família ainda não discutiram o que consideram um resultado aceitável. Qual é o primeiro movimento mais útil?",
    "o": [
      "Apresentar um formulário para escolher intervenções antes de discutir a evolução da doença.",
      "Explorar o entendimento, os valores e os resultados que a expressão “façam tudo” representa.",
      "Traduzir o pedido como preferência por ventilação invasiva e confirmar a opção no prontuário.",
      "Descrever o prognóstico esperado e pedir uma decisão imediata sem investigar o entendimento prévio.",
      "Registrar a solicitação e definir um plano provisório de suporte até a próxima conversa de rotina."
    ],
    "a": 1,
    "rationales": [
      "Preferências sobre procedimentos ganham sentido quando a pessoa entende o quadro e liga opções aos resultados que valoriza.",
      "A frase pode expressar esperança, medo ou desejo de alívio. Explorar seu significado abre espaço para alinhar prognóstico, preferências e recomendação.",
      "O pedido não especifica quais intervenções, cargas ou resultados seriam aceitáveis. Não atribua consentimento a um procedimento sem esclarecer.",
      "Explicar prognóstico é importante. Explorar o que a pessoa e a família entendem prepara uma conversa mais informada e responsiva.",
      "Registro é parte do cuidado, mas a expressão mantém ambiguidades relevantes. Convém esclarecer valores e objetivos na conversa em curso."
    ],
    "memory": "Explore o entendimento da situação e o sentido de “fazer tudo” antes de recomendar intervenções específicas.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng31/chapter/Recommendations"
  },
  "ue-mastery-paliativos-17-v1": {
    "q": "Paciente em fim de vida tem sofrimento refratário apesar de medidas proporcionais e avaliação especializada. Quando se indica sedação paliativa, qual resultado deve guiar a titulação?",
    "o": [
      "Atingir um nível profundo pré-definido para evitar necessidade de ajustes posteriores.",
      "Aliviar o sofrimento refratário com a menor profundidade eficaz e reavaliação clínica.",
      "Reduzir a frequência respiratória até um alvo fisiológico mesmo quando o sofrimento já está aliviado.",
      "Definir a profundidade pelo grau de agitação testemunhado pela família antes do início.",
      "Manter o primeiro nível de sedação enquanto a medicação estiver bem tolerada."
    ],
    "a": 1,
    "rationales": [
      "Profundidade depende do alívio alcançado e do quadro. Um nível fixo pode induzir sedação mais profunda que a necessária.",
      "Proporcionalidade orienta a titulação. Monitore alívio, nível de sedação e efeitos relevantes, reajustando quando necessário.",
      "Frequência e outros sinais ajudam a monitorar, mas um alvo fisiológico isolado não justifica aprofundar sedação após o alívio.",
      "A observação familiar contribui, mas a resposta clínica atual e os objetivos do paciente orientam a titulação.",
      "A tolerabilidade é relevante, mas o alívio insuficiente ou profundidade excessiva exigem reavaliação e ajuste."
    ],
    "memory": "A sedação paliativa é titulada pelo alívio de sofrimento refratário. A profundidade acompanha a necessidade clínica e deve ser reavaliada.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10865771/"
  },
  "ue-mastery-paliativos-18-v1": {
    "q": "Pessoa com doença avançada aceita uma intervenção de benefício incerto para um problema potencialmente reversível. Ela quer interrompê-la se não houver recuperação compatível com seus objetivos. Qual plano concretiza essa preferência?",
    "o": [
      "Iniciar com uma meta clínica geral e deixar a data da revisão para quando houver piora.",
      "Definir data de retorno e decidir sucesso ou falha pela impressão global da equipe no dia.",
      "Acordar prazo, critérios de resposta e condutas após reavaliação, documentando o plano.",
      "Fixar interrupção obrigatória na data prevista, independentemente da evolução observada.",
      "Iniciar a intervenção e condicionar interrupção à ocorrência de uma complicação importante."
    ],
    "a": 2,
    "rationales": [
      "Uma meta ampla sem tempo de revisão pode prolongar tratamento sem saber se alcança o resultado desejado.",
      "A data ajuda, mas faltam critérios de resposta e o vínculo com resultados que importam para a pessoa.",
      "A tentativa limitada oferece oportunidade de observar benefício sem tornar a intervenção indefinida. Acorde indicadores, tempo e ações possíveis em caso de melhora, falha ou incerteza persistente.",
      "O prazo serve para revisar resultados com a pessoa ou representante. Um encerramento automático ignora nova informação e objetivos vigentes.",
      "Benefício insuficiente pode ser razão para interromper mesmo sem complicação. A preferência pede critério de efetividade acordado."
    ],
    "memory": "Uma tentativa limitada no tempo combina objetivo, critérios de resposta, momento de reavaliação e próximos passos.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC10848901/"
  },
  "ue-mastery-paliativos-20-v1": {
    "q": "Pessoa perde capacidade decisória durante uma deterioração aguda. Antes disso, registrou preferências sobre suporte invasivo e resultados aceitáveis. Qual referência deve guiar a conversa com o representante?",
    "o": [
      "A avaliação da equipe sobre benefício clínico, usando preferências anteriores apenas se a família pedir.",
      "A preferência atual do representante sobre o que ele escolheria para si nessa situação.",
      "A alternativa com maior chance de sobrevida, revisando preferências quando a pessoa recuperar capacidade.",
      "O melhor interesse definido sem consultar as preferências, já que a incapacidade é recente.",
      "As preferências documentadas e os valores conhecidos, interpretados à luz do quadro atual."
    ],
    "a": 4,
    "rationales": [
      "Benefícios e riscos precisam ser explicados, mas as preferências documentadas já são parte da decisão e não dependem de solicitação familiar.",
      "O representante ajuda a expressar escolhas e valores da pessoa. O que ele escolheria para si pode não corresponder aos valores do paciente.",
      "Sobrevida é um desfecho. O paciente pode priorizar outras metas e os registros são especialmente relevantes enquanto não puder expressá-las.",
      "Melhor interesse orienta quando valores e preferências não são conhecidos ou não são aplicáveis. Primeiro examine os registros disponíveis e sua pertinência.",
      "O julgamento substitutivo procura a escolha que a pessoa faria. Os registros e valores orientam a deliberação com o representante, junto da análise clínica atual."
    ],
    "memory": "Quando a pessoa não pode decidir, use suas preferências conhecidas e valores para um julgamento substitutivo, considerando a situação atual.",
    "sourceUrl": "https://sistemas.cfm.org.br/normas/visualizar/resolucoes/BR/2012/1995"
  },
  "ue-mastery-sepse-01-v1": {
    "q": "Adulto com choque e forte suspeita de infecção já tem acesso venoso. A equipe não consegue obter hemoculturas de imediato e a coleta pode atrasar o antibiótico. Como organizar as primeiras medidas?",
    "o": [
      "Iniciar antimicrobiano e ressuscitação em paralelo, tentando obter culturas sem atraso relevante.",
      "Começar líquidos e aguardar a coleta de dois conjuntos antes de iniciar o antimicrobiano.",
      "Iniciar vasopressor e postergar antimicrobiano até a pressão permanecer adequada após titulação.",
      "Aguardar confirmação do foco por imagem antes de tratar, mantendo reposição hemodinâmica.",
      "Colher cultura em novo acesso e iniciar antimicrobiano apenas após resultado microbiológico preliminar."
    ],
    "a": 0,
    "rationales": [
      "Culturas antes do antimicrobiano ajudam a identificar o patógeno quando isso não atrasa o tratamento. No provável choque séptico, ofereça antimicrobiano imediatamente, idealmente na primeira hora de reconhecimento.",
      "Obter amostras antes do tratamento é desejável se viável rapidamente. O atraso previsto pesa mais no choque.",
      "Vasopressor trata hipoperfusão dependente da pressão. O controle da infecção não deve aguardar a normalização hemodinâmica.",
      "Imagem ajuda a orientar diagnóstico e controle de foco, mas não deve retardar antimicrobiano em choque com forte suspeita de infecção.",
      "Resultados microbiológicos orientam ajuste posterior. O prazo até seu retorno é incompatível com a urgência do tratamento empírico no choque."
    ],
    "memory": "Colha culturas precocemente quando viável. No choque séptico, antimicrobiano e ressuscitação devem avançar sem atraso evitável.",
    "sourceUrl": "https://sccm.org/clinical-resources/guidelines/guidelines/surviving-sepsis-campaign-international-guidelines-for-management-of-sepsis-and-septic-shock-2026"
  },
  "ue-mastery-choque-02-v1": {
    "q": "Após trauma torácico, adulto em ventilação com pressão positiva tem hipotensão súbita, aumento da dificuldade de ventilar, ausência de murmúrio à direita e hipertimpanismo ipsilateral. Qual mecanismo ameaça a perfusão de forma mais imediata?",
    "o": [
      "Perda de volume em hemotórax maciço com queda da pré-carga.",
      "Contusão miocárdica com redução da contratilidade e do volume sistólico.",
      "Retorno venoso obstruído pela pressão pleural de pneumotórax hipertensivo.",
      "Tamponamento pericárdico com limitação do enchimento ventricular.",
      "Perda de tônus simpático por lesão medular após o trauma torácico."
    ],
    "a": 2,
    "rationales": [
      "Hemotórax pode causar murmúrio reduzido e choque, mas costuma gerar macicez à percussão. Hipertimpanismo com deterioração sob pressão positiva favorece ar sob tensão.",
      "Contusão pode causar instabilidade, mas não explica bem ausência unilateral do murmúrio com hipertimpanismo e dificuldade ventilatória súbita.",
      "Ar sob pressão reduz retorno venoso e débito cardíaco. Instabilidade e grave comprometimento respiratório justificam ação urgente, sem esperar confirmação por imagem quando a suspeita é forte.",
      "Tamponamento pode produzir choque obstrutivo após trauma, mas não reúne os sinais pleurais unilaterais descritos.",
      "Lesão medular pode causar choque neurogênico. Os achados respiratórios assimétricos indicam primeiro uma causa intratorácica de deterioração."
    ],
    "memory": "Pressão pleural elevada pode obstruir retorno venoso. Tensão com instabilidade ou grave comprometimento respiratório pede ação imediata.",
    "sourceUrl": "https://www.nice.org.uk/guidance/ng39/chapter/Recommendations"
  },
  "ue-mastery-avci-01-v1": {
    "q": "Adulto apresenta hemiparesia incapacitante de início conhecido há uma hora. A glicemia não está baixa e a TC de crânio sem contraste não mostra hemorragia. O déficit permanece. Qual é a interpretação que orienta o próximo passo?",
    "o": [
      "Considerar isquemia pouco provável e repetir TC de rotina se o déficit persistir.",
      "Classificar como ataque isquêmico transitório pela ausência de alteração estrutural na TC.",
      "Iniciar antiagregação como próxima etapa antes de considerar as terapias de reperfusão.",
      "Adiar a decisão de reperfusão até que uma ressonância confirme restrição à difusão.",
      "Manter AVC isquêmico como hipótese e avaliar prontamente a elegibilidade para reperfusão."
    ],
    "a": 4,
    "rationales": [
      "A TC sem contraste pode não mostrar sinais iniciais de isquemia. A ausência de hemorragia não justifica aguardar rotina diante de déficit persistente.",
      "AIT pressupõe que o déficit seja transitório. O paciente ainda tem déficit incapacitante e pode ter AVC isquêmico.",
      "Antiagregação pode ser indicada em situações apropriadas, mas primeiro avalie reperfusão na janela e a segurança do tratamento.",
      "Ressonância pode ajudar em cenários específicos, mas não deve ser exigida para retardar avaliação em apresentação precoce típica com TC adequada.",
      "TC inicial exclui hemorragia visível, mas pode estar sem sinais de isquemia precoce. Déficit incapacitante atual e horário conhecido exigem avaliação rápida de critérios para reperfusão, inclusive de oclusão de grande vaso quando indicado."
    ],
    "memory": "TC inicial sem hemorragia não exclui isquemia precoce. Avalie a elegibilidade de reperfusão com prioridade.",
    "sourceUrl": "https://www.ahajournals.org/doi/10.1161/STR.0000000000000513"
  },
  "ue-mastery-avci-02-v1": {
    "q": "Pessoa foi vista sem déficit às 22h, adormeceu e foi encontrada com afasia às 6h. Chega ao hospital às 6h45. Como registrar os horários no protocolo de AVC?",
    "o": [
      "Registrar 22h como última vez bem e 6h como descoberta, sem presumir início exato.",
      "Registrar 6h como início confirmado e 22h apenas como horário aproximado do sono.",
      "Registrar 2h como início provável, usando o ponto médio para aplicar a janela habitual.",
      "Registrar 6h45 como início, por ser o primeiro momento da avaliação neurológica formal.",
      "Registrar apenas início desconhecido e usar a hora de realização da TC para a decisão."
    ],
    "a": 0,
    "rationales": [
      "O início fica entre a última observação sem déficit e a descoberta. Esses horários têm papéis distintos na seleção de fluxos de reperfusão e imagem.",
      "Horário da descoberta não comprova instalação naquele momento. A última vez bem precisa constar no protocolo.",
      "O ponto médio é uma estimativa, não um início observado. Não substitui os horários reais na seleção prevista pelo protocolo.",
      "Chegada e avaliação são marcos assistenciais, mas não datam o início da lesão.",
      "Início desconhecido não elimina o valor da última vez bem e da descoberta. Exames podem selecionar pacientes, usando dados temporais apropriados."
    ],
    "memory": "Registre separadamente a última vez bem e a descoberta dos sintomas. Início desconhecido pode exigir critérios específicos de imagem.",
    "sourceUrl": "https://www.ahajournals.org/doi/10.1161/STR.0000000000000513"
  },
  "ue-mastery-trauma-01-v1": {
    "q": "Vítima de trauma fala normalmente e tem sangramento pulsátil volumoso de um membro, com rápida formação de poça. A equipe está ao lado da vítima. Qual ação tem prioridade imediata?",
    "o": [
      "Fazer exame neurovascular detalhado da extremidade antes de aplicar controle local.",
      "Conter a hemorragia de imediato com o método apropriado enquanto segue a avaliação primária.",
      "Providenciar imagem do membro para localizar o vaso antes de controlar o sangramento.",
      "Obter acesso venoso e iniciar reposição antes de aplicar controle local na extremidade.",
      "Completar a avaliação de via aérea e de coluna antes de abordar a extremidade que sangra."
    ],
    "a": 1,
    "rationales": [
      "O exame tem valor após a ameaça imediata. Um sangramento exsanguinante precisa ser contido antes da avaliação detalhada.",
      "Hemorragia externa maciça deve ser controlada prontamente. Use pressão direta e, conforme gravidade e possibilidade de controle, torniquete indicado em membro, em paralelo às demais ações de trauma.",
      "A localização anatômica detalhada pode ajudar no reparo posterior. A perda externa visível não deve aguardar imagem.",
      "Acesso e ressuscitação podem ocorrer em paralelo. Repor volume sem controlar a fonte permite perda contínua.",
      "A fala sugere via aérea pérvia neste momento. A hemorragia catastrófica deve ser controlada sem postergar a vigilância das demais ameaças."
    ],
    "memory": "Hemorragia externa catastrófica tem prioridade no xABCDE. Controle a fonte enquanto a equipe avalia as demais ameaças.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/"
  },
  "ue-mastery-trauma-02-v1": {
    "q": "Após trauma fechado, adulto mantém hipotensão e sinais de hipoperfusão após ressuscitação inicial. O eFAST mostra líquido livre intra-abdominal e não há sinais de pneumotórax hipertensivo. Qual princípio orienta a próxima etapa?",
    "o": [
      "Prosseguir para TC contrastada antes de solicitar a intervenção de controle da fonte.",
      "Repetir eFAST após completar a reposição para definir se há indicação de controle de danos.",
      "Acionar controle urgente da fonte, mantendo ressuscitação dirigida em paralelo.",
      "Aumentar cristaloide até normalizar a pressão antes de discutir a estratégia hemostática.",
      "Aguardar a tendência da hemoglobina para confirmar hemorragia antes de ativar a equipe."
    ],
    "a": 2,
    "rationales": [
      "TC ajuda quando a fisiologia permite o deslocamento e o tempo necessário. Instabilidade persistente com provável fonte abdominal torna arriscado atrasar hemostasia.",
      "A ultrassonografia pode acompanhar a avaliação, mas o primeiro exame positivo com choque já justifica mobilizar a equipe para hemostasia.",
      "Hipoperfusão persistente e provável hemorragia abdominal sustentam controle urgente, conforme equipe e recursos. Exames devem apoiar a decisão sem atrasá-la.",
      "A reposição isolada não interrompe a perda. Ressuscitação dirigida, inclusive com hemoderivados quando indicados, e controle da fonte são tomados em conjunto.",
      "Na perda aguda, a hemoglobina inicial pode não refletir a gravidade. Fisiologia e exame dirigido pesam mais para a decisão imediata."
    ],
    "memory": "Instabilidade persistente e provável sangramento interno exigem controle da fonte, com ressuscitação em paralelo.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC9977110/"
  },
  "ue-mastery-trauma-especifico-02-v1": {
    "q": "Após trauma cervical, adulto está hipotenso, com FC 54 bpm e déficit motor nos quatro membros. Ainda não foram avaliadas todas as fontes de sangramento. Qual interpretação protege melhor contra erro diagnóstico?",
    "o": [
      "Investigar lesão medular e aguardar resposta ao vasopressor para ampliar a pesquisa de hemorragia.",
      "Investigar foco hemorrágico com eFAST e encerrar a busca por sangramento se o exame for negativo.",
      "Investigar fontes hemorrágicas e usar a resposta à reposição inicial para afastar choque neurogênico.",
      "Investigar componente neurogênico e pesquisar, em paralelo, possíveis fontes hemorrágicas do trauma.",
      "Investigar lesão medular e usar a frequência cardíaca baixa para rebaixar a suspeita de hemorragia."
    ],
    "a": 3,
    "rationales": [
      "A recuperação da pressão após vasopressor não identifica a causa do choque. Investigue e trate sangramento desde o início, em paralelo à avaliação medular.",
      "O eFAST é útil para buscar líquido em compartimentos examinados. Um exame negativo não exclui hemorragia retroperitoneal ou pélvica, entre outras fontes.",
      "A resposta inicial ao volume descreve a hemodinâmica após uma intervenção. Ela não separa, por si só, choque hemorrágico e perda de tônus simpático.",
      "Hipotensão, bradicardia relativa e déficit motor após lesão cervical sustentam componente neurogênico. Hemorragia coexistente deve ser pesquisada e tratada se encontrada.",
      "A frequência baixa favorece perda de tônus simpático no cenário, porém não exclui hemorragia nem substitui a avaliação de suas fontes."
    ],
    "memory": "Bradicardia relativa e déficit medular sugerem componente neurogênico. Continue a busca ativa de hemorragia no traumatizado.",
    "sourceUrl": "https://www.facs.org/media/3iknlu30/acs-tqip-best-practices-spine-injury-guidelines.pdf"
  },
  "ue-mastery-adrenal-01-v1": {
    "q": "Pessoa com insuficiência adrenal primária conhecida tem vômitos, choque e hipoglicemia confirmada. Não consegue tomar a reposição habitual e o cortisol sérico demorará. Qual conduta tem prioridade?",
    "o": [
      "Corrigir a glicose e aguardar cortisol para decidir o uso de hidrocortisona.",
      "Repetir hidrocortisona por via oral e avaliar absorção após controlar os vômitos.",
      "Iniciar suporte, corrigir hipoglicemia e administrar hidrocortisona parenteral prontamente.",
      "Iniciar fluidos e priorizar reposição mineralocorticoide antes do glicocorticoide.",
      "Iniciar vasopressor e postergar correção da glicose até recuperar a pressão arterial."
    ],
    "a": 2,
    "rationales": [
      "Corrigir hipoglicemia é urgente, mas choque com forte suspeita de crise adrenal justifica tratar antes do resultado.",
      "Vômitos e choque tornam a via oral insegura ou pouco confiável. A crise exige glicocorticoide parenteral.",
      "A combinação de choque, vômitos e insuficiência conhecida sustenta crise. Reposição, fluidos e glicose conforme necessidade ocorrem sem esperar cortisol.",
      "Fluidos integram a ressuscitação. A reposição aguda de glicocorticoide é prioritária e a hidrocortisona em dose de crise fornece efeito mineralocorticoide.",
      "Hipoglicemia precisa correção imediata. Suporte hemodinâmico e tratamento específico da crise não devem ocorrer em etapas que atrasem um ao outro."
    ],
    "memory": "Crise adrenal provável exige glicocorticoide parenteral e suporte imediato. Exame confirmatório não deve atrasar tratamento.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4880116/"
  },
  "ue-mastery-sensorio-02-v1": {
    "q": "Após cessar uma convulsão generalizada, adulto continua muito rebaixado por 45 minutos, sem melhora. Glicemia e ventilação foram corrigidas e não há abalos visíveis. Qual hipótese merece investigação específica com EEG?",
    "o": [
      "Estado pós-ictal prolongado, comprovado pelo desaparecimento dos abalos.",
      "Recorrência hipoglicêmica como causa única do rebaixamento após a correção inicial.",
      "Sedação residual como explicação suficiente enquanto não houver movimentos anormais.",
      "Disfunção basal do sensório como causa primária, inferida da duração do rebaixamento.",
      "Estado de mal epiléptico não convulsivo com atividade ictal sem manifestações motoras."
    ],
    "a": 4,
    "rationales": [
      "Estado pós-ictal é possível, mas ausência de abalos não demonstra fim da atividade elétrica. A falta de melhora torna necessário investigar.",
      "Reconfirme a glicemia se indicado, mas o rebaixamento persistente pode ter causa elétrica que exige EEG.",
      "Sedação é um diagnóstico concorrente. Ela pode dificultar o exame e não afasta estado de mal não convulsivo.",
      "Déficit persistente depois de crise aguda exige procura de causas reversíveis. A duração, sem outras informações, não comprova disfunção crônica.",
      "Atividade ictal pode persistir sem movimento visível. EEG urgente e, quando possível, monitorização contínua ajudam a detectar atividade elétrica persistente."
    ],
    "memory": "Consciência persistentemente alterada após crise pode ocultar atividade epiléptica sem abalos. Considere EEG urgente.",
    "sourceUrl": "https://pmc.ncbi.nlm.nih.gov/articles/PMC4435533/"
  }
};
