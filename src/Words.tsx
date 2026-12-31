import {AbsoluteFill, Audio, Composition, interpolate, staticFile, useCurrentFrame} from "remotion";
import v from "./v005.json";
import {Brain, CORAL, CREAM, Cam, Captions, FLOOR, FPS, Guy, INK, Limb, NIGHT, P, PINK, PURPLE, Person, Shot, TEAL, Txt, YELLOW, clamp, cue, ease, easeOut, pop, ramp, useFont, wobble} from "./kit";

const S = v.lines.map((l) => l.start), END = v.total + 0.5;
const GREEN = "#4bb578", RED = "#e0445c";
const L1 = ["Bed", "Rest", "Awake", "Tired", "Dream"], L2 = ["Snore", "Blanket", "Doze", "Pillow", "Nap"];
const WORDS = [...L1.map((w) => [w, cue(v, 1, w)] as const), ...L2.map((w) => [w, cue(v, 2, w)] as const)];
const FILL = [YELLOW, "#ffd0c0", TEAL, "#c9beff", PINK];

const Sky: React.FC<{t: number; top?: string; low?: string}> = ({t, top = NIGHT, low = "#3d3678"}) => <g>
  <rect x={-600} y={-700} width={2300} height={3300} fill={top} />
  {[0, 1, 2].map((i) => <path key={i} d={`M-600 ${1050 + i * 190}Q${-60} ${960 + i * 190 + Math.sin(t * 0.8 + i) * 26} 540 ${1050 + i * 190}T1700 ${1050 + i * 190}V2700H-600Z`} fill={low} opacity={0.45 + i * 0.2} />)}
  {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 211) % 1080} cy={(i * 173) % 1000} r={3 + (i % 3) * 2} fill="white" opacity={0.25 + 0.5 * Math.abs(Math.sin(t * 1.6 + i))} />)}
