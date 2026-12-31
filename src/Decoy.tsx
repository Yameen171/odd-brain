import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from "remotion";
import v from "./v003.json";
import {Brain, CORAL, CREAM, Cam, Captions, FLOOR, FPS, Face, Guy, INK, Limb, Mood, NIGHT, P, PURPLE, Shot, TEAL, Txt, YELLOW, clamp, cue, ease, easeOut, ik, pop, ramp, useFont, wobble} from "./kit";

const S = v.lines.map((l) => l.start), END = v.total + 0.5;
const RED = "#c8324a", GOLD = "#ffd968", GREEN = "#4bb578";
const TOP = 1010; // counter top

type TubProps = {t: number; x: number; y?: number; s?: number; mood?: Mood; look?: P; squash?: number; tilt?: number; armL?: P; armR?: P; shades?: number; label: string; walk?: number; seed?: number; held?: React.ReactNode; dim?: number};
const Tub: React.FC<TubProps> = ({t, x, y = TOP, s = 1, mood, look, squash = 0, tilt = 0, armL = [-104, -70], armR = [104, -70], shades = 0, label, walk = 0, seed = 0, held, dim = 0}) => {
  const b = squash + Math.sin(t * 3 + seed) * 0.012, step = Math.sin(t * 15) * walk;
  return (
    <g transform={`translate(${x} ${y - Math.abs(step) * 9}) scale(${s}) rotate(${tilt + step * 5})`}>
      <ellipse cx={0} cy={2 + Math.abs(step) * 9} rx={92} ry={10} fill={INK} opacity={0.25} />
      {[-30, 30].map((l, i) => <g key={l}><Limb pts={[[l, -34], [l + step * (i ? 14 : -14), -6 - Math.max(0, step * (i ? 1 : -1)) * 14]]} c={INK} w={16} /><ellipse cx={l + 7 + step * (i ? 14 : -14)} cy={-5 - Math.max(0, step * (i ? 1 : -1)) * 14} rx={21} ry={11} fill={INK} /></g>)}
      <g transform={`translate(0 -24) scale(${1 + b} ${1 - b})`}>
        <Limb pts={[[-74, -92], ik([-74, -92], armL, 44, 44, 1), armL]} c={INK} w={15} /><circle cx={armL[0]} cy={armL[1]} r={15} fill={CREAM} />
        {[[-66, -214, 34], [-26, -238, 40], [24, -242, 42], [66, -216, 34], [0, -210, 44], [-44, -200, 32], [44, -200, 32]].map(([a, c, r], i) => <g key={i}><circle cx={a} cy={c} r={r} fill={i % 2 ? "#fff0c2" : "#ffe69a"} /><circle cx={a - 8} cy={c - 8} r={r * 0.35} fill="white" opacity={0.7} /></g>)}
        <path d="M-90 -196H90L66 0H-66Z" fill={CREAM} />
        {[-1, 0, 1].map((k) => <path key={k} d={`M${k * 60 - 15} -196H${k * 60 + 15}L${k * 44 + 11} 0H${k * 44 - 11}Z`} fill={RED} />)}
        <path d="M-95 -204H95V-184H-95Z" fill={RED} /><ellipse cx={0} cy={-104} rx={62} ry={52} fill={CREAM} />
        <g transform="translate(0 -110) scale(0.98)"><Face t={t} look={look} mood={mood} blinkSeed={seed} /></g>
        {shades > 0 && <g transform={`translate(${(look?.[0] ?? 0)} ${-112 - (1 - shades) * 170}) rotate(${(1 - shades) * 30})`} opacity={Math.min(1, shades * 4)}><path d="M-52 -14H52V2Q48 24 26 24Q6 24 3 0H-3Q-6 24 -26 24Q-48 24 -52 2Z" fill={INK} /><path d="M-38 -5L-26 12M16 -5L28 12" stroke="#5b52a8" strokeWidth={7} strokeLinecap="round" /></g>}
        <Txt y={-14} size={42} fill={INK}>{label}</Txt>
        <Limb pts={[[74, -92], ik([74, -92], armR, 44, 44, -1), armR]} c={INK} w={15} /><g transform={`translate(${armR[0]} ${armR[1]})`}>{held}<circle r={15} fill={CREAM} /></g>
      </g>
      {dim > 0 && <path d="M-100 -300H100V0H-100Z" fill={NIGHT} opacity={0} />}
    </g>
  );
};

