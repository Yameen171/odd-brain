import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from "remotion";
import v from "./v009.json";
import {Brain, CORAL, Captions, FPS, INK, P, TEAL, Txt, YELLOW, clamp, cue, pop, ramp, useFont, wobble} from "./kit";
import {Bedroom, CineDefs, Cloud, Deep, Dust, NightCity, glide} from "./Cinema";

const S = v.lines.map((l) => l.start), END = v.total + 0.3;
const Zzz: React.FC<{t: number; x: number; y: number; s?: number}> = ({t, x, y, s = 1}) => <g>{[0, 1, 2].map((i) => { const u = (t * 0.45 + i / 3) % 1; return <g key={i} opacity={Math.sin(u * Math.PI)} transform={`translate(${x - u * 90 * s + Math.sin(u * 7) * 14} ${y - u * 210 * s}) scale(${(0.5 + u * 0.8) * s}) rotate(${-12 + u * 20})`}><path d="M-34 -36H34L-34 36H34" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M-34 -36H34L-34 36H34" stroke="#e8e0ff" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>; })}</g>;

// night guard: the brain in a peaked cap with a torch. aim: torch angle in degrees, 0 = right
const Guard: React.FC<{t: number; x: number; y: number; s?: number; aim?: number; asleep?: number; look?: P; happy?: boolean}> = ({t, x, y, s = 1, aim = 0, asleep = 0, look, happy}) => {
  const hand: P = [235, 60 + asleep * 120], a = aim + asleep * 60;
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${asleep * -7})`}><g filter="url(#night)"><Brain t={asleep ? t * 0.5 : t} x={0} y={0} squash={asleep * 0.05} look={look} mood={asleep > 0.5 ? {lids: 1.6, smile: 0.7, brow: 0.3} : {smile: happy ? 1 : -0.2, brow: happy ? 0.9 : 0.1, lids: happy ? 0 : 0.25}} handL={[-215, 150]} handR={hand}
    heldR={<g transform={`rotate(${a})`}><rect x={-46} y={-19} width={100} height={38} rx={12} fill="#4b5078" stroke={INK} strokeWidth={8} /><path d="M54 -20L88 -36V36L54 20Z" fill={YELLOW} stroke={INK} strokeWidth={8} strokeLinejoin="round" /></g>} />
    <g transform={`translate(${asleep * 46} ${-178 + asleep * 20}) rotate(${asleep * 16})`}><path d="M-150 10Q-176 -92 -60 -112Q0 -140 60 -112Q176 -92 150 10Z" fill="#2f4d8f" stroke={INK} strokeWidth={6.8} strokeLinejoin="round" /><path d="M-150 10Q0 -34 150 10V38Q0 -6 -150 38Z" fill={INK} /><path d="M-128 34Q0 -8 128 34Q90 84 0 78Q-90 84 -128 34Z" fill="#1c2a5c" stroke={INK} strokeWidth={5.6} /><path d="M0 -92L14 -66L43 -62L22 -42L27 -13L0 -27L-27 -13L-22 -42L-43 -62L-14 -66Z" fill={YELLOW} stroke={INK} strokeWidth={6} strokeLinejoin="round" /></g></g>
    {asleep < 0.5 && <g transform={`translate(${hand[0]} ${hand[1]}) rotate(${a})`} style={{mixBlendMode: "screen"}}><path d="M88 -34L1500 -330V330L88 34Z" fill="url(#torch)" /></g>}</g>;
};

// one giant brain above the clouds: its left half (viewer's right) stays awake
const Giant: React.FC<{t: number}> = ({t}) => {
  const u = glide(t, S[2] - 0.1, S[2] + 2.6), split = glide(t, cue(v, 2, "night") - 0.2, cue(v, 2, "night") + 0.7), al = cue(v, 2, "alert") - 0.15, bp = cue(v, 3, "beep") - 0.1, up = cue(v, 3, "quicker") - 0.1;
  const L = {z: interpolate(u, [0, 1], [1.35, 1]) + ramp(t, S[3], S[4]) * 0.12, x: Math.sin(t * 0.5) * 12, y: interpolate(u, [0, 1], [420, 0]), fy: 700};
  const by = 700 + Math.sin(t * 0.9) * 10, lx: P = t > bp && t < up + 0.8 ? [0, 5 * Math.sin(t * 13)] : [-2 + Math.sin(t * 1.6) * 2, -4];
  const awake = t > up ? 1 : 0, m = (a: number, b: number) => a + (b - a) * split;
  return <g><filter id="sleep" colorInterpolationFilters="sRGB"><feColorMatrix values={`${m(1, 0.24)} ${m(0, 0.06)} 0 0 ${m(0, 0.02)}  0 ${m(1, 0.3)} ${m(0, 0.04)} 0 ${m(0, 0.03)}  ${m(0, 0.12)} ${m(0, 0.1)} ${m(1, 0.42)} 0 ${m(0, 0.12)}  0 0 0 1 0`} /></filter><NightCity t={t} L={L} my={150} />
    <Deep {...L} d={0.62}><circle cx={540} cy={by - 60} r={760} fill="url(#glow)" opacity={0.55} />
      <clipPath id="hl"><rect x={-600} y={-600} width={1140} height={2600} /></clipPath><clipPath id="hr"><rect x={540} y={-600} width={1200} height={2600} /></clipPath>
      <g clipPath="url(#hl)"><g filter="url(#sleep)"><Brain t={t * 0.4} x={540} y={by} s={1.95} mood={{lids: 1.6, smile: 0.3, brow: 0.2}} handL={[-190, 130]} /></g></g>
      <g clipPath="url(#hr)"><g transform={awake ? `translate(${wobble(t, up, 9, 40)} 0)` : undefined}><Brain t={t} x={540} y={by} s={1.95} look={split > 0.3 ? lx : [0, 0]} mood={split > 0.3 ? {wide: 0.35 + awake * 0.55, brow: 0.5 + awake * 0.5, smile: awake ? -0.4 : 0, open: awake * 0.35} : {lids: 1.6, smile: 0.3, brow: 0.2}} handR={[190, 130]} /></g></g>
      {split > 0 && <path d={`M540 ${by - 420}V${by - 420 + split * 750}`} stroke="#ffe9c4" strokeWidth={6.2} strokeLinecap="round" strokeDasharray="4 26" opacity={0.9} />}
      {split > 0.6 && <Zzz t={t} x={300} y={by - 330} s={1.1} />}
      {t > al && <g transform={`translate(770 ${by - 455}) scale(${pop(t, al, 10, 170)}) rotate(5)`}><rect x={-150} y={-56} width={300} height={104} rx={52} fill={YELLOW} stroke={INK} strokeWidth={6.2} /><Txt y={20} size={60} fill={INK}>ALERT</Txt></g>}</Deep>
    {t > bp && [0, 1, 2, 3].map((i) => { const w = (t - bp - i * 0.16) / 0.9; return w > 0 && w < 1 ? <path key={i} d={`M${1090 - w * 330} ${560 - 60 - w * 130}Q${1020 - w * 380} 620 ${1090 - w * 330} ${740 + w * 130}`} stroke={TEAL} strokeWidth={18} fill="none" strokeLinecap="round" opacity={1 - w} /> : null; })}
    <Deep {...L} d={1.05}><Cloud seed="g" x={180 - t * 6} y={1190} s={1.5} body="#4d3a7c" mid="#8b5a96" lit="#ffc9a8" /><Cloud seed="h" x={960 - t * 6} y={1210} s={1.6} body="#4d3a7c" mid="#8b5a96" lit="#ffc9a8" /></Deep>
    <Deep {...L} d={1.5}><Cloud seed="k" x={500 + t * 10} y={1560} s={2.6} n={13} body="#1d1848" mid="#3b2d6d" lit="#a5669b" /><rect x={-600} y={1520} width={2300} height={1300} fill="#1d1848" /></Deep>
    {t > bp && t < S[4] && <g transform={`translate(830 1010) scale(${pop(t, bp, 9, 200)}) rotate(-6)`}><path d="M-120 -52H120V52H-20L-70 92L-66 52H-120Z" fill="white" stroke={INK} strokeWidth={6.2} strokeLinejoin="round" /><Txt y={24} size={66} fill={CORAL}>BEEP</Txt></g>}</g>;
};

const Roof: React.FC<{t: number}> = ({t}) => {
  const two = t >= S[5], a = two ? S[5] : S[4], u = glide(t, a - 0.2, a + (two ? 1.4 : 2.6)), g = cue(v, 5, "Guard's") - 0.05, sleep = two ? ramp(t, S[5] + 0.5, g) : 0;
  const L = {z: interpolate(u, [0, 1], two ? [1.12, 1] : [1.9, 1]), x: interpolate(u, [0, 1], two ? [-60, 0] : [150, 0]), y: interpolate(u, [0, 1], two ? [0, 0] : [150, 0]), fy: 880}, fl = Math.sin(t * 31) > 0.93 ? 0.55 : 1;
  const aim = two ? 10 : -28 + Math.sin((t - S[4]) * 1.9) * 26;
  return <g><NightCity t={two ? t + 13 : t} L={L} my={two ? 300 : 430} />
    <Deep {...L} d={0.95}><g><rect x={90} y={440} width={150} height={620} rx={26} fill="#1a1440" stroke="#0f0c2b" strokeWidth={7.4} /><g opacity={fl} style={{filter: "drop-shadow(0 0 22px #ff5f7d)"}}>{"HOTEL".split("").map((c, i) => <Txt key={i} x={165} y={548 + i * 112} size={96} fill="#ffb3bf">{c}</Txt>)}</g></g><path d="M130 1060V1200M200 1060V1200" stroke="#0f0c2b" strokeWidth={16} /></Deep>
    <Deep {...L} d={1}><rect x={-700} y={1150} width={2500} height={1700} fill="#1b1645" /><rect x={-700} y={1150} width={2500} height={56} fill="#33296b" /><rect x={-700} y={1150} width={2500} height={9} fill="#e29a94" />{Array.from({length: 9}, (_, i) => <rect key={i} x={-300 + i * 200} y={1260} width={150} height={9} rx={4} fill="#2b2259" />)}
      <ellipse cx={600} cy={1160} rx={300} ry={26} fill="#0c0a28" opacity={0.6} /><Guard t={t} x={600} y={1000} s={1.02} aim={aim} asleep={sleep} look={[aim > -28 ? 9 : 4, aim * 0.25]} />{sleep > 0.8 && <Zzz t={t} x={480} y={760} />}</Deep>
    <g transform={`translate(540 ${interpolate(pop(t, a + (two ? 0.1 : 1.3), 15, 150), [0, 1], [-140, 270])})`}><rect x={-215} y={-64} width={430} height={118} rx={59} fill={two ? TEAL : YELLOW} stroke={INK} strokeWidth={6.2} /><Txt y={21} size={64} fill={INK}>{two ? "NIGHT 2" : "NIGHT 1"}</Txt></g>
    <Deep {...L} d={1.7} blur={10}><path d="M-200 2300V1500H70L120 1440H230V2300Z" fill="#0b0925" /></Deep></g>;
};

const Room: React.FC<{t: number}> = ({t}) => {
  const end = t >= S[6], back = glide(t, -0.5, 2.1), inn = glide(t, S[1] + 0.2, S[2]), tr = cue(v, 1, "terribly") - 0.15, gd = cue(v, 6, "guard") - 0.55, up = pop(t, gd, 13, 110);
  if (end) { const k = glide(t, S[6] - 0.2, END); return <Bedroom t={t} L={{z: 1.32 + k * 0.16, x: 10, y: 110, fy: 760}} look={t > gd + 0.25 ? [-8, -6] : [5, 0]} mood={t > gd + 0.25 ? {smile: 0.9, brow: 0.9, wide: 0.2} : {smile: -0.3, brow: 0.5, lids: 0.6}} outside={<Guard t={t} x={745} y={1390 - up * 470} s={0.72} aim={-150 + Math.sin(t * 6) * 9} happy look={[-8, 6]} />} />; }
  const L = {z: interpolate(back, [0, 1], [2.7, 1]) + inn * 0.75, x: interpolate(back, [0, 0.55, 1], [175, 95, 0]) - inn * 130, y: interpolate(back, [0, 1], [-110, 0]) + inn * 330, fy: 640};
  return <Bedroom t={t} L={L} beam={back ** 3} my={430 - ramp(t, S[1], S[2]) * 120} look={t < S[1] ? [Math.sin(t * 6) * 9, -3] : t > tr ? [0, 0] : [3, 6]} mood={t < S[1] ? {wide: 0.7, brow: 1, smile: -0.5} : t > tr ? {wide: 1, brow: 1, smile: -1} : {lids: 0.5 + ramp(t, S[1] + 0.6, tr - 0.3), smile: -0.3, brow: 0.2}} />;
};

const Hotel: React.FC = () => {
  const t = useCurrentFrame() / FPS; useFont();
  const cuts = [S[2], S[4], S[5], S[6]], dip = Math.max(0, ...cuts.map((c) => 1 - Math.abs(t - c) / 0.13));
  return <AbsoluteFill style={{background: "#0d1033"}}><Audio src={staticFile("v009.wav")} /><svg viewBox="0 0 1080 1920" width="100%" height="100%"><CineDefs /><defs><linearGradient id="torch"><stop offset="0" stopColor="#fff0b8" stopOpacity={0.8} /><stop offset="1" stopColor="#ffe9a0" stopOpacity={0} /></linearGradient></defs>
    {t < S[2] || t >= S[6] ? <Room t={t} /> : t < S[4] ? <Giant t={t} /> : <Roof t={t} />}
    <Dust t={t} /><rect width={1080} height={1920} fill="#0b0a26" opacity={interpolate(dip, [0, 1], [0, 0.9], clamp)} />
  </svg><Captions t={t} voice={v} /></AbsoluteFill>;
};
export const HotelComposition: React.FC = () => <Composition id="Hotel" component={Hotel} durationInFrames={Math.ceil(END * FPS)} fps={FPS} width={1080} height={1920} />;
