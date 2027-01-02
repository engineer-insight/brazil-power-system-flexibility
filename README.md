# Equilibre a Curva do Pato

**[Jogar no navegador](https://engineer-insight.github.io/brazil-power-system-flexibility/) · [Explorar a curva interativa](https://engineer-insight.github.io/brazil-power-system-flexibility/#guia) · [Play in English](https://engineer-insight.github.io/brazil-power-system-flexibility/en/) · [English guide](./en/README.md)**

[![Equilibre a Curva do Pato, jogo de Felipe Figueiró](./capa.jpg)](https://engineer-insight.github.io/brazil-power-system-flexibility/)

Ao meio-dia, faltam 15 MW para a solar atender a cidade. As usinas convencionais precisam manter pelo menos 25 MW. Às 17h, mesmo com a hidro no máximo, ainda faltam 9 MW. Como você usaria a bateria?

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

**Por que o pato para no pontilhado?** Na cidade simulada, as usinas convencionais precisam manter pelo menos **25 MW**. A linha pontilhada indica esse mínimo. O controle da hidro ajusta uma parcela adicional de geração. Na segunda rodada, o ponto sob o pato mostra os 25 MW fixos mais a hidro flexível e a descarga da bateria, descontada a potência de recarga. O rastro dourado segue o ponto.

Se a curva verde cair abaixo do mínimo, reduza a hidro e toque em **Carregar**. No exemplo do meio-dia, a cidade consome 59 MW e há 44 MW de solar disponível. A carga líquida é positiva, de 15 MW. A bateria absorve a diferença de 10 MW, então o ponto desce a 15 MW enquanto a geração convencional segue em 25 MW. Com a bateria em repouso e a hidro flexível zerada, o jogo corta 10 MW de solar e aproveita 34 MW.

Na segunda rodada a bateria absorve até **12 MW** e armazena até **34 MWh**. Se ainda houver sobra, o jogo corta geração solar. A curva verde considera a solar disponível antes do corte. Em Sobrevivência, o desvio que custa chances desconsidera a parcela inevitável no mínimo de geração, dado o estado atual da bateria. Os 25 MW são uma hipótese didática da cidade fictícia. O Desafio do dia com curvas históricas do SIN não usa esse limite.

Em **Treinar**, experimente cada decisão com mais tempo.

| Treino | O que experimentar |
| --- | --- |
| Surfe a curva | Reduza a geração da hidro quando a solar subir. Observe quanto de água sobra para a tarde. |
| Guarde o sol | Compare duas partidas, uma com a bateria em repouso até as 15h e outra carregando nas sobras até as 15h. Libere a descarga a partir das 15h nas duas. |
| Antecipe a noite | Ligue a térmica em horários diferentes. Observe como a velocidade de resposta limita a geração disponível às 17h. |

## Por que a curva sobe tanto?

No treino **Guarde o sol**, a curva verde representa a carga líquida, calculada pela diferença entre a demanda e a potência solar disponível.

| Hora | Demanda | Solar disponível | Carga líquida | Como equilibrar |
| --- | ---: | ---: | ---: | --- |
| 12h | 59 MW | 44 MW | 15 MW | Carregar a bateria a 10 MW com a geração no mínimo. |
| 15h | 63 MW | 26 MW | 37 MW | Somar 12 MW de hidro aos 25 MW fixos. |
| 17h | 64 MW | 2 MW | 62 MW | Usar 25 MW fixos, 28 MW de hidro e 9 MW da bateria. |

A demanda aumenta 5 MW e a disponibilidade solar cai 42 MW. A carga líquida sobe **47 MW em cinco horas**, uma rampa média de 9,4 MW por hora. Às 17h, os 25 MW fixos e os 28 MW da hidro somam 53 MW. A bateria pode entregar até 12 MW, mas por quanto tempo consegue cobrir a diferença de 9 MW? Isso depende da energia guardada, medida em MWh, e das perdas na descarga.

No fim, abra **Ver balanço e desempenho**. Compare o corte de geração solar, a energia não atendida e o excedente após o corte em tentativas de mesma duração. Nas corridas, **Repetir o mesmo cenário** permite mudar a estratégia sem mudar as condições. Para desafiar outra pessoa, copie o link no balanço da corrida. O histórico fica no navegador.

## Contagem de visitas

Para contar visitas, o jogo salva neste navegador o horário da última abertura. As versões em português e inglês compartilham a contagem. O AWS Amplify recebe a indicação de primeira visita ou retorno. A tabela guarda somente os totais por dia. O jogo não envia seu apelido nem sua pontuação ao contador.

A primeira visita registrada em cada perfil do navegador conta como um navegador novo. Abrir o jogo depois de um intervalo de pelo menos 30 minutos desde a última abertura soma uma visita. Atualizações e trocas de idioma dentro desse intervalo ficam na mesma visita. O contador mede aberturas da página, independentemente de o visitante iniciar uma partida.

Os valores são estimativas. Usar outro dispositivo ou apagar os dados do navegador pode aumentar o total. Bloqueios de armazenamento, falhas de rede, Do Not Track e Global Privacy Control podem reduzi-lo. O contador não recupera visitas anteriores à v1.3.0. [Abrir sem contar](https://engineer-insight.github.io/brazil-power-system-flexibility/?contar=0).

## Ranking opcional

[Ver ranking](https://engineer-insight.github.io/brazil-power-system-flexibility/#ranking) · [Comentários no GitHub](https://github.com/engineer-insight/brazil-power-system-flexibility/issues/5)

Ao fim de uma corrida, selecione **Salvar no ranking** e digite um apelido. **Salvar aqui** guarda o melhor resultado por apelido neste navegador, sem conta. Para participar do ranking público, escolha **Participar pelo GitHub**. Copie o código e publique somente essa linha como comentário no tópico do ranking com sua conta do GitHub. Volte ao jogo e toque em **Atualizar**.

O comentário, o apelido e o perfil do GitHub ficam públicos. Evite dados pessoais. Exclua o comentário para retirar a entrada. O ranking é recreativo e as pontuações são autodeclaradas. Mostra até 20 resultados por modo, um por conta. No desafio diário, a data e a versão das regras também precisam coincidir. Empates favorecem a rodada mais alta. A consulta usa a API pública do GitHub e está sujeita aos limites do serviço. Treinos e tutorial ficam fora do placar.

## Como interpretar

Fora do Desafio do dia, o jogo usa uma cidade fictícia e dias simulados das 8h às 20h. A cada novo dia os estoques são renovados. A faixa de precisão é uma regra do jogo. O modelo não representa a rede de transmissão, a frequência elétrica, o despacho do SIN ou os custos da operação. A pergunta “Quem paga o pato?” é uma sátira. Os MWh de corte não se convertem diretamente em reais na conta de luz.

**Para saber mais** · [CAISO — curva do pato](https://www.caiso.com/Documents/FlexibleResourcesHelpRenewables_FastFacts.pdf) · [ONS — gestão de excedentes](https://www.ons.org.br/Paginas/faq_curtailment.aspx) · [EIA — potência e duração de baterias](https://www.eia.gov/todayinenergy/detail.php?id=51798). Referências consultadas em 29/12/2026.

[Agradecimentos](https://engineer-insight.github.io/brazil-power-system-flexibility/#agradecimentos) · Mario Daher · Géremi Dranka · Edvaldo Santana

Criação e concepção de [Felipe Figueiró](https://github.com/engineer-insight). A sátira dialoga com o artigo “Você é o ‘pato’ do setor elétrico”, de Edvaldo Santana, no Valor Econômico. Arte e trilha originais. Tipografia DM Sans sob SIL Open Font License 1.1, incluída no HTML.
