# Auditoria das alternativas do Clínica Master

Revisão de 2 de dezembro de 2026. A auditoria procura pistas que permitem adivinhar um gabarito pela redação ou posição. Os indicadores descrevem o conteúdo e não medem o desempenho dos estudantes.

## Microdecisões

As 24 microdecisões foram reescritas. Cada caso define o ponto de decisão e oferece três opções plausíveis e três justificativas individuais. A correção também mostra as pistas clínicas decisivas, o ponto-chave, o link para rever o tema e a fonte primária.

| Indicador | Versão anterior | Versão revisada |
| --- | ---: | ---: |
| Gabaritos A / B / C | 7 / 10 / 7 | 8 / 8 / 8 |
| Gabarito na única opção com mais palavras | 22 de 24 | 2 de 24 |
| Gabarito pelo menos 25% e três palavras mais comprido que o maior distrator | 16 de 24 | 0 de 24 |
| Repetições consecutivas do mesmo ciclo de três letras | 6 | no máximo 2 |

O caso de diarreia pós-antibiótico agora distingue investigar infecção nas fezes, interpretar a calprotectina e indicar biópsia para CMV. A estabilidade clínica e o tratamento de base fazem parte do enunciado. [Diretriz ECCO de infecções em DII](https://academic.oup.com/ecco-jcc/article/20/7/jjag071/8728072)

As respostas anteriores mantêm sua ordem e correção originais. Quando existe uma resposta salva, o estudante pode abri-la no próprio caso. A edição revisada usa um identificador novo, com progresso próprio.

## Coleções do código-fonte

Foram analisados 1.623 itens objetivos correntes. O inventário separa 84 itens históricos e 49 espelhos do treino temático. Em 683 itens correntes (42,1%) a correta era a única com mais palavras. Em 350 (21,6%) superava o maior distrator em pelo menos 25% e três palavras.

| Coleção | Itens | Correta única mais longa | Diferença de pelo menos 25% e três palavras |
| --- | ---: | ---: | ---: |
| Casos clínicos interativos (Decision Lab) | 64 | 47 | 32 |
| Banco da Banca | 40 | 27 | 21 |
| Urgência P2 · Mastery | 200 | 107 | 52 |
| POCUS | 86 | 51 | 34 |
| Laboratório Master · aulas e casos | 78 | 51 | 30 |
| Laboratório · eletrólitos e gasometria | 36 | 25 | 19 |
| Cirurgia · acervo padrão | 432 | 41 | 2 |

O acervo legado em arquivo da Clínica Médica tem 56 de 56 gabaritos em A na P1 e 40 de 40 na P2. As 46 questões autorais de residência de Urgência também usam A na fonte. As interfaces de treino e prova dessas coleções embaralham as alternativas. Esse mecanismo reduz a pista posicional e a diferença de comprimento continua visível.

Casos interativos e Banco da Banca são prioridade pela proporção de pistas. A P2 de Urgência reúne o maior volume de candidatos em uma coleção. No Laboratório, eletrólitos e gasometria são o primeiro recorte para revisão, ao lado de POCUS. A inspeção dos casos sinalizados encontrou alternativas categóricas na interpretação da sorologia depois de retirar glúten e na interpretação de lactato elevado. Nas duas situações, os distratores precisam explorar interpretações concorrentes plausíveis com o mesmo grau de detalhe. A complexidade clínica requer leitura das alternativas e das fontes.

Execute `node scripts/auditar-pistas-alternativas.cjs` para reproduzir a triagem. Use `--json --amostras=5` para obter coordenadas de itens que merecem revisão. A análise usa a contagem de palavras do texto visível e verifica posição no arquivo, sequência, repetição de alternativas e expressões absolutas. Respostas livres, flashcards, mídia e material privado estão fora desse script. As 94 estações de OSCE identificadas usam respostas livres nos formatos inventariados.

## Banco autenticado de Clínica Médica

A consulta somente de leitura contou 374 questões publicadas (330 objetivas e 44 discursivas). Nos itens objetivos, 85 gabaritos canônicos estavam em A, 86 em B, 79 em C, 76 em D e 4 em E. O banco tem 308 questões de quatro opções e 22 de cinco. Treino e simulado embaralham as opções, guardam a ordem na sessão e corrigem pelo identificador da opção.

| Recorte | Questões objetivas | Correta única mais longa, em caracteres |
| --- | ---: | ---: |
| Banco completo | 330 | 50 |
| Reforço recente da P1 | 22 | 11 |
| Reforço · Infecções | 8 | 5 |
| Reforço · Doenças Neuroendócrinas | 5 | 4 |
| Reforço · Tireoide I | 4 | 0 |
| Reforço · Tireoide II | 5 | 2 |

No reforço da P1, o gabarito foi a única opção mais longa em 8 das 22 questões pela contagem de palavras. Seis dos 11 itens sinalizados em caracteres também se destacaram em palavras. Em Infecções, a leitura das opções confirmou casos em que o gabarito concentra sozinho uma etapa de avaliação ou segurança. Em Doenças Neuroendócrinas, a revisão deve conferir principalmente o equilíbrio entre planos de uma e de duas ações. A comparação exata não encontrou alternativas repetidas dentro do mesmo item. Duplicação por paráfrase e plausibilidade exigem revisão editorial.

A revisão de alternativas desta entrega abrangeu os 24 casos de Microdecisões. As demais coleções receberam diagnóstico de pistas e prioridades de revisão. O banco autenticado foi consultado somente para obter resultados agregados.

## Validação

- Estrutura dos itens, equilíbrio das letras e detecção de ciclos.
- Persistência das respostas por versão, navegação pelos percursos, refazer e correção individual.
- Teste dos 24 casos a 390 px e auditoria de acessibilidade do caso de diarreia nos temas claro e escuro.
- Build e testes de regressão do site otimizado.
- Revisão documental com fontes primárias vinculadas em cada caso novo. Revisão docente formal pendente.