</g>;
const Tile: React.FC<{x: number; y: number; k?: number; r?: number; w?: number; c?: string; mark?: "yes" | "no"; mk?: number; children: string}> = ({x, y, k = 1, r = 0, w = 440, c = CREAM, mark, mk = 0, children}) => <g transform={`translate(${x} ${y}) scale(${k}) rotate(${r})`}>
  <rect x={-w / 2} y={-66} width={w} height={140} rx={30} fill={INK} /><rect x={-w / 2} y={-74} width={w} height={136} rx={30} fill={c} stroke={INK} strokeWidth={6.2} /><Txt y={26} size={80} fill={INK}>{children}</Txt>
  {mark && <g transform={`translate(${w / 2 - 8} -58) scale(${mk})`}><circle r={50} fill={mark === "yes" ? GREEN : RED} stroke={INK} strokeWidth={5.6} /><path d={mark === "yes" ? "M-20 2L-5 18L22 -16" : "M-17 -17L17 17M17 -17L-17 17"} stroke="white" strokeWidth={8.1} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
</g>;

// 1-3: a shifty brain, then ten words dropped into a jar
const List: React.FC<{t: number}> = ({t}) => {
  const lie = cue(v, 0, "lie"), rem = cue(v, 0, "Remember"), k = ramp(t, rem - 0.2, rem + 0.3), test = cue(v, 3, "test"), lid = pop(t, S[3] + 0.1, 12, 170);
  const cross = pop(t, lie - 0.1, 10, 180) * (1 - k);
  const now = WORDS.filter((w) => t >= w[1] - 0.08).length - 1, jy = 1150;
  return <Cam x={540} y={960 - (1 - k) * 60} z={1 + (1 - k) * 0.12 + ramp(t, S[3], S[4]) * 0.05} r={(1 - k) * Math.sin(t * 2) * 1.2}>
    <Sky t={t} />
    <Brain t={t} x={540} y={interpolate(k, [0, 1], [760, 520])} s={interpolate(k, [0, 1], [1.7, 1.0])} squash={wobble(t, 0, 0.09, 20, 4) + (now >= 0 ? wobble(t, WORDS[now][1], 0.05) : 0)} tilt={(1 - k) * Math.sin(t * 4) * 3}
      look={k < 0.5 ? [Math.sin(t * 5) > 0 ? 13 : -13, 3] : t > S[3] ? [6, 10] : [0, 13]} mood={k < 0.5 ? {smile: 1, brow: -0.6, lids: 0.5} : t > test - 0.1 ? {smile: 1, lids: 0.45, brow: 0.8} : {smile: 0.6, brow: 0.6, open: now >= 0 && t < S[3] ? 0.35 : 0}}
      handL={k < 0.5 ? [-205, 190 - cross * 30] : [-250, 120]} handR={k < 0.5 ? [205, 190 - cross * 30] : [250, 120]} />
    <g transform={`translate(790 330) scale(${cross}) rotate(9)`}><rect x={-170} y={-70} width={340} height={124} rx={24} fill={RED} stroke={INK} strokeWidth={6.8} /><Txt y={24} size={84}>LIAR</Txt></g>
    {k > 0 && <g transform={`translate(0 ${(1 - k) * 900})`}>
      <path d={`M270 ${jy - 260}H810V${jy + 90}Q810 ${jy + 150} 750 ${jy + 150}H330Q270 ${jy + 150} 270 ${jy + 90}Z`} fill="#9fd8ee" opacity={0.28} />
      {WORDS.map(([w, a], i) => { if (t < a + 0.38) return null; const q = pop(t, a + 0.38, 11, 160), x = 385 + (i % 3) * 155 + (Math.floor(i / 3) % 2) * 18, y = jy + 105 - Math.floor(i / 3) * 84; return <g key={w} transform={`translate(${x} ${y - (1 - q) * 210}) rotate(${((i * 37) % 21) - 10})`}><rect x={-73} y={-32} width={146} height={62} rx={14} fill={FILL[i % 5]} stroke={INK} strokeWidth={6} /><Txt y={11} size={w.length > 6 ? 29 : 36} fill={INK}>{w}</Txt></g>; })}
      <path d={`M270 ${jy - 260}V${jy + 90}Q270 ${jy + 150} 330 ${jy + 150}H750Q810 ${jy + 150} 810 ${jy + 90}V${jy - 260}`} fill="none" stroke="#d8f3fb" strokeWidth={15} strokeLinecap="round" /><path d={`M310 ${jy - 190}V${jy + 20}`} stroke="white" strokeWidth={8.7} strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(540 ${jy - 285 - (1 - lid) * 1400}) rotate(${(1 - lid) * 20})`}><rect x={-300} y={-28} width={600} height={62} rx={20} fill={CORAL} stroke={INK} strokeWidth={6.2} /></g></g>}
    {now >= 0 && t < S[3] && (() => { const [w, a] = WORDS[now], drop = interpolate(t, [a + 0.2, a + 0.42], [0, 1], clamp); return <Tile x={540} y={780 + drop * drop * 260} k={pop(t, a - 0.08, 11, 260) * (1.15 - drop * 0.7)} r={now % 2 ? 4 : -4} c={FILL[now % 5]}>{w}</Tile>; })()}
  </Cam>;
};

const Shelves: React.FC<{x?: number}> = ({x = 0}) => <g transform={`translate(${x} 0)`}>{[0, 1, 2].map((r) => <g key={r}>{Array.from({length: 13}, (_, i) => { const h = 90 + ((i * 47 + r * 31) % 70); return <rect key={i} x={-300 + i * 130} y={640 + r * 230 - h} width={96} height={h} rx={12} fill={[CORAL, YELLOW, TEAL, PURPLE, PINK][(i + r * 2) % 5]} />; })}<rect x={-400} y={640 + r * 230} width={2000} height={26} fill="#a5583c" /></g>)}</g>;
const Lost: React.FC<{t: number; tint?: number}> = ({t, tint = 0}) => <g>
  <rect x={-600} y={-700} width={2300} height={3300} fill="#ffdfa8" /><Shelves x={Math.sin(t * 0.7) * 12} /><rect x={-600} y={FLOOR - 40} width={2300} height={1300} fill="#d98b5f" />
  <Guy t={t} x={540} s={0.82} look={[Math.sin(t * 6) * 12, -5]} mood={{smile: -1, open: 0.45, brow: 1, wide: 0.7}} handN={[34, -420 + Math.sin(t * 18) * 6]} handF={[-20, -300]} tilt={Math.sin(t * 6) * 4} hair={Math.sin(t * 9) * 6} />
  {[0, 1, 2, 3].map((i) => { const u = (t * 1.5 + i / 4) % 1; return <path key={i} d="M0 -14Q13 6 0 14Q-13 6 0 -14Z" fill="#6cc9f2" transform={`translate(${590 + (i % 2 ? 1 : -1) * 32 + u * (i % 2 ? 50 : -40)} ${960 + u * 220}) scale(1.4)`} opacity={1 - u} />; })}
  {[-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * (400 + Math.sin(t) * 14)} 0)`}><path d={`M-90 ${FLOOR}V380Q-90 270 0 270Q90 270 90 380V${FLOOR}Z`} fill="#7a4a63" opacity={0.85} /></g>)}
  {tint > 0 && <rect x={-600} y={-700} width={2300} height={3300} fill="#c89a5a" opacity={tint * 0.25} />}
