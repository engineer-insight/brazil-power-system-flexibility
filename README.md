# ![Brazilian power-system operation and flexibility | Felipe Figueiró](./assets/header-en.svg)

[Português](./README.pt-BR.md) | **English** | [Felipe Figueiró’s profile](https://github.com/engineer-insight) | [ORCID](https://orcid.org/0009-0004-5838-2555) | [Curtailment and distribution](#curtailment-type-iii-plants-and-distribution-coordination) | [How to cite](./CITATION.md)

## When should a solar portfolio manager revise a delivery forecast?

Wind and solar curtailment in Brazil totalled **5.11 TWh** in September 2026, down **9.0%** from August. Wind accounted for the entire decline. Solar curtailment rose from **1.60 to 1.65 TWh** despite the shorter month.

Applying the national decline to a solar portfolio could lead a manager to overestimate how much energy the plants can deliver. Before revising a forecast, I check which plants face recurring restrictions and how much of their generation falls within those hours.

[September 2026 brief · PDF in Portuguese](./curtailment/2026-09_Curtailment_Felipe_Figueiro.pdf) · [Charts and calculations by source](./curtailment/README.md) · [Plant and contract analysis](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.md)

## Curtailment, Type III plants and distribution coordination

**Generation constraints.** For the Curtailment Index, I use half-hourly records from Brazil’s national system operator (ONS) to compare the frequency, duration and reported causes of curtailment. The ONS datasets for [wind](https://dados.ons.org.br/dataset/restricao_coff_eolica_usi) and [solar](https://dados.ons.org.br/dataset/restricao_coff_fotovoltaica) cover plants classified as Type I, II-B and II-C.

**Financial exposure.** From the ONS records I estimated total wind and solar curtailment of **8.17 TWh** between January and April 2026. Valuing that energy at Brazil’s short-term settlement price (PLD) put the exposure at **BRL 1.34 billion**. Determining whether a generator lost revenue requires hourly prices in its submarket, contract obligations and any compensation it received.

**Type III plants.** In a separate study of the events of 7 June and 23 August 2026, I compared metered output from Brazil’s electricity market operator ([CCEE](https://www.ccee.org.br/)) with reference generation for the same 1,092 plants. I found a similar drop in output on both dates at **99 plants**. The pattern helps identify sites for closer examination. Confirming a curtailment order or a local grid constraint requires operating records.

[Analysis of the two events · 26 Aug 2026](https://axionnenergia.com/leituras/operacao-sin-fronteira-distribuicao) · [Exploratory study of individual plants](https://pt.linkedin.com/posts/axionnenergia_usinas-tipo-iii-o-que-muda-quando-acompanhamos-activity-7513187660958425088-PACd)

In [Public Consultation 33/2026](https://www.gov.br/aneel/pt-br/assuntos/noticias/2026/aneel-propoe-novas-regras-para-preparar-a-rede-eletrica-para-geracao-solar-baterias-e-veiculos-eletricos), I proposed criteria for Brazil’s electricity regulator (ANEEL) to verify where and when distributed resources responded to an instruction and measure the net effect on load and generation. [Summary of my submission · 30 Nov 2026](https://axionnenergia.com/intelligence) · [Regulatory submissions](https://github.com/engineer-insight/engineer-insight/blob/main/regulatory/README.md)

## When does flexible demand help the grid?

An industrial plant may reach peak demand hours before Brazil’s National Interconnected System (SIN) needs the most power. When customers shift consumption, I also look at when the load returns. If an entire fleet of electric vehicles starts charging as soon as the peak tariff period ends, for example, the feeder could see a new peak.

| Study | What I examined |
| :--- | :--- |
| [Industrial energy management · PUCRS, 2022](https://github.com/engineer-insight/energy-decision-support/blob/main/research/2022-gamificacao-gestao-energia/Felipe_Figueiro_Gamificacao_e_Gestao_de_Energia_Sintese.pdf) | I simulated demand reductions at ten industrial sites during each site’s peak hours. Revisiting the data in 2026, I found that at most four sites would have reduced consumption in any one hour. |
| [Technical Note I · 22 Nov 2026, pp. 11 and 14](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-11-22_Nota_Tecnica_I_Tarifa_Hora_Certa.pdf) | The median rise in residual load from 15:00 to 19:00 grew from 11.24 GW in 2023 to 27.24 GW in 2026. Géremi Gilson Dranka and I examined this interval using ONS data for May through September of each year. |
| [Technical Note II · 9 Dec 2026](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-12-09_Nota_Tecnica_II_Rev3.pdf) | I simulated how the timing and duration of load recovery affect peak demand across 99 representative distribution networks. An assessment of a specific feeder requires local measurements. |

[Residual load and ramps](https://github.com/engineer-insight/engineer-insight/blob/main/research/sin-operational-regimes/README.md) · [Battery storage](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/techno-economic-models.md) · [Time-of-use tariffs](https://github.com/engineer-insight/brazil-time-of-use-tariffs)

## Press coverage

- **6 May 2026.** [*Valor Econômico*](https://valor.globo.com/brasil/noticia/2026/05/06/cortes-de-gerao-renovvel-em-abril-correspondem-a-1876-pontos-percentuais-da-energia-produzida-calcula-consultor.ghtml) reported my curtailment figures for April and the first four months of 2026. The [public summary from GESEL/UFRJ](https://gesel.ie.ufrj.br/ife/ife-diario-6406/) includes the four-month total and the PLD valuation. [XP](https://conteudos.xpi.com.br/acoes/relatorios/congresso-pode-acelerar-tramitacao-de-pdl-que-invalida-lrcap-veja-o-radar-energia-xp-maio/) and [ABDIB](https://www.abdib.org.br/noticias-do-dia-07-05-2026/) also covered the same report.
- **10 June 2026.** In a [*Valor Econômico* article reproduced by Painel Rio Verde](https://painelrioverde.wordpress.com/2026/06/10/ons-deve-acionar-plano-de-cortes-de-energia-por-mais-vezes/), I discussed how quickly other generators had to respond to the rise in residual load late in the afternoon of 7 June.

## Articles in Portuguese

- [A era da eletricidade exige olhar além da energia média](https://megawhat.uol.com.br/opiniao-da-comunidade/a-era-da-eletricidade-exige-olhar-alem-da-energia-media/) · *MegaWhat*, 4 Sep 2026 · [GESEL/UFRJ summary](https://gesel.ie.ufrj.br/ife/iecc-389/)
- [Quando a flexibilidade do consumidor também beneficia o sistema](https://canalsolar.com.br/quando-flexibilidade-consumidor-tambem-benefecia-sistema/) · *Canal Solar*, 8 Nov 2026

[ONS open data](https://dados.ons.org.br/) · [ANEEL](https://www.gov.br/aneel/pt-br) · [EPE](https://www.epe.gov.br/pt) · [Electricity markets and retail](https://github.com/engineer-insight/brazil-electricity-market) · [Research index](https://github.com/engineer-insight/engineer-insight/blob/main/research/README.md) · [Projects](https://github.com/engineer-insight/energy-decision-support/blob/main/README.md) · [Lattes CV](https://lattes.cnpq.br/5377588541788563)

---

**Copyright © 2026 Felipe Figueiró. All rights reserved.** Academic citation with attribution is welcome.
[Copyright and permitted use](./COPYRIGHT.md).
