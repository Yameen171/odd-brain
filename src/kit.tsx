// Shared parts for every Odd Brain video: palette, captions, the character, the brain and small helpers.
import {useEffect, useState} from "react";
import {Easing, continueRender, delayRender, interpolate, spring, staticFile} from "remotion";

import {Features, Fist, Folk, LookDefs, Sh, Sleeve} from "./look";

export const FPS = 60;
export const INK = "#1d1b3a", CREAM = "#fff3dc", CORAL = "#ff6b4a", YELLOW = "#ffc93c", TEAL = "#5cc2b5", PURPLE = "#8d7bea", NIGHT = "#2b2757", PINK = "#ff9eb5";
export const FLOOR = 1330;
export const LINE = 5; // ink outline on every character and prop, as in the profile picture
export const TAU = Math.PI * 2;
export const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
export const ease = {...clamp, easing: Easing.inOut(Easing.cubic)};
export const easeOut = {...clamp, easing: Easing.out(Easing.cubic)};
export type P = [number, number];
export type Voice = {total: number; lines: {text: string; start: number; dur: number; words?: number[]}[]};

export const pop = (t: number, at: number, damping = 12, stiffness = 140) => t < at ? 0 : spring({frame: (t - at) * FPS, fps: FPS, config: {damping, stiffness}});
export const ramp = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], ease);
// decaying wobble after a hit at time `at`
export const wobble = (t: number, at: number, size = 1, f = 24, d = 7) => t < at ? 0 : Math.exp(-(t - at) * d) * Math.sin((t - at) * f) * size;

const weight = (w: string) => w.length + 1.5 + (/[.,?!]$/.test(w) ? 4 : 0);
const timing = (line: Voice["lines"][number]) => {
  const at = line.words; if (at) return line.text.split(" ").map((w, i) => ({w, start: at[i]})); // exact times from tools/say.py
  const words = line.text.split(" "), total = words.reduce((a, w) => a + weight(w), 0);
  let acc = 0;
  return words.map((w) => {
    const start = line.start + (acc / total) * line.dur;
    acc += weight(w);
    return {w, start};
  });
};
// approximate moment a word is spoken: cue(voice, 2, "touch")
export const cue = (voice: Voice, line: number, word: string) => {
  const hit = timing(voice.lines[line]).find((x) => x.w.toLowerCase().startsWith(word.toLowerCase()));
  if (!hit) throw new Error(`no "${word}" in line ${line}`);
  return hit.start;
};

export const useFont = () => {
  const [handle] = useState(() => delayRender("font"));
  useEffect(() => {
    const face = new FontFace("Poppins", `url(${staticFile("poppins.woff2")})`, {weight: "900"});
    face.load().then((x) => { document.fonts.add(x); continueRender(handle); });
  }, [handle]);
};

export const Captions: React.FC<{t: number; voice: Voice; box?: React.CSSProperties; edge?: number}> = ({t, voice, box, edge = 14}) => {
  const line = voice.lines.find((l) => t >= l.start - 0.05 && t < l.start + l.dur + 0.12);
  if (!line) return null;
  const timed = timing(line);
  const active = Math.max(0, timed.filter((w) => t >= w.start).length - 1);
  let page = 0, count = 0;
  const paged = timed.map((w, i) => {
    const item = {...w, i, page};
    count++;
    if (count === 4 || /[.,?!]$/.test(w.w)) { page++; count = 0; }
    return item;
  });
  return (
    <div style={{position: "absolute", top: 1420, left: 90, right: 150, textAlign: "center", fontWeight: 900, fontSize: 80, lineHeight: 1.12, fontFamily: "Poppins, Montserrat, Arial, sans-serif", ...box}}>
      {paged.filter((w) => w.page === paged[active].page).map((w) => (
        <span key={w.i} style={{display: "inline-block", scale: String(w.i === active ? interpolate(t - w.start, [0, 0.07, 0.18], [0.9, 1 + Math.min(0.12, 0.55 / w.w.length), 1 + Math.min(0.04, 0.4 / w.w.length)], clamp) : 1), margin: "0 12px", color: w.i === active ? YELLOW : "white", WebkitTextStroke: `${edge}px ${INK}`, paintOrder: "stroke fill"}}>{w.w}</span>
      ))}
    </div>
  );
};