</g>;
const Photo: React.FC<{x: number; y: number; r: number; k?: number; s?: number; id: string; children: React.ReactNode}> = ({x, y, r, k = 1, s = 1, id, children}) => <g transform={`translate(${x} ${y}) scale(${k * s}) rotate(${r})`}><rect x={-190} y={-220} width={380} height={450} rx={12} fill={INK} opacity={0.25} transform="translate(12 14)" /><rect x={-190} y={-220} width={380} height={450} rx={12} fill="white" /><clipPath id={id}><rect x={-165} y={-195} width={330} height={330} /></clipPath><g clipPath={`url(#${id})`}>{children}</g></g>;
const LostMini: React.FC<{t: number}> = ({t}) => <g transform="translate(-205 -420) scale(0.38)"><Lost t={t} /></g>;
const Beach: React.FC<{t: number}> = ({t}) => <g><rect x={-165} y={-195} width={330} height={330} fill="#a7e3f2" /><circle cx={95} cy={-130} r={36} fill={YELLOW} /><rect x={-165} y={-20} width={330} height={60} fill="#4f9fd6" /><rect x={-165} y={30} width={330} height={120} fill="#ffd98a" /><g transform="translate(-20 130) scale(0.42)"><Guy t={t} x={0} y={0} shadow={false} mood={{smile: 1, open: 0.4}} handN={[90, -400]} /></g></g>;
const Cake: React.FC<{t: number}> = ({t}) => <g><rect x={-165} y={-195} width={330} height={330} fill="#c9beff" /><g transform="translate(-60 170) scale(0.46)"><Guy t={t} x={0} y={0} shadow={false} mood={{smile: 1}} /></g><rect x={10} y={60} width={130} height={80} rx={10} fill={PINK} /><path d="M10 80Q32 104 54 80T98 80T140 80V60H10Z" fill="white" />{[38, 75, 112].map((x) => <g key={x}><path d={`M${x} 60V26`} stroke={CORAL} strokeWidth={5.6} /><ellipse cx={x} cy={14} rx={7} ry={12 + Math.sin(t * 14 + x) * 2} fill={YELLOW} /></g>)}</g>;
const Dog: React.FC = () => <g><rect x={-165} y={-195} width={330} height={330} fill="#b9e6b0" /><rect x={-165} y={70} width={330} height={80} fill="#7bc96f" /><path d="M-70 90Q-80 0 0 -10Q80 0 70 90Z" fill="#a0673f" /><circle cy={-50} r={66} fill="#a0673f" /><path d="M-60 -80Q-110 -70 -88 4Q-60 0 -48 -60ZM60 -80Q110 -70 88 4Q60 0 48 -60Z" fill="#6e4328" /><circle cx={-24} cy={-60} r={9} fill={INK} /><circle cx={24} cy={-60} r={9} fill={INK} /><ellipse cy={-28} rx={15} ry={11} fill={INK} /><path d="M-18 -8Q0 12 18 -8" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>;

