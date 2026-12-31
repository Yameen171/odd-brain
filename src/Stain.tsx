import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from "remotion";
import v from "./v004.json";
import {CORAL, CREAM, Cam, Captions, FLOOR, FPS, Guy, GuyProps, INK, Mood, NIGHT, P, PURPLE, Person, Shot, TEAL, Txt, YELLOW, clamp, cue, ease, easeOut, pop, ramp, useFont, wobble} from "./kit";

const S = v.lines.map((l) => l.start), END = v.total + 0.55;
const COFFEE = "#6b3a22";
// the shoes never match, in every shot: that is the ending
const Him: React.FC<GuyProps> = (p) => <Guy {...p} shoeN={TEAL} shoeF={CREAM} />;
const Splat: React.FC<{k: number; drip?: number}> = ({k, drip = 0}) => <g transform={`translate(4 -262) scale(${k})`}><path d="M-34 -30Q-20 -58 6 -42Q34 -56 40 -24Q58 -4 38 16Q36 44 8 36Q-14 52 -28 28Q-56 14 -34 -30Z" fill={COFFEE} /><circle cx={-42} cy={-44} r={8} fill={COFFEE} /><circle cx={42} cy={42} r={7} fill={COFFEE} /><path d={`M-10 30V${40 + drip * 34}M14 30V${36 + drip * 18}`} stroke={COFFEE} strokeWidth={8.1} strokeLinecap="round" /><path d="M-18 -26Q-6 -38 8 -30" stroke="#8f5636" strokeWidth={8} fill="none" strokeLinecap="round" /></g>;
const Cup: React.FC<{r: number}> = ({r}) => <g transform={`rotate(${r}) translate(0 -14)`}><path d="M-34 -52H34L26 42H-26Z" fill="white" /><path d="M-32 -26H32L28 14H-28Z" fill={YELLOW} /><ellipse cx={0} cy={-52} rx={34} ry={9} fill={COFFEE} /></g>;
const Beam: React.FC<{x: number; y?: number; r: number; o: number}> = ({x, y = FLOOR, r, o}) => <g opacity={o}><path d={`M${x - 50} -700H${x + 50}L${x + r} ${y}H${x - r}Z`} fill="#fff3c4" opacity={0.3} /><ellipse cx={x} cy={y} rx={r} ry={r * 0.17} fill="#fff3c4" opacity={0.45} /></g>;

