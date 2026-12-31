import {AbsoluteFill, Audio, Composition, Easing, interpolate, staticFile, useCurrentFrame} from "remotion";
import v from "./v002.json";
import {Brain, CORAL, CREAM, Captions, FLOOR, FPS, Guy, INK, Limb, NIGHT, P, TEAL, Txt, YELLOW, clamp, cue, ease, easeOut, ik, pop, ramp, useFont, wobble} from "./kit";

const L = v.lines.map((l) => l.start);
const WONT = cue(v, 0, "won't"), DIVE = L[1] - 0.3, OFFICE = L[1] + 0.02;
const CHEAT = cue(v, 1, "scientists"), PREDICT = cue(v, 2, "predicts"), DOWN = cue(v, 2, "down") - 0.12;
const LAB = L[3] - 0.18, ROBOT = cue(v, 3, "robot"), LATE = cue(v, 3, "split");
const MORE = cue(v, 4, "more") + 0.1, HAND = cue(v, 4, "Same") - 0.05;
const TOUCH = HAND + 0.75, FINAL = cue(v, 4, "brain") - 0.25;


const Feather: React.FC<{r?: number; s?: number}> = ({r = 0, s = 1}) => (
  <g transform={`rotate(${r}) scale(${s})`}>
    <path d="M0 0Q-34 -50 -20 -118Q-6 -150 16 -164Q34 -112 24 -66Q18 -28 0 0Z" fill={YELLOW} />
    <path d="M0 26Q0 -70 14 -158M4 -34L24 -56M4 -34L-20 -58M7 -72L27 -96M7 -72L-20 -98" stroke="#d99a1e" strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);

