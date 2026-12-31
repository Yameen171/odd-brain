import {useEffect, useState} from "react";
import {AbsoluteFill, Audio, Composition, Easing, continueRender, delayRender, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import voice from "./voice2.json";

const FPS = 60;
const INK = "#1d1b3a", CREAM = "#fff3dc", CORAL = "#ff6b4a", YELLOW = "#ffc93c";
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ease = {...clamp, easing: Easing.inOut(Easing.cubic)};
const FLOOR = 1330;
const TAU = Math.PI * 2;
const [L1, L2, L3, L4] = voice.lines.map((l) => l.start);
const REVEAL = L2 + voice.lines[1].dur * 0.55; // "It might be the doorway"
const REWIND = L3 - 0.4, REPLAY = L3 + 0.35, REPLAY_END = L3 + 3.75;
const DROP = (REPLAY + REPLAY_END) / 2;

const Captions: React.FC<{t: number}> = ({t}) => {
  const line = voice.lines.find((l) => t >= l.start - 0.05 && t < l.start + l.dur + 0.12);
  if (!line) return null;
  const words = line.text.split(" ");
  const weight = (w: string) => w.length + 1.5 + (/[.,]$/.test(w) ? 4 : 0);
  const total = words.reduce((a, w) => a + weight(w), 0);
  let acc = 0;
  const timed = words.map((w) => {
    const start = line.start + (acc / total) * line.dur;
    acc += weight(w);
    return {w, start, end: line.start + (acc / total) * line.dur};
  });
  const active = Math.max(0, timed.filter((w) => t >= w.start).length - 1);
  // pages of up to four words that never run past punctuation
  let page = 0, count = 0;
  const paged = timed.map((w, i) => {
    const item = {...w, i, page};
    count++;
    if (count === 4 || /[.,]$/.test(w.w)) { page++; count = 0; }
    return item;
  });
  const current = paged.filter((w) => w.page === paged[active].page);
  return (
    <div style={{position: "absolute", top: 1420, left: 90, right: 150, textAlign: "center", fontWeight: 900, fontSize: 80, lineHeight: 1.12, fontFamily: "Poppins, Montserrat, Arial, sans-serif"}}>
      {current.map((w) => (
        <span key={w.i} style={{display: "inline-block", scale: String(w.i === active ? interpolate(t - w.start, [0, 0.07, 0.18], [0.9, 1.12, 1.04], clamp) : 1), margin: "0 12px", color: w.i === active ? YELLOW : "white", WebkitTextStroke: `14px ${INK}`, paintOrder: "stroke fill"}}>{w.w}</span>
      ))}
    </div>
  );
};

const Room: React.FC<{x: number; wall: string; floor: string; children: React.ReactNode}> = ({x, wall, floor, children}) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={0} y={-1500} width={1600} height={FLOOR + 1500} fill={wall} />
    <rect x={0} y={FLOOR} width={1600} height={2200} fill={floor} />
    <rect x={0} y={FLOOR - 26} width={1600} height={26} fill={INK} opacity={0.18} />
    {children}
  </g>
);


// Where the character is at any moment. Everything else (steps, lean, camera) derives from this.
const posX = (t: number) => {
  if (t < REWIND) return interpolate(t, [L1 - 0.2, 2.35], [330, 1600], {...clamp, easing: Easing.bezier(0.3, 0.25, 0.45, 1)});
  if (t < REPLAY) return interpolate(t, [REWIND, REPLAY - 0.15], [1600, 560], ease);
  const u = interpolate(t, [REPLAY, REPLAY_END], [0, 1], {...clamp, easing: Easing.bezier(0.3, 0.1, 0.7, 0.9)});
  return 560 + 1040 * (u + (0.45 * Math.sin(TAU * u)) / TAU); // slows down in the doorway
};
const speed = (t: number) => (posX(t + 0.02) - posX(t - 0.02)) / 0.04;
const camX = (t: number) => {
  if (t < REWIND) return interpolate(t, [REVEAL - 0.55, REVEAL], [Math.max(550, posX(t - 0.12) + 60), 1080], ease);
  if (t < REPLAY) return interpolate(t, [REWIND, REPLAY], [1080, 640], ease);
  return Math.max(640, posX(t - 0.15) + 70);
};

