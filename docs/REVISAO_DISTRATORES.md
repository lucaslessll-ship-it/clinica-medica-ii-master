# Revisão editorial dos distratores

## Publicação das Microdecisões

A publicação autorizada das 24 Microdecisões foi concluída no GitHub Pages. A verificação do pacote servido confirmou os 24 itens revisados, 72 comentários individuais e oito gabaritos em cada posição. [Publicação](https://github.com/lucaslessll-ship-it/clinica-medica-ii-master/actions/runs/47013329003)

## Revisão dos outros bancos

O padrão editorial foi aplicado a 396 itens estáticos. Foram reescritos todos os itens sinalizados com forte destaque por extensão. A revisão incluiu ainda itens com distratores categóricos nos conjuntos prioritários. A ordem dos temas, os formatos e a quantidade total de itens ativos foram mantidos. Nos exercícios revisados, o feedback comenta as alternativas e liga a fonte da decisão clínica.

| Conjunto | Itens revisados |
| --- | ---: |
| Casos clínicos interativos do Decision Lab | 41 |
| Clínica Médica P1 e P2 legadas e Banco da Banca | 53 |
| Urgência · Mastery, fixação, autorais, adaptações e PCR | 134 |
| Cirurgia · acervo padrão | 2 |
| POCUS, ECG, Hemograma, Antimicrobianos e Radiologia | 70 |
| Laboratórios e casos integrados | 96 |
| **Total estático** | **396** |

Na triagem dos 1.623 itens objetivos estáticos, o número de corretas pelo menos 25% e três palavras mais longas que o maior distrator caiu de **350 para zero**. A correta passou de 683 para 368 como única opção com mais palavras. As sinalizações de expressões absolutas exclusivas dos distratores caíram de 203 para 88. Essas 88 expressões dependem de contexto clínico para determinar se constituem pistas. O relatório reproduzível usa `node scripts/auditar-pistas-alternativas.cjs --json`.

As 80 revisões da P2 Mastery mantêm 40 gabaritos em cada posição canônica. Os bancos com treino e simulado continuam embaralhando as alternativas. O ECG passou a distribuir as letras exibidas separadamente dos índices de armazenamento. A distribuição dos casos interativos ficou em 22 A, 21 B e 21 C, somando as duas coleções.

As revisões substanciais recebem identificadores próprios. Os registros antigos preservam enunciado, alternativa escolhida, ordem de correção e gabarito. Os treinos novos usam os itens atuais. Nas aulas que registram diretamente a resposta, o histórico pode ser consultado no próprio exercício.

## Reforço autenticado da P1

Outras 11 revisões foram preparadas em arquivo privado, com cinco alternativas e cinco justificativas por questão. São cinco de Infecções, quatro de Doenças Neuroendócrinas e duas de Tireoide II. A projeção no lote completo de 22 reduz de 11 para zero os casos em que a correta é a única mais longa por caracteres. Cada revisão tem UUID e hash novos. O catálogo em produção continua com as 22 questões do lote inicial.

O ensaio em PostgreSQL 17 confirmou que a substituição mantém 22 itens no catálogo e que as 11 versões anteriores continuam corrigindo respostas e rascunhos antigos. A tabela de vínculos é privada, com RLS e sem privilégios diretos para clientes. A ativação de futuras substituições deve inserir os itens aprovados e os vínculos na mesma transação.

## Escopo e validação

Esta etapa complementa a [auditoria inicial](AUDITORIA_ALTERNATIVAS.md). Os 396 itens estáticos estão na branch de revisão. Os 11 itens autenticados permanecem no ambiente privado. Foram conferidas fontes documentais e realizadas segundas leituras dos pontos de maior risco. Revisão docente formal permanece pendente.
