import {AbsoluteFill, Audio, Composition, staticFile, useCurrentFrame} from "remotion";
import v from "./v010.json";
import {CORAL, CREAM, Captions, FPS, Face, INK, Mood, NIGHT, P, PURPLE, TEAL, Txt, YELLOW, cue, pop, useFont, wobble} from "./kit";
import {Wash, flow, go, out} from "./Blindspot";

// Clean style. The hero shape is a line: lines to compare, then the same lines become people.
const S = v.lines.map((l) => l.start), END = v.total + 0.3, PAPER = "#fff6e8", GREEN = "#48b47c", BASE = 1080;
const X = [190, 480, 690, 900], H = [500, 500, 585, 345];

const Bar: React.FC<{x: number; h: number; k: number; c: string; label?: string; on?: number}> = ({x, h, k, c, label, on = 0}) => <g><path d={`M${x} ${BASE}V${BASE - Math.max(1, h * k)}`} stroke={c} strokeWidth={54} strokeLinecap="butt" opacity={k > 0.01 ? 1 : 0} />{label && <g transform={`translate(${x} ${BASE + 110}) scale(${k * (1 + on * 0.18)})`}><circle r={62} fill={on > 0.02 ? c : "#f0dfc3"} /><Txt y={26} size={74} fill={on > 0.02 ? "white" : INK}>{label}</Txt></g>}</g>;
const Lines: React.FC<{t: number; end?: boolean}> = ({t, end}) => {
  const a = end ? S[13] : -0.45, b = end ? cue(v, 13, "B.") - 0.1 : cue(v, 1, "B.") - 0.1, ans = S[14] - 0.05, pick = pop(t, b, 11, 180) * (end ? out(t, ans - 0.2, 0.2) : 1), A = end ? pop(t, ans, 11, 180) : 0, m = end ? go(t, ans + 0.1, 0.7) : 0;
  return <g><rect width={1080} height={1920} fill={PAPER} opacity={end ? 0 : 1} /><path d={`M80 ${BASE + 6}H${80 + 920 * go(t, a, 0.6)}`} stroke={INK} strokeWidth={7.4} strokeLinecap="round" />
    <Bar x={X[0]} h={H[0]} k={go(t, a + 0.05, 0.6)} c={CORAL} />{[1, 2, 3].map((i) => <Bar key={i} x={X[i]} h={H[i]} k={go(t, a + 0.1 + i * 0.07, 0.6)} c={i === 1 && A > 0.02 ? GREEN : TEAL} label={"ABC"[i - 1]} on={i === 2 ? pick : i === 1 ? A : 0} />)}
    <path d={`M340 420V${BASE - 30}`} stroke="#e2d0b0" strokeWidth={8} strokeDasharray="4 24" strokeLinecap="round" />
    {pick > 0.02 && <g transform={`translate(${X[2]} 380) scale(${pick})`}><circle r={62} fill={INK} /><path d="M-26 2L-7 22L28 -20" stroke="white" strokeWidth={17} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}
    {m > 0 && <><path d={`M${X[0] - 60} ${BASE - H[0]}H${X[0] - 60 + 860 * m}`} stroke={INK} strokeWidth={6.2} strokeDasharray="22 18" /><g opacity={go(t, ans + 0.45, 0.3)}><path d={`M${X[2] + 52} ${BASE - H[0]}V${BASE - H[2]}`} stroke={CORAL} strokeWidth={8.7} /><Txt x={X[2] + 60} y={BASE - H[2] - 36} size={50} fill={CORAL}>TOO TALL</Txt></g></>}</g>;
};