const Price: React.FC<{x: number; at?: number; t: number; big?: number; hot?: number; children: string}> = ({x, at = -9, t, big = 1, hot = 0, children}) => (
  <g transform={`translate(${x} 1112) scale(${pop(t, at, 10, 170) * big}) rotate(${(1 - pop(t, at, 8)) * -20})`}><rect x={-95} y={-54} width={190} height={108} rx={18} fill={hot ? YELLOW : CREAM} stroke={INK} strokeWidth={5.6} /><Txt y={23} size={58} fill={INK}>{children}</Txt></g>
);

const Cinema: React.FC<{t: number; dark?: number}> = ({t, dark = 0}) => (
  <g>
    <rect x={-700} y={-900} width={2500} height={3500} fill="#7d2136" />
    {Array.from({length: 17}, (_, i) => <path key={i} d={`M${-640 + i * 140} -900Q${-610 + i * 140 + Math.sin(t * 0.9 + i) * 6} 300 ${-640 + i * 140} ${FLOOR}H${-572 + i * 140}Q${-552 + i * 140} 300 ${-572 + i * 140} -900Z`} fill="#96293f" />)}
    <rect x={-700} y={FLOOR} width={2500} height={1300} fill="#4a1a3a" />
    <g transform="translate(540 250)"><rect x={-370} y={-90} width={740} height={170} rx={30} fill={INK} /><Txt y={42} size={118} fill={YELLOW}>POPCORN</Txt>
      {Array.from({length: 22}, (_, i) => <circle key={i} cx={-350 + (i % 11) * 70} cy={i < 11 ? -90 : 80} r={12} fill={(Math.floor(t * 4) + i) % 2 ? "#fff6d6" : "#d9951e"} />)}</g>
    {dark > 0 && <rect x={-700} y={-900} width={2500} height={3500} fill="#140f2b" opacity={dark * 0.72} />}
  </g>
);
const Counter: React.FC = () => <g><rect x={-700} y={TOP} width={1450} height={FLOOR - TOP} fill="#e58a3c" /><rect x={-700} y={TOP - 12} width={1475} height={34} rx={12} fill="#ffb45c" />{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-660 + i * 285} y={TOP + 44} width={255} height={240} rx={18} fill="#cf7429" />)}</g>;
const Spot: React.FC<{x: number; y: number; r: number; o?: number}> = ({x, y, r, o = 0.2}) => <g opacity={o}><path d={`M${x - 40} -900H${x + 40}L${x + r} ${y}H${x - r}Z`} fill="#fff3c4" /><ellipse cx={x} cy={y} rx={r} ry={r * 0.2} fill="#fff3c4" /></g>;

// 1. the medium, alone in the dark, up to something
const Secret: React.FC<{t: number}> = ({t}) => {
  const job = cue(v, 1, "secret"), sh = pop(t, job, 11, 150), lean = ramp(t, S[1] - 0.3, S[1] + 0.2);
  const shift = Math.sin(t * 4.4) > 0 ? 12 : -12;
  return <Cam x={540} y={890 - lean * 30} z={1.18 + ramp(t, 0, 2.4) * 0.12 + sh * 0.14} r={-lean * 2}>
    <Cinema t={t} dark={1} /><rect x={-700} y={TOP} width={2500} height={1600} fill="#8a4b22" /><rect x={-700} y={TOP - 12} width={2500} height={34} fill="#c47a35" /><Spot x={540} y={TOP} r={330} o={0.3} />
    <Tub t={t} x={540 + lean * 20} s={2.05 + wobble(t, 0.02, 0.05)} label="M" tilt={lean * 6 + Math.sin(t * 2.2) * 2} look={sh > 0.5 ? [8, 2] : [shift, 0]} shades={sh} mood={sh > 0.5 ? {smile: 0.9, brow: 0.9} : {smile: -0.5, brow: 0.9, wide: 0.6}}
      armL={sh > 0.3 ? [-100, -60] : [-112, -120 + Math.sin(t * 13) * 12]} armR={lean > 0.4 && sh < 0.4 ? [46, -66] : [112, -118 + Math.sin(t * 13) * 12]} />
    {[[300, 1096, "NO!", 0.55], [785, 1130, "GO AWAY", 1.15]].map(([x, y, s, a]) => <g key={String(s)} transform={`translate(${x} ${y}) scale(${pop(t, Number(a), 9, 190) * (1 - ramp(t, S[1] - 0.2, S[1]))}) rotate(${Number(x) < 500 ? -9 : 8})`}><rect x={-125} y={-48} width={250} height={92} rx={16} fill={CREAM} stroke={INK} strokeWidth={8} /><Txt y={18} size={s === "NO!" ? 60 : 44} fill={RED}>{s as string}</Txt></g>)}
  </Cam>;
};

