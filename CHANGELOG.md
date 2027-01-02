# Histórico do jogo • Game history

[Jogar](https://engineer-insight.github.io/brazil-power-system-flexibility/) · [Desafio do dia](https://engineer-insight.github.io/brazil-power-system-flexibility/#daily) · [English guide](./en/README.md) · [Daily Challenge](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#daily)

O site acompanha o ramo `gh-pages`. Os ramos `game/v1.0.0`, `game/v1.1.0`, `game/v1.1.1`, `game/v1.2.0`, `game/v1.2.1`, `game/v1.2.2` e `game/v1.3.0` preservam as versões do jogo. Cada publicação corresponde a um commit. A numeração começa com a última versão anterior ao rodízio do SIN.

| Versão | Mudança |
| --- | --- |
| [v1.3.0](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.3.0) | 02/01/2027 · Visitas e estimativa de novos navegadores. |
| [v1.2.2](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.2.2) | Agradecimentos abertos por padrão e reconhecimento das conversas com Edvaldo Santana. |
| [v1.2.1](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.2.1) | Agradecimentos aos três professores em português e inglês. |
| [v1.2.0](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.2.0) | Carga líquida positiva e mínimo de geração convencional na cidade simulada. Tutorial, gráfico e balanço revisados nos dois idiomas. |
| [v1.1.1](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.1.1) | Referência de 0 MW, tutorial e instrução de carga da bateria em português e inglês. |
| [v1.1.0](https://github.com/engineer-insight/brazil-power-system-flexibility/tree/game/v1.1.0) | Cinco cenários do SIN em rodízio no Desafio do dia, em português e inglês. |
| [v1.0.0](https://github.com/engineer-insight/brazil-power-system-flexibility/commit/feddf4d362aa586f705b8fb1454dd93f53180519) | Referência anterior ao rodízio. Inclui o tutorial opcional, orientações da segunda rodada e o ranking pelo GitHub. |
| [Versão bilíngue](https://github.com/engineer-insight/brazil-power-system-flexibility/commit/4a92a22ad145df2559cd5a5c5b6480171e1a20e5) | Inclusão do inglês e do link de autoria, com português como padrão. |
| [Primeira publicação](https://github.com/engineer-insight/brazil-power-system-flexibility/commit/b1b334207a8c111c024c51daac3092eb8d7c21d3) | Jogo, guia interativo, treinos e desafios. |

## v1.3.0 • Contagem de visitas • 02/01/2027

O jogo conta visitas e primeiras aberturas por navegador, com deduplicação entre português e inglês. A contagem começa nesta versão. Interrupções do serviço não impedem a partida. As regras, os dados do SIN, a duração das rodadas e o ranking permanecem iguais. [Método e limitações](./README.md#contagem-de-visitas).

## v1.2.2 • Agradecimentos abertos por padrão

Ao entrar em **Modelo, regras e referências**, o jogador já encontra os [Agradecimentos](https://engineer-insight.github.io/brazil-power-system-flexibility/#agradecimentos) abertos, com o mesmo destaque para Mario Daher, Géremi Dranka e Edvaldo Santana. O texto sobre Edvaldo Santana reconhece as conversas sobre os cortes de geração e seus efeitos para o consumidor, além do artigo que inspirou a sátira. A mudança vale para os dois idiomas e preserva as regras do jogo.

## v1.2.1 • Agradecimentos

A seção **Modelo, regras e referências** agora inclui [Agradecimentos](https://engineer-insight.github.io/brazil-power-system-flexibility/#agradecimentos) a Mario Daher, Géremi Dranka e Edvaldo Santana. Na v1.2.1, a seção ficava recolhida na navegação normal e o link direto abria os créditos. Mantivemos a referência ao artigo de Edvaldo Santana junto à sátira. A atualização preserva a tela inicial, a partida, os cenários do SIN, a pontuação e o ranking.

## v1.2.0 • Geração convencional mínima

A curva verde da cidade fictícia mostra o consumo antes de qualquer redução voluntária, menos a potência solar disponível antes do corte. A linha pontilhada marca a geração convencional mínima. O valor de **25 MW** é uma escolha didática. O Desafio do dia usa as mesmas curvas históricas e regras da v1.1.1, em GW, sem aplicar esse mínimo ao SIN.

Nos treinos e nas corridas simuladas, o modelo acrescenta 25 MW à demanda e 25 MW de geração convencional fixa. Essa parcela entra no balanço de potência e nos totais de energia, somando 300 MWh em um dia completo de 12 horas. A hidro flexível e a térmica controlável atuam acima desse mínimo. A água disponível limita apenas a hidro flexível. O ponto dourado inclui a parcela fixa e os demais recursos acionados, descontando a potência absorvida pela bateria. A redução voluntária, quando disponível, entra como contribuição equivalente.

Ao meio-dia do treino, com a hidro flexível em zero, a cidade consome 59 MW e a solar pode fornecer 44 MW. A carga líquida de 15 MW fica 10 MW abaixo do mínimo. Carregar a bateria a 10 MW permite aproveitar toda a solar. Em repouso, há corte de 10 MW e a cidade recebe 34 MW de solar mais 25 MW convencionais. O tutorial mostra as decisões sem acrescentar etapas. O resultado da partida separa a energia do bloco fixo, a da hidro flexível e a da térmica acionada.

A segunda rodada de Sobrevivência mantém 25 segundos de simulação. Os controles, os limites da bateria e os critérios do ranking foram mantidos. A nova demanda total altera a base dos percentuais de atendimento e excesso. Com isso, metas de treino e bônus ligados a esses indicadores podem diferir das versões anteriores. Os recordes anteriores foram preservados.

Passaram 107 testes em cada idioma, 154 testes complementares e [11 verificações dos arquivos de publicação](./verify.cjs). Foram analisados os pontos de mudança da curva em 2.160 cenários sintéticos por idioma. As 128 partidas simuladas com 64 sequências de comandos por idioma alcançaram a terceira rodada.

No Chrome, duas partidas em Sobrevivência, uma em cada idioma, passaram por oito dimensões de tela em retrato e paisagem. Ambas chegaram à terceira rodada. Houve pausa, retomada, recarga, repouso e descarga. No cenário 23, os valores amostrados da carga líquida na segunda rodada ficaram entre 13,3 e 62,3 MW. As telas simuladas não reproduzem o desempenho de um aparelho físico. Quando a renderização demora, a proteção contra perda de vidas pode prolongar a duração no relógio.

Após ajustar a quebra das unidades e o espaço do tutorial nas telas menores, conferimos novamente a indicação de recarga no quadro das 11h e os cinco passos do tutorial nas oito dimensões, em português e inglês. Também verificamos os exemplos das 12h, 15h e 17h do guia interativo. Os roteiros de teste não enviaram pontos ao ranking.

## v1.1.1 • Por que o pato para em zero?

A linha horizontal pontilhada indica **0 MW** nas corridas e nos treinos. A curva verde usa o consumo menos a solar disponível antes do corte. Na segunda rodada, a posição do ponto sob o pato é a potência da hidro mais a descarga da bateria menos a carga da bateria. Quando a hidro está em zero e a bateria em repouso, o ponto fica em zero mesmo que a curva verde esteja abaixo. No terceiro passo do tutorial, uma cidade com 34 MW de consumo e 44 MW de solar disponível oferece o exemplo de uma carga líquida de −10 MW.

A tela destaca **Carregar** se a hidro já está em zero e a bateria ainda pode absorver a sobra solar. A orientação também aparece quando o desvio ainda cabe na margem de pontuação e durante um alerta de risco. Com a bateria cheia ou carregando no limite, a interface explica o corte. O jogador não perde precisão pela parcela de corte inevitável nas condições daquele instante. A bateria tem limites diferentes de potência (12 MW) e de energia acumulada (34 MWh) na segunda rodada.

O motor de balanço, a pontuação, as séries do SIN e o ranking são os mesmos da v1.1.0. No Desafio do dia, a escala continua em GW e inclui a contribuição eólica. Os [sete testes disponíveis](./verify.cjs) incluem a referência do zero, a resposta da bateria, os limites de carga e a equivalência dos cenários históricos entre os dois idiomas.

Em 29/12/2026, passaram 107 testes por idioma, 144 testes complementares e os sete testes dos arquivos de distribuição. No Chrome, duas partidas, uma em cada idioma, chegaram à terceira rodada com as três vidas. Durante a segunda rodada, alternamos entre oito tamanhos de tela de celular em retrato e paisagem, sem usar um aparelho físico. Com a hidro em zero, a recarga de 5 MW levou o ponto a −5 MW no teste em português.

Quando a tela demora a atualizar, o modo Sobrevivência suspende o avanço da simulação para preservar as chances do jogador. Nessas condições, os 25 segundos da segunda rodada podem durar mais no relógio. O Desafio do dia mantém sua própria contagem de tempo ativo.

## v1.1.0 • Regras do Desafio do dia

- Uma única rodada de 25 segundos de jogo ativo. O tempo de leitura e as pausas ficam fora da contagem. Quadros lentos continuam contando, com pausa de proteção quando a tela trava.
- Troca à meia-noite de Brasília, com base no relógio do aparelho. O dia fica fixo ao abrir a introdução. O link `#daily` abre o desafio vigente. A opção de copiar link preserva o dia escolhido.
- Carga, solar e eólica usam os horários da mesma série. O jogo exibe GW e calcula o alvo como carga menos solar menos eólica. Usa escala linear interna de 0,5 unidade por GW. O jogador regula a oferta restante, de 0 a 90 GW. O histórico de geração hidráulica serve para comparação.
- O jogador ganha 10 pontos por segundo na faixa. O multiplicador sobe para 2 após 1,5 s seguidos e para 3 após 3 s. A faixa aceita um desvio de até 3 GW nos dias com médias horárias e 1,3 GW nas janelas da Copa. Esses valores servem à jogabilidade. O teto é 705 pontos.
- Cada data tem seu próprio ranking, com o identificador de regras `sin1`. O histórico anterior permanece separado. A publicação do resultado continua opcional e manual pelo GitHub.
- O jogo conserva a ilustração, a trilha, a sequência de Sobrevivência e os treinos. No Desafio do dia, a janela de tempo e a escala vertical se ajustam ao caso. As inclinações na tela dependem dessa escala.

## Séries do ONS

As [12 séries](./data/sin-v1.json) contêm 166 horários e 664 valores de potência. A última série de cada grupo é a curva jogável. As demais entram na comparação após a partida. Os dados estão incorporados aos dois HTML. O jogo não depende de uma consulta ao ONS em tempo real.

| Ordem | Janela histórica jogável em Brasília | Comparações | Série no gráfico de resultado |
| --- | --- | --- | --- |
| 1 | 30/08/2026 • 08h–20h | 26 e 29/08/2026 | Carga após solar e eólica |
| 2 | 19/09/2025 • 08h–20h | 31/01/2025 | Geração hidráulica |
| 3 | 05/07/2026 • 17h29–18h29 | 24/05/2026 | Carga total |
| 4 | 01/05/2026 • 08h–20h | 24/04 e 08/05/2026 | Carga após solar e eólica |
| 5 | 24/06/2026 • 18h39–20h19 | 20/05/2026 | Geração hidráulica |

O [Balanço de Energia nos Subsistemas](https://dados.ons.org.br/dataset/balanco-energia-subsistema) fornece as médias horárias da linha SIN. Cada horário marca o início do intervalo. A solar agrega a parcela distribuída estimada. As janelas da Copa usam leituras realizadas do [Energia Agora](https://www.ons.org.br/paginas/energia-agora/carga-e-geracao), selecionadas a partir do estudo da Copa, com o horário de referência do ONS.

A animação interpola linearmente as leituras. O tracejado verde mostra as lacunas de 18h04 contra a Noruega e de 19h04 e 20h04 contra a Escócia. O gráfico comparativo deixa os intervalos sem registro em aberto. Os dados representam a geração registrada, que pode diferir do potencial disponível. As comparações são descritivas e não isolam efeitos de clima, calendário ou transmissão dos jogos.

## Como conferir uma versão

O [manifesto](./version.json) registra as regras, a versão dos dados, o commit anterior e as assinaturas SHA-256 dos arquivos. O [verificador](./verify.cjs) usa apenas os módulos nativos do Node.js. Em uma cópia íntegra desta versão, execute `node --test verify.cjs` na raiz. O teste compara os dados dos dois idiomas, valida a rotação e os horários, testa a duração e confere o balanço de potência integrado no tempo. Para reproduzir a conferência dos hashes, preserve as quebras de linha originais dos arquivos.

O conjunto de desenvolvimento inclui testes de toque interrompido, pausa e retomada, virada de ano, distribuição de pontos, ranking e avanço da segunda rodada. Os ensaios móveis usam dimensões de tela simuladas em navegador. Os cinco testes do verificador podem ser repetidos diretamente a partir desta publicação.

### Verificação da v1.1.0 em 29/12/2026

Passaram 107 testes em cada idioma, 100 testes complementares e 5 testes do verificador da publicação. O ensaio da segunda rodada incluiu 64 sequências de controles em cada idioma. Os testes do ranking usaram dados simulados e não publicaram resultados.

No Chrome, cada partida passou por oito dimensões de tela em pixels CSS (320×568, 390×844, 568×320, 375×667, 360×740, 844×390, 412×915 e 667×375). Houve 535 verificações de layout, sem alertas na rodada final. Os ensaios usaram cliques automatizados e uma tentativa sem intervenção. Não medem o desempenho de aparelhos físicos.

| Cenário | Idioma no ensaio móvel | Tempo do motor | Do comando ao resultado, sem pausa |
| --- | --- | --- | --- |
| Domingo | PT | 25 s | 25,15 s |
| Período seco | EN | 25 s | 25,16 s |
| Brasil × Noruega | PT | 25 s | 25,68 s |
| Feriado | EN | 25 s | 25,73 s |
| Brasil × Escócia | PT | 25 s | 25,48 s |

O intervalo medido pelo navegador também inclui a apresentação da primeira tela e o tempo até a detecção do resultado. Os testes automatizados de fluxo e do motor percorreram os cinco cenários nos dois idiomas.

## English

Version 1.3.0 counts visits and first visits per browser across both languages. Earlier visits are unavailable. The game keeps working if the counter is offline. [Method and limitations](./en/README.md#visit-count).

Version 1.2.2 shows [Acknowledgments](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#acknowledgments) expanded by default under **Model, rules and sources**, giving the three professors equal prominence in both languages. The note for Edvaldo Santana now recognizes conversations about curtailment and its impact on consumers as well as the article that inspired the satire.

Version 1.2.1 adds [Acknowledgments](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#acknowledgments) to Mario Daher, Géremi Dranka and Edvaldo Santana under **Model, rules and sources**. In that version, the section was collapsed by default. This update leaves gameplay, SIN data, scoring and the leaderboard unchanged.

Version 1.2.0 keeps fictional net load positive. The dotted line now marks minimum conventional generation of 25 MW in the fictional city. The simulation adds 25 MW to both gross demand and fixed output. Adjustable hydro and thermal plants supply extra power. At noon, net load is 15 MW and charging absorbs the 10 MW difference. The fixed block is now part of the power balance, energy totals, replay, tutorial and guide. Percentages based on total demand, and the associated bonuses, may change. Earlier records are retained. The SIN Daily Challenge has no artificial minimum.

Version 1.1.1 labels the 0 MW line, clarifies net load in the tutorial and highlights **Charge** as hydro reaches zero when there is surplus solar and the battery can still take it. The battery in the second round can absorb up to 12 MW and store up to 34 MWh.

Version 1.1.0 introduces a single 25-second daily round with five historical Brazilian grid scenarios. The rotation starts on December 29, 2026 and changes at midnight in Brasília. The target is load minus recorded solar and wind output. Player-controlled generation is simulated. The [English guide](./en/README.md) has links to replay each case. The [dataset](./data/sin-v1.json) records timestamps, gaps, source hashes, units and rules. Run `node --test verify.cjs` in a trusted checkout of this release to verify the embedded data and both engines offline.
