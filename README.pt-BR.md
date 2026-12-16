# ![Operação e flexibilidade do sistema elétrico brasileiro | Felipe Figueiró](./assets/header-pt.svg)

**Português** | [English](./README.md) | [Perfil de Felipe Figueiró](https://github.com/engineer-insight/engineer-insight/blob/main/README.pt-BR.md) | [ORCID](https://orcid.org/0009-0004-5838-2555) | [Cortes e distribuição](#curtailment-usinas-tipo-iii-e-coordenação-da-distribuição) | [Como citar](./CITATION.md)

## Quando rever a projeção de entrega de uma carteira solar?

Em setembro de 2026, os cortes de geração eólica e solar somaram **5,11 TWh** no Brasil, queda de **9,0%** em relação a agosto. A eólica respondeu por toda a redução. Na solar, os cortes subiram de **1,60 para 1,65 TWh**, mesmo com um dia a menos no mês.

Aplicar a queda nacional a uma carteira solar poderia levar o gestor a contar com energia que as usinas não conseguiriam entregar. Antes de rever a projeção, verifico em quais usinas os cortes se repetem e quanto da produção está concentrada nesses horários.

[Boletim de setembro de 2026 · PDF](./curtailment/2026-09_Curtailment_Felipe_Figueiro.pdf) · [Gráficos e cálculos por fonte](./curtailment/README.pt-BR.md) · [Análise por usina e contrato](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.pt-BR.md)

## Curtailment, usinas Tipo III e coordenação da distribuição

**Cortes de geração.** No Curtailment Index, uso os registros de 30 minutos do Operador Nacional do Sistema Elétrico (ONS) para comparar a frequência, a duração e os motivos das restrições. As bases de [eólicas](https://dados.ons.org.br/dataset/restricao_coff_eolica_usi) e [fotovoltaicas](https://dados.ons.org.br/dataset/restricao_coff_fotovoltaica) abrangem as modalidades Tipo I, II-B e II-C.

**Exposição financeira.** Entre janeiro e abril de 2026, apurei **8,17 TWh** de energia restringida. Ao valorar esse volume pelo Preço de Liquidação das Diferenças (PLD), estimei uma exposição de **R$ 1,34 bilhão**. Para apurar se houve perda de receita para um gerador, é preciso conhecer os preços do submercado nas horas dos cortes, as obrigações contratuais e eventuais compensações.

**Usinas Tipo III.** Em um estudo separado sobre os episódios de 7 de junho e 23 de agosto de 2026, comparei séries de geração observada da [CCEE](https://www.ccee.org.br/) com referências de geração para as mesmas 1.092 usinas. Em **99 delas**, identifiquei um padrão de queda nas duas datas. A recorrência ajuda a selecionar os ativos que merecem investigação. Confirmar uma ordem de corte ou uma restrição elétrica local exige registros da operação.

[Análise dos dois episódios · 26/08/2026](https://axionnenergia.com/leituras/operacao-sin-fronteira-distribuicao) · [Resultados do estudo exploratório por usina](https://pt.linkedin.com/posts/axionnenergia_usinas-tipo-iii-o-que-muda-quando-acompanhamos-activity-7513187660958425088-PACd)

Na [Consulta Pública 33/2026 da ANEEL](https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/aneel-propoe-novas-regras-para-preparar-a-rede-eletrica-para-geracao-solar-baterias-e-veiculos-eletricos), propus critérios para verificar onde e quando os recursos distribuídos responderam a uma instrução e medir o efeito líquido sobre carga e geração. [Síntese da contribuição de 30/11/2026](https://axionnenergia.com/intelligence) · [Participação regulatória](https://github.com/engineer-insight/engineer-insight/blob/main/regulatory/README.pt-BR.md)

## Em que horário a flexibilidade ajuda a rede?

O pico de consumo de uma fábrica pode ocorrer horas antes da maior necessidade de potência no Sistema Interligado Nacional (SIN). Ao avaliar uma mudança no horário de consumo, verifico também quando essa demanda volta à rede. Se uma frota inteira começar a recarregar assim que termina o horário de ponta, por exemplo, a demanda no alimentador pode atingir um novo pico.

| Estudo | O que examinei |
| :--- | :--- |
| [Gestão do consumo industrial · PUCRS, 2022](https://github.com/engineer-insight/energy-decision-support/blob/main/research/2022-gamificacao-gestao-energia/Felipe_Figueiro_Gamificacao_e_Gestao_de_Energia_Sintese.pdf) | Simulei reduções nos picos individuais de dez unidades. Ao revisitar os dados em 2026, verifiquei que, no máximo, quatro teriam reduzido o consumo na mesma hora. |
| [Nota Técnica I · 22/11/2026, pp. 11 e 14](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-11-22_Nota_Tecnica_I_Tarifa_Hora_Certa.pdf) | Entre maio e setembro de cada ano, a mediana do aumento da carga residual do SIN das 15h às 19h passou de 11,24 GW em 2023 para 27,24 GW em 2026. Analisei essa janela com Géremi Gilson Dranka, a partir de dados do ONS. |
| [Nota Técnica II · 09/12/2026](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-12-09_Nota_Tecnica_II_Rev3.pdf) | Em 99 redes-tipo de distribuição, simulei como o horário e a duração da reposição do consumo alteram a demanda máxima. Para avaliar um alimentador específico, são necessárias medições locais. |

[Pesquisa sobre carga residual e rampas](https://github.com/engineer-insight/engineer-insight/blob/main/research/sin-operational-regimes/README.pt-BR.md) · [Armazenamento com baterias](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/techno-economic-models.pt-BR.md) · [Tarifas e baixa tensão](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/README.pt-BR.md)

## Na imprensa

- **6 de maio de 2026.** O [*Valor Econômico*](https://valor.globo.com/brasil/noticia/2026/05/06/cortes-de-gerao-renovvel-em-abril-correspondem-a-1876-pontos-percentuais-da-energia-produzida-calcula-consultor.ghtml) publicou meu levantamento dos cortes de abril e do primeiro quadrimestre. O [resumo público do GESEL/UFRJ](https://gesel.ie.ufrj.br/ife/ife-diario-6406/) traz o volume acumulado e a estimativa pelo PLD. [XP](https://conteudos.xpi.com.br/acoes/relatorios/congresso-pode-acelerar-tramitacao-de-pdl-que-invalida-lrcap-veja-o-radar-energia-xp-maio/) e [ABDIB](https://www.abdib.org.br/noticias-do-dia-07-05-2026/) repercutiram a mesma reportagem.
- **10 de junho de 2026.** Em [reportagem do *Valor Econômico* reproduzida pelo Painel Rio Verde](https://painelrioverde.wordpress.com/2026/06/10/ons-deve-acionar-plano-de-cortes-de-energia-por-mais-vezes/), comentei a rapidez com que outras fontes precisaram atender ao aumento da carga residual no fim da tarde de 7 de junho.

## Artigos

- [A era da eletricidade exige olhar além da energia média](https://megawhat.uol.com.br/opiniao-da-comunidade/a-era-da-eletricidade-exige-olhar-alem-da-energia-media/) · *MegaWhat*, 04/09/2026 · [Resumo do GESEL/UFRJ](https://gesel.ie.ufrj.br/ife/iecc-389/)
- [Quando a flexibilidade do consumidor também beneficia o sistema](https://canalsolar.com.br/quando-flexibilidade-consumidor-tambem-benefecia-sistema/) · *Canal Solar*, 08/11/2026

[Dados do ONS](https://dados.ons.org.br/) · [ANEEL](https://www.gov.br/aneel/pt-br) · [EPE](https://www.epe.gov.br/pt) · [Mercado livre e varejo](https://github.com/engineer-insight/brazil-electricity-market/blob/main/README.pt-BR.md) · [Índice de pesquisas](https://github.com/engineer-insight/engineer-insight/blob/main/research/README.pt-BR.md) · [Projetos](https://github.com/engineer-insight/energy-decision-support/blob/main/README.pt-BR.md) · [Currículo Lattes](https://lattes.cnpq.br/5377588541788563)

---

**Copyright © 2026 Felipe Figueiró. Todos os direitos reservados.** Citações acadêmicas com atribuição são bem-vindas.
[Direitos autorais e condições de uso](./COPYRIGHT.md).