export const ik = (a: P, b: P, l1: number, l2: number, bend: 1 | -1): P => {
  const dx = b[0] - a[0], dy = b[1] - a[1];
  const d = Math.max(1, Math.min(Math.hypot(dx, dy), l1 + l2 - 0.5));
  const k = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const ang = Math.atan2(dy, dx) + bend * k;
  return [a[0] + Math.cos(ang) * l1, a[1] + Math.sin(ang) * l1];
};
export const Limb: React.FC<{pts: P[]; c: string; w: number; o?: number}> = ({pts, c, w, o = 0}) => { const p = pts.map((q) => q.join(",")).join(" "); return (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">{o > 0 && <polyline points={p} stroke={INK} strokeWidth={w + Math.min(o, 5) * 2} />}<polyline points={p} stroke={c} strokeWidth={w} />{w > 15 && <g><polyline points={p} stroke="#12061f" strokeWidth={w * 0.4} opacity={0.22} transform={`translate(${w * 0.24} ${w * 0.16})`} /><polyline points={p} stroke="#ffe9c0" strokeWidth={w * 0.15} opacity={0.4} transform={`translate(${-w * 0.28} ${-w * 0.18})`} /></g>}</g>
); };
export const Txt: React.FC<{x?: number; y?: number; size: number; fill?: string; children: React.ReactNode}> = ({x = 0, y = 0, size, fill = "white", children}) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={900} fill={fill} stroke="none" fontFamily="Poppins">{children}</text>
);

// smile -1..1, open 0..1 (mouth), brow -1 (angry/flat) .. 1 (raised), laugh 0..1 (eyes squeeze shut), wide 0..1
export type Mood = {smile?: number; open?: number; brow?: number; laugh?: number; wide?: number; lids?: number};
export const Face: React.FC<{t: number; look?: P; mood?: Mood; blinkSeed?: number}> = ({t, look = [0, 0], mood = {}, blinkSeed = 0}) => <Features t={t} look={look} mood={mood} seed={blinkSeed} E={17} />;

// Tailored jacket front: lapels, buttons, pocket and a handkerchief
const Jacket: React.FC<{lite: string; dark: string; hank: string; b: number}> = ({lite, dark, hank, b}) => <g transform={`translate(0 ${b})`}><path d="M27 -292Q34 -230 28 -160" stroke={INK} strokeWidth={4.5} fill="none" opacity={0.8} /><path d="M-8 -386L26 -290L10 -262L-22 -326L-10 -336Z" fill={lite} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M50 -382L28 -290L40 -268L60 -326L52 -336Z" fill={dark} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={17} cy={-240} r={5.5} fill={hank} stroke={INK} strokeWidth={3} /><circle cx={18} cy={-206} r={5.5} fill={hank} stroke={INK} strokeWidth={3} /><path d="M-50 -216H-14L-16 -204H-50Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-44 -300l7 -15l6 10l8 -12l3 17Z" fill={hank} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /></g>;

