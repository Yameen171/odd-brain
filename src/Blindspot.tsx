import {AbsoluteFill, Audio, Composition, Easing, interpolate, staticFile, useCurrentFrame} from "remotion";
import v from "./v008.json";
import {Brain, CORAL, CREAM, Captions, FPS, INK, NIGHT, PURPLE, TEAL, Txt, YELLOW, clamp, cue, pop, useFont, wobble} from "./kit";

// Clean style: flat calm backgrounds, one hero shape at a time (the coral dot), long smooth moves that settle, no clutter.
const S = v.lines.map((l) => l.start), END = v.total + 0.35;
const PAPER = "#fff6e8", SOFT = "#f3e4cb", CX = 150, DX = 930, Y = 640;
export const go = (t: number, a: number, d = 0.5, from = 0, to = 1) => interpolate(t, [a, a + d], [from, to], {...clamp, easing: Easing.bezier(0.16, 1, 0.3, 1)});
export const out = (t: number, a: number, d = 0.28) => interpolate(t, [a, a + d], [1, 0], {...clamp, easing: Easing.bezier(0.7, 0, 0.84, 0)});
export const flow = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], {...clamp, easing: Easing.bezier(0.65, 0, 0.35, 1)});

// a new flat colour growing out of a point
export const Wash: React.FC<{t: number; at: number; x: number; y: number; c: string}> = ({t, at, x, y, c}) => t < at ? null : <circle cx={x} cy={y} r={flow(t, at, at + 0.6) * 2100} fill={c} />;
const Cross: React.FC<{k?: number; r?: number}> = ({k = 1, r = 0}) => <g transform={`translate(${CX} ${Y}) scale(${k}) rotate(${r})`}><path d="M-46 0H46M0 -46V46" stroke={INK} strokeWidth={24} strokeLinecap="round" /></g>;

// big front-on eye. hole 0..1 opens a gap in it, lid 0..1 closes it
const Eye: React.FC<{x: number; y: number; s?: number; look?: number; lid?: number; hole?: number; iris?: string}> = ({x, y, s = 1, look = 0, lid = 0, hole = 0, iris = TEAL}) => {
  const h = 250 * (1 - lid), id = `eye${Math.round(x)}`, shape = `M-400 0Q0 ${-h * 2} 400 0Q0 ${h * 2} -400 0Z`;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><clipPath id={id}><path d={shape} /></clipPath>
    <path d={shape} fill="white" /><g clipPath={`url(#${id})`}><path d={`M-400 0Q0 ${-h * 2} 400 0Q0 ${-h * 2 + 110} -400 0Z`} fill={INK} opacity={0.12} /><g transform={`translate(${look} 0)`}><circle r={172} fill={iris} /><circle r={172} fill="none" stroke={INK} strokeOpacity={0.16} strokeWidth={30} />{Array.from({length: 20}, (_, i) => <path key={i} d="M0 -98V-140" stroke="white" strokeOpacity={0.4} strokeWidth={6.2} strokeLinecap="round" transform={`rotate(${i * 18})`} />)}<circle r={84} fill={INK} /><circle cx={44} cy={-46} r={27} fill="white" /></g></g>
    <path d={shape} fill="none" stroke={INK} strokeWidth={22} strokeLinejoin="round" />
    {hole > 0 && <g transform={`translate(252 6) scale(${hole})`}><circle r={78} fill={SOFT} stroke={INK} strokeWidth={18} /><path d="M-60 -18A63 63 0 0 1 60 -18A74 74 0 0 0 -60 -18Z" fill={INK} opacity={0.25} /></g>}</g>;
};
// a phone sliding towards an eye, seen from the side: p 0 (arm's length) .. 1 (a hand away)
const Distance: React.FC<{t: number; at: number; p: number; bar?: boolean; end: number}> = ({t, at, p, bar, end}) => { const k = go(t, at, 0.6) * out(t, end), x = 880 - p * 390; return <g opacity={k} transform={`translate(0 ${1180 + (1 - k) * 50})`}><path d="M190 0H960" stroke={SOFT} strokeWidth={20} strokeLinecap="round" /><path d={`M190 0H${x}`} stroke={TEAL} strokeWidth={20} strokeLinecap="round" /><circle cx={190} r={64} fill="white" stroke={INK} strokeWidth={7.4} /><circle cx={212} r={27} fill={INK} /><circle cx={221} cy={-9} r={8} fill="white" /><g transform={`translate(${x} 0)`}><rect x={-20} y={-92} width={40} height={184} rx={15} fill={INK} /><rect x={-25} y={-70} width={9} height={140} rx={4} fill={bar ? YELLOW : CORAL} /></g></g>; };