// 2-5 and the ending: the counter, the customer and the three tubs
const Shop: React.FC<{t: number}> = ({t}) => {
  const small = cue(v, 2, "Small"), large = cue(v, 2, "Large"), lot = cue(v, 3, "feels"), go = cue(v, 3, "maybe");
  const walks = cue(v, 4, "walks"), seven = cue(v, 4, "seven"), only = cue(v, 5, "only"), wow = cue(v, 5, "What");
  const end = t >= S[12] - 0.3, cover = cue(v, 12, "cover"), still = cue(v, 12, "still"), mind = cue(v, 13, "won't"), lose = cue(v, 13, "Losing");
  const mx = end ? 345 : interpolate(t, [walks - 0.5, walks + 0.75], [-330, 345], easeOut);
  const walking = end ? 0 : 1 - ramp(t, walks + 0.6, walks + 0.8);
  const hit = walks + 0.75;
  const glow = end ? 1 - ramp(t, cover + 0.5, cover + 0.9) : pop(t, only, 12, 120);
  const hide = end ? pop(t, cover, 13, 120) * (1 - ramp(t, mind - 0.15, mind + 0.15)) : 0;
  const chooseS = end ? 0 : ramp(t, go, go + 0.3) * (1 - ramp(t, S[4], S[4] + 0.3));
  const grab = end ? 0 : ramp(t, wow - 0.1, wow + 0.25);
  const sweat = end ? ramp(t, still, still + 0.3) * (1 - ramp(t, mind, mind + 0.2)) : 0;
  const z = end ? 1 + ramp(t, cover, still) * 0.03 : 1 + ramp(t, S[5], only + 0.3) * 0.2 - ramp(t, wow, wow + 0.4) * 0.2;
  const px = end ? 540 : 540 + ramp(t, S[5], only + 0.3) * 60 - ramp(t, wow, wow + 0.4) * 60;
  const gx = 880;
  const loc = (x: number, y: number): P => [-(x - gx) / 1.18, (y - FLOOR) / 1.18];
  const gh: P = hide > 0.05 ? [40, -318] : grab > 0 ? [110 + grab * 20, -300 - grab * 40] : chooseS > 0 ? [60 + chooseS * 70, -230 - chooseS * 90] : [30, -330 + Math.sin(t * 5) * 6];
  void loc;
  return <Cam x={px} y={960 - (z - 1) * 260} z={z}>
    <Cinema t={t} /><Counter />
    {glow > 0.02 && <g transform={`translate(590 860) rotate(${t * 22}) scale(${glow})`} opacity={0.85}>{Array.from({length: 12}, (_, i) => <path key={i} d="M0 0L-26 -300H26Z" fill={GOLD} transform={`rotate(${i * 30})`} opacity={0.55} />)}</g>}
    <Tub t={t} x={140 - (t > hit - 0.1 && !end ? ramp(t, hit - 0.1, hit + 0.1) * 12 : 0)} s={0.82 * (end ? 1 : 0.4 + 0.6 * pop(t, small, 9, 170))} label="S" seed={0.8} squash={wobble(t, small, 0.1) + wobble(t, hit, 0.08)} look={mx > -200 && !end ? [10, 0] : [9, -2]} mood={t < S[3] ? {smile: 0.7} : chooseS > 0.4 ? {open: 0.5, smile: 1, brow: 0.8} : glow > 0.4 ? {smile: -0.7, brow: 0.7, lids: 0.2} : {smile: 0.4}} armL={chooseS > 0.4 ? [-108, -160 + Math.sin(t * 20) * 14] : undefined} armR={chooseS > 0.4 ? [108, -160 - Math.sin(t * 20) * 14] : undefined} />
    <Tub t={t} x={590} s={1.32 * (end ? 1 : 0.4 + 0.6 * pop(t, large, 9, 150))} label="L" seed={1.7} squash={wobble(t, large, 0.1) + wobble(t, only, 0.09)} tilt={sweat * Math.sin(t * 40) * 1.5} look={sweat > 0.3 ? [-14, 2] : [9, -3]}
      mood={sweat > 0.3 ? {smile: -0.9, brow: 1, wide: 0.5} : glow > 0.4 ? {smile: 1, open: grab > 0.3 || end ? 0.55 : 0, brow: 0.7} : t > lot && t < S[4] ? {smile: -0.9, brow: 0.6, lids: 0.3} : {smile: 0.6, lids: 0.35}} armL={glow > 0.5 ? [-112, -165] : undefined} armR={glow > 0.5 ? [112, -165] : undefined} />
    {sweat > 0.1 && [0, 1, 2].map((i) => { const q = (t * 1.3 + i / 3) % 1; return <path key={i} d="M0 -14Q13 6 0 14Q-13 6 0 -14Z" fill="#9fe0ff" transform={`translate(${500 + i * 88} ${720 + q * 130}) scale(1.4)`} opacity={(1 - q) * sweat} />; })}
    {mx > -300 && <Tub t={t} x={mx} s={1.06} label="M" shades={1} walk={walking} squash={wobble(t, hit, 0.1)} look={[8, 0]} armR={end && t > lose ? [104, -150 + wobble(t, lose, 12)] : walking > 0.5 ? [100, -60 + Math.sin(t * 15) * 26] : undefined} armL={walking > 0.5 ? [-100, -60 - Math.sin(t * 15) * 26] : undefined} mood={{smile: 0.9, brow: 0.5, open: end && t > mind ? 0.4 : 0}} />}
    <Price x={140} at={end ? -9 : small + 0.35} t={t}>£4</Price>
    {(end || t > seven) && <Price x={345} at={end ? -9 : seven} t={t}>£7</Price>}
    <Price x={590} at={end ? -9 : large + 0.35} t={t} big={1 + wobble(t, lot, 0.35, 16, 5) + glow * 0.12} hot={glow > 0.5 ? 1 : 0}>£7.50</Price>
    {!end && t > only && <g transform={`translate(465 ${600 - ramp(t, wow, wow + 0.3) * 20}) scale(${pop(t, only + 0.15, 9, 170)}) rotate(-7)`}><rect x={-205} y={-68} width={410} height={128} rx={26} fill={GREEN} stroke={INK} strokeWidth={6.2} /><Txt y={26} size={64}>ONLY +50p</Txt></g>}
    <Guy t={t} x={gx} flip s={1.18} handN={gh} handF={end || grab < 0.1 ? [-10, -214] : [120, -370]} lean={hide > 0.1 ? 8 : grab * 7} hair={wobble(t, only, 14)}
      look={end && t > still ? [0, 0] : chooseS > 0.3 ? [12, 8] : [13, 3 + (t < S[4] ? Math.sin(t * 5) * 5 : 0)]} tilt={t > lot && t < go ? -8 : 0}
      mood={end ? (t > still ? {smile: -0.2, brow: 1.1, wide: 0.2} : {smile: 0.4}) : grab > 0.3 ? {open: 0.6, smile: 1, brow: 1, wide: 0.7} : glow > 0.4 ? {smile: 0.7, brow: 1, wide: 0.6} : t > lot && t < go ? {smile: -0.9, brow: 0.9} : {smile: 0.2, brow: 0.3}} />
    {hide > 0.02 && <g transform={`translate(${345 + (1 - hide) * 700} ${870 - (1 - hide) * 200})`}><Limb pts={[[528, 62], [270, 96], [0, 30]]} c="#ff8a6e" w={62} /><path d="M-128 -120Q-140 -160 -100 -156L86 -140Q124 -134 120 -90V90Q116 134 70 134H-80Q-126 130 -128 84Z" fill="#f3b98b" /><path d="M-124 -56H-20M-126 6H-20M-124 66H-20" stroke="#e0a577" strokeWidth={8.1} strokeLinecap="round" /></g>}
  </Cam>;
};

