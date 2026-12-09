// Reproduces the checks reported in the README. Run with: node checks/run-checks.js
// Takes a few minutes. Survival days are the payoff unless stated otherwise.
const { SCEN, run } = require('./model.js');
const f1 = x => x.toFixed(1), sum = S => S[0] + S[1];
const U = 0.7, w0 = 0.15 * U + 0.03;

console.log('1. Best replies between the agreed rule (coop) and the worry rule (hoard), uncertainty 70%');
for (const k in SCEN) {
  const sc = SCEN[k], M = {};
  for (const a of ['agree', 'worry']) for (const b of ['agree', 'worry']) M[a + b] = run(sc, [a, b], { fear0: [w0, w0] }).S;
  const brA = [M.agreeagree[0] >= M.worryagree[0], M.agreeworry[0] >= M.worryworry[0]];
  const brB = [M.agreeagree[1] >= M.agreeworry[1], M.worryagree[1] >= M.worryworry[1]];
  console.log(`   ${sc.name}: (coop,coop) ${f1(M.agreeagree[0])}/${f1(M.agreeagree[1])}, (coop,hoard) ${f1(M.agreeworry[0])}/${f1(M.agreeworry[1])}, (hoard,coop) ${f1(M.worryagree[0])}/${f1(M.worryagree[1])}, (hoard,hoard) ${f1(M.worryworry[0])}/${f1(M.worryworry[1])}; coop is best reply for A: ${brA.every(Boolean)}, for B: ${brB.every(Boolean)}`);
}

console.log('2. Best constant temperature for A (0.1 °C grid) against fixed B, identical rooms');
for (const TB of [12.5, 14.4, 18]) {
  let own = null, rel = null;
  for (let a = 0.1; a <= 12.001; a += 0.1) {
    const TA = 12 + a, S = run(SCEN.same, [{ fixed: TA }, { fixed: TB }], { dt: 0.02 }).S;
    if (!own || S[0] > own.S) own = { TA, S: S[0] };
    if (!rel || S[0] - S[1] > rel.r) rel = { TA, r: S[0] - S[1] };
  }
  console.log(`   B at ${TB} °C: best for own survival ${f1(own.TA)} °C, best for outlasting B ${f1(rel.TA)} °C`);
}
console.log(`   Both at 12.1 °C: ${run(SCEN.same, [{ fixed: 12.1 }, { fixed: 12.1 }]).S.map(f1).join('/')} days; both at 22 °C: ${run(SCEN.same, [{ fixed: 22 }, { fixed: 22 }]).S.map(f1).join('/')} days`);

console.log('3. No heat through the shared wall (ks = 0)');
for (const k in SCEN) { const sc = SCEN[k]; console.log(`   ${sc.name}: silence ${run(sc, ['worry', 'worry'], { ks: 0 }).S.map(f1).join('/')}, diplomacy ${run(sc, ['agree', 'agree'], { ks: 0 }).S.map(f1).join('/')}`); }

console.log('4. Fragile diplomacy, 500 random runs (player A)');
for (const k in SCEN) {
  const sc = SCEN[k], A = [];
  for (let s = 1; s <= 500; s++) A.push(run(sc, ['fragile', 'fragile'], { seed: s, dt: 0.02 }).S[0]);
  const m = A.reduce((x, y) => x + y) / A.length, sd = Math.sqrt(A.reduce((x, y) => x + (y - m) ** 2, 0) / (A.length - 1));
  console.log(`   ${sc.name}: mean ${f1(m)} days, sd ${sd.toFixed(2)}; diplomacy ${f1(run(sc, ['agree', 'agree']).S[0])}, silence ${f1(run(sc, ['worry', 'worry']).S[0])}`);
}

console.log('5. Time step and energy balance (B needs more warmth, silence)');
for (const dt of [0.02, 0.01, 0.005, 0.0025]) { const R = run(SCEN.needy, ['worry', 'worry'], { dt }); console.log(`   dt ${dt}: ${R.S.map(x => x.toFixed(2)).join('/')} days, energy residual ${(R.Eheat - R.Eloss - R.dStored).toExponential(1)}`); }

console.log('6. Sensitivity: does diplomacy > fragile (mean of 10) > silence hold?');
let n = 0, bad = 0;
for (const k in SCEN) for (const E of [2000, 4000, 8000]) for (const ks of [0, 1, 3]) for (const wgain of [6, 12, 24]) for (const u of [0.3, 0.7, 1.0]) {
  const o = { E, ks, wgain, U: u, dt: 0.02 }, sc = SCEN[k];
  const d = sum(run(sc, ['agree', 'agree'], o).S), si = sum(run(sc, ['worry', 'worry'], o).S);
  let fr = 0; for (let s = 1; s <= 10; s++) fr += sum(run(sc, ['fragile', 'fragile'], Object.assign({ seed: s }, o)).S) / 10;
  n++; if (!(d >= fr && fr > si)) bad++;
}
console.log(`   ${n} combinations, ${bad} exceptions`);

console.log('7. Gain from talking against uncertainty, identical rooms (player A)');
for (const u of [0, 0.3, 0.7, 1.0]) {
  const si = run(SCEN.same, ['worry', 'worry'], { U: u }).S[0], d = run(SCEN.same, ['agree', 'agree'], { U: u }).S[0];
  console.log(`   ${Math.round(u * 100)}%: silence ${f1(si)}, diplomacy ${f1(d)} days, gain ${f1((d / si - 1) * 100)}%`);
}
