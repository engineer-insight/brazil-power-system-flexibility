# ![Brazilian power-system operation and flexibility | Felipe Figueiró](./assets/header-en.svg)

Brazil’s National Interconnected System · [ORCID](https://orcid.org/0009-0004-5838-2555)

[Português](./README.pt-BR.md) · **English** · [Research portfolio](https://github.com/engineer-insight) · [Citation guide](./CITATION.md)

How can flexibility help reconcile the changing timing of electricity demand and generation with the physical and economic constraints of Brazil's interconnected power system? This research area connects system operation, renewable integration and demand-side resources, with attention to the differences between system-wide and local network conditions.

## Findings and implications

- **8.17 TWh** of restricted generation in January–April 2026, with an indicative economic valuation based on Brazil's short-term settlement price (PLD) of **BRL 1.34 billion**, in an analysis using data from Brazil's national system operator (ONS), reported by Valor Econômico in May. This is not realized financial loss.
- In an exploratory analysis of **1,092 Type III plants** (not centrally dispatched) during the 7 June and 23 August 2026 events, 99 showed recurring generation-drop patterns. Recurrence does not establish an electrical cause or a curtailment instruction.

**Practical implication:** the value of flexibility depends on when and where it can respond to constraints. This evidence informs generation-risk assessment, distribution observability and the evaluation of storage and demand-response opportunities.

[Public references and limitations](#curtailment-type-iii-plants-and-distribution-coordination)

## A portfolio decision

How should a solar portfolio manager revise a delivery forecast when national curtailment falls? Wind accounted for the September 2026 decline. Solar curtailment rose from 1.60 to 1.65 TWh. I assess the revenue implications using the hours affected, contract terms and each plant’s pricing submarket.

[Analysis by source](./curtailment/README.md) · [Revenue exposure assessment](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.md) · [Battery storage studies](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/techno-economic-models.md)

[Projects by Felipe Figueiró](https://github.com/engineer-insight/energy-decision-support/blob/main/README.md) · [Regulatory submissions](https://github.com/engineer-insight/engineer-insight/blob/main/regulatory/README.md)

## Research agenda

| Theme | Analytical question |
| :--- | :--- |
| Demand and residual load | How are changes in generation and consumption reflected in load profiles, ramps and peaks? |
| Renewable integration and curtailment | Under which operational conditions is generation constrained, and what are the implications for flexibility? |
| Storage and demand response | How can batteries and flexible loads contribute to system and network requirements? |
| Operational-economic conditions | How do system conditions relate to economic signals and operational risks? |
| Time coordination and distributed resources | What are the implications of coordinated consumption, EV charging and distributed generation? |

## Public research and publications

| Document | Status and relevance |
| :--- | :--- |
| [Technical Note I · Time-of-use tariffs, 22 Nov 2026](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-11-22_Nota_Tecnica_I_Tarifa_Hora_Certa.pdf) | Published technical note; pp. 11 and 14 document the connection to ONS-based residual-load analysis. |
| [Technical Note II · 9 Dec 2026](https://github.com/engineer-insight/brazil-time-of-use-tariffs/blob/main/publications/2026-12-09_Nota_Tecnica_II_Rev3.pdf) | Published technical note; representative distribution-network curves and sensitivity to the timing and concentration of load restoration. |
| [Curtailment · September 2026](./curtailment/2026-09_Curtailment_Felipe_Figueiro.pdf) | Original brief in Portuguese. [Daily averages by source](./curtailment/README.md) and [application to revenue exposure](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.md). |
| [When consumer flexibility also benefits the power system](https://canalsolar.com.br/quando-flexibilidade-consumidor-tambem-benefecia-sistema/) | Public article, *Canal Solar*, 2026 (Portuguese). |
| [Gamification in energy management · 2022 MBA project brief (PDF, Portuguese)](https://github.com/engineer-insight/energy-decision-support/blob/main/research/2022-gamificacao-gestao-energia/Felipe_Figueiro_Gamificacao_e_Gestao_de_Energia_Sintese.pdf) | Peak demand at ten industrial sites. A 2026 analysis shows when their simulated reduction windows overlapped. |
| [The age of electricity calls for looking beyond average consumption](https://megawhat.uol.com.br/opiniao-da-comunidade/a-era-da-eletricidade-exige-olhar-alem-da-energia-media/) | Public article, *MegaWhat*, 2026 (Portuguese). |
| [Research scope · SIN](https://github.com/engineer-insight/engineer-insight/blob/main/research/sin-operational-regimes/README.md) | Research scope and technical references. |

## Curtailment, Type III plants and distribution coordination

I examine the volumes, temporal and geographical distribution, and economic valuation of renewable generation restrictions. ONS constrained-off records cover Type I, II-B and II-C plants. Analysis of Type III resources requires distinct evidence, including observed generation series and system operating conditions.

### Public evidence and industry coverage

| Date | Record | Evidence and scope |
| :--- | :--- | :--- |
| 6 May 2026 | Valor Econômico: April curtailment coverage; [GESEL/UFRJ record](https://gesel.ie.ufrj.br/ife/ife-diario-6406/), [XP Energy Radar](https://conteudos.xpi.com.br/acoes/relatorios/congresso-pode-acelerar-tramitacao-de-pdl-que-invalida-lrcap-veja-o-radar-energia-xp-maio/) and [ABDIB](https://www.abdib.org.br/noticias-do-dia-07-05-2026/) | ONS-based calculations attributed to Felipe Figueiró: approximately 2.4 TWh restricted in April and 8.17 TWh in January–April; estimated economic value of BRL 1.34 billion using PLD as a reference. Reported rates depend on the denominator; these are not audited financial losses. |
| 10 Jun 2026 | Valor Econômico: [ONS deve acionar plano de cortes de energia por mais vezes (public reproduction)](https://painelrioverde.wordpress.com/2026/06/10/ons-deve-acionar-plano-de-cortes-de-energia-por-mais-vezes/) | Technical contribution on the 7 June event, residual load, the duck curve and late-afternoon supply recovery requirements. |
| 26 Aug 2026 | AXIONN: [Quando a operação atravessa a fronteira da distribuição](https://axionnenergia.com/leituras/operacao-sin-fronteira-distribuicao) | Author's analysis of events involving Type III plants and implications for distribution-network observability and coordination. |
| Sep 2026 | [MegaWhat: A era da eletricidade exige olhar além da energia média](https://megawhat.uol.com.br/opiniao-da-comunidade/a-era-da-eletricidade-exige-olhar-alem-da-energia-media/); [GESEL/UFRJ coverage](https://gesel.ie.ufrj.br/ife/iecc-389/) | Authored article on residual load, ramps, location, constraints and flexibility value. |
| Oct 2026 | AXIONN: [Usinas Tipo III: o que muda quando acompanhamos os mesmos ativos](https://pt.linkedin.com/posts/axionnenergia_usinas-tipo-iii-o-que-muda-quando-acompanhamos-activity-7513187660958425088-PACd) | Public summary of exploratory analysis of 1,092 plants in the 7 June and 23 August events; 99 showed recurring drop patterns in both. Recurrence does not establish the cause or a curtailment instruction. |
| 8 Nov 2026 | [Canal Solar: Quando a flexibilidade do consumidor também beneficia o sistema](https://canalsolar.com.br/quando-flexibilidade-consumidor-tambem-benefecia-sistema/) | Authored article distinguishing individual savings from additional network and system benefits. |
| 30 Nov 2026 | ANEEL Public Consultation 33/2026, case 48500.002211/2026-10: [regulatory participation record](https://axionnenergia.com/intelligence) | Submission on distributed-resource observability and coordination, including physical and temporal reference, verifiable response, net effects and assessment criteria. |

XP, ABDIB and GESEL coverage of the May report refers to the same investigation, not independent validation. References to Valor Econômico link to publicly accessible reproductions. The Type III analysis is independent and exploratory, not an official ONS or CCEE result.

PLD-based valuation indicates economic exposure rather than realized financial losses or regulatory compensation. Recurring generation-drop patterns in Type III plants do not independently establish curtailment instructions or specific electrical causes. [Methods and applications](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.md).

## Evidence and analytical practice

The research draws on public information from ONS and CCEE. Study-specific data references, dates, definitions and limitations are documented with the respective publications. System-level results are not automatically evidence of conditions on individual feeders. Simulations and scenarios are distinguished from observed system operation.

Primary-source entry points: [ONS open data](https://dados.ons.org.br/) · [CCEE](https://www.ccee.org.br/) · [ANEEL](https://www.gov.br/aneel/pt-br) · [EPE](https://www.epe.gov.br/pt).

## Connections to other research areas

- [Tariffs and low-voltage consumers](https://github.com/engineer-insight/brazil-time-of-use-tariffs): price signals, flexible demand and local distribution-network constraints.
- [Electricity markets and retail competition](https://github.com/engineer-insight/brazil-electricity-market): economic signals, exposure to risk and the commercial value of flexibility.
- [Integrated research portfolio](https://github.com/engineer-insight/engineer-insight/blob/main/research/README.md).

## Curtailment Index applications

The briefs track curtailment by energy source. Additional indicators of frequency and duration support comparisons across regions and periods in research and consulting. Portfolio assessments account for each plant’s generation profile and delivery obligations.

[Residual load and flexibility](https://github.com/engineer-insight/engineer-insight/blob/main/research/sin-operational-regimes/README.md) · [Lattes CV](https://lattes.cnpq.br/5377588541788563) · [AXIONN research](https://axionnenergia.com/intelligence)

---

**Copyright © 2026 Felipe Figueiró. All rights reserved.** Academic citation with attribution is welcome.
[Copyright and permitted use](./COPYRIGHT.md).