const Same: React.FC<{t: number}> = ({t}) => {
  const sm = cue(v, 6, "same"), pr = cue(v, 6, "price."), slam = pop(t, sm - 0.1, 12, 130);
  const card = (x: number, title: string, bg: string, happy: boolean) => (
    <g transform={`translate(${x} 0)`}><rect x={-235} y={330} width={470} height={900} rx={46} fill={bg} /><Txt y={440} size={74} fill={INK}>{title}</Txt>
      <ellipse cx={0} cy={1012} rx={180} ry={24} fill={INK} opacity={0.15} />
      <Tub t={t} x={0} s={1.55} y={1010} label="L" seed={1} mood={happy ? {smile: 1, brow: 0.6} : {smile: -0.6, brow: 0.5}} look={[happy ? -12 : 12, 0]} />
      <g transform={`translate(0 1118) scale(${1 + wobble(t, pr, 0.3, 18, 6)})`}><rect x={-140} y={-62} width={280} height={118} rx={20} fill={YELLOW} stroke={INK} strokeWidth={5.6} /><Txt y={24} size={78} fill={INK}>£7.50</Txt></g></g>
  );
  return <g><rect width={1080} height={1920} fill={PURPLE} />{Array.from({length: 14}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={((i * 397 + t * 40) % 2000) - 40} r={26 + (i % 3) * 16} fill="#9d8df0" />)}
    <Cam z={1 + ramp(t, S[6], S[7]) * 0.05}>{card(285, "BEFORE", "#ffb9a8", false)}{card(795, "AFTER", "#fff0c2", true)}
      <g transform={`translate(540 720) scale(${slam})`}><circle r={92} fill={INK} /><path d="M-40 -20H40M-40 22H40" stroke={YELLOW} strokeWidth={24} strokeLinecap="round" /></g></Cam></g>;
};