const Album: React.FC<{t: number}> = ({t}) => {
  const st = cue(v, 5, "story"), mix = cue(v, 5, "mixed"), made = cue(v, 6, "made"), third = cue(v, 6, "third") - 0.15;
  const stamp = pop(t, made - 0.05, 12, 190), out = ramp(t, third - 0.8, third - 0.35);
  const ph = [[285, 560, -6], [790, 600, 5], [300, 1040, 4], [780, 1070, -5]];
  return <g><rect width={1080} height={1920} fill="#8d5a6e" /><g transform={`translate(0 ${-out * 1700})`}><rect x={40} y={290} width={1000} height={1050} rx={40} fill="#5d3750" /><rect x={70} y={320} width={940} height={990} rx={26} fill="#f4dfc0" /><path d="M540 320V1310" stroke="#dcc09a" strokeWidth={6.2} />
    <Cam z={1 + ramp(t, S[5], made) * 0.04 + stamp * 0.04} y={940}>
      <Photo id="p1" x={ph[0][0]} y={ph[0][1]} r={ph[0][2]} k={pop(t, S[5] + 0.1, 11, 160)}><Beach t={t} /></Photo>
      <Photo id="p2" x={ph[1][0]} y={ph[1][1]} r={ph[1][2]} k={pop(t, S[5] + 0.3, 11, 160)}><Cake t={t} /></Photo>
      <Photo id="p3" x={ph[2][0]} y={ph[2][1]} r={ph[2][2]} k={pop(t, S[5] + 0.5, 11, 160)}><Dog /></Photo>
      <Photo id="p4" x={interpolate(t, [mix - 0.2, mix + 0.3], [540, ph[3][0]], ease)} y={interpolate(t, [mix - 0.2, mix + 0.3], [830, ph[3][1]], ease)} r={ph[3][2]} k={pop(t, st - 0.1, 11, 160)} s={1.35 - ramp(t, mix - 0.2, mix + 0.3) * 0.35}><LostMini t={t} /></Photo>
      {t > made - 0.05 && <g transform={`translate(770 1050) scale(${1.6 - stamp * 0.6}) rotate(-14)`} opacity={Math.min(1, stamp * 2)}><rect x={-205} y={-74} width={410} height={136} rx={18} fill="white" stroke={RED} strokeWidth={15} /><Txt y={28} size={90} fill={RED}>MADE UP</Txt></g>}
    </Cam></g>
    {out > 0 && <g transform={`translate(0 ${(1 - out) * 1300})`}><Txt x={540} y={430} size={96} fill={YELLOW}>ABOUT 1 IN 3</Txt>
      {[TEAL, YELLOW, "#4f8fd6"].map((c, i) => { const on = i === 1 && t > third; return <g key={i}><Person t={t} x={200 + i * 340} s={1.5} c={c} skin={["#8a5a3c", "#f3b98b", "#c68a5e"][i]} hair={[INK, "#a34f2e", "#5a3a2a"][i]} bun={i === 0} seed={i * 0.5} look={on ? [0, -10] : [i ? -6 : 6, 0]} mood={on ? {open: 0.4, brow: 1, wide: 0.5} : {smile: -0.2, brow: 0.3, lids: 0.3}} tilt={on ? 0 : Math.sin(t * 6 + i) * 6} />
        {on && <g transform={`translate(540 640) scale(${pop(t, third, 10, 160) * 0.62})`}><path d="M-190 80Q-260 0 -180 -60Q-160 -170 -40 -150Q50 -210 130 -140Q240 -130 230 -20Q270 80 160 110Q80 170 -10 130Q-120 170 -190 80Z" fill="white" stroke={INK} strokeWidth={7.4} /><circle cx={-20} cy={196} r={22} fill="white" stroke={INK} strokeWidth={5.6} /><g transform="translate(0 -12) scale(0.9)"><clipPath id="th"><circle cy={-10} r={126} /></clipPath><g clipPath="url(#th)"><LostMini t={t} /></g></g></g>}</g>; })}</g>}
  </g>;
};