// The Odd Brain guy, posed by where his hands and feet are. Origin is the floor between his feet; faces right.
export type GuyProps = {t: number; x: number; y?: number; s?: number; flip?: boolean; hip?: P; footN?: P; footF?: P; handN?: P; handF?: P; bendN?: 1 | -1; bendF?: 1 | -1; lean?: number; tilt?: number; look?: P; mood?: Mood; hair?: number; shadow?: boolean; held?: React.ReactNode; heldF?: React.ReactNode; shirt?: React.ReactNode; shoeN?: string; shoeF?: string; hat?: React.ReactNode; suit?: {body: string; dark: string; lite: string; near: string; far: string}; jacket?: string; tails?: number; hairc?: string; legs?: [string, string, string]};
export const Guy: React.FC<GuyProps> = ({t, x, y = FLOOR, s = 1, flip = false, hip = [0, -205], footN = [22, -20], footF = [-22, -20], handN = [34, -214], handF = [-20, -214], bendN = 1, bendF = 1, lean = 0, tilt = 0, look = [0, 0], mood, hair = 0, shadow = true, held, heldF, shirt, shoeN = CREAM, shoeF = CREAM, hat, suit = {body: CORAL, dark: "#dd4f33", lite: "#ff9a7d", near: "#ff8a6e", far: "#d94f31"}, jacket, tails = 0, hairc = INK, legs = ["#34305f", INK, "#3d3a6e"]}) => {
  const breathe = Math.sin(t * 2.6) * 2;
  const h: P = [hip[0], hip[1] + breathe * 0.6];
  const sh: P = [0, -345 + breathe], elN = ik(sh, handN, 70, 70, bendN), elF = ik(sh, handF, 70, 70, bendF), sw = -hair * 1.1 + Math.sin(t * 2.1) * 2;
  const own = suit.body === CORAL, gown = tails >= 125, gb = Math.min(tails - 158, 8), gw = 66 + gb * 0.12 + Math.max(0, Math.abs(footN[0] - footF[0]) / 2 - 24) * 0.8, hc = hairc === INK ? "#2a2038" : hairc, hi = hairc === INK ? "#ffd9a0" : "#ffffff", torso = `M-58 -160C-66 -230 -68 -290 -60 ${-338 + breathe}C-54 ${-376 + breathe} -28 ${-393 + breathe} 0 ${-393 + breathe}C32 ${-393 + breathe} 54 ${-376 + breathe} 60 ${-338 + breathe}C68 -290 64 -230 57 -158C30 -150 -30 -150 -58 -160Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}><LookDefs />
      {shadow && <ellipse cx={0} cy={2} rx={112} ry={17} fill="url(#lkS)" />}
      {([[footF, legs[0], !own && shoeF === CREAM ? "#4f3229" : shoeF], [footN, legs[1] === INK ? "#26233f" : legs[1], !own && shoeN === CREAM ? "#4f3229" : shoeN]] as [P, string, string][]).map(([ft, c, shoe], i) => (
        <g key={i}><Sleeve a={h} e={ik(h, ft, 92, 96, -1)} h={ft} c={c} w={42} /><g transform={`translate(${ft[0]} ${ft[1] + 6})`}><Sh c={shoe} d="M-22 14V-12Q-4 -18 14 -14Q44 -10 44 14Z" w={3.4} /><path d="M-21 11H43" stroke="#c96a4a" strokeWidth={5} opacity={0.75} /><path d="M2 -12l7 9M11 -11l7 9" stroke={INK} strokeWidth={2.8} strokeLinecap="round" opacity={0.7} /></g></g>
      ))}
      <g transform={`translate(${hip[0]} ${hip[1] + 205}) rotate(${lean} 0 -190)`}>
        {tails > 0 && !gown && <Sh c={suit.dark} d={`M-58 -232Q${-72 + sw * 0.4} -180 ${-66 + sw} ${-154 + tails}Q${-20 + sw} ${-144 + tails} ${2 + sw * 0.8} ${-152 + tails}L20 -190Z`} />}
        <Sleeve a={sh} e={elF} h={handF} c={suit.far} w={36} />
        <g transform={`translate(${handF[0]} ${handF[1]})`}>{heldF}</g><Fist p={handF} from={elF} r={20} skin="#e0a577" cuff={jacket ?? suit.far} />
        {gown && <g><Sh c={suit.body} d={`M-54 -190C-62 -130 ${-gw - 6 + sw} -60 ${-gw + sw} ${gb - 6}Q${sw} ${gb + 12} ${gw + sw} ${gb - 6}C${gw + 6 + sw} -60 62 -130 54 -190Z`} /><path d={`M-28 -176Q-36 -90 ${-gw * 0.55 + sw} ${gb - 6}M2 -172Q2 -90 ${sw} ${gb - 2}M30 -176Q38 -90 ${gw * 0.55 + sw} ${gb - 6}`} stroke="#12061f" strokeWidth={3} opacity={0.32} fill="none" strokeLinecap="round" /><path d={`M${-gw + 2 + sw} ${gb - 18}Q${sw} ${gb} ${gw - 2 + sw} ${gb - 18}`} stroke={suit.lite} strokeWidth={5} opacity={0.7} fill="none" /></g>}
        <Sh c={suit.body} d={torso} /><path d={torso} fill="url(#lkD)" /><path d="M-50 -262q12 10 26 8M-48 -186q14 6 30 0M52 -244q-10 10 -20 9" stroke="#12061f" strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.35} />
        {own && !shirt && <g><path d="M-58 -176C-30 -166 30 -166 58 -174" stroke={INK} strokeWidth={2.6} opacity={0.55} fill="none" /><path d="M-57 -167C-30 -157 30 -157 56 -165" stroke="#12061f" strokeWidth={14} strokeDasharray="3 5" opacity={0.18} fill="none" />{[-316, -282, -248, -214].map((q, r) => <path key={q} d={[-34, -8, 18, 42].map((a) => `M${a + (r % 2) * 12 - 6} ${q}l6 7l6 -7`).join("")} stroke="#12061f" strokeWidth={2.6} opacity={0.18} fill="none" strokeLinecap="round" />)}</g>}
        {jacket && <Jacket lite={suit.lite} dark={suit.dark} hank={jacket} b={breathe * 0.6} />}{shirt}
        <Sh c="#e0a06c" g="lkD" d="M-20 -414V-382Q0 -364 24 -382V-414Z" w={3} />{own && <g fill="none" strokeLinecap="round"><path d={`M-24 ${-385 + breathe}Q2 ${-364 + breathe} 28 ${-385 + breathe}`} stroke={INK} strokeWidth={18} /><path d={`M-24 ${-386 + breathe}Q2 ${-365 + breathe} 28 ${-386 + breathe}`} stroke={suit.lite} strokeWidth={11} /><path d={`M-24 ${-386 + breathe}Q2 ${-365 + breathe} 28 ${-386 + breathe}`} stroke="#12061f" strokeWidth={11} strokeDasharray="3 5" opacity={0.2} strokeLinecap="butt" /></g>}
        <g transform={`translate(0 ${breathe}) rotate(${tilt - lean * 0.5} 0 -400)`}>
          <Sh c="#f0b88c" g="lkF" d="M-86 -484C-88 -540 -50 -563 0 -563C54 -563 88 -536 88 -486C89 -452 84 -424 62 -404C46 -390 26 -386 6 -387C-22 -388 -48 -396 -64 -418C-80 -438 -86 -460 -86 -484Z" w={4} />
          <ellipse cx={34} cy={-512} rx={52} ry={17} fill="url(#lkS)" opacity={0.55} /><path d="M80 -500C84 -470 80 -440 64 -418" stroke="#ffe9c0" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
          <g transform={`translate(${look[0] * 0.4} 0)`}><Sh c="#e9ac7e" g="lkF" d="M-38 -470C-40 -486 -22 -490 -14 -480C-7 -470 -10 -454 -20 -446C-28 -441 -37 -450 -38 -470Z" w={3} /><path d="M-31 -466C-30 -479 -20 -480 -17 -473C-16 -465 -22 -460 -24 -455" stroke="#8a4a34" strokeWidth={3} fill="none" strokeLinecap="round" /></g>
          <circle cx={10 + look[0] * 0.7} cy={-436} r={21} fill="url(#lkC)" /><circle cx={76 + look[0] * 0.4} cy={-436} r={13} fill="url(#lkC)" />
          <g transform="translate(47 -468)"><Features t={t} look={look} mood={mood} E={21} brows={hc} /></g>
          <path d={`M${50 + look[0]} ${-462 + look[1]}q15 12 3 17q-7 2 -10 -3`} fill="#4a1038" fillOpacity={0.14} stroke={INK} strokeWidth={3.4} strokeOpacity={0.7} strokeLinecap="round" strokeLinejoin="round" />
          {!hat && <g transform={`rotate(${hair - lean * 1.5} 0 -556)`}><Sh c={hc} g="lkH" d="M-16 -552Q-36 -606 8 -614Q-4 -592 24 -554Z" w={3.4} /></g>}
          <Sh c={hc} g="lkH" d="M-92 -462C-100 -540 -58 -582 0 -580C52 -580 84 -556 86 -512C62 -500 18 -500 -14 -520C-26 -506 -34 -494 -44 -488C-50 -474 -54 -466 -60 -456C-68 -446 -88 -448 -92 -462Z" w={4} /><path d="M-60 -546Q-30 -570 14 -566M-72 -528Q-44 -556 -4 -556M-80 -504Q-66 -532 -40 -544M-74 -482Q-62 -506 -42 -522M10 -548Q44 -540 72 -524M-4 -536Q30 -522 60 -516" stroke={hi} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.32} />
          {hat && <g transform={`translate(-6 -545) rotate(${hair * 0.35})`}>{hat}</g>}
        </g>
        <Sleeve a={sh} e={elN} h={handN} c={suit.near} w={36} />
        <g transform={`translate(${handN[0]} ${handN[1]})`}>{held}</g><Fist p={handN} from={elN} r={21} skin="#f3b98b" cuff={jacket ?? suit.near} />
      </g>
    </g>
  );
};

// The brain as a character. Origin is its centre, about 460 wide at s = 1.
export const Brain: React.FC<{t: number; x: number; y: number; s?: number; squash?: number; tilt?: number; look?: P; mood?: Mood; handL?: P; handR?: P; heldL?: React.ReactNode; heldR?: React.ReactNode}> = ({t, x, y, s = 1, squash = 0, tilt = 0, look, mood, handL = [-250, 130], handR = [250, 130], heldL, heldR}) => {
  const b = Math.sin(t * 3) * 0.012 + squash;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${tilt})`}>
      <Limb pts={[[-170, 70], ik([-170, 70], handL, 110, 110, 1), handL]} c="#e87f9a" w={34} o={LINE} />
      <Limb pts={[[170, 70], ik([170, 70], handR, 110, 110, -1), handR]} c="#e87f9a" w={34} o={LINE} />
      <g transform={`translate(0 170) scale(${1 + b} ${1 - b}) translate(0 -170)`}>
        <g fill={INK} stroke={INK} strokeWidth={LINE * 2}><ellipse cx={0} cy={20} rx={220} ry={150} /><circle cx={-150} cy={-30} r={92} /><circle cx={-70} cy={-100} r={98} /><circle cx={50} cy={-108} r={102} /><circle cx={148} cy={-40} r={94} /><circle cx={-168} cy={60} r={78} /><circle cx={168} cy={62} r={78} /></g><g fill="#ee829d"><ellipse cx={0} cy={20} rx={220} ry={150} /><circle cx={-150} cy={-30} r={92} /><circle cx={-70} cy={-100} r={98} /><circle cx={50} cy={-108} r={102} /><circle cx={148} cy={-40} r={94} /><circle cx={-168} cy={60} r={78} /><circle cx={168} cy={62} r={78} /></g>
        <clipPath id={`br${Math.round(x)}-${Math.round(y)}`}><ellipse cx={0} cy={20} rx={220} ry={150} /><circle cx={-150} cy={-30} r={92} /><circle cx={-70} cy={-100} r={98} /><circle cx={50} cy={-108} r={102} /><circle cx={148} cy={-40} r={94} /><circle cx={-168} cy={60} r={78} /><circle cx={168} cy={62} r={78} /></clipPath><g clipPath={`url(#br${Math.round(x)}-${Math.round(y)})`}><g fill={PINK} transform="translate(9 -20)"><ellipse cx={0} cy={20} rx={220} ry={150} /><circle cx={-150} cy={-30} r={92} /><circle cx={-70} cy={-100} r={98} /><circle cx={50} cy={-108} r={102} /><circle cx={148} cy={-40} r={94} /><circle cx={-168} cy={60} r={78} /><circle cx={168} cy={62} r={78} /></g></g>
        <path d="M-122 -152Q-98 -178 -66 -178M8 -186Q34 -196 62 -190M-218 -62Q-212 -88 -194 -100" stroke="#ffd0db" strokeWidth={15} fill="none" strokeLinecap="round" />
        <path d="M0 -196Q-22 -130 6 -84M-150 -96Q-92 -84 -96 -34M-226 6Q-176 -6 -160 34M146 -108Q92 -92 100 -40M228 0Q182 -4 166 36M-60 -186Q-88 -150 -58 -124M92 -186Q72 -150 100 -130M-190 116Q-150 128 -140 96M190 118Q152 130 142 98" stroke="#e87f9a" strokeWidth={15} fill="none" strokeLinecap="round" />
        <g transform="translate(0 26) scale(1.75)"><Face t={t} look={look} mood={mood} blinkSeed={1.3} /></g>
      </g>
      <g transform={`translate(${handL[0]} ${handL[1]})`}>{heldL}<circle r={23} fill={PINK} stroke={INK} strokeWidth={LINE} /></g>
      <g transform={`translate(${handR[0]} ${handR[1]})`}>{heldR}<circle r={23} fill={PINK} stroke={INK} strokeWidth={LINE} /></g>
    </g>
  );
};