// a person made from a line. Origin is the bottom
const Pill: React.FC<{t: number; x: number; y: number; k?: number; s?: number; h?: number; c: string; look?: P; mood?: Mood; seed?: number; say?: string; sayK?: number; sayC?: string; dy?: number}> = ({t, x, y, k = 1, s = 1, h = 330, c, look = [0, 0], mood, seed = 0, say, sayK = 0, sayC = "white", dy = 0}) => k < 0.01 ? null : <g transform={`translate(${x} ${y + dy}) scale(${s * (2 - k > 1.4 ? 1 : 1 + (1 - k) * 0.15)} ${s * k})`}><ellipse cy={4 - dy / s} rx={66} ry={11} fill={INK} opacity={0.14} /><rect x={-68} y={-h} width={136} height={h} rx={68} fill={c} /><path d={`M-40 ${-h + 74}Q-38 ${-h + 36} -8 ${-h + 28}`} stroke="white" strokeOpacity={0.5} strokeWidth={8.1} fill="none" strokeLinecap="round" /><g transform={`translate(0 ${-h + 108}) scale(1.2)`}><Face t={t} look={look} mood={mood} blinkSeed={seed} /></g>
  {say && sayK > 0.01 && <g transform={`translate(0 ${-h - 84}) scale(${sayK})`}><path d="M-20 46L0 78L20 46Z" fill={sayC} /><circle r={58} fill={sayC} /><Txt y={25} size={70} fill={sayC === "white" ? INK : "white"}>{say}</Txt></g>}</g>;
const RX = [150, 306, 462, 618, 774, 930];

const Room: React.FC<{t: number}> = ({t}) => {
  const a = S[2], one = cue(v, 2, "C.") - 0.1, says = [one, cue(v, 3, "second.") - 0.1, cue(v, 3, "third.") - 0.1, S[4], S[4] + 0.16, S[4] + 0.32], turn = cue(v, 4, "your") - 0.2, k = flow(t, turn, turn + 0.7), act = cue(v, 5, "actors.") - 0.15, wink = t > act;
  return <g transform={`translate(540 900) scale(${1 + k * 0.05}) translate(-540 -900)`}>
    {RX.map((x, i) => <Pill key={i} t={t} x={x} y={800 - k * 30} k={pop(t, a + 0.1 + i * 0.06, 13, 150)} c={i % 2 ? TEAL : "#49ada0"} seed={i * 0.5} s={0.98} look={t > turn ? [(540 - x) * 0.03, 9] : t > says[i] ? [0, -3] : [-8, 0]} mood={wink ? {smile: 1, brow: 0.7, open: 0.2} : t > turn ? {smile: -0.1, brow: 0.1, lids: 0.2} : t > says[i] && t < says[i] + 0.35 ? {open: 0.5, smile: 0.2} : {smile: 0.2}} say="C" sayK={pop(t, says[i], 11, 190) * out(t, S[5] + 0.2, 0.25)} />)}
    {wink && RX.map((x, i) => <g key={i} transform={`translate(${x} ${702}) scale(${pop(t, act + i * 0.05, 10, 190)}) rotate(${i % 2 ? 5 : -5})`}><rect x={-72} y={-27} width={144} height={52} rx={14} fill={YELLOW} /><Txt y={13} size={36} fill={INK}>ACTOR</Txt></g>)}
    <Pill t={t} x={540} y={1290} s={1.05} k={pop(t, a + 0.55, 13, 140)} c={CORAL} look={wink ? [0, -9] : t > turn ? [Math.sin(t * 4) * 8, -7] : [0, -9]} mood={wink ? {open: 0.8, wide: 0.9, brow: 1, smile: -0.4} : t > turn ? {smile: -0.7, brow: 1, wide: 0.3} : {smile: 0.2, brow: 0.5}} say="?" sayK={pop(t, turn + 0.4, 10, 180) * out(t, S[5] + 0.2, 0.25)} sayC={CORAL} />
    {t > S[5] && t < act && <g opacity={go(t, S[5] + 0.3, 0.4) * out(t, act - 0.25)}><Txt x={540} y={330} size={86} fill={INK}>1950s</Txt></g>}</g>;
};

