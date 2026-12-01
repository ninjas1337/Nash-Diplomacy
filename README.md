# Nash Diplomacy: Two Rooms, One Wall

An interactive simulation of a thought experiment about diplomacy, built on game theory and simple heat transfer.

**Live demo:** https://ninjas1337.github.io/Nash-Diplomacy/

Two people heat their rooms from one shared energy supply of unknown size. A wall separates them: heat that crosses it warms the neighbor, while heat through the outer walls is lost. Run the same winter in silence and with diplomacy, and compare how long each player survives.

## What it shows

Choose the rooms and how the players behave, then run the winter.

**Rooms:** identical, B leaks more, B needs more warmth (15 °C instead of 12 °C), or B is larger.

**Behavior:**

- **Silence:** each player guards against the unknown alone. Uncertainty creates worry, and heat flowing in from a warmer neighbor looks like hoarding, even when the neighbor simply needs more warmth. Worry raises the temperature each player aims for, and the supply drains faster.
- **Diplomacy:** the players talk and learn each other's needs. Each room is kept at its own survival line plus one shared safety margin. Heat may still cross the wall, but both expect it.
- **Fragile diplomacy:** the players agree, but now and then one cheats by 0.5 to 1.5 °C. The wall gives the cheat away, the other answers in kind, then forgives over a few days.

## What the model finds

At 70% uncertainty (days each player survives, A / B):

| Rooms | Silence | Diplomacy | Fragile diplomacy |
| --- | --- | --- | --- |
| Identical | 47 / 47 | 56 / 56 | 55 / 55 |
| B leaks more | 39 / 39 | 45 / 45 | 45 / 45 |
| B needs more warmth | 45 / 44 | 52 / 52 | 52 / 52 |
| B is larger | 41 / 41 | 48 / 48 | 48 / 48 |

- **The agreed plan is the cheapest for the pair and the best for each player.** A search over 49 alternative temperature plans found none better for either player, for the sum, or by Nash's bargaining rule (maximizing the product of both players' gains over silence). With a shared supply, there is no real conflict of interest, only fear and misunderstanding.
- **In silence, a legitimate need is read as hoarding.** When room B needs 15 °C, player A's worry after 20 days is about a third higher than with identical rooms.
- **Cooperation survives small cheating when it can be seen.** Fragile diplomacy costs about one day compared with perfect diplomacy and stays ahead of silence whenever the supply is uncertain.
- **Heat above comfort is a stockpile.** Above about 23 °C extra heat buys no comfort, and the wall hands part of it to the neighbor.
- **A warm neighbor is a subsidy and a warning.** Your heater works less when warmth comes through the wall, but the shared supply drains faster.

The underlying game is a stag hunt: cooperation and mutual hoarding are both Nash equilibria, and beliefs about the other player decide which one is reached.

## The model

Each room is treated as a single temperature (a lumped model), warmed by a heater at its center:

```
C_A dT_A/dt = u_A - k_A (T_A - T_out) - k_s (T_A - T_B)
C_B dT_B/dt = u_B - k_B (T_B - T_out) - k_s (T_B - T_A)
```

| Rooms | Heat capacity C A / B | Outer wall loss k A / B | Survival line A / B |
| --- | --- | --- | --- |
| Identical | 8 / 8 | 1.5 / 1.5 | 12 / 12 °C |
| B leaks more | 8 / 8 | 1.5 / 2.2 | 12 / 12 °C |
| B needs more warmth | 8 / 8 | 1.5 / 1.5 | 12 / 15 °C |
| B is larger | 8 / 14 | 1.5 / 2.0 | 12 / 12 °C |

Shared wall conductance k_s = 1, outside −10 °C, start 18 °C, shared supply 4000 units (hidden from the players). Agreed temperature = survival line + 1 °C + 2 °C × uncertainty. The numbers are illustrative: changing them changes the totals, not the order of the modes.

## Run locally

Open `index.html` in any modern browser. No build step or dependencies.

## References

- Nash, J. F. (1950). Equilibrium points in n-person games. *PNAS* 36(1), 48–49. https://doi.org/10.1073/pnas.36.1.48
- Nash, J. F. (1950). The bargaining problem. *Econometrica* 18(2), 155–162. https://doi.org/10.2307/1907266
- Hardin, G. (1968). The tragedy of the commons. *Science* 162(3859), 1243–1248. https://doi.org/10.1126/science.162.3859.1243
- Jervis, R. (1978). Cooperation under the security dilemma. *World Politics* 30(2), 167–214. https://doi.org/10.2307/2009958
- Diamond, D. W. and Dybvig, P. H. (1983). Bank runs, deposit insurance, and liquidity. *Journal of Political Economy* 91(3), 401–419. https://doi.org/10.1086/261155
- Farrell, J. and Rabin, M. (1996). Cheap talk. *Journal of Economic Perspectives* 10(3), 103–118. https://doi.org/10.1257/jep.10.3.103
- Ostrom, E. (1990). *Governing the Commons*. Cambridge University Press.
- Incropera, F. P. et al. (2007). *Fundamentals of Heat and Mass Transfer*, 6th ed. Wiley.

## Author

Sanjin Redzic · ORCID [0009-0006-7034-6869](https://orcid.org/0009-0006-7034-6869)

## License

MIT. See [LICENSE](LICENSE).