// A shot that lives from `a` to `b` and arrives with a transition. The old one stays underneath for 0.6s while the next arrives.
export const Shot: React.FC<{t: number; a: number; b: number; enter?: "cut" | "slide" | "slideL" | "iris" | "drop"; over?: number; cx?: number; cy?: number; children: React.ReactNode}> = ({t, a, b, enter = "cut", over = 0.4, cx = 540, cy = 860, children}) => {
  if (t < a || t >= b + 0.6) return null; // stays underneath until the next shot has covered it: no empty flash
  const id = `s${Math.round(a * 1000)}`;
  const u = enter === "cut" ? 1 : interpolate(t, [a, a + over], [0, 1], ease);
  const move = enter === "slide" ? `translate(${(1 - u) * 1080} 0)` : enter === "slideL" ? `translate(${(u - 1) * 1080} 0)` : enter === "drop" ? `translate(0 ${(pop(t, a, 15, 120) - 1) * 1920})` : undefined;
  return (
    <g transform={move}>
      <clipPath id={id}>{enter === "iris" ? <circle cx={cx} cy={cy} r={u * 1450} /> : <rect y={enter === "drop" ? -400 : 0} width={1080} height={enter === "drop" ? 2320 : 1920} />}</clipPath>
      <g clipPath={`url(#${id})`}>{children}</g>
    </g>
  );
};
// Camera: look at (x, y) with zoom z
export const Cam: React.FC<{x?: number; y?: number; z?: number; r?: number; children: React.ReactNode}> = ({x = 540, y = 960, z = 1, r = 0, children}) => <g transform={`translate(540 960) scale(${z}) rotate(${r}) translate(${-x} ${-y})`}>{children}</g>;