const Gauge: React.FC<{x: number; y: number; val: number; t: number; s?: number}> = ({x, y, val, t, s = 1}) => {
  const shake = val > 0.85 ? Math.sin(t * 70) * 5 : 0;
  const arc = (a: number, b: number, c: string) => {
    const p = (k: number) => [-Math.cos(k * Math.PI) * 200, -Math.sin(k * Math.PI) * 200];
    return <path d={`M${p(a)}A200 200 0 0 1 ${p(b)}`} stroke={c} strokeWidth={58} fill="none" />;
  };
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s})`}>
      <path d="M-262 44V0A262 262 0 0 1 262 0V44Q262 74 232 74H-232Q-262 74 -262 44Z" fill={INK} />
      {arc(0, 0.34, TEAL)}{arc(0.34, 0.68, YELLOW)}{arc(0.68, 1, CORAL)}
      <path d="M-13 0L0 -190L13 0Z" fill="white" transform={`rotate(${-84 + val * 168 + Math.sin(t * 31) * (1 + val * 3)})`} /><circle r={24} fill="white" />
      <Txt y={62} size={46} fill={CREAM}>TICKLE</Txt>
    </g>
  );
};

const Living: React.FC<{t: number}> = ({t}) => (
  <g>
    <rect x={-600} y={-900} width={2300} height={FLOOR + 900} fill="#ffb45c" /><rect x={-600} y={FLOOR} width={2300} height={1500} fill="#c9663f" />
    <rect x={-600} y={FLOOR - 28} width={2300} height={28} fill={INK} opacity={0.16} />
    {Array.from({length: 12}, (_, i) => <rect key={i} x={-560 + i * 190} y={-900} width={74} height={FLOOR + 872} fill="#ffc174" opacity={0.7} />)}
    <rect x={640} y={960} width={470} height={330} rx={60} fill="#5b48b8" /><rect x={600} y={1110} width={150} height={200} rx={54} fill="#6d58cf" />
    <path d={`M150 ${FLOOR}V760`} stroke={INK} strokeWidth={16} /><path d="M50 790L95 620H205L250 790Z" fill={CREAM} /><ellipse cx={150} cy={FLOOR} rx={76} ry={14} fill={INK} />
    <circle cx={150} cy={800} r={260 + Math.sin(t * 2) * 6} fill="white" opacity={0.13} />
  </g>
);

const Envelope: React.FC = () => (
  <g><rect x={-120} y={-78} width={240} height={156} rx={14} fill={CREAM} /><path d="M-116 -72L0 20L116 -72" stroke="#dcc79c" strokeWidth={5.6} fill="none" strokeLinejoin="round" /><Txt y={56} size={42} fill={CORAL}>TICKLE</Txt></g>
);

const Office: React.FC<{t: number; chaos: boolean}> = ({t, chaos}) => {
  const c = chaos ? t - FINAL : -1;
  const arrive = PREDICT - 0.15;
  const envX = interpolate(t, [PREDICT - 1.1, arrive], [-420, 0], easeOut);
  const leave = ramp(t, DOWN - 0.75, DOWN - 0.1);
  const stampT = PREDICT + 0.28;
  // stamp arm: lifts (anticipation), slams, lifts off
  const arm = interpolate(t, [stampT - 0.42, stampT - 0.12, stampT, stampT + 0.16, stampT + 0.5], [0, -190, 52, 52, -20], ease);
  const lever = chaos ? 0.95 : interpolate(t, [DOWN - 0.1, DOWN + 0.02, DOWN + 0.3], [1, 1.12, 0.06], ease) + wobble(t, DOWN + 0.3, 0.05);
  const peek = chaos ? 0 : interpolate(t, [CHEAT - 0.1, CHEAT + 0.45, CHEAT + 1.75, CHEAT + 2.1], [0, 1, 1, 0], ease);
  const glance = ramp(t, CHEAT + 0.55, CHEAT + 0.75) * (1 - ramp(t, CHEAT + 1.9, CHEAT + 2.15));
  const jump = chaos ? wobble(t, FINAL + 0.12, 1, 18, 4) : wobble(t, OFFICE + 0.05, 0.6, 18, 5);
  const by = (chaos ? 700 : 800) - Math.abs(jump) * 60;
  const gripY = chaos ? 1090 : 1035 - (1 - Math.min(1.1, lever)) * -210;
  const pull = chaos ? 0 : ramp(t, DOWN - 0.45, DOWN - 0.12) * (1 - ramp(t, DOWN + 0.55, DOWN + 0.85));
  const typing = Math.sin(t * 16) * 12;
  return (
    <g>
      <rect x={-300} y={-300} width={1700} height={2600} fill={chaos ? "#b5476b" : "#7c3f7e"} />
      {[250, 560, 870].map((y, i) => <path key={y} d={`M-300 ${y}Q250 ${y - 90 + i * 40} 540 ${y}T1400 ${y}`} stroke={chaos ? "#cc6484" : "#93519a"} strokeWidth={54} fill="none" opacity={0.75} />)}
      {chaos && <rect x={-300} y={-300} width={1700} height={2600} fill={CORAL} opacity={0.18 + 0.16 * Math.sin(t * 16)} />}
      <g transform="translate(180 400)"><rect x={-110} y={-150} width={220} height={270} rx={14} fill={CREAM} /><Txt y={-92} size={38} fill={INK}>TODAY</Txt>{[-50, 0, 50].map((y) => <g key={y}><path d={`M-80 ${y}l14 16l26 -34`} stroke="#4bb578" strokeWidth={6.8} fill="none" strokeLinecap="round" /><path d={`M-20 ${y}H76`} stroke="#c9b58c" strokeWidth={7.4} strokeLinecap="round" /></g>)}</g>
      <g transform={`translate(1010 ${430 - 0})`}>
        <g transform={`translate(${(1 - peek) * 420} ${Math.sin(t * 9) * 8 * peek})`}>
          <Limb pts={[[260, -170], [60, -120], [-90, 20]]} c="#8fa3c7" w={56} /><circle cx={60} cy={-120} r={40} fill="#5f7299" />
          <path d="M-90 20Q-190 0 -196 84M-90 20Q-60 110 -132 136" stroke="#5f7299" strokeWidth={34} fill="none" strokeLinecap="round" /><circle cx={-90} cy={20} r={38} fill={YELLOW} /><circle cx={-98} cy={24} r={15} fill={INK} />
        </g>
      </g>
      <Brain t={t} x={490} y={by} s={1.18} squash={jump * 0.09 + wobble(t, stampT, 0.06)} tilt={chaos ? Math.sin(t * 22) * 3 : glance * 4}
        look={chaos ? [Math.sin(t * 9) * 9, 2] : glance > 0.1 ? [15 * glance, -9 * glance] : [t > PREDICT - 1.2 && t < stampT ? -8 : pull > 0.2 ? 12 : 0, 7]}
        mood={chaos ? {open: 0.85, wide: 1, brow: 1.2, smile: -0.4} : glance > 0.4 ? {smile: -0.2, brow: 0.9, wide: 0.4} : t > stampT ? {smile: 0.9, lids: 0.7, brow: 0.1} : {smile: 0.5, lids: 0.35}}
        handL={chaos ? [-215, -120 + Math.sin(t * 30) * 22] : [-120, t < stampT - 0.45 ? 215 + typing : 215 + arm]} handR={chaos ? [215, -120 - Math.sin(t * 30) * 22] : [210 + pull * 80, 215 - (t < DOWN - 0.5 ? typing : 0) + pull * (gripY - 1055) * 0.8]}
        heldL={!chaos && t > stampT - 0.7 && t < stampT + 1 ? <g><rect x={-17} y={0} width={34} height={64} rx={12} fill="#a34f2e" /><rect x={-58} y={52} width={116} height={32} rx={8} fill={INK} /></g> : null} />
      <rect x={-300} y={1120} width={1700} height={70} fill="#e6b06e" /><rect x={-300} y={1190} width={1700} height={1300} fill="#a8643f" />
      {[0, 1].map((i) => <rect key={i} x={70 + i * 490} y={1240} width={450} height={130} rx={18} fill="#955433" />)}
      {!chaos && t > PREDICT - 1.2 && <g transform={`translate(${350 + envX - leave * 900} ${1120 - 26}) rotate(${Math.sin(envX * 0.02) * 6 + wobble(t, stampT, 5)}) scale(1 0.92)`}>
        <Envelope />
        {t > stampT && <g transform={`translate(0 -34) rotate(-13) scale(${interpolate(t - stampT, [0, 0.1], [1.35, 1], clamp)})`}><rect x={-140} y={-46} width={280} height={82} rx={12} fill={CREAM} stroke="#2f9d63" strokeWidth={6.8} /><Txt y={17} size={48} fill="#2f9d63">EXPECTED</Txt></g>}
      </g>}
      <g transform="translate(870 1000)"><rect x={-82} y={-210} width={164} height={350} rx={28} fill={INK} /><Txt y={-158} size={34} fill={CREAM}>FEELING</Txt><rect x={-9} y={-130} width={18} height={236} rx={9} fill="#5b52a8" />
        <rect x={-9} y={106 - lever * 226} width={18} height={lever * 226} rx={9} fill={YELLOW} /><rect x={-50} y={88 - lever * 226} width={100} height={42} rx={16} fill={CORAL} /></g>
      {chaos && Array.from({length: 26}, (_, i) => {
        const d = (i * 0.071) % 0.9, q = c - d * 0.9;
        if (q < 0) return null;
        const vx = (((i * 73) % 100) - 50) * 11, land = 1085 - ((i * 37) % 120);
        const y = Math.min(land, -120 + q * 500 + q * q * 1500);
        const x = 540 + vx * Math.min(1, q * 1.6 + 0.2);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${(i * 47) % 70 - 35 + (y < land ? q * 200 : 0)}) scale(0.72)`}><Envelope /></g>;
      })}
      {chaos && Array.from({length: 3}, (_, i) => <g key={i} transform={`translate(${440 + i * 190} ${300 - Math.abs(Math.sin(t * 7 + i)) * 30}) scale(${pop(t, FINAL + 0.1 + i * 0.08, 9, 200)}) rotate(${(i - 1) * 14})`}><Txt y={60} size={210} fill={YELLOW}>!</Txt></g>)}
    </g>
  );
};

