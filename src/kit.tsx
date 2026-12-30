// Shared parts for every Odd Brain video: palette, captions, the character, the brain and small helpers.
import {useEffect, useState} from "react";
import {Easing, continueRender, delayRender, interpolate, spring, staticFile} from "remotion";

export const FPS = 60;
export const INK = "#1d1b3a", CREAM = "#fff3dc", CORAL = "#ff6b4a", YELLOW = "#ffc93c", TEAL = "#5cc2b5", PURPLE = "#8d7bea", NIGHT = "#2b2757", PINK = "#ff9eb5";
export const FLOOR = 1330;
export const LINE = 8; // ink outline on every character and prop, as in the profile picture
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
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">{o > 0 && <polyline points={p} stroke={INK} strokeWidth={w + o * 2} />}<polyline points={p} stroke={c} strokeWidth={w} /></g>
); };
export const Txt: React.FC<{x?: number; y?: number; size: number; fill?: string; children: React.ReactNode}> = ({x = 0, y = 0, size, fill = "white", children}) => (
  <text x={x} y={y} textAnchor="middle" fontSize={size} fontWeight={900} fill={fill} stroke="none" fontFamily="Poppins">{children}</text>
);

// smile -1..1, open 0..1 (mouth), brow -1 (angry/flat) .. 1 (raised), laugh 0..1 (eyes squeeze shut), wide 0..1
export type Mood = {smile?: number; open?: number; brow?: number; laugh?: number; wide?: number; lids?: number};
export const Face: React.FC<{t: number; look?: P; mood?: Mood; blinkSeed?: number}> = ({t, look = [0, 0], mood = {}, blinkSeed = 0}) => {
  const {smile = 0.5, open = 0, brow = 0, laugh = 0, wide = 0, lids = 0} = mood;
  const b = (t + 0.6 + blinkSeed) % 2.9;
  const shut = b < 0.11 || (b > 1.7 && b < 1.8 && blinkSeed > 1) ? 0.12 : 1;
  return (
    <g transform={`translate(${look[0]} ${look[1]})`}>
      {[-17, 17].map((ex) => laugh > 0.5
        ? <path key={ex} d={`M${ex - 14} 6Q${ex} ${-16 * laugh} ${ex + 14} 6`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
        : <g key={ex} transform={`translate(${ex} 0) scale(${1 + wide * 0.45} ${(1 + wide * 0.45) * shut * (1 - lids * 0.55)})`}><circle r={11} fill={INK} /><circle cx={4} cy={-4} r={3.8} fill="white" /><circle cx={-4} cy={5} r={1.9} fill="white" opacity={0.7} /></g>)}
      <path d={`M-31 ${-26 - brow * 14}Q-17 ${-36 - brow * 20} -5 ${-28 - brow * 12}M7 ${-28 - brow * 12}Q17 ${-36 - brow * 20} 29 ${-26 - brow * 14}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      {open > 0.06
        ? <g><path d={`M${-20 - open * 6} 36Q0 ${36 - smile * 6} ${20 + open * 6} 36Q${20 + open * 4} ${40 + open * 42} 0 ${40 + open * 42}Q${-20 - open * 4} ${40 + open * 42} ${-20 - open * 6} 36Z`} fill={INK} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={0} cy={36 + open * 34} rx={12} ry={7 * open} fill={CORAL} /></g>
        : <path d={`M-18 ${40 - smile * 5}Q0 ${40 + smile * 19} 18 ${40 - smile * 5}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />}
    </g>
  );
};

// A hand with fingers and a thumb, turned the way the forearm points. cuff: sleeve colour
const Hand: React.FC<{from: P; to: P; r: number; skin: string; cuff?: string}> = ({from, to, r, skin, cuff}) => { const a = Math.atan2(to[1] - from[1], to[0] - from[0]) * 57.3; return <g transform={`rotate(${a})`}>
  {cuff && <rect x={-r - 13} y={-r - 1} width={15} height={r * 2 + 2} rx={6} fill={cuff} stroke={INK} strokeWidth={5} />}<path d={`M-2 ${-r + 4}Q6 ${-r - 15} 17 ${-r - 6}Q21 ${-r + 4} 8 ${-r + 13}Z`} fill={skin} stroke={INK} strokeWidth={LINE - 1} strokeLinejoin="round" />
  <circle r={r} fill={skin} stroke={INK} strokeWidth={LINE} /><path d={`M${r * 0.35} -7H${r - 3}M${r * 0.4} 1H${r - 1}M${r * 0.35} 9H${r - 4}`} stroke={INK} strokeWidth={3.5} strokeLinecap="round" opacity={0.55} /><path d={`M${-r * 0.5} ${-r * 0.55}Q0 ${-r * 0.85} ${r * 0.4} ${-r * 0.6}`} stroke="white" strokeWidth={4} strokeLinecap="round" fill="none" opacity={0.35} /></g>; };
// Tailored jacket front: lapels, buttons, pocket and a handkerchief
const Jacket: React.FC<{lite: string; dark: string; hank: string; b: number}> = ({lite, dark, hank, b}) => <g transform={`translate(0 ${b})`}><path d="M27 -292Q34 -230 28 -160" stroke={INK} strokeWidth={4.5} fill="none" opacity={0.8} /><path d="M-8 -386L26 -290L10 -262L-22 -326L-10 -336Z" fill={lite} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M50 -382L28 -290L40 -268L60 -326L52 -336Z" fill={dark} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cx={17} cy={-240} r={5.5} fill={hank} stroke={INK} strokeWidth={3} /><circle cx={18} cy={-206} r={5.5} fill={hank} stroke={INK} strokeWidth={3} /><path d="M-50 -216H-14L-16 -204H-50Z" fill={dark} stroke={INK} strokeWidth={4} strokeLinejoin="round" /><path d="M-44 -300l7 -15l6 10l8 -12l3 17Z" fill={hank} stroke={INK} strokeWidth={3.5} strokeLinejoin="round" /></g>;

// The Odd Brain guy, posed by where his hands and feet are. Origin is the floor between his feet; faces right.
export type GuyProps = {t: number; x: number; y?: number; s?: number; flip?: boolean; hip?: P; footN?: P; footF?: P; handN?: P; handF?: P; bendN?: 1 | -1; bendF?: 1 | -1; lean?: number; tilt?: number; look?: P; mood?: Mood; hair?: number; shadow?: boolean; held?: React.ReactNode; heldF?: React.ReactNode; shirt?: React.ReactNode; shoeN?: string; shoeF?: string; hat?: React.ReactNode; suit?: {body: string; dark: string; lite: string; near: string; far: string}; jacket?: string; tails?: number; hairc?: string; legs?: [string, string, string]};
export const Guy: React.FC<GuyProps> = ({t, x, y = FLOOR, s = 1, flip = false, hip = [0, -205], footN = [22, -20], footF = [-22, -20], handN = [34, -214], handF = [-20, -214], bendN = 1, bendF = 1, lean = 0, tilt = 0, look = [0, 0], mood, hair = 0, shadow = true, held, heldF, shirt, shoeN = CREAM, shoeF = CREAM, hat, suit = {body: CORAL, dark: "#dd4f33", lite: "#ff9a7d", near: "#ff8a6e", far: "#d94f31"}, jacket, tails = 0, hairc = INK, legs = ["#34305f", INK, "#3d3a6e"]}) => {
  const breathe = Math.sin(t * 2.6) * 2;
  const h: P = [hip[0], hip[1] + breathe * 0.6];
  const sh: P = [0, -345 + breathe], elN = ik(sh, handN, 70, 70, bendN), elF = ik(sh, handF, 70, 70, bendF), sw = -hair * 1.1 + Math.sin(t * 2.1) * 2;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {shadow && <ellipse cx={0} cy={2} rx={104} ry={15} fill={INK} opacity={0.22} />}
      {([[footF, legs[0], shoeF], [footN, legs[1], shoeN]] as [P, string, string][]).map(([ft, c, shoe], i) => (
        <g key={i}><Limb pts={[h, ik(h, ft, 92, 96, -1), ft]} c={c} w={42} o={LINE} /><path d={`M${[h, ik(h, ft, 92, 96, -1), ft].map((p) => `${p[0] + 7} ${p[1]}`).join("L")}`} stroke={i ? legs[2] : legs[0] === "#34305f" ? "#4a4680" : legs[2]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" fill="none" opacity={0.75} /><g transform={`translate(${ft[0]} ${ft[1] + 6})`}><path d="M-20 -14H14Q42 -10 42 14H-20Z" fill={shoe} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" /><path d="M-18 11H40" stroke={INK} strokeWidth={5} opacity={0.5} /><path d="M2 -11l7 9M11 -10l7 9" stroke={INK} strokeWidth={3.5} strokeLinecap="round" opacity={0.7} /><path d="M20 -6Q32 -3 35 4" stroke="white" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} /></g></g>
      ))}
      <g transform={`translate(${hip[0]} ${hip[1] + 205}) rotate(${lean} 0 -190)`}>
        {tails > 0 && <path d={`M-58 -232Q${-72 + sw * 0.4} -180 ${-66 + sw} ${-154 + tails}Q${-20 + sw} ${-144 + tails} ${2 + sw * 0.8} ${-152 + tails}L20 -190Z`} fill={suit.dark} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />}
        <Limb pts={[sh, elF, handF]} c={suit.far} w={36} o={LINE} />
        <g transform={`translate(${handF[0]} ${handF[1]})`}>{heldF}<Hand from={elF} to={handF} r={20} skin="#e0a577" cuff={jacket} /></g>
        <rect x={-62} y={-392 + breathe} width={124} height={238 - breathe} rx={58} fill={suit.body} stroke={INK} strokeWidth={LINE * 2} paintOrder="stroke" />
        <path d={`M-62 -330A58 58 0 0 1 -20 ${-388 + breathe}V-160Q-62 -170 -62 -215Z`} fill={suit.dark} />
        <path d={`M38 ${-372 + breathe}Q50 -352 50 -318`} stroke={suit.lite} strokeWidth={11} fill="none" strokeLinecap="round" /><path d={`M-58 -196Q0 -176 60 -200V-190Q50 ${-156} 0 -156Q-50 -156 -58 -190Z`} fill={INK} opacity={0.14} /><path d="M-50 -262q12 10 26 8M-48 -186q14 6 30 0" stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.3} />
        {jacket && <Jacket lite={suit.lite} dark={suit.dark} hank={jacket} b={breathe * 0.6} />}{shirt}
        <path d="M-22 -414V-380Q0 -364 22 -380V-414Z" fill="#d1935f" stroke={INK} strokeWidth={LINE} strokeLinejoin="round" />
        <g transform={`translate(0 ${breathe}) rotate(${tilt - lean * 0.5} 0 -400)`}>
          <circle cx={0} cy={-475} r={88} fill="#f3b98b" stroke={INK} strokeWidth={LINE * 2} paintOrder="stroke" />
          <path d="M-86 -488A88 88 0 0 0 34 -394A104 104 0 0 1 -86 -488Z" fill="#dd9f70" /><circle cx={-22 + look[0] * 0.4} cy={-462} r={18} fill="#eaae7f" stroke={INK} strokeWidth={6} /><path d={`M${-29 + look[0] * 0.4} -455Q${-30 + look[0] * 0.4} -472 ${-16 + look[0] * 0.4} -470Q${-10 + look[0] * 0.4} -462 ${-20 + look[0] * 0.4} -456`} stroke="#b9764a" strokeWidth={4} fill="none" strokeLinecap="round" /><path d="M40 -550A88 88 0 0 1 84 -470" stroke="#ffe0bd" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.75} /><path d={`M${64 + look[0] * 0.9} ${-462 + look[1]}q11 8 1 15`} stroke="#b9764a" strokeWidth={5} fill="none" strokeLinecap="round" /><circle cx={8 + look[0] * 0.7} cy={-434} r={13} fill="#ff8a6e" opacity={0.45} />
          <g transform="translate(50 -470)"><Face t={t} look={look} mood={mood} /></g>
          <path d="M-90 -470A90 90 0 0 1 80 -518Q20 -502 -20 -522Q-40 -470 -90 -470Z" fill={hairc} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" /><path d="M-52 -530Q-24 -556 14 -552" stroke={hairc === INK ? "#4d4a86" : "#ffffff66"} strokeWidth={11} fill="none" strokeLinecap="round" /><path d="M-80 -496Q-66 -530 -40 -544M-70 -482Q-54 -496 -42 -516" stroke={hairc === INK ? "#4d4a86" : "#ffffff66"} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.8} />
          <path d="M-14 -556Q-34 -604 6 -612Q-6 -590 20 -558Z" fill={hairc} stroke={INK} strokeWidth={hairc === INK ? 0 : 6} strokeLinejoin="round" transform={`rotate(${hair - lean * 1.5} 0 -556)`} />
          {hat && <g transform={`translate(-6 -545) rotate(${hair * 0.35})`}>{hat}</g>}
        </g>
        <Limb pts={[sh, elN, handN]} c={suit.near} w={36} o={LINE} /><path d={`M${sh[0] - 9} ${sh[1] - 4}Q${(sh[0] + elN[0]) / 2 - 10} ${(sh[1] + elN[1]) / 2 - 6} ${elN[0] - 8} ${elN[1] - 8}`} stroke={suit.lite} strokeWidth={7} strokeLinecap="round" fill="none" opacity={0.7} /><path d={`M${elN[0] - 4} ${elN[1] - 15}q9 10 4 22`} stroke={INK} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.35} />
        <g transform={`translate(${handN[0]} ${handN[1]})`}>{held}<Hand from={elN} to={handN} r={21} skin="#f3b98b" cuff={jacket} /></g>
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
  const b = Math.sin(t * 2.4 + seed * 2) * 3, hd: P = hand ?? [58 - phone * 34, -170 - phone * 50];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={84} ry={12} fill={INK} opacity={0.22} />
      <path d="M-26 -120V-8M26 -120V-8" stroke={INK} strokeWidth={36 + LINE * 2} strokeLinecap="round" /><path d="M-26 -120V-8M26 -120V-8" stroke="#34305f" strokeWidth={36} strokeLinecap="round" /><path d="M-54 6Q-54 -20 -26 -20H-8V6ZM54 6Q54 -20 26 -20H8V6Z" fill={INK} />
      <path d={`M-66 -100V${-240 + b}Q-66 ${-302 + b} 0 ${-302 + b}Q66 ${-302 + b} 66 ${-240 + b}V-100Z`} fill={c} stroke={INK} strokeWidth={LINE} strokeLinejoin="round" /><path d={`M-61 -105V${-240 + b}Q-60 ${-280 + b} -30 ${-292 + b}Q-42 -200 -30 -105Z`} fill={INK} opacity={0.13} />
      <Limb pts={[[-56, -240 + b], [-76, -190], [-62, -140]]} c={c} w={30} o={LINE - 1} /><circle cx={-62} cy={-138} r={17} fill={skin} stroke={INK} strokeWidth={LINE - 1} />
      <g transform={`translate(0 ${b}) rotate(${tilt} 0 -300)`}>
        {bun && <circle cx={0} cy={-462} r={34} fill={hair} stroke={INK} strokeWidth={LINE - 1} />}
        <circle cx={0} cy={-372} r={74} fill={skin} stroke={INK} strokeWidth={LINE * 2 - 2} paintOrder="stroke" /><path d="M-73 -384A74 74 0 0 0 40 -310A86 86 0 0 1 -73 -384Z" fill={INK} opacity={0.12} /><path d="M-78 -372A78 78 0 0 1 78 -372Q40 -416 0 -412Q-46 -410 -78 -372Z" fill={hair} stroke={INK} strokeWidth={LINE - 1} strokeLinejoin="round" />
        <g transform="translate(0 -362)"><Face t={t} look={look} mood={mood} blinkSeed={seed} /></g>
      </g>
      {phone > 0.02 && <g transform={`translate(${hd[0]} ${hd[1] - 34}) scale(${phone}) rotate(-8)`}><rect x={-30} y={-46} width={60} height={92} rx={10} fill={INK} /><circle cx={0} cy={-26} r={7} fill="#5b52a8" /></g>}
      <Limb pts={[[56, -240 + b], ik([56, -240 + b], hd, 62, 62, -1), hd]} c={c} w={30} o={LINE - 1} /><g transform={`translate(${hd[0]} ${hd[1]})`}>{prop}<circle r={17} fill={skin} stroke={INK} strokeWidth={LINE - 1} /></g>
    </g>
  );
};