const Stage: React.FC<{t: number}> = ({t}) => {
  const dec = cue(v, 7, "decoy"), lose = cue(v, 7, "lose"), good = cue(v, 7, "looks") - 0.1;
  const fall = ramp(t, lose - 0.1, lose + 0.25);
  return <Cam x={540} y={930} z={1.02 + ramp(t, S[7], S[8]) * 0.08}>
    <Cinema t={t} dark={0.55} /><path d="M-700 1130H1800V2300H-700Z" fill="#8a4b22" /><path d="M-700 1130H1800V1160H-700Z" fill="#c47a35" />
    <Spot x={330} y={1190} r={250} o={0.3 * (1 - fall * 0.7)} /><Spot x={760} y={1190} r={270} o={0.12 + pop(t, good, 14, 90) * 0.3} />
    <g transform={`translate(330 560) scale(${pop(t, dec, 9, 160)}) rotate(-6)`}><rect x={-215} y={-80} width={430} height={150} rx={24} fill={YELLOW} stroke={INK} strokeWidth={6.8} /><Txt y={34} size={104} fill={INK}>DECOY</Txt></g>
    <Tub t={t} x={330} y={1190} s={1.5} label="M" shades={1} tilt={-fall * 14 + wobble(t, lose + 0.25, 7)} squash={fall * 0.1} mood={{smile: fall > 0.5 ? 0.8 : 0.9, open: fall > 0.5 ? 0.35 : 0}} look={[8, 0]} armR={fall > 0.5 ? [100, -178] : [104, -70]} held={fall > 0.5 ? <g transform="translate(6 -58)"><rect x={-7} y={0} width={14} height={60} fill="#a34f2e" /><rect x={-66} y={-46} width={132} height={64} rx={12} fill="#cfd3e6" stroke={INK} strokeWidth={6} /><Txt y={2} size={40} fill={INK}>LAST</Txt></g> : null} />
    <Tub t={t} x={770} y={1190} s={1.75} label="L" seed={1.4} squash={wobble(t, good, 0.12)} mood={t > good ? {smile: 1, open: 0.6, brow: 1} : {smile: 0.3}} look={t > good ? [0, -4] : [-10, 0]} armL={t > good ? [-108, -172] : undefined} armR={t > good ? [100, -176] : undefined}
      held={t > good ? <g transform="translate(0 -40)"><path d="M-32 -60H32Q32 0 0 8Q-32 0 -32 -60Z" fill={YELLOW} stroke={INK} strokeWidth={6} /><rect x={-7} y={6} width={14} height={20} fill={YELLOW} /><rect x={-26} y={22} width={52} height={14} rx={5} fill={INK} /></g> : null} />
    {t > good && Array.from({length: 34}, (_, i) => { const q = t - good - (i % 9) * 0.05; if (q < 0) return null; return <rect key={i} x={-10} y={-7} width={20} height={14} fill={[YELLOW, TEAL, CORAL, "white"][i % 4]} transform={`translate(${420 + ((i * 97) % 640)} ${-60 + q * 620 + ((i * 53) % 300)}) rotate(${q * 400 + i * 40})`} />; })}
  </Cam>;
};

