import {AbsoluteFill, Audio, Composition, interpolate, random, staticFile, useCurrentFrame} from "remotion";
import v from "./eiffel-open.json";
import {CORAL, CREAM, Captions, FPS, Guy, INK, P, TEAL, YELLOW, clamp, cue, ramp, useFont, wobble} from "./kit";
import {CineDefs, Cloud, Deep} from "./Cinema";
import {act, track, walk} from "./Flow";
import {Balloon, Cat, Gulls, Pigeons, Smoke, Sparkle} from "./eiffel/rich";

// The man who sold the Eiffel Tower: opening, one unbroken shot, widescreen.
const END = v.total, FL = 930, w = (l: number, x: string) => cue(v, l, x);
const T = {tag: w(1, "sees") + 0.05, side: w(2, "It"), reach: w(2, "And") - 0.25, pluck: w(2, "sale.") - 0.05, go: w(2, "sale.") + 0.75, give: w(3, "pays") - 0.1, cash: w(3, "cash.") - 0.55, out: w(4, "So") - 0.5, look: w(4, "big,") - 0.35, smart: w(4, "smart?") - 0.2};
const mixP = (a: P, b: P, u: number): P => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u];

// ---- the tower, 1000 tall, origin at the middle of its base
const half = (h: number) => 6 + 214 * Math.pow(1 - h, 3.1) + 30 * (1 - h) * h, inner = (h: number) => h < 0.4 ? half(h) * (0.6 - h * 0.35) : 0;
const Leg: React.FC<{m: 1 | -1; lit: string; dark: string}> = ({m, lit, dark}) => {
  const hs = Array.from({length: 25}, (_, i) => Math.pow(i / 24, 1.15) * 0.42), out = hs.map((h) => [m * half(h), -h * 1000]), inn = hs.map((h) => [m * inner(h), -h * 1000]), c = m > 0 ? lit : dark;
  return <g><path d={`M${out.map((p) => p.join(" ")).join("L")}L${[...inn].reverse().map((p) => p.join(" ")).join("L")}Z`} fill={c} opacity={0.42} />
    <path d={hs.slice(1).map((_, i) => `M${out[i].join(" ")}L${inn[i + 1].join(" ")}M${inn[i].join(" ")}L${out[i + 1].join(" ")}M${out[i].join(" ")}L${inn[i].join(" ")}`).join("")} stroke={c} strokeWidth={5} />
    <path d={`M${out.map((p) => p.join(" ")).join("L")}M${inn.map((p) => p.join(" ")).join("L")}`} stroke={c} strokeWidth={8.1} fill="none" strokeLinejoin="round" /></g>;
};
export const Tower: React.FC<{lit?: string; dark?: string}> = ({lit = "#a8613f", dark = "#5b2f49"}) => {
  const hs = Array.from({length: 30}, (_, i) => 0.42 + (i / 29) * 0.53), L = hs.map((h) => [-half(h), -h * 1000]), R = hs.map((h) => [half(h), -h * 1000]);
  const deck = (h: number, k: number, d: number) => <g><rect x={-half(h) - k} y={-h * 1000 - d} width={(half(h) + k) * 2} height={d} rx={4} fill={dark} /><rect x={-half(h) - k} y={-h * 1000 - d} width={(half(h) + k) * 2} height={7} rx={3} fill="#ffcf8f" /><rect x={half(h) * 0.2} y={-h * 1000 - d + 7} width={half(h) * 0.8 + k} height={d - 7} fill={lit} /></g>;
  return <g><Leg m={-1} lit={lit} dark={dark} /><Leg m={1} lit={lit} dark={dark} /><path d="M-128 0Q-118 -168 0 -172Q118 -168 128 0" fill="none" stroke={lit} strokeWidth={8.1} /><path d="M-112 0Q-104 -148 0 -152Q104 -148 112 0" fill="none" stroke={dark} strokeWidth={6} />
    <path d={`M${L.map((p) => p.join(" ")).join("L")}L${[...R].reverse().map((p) => p.join(" ")).join("L")}Z`} fill={dark} opacity={0.55} /><path d={hs.slice(1).map((_, i) => `M${L[i].join(" ")}L${R[i + 1].join(" ")}M${R[i].join(" ")}L${L[i + 1].join(" ")}`).join("")} stroke={lit} strokeWidth={4.5} />
    <path d={`M${L.map((p) => p.join(" ")).join("L")}`} stroke={dark} strokeWidth={5.6} fill="none" /><path d={`M${R.map((p) => p.join(" ")).join("L")}`} stroke="#ffb070" strokeWidth={5.6} fill="none" />
    {deck(0.19, 14, 26)}{deck(0.385, 11, 20)}{deck(0.93, 11, 16)}<path d="M-13 -946Q0 -985 13 -946Z" fill={lit} /><path d="M0 -960V-1030" stroke={dark} strokeWidth={6} strokeLinecap="round" />
    {[-1, 1].map((m) => <path key={m} d={`M${m * 118} 14V-6H${m * 232}V14Z`} fill="#c98f6b" stroke={dark} strokeWidth={4} />)}</g>;
};