const crowd: {x: number; s: number; c: string; skin: string; hair: string; bun?: boolean}[] = [
  {x: 80, s: 1.6, c: TEAL, skin: "#8a5a3c", hair: INK, bun: true}, {x: 275, s: 1.4, c: PURPLE, skin: "#f3b98b", hair: "#a34f2e"},
  {x: 812, s: 1.4, c: YELLOW, skin: "#c68a5e", hair: INK}, {x: 1005, s: 1.6, c: "#4f8fd6", skin: "#f7cba4", hair: "#e0a02e", bun: true},
];
const Cafe: React.FC<{t: number; dark: number}> = ({t, dark}) => <g>
  <rect x={-600} y={-700} width={2300} height={3200} fill="#ffb9a0" />
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${70 + i * 350} 260)`}><rect width={240} height={420} rx={120} fill="#ffd9c2" /><path d="M120 0V420M0 220H240" stroke="#ffb9a0" strokeWidth={8.7} /></g>)}
  {[0, 1, 2].map((i) => <g key={i} transform={`translate(${190 + i * 350} 60) rotate(${Math.sin(t * 1.4 + i) * 3} 0 -300)`}><path d="M0 -500V60" stroke={INK} strokeWidth={8} /><path d="M-60 110Q-50 50 0 50Q50 50 60 110Z" fill={CORAL} /></g>)}
  <rect x={-600} y={1000} width={2300} height={340} fill="#f08f74" /><rect x={-600} y={FLOOR - 40} width={2300} height={1500} fill="#7c3f58" />
  <rect x={-600} y={-700} width={2300} height={3200} fill="#150f2e" opacity={dark * 0.7} />
</g>;

// 1 + 2 and the ending
const Spill: React.FC<{t: number}> = ({t}) => {
  const hit = 0.32, all = cue(v, 0, "everyone"), many = cue(v, 1, "many"), guess = cue(v, 1, "Guess"), st = pop(t, all, 13, 200);
  const fly = Math.min(1, t / hit), n = Math.floor(t * 14) % 21, shame = ramp(t, all + 0.2, all + 0.6);
  return <Cam x={540} y={940 - st * 20} z={1.06 + st * 0.05 + ramp(t, S[1], S[2]) * 0.06} r={wobble(t, hit, 1.2) + wobble(t, all, 1)}>
    <Cafe t={t} dark={st} /><Beam x={540} r={300} o={st} />
    {crowd.map((p, i) => { const a = all - 0.12 + i * 0.05, k = pop(t, a, 11, 220), d = p.x < 540 ? 1 : -1;
      return <Person key={i} t={t} {...p} seed={i * 0.6} tilt={k * d * 7} look={[interpolate(k, [0, 1], [-d * 8, d * 15]), 2]} mood={k > 0.4 ? {wide: 1, brow: 1, smile: -0.3, open: i % 2 ? 0.35 : 0} : {smile: 0.6}} phone={i === 1 ? 1 - k : 0} hand={i === 3 && k > 0.4 ? [-90, -245] : undefined} />; })}
    <Him t={t} x={540} s={1.5} lean={-6 * Math.exp(-t * 3) + shame * 2} hair={wobble(t, hit, 22)} handN={[interpolate(shame, [0, 1], [118, 124]), interpolate(shame, [0, 1], [-318, -230])]} held={<Cup r={interpolate(shame, [0, 1], [-68, 8])} />} handF={t > all ? [-104, -300] : [-116, -330]}
      look={t < all ? [2, 13] : t < S[1] ? [Math.sin(t * 9) * 13, 0] : [6, -7]} mood={t < all ? {open: 0.7, smile: -0.6, brow: 1, wide: 0.8} : t < S[1] ? {smile: -1, brow: 1, wide: 0.6} : {smile: -0.4, brow: 1}} shirt={<Splat k={0.45 + pop(t, hit - 0.12, 8, 220) * 0.75} drip={ramp(t, 0.6, 3)} />} />
    {t < 1.1 && Array.from({length: 13}, (_, i) => { const u = t + 0.1, x = 700 - fly * 60 + Math.cos(i * 2.1) * (60 + u * 260), y = 830 + Math.sin(i * 1.7) * 70 - u * (260 + (i % 4) * 90) + u * u * 1500; return <circle key={i} cx={x} cy={y} r={(9 + (i % 4) * 5) * Math.max(0, 1 - t / 1.1)} fill={COFFEE} />; })}
    {t > many - 0.3 && <g transform={`translate(540 ${270 + Math.sin(t * 4) * 6}) scale(${pop(t, many - 0.25, 10, 170) * (1 + wobble(t, guess, 0.2, 18, 5))}) rotate(-4)`}><rect x={-190} y={-125} width={380} height={230} rx={40} fill={YELLOW} stroke={INK} strokeWidth={8.1} /><Txt y={62} size={190} fill={INK}>{t > guess + 0.5 ? "?" : n}</Txt></g>}
  </Cam>;
};

// a daft portrait on the T-shirt: big hair, bigger grin
const Star: React.FC = () => <g transform="translate(4 -264) scale(0.92)"><circle r={50} fill={YELLOW} /><path d="M-40 14Q-54 -44 0 -46Q54 -44 40 14Q30 -14 0 -16Q-30 -14 -40 14Z" fill="#8a3fb0" /><circle cy={6} r={28} fill="#ffd7b0" /><path d="M-24 -4Q0 -24 24 -4Q10 -30 0 -30Q-16 -28 -24 -4Z" fill="#8a3fb0" /><path d="M-20 -2H-3V7H-20ZM3 -2H20V7H3Z" fill={INK} /><path d="M-14 14H14Q10 28 0 28Q-10 28 -14 14Z" fill="white" stroke={INK} strokeWidth={4} /></g>;

const skins = ["#f3b98b", "#8a5a3c", "#c68a5e", "#f7cba4", "#e0a577"], tops = [TEAL, PURPLE, YELLOW, "#4f8fd6", "#ff9eb5", "#7bc96f"], hairs = [INK, "#a34f2e", "#5a3a2a", "#e0a02e"];
const seats: P[] = Array.from({length: 20}, (_, i) => [130 + (i % 5) * 205, 500 + Math.floor(i / 5) * 160]);
const real = new Set([3, 6, 12, 19]), half = new Set([0, 2, 3, 6, 8, 9, 11, 12, 15, 19]);
const Study: React.FC<{t: number}> = ({t}) => {
  const walk = 1 - ramp(t, S[2] + 1.0, S[2] + 1.3), x = interpolate(t, [S[2] - 0.2, S[2] + 1.3], [-150, 400], easeOut), T = cue(v, 2, "embarrassing");
  const z = ramp(t, T - 0.35, T) - 0; const step = Math.sin(t * 13);
  return <g><rect width={1080} height={1920} fill="#7ccfc4" /><rect y={FLOOR - 30} width={1080} height={700} fill="#3c8d86" /><rect x={600} y={330} width={420} height={270} rx={18} fill={INK} /><rect x={618} y={348} width={384} height={234} rx={8} fill="#2f6b5d" /><path d="M660 420H900M660 470H840M660 520H930" stroke="#7ccfc4" strokeWidth={6.2} strokeLinecap="round" />
    <Cam x={540 - z * 90} y={960 - z * 40} z={1 + z * 0.35 + (t - T) * 0.01}>
      <rect x={-40} y={480} width={230} height={820} fill="#5aa79d" />
      {[0, 1].map((i) => <Person key={i} t={t} x={790 + i * 200} s={1.5} c={tops[i + 1]} skin={skins[i + 1]} hair={hairs[i + 1]} seed={i} look={[-10, 0]} mood={{smile: 0.4}} />)}
      <Him t={t} x={x} s={1.5} footN={[22 + step * 46 * walk, -20 - Math.max(0, -step) * 24 * walk]} footF={[-22 - step * 46 * walk, -20 - Math.max(0, step) * 24 * walk]} handN={[100 - walk * 20, -205 - step * 20 * walk]} handF={[-100, -205 + step * 20 * walk]} lean={walk * 4} shirt={<Star />} look={[t > T ? 4 : 10, t > T ? 12 : 0]} mood={t > T ? {smile: -1, brow: 1, wide: 0.5} : {smile: 0.2}} />
      {t > T && [0, 1, 2, 3, 4].map((i) => <path key={i} d="M0 -118V-150" transform={`translate(${x + 6} 934) rotate(${-80 + i * 40}) scale(${pop(t, T, 9, 200)})`} stroke="white" strokeWidth={7.4} strokeLinecap="round" />)}
    </Cam></g>;
};

const Count: React.FC<{t: number}> = ({t}) => {
  const h = cue(v, 3, "half"), r = cue(v, 4, "Less") - 0.05, dr = S[4];
  return <g><rect width={1080} height={1920} fill={NIGHT} /><Cam z={1 + ramp(t, S[3], S[5]) * 0.05} y={930}>
    <g transform={`translate(540 330) scale(${1 + wobble(t, r, 0.25, 18, 5) + wobble(t, h, 0.18, 18, 5)})`}><Txt size={92} fill={t > dr ? CORAL : YELLOW}>{t > dr ? "REALLY NOTICED" : "THEIR GUESS"}</Txt></g>
    {seats.map(([x, y], i) => { const on = t > dr ? (t > r + i * 0.012 && real.has(i)) : t > h - 0.15 + i * 0.02 && half.has(i), a = t > dr ? r + i * 0.012 : h - 0.15 + i * 0.02;
      const k = on ? pop(t, a, 9, 200) : 0;
      return <g key={i} transform={`translate(${x} ${y + 120}) scale(${pop(t, S[3] - 0.1 + i * 0.018, 11, 180)})`}>{on && <circle cy={-40} r={86 * k} fill={t > dr ? CORAL : YELLOW} />}
        <clipPath id={`h${i}`}><rect x={-100} y={-140} width={200} height={182} /></clipPath><g clipPath={`url(#h${i})`} opacity={on ? 1 : 0.5}><Person t={t} x={0} y={246} s={0.74} c={tops[i % 6]} skin={skins[(i * 3) % 5]} hair={hairs[(i * 5 + 1) % 4]} bun={i % 3 === 1} seed={(i * 0.37) % 2} look={on ? [0, 0] : [i % 2 ? 9 : -9, 8]} mood={on ? {wide: 0.9, brow: 1, open: 0.45, smile: 0.2} : {smile: 0.1, lids: 0.6}} /></g></g>; })}
  </Cam></g>;
};

