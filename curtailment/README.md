# Should lower national curtailment change a solar portfolio’s delivery forecast?

**Felipe Figueiró** · Renewable curtailment in Brazil · September 2026  
[Original brief in Portuguese · PDF, 4 pages](./2026-09_Curtailment_Felipe_Figueiro.pdf) · [Português](./README.pt-BR.md) · [Power-system operation and flexibility](../README.md)

Wind and solar curtailment totalled **5.11 TWh** in September, down **9.0%** from August. Wind accounted for the entire decline. Solar curtailment rose despite the shorter month.

Applying the national decline to a solar portfolio could overstate the energy available for delivery. A forecast revision requires evidence from the plants in that portfolio.

**Calculation method.** I grouped ONS curtailment records by generation source and month. I divided curtailed energy by reference generation to calculate the curtailment rate and used the 10th and 90th percentiles of daily rates to show variation within each month. I then compared wind and solar volumes separately.

| Page 1 · Curtailment rate | Page 3 · Volume by source |
| :---: | :---: |
| [![September curtailment of 5.11 TWh and monthly curtailment rates with the daily P10 to P90 range](./figures/curtailment-2026-09-p1.png)](./figures/curtailment-2026-09-p1.png) | [![Wind curtailment fell to 3.46 TWh in September while solar rose to 1.65 TWh](./figures/curtailment-2026-09-p3.png)](./figures/curtailment-2026-09-p3.png) |

*September 2026, pp. 1 and 3 (in Portuguese). ONS wind and solar data, excluding distributed microgeneration and minigeneration.* [Open original PDF](./2026-09_Curtailment_Felipe_Figueiro.pdf).

## Adjusting for the shorter month

| Source | August · 31 days | September · 30 days | August daily average | September daily average |
| :--- | ---: | ---: | ---: | ---: |
| Wind | 4.02 TWh | 3.46 TWh | 129.7 GWh | 115.3 GWh |
| Solar | 1.60 TWh | 1.65 TWh | 51.6 GWh | 55.0 GWh |

Average daily solar curtailment rose by about **6.6%**. This comparison adjusts for the number of days in each month. To determine whether the solar curtailment **rate** also rose, we would need the corresponding reference generation for solar plants in both months.

<details>
<summary>Calculations and interpretation</summary>

Page 3 of the brief reports monthly volumes by source. I divided each volume in GWh by the number of calendar days. The change for solar is (1,650 / 30) ÷ (1,600 / 31) − 1. The result is approximate because the published volumes are rounded. The 9.0% decline for the two sources combined comes from page 1.

September’s **26.85%** curtailment rate is the ratio of curtailed energy to reference generation for the wind and solar plants covered. The chart on page 1 plots the monthly rate alongside the 10th to 90th percentile range of daily rates within each month.

January to September 2026 curtailment reached **29.22 TWh**, up **16.3%** year on year (p. 2). The set of plants changes over time, so this increase alone cannot establish that operating conditions worsened.

</details>

## Did the national decline also occur in the plant’s region?

A generator with few plants needs to know whether restrictions recur at the sites and hours of highest production. The September brief compares volumes by energy source. An assessment of a specific connection point requires plant records and grid conditions for the same hours.

**Curtailment Index indicators.** Half-hourly records support regional comparisons of the frequency, duration and reported causes of restrictions. Recurring curtailment during peak production hours can warrant a review of portfolio delivery assumptions.

## From research to a plant-level decision

My research informs the [assessment of revenue exposure and mitigation options](https://axionnenergia.com/modelos/curtailment). Before revising a delivery assumption, I compare the same plants during the hours affected by restrictions. An equipment outage and a system constraint can produce similar generation declines but call for different responses.

The revenue effect depends on timing, the pricing submarket and the contract. The case for a local investment depends on how much exposure the proposed intervention could prevent.

[Plant and portfolio assessment](https://github.com/engineer-insight/energy-decision-support/blob/main/cases/curtailment-and-distribution.md) · [July 2026 example at AXIONN Lab](https://axionnenergia.com/lab)

## Sources and coverage

- Felipe Figueiró. [*Cortes recuam 9,0% em setembro, para 5,11 TWh*](./2026-09_Curtailment_Felipe_Figueiro.pdf). September 2026 brief. Monthly results are as published. Daily averages were calculated for this page.
- Brazilian national system operator (ONS) · [Wind](https://dados.ons.org.br/dataset/restricao_coff_eolica_usi) and [solar](https://dados.ons.org.br/dataset/restricao_coff_fotovoltaica) curtailment datasets. Catalogue pages accessed 15 December 2026. Records cover Type I, II-B and II-C plants and are subject to revision. The analysis excludes distributed microgeneration and minigeneration (MMGD). Type III plants are covered in a [separate study](../README.md#curtailment-type-iii-plants-and-distribution-coordination).

[How to cite](../CITATION.md) · [Copyright](../COPYRIGHT.md)
