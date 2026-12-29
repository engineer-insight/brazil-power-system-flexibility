# Equilibre a Curva do Pato

**[Jogar no navegador](https://engineer-insight.github.io/brazil-power-system-flexibility/) · [Explorar a curva interativa](https://engineer-insight.github.io/brazil-power-system-flexibility/#guia) · [Play in English](https://engineer-insight.github.io/brazil-power-system-flexibility/en/) · [English guide](./en/README.md)**

[![Equilibre a Curva do Pato, jogo de Felipe Figueiró](./capa.jpg)](https://engineer-insight.github.io/brazil-power-system-flexibility/)

Ao meio-dia, a cidade tem mais sol do que precisa. Às 17h, mesmo com a hidrelétrica no máximo, ainda faltam 9 MW. O que você faria nas cinco horas entre esses dois momentos?

## Desafio do dia · SIN

[**Jogar 25 segundos**](https://engineer-insight.github.io/brazil-power-system-flexibility/#daily) · [Histórico de versões](./CHANGELOG.md) · [Dados e fontes](./data/sin-v1.json)

Em **Desafios → Desafio do dia**, a curva verde mostra a carga do Sistema Interligado Nacional que resta depois de descontar a geração solar e a eólica do mesmo horário. **−** e **+** ajustam a entrega conjunta das demais fontes. Um toque varia 1 GW. Segure para variar mais rápido. Siga o ponto sob o pato e antecipe a próxima mudança.

Você tem uma rodada de 25 segundos. Sair da faixa interrompe o multiplicador de pontos. A partida continua até o fim. Abra **Comparar os dias e ver meu desempenho** no resultado para conferir as curvas e a sua trajetória.

| Caso do rodízio | Data no SIN | O que observar |
| --- | --- | --- |
| [Domingo](https://engineer-insight.github.io/brazil-power-system-flexibility/#pato=daily.20261229) | 30/08/2026 | Compare a subida das 15h às 19h com a da quarta e a do sábado. |
| [Sexta no período seco](https://engineer-insight.github.io/brazil-power-system-flexibility/#pato=daily.20261230) | 19/09/2025 | Duas sextas com cargas parecidas tiveram contribuições hidráulicas distintas. |
| [Brasil × Noruega](https://engineer-insight.github.io/brazil-power-system-flexibility/#pato=daily.20261231) | 05/07/2026 | A subida deu lugar a uma queda em poucos minutos. |
| [Feriado](https://engineer-insight.github.io/brazil-power-system-flexibility/#pato=daily.20270101) | 01/05/2026 | Observe a volta do consumo enquanto a geração solar cai. |
| [Brasil × Escócia](https://engineer-insight.github.io/brazil-power-system-flexibility/#pato=daily.20270102) | 24/06/2026 | A geração hidráulica já se movia antes do apito inicial. |

O desafio muda à meia-noite de Brasília. Os links da tabela fixam os dias do primeiro ciclo para permitir a repetição. A data do ranking é a do desafio. A data exibida na curva é a do dado histórico.

Usamos médias horárias do [Balanço de Energia nos Subsistemas](https://dados.ons.org.br/dataset/balanco-energia-subsistema) e leituras do [Energia Agora](https://www.ons.org.br/paginas/energia-agora/carga-e-geracao) do ONS. Na Copa, o relógio segue os horários reais das leituras, em geral a cada cinco minutos. O traço verde descontínuo marca a interpolação em lacunas. A comparação entre dias é descritiva. A entrega comandada pelo jogador é simulada.

## Primeira partida

[Aprenda a jogar](https://engineer-insight.github.io/brazil-power-system-flexibility/#tutorial) em cinco etapas opcionais, sem cronômetro nem perda de chances. Experimente os controles e descubra por que a hidro pode diminuir enquanto a cidade consome mais.

Em **Jogar agora**, ajuste a hidrelétrica com **−** e **+** ou com as setas do teclado. Um toque muda o pedido em 0,5 MW. Segure para variar mais depressa. Mantenha o ponto sob o pato perto da curva verde e olhe à direita para antecipar o próximo movimento. Desvios prolongados podem custar uma das três chances.

Ao concluir uma rodada, leia o resumo. A próxima começa em oito segundos. Escolha **Pausar** para ler com calma ou **Começar agora** para avançar. Na segunda rodada de Sobrevivência, a hidro fica limitada a 28 MW. Use **Carregar** quando houver sobra e **Entregar** quando faltar potência. A bateria pode compensar um ajuste da hidro e manter o ponto na linha. Confira o fluxo em MW e o estoque em MWh. Um corte solar evitável pode custar chances mesmo com a demanda atendida.

**Por que o pato para em 0 MW?** A linha horizontal pontilhada marca o zero. O rastro dourado mostra sua trajetória. Na segunda rodada, o ponto sob o pato representa a geração da hidro mais a descarga da bateria menos a potência de recarga. A hidro só pode descer até zero. Se a curva verde ficar abaixo do pontilhado, a solar disponível supera o consumo. Toque em **Carregar** para absorver a sobra. Com a hidro zerada e a bateria absorvendo 5 MW, por exemplo, o ponto vai a −5 MW. A cidade continua consumindo energia.

Na segunda rodada, a bateria absorve até **12 MW** e armazena até **34 MWh**. Com a hidro zerada, o jogo corta a parcela da solar que a bateria não consegue absorver naquele instante. A curva verde continua mostrando o consumo menos a solar disponível antes do corte. O cálculo dos pontos considera esse limite.

Em **Treinar**, experimente cada decisão com mais tempo.

| Treino | O que experimentar |
| --- | --- |
| Surfe a curva | Reduza a geração da hidro quando a solar subir. Observe quanto de água sobra para a tarde. |
| Guarde o sol | Compare duas partidas, uma com a bateria em repouso até as 15h e outra carregando nas sobras até as 15h. Libere a descarga a partir das 15h nas duas. |
| Antecipe a noite | Ligue a térmica em horários diferentes. Observe como a velocidade de resposta limita a geração disponível às 17h. |

## Por que a curva sobe tanto?

No treino **Guarde o sol**, a curva verde representa a carga líquida, calculada pela diferença entre a demanda e a potência solar disponível.

| Hora | Demanda | Solar disponível | Carga líquida |
| --- | ---: | ---: | ---: |
| 12h | 34 MW | 44 MW | −10 MW |
| 15h | 38 MW | 26 MW | 12 MW |
| 17h | 39 MW | 2 MW | 37 MW |

A demanda aumenta 5 MW e a disponibilidade solar cai 42 MW. A carga líquida sobe **47 MW em cinco horas**, uma rampa média de 9,4 MW por hora. Às 17h, a hidro fornece no máximo 28 MW. A bateria pode entregar até 12 MW, mas por quanto tempo consegue cobrir a diferença de 9 MW? Isso depende da energia guardada, medida em MWh, e das perdas na descarga.

No fim, abra **Ver balanço e desempenho**. Compare o corte de geração solar, a energia não atendida e o excedente após o corte em tentativas de mesma duração. Nas corridas, **Repetir o mesmo cenário** permite mudar a estratégia sem mudar as condições. Para desafiar outra pessoa, copie o link no balanço da corrida. O histórico fica no navegador.

## Ranking opcional

[Ver ranking](https://engineer-insight.github.io/brazil-power-system-flexibility/#ranking) · [Comentários no GitHub](https://github.com/engineer-insight/brazil-power-system-flexibility/issues/5)

Ao fim de uma corrida, selecione **Salvar no ranking** e digite um apelido. **Salvar aqui** guarda o melhor resultado por apelido neste navegador, sem conta. Para participar do ranking público, escolha **Participar pelo GitHub**. Copie o código e publique somente essa linha como comentário no tópico do ranking com sua conta do GitHub. Volte ao jogo e toque em **Atualizar**.

O comentário, o apelido e o perfil do GitHub ficam públicos. Evite dados pessoais. Exclua o comentário para retirar a entrada. O ranking é recreativo e as pontuações são autodeclaradas. Mostra até 20 resultados por modo, um por conta. No desafio diário, a data e a versão das regras também precisam coincidir. Empates favorecem a rodada mais alta. A consulta usa a API pública do GitHub e está sujeita aos limites do serviço. Treinos e tutorial ficam fora do placar.

## Como interpretar

Fora do Desafio do dia, o jogo usa uma cidade fictícia e dias simulados das 8h às 20h. A cada novo dia os estoques são renovados. A faixa de precisão é uma regra do jogo. O modelo não representa a rede de transmissão, a frequência elétrica, o despacho do SIN ou os custos da operação. A pergunta “Quem paga o pato?” é uma sátira. Os MWh de corte não se convertem diretamente em reais na conta de luz.

**Para saber mais** · [CAISO — curva do pato](https://www.caiso.com/Documents/FlexibleResourcesHelpRenewables_FastFacts.pdf) · [ONS — gestão de excedentes](https://www.ons.org.br/Paginas/faq_curtailment.aspx) · [EIA — potência e duração de baterias](https://www.eia.gov/todayinenergy/detail.php?id=51798). Referências consultadas em 29/12/2026.

Criação e concepção de [Felipe Figueiró](https://github.com/engineer-insight). A sátira dialoga com o artigo “Você é o ‘pato’ do setor elétrico”, de Edvaldo Santana, no Valor Econômico. Arte e trilha originais. Tipografia DM Sans sob SIL Open Font License 1.1, incluída no HTML.