const Compare: React.FC<{t: number}> = ({t}) => {
  const easier = cue(v, 8, "easier"), comp = cue(v, 8, "compares"), k = ramp(t, easier - 0.4, easier);
  const tip = interpolate(t, [comp - 0.1, comp + 0.25], [0, 13], ease) + wobble(t, comp + 0.25, 6, 12, 3);
  const quest = ["£1?", "£5?", "£20?", "£3?", "£9?"];
  const arm = (sx: number): P => [540 + sx * 300 * Math.cos((tip * Math.PI) / 180), 930 + sx * 300 * Math.sin((tip * Math.PI) / 180)];
  const a = arm(-1), b = arm(1);
  return <g><rect width={1080} height={1920} fill="#2f6f86" />{[300, 620, 940, 1260, 1580].map((y, i) => <path key={y} d={`M-50 ${y}Q270 ${y - 80 + i * 20} 540 ${y}T1130 ${y}`} stroke="#3a7f97" strokeWidth={56} fill="none" />)}
    <Cam y={960 - k * 20} z={1 + (t - S[8]) * 0.012}>
      <Brain t={t} x={540} y={interpolate(k, [0, 1], [860, 480])} s={interpolate(k, [0, 1], [1.35, 0.9])} tilt={(1 - k) * Math.sin(t * 5) * 4} look={k > 0.5 ? [t > comp ? 10 : 0, 11] : [Math.sin(t * 6) * 13, -9]} mood={k > 0.5 ? {smile: 0.95, brow: 0.6} : {smile: -0.7, brow: 0.9, wide: 0.35}} handL={k > 0.5 ? [-215, 160] : [-200, -30 + Math.sin(t * 12) * 12]} handR={k > 0.5 ? [215, 160] : [240, 130]} />
      {k < 1 && quest.map((q, i) => { const an = t * 1.1 + (i / 5) * Math.PI * 2; return <g key={q} opacity={1 - k} transform={`translate(${540 + Math.cos(an) * 400} ${790 + Math.sin(an) * 390}) scale(${pop(t, S[8] + 0.3 + i * 0.22, 9, 170)}) rotate(${Math.sin(an * 2) * 12})`}><Txt size={96} y={30} fill={YELLOW}>{q}</Txt></g>; })}
      {k > 0 && <g opacity={k}><rect x={524} y={930} width={32} height={320} fill={INK} /><rect x={400} y={1240} width={280} height={44} rx={18} fill={INK} /><Limb pts={[a, b]} c={INK} w={26} /><circle cx={540} cy={930} r={30} fill={YELLOW} />
        {([[a, "M", 0.72], [b, "L", 0.9]] as [P, string, number][]).map(([q, l, s]) => <g key={l}><path d={`M${q[0]} ${q[1]}L${q[0] - 110} ${q[1] + 230}H${q[0] + 110}Z`} fill="none" stroke={CREAM} strokeWidth={8} /><Tub t={t} x={q[0]} y={q[1] + 230} s={s} label={l} shades={l === "M" ? 1 : 0} mood={{smile: 0.9, open: l === "L" && t > comp ? 0.5 : 0}} /><path d={`M${q[0] - 130} ${q[1] + 228}H${q[0] + 130}Q${q[0] + 100} ${q[1] + 274} ${q[0]} ${q[1] + 274}Q${q[0] - 100} ${q[1] + 274} ${q[0] - 130} ${q[1] + 228}Z`} fill={CORAL} /></g>)}</g>}
    </Cam></g>;
};