const Test: React.FC<{t: number}> = ({t}) => { // the dot is never faded or moved here: the viewer's own eye makes it vanish
  const a = S[1], cov = cue(v, 1, "left"), rt = cue(v, 1, "right"), cr = cue(v, 1, "cross") - 0.55, away = out(t, cr - 0.25, 0.35), palm = go(t, cov, 0.45), p = flow(t, S[3] + 0.5, S[5] + 0.6);
  return <g><rect width={1080} height={1920} fill={PAPER} />
    {away > 0 && <g opacity={away} transform={`translate(0 ${(1 - away) * -70})`}><Eye x={290} y={Y} s={0.5 * go(t, a - 0.1, 0.5) * (1 - palm * 0.5)} lid={Math.min(0.94, palm)} /><Eye x={790} y={Y} s={0.5 * go(t, a, 0.5) * (1 + wobble(t, rt, 0.06, 16))} look={flow(t, rt, rt + 0.5) * -90} />
      <g transform={`translate(${290 - (1 - palm) * 700} ${Y + 20 + Math.sin(palm * Math.PI) * -70}) rotate(${(1 - palm) * -30})`}><g stroke={INK} strokeWidth={7.4} fill="#f3b98b" strokeLinejoin="round"><rect x={-150} y={-170} width={62} height={230} rx={31} /><rect x={-88} y={-212} width={62} height={270} rx={31} /><rect x={-26} y={-222} width={62} height={280} rx={31} /><rect x={36} y={-190} width={62} height={250} rx={31} /><rect x={-150} y={-30} width={248} height={230} rx={90} /><path d="M80 120Q190 80 200 -10Q196 -60 150 -40Q140 20 70 40Z" /></g><path d="M-138 0H86V60H-138Z" fill="#f3b98b" /></g></g>}
    {t > cr && <><Cross k={go(t, cr + 0.1, 0.5)} r={(1 - go(t, cr + 0.1, 0.7)) * -180} />{t < S[3] && <circle cx={CX} cy={Y} r={90 + ((t * 0.8) % 1) * 50} fill="none" stroke={TEAL} strokeWidth={5.6} opacity={(1 - ((t * 0.8) % 1)) * go(t, cr + 0.6)} />}<circle cx={DX} cy={Y} r={62 * go(t, cr + 0.25, 0.5)} fill={CORAL} /></>}
    <Distance t={t} at={S[3] - 0.1} p={p} end={S[6] - 0.3} />
    <g opacity={go(t, S[6], 0.3)} transform={`translate(540 ${1000 + (1 - go(t, S[6], 0.5)) * 60})`}><rect x={-330} y={-66} width={660} height={132} rx={66} fill={INK} /><Txt y={22} size={62}>STILL THERE!</Txt></g>
    {t > S[6] && <circle cx={DX} cy={Y} r={62 + go(t, S[6], 0.6) * 60} fill="none" stroke={CORAL} strokeWidth={7.4} opacity={1 - go(t, S[6] + 0.2, 0.9)} />}</g>;
};