// ---- Paris rooftops with zinc mansards and chimney pots
export const Roofs: React.FC<{seed: string; y: number; n: number; hMin: number; hMax: number; wall: string; roof: string; rim: string; win: string}> = ({seed, y, n, hMin, hMax, wall, roof, rim, win}) => <g>{Array.from({length: n}, (_, i) => {
  const bw = 5200 / n, x = -900 + i * bw, ww = bw * 1.02, h = hMin + random(seed + i) * (hMax - hMin), top = y - h, rh = ww * (0.2 + random(seed + "r" + i) * 0.12), c = Math.max(2, Math.round(ww / 58));
  return <g key={i}><rect x={x} y={top} width={ww} height={h + 700} fill={wall} /><path d={`M${x - 5} ${top}L${x + ww * 0.09} ${top - rh}H${x + ww * 0.91}L${x + ww + 5} ${top}Z`} fill={roof} /><path d={`M${x + ww * 0.09} ${top - rh}H${x + ww * 0.91}L${x + ww + 5} ${top}`} stroke={rim} strokeWidth={4} fill="none" />
    {[0.2, 0.72].map((u, k) => random(seed + "c" + i + k) > 0.35 && <g key={u}><rect x={x + ww * u} y={top - rh - 34} width={26} height={38} fill={wall} /><rect x={x + ww * u + 21} y={top - rh - 34} width={5} height={38} fill={rim} />{[3, 15].map((q) => <rect key={q} x={x + ww * u + q} y={top - rh - 48} width={8} height={15} fill={roof} />)}</g>)}
    {Array.from({length: c}, (_, k) => <g key={k}><rect x={x + (k + 0.5) * ww / c - 9} y={top - rh * 0.72} width={18} height={rh * 0.5} rx={8} fill={random(`${seed}d${i}${k}`) > 0.6 ? win : wall} />{[0, 1, 2].map((r) => <rect key={r} x={x + (k + 0.5) * ww / c - 9} y={top + 20 + r * 54} width={18} height={32} fill={random(`${seed}w${i}${k}${r}`) > 0.62 ? win : roof} opacity={0.85} />)}</g>)}</g>; })}</g>;