const worries: {c: string; skin: string; hair: string; bun?: boolean; say: string; mood: Mood; at: number}[] = [
  {c: TEAL, skin: "#8a5a3c", hair: INK, bun: true, say: "MY HAIR!", mood: {smile: -1, brow: 1, wide: 0.6}, at: 0}, {c: PURPLE, skin: "#f3b98b", hair: "#a34f2e", say: "MY SPOT!", mood: {smile: -0.8, brow: 1, open: 0.4}, at: 0.22}, {c: YELLOW, skin: "#c68a5e", hair: INK, say: "MY VOICE!", mood: {smile: -1, brow: 0.9, wide: 0.4}, at: 0.44},
];
const Stars: React.FC<{t: number}> = ({t}) => {
  const ev = cue(v, 5, "everyone") - 0.1, u = interpolate(t, [ev - 0.35, ev + 0.15], [0, 1], ease);
  return <g><rect width={1080} height={1920} fill="#241a45" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M${i * 135 - 30} 0Q${i * 135 + 10 + Math.sin(t + i) * 8} 700 ${i * 135 - 30} ${FLOOR}H${i * 135 + 40}Q${i * 135 + 80} 700 ${i * 135 + 40} 0Z`} fill="#2e2156" />)}<rect y={FLOOR - 30} width={1080} height={700} fill="#3f2a68" />
    <g transform={`translate(${-u * 1080} 0)`}><Beam x={540} r={300} o={0.9} />
      <g transform={`translate(540 270) scale(${pop(t, cue(v, 5, "star"), 10, 170)}) rotate(${Math.sin(t * 2) * 4})`}><path d="M0 -130L38 -44L130 -34L62 28L80 120L0 74L-80 120L-62 28L-130 -34L-38 -44Z" fill={YELLOW} stroke={INK} strokeWidth={7.4} strokeLinejoin="round" /><Txt y={36} size={76} fill={INK}>YOU</Txt></g>
      <Him t={t} x={540} s={1.45} shirt={<Splat k={1.2} drip={1} />} handN={[100, -400 + Math.sin(t * 9) * 8]} handF={[-100, -400 - Math.sin(t * 9) * 8]} look={[4, 0]} mood={{smile: -0.6, brow: 1, wide: 0.7}} /></g>
    <g transform={`translate(${(1 - u) * 1080} 0)`}>{worries.map((w, i) => { const a = ev + 0.15 + w.at, x = 200 + i * 340, k = pop(t, a, 9, 180); return <g key={i}><Beam x={x} r={165} o={Math.min(1, k)} /><Person t={t} x={x} s={1.4} c={w.c} skin={w.skin} hair={w.hair} bun={w.bun} seed={i * 0.7} tilt={Math.sin(t * 7 + i) * 4} look={[0, -4]} mood={w.mood} hand={i === 0 ? [76, -392] : i === 1 ? [30, -318] : [36, -300]} />
        <g transform={`translate(${x} ${i === 1 ? 430 : 560}) scale(${k}) rotate(${(i - 1) * 5})`}><rect x={-150} y={-64} width={300} height={112} rx={28} fill="white" stroke={INK} strokeWidth={5.6} /><path d="M-20 44L0 82L22 44Z" fill="white" /><Txt y={14} size={45} fill={INK}>{w.say}</Txt></g></g>; })}</g>
  </g>;
};

const Shoes: React.FC<{t: number}> = ({t}) => {
  const sh = cue(v, 6, "shoes"), no = cue(v, 7, "Did"), z = interpolate(t, [sh - 0.15, sh + 0.35], [0, 1], ease), back = interpolate(t, [no - 0.2, no + 0.25], [0, 1], ease), k = z - back;
  const lift = pop(t, sh + 0.35, 9, 150) * (1 - back);
  return <Cam x={540 + k * 0} y={interpolate(k, [0, 1], [945, 1236], clamp)} z={1.05 + k * 2.1}>
    <Cafe t={t} dark={0} />
    {crowd.map((p, i) => <Person key={i} t={t} {...p} seed={i * 0.6} phone={i === 3 ? 0 : 1} tilt={i === 3 ? 0 : 4} look={i === 3 ? [Math.sin(t * 2) * 8, -8] : [2, 13]} mood={{smile: 0.4, lids: 0.3}} />)}
    <Him t={t} x={540} s={1.5} shirt={<Splat k={1.2} drip={1} />} footN={[28 + lift * 12, -20 - lift * 24 + Math.sin(t * 12) * 3 * lift]} footF={[-34, -20]} handN={back > 0.5 ? [112, -330] : [96, -210]} handF={back > 0.5 ? [-112, -330] : [-96, -210]} look={back > 0.5 ? [6, 0] : [0, 13]} mood={back > 0.5 ? {smile: 1, open: 0.45, brow: 1} : {smile: -0.2, brow: 1, wide: 0.5}} hair={wobble(t, no, 14)} />
  </Cam>;
};

export const Stain: React.FC = () => {
  const t = useCurrentFrame() / FPS, g = 0.12;
  useFont();
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      <Audio src={staticFile("v004.wav")} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Shot t={t} a={0} b={S[2] + 0.35}><Spill t={t} /></Shot>
        <Shot t={t} a={S[2] - g} b={S[3] + 0.4} enter="slide"><Study t={t} /></Shot>
        <Shot t={t} a={S[3] - g} b={S[5] + 0.35} enter="drop"><Count t={t} /></Shot>
        <Shot t={t} a={S[5] - g} b={S[6] + 0.35} enter="iris"><Stars t={t} /></Shot>
        <Shot t={t} a={S[6] - g} b={END + 1} enter="iris" cy={1000}><Shoes t={t} /></Shot>
      </svg>
      <Captions t={t} voice={v} />
    </AbsoluteFill>
  );
};
export const StainComposition: React.FC = () => <Composition id="Stain" component={Stain} durationInFrames={Math.ceil(END * FPS)} fps={FPS} width={1080} height={1920} />;