type P = [number, number];
const ik = (a: P, b: P, l1: number, l2: number, bend: 1 | -1): P => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5);
  const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ang = Math.atan2(dy, dx) + bend * k;
  return [a[0] + Math.cos(ang) * l1, a[1] + Math.sin(ang) * l1];
};
const Limb: React.FC<{pts: P[]; c: string; w: number}> = ({pts, c, w}) => (
  <polyline points={pts.map((p) => p.join(",")).join(" ")} fill="none" stroke={c} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
);

const Person: React.FC<{t: number; x: number; confused: number}> = ({t, x, confused}) => {
  const v = speed(t);
  const walk = interpolate(Math.abs(v), [0, 170], [0, 1], clamp);
  const cycle = 340; // px travelled per two steps, so planted feet never slide
  const p = (((x / cycle) % 1) + 1) % 1;
  const hip: P = [0, -186 - 21 * (1 - walk) - (5 + Math.cos(p * TAU * 2) * 6) * walk + Math.sin(t * 3) * 2 * (1 - walk)];
  const leg = (o: number, rest: number) => {
    const q = (p + o) % 1;
    const planted = q < 0.5;
    const s = planted ? 0 : (q - 0.5) / 0.5;
    const fx = planted ? cycle / 4 - q * cycle : -cycle / 4 + (cycle / 2) * Easing.inOut(Easing.sin)(s);
    const fy = planted ? 0 : -Math.sin(s * Math.PI) * 52;
    const foot: P = [fx * walk + rest * (1 - walk), -20 + fy * walk];
    return {foot, knee: ik(hip, foot, 92, 96, -1), tilt: planted ? 0 : Math.sin(s * TAU) * 26 * walk};
  };
  const near = leg(0, 20), far = leg(0.5, -22);
  const lean = interpolate(v, [-2500, 0, 700], [-10, 0, 10], clamp);
  // settles past upright, then back, when he stops
  const stop = t < REWIND ? 2.2 : REPLAY_END - 0.1;
  const settle = t > stop && t < L4 + 9 && !(t > REWIND && t < REPLAY_END - 0.1) ? Math.exp(-(t - stop) * 5) * Math.sin((t - stop) * 13) * -9 : 0;
  const shoulder: P = [0, -345];
  const swing = Math.sin(p * TAU + Math.PI / 2) * walk;
  const scratch = Math.sin(t * 17) * 9 * confused;
  const armN: P = [interpolate(confused, [0, 1], [-swing * 78 + 8, 60 + scratch]), interpolate(confused, [0, 1], [-222 - Math.abs(swing) * 14, -412 - scratch * 0.5])];
  const armF: P = [swing * 78 + 8, -222 - Math.abs(swing) * 14];
  const look = confused * interpolate(Math.sin(t * 3.4), [-0.5, 0.5], [-34, 6], ease);
  const blink = [0.9, 3.1, 4.4, 6.9, 9.7, 11.6, 13.9].some((b) => Math.abs(t - b) < 0.055) ? 0.12 : 1;
  const wide = 1 + confused * 0.22;
  const Shoe = ({l}: {l: typeof near}) => <path d="M-20 -14H14Q42 -10 42 14H-20Z" fill={CREAM} transform={`translate(${l.foot[0]} ${l.foot[1] + 6}) rotate(${l.tilt})`} />;
  return (
    <g transform={`translate(${x} ${FLOOR})`}>
      <ellipse cx={0} cy={2} rx={100 + 14 * walk} ry={15} fill={INK} opacity={0.22} />
      <Limb pts={[hip, far.knee, far.foot]} c="#34305f" w={42} /><Shoe l={far} />
      <Limb pts={[hip, near.knee, near.foot]} c={INK} w={42} /><Shoe l={near} />
      <g transform={`translate(0 ${hip[1] + 186}) rotate(${lean + settle} 0 -186)`}>
        <Limb pts={[shoulder, ik(shoulder, armF, 70, 70, 1), armF]} c="#d94f31" w={36} /><circle cx={armF[0]} cy={armF[1]} r={20} fill="#e0a577" />
        <rect x={-62} y={-392} width={124} height={238} rx={58} fill={CORAL} />
        <path d="M-62 -330A58 58 0 0 1 -20 -388V-160Q-62 -170 -62 -215Z" fill="#e85a3b" />
        <rect x={-22} y={-412} width={44} height={40} fill="#e0a577" />
        <g transform={`rotate(${-lean * 0.7 - settle * 1.6 + confused * (-8 + Math.sin(t * 3.4) * 5)} 0 -400)`}>
          <circle cx={0} cy={-475} r={88} fill="#f3b98b" />
          <circle cx={-22 + look * 0.4} cy={-462} r={17} fill="#e0a577" />
          <g transform={`translate(${look} 0)`}>
            {[38, 72].map((ex) => <g key={ex} transform={`translate(${ex} -470) scale(${wide} ${wide * blink})`}><circle r={11} fill={INK} /><circle cx={4} cy={-4} r={3.5} fill="white" /></g>)}
            <path d={`M24 ${-496 - confused * 12}Q38 ${-506 - confused * 16} 50 ${-498 - confused * 8}M62 ${-498 - confused * 2}Q72 ${-506 + confused * 4} 84 ${-496 + confused * 4}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
            <path d={`M36 ${-430 + confused * 8}Q53 ${-410 - confused * 26} 70 ${-430 + confused * 5}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
          </g>
          <path d="M-90 -470A90 90 0 0 1 80 -518Q20 -502 -20 -522Q-40 -470 -90 -470Z" fill={INK} />
          <path d="M-14 -556Q-34 -604 6 -612Q-6 -590 20 -558Z" fill={INK} transform={`rotate(${-lean * 2 - settle * 3 + Math.sin(p * TAU * 2) * 9 * walk} 0 -556)`} />
        </g>
        <Limb pts={[shoulder, ik(shoulder, armN, 70, 70, 1), armN]} c="#ff8a6e" w={36} /><circle cx={armN[0]} cy={armN[1]} r={21} fill="#f3b98b" />
      </g>
    </g>
  );
};

const Key: React.FC = () => (
  <g fill="none" stroke={YELLOW} strokeWidth={22} strokeLinecap="round"><circle cx={-48} cy={0} r={30} /><path d="M-16 0H78M52 0V30M78 0V34" /></g>
);

const Bubble: React.FC<{t: number; x: number; since: number; dropped: boolean}> = ({t, x, since, dropped}) => {
  const v = speed(t);
  const gone = since >= 0;
  const q = gone ? spring({frame: (since - 0.14) * FPS, fps: FPS, config: {damping: 8, stiffness: 170}}) : 0;
  const jolt = gone ? Math.exp(-since * 6) * Math.sin(since * 26) * 0.13 : 0;
  const keyS = !gone ? 1 : dropped ? 0 : interpolate(since, [0, 0.06, 0.16], [1, 1.25, 0], clamp);
  return (
    <g transform={`translate(${x + 40 - v * 0.035} ${FLOOR - 775 + Math.sin(t * 2.6) * 9})`}>
      <circle cx={-26 + v * 0.02} cy={158} r={15} fill="white" /><circle cx={-4 + v * 0.01} cy={124} r={25} fill="white" />
      <g transform={`translate(30 0) scale(${1 + jolt} ${1 - jolt}) translate(-30 0)`}>
        <ellipse cx={30} cy={0} rx={150} ry={108} fill="white" />
        <circle cx={-60} cy={-50} r={62} fill="white" /><circle cx={40} cy={-78} r={72} fill="white" /><circle cx={128} cy={-38} r={62} fill="white" />
        <g transform={`translate(30 -6) scale(${keyS}) rotate(${-25 + Math.sin(t * 5) * 7})`}><Key /></g>
        <g transform={`translate(30 -6) scale(${q}) rotate(${Math.sin(t * 4.5) * 9})`}><text y={62} textAnchor="middle" fontSize={175} fontWeight={900} fill={CORAL} fontFamily="Poppins">?</text></g>
        {gone && !dropped && since < 0.6 && Array.from({length: 12}, (_, i) => {
          const a = (i / 12) * TAU + 0.2, d = Easing.out(Easing.cubic)(since / 0.6) * (150 + (i % 3) * 45);
          return <circle key={i} cx={30 + Math.cos(a) * d} cy={-6 + Math.sin(a) * d + since * since * 160} r={(16 - (i % 3) * 4) * (1 - since / 0.6)} fill={i % 2 ? YELLOW : CORAL} />;
        })}
      </g>
    </g>
  );
};

// the forgotten key slips out in the doorway and lands back in the old room
const LostKey: React.FC<{t: number}> = ({t}) => {
  const s = t - DROP;
  const y = interpolate(s, [0, 1.15], [FLOOR - 780, FLOOR - 30], {...clamp, easing: Easing.bounce});
  const x = interpolate(s, [0, 1.3], [1090, 850], {...clamp, easing: Easing.out(Easing.quad)});
  const r = interpolate(s, [0, 1.3], [-25, -360], {...clamp, easing: Easing.out(Easing.quad)});
  const glint = Math.max(0, Math.sin((s - 1.3) * 4));
  return <g>
    <ellipse cx={x} cy={FLOOR + 4} rx={80} ry={10} fill={INK} opacity={interpolate(y, [FLOOR - 500, FLOOR - 30], [0, 0.25], clamp)} />
    <g transform={`translate(${x} ${y}) rotate(${r})`}><Key /></g>
    {s > 1.3 && <path d="M0 -46Q5 -5 46 0Q5 5 0 46Q-5 5 -46 0Q-5 -5 0 -46Z" fill="white" transform={`translate(${x - 50} ${y - 34}) scale(${glint}) rotate(${s * 40})`} />}
  </g>;
};

const RoomA: React.FC<{t: number}> = ({t}) => (
  <Room x={0} wall="#5cc2b5" floor="#d99a5b">
    <clipPath id="win"><rect x={150} y={520} width={300} height={330} rx={16} /></clipPath>
    <rect x={150} y={520} width={300} height={330} fill="#bfeaff" />
    <g clipPath="url(#win)" fill="white">{[0, 230].map((o) => <g key={o} transform={`translate(${((t * 34 + o) % 460) + 60} ${600 + o * 0.5})`}><circle r={30} /><circle cx={34} cy={-12} r={38} /><circle cx={72} r={28} /></g>)}</g>
    <path d="M300 520V850M150 685H450" stroke={CREAM} strokeWidth={8.7} /><rect x={150} y={520} width={300} height={330} rx={16} fill="none" stroke={CREAM} strokeWidth={24} />
    <path d={`M150 862H450L${640} ${FLOOR}H${300}Z`} fill="white" opacity={0.09} />
    <rect x={60} y={1120} width={430} height={170} rx={50} fill="#2f7f86" /><rect x={90} y={1010} width={370} height={180} rx={50} fill="#3b979d" />
    <rect x={640} y={640} width={190} height={230} fill={CREAM} /><circle cx={735} cy={755} r={56} fill={CORAL} />
  </Room>
);
const RoomB: React.FC<{t: number}> = ({t}) => (
  <Room x={1080} wall="#8d7bea" floor="#e6b06e">
    <rect x={600} y={960} width={380} height={344} rx={14} fill="#5b48b8" /><path d="M600 1130H980" stroke={INK} strokeWidth={6.2} opacity={0.4} /><circle cx={790} cy={1050} r={13} fill={YELLOW} /><circle cx={790} cy={1215} r={13} fill={YELLOW} />
    {[-34, -10, 16, 40].map((a, i) => <path key={a} d="M790 850Q744 760 790 690Q836 760 790 850Z" fill={i % 2 ? "#61c98a" : "#4bb578"} transform={`rotate(${a * 1.3 + Math.sin(t * 1.8 + i) * 4} 790 850)`} />)}
    <path d="M740 960L728 840H852L840 960Z" fill={YELLOW} />
    <g transform="translate(270 560)"><circle r={86} fill={CREAM} stroke={INK} strokeWidth={8.7} />
      <path d="M0 6V-50" stroke={INK} strokeWidth={6.8} strokeLinecap="round" transform={`rotate(${Math.floor(t * 2) * 30 + interpolate((t * 2) % 1, [0, 0.12, 0.2], [0, 36, 30], clamp) - 30})`} /><path d="M0 0L28 16" stroke={INK} strokeWidth={7.4} strokeLinecap="round" /></g>
  </Room>
);

export const Doorway: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = f / fps;
  const [handle] = useState(() => delayRender("font"));
  useEffect(() => {
    const face = new FontFace("Poppins", `url(${staticFile("poppins.woff2")})`, {weight: "900"});
    face.load().then((x) => { document.fonts.add(x); continueRender(handle); });
  }, [handle]);
  const pop = (at: number, damping = 12, stiffness = 140) => spring({frame: f - at * fps, fps, config: {damping, stiffness}});

  const x = posX(t);
  const replay = t >= REPLAY;
  const since = replay ? t - DROP : t >= REWIND ? (x > 1080 ? 1 : -1) : x > 1080 ? t - crossTime : -1;
  const confused = replay ? pop(REPLAY_END - 0.15, 13) : t >= REWIND ? interpolate(t, [REWIND, REWIND + 0.12], [1, 0], clamp) : pop(2.2, 13);

  const out = pop(L4 - 0.05, 19, 75);
  const punch = t < REWIND ? pop(REVEAL, 10, 160) * 0.2 : 0.2 * interpolate(t, [REWIND, REWIND + 0.3], [1, 0], ease);
  const intro = interpolate(t, [0, 0.7], [0.14, 0], {...clamp, easing: Easing.out(Easing.cubic)});
  const slow = replay ? interpolate(Math.abs(t - DROP), [0, 0.9], [0.14, 0], ease) : 0;
  const zoom = interpolate(out, [0, 1], [1 + punch + intro + slow, 0.45]);
  const cam = interpolate(out, [0, 1], [camX(t), 1080]);
  const whip = Math.min(16, Math.max(0, Math.abs(camX(t + 0.01) - camX(t - 0.01)) / 0.02 - 1300) / 60) * (out > 0.02 ? 0 : 1);
  const focusY = interpolate(out, [0, 1], [960, 760]);
  const glow = Math.max(interpolate(t, [REVEAL, REVEAL + 0.25, REWIND, REWIND + 0.2], [0, 1, 1, 0], clamp) * (0.85 + 0.15 * Math.sin(t * 9)), replay ? interpolate(Math.abs(x - 1080), [0, 220], [0.9, 0], clamp) : 0);
  const open = interpolate(x, [830, 1000, 1240, 1400], [0, 1, 1, 0], ease);

  const FILE = L4 + voice.lines[3].dur * 0.7;
  const u = interpolate(t, [FILE, FILE + 0.75], [0, 1], clamp);
  const drop = u * u * u * (2.7 * u - 1.7) ; // pulls up first, then dives
  const fileX = interpolate(u, [0.1, 0.8], [0, 1], ease);
  const boxIn = pop(L4 + 1.1, 12);
  const hit = t - FILE - 0.75;
  const squash = hit > 0 ? Math.exp(-hit * 7) * Math.sin(hit * 24) * 0.2 : 0;
  const lid = interpolate(t, [FILE - 0.3, FILE, FILE + 0.75, FILE + 0.92], [0, -112, -112, 0], ease);
  const centre = pop(FILE + 0.8, 14, 90);
  const cardA = u < 1, bx = out * 30;
  const top = interpolate(out, [0, 1], [-1500, 380], clamp), h = interpolate(out, [0, 1], [5000, 1250], clamp);
  const rx = Math.max(0, out * 70);
  const labels = [["BEFORE", 285, L4 + 0.7, u], ["NOW", 797 - centre * 257, L4 + 0.95, 0]] as const;

  return (
    <AbsoluteFill style={{background: "#2b2757"}}>
      <Audio src={staticFile("voice2.wav")} />
      <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
        <defs>
          <clipPath id="a"><rect x={0} y={top} width={1080} height={h} rx={rx} /></clipPath>
          <clipPath id="b"><rect x={1080} y={top} width={interpolate(out, [0, 0.6], [1600, 1080], clamp)} height={h} rx={rx} /></clipPath>
          <filter id="whip" x="-5%" width="110%"><feGaussianBlur stdDeviation={`${whip} 0`} /></filter>
        </defs>
        {out > 0.1 && Array.from({length: 22}, (_, i) => <circle key={i} cx={(i * 197) % 1080} cy={(((i * 331 - t * (22 + (i % 5) * 9)) % 1920) + 1920) % 1920} r={4 + (i % 4) * 3} fill="#5b52a8" opacity={0.6 * Math.min(1, out)} />)}
        <g transform={`translate(540 ${1310 + (1 - boxIn) * 900 - 110}) `}>
          <rect x={-180} y={-70} width={360} height={150} fill="#a83a22" />
        </g>
        <g filter={whip > 0.3 ? "url(#whip)" : undefined}>
        <g transform={`translate(540 ${focusY}) scale(${zoom}) translate(${-cam} -1000)`}>
          <g transform={`translate(${bx - centre * 570} ${-Math.sin(Math.min(1, centre) * Math.PI) * 40}) translate(1620 1000) scale(${1 + centre * 0.14}) translate(-1620 -1000)`}>
            <g clipPath="url(#b)"><RoomB t={t} />{out > 0.02 && <><Person t={t} x={x} confused={confused} /><Bubble t={t} x={x} since={since} dropped /></>}</g>
          </g>
          {cardA && <g transform={`translate(${fileX * 570 - bx} ${drop * 1080}) translate(540 1000) scale(${interpolate(u, [0, 0.25, 0.9], [1, 1.04, 0.27], ease)}) rotate(${Math.sin(u * Math.PI) * -14}) translate(-540 -1000)`}>
            <g clipPath="url(#a)"><RoomA t={t} />{t >= L4 - 0.05 && <LostKey t={t} />}</g>
          </g>}
          {out <= 0.02 && <g>
            <rect x={1060} y={-1500} width={40} height={2080} fill={CREAM} />
            <rect x={1000} y={580} width={160} height={FLOOR - 580} fill={INK} opacity={0.35} />
            <g style={{filter: glow > 0.02 ? `drop-shadow(0 0 ${glow * 45}px ${YELLOW})` : undefined}}>
              <rect x={1000} y={580} width={160} height={FLOOR - 580} fill={YELLOW} opacity={glow * 0.7} />
              <path d={`M1000 580L${1160 - open * 130} ${580 + open * 34}V${FLOOR + open * 30}L1000 ${FLOOR}Z`} fill="#c9663f" stroke="#a34f2e" strokeWidth={8} /><circle cx={1136 - open * 118} cy={980} r={11} fill={YELLOW} />
              <path d={`M990 ${FLOOR}V570H1170`} fill="none" stroke={CREAM} strokeWidth={34} strokeLinecap="square" />
            </g>
            {replay && t >= DROP && <LostKey t={t} />}
            <Person t={t} x={x} confused={confused} />
            <path d={`M1170 570V${FLOOR}`} stroke={CREAM} strokeWidth={34} style={{filter: glow > 0.02 ? `drop-shadow(0 0 ${glow * 30}px ${YELLOW})` : undefined}} />
            <Bubble t={t} x={x} since={since} dropped={replay} />
          </g>}
        </g>
        </g>
        <g transform={`translate(540 ${1340 + (1 - boxIn) * 900}) scale(${1 + squash} ${1 - squash}) translate(0 -130)`}>
          <g transform={`rotate(${lid} -205 -60)`}><rect x={-215} y={-85} width={430} height={56} rx={16} fill="#d94f31" /></g>
          <rect x={-190} y={-50} width={380} height={180} rx={18} fill={CORAL} />
          <text x={0} y={72} textAnchor="middle" fontSize={56} fontWeight={900} fill="white" fontFamily="Poppins">OLD SCENE</text>
        </g>
        {hit > 0 && hit < 0.6 && Array.from({length: 10}, (_, i) => {
          const side = i % 2 ? 1 : -1, k = hit / 0.6;
          return <circle key={i} cx={540 + side * (200 + Easing.out(Easing.cubic)(k) * (50 + i * 16))} cy={1335 - Math.sin(k * Math.PI) * (12 + i * 7)} r={(24 - i) * (1 - k)} fill={CREAM} opacity={0.8} />;
        })}
        {labels.map(([s, lx, at, o]) => (
          <text key={s} transform={`translate(${lx} ${410 - centre * (s === "NOW" ? 40 : 0)}) scale(${pop(at, 10, 170)}) rotate(${(1 - pop(at, 8)) * -14})`} opacity={1 - o} textAnchor="middle" fontSize={78} fontWeight={900} fill={YELLOW} fontFamily="Poppins">{s}</text>
        ))}
        {t > REWIND && t < REPLAY && <g opacity={interpolate(t, [REWIND, REWIND + 0.08, REPLAY - 0.12, REPLAY], [0, 1, 1, 0], clamp)}>
          <rect width={1080} height={1920} fill={INK} opacity={0.22} />
          {Array.from({length: 9}, (_, i) => <rect key={i} x={0} y={(i * 233 + t * 2400) % 1920} width={1080} height={8} fill="white" opacity={0.22} />)}
          <path d="M530 330L420 410L530 490ZM660 330L550 410L660 490Z" fill="white" stroke="white" strokeWidth={18} strokeLinejoin="round" />
        </g>}
      </svg>
      <Captions t={t} />
    </AbsoluteFill>
  );
};

// first moment he passes the door frame on the opening walk
const crossTime = (() => { let a = 0; while (posX(a) < 1080) a += 1 / 240; return a; })();

export const MyComposition: React.FC = () => (
  <Composition id="Doorway" component={Doorway} durationInFrames={Math.ceil((voice.total + 0.7) * FPS)} fps={FPS} width={1080} height={1920} />
);