// ---- people
export const SUIT = {body: "#3d3778", dark: "#2b2659", lite: "#8f86d8", near: "#4b448f", far: "#2b2659"}, WORK = {body: TEAL, dark: "#3f958b", lite: "#a6e8dd", near: "#6fd0c3", far: "#3f958b"};
export const TopHat = <g><path d="M-62 8L-54 -128Q0 -146 62 -128L66 8Z" fill="#2a2556" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M34 -134L62 -128L66 8H40Z" fill="#6a60b5" /><path d="M-62 -14Q0 2 65 -16L66 10Q0 26 -62 10Z" fill={CORAL} stroke={INK} strokeWidth={6} /><path d="M-116 14Q0 44 122 10Q132 -4 108 -4Q0 22 -100 0Q-126 0 -116 14Z" fill="#2a2556" stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>;
export const Cap = <g><path d="M-92 22Q-104 -62 0 -66Q92 -64 96 6Q10 34 -92 22Z" fill="#7a5a86" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M30 14Q96 -8 142 24Q100 40 40 32Z" fill="#5d4269" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M20 -56Q66 -48 78 -16" stroke="#b893c4" strokeWidth={5.6} fill="none" strokeLinecap="round" /></g>;
export const Stache = <path d="M8 -430Q34 -452 52 -440Q72 -452 98 -430Q74 -418 52 -428Q32 -418 8 -430Z" fill={INK} />;
export const Notes = <g transform="rotate(-8)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-52} y={-30 - i * 9} width={104} height={48} rx={5} fill={i % 2 ? "#8fd6a4" : "#a9e6b9"} stroke={INK} strokeWidth={6} />)}<circle cy={-33} r={13} fill="#6bb885" /><rect x={-13} y={-60} width={14} height={78} fill={YELLOW} stroke={INK} strokeWidth={4} /></g>;
export const toy = (k = 1) => <g transform={`translate(0 -6) scale(${0.3 * k})`}><g transform="translate(-8 0)" opacity={0.9}><path d="M-236 26H236V-8H-236Z" fill={INK} /></g><Tower lit="#ffb25e" dark="#8a4a3c" /></g>;

