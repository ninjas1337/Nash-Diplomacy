# Nash Diplomacy: Two Rooms, One Wall

An interactive simulation of a thought experiment about diplomacy, built on game theory and simple heat transfer.

**Live demo:** https://ninjas1337.github.io/Nash-Diplomacy/

Two people heat their rooms from one shared energy supply of unknown size. A wall separates them: heat that crosses it warms the neighbor, while heat through the outer walls is lost. Run the same winter in silence and with diplomacy, and compare how long each player survives.

## What it shows

- **Silence:** each player guards against the unknown alone. Uncertainty creates worry, and heat flowing in from a warmer neighbor looks like hoarding. Worry raises the temperature each player aims for, and the supply drains faster.
- **Diplomacy:** the players talk, agree on one shared safety margin and keep the same temperature. No heat crosses the wall, so nobody has a reason to worry.

With the default settings (70% uncertainty) both players survive about 47 days in silence and about 56 days with diplomacy. In silence they run out on the same day: the shared wall ties their fates together, so hoarding buys no advantage.

The underlying game is a stag hunt: cooperation and mutual hoarding are both Nash equilibria, and beliefs about the other player decide which one is reached.

## The model

Each room is treated as a single temperature (a lumped model), warmed by a heater at its center:

```
C dT_A/dt = u_A - k_o (T_A - T_out) - k_s (T_A - T_B)
C dT_B/dt = u_B - k_o (T_B - T_out) - k_s (T_B - T_A)
```

| Parameter | Value |
| --- | --- |
| Shared wall conductance k_s | 1 |
| Outer wall conductance k_o | 1.5 |
| Room heat capacity C | 8 |
| Outside temperature | −10 °C |
| Start temperature | 18 °C |
| Survival line | 12 °C |
| Shared supply (hidden from players) | 4000 units |

The numbers are illustrative. Changing them changes the totals; in test runs, diplomacy came out ahead at every uncertainty level.

## Run locally

Open `index.html` in any modern browser. No build step or dependencies.

## References

- Nash, J. F. (1950). Equilibrium points in n-person games. *PNAS* 36(1), 48–49. https://doi.org/10.1073/pnas.36.1.48
- Nash, J. F. (1950). The bargaining problem. *Econometrica* 18(2), 155–162. https://doi.org/10.2307/1907266
- Hardin, G. (1968). The tragedy of the commons. *Science* 162(3859), 1243–1248. https://doi.org/10.1126/science.162.3859.1243
- Jervis, R. (1978). Cooperation under the security dilemma. *World Politics* 30(2), 167–214. https://doi.org/10.2307/2009958
- Diamond, D. W. and Dybvig, P. H. (1983). Bank runs, deposit insurance, and liquidity. *Journal of Political Economy* 91(3), 401–419. https://doi.org/10.1086/261155
- Ostrom, E. (1990). *Governing the Commons*. Cambridge University Press.
- Incropera, F. P. et al. (2007). *Fundamentals of Heat and Mass Transfer*, 6th ed. Wiley.

## Author

Sanjin Redzic · ORCID [0009-0006-7034-6869](https://orcid.org/0009-0006-7034-6869)

## License

MIT. See [LICENSE](LICENSE).
