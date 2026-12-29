# Balance the Duck Curve

**[Play in English](https://engineer-insight.github.io/brazil-power-system-flexibility/en/) · [Explore the interactive guide](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#guide) · [Português](../README.md)**

[![Balance the Duck Curve, a game by Felipe Figueiró](./capa.jpg)](https://engineer-insight.github.io/brazil-power-system-flexibility/en/)

At noon, solar power alone exceeds the city’s demand. At 17:00, even with the hydro plant at full output, the city is 9 MW short. How would you use the five hours in between?

## Your first flight

[Learn to play](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#tutorial) in five optional steps with no timer or lives to lose. Try the controls and see why hydro output can drop even while city demand rises.

Select **Play now**. Tap **−** or **+** to change the hydro target by 0.5 MW. Hold to adjust faster, or use the left and right arrow keys. Keep the dot under the duck near the green line. Look to the right to anticipate the next change. Stray too far for too long and you lose one of your three lives.

Each round ends with a recap. The next round starts in eight seconds. Choose **Pause** for more reading time or **Start now** to continue. In Survival round two, hydro tops out at 28 MW. Select **Charge** to store surplus energy and **Discharge** to cover a shortfall. The battery can offset a change in hydro output, keeping the dot on the curve. Watch battery power in MW and stored energy in MWh. Avoidable solar curtailment can cost lives even when demand is met.

Select **Practice** to try the same day again with a different strategy.

| Exercise | Try this |
| --- | --- |
| Ride the Curve | Ease off hydro as solar output rises. How much energy can you save for the evening? |
| Store the Sun | Compare one attempt with the battery idle before 15:00 and another charging from surplus power. Allow discharge after 15:00 in both. |
| Get Ready for Dusk | Change the thermal plant’s start time. How much power can it deliver by 17:00? |

## Why does the curve rise so quickly?

In **Store the Sun**, the green line shows net load, defined here as demand minus available solar power.

| Time | Demand | Solar available | Net load |
| --- | ---: | ---: | ---: |
| 12:00 | 34 MW | 44 MW | −10 MW |
| 15:00 | 38 MW | 26 MW | 12 MW |
| 17:00 | 39 MW | 2 MW | 37 MW |

Demand grows by 5 MW while solar availability drops by 42 MW. Net load rises by **47 MW in five hours**, an average ramp of 9.4 MW per hour. At 17:00 hydro can supply at most 28 MW. The battery can deliver up to 12 MW, enough to cover the 9 MW gap at that moment. How long it can keep going depends on stored energy and discharge efficiency.

After a run, compare solar curtailment, unserved energy and surplus after curtailment over the same time interval. You can replay the same scenario or share a link to let another person try it. Your history stays in your browser.

## Optional leaderboard

[View leaderboard](https://engineer-insight.github.io/brazil-power-system-flexibility/en/#ranking) · [GitHub comments](https://github.com/engineer-insight/brazil-power-system-flexibility/issues/5)

After a run, choose **Save to leaderboard** and enter a nickname. **Save here** stores your best result for that nickname in this browser, without an account. To enter the public leaderboard, choose **Join via GitHub**. Copy the code and post just that line as a comment on the leaderboard thread using your GitHub account. Return to the game and tap **Refresh**.

Your comment, nickname and GitHub profile will be public. Avoid personal details. Delete the comment to withdraw the entry. This is a casual leaderboard with self-reported scores. It shows the top 20 results per mode, one per account. Daily challenges also require matching scenarios. A higher round breaks a tie. The leaderboard uses GitHub’s public API and is subject to its rate limits. Tutorials and practice runs are excluded.

## What the results mean

Each day runs from 08:00 to 20:00 and starts with fresh resources. This fictional, single-bus system illustrates operating decisions. It does not reproduce real grid dispatch, transmission constraints, frequency or market settlements. In Brazilian Portuguese, “pagar o pato” means getting stuck with the bill. The joke is about consumers. Whether a particular cost reaches them depends on rules and contracts.

[CAISO · The duck curve](https://www.caiso.com/Documents/FlexibleResourcesHelpRenewables_FastFacts.pdf) · [ONS · Managing surplus energy (Portuguese)](https://www.ons.org.br/Paginas/faq_curtailment.aspx) · [EIA · Battery power and duration](https://www.eia.gov/todayinenergy/detail.php?id=51798). Accessed December 29, 2026.

Game concept and design by [Felipe Figueiró](https://github.com/engineer-insight). The satire draws on Edvaldo Santana’s article “Você é o ‘pato’ do setor elétrico” in Valor Econômico. Original artwork and soundtrack. DM Sans is distributed under the SIL Open Font License 1.1 included in the HTML.