const Argue: React.FC<{t: number}> = ({t}) => { const a = Math.sin(t * 7) > 0; return <g><rect width={540} height={1920} fill={CORAL} /><rect x={540} width={540} height={1920} fill={TEAL} /><rect y={FLOOR - 20} width={1080} height={640} fill={INK} opacity={0.25} />
  <path d="M500 0L570 420L510 700L575 1050L505 1400L560 1920" stroke={CREAM} strokeWidth={16} fill="none" strokeLinejoin="round" />
  {[0, 1].map((i) => { const on = a === (i === 0); return <g key={i} transform={`translate(${on ? (i ? -18 : 18) : 0} 0)`}><Person t={t} x={i ? 800 : 280} s={1.75} c="white" skin={i ? "#c68a5e" : "#f3b98b"} hair={i ? INK : "#8a8fa8"} bun={i === 1} look={[i ? -14 : 14, 0]} mood={{brow: -0.7, open: on ? 0.6 : 0, smile: -0.8}} tilt={on ? (i ? -6 : 6) : 0} hand={on ? [i ? -100 : 120, -280] : undefined} />
    <g transform={`translate(${i ? 800 : 280} 390) scale(${pop(t, S[7] + 0.15 + i * 0.35, 10, 170) * (on ? 1.08 : 0.94)}) rotate(${i ? 4 : -4})`}><rect x={-205} y={-82} width={410} height={144} rx={36} fill="white" stroke={INK} strokeWidth={6.8} /><path d="M-24 58L0 104L24 58Z" fill="white" /><Txt y={12} size={52} fill={INK}>{i ? "NOT REALLY!" : "IT COUNTS!"}</Txt></g></g>; })}</g>; };

// the memory being repainted with details that change each time
const Rebuild: React.FC<{t: number}> = ({t}) => {
  const isnt = cue(v, 8, "isn't"), each = cue(v, 8, "Each"), gaps = cue(v, 8, "fills"), x = pop(t, isnt, 12, 170) * (1 - ramp(t, each - 0.2, each + 0.1));
  const n = t < each ? 0 : 1 + Math.floor((t - each) / 0.95), at = each + (n - 1) * 0.95, col = ["#a7e3f2", "#ffc6a0", "#c9beff", "#b9e6b0", "#ffe08a"][n % 5];
  const g = pop(t, gaps, 10, 150);
  return <g><Sky t={t} top="#2f6f86" low="#3a7f97" /><Cam z={1 + (t - S[8]) * 0.012} y={930}>
    <rect x={150} y={290} width={780} height={620} rx={24} fill="#a5583c" /><rect x={186} y={326} width={708} height={548} rx={8} fill={col} />
    <clipPath id="cv"><rect x={186} y={326} width={708} height={548} /></clipPath><g clipPath="url(#cv)">
      <rect x={186} y={760} width={708} height={120} fill={["#ffd98a", "#7bc96f", "#e08a5f", "#ffd98a", "#8fa3c7"][n % 5]} />
      {n % 3 === 0 ? <circle cx={770} cy={440} r={56} fill={YELLOW} /> : n % 3 === 1 ? <path d="M690 470Q690 410 750 420Q780 370 830 420Q880 430 860 480H700Z" fill="white" /> : <path d="M700 420Q740 380 770 420Q800 380 840 420" stroke={INK} strokeWidth={7.4} fill="none" strokeLinecap="round" />}
      <g transform="translate(400 860) scale(0.72)"><Guy t={t} x={0} y={0} shadow={false} mood={n % 2 ? {smile: -0.7, brow: 1} : {smile: 1, open: 0.4}} handN={n % 2 ? [80, -200] : [96, -410]} />{n >= 1 && <g transform={`translate(0 -560) scale(${pop(t, n === 1 ? at : each, 9)})`}>{n % 2 ? <path d="M-80 10H80L40 -70H-40Z" fill={PURPLE} /> : <path d="M-70 14L0 -110L70 14Z" fill={CORAL} />}</g>}</g>
      {g > 0.02 && <g transform={`translate(690 790) scale(${g})`}><g transform="translate(0 30) scale(0.62)"><Dog /></g></g>}
      {n > 0 && <path d={`M${186 + ((t - at) / 0.95) * 900} 326h260l-90 548h-260z`} fill="white" opacity={0.4} />}</g>
    {x > 0.02 && <g transform={`translate(540 600) scale(${x})`}><rect x={-150} y={-105} width={300} height={210} rx={50} fill={INK} /><path d="M-40 -58L64 0L-40 58Z" fill="white" /><path d="M-190 -140L190 140" stroke={RED} strokeWidth={36} strokeLinecap="round" /></g>}
    <Brain t={t} x={540} y={1130} s={0.86} look={[Math.sin(t * 7) * 6, -12]} mood={{smile: 0.9, brow: 0.6, open: g * 0.35}} handR={t > each ? [150 + Math.sin(t * 9) * 80, -250 + Math.cos(t * 7) * 34] : [250, 130]} handL={[-250, 90]} heldR={<g transform="rotate(20)"><path d="M0 0V-110" stroke="#a5583c" strokeWidth={18} strokeLinecap="round" /><path d="M-20 -104H20L10 -170Q0 -190 -10 -170Z" fill={[YELLOW, CORAL, PURPLE][n % 3]} /></g>} />
  </Cam></g>;
};