const Lab: React.FC<{t: number}> = ({t}) => {
  const delay = interpolate(t, [LATE, LATE + 0.35, L[4], MORE + 0.2], [0, 0.1, 0.1, 0.3], clamp);
  const amp = ramp(t, ROBOT - 0.1, ROBOT + 0.3);
  const sig = (q: number) => Math.sin(q * 7.4) * amp;
  const lv = sig(t), rb = sig(t - delay * 1.15);
  const joy = Math.max(ramp(t, LATE + 0.2, LATE + 0.7) * 0.3, ramp(t, L[4] + 0.35, MORE + 0.35));
  const ha = Math.sin(t * 25) * joy;
  const gx = 385, gs = 1.2;
  const toLocal = (x: number, y: number): P => [(x - gx) / gs, (y - FLOOR) / gs];
  const leverTop: P = [492 + lv * 34, 1008];
  const palm: P = [534, 936];
  const rise = 1 - pop(t, ROBOT - 0.15, 13, 110);
  const tip: P = [540 - joy * 14 + rb * 30, 826 + Math.abs(rb) * 8 - rise * 700];
  const base: P = [915, 980 + rise * 60];
  const elbow = ik(base, tip, 240, 260, 1);
  const val = interpolate(t, [LATE + 0.2, LATE + 0.8, L[4] + 0.3, MORE + 0.35], [0.02, 0.24, 0.24, 1], ease);
  return (
    <g>
      <rect x={-600} y={-900} width={2300} height={FLOOR + 900} fill="#4aa9b5" /><rect x={-600} y={FLOOR} width={2300} height={1500} fill="#2f6f86" />
      {Array.from({length: 7}, (_, i) => <path key={i} d={`M${-560 + i * 360} -900V${FLOOR}`} stroke="#5cbcc7" strokeWidth={6.2} />)}{[250, 620, 990].map((y) => <path key={y} d={`M-600 ${y}H1700`} stroke="#5cbcc7" strokeWidth={6.2} />)}
      <rect x={-600} y={FLOOR - 26} width={2300} height={26} fill={INK} opacity={0.18} />
      <g transform="translate(90 1000)"><rect x={-160} y={0} width={250} height={26} fill={CREAM} />{[-90, -20, 50].map((x, i) => <g key={x}><path d={`M${x - 14} -100V-60L${x - 32} 0H${x + 32}L${x + 14} -60V-100Z`} fill="#dff6f8" opacity={0.85} /><path d={`M${x - 24} -26L${x - 32} 0H${x + 32}L${x + 24} -26Z`} fill={[CORAL, YELLOW, "#8d7bea"][i]} /><circle cx={x + Math.sin(t * 3 + i) * 7} cy={-36 - ((t * 30 + i * 20) % 50)} r={6} fill="white" /></g>)}</g>
      {/* robot, behind the guy's hand */}
      <g><rect x={800} y={980} width={230} height={350} rx={30} fill="#5f7299" /><rect x={826} y={1050} width={178} height={130} rx={16} fill={INK} />
        <Txt x={915} y={1090} size={28} fill={CREAM}>DELAY</Txt><Txt x={915} y={1156} size={62} fill={delay > 0.05 ? CORAL : TEAL}>{delay.toFixed(1)}s</Txt>
        <Limb pts={[base, elbow]} c="#8fa3c7" w={64} /><Limb pts={[elbow, tip]} c="#a9bbdb" w={50} /><circle cx={base[0]} cy={base[1]} r={52} fill="#5f7299" /><circle cx={elbow[0]} cy={elbow[1]} r={42} fill="#5f7299" /><circle cx={elbow[0]} cy={elbow[1]} r={16} fill={YELLOW} />
        <g transform={`translate(${tip[0]} ${tip[1]})`}><Feather r={180 + rb * 14} s={0.62} /><circle r={32} fill="#5f7299" /></g></g>
      <Guy t={t} x={gx + ha * 5} s={gs} hip={[-6 * joy, -205 + Math.abs(ha) * 12 + joy * 12]} lean={-3 * joy + ha * 2} tilt={-12 * joy + ha * 5} hair={ha * 14}
        handN={toLocal(leverTop[0], leverTop[1])} handF={toLocal(palm[0] + ha * 6, palm[1] + ha * 8)} bendF={1}
        look={joy > 0.5 ? [0, -6] : [12, -2 + Math.sin(t * 2) * 3]} mood={joy > 0.55 ? {open: 0.55 + 0.3 * Math.abs(ha), laugh: 1, brow: 0.9, smile: 1} : joy > 0.1 ? {smile: 0.2 + ha, brow: 0.9, wide: 0.5} : {smile: 0, lids: 0.4, brow: -0.1}} />
      <g><rect x={420} y={1120} width={150} height={210} rx={22} fill="#34305f" /><Limb pts={[[495, 1130], leverTop]} c={CREAM} w={20} /><circle cx={leverTop[0]} cy={leverTop[1] - 4} r={27} fill="#f3b98b" /><circle cx={495} cy={1130} r={32} fill={CORAL} /></g>
      <Gauge x={540} y={470} val={val} t={t} s={1.05} />
      {joy > 0.6 && [0, 1, 2, 3].map((i) => {
        const q = ((t * 1.7 + i * 0.25) % 1);
        return <g key={i} transform={`translate(${130 + i * 45 + Math.sin(i * 5 + q * 3) * 50 - q * 60} ${800 - q * 200}) rotate(${(i - 1.5) * 12})`} opacity={(1 - q) * Math.min(1, q * 6)}><Txt size={64 + i * 5}>HA</Txt></g>;
      })}
    </g>
  );
};