const Inside: React.FC<{t: number}> = ({t}) => { // the eye in cross-section, back of the eye on the right
  const a = S[7], cx = 500, cy = 700, R = 330, wire = cue(v, 7, "wiring") - 0.1, hole = cue(v, 8, "where") - 0.1, no = cue(v, 8, "no") - 0.1, N = 21, HA = 0.36;
  const ray = flow(t, hole + 0.1, hole + 0.75), hx = cx + Math.cos(HA) * (R - 34), hy = cy + Math.sin(HA) * (R - 34);
  return <g transform={`translate(540 860) scale(${1 + flow(t, a, S[9]) * 0.07}) translate(-540 -860)`}><g transform={`translate(${cx} ${cy}) scale(${go(t, a + 0.1, 0.7)})`}><circle r={R} fill={CREAM} /><path d={`M${-R * 0.88} -150Q${-R * 1.36} 0 ${-R * 0.88} 150`} fill="#bfe8e2" /><circle r={R} fill="none" stroke="#e6d3b3" strokeWidth={18} /><ellipse cx={-236} rx={42} ry={102} fill="#8fd6cc" /></g>
    {Array.from({length: N}, (_, i) => { const an = -1.22 + (i / (N - 1)) * 2.44; if (Math.abs(an - HA) < 0.17) return null; const px = cx + Math.cos(an) * (R - 34), py = cy + Math.sin(an) * (R - 34), k = pop(t, a + 0.75 + i * 0.035, 12, 200); return <g key={i}><path d={`M${cx + Math.cos(an) * (R + 14)} ${cy + Math.sin(an) * (R + 14)}A${R + 14} ${R + 14} 0 0 ${an < HA ? 1 : 0} ${cx + Math.cos(HA) * (R + 14)} ${cy + Math.sin(HA) * (R + 14)}`} fill="none" stroke={YELLOW} strokeWidth={5.6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - flow(t, wire + i * 0.012, wire + 0.6 + i * 0.012)} opacity={t > wire ? 1 : 0} /><circle cx={px} cy={py} r={18 * k} fill={i % 2 ? TEAL : PURPLE} /></g>; })}
    <path d={`M${cx + Math.cos(HA) * (R + 6)} ${cy + Math.sin(HA) * (R + 6)}Q930 850 1140 1010`} fill="none" stroke={YELLOW} strokeWidth={64} strokeLinecap="butt" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - flow(t, wire + 0.45, wire + 1)} opacity={t > wire + 0.45 ? 1 : 0} />
    {t > hole && <><path d={`M-20 470L${hx} ${hy}`} stroke={CORAL} strokeWidth={8.7} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ray} opacity={0.85} /><circle cx={-20 + (hx + 20) * ray} cy={470 + (hy - 470) * ray} r={32 * (1 - go(t, no, 0.3) * 0.999)} fill={CORAL} /><circle cx={hx} cy={hy} r={56 + (1 - go(t, no, 0.5)) * 160} fill="none" stroke="white" strokeWidth={7.4} opacity={go(t, no, 0.25)} /></>}
    <g transform={`translate(730 ${1185 + (1 - go(t, no + 0.25, 0.5)) * 50})`} opacity={go(t, no + 0.25, 0.3)}><path d="M44 -62L46 -270" stroke="white" strokeWidth={6.2} strokeLinecap="round" /><rect x={-236} y={-62} width={472} height={124} rx={62} fill="white" /><Txt y={21} size={58} fill={INK}>THE HOLE</Txt></g></g>;
};