const Three: React.FC<{t: number}> = ({t}) => { const f = cue(v, 6, "three") - 0.15, g = cue(v, 6, "wrong") - 0.15; return <g>{[0, 1, 2, 3].map((i) => { const on = i < 3 ? go(t, f + i * 0.14, 0.4) : 0; return <g key={i}><Pill t={t} x={180 + i * 240} y={1120} s={1.42} k={pop(t, S[6] + 0.1 + i * 0.07, 13, 140)} c={CORAL} seed={i * 0.6} look={i < 3 && on > 0.5 ? [0, -7] : [i < 3 ? 0 : -8, 0]} mood={i < 3 && on > 0.5 ? {smile: -0.6, brow: 0.9} : {smile: 0.7, brow: 0.5}} dy={-Math.abs(wobble(t, f + i * 0.14, 26, 14, 6))} say="C" sayK={i < 3 ? pop(t, g + i * 0.1, 11, 180) : 0} /></g>; })}<Txt x={540} y={340} size={92}>3 in 4</Txt><Txt x={540} y={1240} size={50}>went along at least once</Txt></g>; };

const Again: React.FC<{t: number}> = ({t}) => { const a = S[7], y2 = cue(v, 7, "2023,") - 0.2, n = cue(v, 7, "nearly") - 0.1; return <g><Txt x={540} y={340} size={62} fill={INK}>went along with the group</Txt>{[[300, "1950s", 0.37, a + 0.35, "#7a6bd6"], [780, "2023", 0.33, y2, CORAL]].map(([x, l, p, at, c], i) => { const k = go(t, at as number, 0.9), h = (p as number) * 1500 * k; return <g key={i}><path d={`M${x} 1060V460`} stroke="white" strokeWidth={200} opacity={0.4 * go(t, a + 0.1, 0.5)} /><path d={`M${x} 1060V${1060 - h}`} stroke={c as string} strokeWidth={200} opacity={k > 0.01 ? 1 : 0} /><Txt x={x as number} y={1150} size={76} fill={INK}>{l as string}</Txt>{k > 0.3 && <Txt x={x as number} y={1035 - h * 0.45} size={84}>{`${Math.round((p as number) * 100 * k)}%`}</Txt>}</g>; })}{t > n && <path d={`M170 ${1060 - 0.35 * 1500}H${170 + 740 * go(t, n, 0.6)}`} stroke={INK} strokeWidth={6.8} strokeDasharray="24 20" />}<Txt x={540} y={1250} size={40} fill="#6b5a3a">share of answers, average</Txt></g>; };