export const Tickle: React.FC = () => {
  const t = useCurrentFrame() / FPS;
  useFont();
  const flat = pop(t, WONT, 11, 170);
  const rub = Math.sin(t * 15) * (1 - flat);
  const dive = interpolate(t, [DIVE, OFFICE], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const z1 = 1.04 + ramp(t, 0, 1.6) * 0.06 + flat * 0.22 + dive * 9;
  const head: P = [505, 700];
  const f1: P = [540 + (head[0] + 60 - 540) * Math.max(flat * 0.4, dive), 960 + (head[1] + 20 - 960) * Math.max(flat * 0.45, dive)];
  const inOffice = t >= OFFICE && t < LAB + 0.5;
  const slide = interpolate(t, [LAB - 0.1, LAB + 0.42], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const lab = t >= LAB - 0.1 && t < FINAL;
  // lab camera: settle in, push to the face on the laugh, then two hard punches
  const c = t < HAND
    ? {x: 540 - ramp(t, L[4], MORE + 0.3) * 40, y: 960 - ramp(t, L[4], MORE + 0.3) * 70, z: 1 + ramp(t, LAB + 0.4, L[4]) * 0.06 + ramp(t, L[4], MORE + 0.3) * 0.1}
    : t < TOUCH ? {x: 480, y: 1010, z: 2.6 + (t - HAND) * 0.12} : {x: 500, y: 930, z: 2.4 + (t - TOUCH) * 0.12};
  const oz = t < LAB ? 1 + (1 - pop(t, OFFICE, 15, 90)) * 0.5 + ramp(t, PREDICT - 0.4, PREDICT + 0.3) * 0.08 - ramp(t, DOWN - 0.6, DOWN) * 0.05 : 1.03;
  const fz = 1.35 - pop(t, FINAL, 14, 110) * 0.33 + wobble(t, FINAL + 0.12, 0.03, 30, 4);
  return (
    <AbsoluteFill style={{background: NIGHT}}>
      <Audio src={staticFile("v002.wav")} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        {t < OFFICE && <g transform={`translate(540 960) scale(${z1}) translate(${-f1[0]} ${-f1[1]})`}>
          <Living t={t} />
          <Guy t={t} x={440} s={1.35} handF={[118, -300]} bendF={-1} handN={[104 + rub * 20, -392 + Math.abs(rub) * 6]} tilt={rub * 1.5 - flat * 5} lean={1 - flat * 2} hair={rub * 5} held={<Feather r={150 + rub * 22} s={0.72} />}
            look={flat > 0.5 ? [-4, 0] : [10, 8]} mood={flat > 0.5 ? {smile: -0.15, lids: 0.75, brow: -0.25} : {smile: 0.75, brow: 0.8, wide: 0.25}} />
          <Gauge x={560} y={425} val={0.015} t={t} s={0.95 + wobble(t, WONT, 0.12)} />
        </g>}
        {t > DIVE + 0.1 && t < OFFICE + 0.25 && <rect width={1080} height={1920} fill="#ff9eb5" opacity={interpolate(t, [DIVE + 0.1, OFFICE - 0.02, OFFICE + 0.25], [0, 1, 0], clamp)} />}
        {inOffice && slide < 1 && <g transform={`translate(${-slide * 1080} 0)`}><g transform={`translate(540 960) scale(${oz}) translate(-540 -960)`}><Office t={t} chaos={false} /></g></g>}
        {t > DIVE + 0.1 && t >= OFFICE && t < OFFICE + 0.25 && <rect width={1080} height={1920} fill="#ff9eb5" opacity={interpolate(t, [OFFICE, OFFICE + 0.25], [1, 0], clamp)} />}
        {lab && <g transform={`translate(${(1 - slide) * 1080} 0)`}><clipPath id="lab"><rect width={1080} height={1920} /></clipPath><g clipPath="url(#lab)"><g transform={`translate(540 960) scale(${c.z}) translate(${-c.x} ${-c.y})`}><Lab t={t} /></g></g></g>}
        {slide > 0 && slide < 1 && <g transform={`translate(${(1 - slide) * 1080} 900)`}><Limb pts={[[700, -240], [330, -120], [40, 0]]} c="#8fa3c7" w={90} /><circle cx={330} cy={-120} r={64} fill="#5f7299" /><path d="M40 0Q-90 -70 -70 -150M40 0Q-90 70 -70 150" stroke="#5f7299" strokeWidth={52} fill="none" strokeLinecap="round" /><circle cx={40} cy={0} r={58} fill={YELLOW} /></g>}
        {t >= FINAL && <g transform={`translate(540 960) scale(${fz}) translate(-540 -960)`}><Office t={t} chaos /></g>}
      </svg>
      <Captions t={t} voice={v} />
    </AbsoluteFill>
  );
};


export const TickleComposition: React.FC = () => (
  <Composition id="Tickle" component={Tickle} durationInFrames={Math.ceil((v.total + 0.5) * FPS)} fps={FPS} width={1080} height={1920} />
);