const Cover: React.FC<{t: number}> = ({t}) => { // each eye's view is a circle with its own hole
  const a = S[9], o = cue(v, 10, "other") - 0.15, br = cue(v, 10, "brain") - 0.25, slide = flow(t, o, o + 0.9), up = go(t, br, 0.6), lift = up * 150, fill = go(t, cue(v, 10, "fills"), 0.5);
  const lx = 540 - 130 * (1 - slide) - 30, rx = 540 + 1000 * (1 - slide) + 30;
  return <g><g transform={`translate(0 ${-lift})`}><mask id="ml"><rect width={2200} height={1920} fill="white" /><circle cx={lx - 120} cy={740} r={66} fill="black" /></mask><mask id="mr"><rect width={2200} height={1920} fill="white" /><circle cx={rx + 120} cy={740} r={66} fill="black" /></mask>
    <circle cx={lx} cy={740} r={330 * go(t, a + 0.1, 0.6)} fill={CORAL} opacity={0.9} mask="url(#ml)" /><circle cx={rx} cy={740} r={330} fill={YELLOW} opacity={0.85} mask="url(#mr)" />{fill > 0 && [lx - 120, rx + 120].map((x) => <circle key={x} cx={x} cy={740} r={70 * fill} fill="#fbb43e" />)}
    {slide < 1 && <circle cx={lx - 120} cy={740} r={66 + 24 * ((t * 1.1) % 1)} fill="none" stroke="white" strokeWidth={6.2} opacity={(1 - ((t * 1.1) % 1)) * go(t, a + 0.6)} />}
    {slide < 1 && <Txt x={lx - 20} y={1160} size={64} fill={INK}>ONE EYE</Txt>}{slide >= 1 && up < 0.05 && <Txt x={540} y={1160} size={64} fill={INK}>BOTH EYES</Txt>}</g>
    {up > 0 && <Brain t={t} x={540} y={1130 + (1 - up) * 900} s={0.92} look={[-3, -12]} mood={{smile: 0.9, brow: 0.6, open: fill * 0.2}} handL={[-190, 150]} handR={[interpolate(fill, [0, 1], [250, 160]) + Math.sin(t * 12) * 24, -250]} heldR={<g transform="rotate(-10)"><rect x={-9} y={-120} width={18} height={130} rx={8} fill={INK} /><path d="M-30 -116Q-26 -180 0 -200Q26 -180 30 -116Z" fill={TEAL} stroke={INK} strokeWidth={8} /></g>} />}</g>;
};

const Bar: React.FC<{t: number}> = ({t}) => { // same rule: the gap never closes on screen
  const a = S[11], b = cue(v, 11, "broken") - 0.15, d = go(t, b, 0.6), g = 64, L = 300, p = flow(t, S[12], S[13] + 0.3);
  return <g><Cross k={go(t, a + 0.35, 0.5)} r={(1 - go(t, a + 0.35, 0.7)) * -180} />{t < S[12] && <circle cx={CX} cy={Y} r={90 + ((t * 0.8) % 1) * 50} fill="none" stroke={TEAL} strokeWidth={5.6} opacity={(1 - ((t * 0.8) % 1)) * go(t, a + 0.9)} />}
    {t < b + 0.35 && <circle cx={DX} cy={Y} r={62 * go(t, a + 0.45, 0.5) * out(t, b, 0.3)} fill={CORAL} />}
    <rect x={DX - 26} y={Y - g - L * d} width={52} height={L * d} fill={CORAL} /><rect x={DX - 26} y={Y + g} width={52} height={L * d} fill={CORAL} />
    <Distance t={t} at={S[12] - 0.1} p={p} bar end={S[14] - 0.2} />
    <g opacity={go(t, S[13] + 0.2, 0.3) * out(t, S[14] - 0.2)}><Txt x={450} y={1010} size={46} fill="#8c7c66">for most people</Txt></g>
    {t > S[14] && <g><circle cx={DX} cy={Y} r={92 + (1 - go(t, S[14], 0.5)) * 160} fill="none" stroke={INK} strokeWidth={7.4} opacity={go(t, S[14], 0.2)} /><Brain t={t} x={470} y={1120 + (1 - go(t, S[14], 0.6)) * 900} s={0.85} look={[10, -10]} mood={{smile: 1, brow: 0.9}} handR={[300, -230 + (1 - go(t, S[14] + 0.12, 0.6)) * 400]} handL={[-210, 140]} /></g>}</g>;
};

