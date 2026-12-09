# Nash Diplomacy: Two Rooms, One Wall

An interactive simulation of a thought experiment about diplomacy, built on game theory and simple heat transfer.

**Live demo:** https://ninjas1337.github.io/Nash-Diplomacy/

Two people heat their rooms from one shared energy supply of unknown size. A wall separates them: heat that crosses it warms the neighbor, while heat through the outer walls is lost. Run the same winter in silence and with diplomacy, and compare how long each player survives.

This is not a simulation that proves diplomacy always beats silence. It is a minimal dynamic model that shows how information, misperception and relative goals can change strategic behavior around a physically limited shared resource.

Nothing here is a new theory. The project presents well-known results from game theory and heat transfer in a setting most people can relate to: two cold rooms sharing a wall. The intent is to show in plain terms why communication, sharing information and diplomacy beat silence, for each side and for both together. It is a foundation for that argument, not a recipe: people are far more complex than any model.

## What it shows

Choose the rooms and how the players behave, then run the winter.

**Rooms:** identical, B leaks more, B needs more warmth (15 °C instead of 12 °C), or B is larger.

**Behavior:**

- **Silence:** each player guards against the unknown alone. Uncertainty creates worry, and heat flowing in from a warmer neighbor looks like hoarding, even when the neighbor simply needs more warmth. Worry raises the temperature each player aims for, and the supply drains faster.
- **Diplomacy:** the players talk and learn each other's needs. Each room is kept at its own survival line plus one shared safety margin. Heat may still cross the wall, but both expect it.
- **Fragile diplomacy:** the players agree, but now and then one cheats by 0.5 to 1.5 °C. In the idealized model the deviation shows up as extra heat through the wall; the other answers in kind, then forgives over a few days.

## What the model finds

At 70% uncertainty (days each player survives, A / B):

| Rooms | Silence | Diplomacy | Fragile diplomacy (mean of 500 runs) |
| --- | --- | --- | --- |
| Identical | 47 / 47 | 56 / 56 | 55 / 55 |
| B leaks more | 39 / 39 | 45 / 45 | 45 / 45 |
| B needs more warmth | 45 / 44 | 52 / 52 | 52 / 52 |
| B is larger | 41 / 41 | 48 / 48 | 48 / 48 |

How the gain from talking grows with uncertainty (identical rooms, days each player survives; the gain is computed from the unrounded days):

| Uncertainty | Silence | Diplomacy | Gain from talking |
| --- | --- | --- | --- |
| 0% | 58.4 | 59.2 | +1.3% |
| 30% | 52.7 | 57.7 | +9.6% |
| 70% | 47.2 | 55.9 | +18.5% |
| 100% | 44.1 | 54.6 | +23.9% |

- **With survival days as the payoff, holding back is each player's best reply.** A 2 × 2 test of the agreed rule against the worry rule (all four room setups) and a 0.1 °C search over constant temperatures (identical and needier rooms) both show that heating no more than needed is the best reply whatever the neighbor does. Both holding back is the only Nash equilibrium; mutual hoarding is not one. The game is therefore not a stag hunt.
- **With outlasting the other as the payoff, hoarding becomes the best reply.** Both escalate, and both lose in days: in identical rooms, both at 22 °C survive about 43 days, against about 62 days at 12.1 °C. This is an arms race, but not a prisoner's dilemma in the strict sense. Measured by their own relative goal the players lose nothing, since every symmetric outcome scores zero; the loss shows only in absolute days. That gap between relative and absolute gains is what makes escalation look rational to each side (Powell, 1991).
- **The losses in silence come from the worry rule.** Worry is an assumption about people built into the model, in the spirit of Jervis's spiral model of misperception. With no heat through the shared wall (k_s = 0), silence still costs 6 to 7 days, because uncertainty alone drives the worry.
- **Unequal rooms create a common interest, not identical interests.** A needier room uses more of the shared supply, which is a real question of fairness. In the tested scenarios most of the loss comes from uncertainty and defensive overheating.
- **Visible deviations keep cooperation cheap.** Fragile diplomacy costs about 0.8 days compared with perfect diplomacy (standard deviation 0.3 days over 500 runs). In the idealized model, a lasting deviation is visible as extra heat through the wall; in real buildings, a deviation shows that something changed, not why.
- **Heat above comfort acts like a visible but leaky stockpile.** The 23 °C comfort limit is an assumption, not a model result.

### Two different problems

| | Survival as the payoff | Outlasting the other as the payoff |
| --- | --- | --- |
| Self-interest and common interest | Point the same way | Pull apart |
| What goes wrong | Misperception and uncertainty | Strategic escalation |
| What helps | Information: talking, explaining, sharing facts | Commitment: binding agreements, mutual verification and a change of goal |

The two columns match the two main rationalist explanations for war in Fearon (1995): private information with incentives to misrepresent it, and the inability to commit credibly to a mutually preferable bargain. Cheap talk carries credible information only when interests are close enough (Farrell and Rabin, 1996), so talking solves the first problem but not the second on its own. The shared wall plays three roles: it connects the players physically, it hides their intentions, and it is the channel through which deviations from an agreement can be seen.

