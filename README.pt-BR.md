# ![Operação e flexibilidade do sistema elétrico brasileiro | Felipe Figueiró](./assets/header-pt.svg)

Operação do Sistema Interligado Nacional · [ORCID](https://orcid.org/0009-0004-5838-2555)

**Português** · [English](./README.md) · [Portfólio de pesquisa](https://github.com/engineer-insight/engineer-insight/blob/main/README.pt-BR.md) · [Como citar](./CITATION.md)

Como a flexibilidade pode conciliar mudanças nos horários de consumo e geração com as restrições físicas e econômicas do Sistema Interligado Nacional (SIN)? Esta linha de pesquisa relaciona operação, integração de renováveis e recursos do lado da demanda, considerando as diferenças entre condições sistêmicas e locais da rede.

## Resultados e implicações

- **8,17 TWh** de geração restringida entre janeiro e abril de 2026, com estimativa econômica indicativa de **R$ 1,34 bilhão** pelo PLD, em análise com dados do ONS repercutida pelo Valor Econômico em maio. Não representa perda financeira realizada.
- Em estudo exploratório de **1.092 usinas Tipo III** nos episódios de 7 de junho e 23 de agosto de 2026, 99 apresentaram padrões recorrentes de queda de geração. Recorrência não comprova causa elétrica ou comando de corte.

**Implicação prática:** o valor da flexibilidade depende de quando e onde ela pode responder às restrições. Essas evidências subsidiam avaliação de riscos de geração, observabilidade da distribuição e análise de oportunidades de armazenamento e resposta da demanda.

[Referências públicas e limitações](#curtailment-usinas-tipo-iii-e-coordenação-da-distribuição)

## Uma decisão por carteira

Como revisar a projeção de entrega de uma carteira solar quando os cortes caem no país? Em setembro de 2026, a queda veio da geração eólica. Na solar, o volume de energia restringida passou de 1,60 para 1,65 TWh. Para avaliar o efeito financeiro, examino os horários das restrições, os contratos e o submercado de cada usina.

[Análise por fonte](./curtailment/README.pt-BR.md) · [Diagnóstico de exposição de receita](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.pt-BR.md) · [Estudos de armazenamento](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/techno-economic-models.pt-BR.md)

[Projetos de Felipe Figueiró](https://github.com/engineer-insight/energy-decision-support/blob/main/README.pt-BR.md) · [Contribuições regulatórias](https://github.com/engineer-insight/engineer-insight/blob/main/regulatory/README.pt-BR.md)

## Agenda de pesquisa

| Tema | Questão de investigação |
| :--- | :--- |
| Carga e carga residual | Como as mudanças na geração e no consumo se refletem nos perfis de carga, rampas e pontas? |
| Integração de renováveis e curtailment | Em quais condições operacionais ocorre a restrição da geração e quais as implicações para a flexibilidade? |
| Armazenamento e resposta da demanda | Como BESS e cargas flexíveis podem contribuir para as necessidades do sistema e das redes? |
| Condições operacionais e econômicas | Como as condições do SIN se relacionam com os sinais econômicos e os riscos operacionais? |
| Coordenação temporal e recursos distribuídos | Quais os efeitos da coordenação do consumo, da recarga de veículos e da geração distribuída? |

## Pesquisas e publicações disponíveis

| Documento | Situação e relação com a pesquisa |
| :--- | :--- |
| [Nota Técnica I · Tarifas horárias, 22/11/2026](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-11-22_Nota_Tecnica_I_Tarifa_Hora_Certa.pdf) | Nota publicada; as pp. 11 e 14 registram a conexão com a análise da carga residual a partir de dados do ONS. |
| [Nota Técnica II · 09/12/2026](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-12-09_Nota_Tecnica_II_Rev3.pdf) | Nota publicada; redes-tipo de distribuição e sensibilidade à duração e ao horário da reposição de carga. |
| [Curtailment · Setembro de 2026](./curtailment/2026-09_Curtailment_Felipe_Figueiro.pdf) | Boletim autoral sobre os cortes por fonte. [Análise das médias diárias](./curtailment/README.pt-BR.md) e [aplicação na avaliação de exposição de receita](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.pt-BR.md). |
| [Quando a flexibilidade do consumidor também beneficia o sistema](https://canalsolar.com.br/quando-flexibilidade-consumidor-tambem-benefecia-sistema/) | Artigo público, *Canal Solar*, 2026. |
| [Gamificação na gestão de energia · Síntese do TCC de 2022 (PDF)](https://github.com/engineer-insight/energy-decision-support/blob/main/research/2022-gamificacao-gestao-energia/Felipe_Figueiro_Gamificacao_e_Gestao_de_Energia_Sintese.pdf) | Dez unidades industriais e seus horários de maior consumo. A releitura de 2026 mostra em que horas as janelas de redução simuladas coincidiam. |
| [A era da eletricidade exige olhar além da energia média](https://megawhat.uol.com.br/opiniao-da-comunidade/a-era-da-eletricidade-exige-olhar-alem-da-energia-media/) | Artigo público, *MegaWhat*, 2026. |
| [Escopo de pesquisa · SIN](https://github.com/engineer-insight/engineer-insight/blob/main/research/sin-operational-regimes/README.pt-BR.md) | Escopo e referências técnicas. |

## Curtailment, usinas Tipo III e coordenação da distribuição

Investigo os volumes, a distribuição temporal e territorial e a valoração econômica das restrições de geração renovável. Os registros de constrained-off do ONS abrangem usinas Tipo I, II-B e II-C. A análise dos recursos Tipo III requer evidências específicas, incluindo séries de geração observada e contexto operacional.

### Evidências públicas e repercussão

| Data | Registro | Evidência e alcance |
| :--- | :--- | :--- |
| 06/05/2026 | Valor Econômico: matéria sobre os cortes de abril; [registro GESEL/UFRJ](https://gesel.ie.ufrj.br/ife/ife-diario-6406/), [Radar Energia XP](https://conteudos.xpi.com.br/acoes/relatorios/congresso-pode-acelerar-tramitacao-de-pdl-que-invalida-lrcap-veja-o-radar-energia-xp-maio/) e [ABDIB](https://www.abdib.org.br/noticias-do-dia-07-05-2026/) | Cálculos atribuídos a Felipe Figueiró com base no ONS: cerca de 2,4 TWh restringidos em abril e 8,17 TWh no acumulado de janeiro a abril; estimativa econômica de R$ 1,34 bilhão a partir do PLD. Percentuais publicados dependem do denominador utilizado; não representam perdas contábeis auditadas. |
| 10/06/2026 | Valor Econômico: [ONS deve acionar plano de cortes de energia por mais vezes (reprodução pública)](https://painelrioverde.wordpress.com/2026/06/10/ons-deve-acionar-plano-de-cortes-de-energia-por-mais-vezes/) | Participação técnica na análise do evento de 07/06, envolvendo carga residual, curva do pato e necessidade de recomposição da oferta no fim da tarde. |
| 26/08/2026 | AXIONN: [Quando a operação atravessa a fronteira da distribuição](https://axionnenergia.com/leituras/operacao-sin-fronteira-distribuicao) | Análise autoral dos acionamentos envolvendo usinas Tipo III e das implicações para observabilidade e coordenação das redes. |
| Setembro de 2026 | [MegaWhat: A era da eletricidade exige olhar além da energia média](https://megawhat.uol.com.br/opiniao-da-comunidade/a-era-da-eletricidade-exige-olhar-alem-da-energia-media/); [divulgação GESEL/UFRJ](https://gesel.ie.ufrj.br/ife/iecc-389/) | Artigo autoral sobre carga líquida, rampas, localização, restrições e valor da flexibilidade. |
| Outubro de 2026 | AXIONN: [Usinas Tipo III: o que muda quando acompanhamos os mesmos ativos](https://pt.linkedin.com/posts/axionnenergia_usinas-tipo-iii-o-que-muda-quando-acompanhamos-activity-7513187660958425088-PACd) | Divulgação de estudo exploratório de 1.092 usinas acompanhadas nos episódios de 07/06 e 23/08; 99 apresentaram padrão de queda recorrente nos dois episódios. Recorrência não comprova causa ou comando de corte. |
| 08/11/2026 | [Canal Solar: Quando a flexibilidade do consumidor também beneficia o sistema](https://canalsolar.com.br/quando-flexibilidade-consumidor-tambem-benefecia-sistema/) | Artigo autoral que distingue economia individual e contribuição adicional à rede e ao sistema. |
| 30/11/2026 | CP ANEEL nº 33/2026, processo 48500.002211/2026-10: [acervo de participação regulatória](https://axionnenergia.com/intelligence) | Contribuição apresentada sobre observabilidade e coordenação dos REDs, incluindo referência física e temporal, resposta verificável, efeito líquido e critérios de avaliação. |

As referências da XP, ABDIB e GESEL à matéria de maio são repercussões da mesma investigação, não validações independentes. As referências ao Valor Econômico remetem às reproduções públicas. O estudo das usinas Tipo III é autoral e exploratório, não um resultado oficial do ONS ou da CCEE.

A valoração pelo PLD é uma referência indicativa de exposição econômica, distinta de perda financeira realizada ou compensação regulatória. A recorrência de padrões de queda de geração Tipo III não comprova, isoladamente, comando de corte ou causa elétrica específica. [Métodos e aplicações](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.pt-BR.md).

## Evidências e prática analítica

A pesquisa utiliza informações públicas do ONS e da CCEE. As referências às bases, datas, definições e limitações de cada estudo são documentadas junto às respectivas publicações. Resultados sistêmicos não constituem automaticamente evidência sobre alimentadores individuais. Simulações e cenários são diferenciados da operação observada.

Fontes institucionais: [Dados abertos do ONS](https://dados.ons.org.br/) · [CCEE](https://www.ccee.org.br/) · [ANEEL](https://www.gov.br/aneel/pt-br) · [EPE](https://www.epe.gov.br/pt).

## Conexões com as outras linhas de pesquisa

- [Tarifas e baixa tensão](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/README.pt-BR.md): sinais de preço, flexibilidade do consumo e restrições locais das redes.
- [Mercado livre e varejista](https://github.com/engineer-insight/brazil-electricity-market/blob/main/README.pt-BR.md): sinais econômicos, exposição a riscos e valor comercial da flexibilidade.
- [Portfólio integrado de pesquisa](https://github.com/engineer-insight/engineer-insight/blob/main/research/README.pt-BR.md).

## Aplicações do Curtailment Index

Os boletins acompanham a evolução dos cortes por fonte. Indicadores adicionais de frequência e duração permitem comparar regiões e períodos em estudos científicos e projetos de consultoria. A análise de uma carteira considera os horários de geração de cada usina e suas obrigações de entrega.

[Carga residual e flexibilidade](https://github.com/engineer-insight/engineer-insight/blob/main/research/sin-operational-regimes/README.pt-BR.md) · [Currículo Lattes](https://lattes.cnpq.br/5377588541788563) · [Estudos setoriais](https://axionnenergia.com/intelligence)

---

**Copyright © 2026 Felipe Figueiró. Todos os direitos reservados.** Citações acadêmicas com atribuição são bem-vindas.
[Direitos autorais e condições de uso](./COPYRIGHT.md).