const Test: React.FC<{t: number}> = ({t}) => {
  const yes = cue(v, 10, "Yes"), no = cue(v, 10, "No."), sl = cue(v, 10, "Sleep"), ban = cue(v, 10, "Banana"), never = cue(v, 12, "never") - 0.1, f = ramp(t, sl - 0.3, sl), burst = ramp(t, never, never + 0.35);
  return <g><Sky t={t} top={"#3a2f7a"} low="#5145a3" /><Cam z={1 + f * 0.06 + ramp(t, S[11], never) * 0.1 - burst * 0.08} y={760} r={wobble(t, never, 2.5)}>
    <g transform={`translate(540 290) scale(${pop(t, S[9] - 0.05, 10, 160)})`}><Txt y={30} size={120} fill={YELLOW}>TEST TIME</Txt></g>
    <g opacity={1 - f * 0.65}><Tile x={300} y={490} k={pop(t, S[9] + 0.5, 11, 170)} r={-4} mark="yes" mk={pop(t, yes, 9, 190)}>Pillow</Tile><Tile x={780} y={510} k={pop(t, S[9] + 0.7, 11, 170) * (1 + wobble(t, ban, 0.1))} r={4} c="#ffe48a" mark="no" mk={pop(t, no, 9, 190)}>Banana</Tile></g>
    {f > 0 && burst < 1 && <g transform={`translate(${Math.sin(t * 38) * ramp(t, S[11], never) * 7} 0)`} opacity={1 - burst}><Tile x={540} y={725} k={pop(t, sl - 0.1, 9, 170) * (1.45 + burst * 0.5)} c={CORAL} w={400}>Sleep</Tile></g>}
    {burst > 0 && <g><g transform={`translate(540 725) scale(${pop(t, never, 10, 170)})`}><rect x={-300} y={-104} width={600} height={196} rx={42} fill="none" stroke={CREAM} strokeWidth={6.8} strokeDasharray="34 24" /><Txt y={30} size={96} fill={CREAM}>NOT THERE</Txt></g>{Array.from({length: 20}, (_, i) => { const a = i * 0.314, d = burst * (300 + (i % 4) * 90); return <rect key={i} x={-16} y={-12} width={32} height={24} rx={5} fill={i % 2 ? CORAL : CREAM} opacity={1 - ramp(t, never + 0.3, never + 0.8)} transform={`translate(${540 + Math.cos(a) * d} ${725 + Math.sin(a) * d * 0.7}) rotate(${i * 40 + burst * 200})`} />; })}</g>}
    <Brain t={t} x={540} y={1050} s={0.76} squash={wobble(t, never, 0.12)} look={t > never ? [0, -10] : [Math.sin(t * 5) * 8, -10]} mood={t > never ? {open: 0.7, brow: 1, wide: 0.9, smile: -0.4} : t > S[11] ? {smile: 0.9, lids: 0.4, brow: 0.5} : {smile: 0.5, brow: 0.6}} handL={t > never ? [-215, -60] : [-250, 110]} handR={t > never ? [215, -60] : [250, 110]} />
  </Cam></g>;
};