## The model

Each room is treated as a single temperature (a lumped model), warmed by a heater at its center:

```
C_A dT_A/dt = u_A - k_A (T_A - T_out) - k_s (T_A - T_B)
C_B dT_B/dt = u_B - k_B (T_B - T_out) - k_s (T_B - T_A)
```

Adding the two equations cancels the shared wall terms: the wall moves heat between the players but loses none.

| Rooms | Heat capacity C A / B | Outer wall loss k A / B | Survival line A / B |
| --- | --- | --- | --- |
| Identical | 8 / 8 | 1.5 / 1.5 | 12 / 12 °C |
| B leaks more | 8 / 8 | 1.5 / 2.2 | 12 / 12 °C |
| B needs more warmth | 8 / 8 | 1.5 / 1.5 | 12 / 15 °C |
| B is larger | 8 / 14 | 1.5 / 2.0 | 12 / 12 °C |

Shared wall conductance k_s = 1, outside −10 °C, start 18 °C, shared supply 4000 units, explicit Euler integration with a time step of 0.01 day.

### The game

- **Players:** A and B.
- **Choice:** a target temperature, which may change over time; a heater controller follows it, limited by the supply.
- **Information:** each player knows both room temperatures and the physics, but not the remaining supply.
- **Payoff:** days until the player's own room falls below its survival line (capped at 200). The run continues until both are out. A second payoff, own days minus the neighbor's days, is used to test outlasting.

### Behavior rules

With uncertainty u between 0 and 1:

- **Agreed target:** survival line + 1 °C + 2u °C.
- **Silence:** agreed target + 12 °C × W_i (capped at survival line + 14 °C), where the worry W_i in [0, 1] follows
  `dW_i/dt = 0.08 max(0, T_j - T_i) + 0.02 u - 0.01 W_i`, with W_A(0) = 0.15u + 0.03 and W_B(0) = 0.
- **Fragile diplomacy:** agreed target + cheat + response. Cheats arrive at a rate of 0.05 per day, are 0.5 to 1.5 °C and last 4 to 8 days. After day 5, a deviation of more than 0.3 °C above the agreed temperature difference is answered by the same amount, and the answer decays with a time constant of 3 days.

### Checks

`node checks/run-checks.js` reproduces all of the following:

1. Best-response test of the agreed rule against the worry rule for every room setup.
2. Best constant temperature on a 0.1 °C grid, for own survival and for outlasting.
3. Control run with no heat through the shared wall (k_s = 0).
4. 500 Monte Carlo runs of fragile diplomacy per room setup.
5. Time steps of 0.02 to 0.0025 day change survival by less than 0.01 day; heater energy equals stored plus lost heat to about 1e-11.
6. Sensitivity over 324 combinations of supply (2000 to 8000), wall transfer k_s (0 to 3), worry strength (6 to 24 °C) and uncertainty (30 to 100%): the order diplomacy, fragile diplomacy, silence held in all of them.
7. Silence against diplomacy at 0, 30, 70 and 100% uncertainty in identical rooms, with the gain from talking.

This is not a simulation that proves diplomacy always beats silence. It is a minimal dynamic model that shows how information, misperception and relative goals can change strategic behavior around a physically limited shared resource. The numbers are illustrative.

## Run locally

Open `index.html` in any modern browser. No build step or dependencies.

## References

- Axelrod, R. (1984). *The Evolution of Cooperation*. Basic Books.
- Nash, J. F. (1950). Equilibrium points in n-person games. *PNAS* 36(1), 48–49. https://doi.org/10.1073/pnas.36.1.48
- Nash, J. F. (1950). The bargaining problem. *Econometrica* 18(2), 155–162. https://doi.org/10.2307/1907266
- Hardin, G. (1968). The tragedy of the commons. *Science* 162(3859), 1243–1248. https://doi.org/10.1126/science.162.3859.1243
- Jervis, R. (1976). *Perception and Misperception in International Politics*. Princeton University Press.
- Jervis, R. (1978). Cooperation under the security dilemma. *World Politics* 30(2), 167–214. https://doi.org/10.2307/2009958
- Farrell, J. and Rabin, M. (1996). Cheap talk. *Journal of Economic Perspectives* 10(3), 103–118. https://doi.org/10.1257/jep.10.3.103
- Fearon, J. D. (1995). Rationalist explanations for war. *International Organization* 49(3), 379–414. https://doi.org/10.1017/S0020818300033324
- Powell, R. (1991). Absolute and relative gains in international relations theory. *American Political Science Review* 85(4), 1303–1320. https://doi.org/10.2307/1963947
- Ostrom, E. (1990). *Governing the Commons*. Cambridge University Press.
- Incropera, F. P. et al. (2007). *Fundamentals of Heat and Mass Transfer*, 6th ed. Wiley.

## Author

Sanjin Redzic · ORCID [0009-0006-7034-6869](https://orcid.org/0009-0006-7034-6869)

## License

MIT. See [LICENSE](LICENSE).