const LX = 560, DX = 2260, S = 0.86;
// where a hand really is on screen, with the lean of the body included
const palm = (x: number, m: 1 | -1, hip: P, h: P, lean: number): P => { const a = lean * Math.PI / 180, dy = h[1] + 190; return [x + m * S * (hip[0] + h[0] * Math.cos(a) - dy * Math.sin(a)), FL + S * (hip[1] + 205 - 190 + h[0] * Math.sin(a) + dy * Math.cos(a))]; };
export const Shot: React.FC<{t: number; more?: {step: number; two: number; you: number; hat: number}}> = ({t, more}) => {
  const FAR = 9e3, m = more ?? {step: FAR, two: FAR, you: FAR, hat: FAR};
  // camera: comes down out of the clouds, leans in, travels with him, then pulls back. One path, never a cut.
  const y = track(t, [[0, -1420], [0.15, 48, 0.3], [m.you - 0.35, -82, 0.75]], 0.3, 1) + Math.sin(t * 0.7) * 5, z = track(t, [[0, 1.05], [w(1, "sees") - 0.6, 1.3, 0.34], [T.go - 0.1, 1.12, 0.4], [T.give - 0.9, 1.34, 0.4], [T.out, 0.93, 0.26], [m.step, 1.12, 0.3], [m.two, 1.3, 0.3], [m.you - 0.35, 2.05, 0.75]], 0.4, 1);
  const lx = track(t, [[0, LX], [T.go, DX - 300, 0.28]], 0.28, 1), x = track(t, [[0, 60], [w(1, "sees") - 0.6, -110, 0.34], [T.go + 0.05, 1140, 0.3], [T.out, 1080, 0.3], [m.you - 0.35, 1010, 0.75]], 0.34, 1) + Math.sin(t * 0.5) * 6;
  const L = {z, x, y, fx: 960, fy: 640}, day = track(t, [[0, 0], [T.go, 1, 0.3]], 0.3, 1);
  // tower: stands on the skyline (depth 0.5) until he picks it like a flower and it swings into his hand
  const D = 0.5, zk = 1 + (z - 1) * D, base: P = [1330, 850], scr: P = [960 + zk * (base[0] - 960 - x * D), 640 + zk * (base[1] - 640 - y * D)], near: P = [(scr[0] - 960) / z + 960 + x, (scr[1] - 640) / z + 640 + y];
  const pk = interpolate(t, [T.pluck, T.pluck + 0.62], [0, 1], {...clamp, easing: (u) => 1 - Math.pow(1 - u, 3)}), held = t >= T.pluck + 0.62, back = track(t, [[0, 0], [T.look - 0.9, 1, 0.5]], 0.5, 0.75);
  const wk = walk(lx - LX, interpolate(track(t + 0.02, [[0, LX], [T.go, DX - 300, 0.28]], 0.28, 1) - track(t - 0.02, [[0, LX], [T.go, DX - 300, 0.28]], 0.28, 1), [1, 9], [0, 1], clamp), S);
  const A = act(t, [[0, {handF: [-64, -232], look: [10, -18], tilt: -9, mood: {smile: 0.35, brow: 0.3}}],
    [T.tag - 0.1, {look: [13, -15], tilt: -4, lean: 3, mood: {smile: 1, brow: 1, wide: 0.35}}], [T.tag + 0.85, {handN: [66, -300], tilt: 3, mood: {lids: 0.7, wide: 0}}],
    [T.side, {look: [-14, 0], tilt: -7, lean: -3, handN: [52, -240], mood: {brow: -0.2, smile: 0.5, lids: 0.2}}], [T.side + 0.75, {look: [14, 0], tilt: 5, lean: 2}],
    [T.reach, {handN: [62, -262], lean: -6, look: [14, -12], hip: [-8, -196], mood: {brow: 0.6, smile: 0.8, lids: 0.3}}], [T.reach + 0.38, {handN: [128, -388], lean: 7, hip: [12, -205]}, 2.1],
    [T.pluck + 0.02, {handN: [124, -286], lean: -5, tilt: 4, look: [10, 4], mood: {smile: 1, open: 0.45, wide: 0.3}}, 1.9], [T.go, {handN: [122, -262], handF: [-40, -232], lean: 6, tilt: 0, look: [12, -2], mood: {open: 0, lids: 0.35, wide: 0}}],
    [T.give - 0.55, {lean: 0, look: [14, 0], handN: [116, -270], mood: {brow: 0.5}}], [T.give - 0.05, {handN: [134, -300], lean: 5}, 1.8], [T.give + 0.75, {handN: [92, -250], lean: 0}], [T.cash, {handN: [128, -272], look: [13, 9], lean: 3}],
    [T.cash + 0.7, {handN: [44, -286], lean: -3, tilt: 4, look: [6, 10], mood: {smile: 1, brow: 0.8, lids: 0.3}}], [T.look + 0.2, {look: [12, -8], tilt: -3}], [T.smart, {look: [15, 2], tilt: 5, lean: -5, mood: {lids: 0.65, smile: 1, brow: 0.9}}],
    [m.step, {look: [2, 4], tilt: -3, lean: 0, handF: [-70, -300], mood: {lids: 0.1, smile: 0.7}}], [m.step + 1.6, {handF: [-34, -230], look: [10, 0]}], [m.two, {look: [-8, 2], tilt: -7, lean: -3, mood: {lids: 0.4, brow: -0.3}}], [m.two + 2.6, {look: [12, 0], tilt: 3}], [m.you - 0.15, {look: [-4, 7], tilt: -6, lean: 4, handF: [-58, -346], mood: {smile: 1, brow: 1, lids: 0, wide: 0.25}}, 2.1], [m.hat - 0.1, {handF: [-40, -480 + 60], tilt: 4, mood: {lids: 0.8}}, 2.4]]);
  const B = act(t, [[0, {look: [8, 0], mood: {smile: 0.2}}], [T.give - 0.8, {look: [14, -6], handN: [60, -250], mood: {brow: 1, wide: 0.5, smile: 0.7}}], [T.give - 0.05, {handN: [134, -300], lean: 5}, 1.8], [T.give + 0.65, {handN: [120, -276], lean: -4, tilt: 6, look: [6, 12], mood: {open: 0.5, smile: 1, wide: 0.2}}],
    [T.cash - 0.25, {handF: [122, -262], lean: 4, mood: {open: 0}}], [T.cash + 0.55, {handF: [-30, -224], lean: 0}], [T.look, {look: [9, 11], tilt: 8, mood: {smile: 0.8}}], [T.look + 0.75, {look: [4, -20], tilt: -14, lean: -7, hip: [-10, -205], mood: {smile: -0.4, open: 0.55, wide: 1, brow: 1}}, 1.3], [T.smart, {look: [7, 10], tilt: 7, lean: 0, mood: {smile: -0.7, open: 0, wide: 0.5}}], [m.step + 0.4, {look: [10, 10], mood: {smile: 0.3, wide: 0}}], [m.two + 2, {look: [14, -2], tilt: 0, mood: {brow: 0.8, smile: 0}}], [m.you - 0.05, {look: [-6, 5], tilt: -8, lean: -3, mood: {wide: 0.8, brow: 1, open: 0.3}}]]);
  const lHip: P = [A.hip![0], A.hip![1] + wk.up], hand = palm(lx, 1, lHip, A.handN!, A.lean!), bN = palm(DX, -1, B.hip!, B.handN!, B.lean!), bF = palm(DX, -1, B.hip!, B.handF!, B.lean!);
  const pass = ramp(t, T.give + 0.3, T.give + 0.62), pay = ramp(t, T.cash + 0.28, T.cash + 0.6), tw = mixP(hand, bN, pass), mo = mixP(bF, hand, pay);
  const arc = mixP(near, hand, pk), ts = interpolate(pk, [0, 1], [(1.22 * zk) / z, 0.3 * S]);
  const gave = pass > 0, paid = pay > 0, sunU = day;
  const sun: P = [1290 - sunU * 700, 560 + Math.sin(Math.min(1, sunU * 1.5) * Math.PI * 0.5) * 420], moon: P = [2100 - sunU * 760, 760 - Math.sin(sunU * Math.PI * 0.6) * 560], night = interpolate(day, [0.15, 0.7], [0, 1], clamp);
  const fall = Math.max(0, t - T.pluck - 0.05); const TG = track(t, [[0, 0], [T.tag, 1, 2]], 2, 0.6), sw = wobble(t, T.tag + 0.1, 20, 6.5, 1.3) + Math.sin(t * 1.5) * 2;
  return <g>
    <Deep {...L} d={0.08}><rect x={-900} y={-1100} width={4000} height={3200} fill="url(#esky)" /><rect x={-900} y={-1100} width={4000} height={3200} fill="url(#enight)" opacity={night} />
      {Array.from({length: 90}, (_, i) => <circle key={i} cx={random(`ex${i}`) * 2500 - 200} cy={random(`ey${i}`) * 800 - 150} r={1 + random(`er${i}`) * 2.2} fill="white" opacity={night * (0.4 + 0.5 * Math.abs(Math.sin(t * (0.5 + random(`et${i}`)) + i)))} />)}</Deep>
    <Deep {...L} d={0.14}><circle cx={sun[0]} cy={sun[1]} r={760} fill="url(#glow)" /><circle cx={sun[0]} cy={sun[1]} r={118} fill="#fff1c9" /><g opacity={night}><circle cx={moon[0]} cy={moon[1]} r={420} fill="url(#glow)" opacity={0.6} /><circle cx={moon[0]} cy={moon[1]} r={84} fill="#fdf3dc" /><circle cx={moon[0] - 26} cy={moon[1] - 16} r={15} fill="#e6d8bd" /><circle cx={moon[0] + 22} cy={moon[1] + 24} r={21} fill="#e6d8bd" /></g></Deep>
    <Deep {...L} d={0.24}>{[[-60, 470, 0.9], [420, 300, 0.7], [760, 560, 0.85], [1840, 480, 1], [2240, 260, 0.75], [2620, 530, 0.95], [240, 60, 0.8], [1700, 90, 0.7], [960, -240, 1.2], [1900, -300, 1.1], [1380, 690, 0.8]].map((c, i) => <Cloud key={i} seed={`e${i}`} x={c[0] + t * 10} y={c[1]} s={c[2]} n={13} body="#a8608c" mid="#e08a82" lit="#ffe0ae" />)}</Deep>
    <Deep {...L} d={0.32}><Roofs seed="f" y={800} n={34} hMin={30} hMax={110} wall="#b56a86" roof="#9a587f" rim="#ffbf92" win="#ffd79c" /><rect x={-900} y={560} width={5200} height={420} fill="url(#haze)" /></Deep>
    <Deep {...L} d={0.42}><Roofs seed="m" y={850} n={24} hMin={40} hMax={130} wall="#8a4e7c" roof="#6f4174" rim="#ffab84" win="#ffd08a" /><rect x={-900} y={620} width={5200} height={420} fill="url(#haze)" opacity={0.7} /></Deep>
    <Deep {...L} d={0.45}><Balloon t={t} x={420} y={330} s={0.8} /><Balloon t={t + 3} x={2350} y={250} s={0.6} c="#6fd0c3" /><Smoke t={t} x={700} y={690} s={0.7} c="#ffe0c4" /><Smoke t={t + 2} x={1980} y={700} s={0.7} c="#ffe0c4" /><Gulls t={t} x={-200} y={420} c="#fff0dc" s={0.6} /></Deep>
    <Deep {...L} d={D}>{pk === 0 && <g transform={`translate(${base[0]} ${base[1]}) rotate(${wobble(t, T.reach + 0.5, 0.5, 40, 2)}) scale(1.22)`}><Tower /></g>}
      {back > 0.001 && <g transform={`translate(1500 ${880 + (1 - back) * 1500}) scale(1.5)`}><Tower lit="#7c79c9" dark="#3b3578" /><Sparkle t={t} o={night} /></g>}
      {pk > 0 && back < 0.5 && <g>{[-1, 1].map((m) => <path key={m} d={`M${1330 + m * 144} 868V842H${1330 + m * 284}V868Z`} fill="#c98f6b" />)}</g>}</Deep>
    <Deep {...L} d={0.62}>{[[200, -260, 1.3], [1500, -420, 1.5], [2300, -200, 1.2]].map((c, i) => <Cloud key={i} seed={`g${i}`} x={c[0] + t * 16} y={c[1] - 330} s={c[2]} n={13} body="#c97a8c" mid="#f2a58c" lit="#fff0cf" />)}<Roofs seed="n" y={1010} n={15} hMin={70} hMax={190} wall="#5c3768" roof="#462c5e" rim="#ff9d7c" win="#ffc978" /></Deep>
    <rect x={0} y={0} width={1920} height={1080} fill="#2c2a78" opacity={night * 0.42} style={{mixBlendMode: "multiply"}} />
    <Deep {...L} d={1}>
      <path d="M-900 760H4300V790H-900Z" fill="#e2a98c" stroke={INK} strokeWidth={7} /><path d="M-900 764H4300" stroke="#ffe3bd" strokeWidth={7} />
      {Array.from({length: 58}, (_, i) => <path key={i} d={`M${-880 + i * 90} 793q-14 20 -4 44q-22 30 2 58h36q24 -28 2 -58q10 -24 -4 -44Z`} fill="#c98679" stroke={INK} strokeWidth={6} />)}
      <rect x={-900} y={893} width={5200} height={900} fill="#8c5578" /><rect x={-900} y={890} width={5200} height={14} fill="#ffc79c" />{Array.from({length: 27}, (_, i) => <path key={i} d={`M${-820 + i * 200} 904L${-1160 + i * 214} 1700`} stroke="#754468" strokeWidth={6} />)}<path d="M-900 985H4300M-900 1130H4300" stroke="#754468" strokeWidth={6} />
      <rect x={-900} y={740} width={5200} height={1000} fill="#2c2a78" opacity={night * 0.36} style={{mixBlendMode: "multiply"}} />
      <Pigeons t={t} go={T.pluck + 0.1} x={1180} y={760} n={5} /><Cat t={t} x={1880} y={758} s={0.8} up={1} />
      <Guy t={t} x={DX} y={FL} s={S} flip {...B} suit={WORK} hat={<g>{Cap}<g transform="translate(6 545)">{Stache}</g></g>} held={pass === 1 ? toy() : undefined} heldF={!paid && t > T.cash - 0.9 ? Notes : undefined} />
      <Guy t={t} x={lx} y={FL} s={S} {...A} hip={lHip} footN={wk.footN} footF={wk.footF} handF={[A.handF![0] + wk.arm, A.handF![1] - Math.abs(wk.arm) * 0.12]} suit={SUIT} jacket={CREAM} tails={56} hat={t < m.hat ? TopHat : undefined} shirt={<path d="M4 -384L26 -350L48 -384L34 -300L26 -286L18 -300Z" fill={CREAM} stroke={INK} strokeWidth={5} strokeLinejoin="round" />} held={held && !gave ? toy() : pay === 1 ? Notes : undefined} />
      {gave && pass < 1 && <g transform={`translate(${tw[0]} ${tw[1] - Math.sin(pass * Math.PI) * 14}) scale(${S * (1 - 2 * pass < 0 ? -1 : 1)} ${S})`}>{toy()}</g>}
      {paid && pay < 1 && <g transform={`translate(${mo[0]} ${mo[1] - Math.sin(pay * Math.PI) * 14}) scale(${S})`}>{Notes}</g>}
      {pk > 0 && !held && <g transform={`translate(${arc[0]} ${arc[1] - Math.sin(pk * Math.PI) * 120}) rotate(${Math.sin(pk * Math.PI) * 16}) scale(${ts})`}><Tower lit={pk > 0.5 ? "#ffb25e" : "#a8613f"} dark={pk > 0.5 ? "#8a4a3c" : "#5b2f49"} /></g>}
      {TG > 0.01 && fall < 1.2 && <g transform={`translate(${near[0] + 20 + fall * 160} ${near[1] - (1.22 * zk / z) * 640 - fall * 420 + fall * fall * 2300}) rotate(${fall * 150}) scale(${TG}) rotate(${sw})`}><path d="M0 0Q26 40 34 72" stroke={CREAM} strokeWidth={6} fill="none" /><g transform="translate(34 72) rotate(-6)"><path d="M0 -8L34 22V108H-150V22L-116 -8Z" transform="translate(56 0)" fill={YELLOW} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><circle cx={0} cy={18} r={9} fill={INK} /><text x={-2} y={82} textAnchor="middle" fontSize={34} fontWeight={900} fill={INK} fontFamily="Poppins">FOR SALE</text></g></g>}
    </Deep>
    <Deep {...L} d={1.7} blur={9}>{[-760, 1880].map((q) => <g key={q} transform={`translate(${q} 1250)`}><path d="M-13 0V-760H13V0Z" fill="#1f1a45" /><path d="M-60 -770H60L42 -930H-42Z" fill="#ffd98a" opacity={0.35 + night * 0.6} /><path d="M-60 -770H60L42 -930H-42ZM-54 -930H54L0 -985Z" fill="none" stroke="#1f1a45" strokeWidth={16} /></g>)}</Deep>
    {/* clouds rushing past as the camera drops */}
    <Deep {...L} d={1.25} blur={14}>{[[300, -900, 2.6], [1500, -1180, 3], [900, -480, 2.4]].map((c, i) => <Cloud key={i} seed={`h${i}`} x={c[0]} y={c[1]} s={c[2]} n={13} body="#e39a94" mid="#ffc7a0" lit="#fff6dd" />)}</Deep>
  </g>;
};