const Gem: React.FC<{t: number; x: number; y: number; s: number; c: string; mood?: Mood; tilt?: number}> = ({t, x, y, s, c, mood, tilt = 0}) => <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}><path d="M-100 -60L-56 -110H56L100 -60L0 90Z" fill={c} /><path d="M-100 -60H100M-56 -110L-30 -60L0 90L30 -60L56 -110" stroke="white" strokeWidth={7} opacity={0.55} fill="none" strokeLinejoin="round" /><g transform="translate(0 -36) scale(0.8)"><Face t={t} mood={mood} /></g></g>;
const Diamonds: React.FC<{t: number}> = ({t}) => {
  const dec = cue(v, 9, "Decoys"), up = cue(v, 9, "profit"), pct = cue(v, 9, "about"), g = ramp(t, up - 0.1, pct + 0.5);
  return <g><rect width={1080} height={1920} fill="#34305f" />{Array.from({length: 24}, (_, i) => <path key={i} d="M0 -14Q2 -2 14 0Q2 2 0 14Q-2 2 -14 0Q-2 -2 0 -14Z" fill="white" opacity={0.25 + 0.4 * Math.abs(Math.sin(t * 2 + i))} transform={`translate(${(i * 173) % 1080} ${(i * 487 + i * i * 61) % 1360}) scale(${0.8 + (i % 3) * 0.6})`} />)}
    <Cam z={1 + (t - S[9]) * 0.01}>
      <rect x={90} y={330} width={900} height={590} rx={40} fill={INK} /><rect x={122} y={362} width={836} height={526} rx={20} fill="#dff6f8" /><rect x={122} y={362} width={836} height={74} rx={20} fill={TEAL} /><Txt x={540} y={416} size={46} fill={INK}>DIAMONDS ONLINE</Txt><path d="M20 920H1060L1010 972H70Z" fill="#8fa3c7" />
      <Gem t={t} x={690} y={680} s={1.35} c="#7fd6ee" mood={t > dec ? {smile: 1, brow: 0.7, open: 0.4} : {smile: 0.5}} tilt={Math.sin(t * 3) * 3 + wobble(t, dec + 0.5, 8)} />
      <g transform={`translate(${interpolate(t, [dec - 0.1, dec + 0.35], [-460, 0], easeOut)} 0)`}><clipPath id="scr"><rect x={122} y={436} width={1400} height={452} /></clipPath><g clipPath={t < dec + 0.4 ? undefined : "url(#scr)"}><Gem t={t} x={350} y={700} s={1.05} c="#b9c2d6" mood={{smile: -0.6, lids: 0.5}} tilt={-6} /><g transform="translate(350 640)"><path d="M-46 -14H46V2Q42 20 24 20Q6 20 3 0H-3Q-6 20 -24 20Q-42 20 -46 2Z" fill={INK} /></g></g></g>
      {Array.from({length: 7}, (_, i) => { const h = (60 + i * 6) * (1 + g * (i / 6) * 0.9) * pop(t, S[9] + 0.3 + i * 0.07, 14, 120); return <rect key={i} x={150 + i * 114} y={1290 - h * 1.5} width={86} height={h * 1.5} rx={12} fill={i === 6 ? YELLOW : TEAL} />; })}
      <path d="M130 1300H960" stroke={CREAM} strokeWidth={6.2} strokeLinecap="round" />
      {t > pct && <g transform={`translate(420 1080) scale(${pop(t, pct + 0.2, 9, 160)}) rotate(-6)`}><rect x={-250} y={-92} width={500} height={170} rx={30} fill={GREEN} stroke={INK} strokeWidth={6.8} /><Txt y={36} size={116}>+14%</Txt></g>}
    </Cam></g>;
};

const Ninety: React.FC<{t: number}> = ({t}) => {
  const n0 = cue(v, 10, "tried") - 0.1, n1 = cue(v, 10, "times,") + 0.1, only = cue(v, 10, "only"), el = cue(v, 10, "eleven") - 0.1;
  const shown = Math.floor(interpolate(t, [n0, n1], [0, 91], clamp)), wins = new Set([3, 11, 19, 26, 38, 44, 52, 60, 67, 75, 86]);
  const tw = pop(t, S[10] + 0.35, 9, 160) * (1 - ramp(t, n0 - 0.5, n0 - 0.2)), out = ramp(t, only, el);
  return <g><rect width={1080} height={1920} fill={NIGHT} />
    {tw > 0.01 && <g transform={`translate(540 760) scale(${tw}) rotate(${-6 + Math.sin(t * 6) * 3})`}><rect x={-370} y={-150} width={740} height={270} rx={44} fill={CORAL} stroke={INK} strokeWidth={8.7} /><Txt y={62} size={190}>TWIST</Txt></g>}
    <Cam z={1 + ramp(t, el, S[11]) * 0.05} y={940}>
      {Array.from({length: shown}, (_, i) => { const x = 138 + (i % 10) * 90, y = 500 + Math.floor(i / 10) * 84, w = wins.has(i), a = n0 + (i / 91) * (n1 - n0);
        const s = pop(t, a, 10, 220) * (w ? 1 + out * 0.28 + wobble(t, el, 0.3, 20, 5) : 1 - out * 0.3);
        return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}><path d="M-26 -22H26L19 32H-19Z" fill={w && out > 0.5 ? YELLOW : out > 0.5 ? "#46417c" : CREAM} /><path d="M-9 -22H9L6 32H-6Z" fill={out > 0.5 ? (w ? "#d9951e" : "#3a3568") : RED} />{[-17, 0, 17].map((k) => <circle key={k} cx={k} cy={-26} r={12} fill={out > 0.5 && !w ? "#46417c" : "#ffe69a"} />)}</g>; })}
      {shown > 0 && <g transform={`translate(540 400) scale(${pop(t, n0, 12, 150)})`}><Txt size={170} fill={out > 0.5 ? YELLOW : "white"}>{t > el ? "11 / 91" : out > 0.02 ? "? / 91" : shown}</Txt></g>}
    </Cam></g>;
};