const Most: React.FC<{t: number}> = ({t}) => { const r = cue(v, 8, "right") - 0.35; return <g>{Array.from({length: 12}, (_, i) => { const c = i % 4, w = Math.floor(i / 4), right = i < 8, k = pop(t, S[8] + 0.15 + i * 0.04, 13, 160); return <g key={i} transform={`translate(${195 + c * 230} ${470 + w * 250}) scale(${k * (right ? 1 + wobble(t, r + i * 0.05, 0.25, 18) : 1 - go(t, r, 0.4) * 0.22)})`}><circle r={92} fill={t > r + i * 0.05 && right ? GREEN : t > r && !right ? "#cfc2ea" : "white"} />{t > r + i * 0.05 && right && <path d="M-38 3L-11 32L42 -28" stroke="white" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" />}</g>; })}<g opacity={go(t, r + 0.4, 0.4)}><Txt x={540} y={1200} size={66}>MOSTLY RIGHT</Txt></g></g>; };

const Ally: React.FC<{t: number}> = ({t}) => { // coral stands alone in a crowd until one yellow person appears
  const one = cue(v, 10, "one") - 0.15, far = cue(v, 10, "far") - 0.4, say = cue(v, 11, "say") - 0.1, w = S[12], k = go(t, one, 0.6), near = flow(t, one - 0.1, one + 0.8), cy = 900;
  return <g transform={`translate(540 ${cy}) scale(${0.92 + near * 0.13}) translate(-540 ${-cy})`}><g opacity={1 - near * 0.5 * (1 - go(t, w + 0.1, 0.4))}>{Array.from({length: 21}, (_, i) => { const r = Math.floor(i / 7), c = i % 7, x = 90 + c * 150 + (r % 2 ? 40 : 0), y = 640 + r * 105, d = (x < 540 ? -1 : 1) * near * 46, turn = t > w + 0.2 + i * 0.055, c2 = [CORAL, YELLOW, "#ff9eb5"][i % 3]; return <g key={i}><Pill t={t} x={x + d} y={y - 30} s={0.62} k={pop(t, S[9] + 0.05 + i * 0.02, 14, 150)} c={turn ? c2 : i % 2 ? "#4a4590" : "#534da0"} seed={i * 0.37} look={turn ? [0, 5] : [(540 - x) * 0.02, 7]} mood={turn ? {smile: 1, brow: 0.8} : {smile: -0.1, lids: 0.3}} dy={turn ? -Math.abs(wobble(t, w + 0.2 + i * 0.055, 34, 13, 5)) : 0} /></g>; })}</g>
    <Pill t={t} x={540 - near * 135} y={1280} s={1.28} k={pop(t, S[9] + 0.3, 13, 130)} c={CORAL} look={t > one + 0.3 && t < say ? [9, 0] : [0, t > w ? -3 : 0]} mood={t > say ? {open: t < w ? 0.55 : 0.15, smile: 1, brow: 0.8} : t > one + 0.3 ? {smile: 0.9, brow: 0.8} : {smile: -0.7, brow: 0.9}} say="!" sayK={pop(t, say, 9, 170)} sayC={CORAL} />
    {k > 0 && <Pill t={t} x={675 + (1 - k) * 620} y={1280} s={1.28} c={YELLOW} seed={1.1} look={t < say ? [-9, 0] : [-4, -3]} mood={{smile: 1, brow: 0.7}} dy={-Math.abs(Math.sin(k * Math.PI * 3)) * 60 * (1 - k)} />}
    {t > far && t < S[11] && <g transform={`translate(540 345) scale(${pop(t, far, 11, 170)})`}><rect x={-170} y={-72} width={340} height={138} rx={69} fill={YELLOW} /><Txt y={24} size={70} fill={INK}>1 ALLY</Txt></g>}</g>;
};

const LinesVideo: React.FC = () => {
  const t = useCurrentFrame() / FPS; useFont();
  const seg = (i: number, j: number) => t > S[i] - 0.05 && t < S[j] + 0.5, W = (i: number, x: number, y: number, c: string) => <Wash t={t} at={S[i] - 0.1} x={x} y={y} c={c} />;
  return <AbsoluteFill style={{background: PAPER}}><Audio src={staticFile("v010.wav")} /><svg viewBox="0 0 1080 1920" width="100%" height="100%">
    {t < S[2] + 0.5 && <Lines t={t} />}{W(2, 690, 790, "#d9f0ea")}{seg(2, 6) && <Room t={t} />}{W(6, 540, 1100, PURPLE)}{seg(6, 7) && <Three t={t} />}{W(7, 900, 900, "#ffd98a")}{seg(7, 8) && <Again t={t} />}{W(8, 540, 800, "#8d7bea")}{seg(8, 9) && <Most t={t} />}{W(9, 540, 900, NIGHT)}{seg(9, 13) && <Ally t={t} />}{W(13, 405, 1000, PAPER)}{t > S[13] && <Lines t={t} end />}
    {t > S[15] && <g transform={`translate(540 240) scale(${pop(t, S[15] + 0.15, 10, 160)})`}><rect x={-330} y={-78} width={660} height={150} rx={75} fill={INK} /><Txt y={24} size={68} fill={CREAM}>BE HONEST</Txt></g>}
  </svg><Captions t={t} voice={v} /></AbsoluteFill>;
};
export const LinesComposition: React.FC = () => <Composition id="Lines" component={LinesVideo} durationInFrames={Math.ceil(END * FPS)} fps={FPS} width={1080} height={1920} />;