const Eiffel: React.FC = () => {
  const t = useCurrentFrame() / FPS; useFont();
  return <AbsoluteFill style={{background: "#2a1f4a"}}><Audio src={staticFile("eiffel-open.wav")} /><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><defs>
    <linearGradient id="esky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b4f9e" /><stop offset="0.28" stopColor="#a9679b" /><stop offset="0.48" stopColor="#ff9f72" /><stop offset="0.62" stopColor="#ffd394" /></linearGradient>
    <linearGradient id="enight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#0d1240" /><stop offset="0.4" stopColor="#2e2f80" /><stop offset="0.62" stopColor="#8a569c" /></linearGradient>
    <radialGradient id="evig" cx="0.5" cy="0.5" r="0.75"><stop offset="0.6" stopColor="#120a2c" stopOpacity={0} /><stop offset="1" stopColor="#120a2c" stopOpacity={0.6} /></radialGradient></defs>
    <Shot t={t} /><rect width={1920} height={1080} fill="url(#evig)" /><rect width={1920} height={1080} fill="#0d0a24" opacity={1 - ramp(t, 0, 0.35) + ramp(t, END - 0.25, END)} /></svg>
    <Captions t={t} voice={v} edge={11} box={{top: 978, left: 260, right: 260, fontSize: 58}} /></AbsoluteFill>;
};
export const EiffelComposition: React.FC = () => <Composition id="Eiffel" component={Eiffel} durationInFrames={Math.floor(END * FPS)} fps={FPS} width={1920} height={1080} />;
