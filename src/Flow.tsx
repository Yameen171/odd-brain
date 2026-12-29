// Smooth movement. Everything here keeps its speed when it changes direction, so nothing stops dead or jumps between poses.
import {GuyProps, Mood, P, TAU} from "./kit";

// How far a damped spring has gone x seconds after it is let go. f: speed, z: 1 no overshoot, 0.6 lively
const step = (x: number, f: number, z: number) => {
  if (x <= 0) return 0;
  const w = TAU * f; if (z >= 1) return 1 - Math.exp(-w * x) * (1 + w * x);
  const d = w * Math.sqrt(1 - z * z); return 1 - Math.exp(-z * w * x) * (Math.cos(d * x) + (z * w / d) * Math.sin(d * x));
};
// A value that heads for each target in turn: [time, value, speed?]. A new target takes over mid-move without a stop.
export type Key = [number, number, number?];
export const track = (t: number, keys: Key[], f = 1.6, z = 0.8) => keys.slice(1).reduce((v, k, i) => v + (k[1] - keys[i][1]) * step(t - k[0], k[2] ?? f, z), keys[0][1]);
export const track2 = (t: number, keys: [number, P, number?][], f = 1.6, z = 0.8): P => [track(t, keys.map((k) => [k[0], k[1][0], k[2]]), f, z), track(t, keys.map((k) => [k[0], k[1][1], k[2]]), f, z)];

// Acting: list the poses, and the body moves in order. Eyes first, then hips and chest, then hands, then hair and hat.
export type Pose = {hip?: P; handN?: P; handF?: P; lean?: number; tilt?: number; look?: P; mood?: Mood};
const REST = {hip: [0, -205] as P, handN: [40, -212] as P, handF: [-26, -212] as P, lean: 0, tilt: 0, look: [4, 0] as P};
export const act = (t: number, poses: [number, Pose, number?][], f = 1.7): Partial<GuyProps> => {
  let last = {...REST} as Required<Omit<Pose, "mood">> & {mood: Mood};
  last.mood = {};
  const full = poses.map(([at, p, k]) => { last = {...last, ...p, mood: {...last.mood, ...p.mood}}; return [at, last, k] as const; });
  const n = (g: (p: typeof last) => number, lag: number, ff = f, z = 0.72) => track(t - lag, full.map(([a, p, k]) => [a, g(p), k]), ff, z);
  const v = (g: (p: typeof last) => P, lag: number, ff = f, z = 0.68): P => [n((p) => g(p)[0], lag, ff, z), n((p) => g(p)[1], lag, ff, z)];
  const m = (k: keyof Mood) => n((p) => p.mood[k] ?? (k === "smile" ? 0.5 : 0), 0.02, 3.2, 1), clamp0 = (x: number) => Math.max(0, x);
  const lean = n((p) => p.lean, 0.04), slow = n((p) => p.lean, 0.2, 1.2, 0.35);
  return {hip: v((p) => p.hip, 0.02), lean, tilt: n((p) => p.tilt, 0.06), look: v((p) => p.look, -0.06, 3, 0.95), handN: v((p) => p.handN, 0.09), handF: v((p) => p.handF, 0.14), hair: (lean - slow) * 2.2 + Math.sin(t * 1.9) * 1.2,
    mood: {smile: m("smile"), open: clamp0(m("open")), brow: m("brow"), laugh: m("laugh"), wide: clamp0(m("wide")), lids: clamp0(m("lids"))}};
};
// Walking tied to distance, so feet never slide. k: 0 standing, 1 walking. Add `up` to the hip and swing the arms by `arm`.
export const walk = (dist: number, k: number, s = 1, a = 64) => {
  const cyc = dist / ((2 * a * s) / 0.58), one = (p: number): P => { const u = ((p % 1) + 1) % 1; if (u < 0.58) return [a - (2 * a * u) / 0.58, 0]; const q = (u - 0.58) / 0.42, e = q * q * (3 - 2 * q); return [-a + 2 * a * e, -46 * Math.sin(q * Math.PI)]; };
  const n = one(cyc), f = one(cyc + 0.5);
  return {footN: [22 * (1 - k) + n[0] * k, -20 + n[1] * k] as P, footF: [-22 * (1 - k) + f[0] * k, -20 + f[1] * k] as P, up: Math.cos(cyc * TAU * 2) * 7 * k - 4 * k, arm: Math.sin(cyc * TAU + 0.9) * 40 * k};
};
