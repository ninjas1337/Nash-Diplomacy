// Tests requested by the peer review. Same physics as the page, with
// per-player behavior so that mixed profiles (one cooperates, one hoards) can be run.
const SCEN = {
  same:  { name: 'Identical',           C: [8, 8],  ko: [1.5, 1.5], Tmin: [12, 12] },
  leaky: { name: 'B leaks more',        C: [8, 8],  ko: [1.5, 2.2], Tmin: [12, 12] },
  needy: { name: 'B needs more warmth', C: [8, 8],  ko: [1.5, 1.5], Tmin: [12, 15] },
  large: { name: 'B is larger',         C: [8, 14], ko: [1.5, 2.0], Tmin: [12, 12] },
};
const DEF = { Tout: -10, T0: 18, ks: 1, E: 4000, umax: 150, G: 8, tmax: 200, dt: 0.01, wgain: 12, U: 0.7, seed: 7 };
function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

// beh: 'agree' | 'worry' | 'fragile' | {fixed: °C}
function run(sc, beh, o = {}) {
  const p = Object.assign({}, DEF, o), To = p.Tout, ks = p.ks, dt = p.dt;
  const plan = [0, 1].map(i => sc.Tmin[i] + 1 + 2 * p.U);
  const T = [p.T0 - To, p.T0 - To];
  const fear = [0, 1].map(i => beh[i] === 'worry' ? (o.fear0 !== undefined ? o.fear0[i] : (i === 0 ? 0.15 * p.U + 0.03 : 0)) : 0);
  const cheat = [0, 0], cheatEnd = [0, 0], resp = [0, 0], r = rng(p.seed);
  let E = p.E, t = 0, Eheat = 0, Eloss = 0, maxT = -99;
  const dead = [null, null];
  const stored0 = sc.C[0] * T[0] + sc.C[1] * T[1];
  let fearAt20 = null;
  while (t < p.tmax && (dead[0] === null || dead[1] === null)) {
    const tgt = [0, 1].map(i => {
      const b = beh[i];
      let v;
      if (typeof b === 'object') v = b.fixed;
      else if (b === 'agree') v = plan[i];
      else if (b === 'worry') v = Math.min(sc.Tmin[i] + 14, plan[i] + p.wgain * fear[i]);
      else v = Math.min(sc.Tmin[i] + 14, plan[i] + cheat[i] + resp[i]);
      return v - To;
    });
    let u = [0, 1].map(i => {
      if (dead[i] !== null || E <= 0) return 0;
      const v = sc.ko[i] * tgt[i] + ks * (tgt[i] - T[1 - i]) + p.G * (tgt[i] - T[i]);
      return Math.min(p.umax, Math.max(0, v));
    });
    const need = (u[0] + u[1]) * dt; if (need > E) { const k = E / need; u = u.map(x => x * k); }
    E = Math.max(0, E - (u[0] + u[1]) * dt);
    Eheat += (u[0] + u[1]) * dt; Eloss += (sc.ko[0] * T[0] + sc.ko[1] * T[1]) * dt;
    const dT = [0, 1].map(i => (u[i] - sc.ko[i] * T[i] - ks * (T[i] - T[1 - i])) / sc.C[i]);
    for (let i = 0; i < 2; i++) if (beh[i] === 'worry') {
      const inflow = ks * (T[1 - i] - T[i]);
      fear[i] = Math.min(1, Math.max(0, fear[i] + dt * (0.08 * Math.max(0, inflow) + 0.02 * p.U - 0.01 * fear[i])));
    }
    if (beh[0] === 'fragile' || beh[1] === 'fragile') {
      for (let i = 0; i < 2; i++) if (beh[i] === 'fragile') {
        if (cheat[i] > 0 && t > cheatEnd[i]) cheat[i] = 0;
        if (cheat[i] === 0 && dead[i] === null && E > 0 && r() < 0.05 * dt) { cheat[i] = 0.5 + r(); cheatEnd[i] = t + 4 + 4 * r(); }
      }
      for (let i = 0; i < 2; i++) if (beh[i] === 'fragile') {
        const j = 1 - i, dev = (T[j] - T[i]) - (plan[j] - plan[i]);
        if (t > 5 && dev > 0.3 && dev > resp[i] + 0.05) resp[i] = dev;
        resp[i] *= Math.exp(-dt / 3);
      }
    }
    for (let i = 0; i < 2; i++) T[i] += dT[i] * dt;
    t += dt;
    if (fearAt20 === null && t >= 20) fearAt20 = fear.slice();
    maxT = Math.max(maxT, T[0] + To, T[1] + To);
    for (let i = 0; i < 2; i++) if (dead[i] === null && T[i] < sc.Tmin[i] - To) dead[i] = t;
  }
  const stored1 = sc.C[0] * T[0] + sc.C[1] * T[1];
  return { S: dead.map(x => x === null ? p.tmax : x), Eheat, Eloss, dStored: stored1 - stored0, maxT, fearAt20 };
}
module.exports = { SCEN, DEF, run };