const Taste: React.FC<{t: number}> = ({t}) => {
  const taste = cue(v, 11, "taste"), num = cue(v, 11, "comparing") - 0.15, chew = t > taste + 0.25 ? 0.5 + 0.5 * Math.sin(t * 17) : 0;
  const lift = interpolate(t, [taste - 0.45, taste - 0.1, taste + 0.2, taste + 0.5], [0, 1, 1, 0.1], ease);
  return <g><rect width={1080} height={1920} fill="#ffb45c" />{Array.from({length: 7}, (_, i) => <rect key={i} x={i * 180 - 40} width={76} height={1920} fill="#ffc174" />)}<rect y={FLOOR} width={1080} height={700} fill="#c9663f" />
    <Cam x={540 - 60 * ramp(t, taste - 0.4, taste)} y={960 - 60 * ramp(t, taste - 0.4, taste)} z={1 + ramp(t, taste - 0.4, taste) * 0.18 - ramp(t, num - 0.3, num) * 0.14}>
      <Guy t={t} x={400} s={1.55} handF={[104, -262]} handN={[interpolate(lift, [0, 1], [96, 72]), interpolate(lift, [0, 1], [-300, -428])]} held={lift > 0.05 && t < taste + 0.22 ? <g transform="translate(6 -20)"><circle r={18} fill="#ffe69a" /><circle cx={14} cy={-8} r={14} fill="#fff0c2" /></g> : null}
        heldF={<g transform="translate(16 40) scale(0.85)"><path d="M-70 -130H70L52 20H-52Z" fill={CREAM} />{[-1, 0, 1].map((k) => <path key={k} d={`M${k * 46 - 12} -130H${k * 46 + 12}L${k * 34 + 9} 20H${k * 34 - 9}Z`} fill={RED} />)}{[-50, -18, 16, 48].map((k, i) => <circle key={k} cx={k} cy={-138 - (i % 2) * 14} r={28} fill={i % 2 ? "#fff0c2" : "#ffe69a"} />)}</g>}
        look={[8, t < taste ? 8 : 0]} mood={t > taste + 0.2 ? {open: chew * 0.3, smile: 0.9, brow: 0.8, laugh: t > taste + 0.5 && t < num ? 1 : 0} : {smile: 0.4, brow: 0.6, wide: 0.3}} hair={chew * 8} />
      {t > num && ["£4", "£7", "£7.50"].map((p, i) => { const a = num + i * 0.16, q = Math.max(0, t - a - 0.75); return <g key={p} transform={`translate(${800 + (i % 2) * 20 + q * 30} ${440 + i * 190 + q * q * 2600}) scale(${pop(t, a, 9, 170)}) rotate(${(i - 1) * 8 + q * 120})`}><rect x={-120} y={-64} width={240} height={122} rx={20} fill={CREAM} stroke={INK} strokeWidth={5.6} /><Txt y={26} size={74} fill={INK}>{p}</Txt></g>; })}
    </Cam></g>;
};

export const Decoy: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  useFont();
  const g = 0.12;
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      <Audio src={staticFile("v003.wav")} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <Shot t={t} a={0} b={S[2] + 0.35}><Secret t={t} /></Shot>
        <Shot t={t} a={S[2] - g} b={S[6] + 0.35} enter="iris" cy={760}><Shop t={t} /></Shot>
        <Shot t={t} a={S[6] - g} b={S[7] + 0.35} enter="slide"><Same t={t} /></Shot>
        <Shot t={t} a={S[7] - g} b={S[8] + 0.5} enter="iris" cx={330}><Stage t={t} /></Shot>
        <Shot t={t} a={S[8] - g} b={S[9] + 0.5} enter="drop"><Compare t={t} /></Shot>
        <Shot t={t} a={S[9] - g} b={S[10] + 0.05} enter="slideL"><Diamonds t={t} /></Shot>
        <Shot t={t} a={S[10] - 0.02} b={S[11] + 0.4}><Ninety t={t} /></Shot>
        <Shot t={t} a={S[11] - g} b={S[12] + 0.4} enter="iris" cy={700}><Taste t={t} /></Shot>
        <Shot t={t} a={S[12] - g} b={END + 1} enter="slide"><Shop t={t} /></Shot>
      </svg>
      <Captions t={t} voice={v} />
    </AbsoluteFill>
  );
};
export const DecoyComposition: React.FC = () => <Composition id="Decoy" component={Decoy} durationInFrames={Math.ceil(END * FPS)} fps={FPS} width={1080} height={1920} />;