// A bystander facing the viewer. Origin is the floor between the feet, about 470 tall at s = 1.
export const Person: React.FC<{t: number; x: number; y?: number; s?: number; c: string; skin?: string; hair?: string; bun?: boolean; look?: P; mood?: Mood; tilt?: number; seed?: number; phone?: number; hand?: P; prop?: React.ReactNode}> = ({t, x, y = FLOOR, s = 1, c, skin = "#e0a577", hair = INK, bun = false, look, mood, tilt = 0, seed = 0, phone = 0, hand, prop}) => {
  const hd: P = hand ?? [58 - phone * 34, -170 - phone * 50];
  return <Folk {...{t, x, y, s, c, skin: skin === "#e0a577" ? "#e8b48a" : skin, hair, bun, look, mood, tilt, seed}} hand={hd} prop={phone > 0.02 ? <g>{prop}<g transform={`translate(0 -34) scale(${phone}) rotate(-8)`}><rect x={-30} y={-46} width={60} height={92} rx={10} fill={INK} /><rect x={-25} y={-40} width={50} height={78} rx={5} fill="#6f8fd8" /><circle cx={0} cy={-26} r={7} fill="#fff6e6" /></g></g> : prop} />;
};

// Sharp finishing touches. Light sits above the background and below the characters; Hit marks an impact; Dash trails fast movement.
export const Light: React.FC<{x?: number; y?: number; dark?: number}> = ({x = 540, y = 760, dark = 0.34}) => <g><radialGradient id="kl"><stop offset="0" stopColor="white" stopOpacity={0.3} /><stop offset="0.5" stopColor="white" stopOpacity={0.05} /><stop offset="1" stopColor="white" stopOpacity={0} /></radialGradient><radialGradient id="kd" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={1300}><stop offset="0.45" stopColor={INK} stopOpacity={0} /><stop offset="1" stopColor={INK} stopOpacity={dark} /></radialGradient><rect x={-400} y={-400} width={1900} height={2700} fill="url(#kd)" /><circle cx={x} cy={y} r={760} fill="url(#kl)" /></g>;
export const Hit: React.FC<{t: number; at: number; x: number; y: number; r?: number; c?: string; n?: number}> = ({t, at, x, y, r = 150, c = "white", n = 10}) => { const u = (t - at) / 0.32; if (u < 0 || u >= 1) return null; const e = 1 - (1 - u) ** 3; return <g transform={`translate(${x} ${y})`}>{Array.from({length: n}, (_, i) => <path key={i} d={`M${r * (0.55 + e * 0.5)} ${-13 * (1 - u)}L${r * (0.8 + e * 0.95)} 0L${r * (0.55 + e * 0.5)} ${13 * (1 - u)}Z`} fill={c} stroke={INK} strokeWidth={5} transform={`rotate(${(i / n) * 360 + 12})`} />)}</g>; };
export const Dash: React.FC<{x: number; y: number; w?: number; a?: number; k: number; c?: string}> = ({x, y, w = 220, a = 0, k, c = "white"}) => <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={k}>{[-46, 0, 46].map((d, i) => <path key={d} d={`M0 ${d}H${-w * k * (i === 1 ? 1 : 0.65)}`} stroke={c} strokeWidth={13} strokeLinecap="round" />)}</g>;