const Web: React.FC<{t: number}> = ({t}) => {
  const add = cue(v, 13, "added") - 0.2, exp = S[14], last = S[15], u = ramp(t, exp - 0.2, exp + 0.2), z = ramp(t, last - 0.2, last + 0.15);
  const pos: P[] = WORDS.map((_, i) => { const a = -Math.PI / 2 + (i / 10) * Math.PI * 2; return [540 + Math.cos(a) * 385, 810 + Math.sin(a) * 440]; });
  return <g><Sky t={t} />
    <g opacity={1 - Math.max(u, 0)} transform={`rotate(${Math.sin(t) * 1.2} 540 810)`}>{pos.map((p, i) => { const q = interpolate(t, [S[13] + i * 0.11, S[13] + 0.35 + i * 0.11], [0, 1], easeOut); return <g key={i}><Limb pts={[p, [p[0] + (540 - p[0]) * q * 0.62, p[1] + (810 - p[1]) * q * 0.62]]} c={YELLOW} w={9} /><g transform={`translate(${p[0]} ${p[1]}) scale(${pop(t, S[13] - 0.1 + i * 0.05, 11, 180)})`}><rect x={-108} y={-46} width={216} height={88} rx={20} fill={FILL[i % 5]} stroke={INK} strokeWidth={8} /><Txt y={16} size={WORDS[i][0].length > 6 ? 40 : 50} fill={INK}>{WORDS[i][0]}</Txt></g></g>; })}
      <Brain t={t} x={540} y={840} s={0.56} mood={{smile: 1, brow: 0.8, lids: 0.3}} look={[0, -8]} handR={t > add ? [90, -240] : [250, 130]} handL={t > add ? [-90, -240] : [-250, 130]} />{t > add && <Tile x={540} y={660} k={pop(t, add, 9, 170) * 0.62} c={CORAL} w={330}>Sleep</Tile>}</g>
    {u > 0 && <g transform={`translate(0 ${(1 - u) * 1300})`}><path d="M160 1210H920" stroke={CREAM} strokeWidth={7.4} strokeLinecap="round" />
      {([[340, S[14] + 1.0, "MISSING", CORAL], [740, S[14] + 2.6, "REAL", TEAL]] as [number, number, string, string][]).map(([x, a, l, c], i) => { const h = 560 * pop(t, a, 15, 90); return <g key={l}><rect x={x - 120} y={1204 - h} width={240} height={h} rx={26} fill={c} />{h > 200 && <g transform={`translate(${x} ${1204 - h - 60})`}><Txt size={64} fill={c}>{l}</Txt></g>}<Txt x={x} y={1290} size={46} fill={CREAM}>{i ? "words" : "word"}</Txt></g>; })}
      <g transform={`translate(540 380)`}><Txt size={76} fill={YELLOW}>PICKED AS OFTEN</Txt></g></g>}
    {z > 0 && <g opacity={z}><Sky t={t} top="#8d7bea" low="#7a68da" /><g transform={`translate(540 700) rotate(${-interpolate(t, [last, last + 1.6], [0, 720], ease)}) scale(${0.8 + 0.2 * pop(t, last, 10)})`}><path d="M-210 -40A215 215 0 1 1 -150 154" stroke={YELLOW} strokeWidth={62} fill="none" strokeLinecap="round" /><path d="M-310 -60L-196 78L-108 -76Z" fill={YELLOW} /></g><Brain t={t} x={540} y={720} s={0.72} mood={{smile: 1, brow: -0.4, lids: 0.45}} look={[Math.sin(t * 5) > 0 ? 12 : -12, 0]} /></g>}
  </g>;
};

const LostShot: React.FC<{t: number}> = ({t}) => <Cam x={540} y={940} z={1.05 + ramp(t, S[4], S[5]) * 0.28} r={Math.sin(t * 1.3) * 1.5}><Lost t={t} tint={1} /></Cam>;

export const Words: React.FC = () => {
  const t = useCurrentFrame() / FPS, g = 0.12; useFont();
  return <AbsoluteFill style={{background: NIGHT}}><Audio src={staticFile("v005.wav")} />
    <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
      <Shot t={t} a={0} b={S[4] + 0.35}><List t={t} /></Shot>
      <Shot t={t} a={S[4] - g} b={S[5] + 0.35} enter="iris"><LostShot t={t} /></Shot>
      <Shot t={t} a={S[5] - g} b={S[7] + 0.35} enter="slide"><Album t={t} /></Shot>
      <Shot t={t} a={S[7] - g} b={S[8] + 0.5} enter="slideL"><Argue t={t} /></Shot>
      <Shot t={t} a={S[8] - g} b={S[9] + 0.5} enter="drop"><Rebuild t={t} /></Shot>
      <Shot t={t} a={S[9] - g} b={S[13] + 0.35} enter="iris"><Test t={t} /></Shot>
      <Shot t={t} a={S[13] - g} b={END + 1} enter="slide"><Web t={t} /></Shot>
    </svg><Captions t={t} voice={v} /></AbsoluteFill>;
};
export const WordsComposition: React.FC = () => <Composition id="Words" component={Words} durationInFrames={Math.ceil(END * FPS)} fps={FPS} width={1080} height={1920} />;
