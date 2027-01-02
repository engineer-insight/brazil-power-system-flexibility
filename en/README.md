# Balance the Duck Curve

**[Play in English](https://engineer-insight.github.io/brazil-power-system-flexibility/en/) · [Explore the interactive guide](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#guide) · [Português](../README.md)**

[![Balance the Duck Curve, a game by Felipe Figueiró](./capa.jpg)](https://engineer-insight.github.io/brazil-power-system-flexibility/en/)

At noon, the city needs 15 MW beyond solar, but conventional plants must keep generating at least 25 MW. By 17:00, even with hydro at full power, the system is 9 MW short. How would you use the battery?

## Daily Challenge · Brazil’s power grid

[**Play for 25 seconds**](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#daily) · [Version history](../CHANGELOG.md) · [Data and sources](../data/sin-v1.json)

Open **Challenges → Daily Challenge**. The green line shows load on Brazil’s interconnected grid (SIN) after subtracting solar and wind output at that time. Use **−** and **+** to adjust the combined output of the other sources. Tap to change it by 1 GW or hold to move faster. Keep the dot below the duck near the green line.

One round lasts 25 seconds. Leaving the scoring band resets the multiplier. You always get to finish. Open **Compare days and review my flight** in the results to see the historical curves and your own trace.

| Challenge | Historical date | What to watch |
| --- | --- | --- |
| [An August Sunday](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#pato=daily.20261229) | Aug 30, 2026 | Compare the rise from 15:00 to 19:00 with Wednesday and Saturday. |
| [A dry-season Friday](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#pato=daily.20261230) | Sep 19, 2025 | Two Fridays with similar load had very different hydropower output. |
| [Brazil vs Norway](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#pato=daily.20261231) | Jul 5, 2026 | A rise turned into a fall within minutes. |
| [Labour Day](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#pato=daily.20270101) | May 1, 2026 | See demand pick up as solar generation drops. |
| [Brazil vs Scotland](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#pato=daily.20270102) | Jun 24, 2026 | Hydropower was already changing before kick-off. |

The challenge rotates at midnight in Brasília. The table links replay dates from the first cycle. Scores are grouped by challenge date. The curve carries the historical date.

The hourly averages come from [ONS energy balance data](https://dados.ons.org.br/dataset/balanco-energia-subsistema). The World Cup windows use [ONS intraday data](https://www.ons.org.br/paginas/energia-agora/carga-e-geracao), usually five minutes apart. Dashed green segments bridge missing observations. Comparisons illustrate specific days. Player-controlled generation is simulated.

## Your first flight

[Learn to play](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#tutorial) in five optional steps with no timer or lives to lose. Try the controls and see why hydro output can drop even while city demand rises.

Select **Play now**. Tap **−** or **+** to change the hydro target by 0.5 MW. Hold to adjust faster, or use the left and right arrow keys. Keep the dot under the duck near the green line. Look to the right to anticipate the next change. Stray too far for too long and you lose one of your three lives.

Each round ends with a recap. The next round starts in eight seconds. Choose **Pause** for more reading time or **Start now** to continue. In Survival round two, hydro tops out at 28 MW. Select **Charge** to store surplus energy and **Discharge** to cover a shortfall. The battery can offset a change in hydro output, keeping the dot on the curve. Watch battery power in MW and stored energy in MWh. Avoidable solar curtailment can cost lives even when demand is met.

**Why does the duck stop at the dotted line?** In this fictional city, conventional plants must keep generating at least **25 MW**. The dotted line marks that minimum. The hydro control adjusts extra power above it. In round 2, the dot under the duck shows the fixed 25 MW plus flexible hydro and battery discharge, minus battery charging. The gold trail follows the dot.

If the green line dips below the conventional minimum, reduce hydro and tap **Charge**. In the noon exercise, the city needs 59 MW and 44 MW of solar is available. That leaves a positive net load of 15 MW. The battery absorbs the 10 MW difference, so the dot drops to 15 MW while the plants keep producing 25 MW. With the battery idle and hydro turned all the way down, the model instead curtails 10 MW of solar, using 34 MW.

In round 2 the battery can take up to **12 MW** and store up to **34 MWh**. Remaining surplus is curtailed from solar. The green target uses available solar before curtailment. Survival excludes the portion that is unavoidable at minimum generation given the battery’s current state. The 25 MW minimum is a teaching assumption for the fictional city only. It does not apply to the historical SIN curves in the Daily Challenge.

Select **Practice** to try the same day again with a different strategy.

| Exercise | Try this |
| --- | --- |
| Ride the Curve | Ease off hydro as solar output rises. How much energy can you save for the evening? |
| Store the Sun | Compare one attempt with the battery idle before 15:00 and another charging from surplus power. Allow discharge after 15:00 in both. |
| Get Ready for Dusk | Change the thermal plant’s start time. How much power can it deliver by 17:00? |

## Why does the curve rise so quickly?

In **Store the Sun**, the green line shows net load, defined here as demand minus available solar power.

| Time | Demand | Solar available | Net load | How to balance |
| --- | ---: | ---: | ---: | --- |
| 12:00 | 59 MW | 44 MW | 15 MW | Charge at 10 MW with conventional output at its minimum. |
| 15:00 | 63 MW | 26 MW | 37 MW | Add 12 MW of hydro to the fixed 25 MW. |
| 17:00 | 64 MW | 2 MW | 62 MW | Combine the fixed 25 MW, 28 MW of hydro and 9 MW from storage. |

Demand grows by 5 MW while solar availability drops by 42 MW. Net load rises by **47 MW in five hours**, an average ramp of 9.4 MW per hour. At 17:00, fixed generation and hydro together can supply up to 53 MW. The battery can deliver up to 12 MW, enough to cover the 9 MW gap at that moment. How long it can keep going depends on stored energy and discharge efficiency.

After a run, compare solar curtailment, unserved energy and surplus after curtailment over the same time interval. You can replay the same scenario or share a link to let another person try it. Your history stays in your browser.

## Visit count

To count visits, the game saves the last opening time in this browser. Both languages share the same counter. AWS Amplify receives a first or returning visit flag. The table stores daily totals only.The game never sends your nickname or score to the counter.

The first counted visit in each browser profile counts as a new browser. Opening the game at least 30 minutes after the previous opening starts a new visit. Reloads and language switches within that window share one visit. A page visit counts even if the visitor never starts a game.

These are estimates. Multiple devices and cleared storage can inflate counts. Blocked storage, network issues, Do Not Track and Global Privacy Control can lower them. Earlier visits cannot be reconstructed. [Open without counting](https://engineer-insight.github.io/brazil-power-system-flexibility/en/?contar=0).

## Optional leaderboard

[View leaderboard](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#ranking) · [GitHub comments](https://github.com/engineer-insight/brazil-power-system-flexibility/issues/5)

After a run, choose **Save to leaderboard** and enter a nickname. **Save here** stores your best result for that nickname in this browser, without an account. To enter the public leaderboard, choose **Join via GitHub**. Copy the code and post just that line as a comment on the leaderboard thread using your GitHub account. Return to the game and tap **Refresh**.

Your comment, nickname and GitHub profile will be public. Avoid personal details. Delete the comment to withdraw the entry. This is a casual leaderboard with self-reported scores. It shows the top 20 results per mode, one per account. Daily challenges also require the same challenge date and rules version. A higher round breaks a tie. The leaderboard uses GitHub’s public API and is subject to its rate limits. Tutorials and practice runs are excluded.

## What the results mean

Outside the Daily Challenge, each day runs from 08:00 to 20:00 and starts with fresh resources. This fictional, single-bus system illustrates operating decisions. It does not reproduce real grid dispatch, transmission constraints, frequency or market settlements. In Brazilian Portuguese, “pagar o pato” means getting stuck with the bill. The joke is about consumers. Whether a particular cost reaches them depends on rules and contracts.

[CAISO · The duck curve](https://www.caiso.com/Documents/FlexibleResourcesHelpRenewables_FastFacts.pdf) · [ONS · Managing surplus energy (Portuguese)](https://www.ons.org.br/Paginas/faq_curtailment.aspx) · [EIA · Battery power and duration](https://www.eia.gov/todayinenergy/detail.php?id=51798). Accessed December 29, 2026.

[Acknowledgments](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#acknowledgments) · Mario Daher · Géremi Dranka · Edvaldo Santana

Game concept and design by [Felipe Figueiró](https://github.com/engineer-insight). The satire draws on Edvaldo Santana’s article “Você é o ‘pato’ do setor elétrico” in Valor Econômico. Original artwork and soundtrack. DM Sans is distributed under the SIL Open Font License 1.1 included in the HTML.