const Trust: React.FC<{t: number}> = ({t}) => { const a = S[15], m = cue(v, 15, "trusted") - 0.15, r = cue(v, 15, "more") - 0.1; return <g>{[0, 1].map((i) => { const k = go(t, a + 0.15 + i * 0.08, 0.6), win = i ? -go(t, r, 0.5) * 0.08 : go(t, r, 0.5) * 0.08, x = i ? 790 : 290; return <g key={i} transform={`translate(${x} ${760 + (1 - k) * 900}) scale(${1 + win + (i ? 0 : wobble(t, r, 0.05, 18))})`}><rect x={-215} y={-330} width={430} height={660} rx={56} fill={i ? "#b9adf5" : CREAM} /><g transform="translate(0 -70)" stroke={CORAL} strokeWidth={52}><path d="M0 -190V-62M0 62V190" /><path d="M0 -62V62" strokeDasharray={i ? undefined : "17 14"} opacity={i ? 1 : 0.65} /></g><Txt y={236} size={58} fill={INK}>{i ? "REAL" : "MADE UP"}</Txt></g>; })}
  <g transform={`translate(${290} ${345 + (1 - go(t, r, 0.5)) * -200}) scale(${pop(t, r, 11, 170)})`}><circle r={74} fill={TEAL} stroke={PURPLE} strokeWidth={8.7} /><path d="M-32 2L-8 28L36 -26" stroke="white" strokeWidth={20} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>
  <g opacity={go(t, m, 0.3)}><Txt x={540} y={1240} size={58}>WHICH ONE IS WHOLE?</Txt></g></g>; };

const Blindspot: React.FC = () => {
  const t = useCurrentFrame() / FPS; useFont();
  const h = cue(v, 0, "hole") - 0.1, blink = t > 1.55 ? Math.sin(Math.min(1, (t - 1.55) / 0.24) * Math.PI) : 0, l = S[16];
  const opening = t < S[1] || t > l;
  const hole = t < S[1] ? 0.55 + go(t, h, 0.5) * 0.45 + wobble(t, h, 0.2, 18) : pop(t, l + 0.45, 11, 150);
  return <AbsoluteFill style={{background: PAPER}}><Audio src={staticFile("v008.wav")} /><svg viewBox="0 0 1080 1920" width="100%" height="100%">
    {opening && t < S[1] && <g><circle cx={540} cy={700} r={470 + Math.sin(t * 1.6) * 8} fill={SOFT} /><Eye x={540} y={700} s={1.12 + go(t, 0, 1.6) * 0.05} look={go(t, h, 0.5) * 40} lid={blink * 0.92} hole={hole} /></g>}
    {t >= S[1] - 0.02 && t < S[7] + 0.6 && <Test t={t} />}
    <Wash t={t} at={S[7] - 0.1} x={DX} y={Y} c={NIGHT} />{t > S[7] && t < S[9] + 0.55 && <Inside t={t} />}
    <Wash t={t} at={S[9] - 0.1} x={802} y={808} c="#9adbd1" />{t > S[9] && t < S[11] + 0.55 && <Cover t={t} />}
    <Wash t={t} at={S[11] - 0.1} x={540} y={590} c={PAPER} />{t > S[11] && t < S[15] + 0.55 && <Bar t={t} />}
    <Wash t={t} at={S[15] - 0.1} x={DX} y={Y} c={PURPLE} />{t > S[15] && t < l + 0.55 && <Trust t={t} />}
    <Wash t={t} at={l - 0.1} x={290} y={690} c={PAPER} />{t > l && <g><circle cx={540} cy={700} r={470 * go(t, l + 0.1, 0.6)} fill={SOFT} /><Eye x={540} y={700} s={1.12 * go(t, l + 0.15, 0.6)} hole={hole * 0.55} /></g>}
  </svg><Captions t={t} voice={v} /></AbsoluteFill>;
};
export const BlindspotComposition: React.FC = () => <Composition id="Blindspot" component={Blindspot} durationInFrames={Math.ceil(END * FPS)} fps={FPS} width={1080} height={1920} />;