// Sharp finishing touches. Light sits above the background and below the characters; Hit marks an impact; Dash trails fast movement.
export const Light: React.FC<{x?: number; y?: number; dark?: number}> = ({x = 540, y = 760, dark = 0.34}) => <g><radialGradient id="kl"><stop offset="0" stopColor="white" stopOpacity={0.3} /><stop offset="0.5" stopColor="white" stopOpacity={0.05} /><stop offset="1" stopColor="white" stopOpacity={0} /></radialGradient><radialGradient id="kd" gradientUnits="userSpaceOnUse" cx={x} cy={y} r={1300}><stop offset="0.45" stopColor={INK} stopOpacity={0} /><stop offset="1" stopColor={INK} stopOpacity={dark} /></radialGradient><rect x={-400} y={-400} width={1900} height={2700} fill="url(#kd)" /><circle cx={x} cy={y} r={760} fill="url(#kl)" /></g>;
export const Hit: React.FC<{t: number; at: number; x: number; y: number; r?: number; c?: string; n?: number}> = ({t, at, x, y, r = 150, c = "white", n = 10}) => { const u = (t - at) / 0.32; if (u < 0 || u >= 1) return null; const e = 1 - (1 - u) ** 3; return <g transform={`translate(${x} ${y})`}>{Array.from({length: n}, (_, i) => <path key={i} d={`M${r * (0.55 + e * 0.5)} ${-13 * (1 - u)}L${r * (0.8 + e * 0.95)} 0L${r * (0.55 + e * 0.5)} ${13 * (1 - u)}Z`} fill={c} stroke={INK} strokeWidth={5} transform={`rotate(${(i / n) * 360 + 12})`} />)}</g>; };
export const Dash: React.FC<{x: number; y: number; w?: number; a?: number; k: number; c?: string}> = ({x, y, w = 220, a = 0, k, c = "white"}) => <g transform={`translate(${x} ${y}) rotate(${a})`} opacity={k}>{[-46, 0, 46].map((d, i) => <path key={d} d={`M0 ${d}H${-w * k * (i === 1 ? 1 : 0.65)}`} stroke={c} strokeWidth={13} strokeLinecap="round" />)}</g>;
