// Cinematic style: deep layered scenes, real light, drifting clouds and a camera that travels through them.
import {AbsoluteFill, Composition, Easing, interpolate, random, useCurrentFrame} from "remotion";
import {FPS, Guy, clamp} from "./kit";

const W = 1080, H = 1920;
export const glide = (t: number, a: number, b: number, from = 0, to = 1) => interpolate(t, [a, b], [from, to], {...clamp, easing: Easing.bezier(0.6, 0, 0.15, 1)});
// One depth layer. d 0 = infinitely far, 1 = the subject, above 1 = closer than the subject
export const Deep: React.FC<{z: number; x?: number; y?: number; d: number; fx?: number; fy?: number; blur?: number; children: React.ReactNode}> = ({z, x = 0, y = 0, d, fx = 540, fy = 760, blur = 0, children}) => <g style={blur > 0.4 ? {filter: `blur(${blur}px)`} : undefined} transform={`translate(${fx} ${fy}) scale(${1 + (z - 1) * d}) translate(${-fx - x * d} ${-fy - y * d})`}>{children}</g>;
// Billowing cloud bank: dark bodies, lit tops, bright rim on the side of the light
export const Cloud: React.FC<{seed: string; x: number; y: number; s?: number; n?: number; body: string; mid: string; lit: string}> = ({seed, x, y, s = 1, n = 11, body, mid, lit}) => {
  const p = Array.from({length: n}, (_, i) => { const u = i / (n - 1) - 0.5; return [u * 620, -Math.cos(u * 3) * 120 * (0.55 + random(seed + i) * 0.7), 62 + random(seed + "r" + i) * 62] as const; });
  const id = `cl${seed}`;
  return <g transform={`translate(${x} ${y}) scale(${s})`}><clipPath id={id}>{p.map((c, i) => <circle key={i} cx={c[0]} cy={c[1]} r={c[2]} />)}<rect x={-330} y={-70} width={660} height={90} rx={45} /></clipPath>
    <g clipPath={`url(#${id})`}><rect x={-500} y={-400} width={1000} height={600} fill={lit} />{p.map((c, i) => <circle key={i} cx={c[0] - 7} cy={c[1] + 13} r={c[2]} fill={mid} />)}{p.map((c, i) => <circle key={`b${i}`} cx={c[0] - 22} cy={c[1] + 52} r={c[2] * 0.98} fill={body} />)}<rect x={-400} y={-40} width={800} height={90} fill={body} /></g></g>;
};
const City: React.FC<{seed: string; y: number; n: number; hMin: number; hMax: number; c: string; edge: string; win: string; lit: number; t: number}> = ({seed, y, n, hMin, hMax, c, edge, win, lit, t}) => <g>{Array.from({length: n}, (_, i) => {
  const bw = 1500 / n, x = -210 + i * bw, w = bw * (0.82 + random(seed + "w" + i) * 0.35), h = hMin + random(seed + i) * (hMax - hMin), top = y - h, cols = Math.max(2, Math.floor(w / 24)), rows = Math.floor(h / 34);
  return <g key={i}><rect x={x} y={top} width={w} height={h + 500} fill={c} /><rect x={x + w - 5} y={top} width={5} height={h + 500} fill={edge} />{random(seed + "a" + i) > 0.6 && <path d={`M${x + w / 2} ${top}v${-40 - random(seed + "h" + i) * 50}`} stroke={c} strokeWidth={6} />}
    {Array.from({length: cols * rows}, (_, k) => { const r = random(`${seed}${i}-${k}`); if (r > lit) return null; const tw = r < 0.02 ? 0.4 + 0.6 * Math.round(0.5 + 0.5 * Math.sin(t * 2 + k)) : 1; return <rect key={k} x={x + 9 + (k % cols) * ((w - 14) / cols)} y={top + 18 + Math.floor(k / cols) * 34} width={10} height={16} rx={2} fill={r < lit * 0.25 ? "#ffd98a" : win} opacity={(0.55 + r * 1.6) * tw} />; })}</g>; })}</g>;
const Curtain: React.FC<{t: number; side: 1 | -1}> = ({t, side}) => <g transform={side < 0 ? "translate(1080 0) scale(-1 1)" : undefined}>{Array.from({length: 5}, (_, i) => { const x = -190 + i * 76, sw = Math.sin(t * 1.1 - i * 0.7) * (8 + i * 5), g = 1240 + Math.sin(t * 1.1 + i) * 8; return <path key={i} d={`M${x} -300H${x + 92}C${x + 82 + sw * 0.4} 300 ${x + 104 + sw} 800 ${x + 100 + sw * 1.5} ${g}Q${x + 50 + sw} ${g + 22} ${x + 2 + sw * 1.4} ${g}C${x - 8 + sw} 800 ${x + sw * 0.4} 300 ${x} -300Z`} fill="url(#cur)" />; })}</g>;

const CinemaTest: React.FC = () => {
  const t = useCurrentFrame() / FPS, back = glide(t, 0.15, 4.1), z = interpolate(back, [0, 1], [3.1, 1]) - Math.max(0, t - 3.6) * 0.006, py = interpolate(back, [0, 1], [-120, 0]), px = interpolate(back, [0, 1], [70, 0]) + Math.sin(t * 0.5) * 8;
  const L = {z, x: px, y: py, fy: 640}, wake = t > 3.5;
  return <AbsoluteFill style={{background: "#0d1033"}}><svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%"><defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#10153f" /><stop offset="0.45" stopColor="#3a3488" /><stop offset="0.72" stopColor="#a5588f" /><stop offset="1" stopColor="#ff9a6b" /></linearGradient>
    <radialGradient id="glow"><stop offset="0" stopColor="#fff2cf" stopOpacity={0.85} /><stop offset="0.3" stopColor="#ffd9a8" stopOpacity={0.32} /><stop offset="1" stopColor="#ffb08a" stopOpacity={0} /></radialGradient>
    <linearGradient id="haze" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff9a7b" stopOpacity={0} /><stop offset="1" stopColor="#ff9a7b" stopOpacity={0.55} /></linearGradient>
    <linearGradient id="cur" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1f1a4a" /><stop offset="0.6" stopColor="#3b3180" /><stop offset="0.92" stopColor="#8c6bb0" /><stop offset="1" stopColor="#2a2360" /></linearGradient>
    <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#15153c" /><stop offset="1" stopColor="#241f55" /></linearGradient>
    <linearGradient id="duvet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#cfc4f2" /><stop offset="0.25" stopColor="#8d80c9" /><stop offset="1" stopColor="#3b3380" /></linearGradient>
    <linearGradient id="beam" x1="0.6" y1="0" x2="0.35" y2="1"><stop offset="0" stopColor="#ffe6b8" stopOpacity={0.34} /><stop offset="1" stopColor="#ffd0a0" stopOpacity={0} /></linearGradient>
    <radialGradient id="vig" cx="0.5" cy="0.46" r="0.75"><stop offset="0.55" stopColor="#070721" stopOpacity={0} /><stop offset="1" stopColor="#070721" stopOpacity={0.75} /></radialGradient>
    <filter id="night" colorInterpolationFilters="sRGB"><feColorMatrix values="0.66 0.06 0.06 0 0.03  0.05 0.6 0.08 0 0.03  0.08 0.12 0.78 0 0.12  0 0 0 1 0" /></filter></defs>
    <Deep {...L} d={0.12}><rect x={-600} y={-700} width={2300} height={2100} fill="url(#sky)" />{Array.from({length: 70}, (_, i) => <circle key={i} cx={random(`sx${i}`) * 1300 - 110} cy={random(`sy${i}`) * 640 - 150} r={1 + random(`sr${i}`) * 2.4} fill="white" opacity={0.35 + 0.45 * Math.abs(Math.sin(t * (0.6 + random(`st${i}`)) + i))} />)}
      <circle cx={690} cy={430} r={430} fill="url(#glow)" /><circle cx={690} cy={430} r={104} fill="#fff3d6" /><g fill="#f0dcb4"><circle cx={655} cy={402} r={19} /><circle cx={726} cy={458} r={27} /><circle cx={708} cy={378} r={11} /><circle cx={660} cy={476} r={12} /></g></Deep>
    <Deep {...L} d={0.2}><Cloud seed="a" x={250 + t * 9} y={640} s={1.15} body="#5a448f" mid="#8c5f9f" lit="#ffc9a8" /><Cloud seed="b" x={930 + t * 9} y={700} s={1.3} body="#6a4a90" mid="#a5669b" lit="#ffd3ad" /></Deep>
    <Deep {...L} d={0.3}><Cloud seed="c" x={560 + t * 17} y={800} s={1.5} n={13} body="#7b4f8d" mid="#bd6f93" lit="#ffdcb8" /><Cloud seed="d" x={-20 + t * 17} y={815} s={1.2} body="#7b4f8d" mid="#bd6f93" lit="#ffd3ad" /></Deep>
    <Deep {...L} d={0.42}><City seed="far" y={1010} n={17} hMin={70} hMax={250} c="#8a5590" edge="#c67a96" win="#ffc58f" lit={0.12} t={t} /><rect x={-600} y={700} width={2300} height={330} fill="url(#haze)" /></Deep>
    <Deep {...L} d={0.56}><City seed="mid" y={1090} n={12} hMin={90} hMax={330} c="#4d3a7c" edge="#96628f" win="#ffcf95" lit={0.2} t={t} /><rect x={-600} y={820} width={2300} height={300} fill="url(#haze)" opacity={0.5} /></Deep>
    <Deep {...L} d={0.72}><City seed="near" y={1200} n={8} hMin={70} hMax={290} c="#231d55" edge="#6b4b86" win="#ffe0a3" lit={0.27} t={t} /></Deep>
    <Deep {...L} d={1}><path fillRule="evenodd" d="M-900 -900H2000V2900H-900ZM150 170V1130H930V170Z" fill="url(#wall)" /><path d="M150 170H930V1130H150Z" fill="none" stroke="#120f33" strokeWidth={26} /><path d="M540 170V1130M150 560H930" stroke="#120f33" strokeWidth={18} /><path d="M163 1116H917M549 183V1116M531 569H163M917 569H549" stroke="#d58f94" strokeWidth={4} opacity={0.75} /><rect x={110} y={1130} width={860} height={34} fill="#3a2f6e" /><rect x={110} y={1130} width={860} height={7} fill="#e29a94" />
      <Curtain t={t} side={1} /><Curtain t={t} side={-1} />
      <g opacity={back ** 3} style={{mixBlendMode: "screen", filter: "blur(26px)"}}><path d="M560 190H900L380 1900H-360Z" fill="url(#beam)" /><path d="M180 190H500L-60 1900H-760Z" fill="url(#beam)" opacity={0.6} /></g></Deep>
    <Deep {...L} d={1.12}><rect x={90} y={1080} width={780} height={330} rx={60} fill="#1a1745" /><rect x={90} y={1080} width={780} height={12} rx={6} fill="#9a6d9c" /><path d="M170 1290Q160 1190 300 1190H560Q690 1190 680 1290V1420H170Z" fill="#b3a6e2" /><path d="M200 1240Q210 1200 300 1202H550" stroke="#ffe2c4" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />
      <g filter="url(#night)"><Guy t={t} x={420} y={1560} s={1.22} shadow={false} handN={[70, -200]} handF={[-54, -196]} look={wake ? [Math.sin((t - 3.5) * 5) * 9, -2] : [6, -4]} mood={{wide: wake ? 0.8 : 0.35, brow: 1, smile: -0.5}} tilt={Math.sin(t * 0.8) * 1.5} hair={Math.sin(t * 1.5) * 5} /></g>
      <path d="M60 1430Q200 1330 420 1362Q640 1330 900 1430Q990 1700 1010 2700H-60Q-20 1700 60 1430Z" fill="url(#duvet)" /><path d="M74 1428Q210 1340 420 1370Q640 1340 888 1428" stroke="#ffe2c4" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.85} /><path d="M250 1470Q300 1600 270 1900M520 1440Q480 1640 540 1920M730 1480Q700 1640 760 1900" stroke="#2d2768" strokeWidth={16} fill="none" strokeLinecap="round" opacity={0.35} /></Deep>
    <Deep {...L} d={1.7} blur={9}><path d="M860 2100V1500Q860 1470 890 1470H1300V2100Z" fill="#0c0b29" /><path d="M960 1470V1370" stroke="#0c0b29" strokeWidth={26} /><path d="M870 1370L920 1200H1010L1064 1370Z" fill="#1a1642" /></Deep>
    {Array.from({length: 26}, (_, i) => { const u = (random(`dx${i}`) + t * (0.012 + random(`dv${i}`) * 0.02)) % 1; return <circle key={i} cx={u * 1080} cy={500 + random(`dy${i}`) * 900 + Math.sin(t + i) * 22} r={1.5 + random(`dr${i}`) * 3} fill="#ffe9c4" opacity={(0.25 + 0.3 * Math.sin(t * 1.3 + i)) * back} />; })}
    <rect width={W} height={H} fill="url(#vig)" /></svg></AbsoluteFill>;
};
export const CinemaTestComposition: React.FC = () => <Composition id="CinemaTest" component={CinemaTest} durationInFrames={6 * FPS} fps={FPS} width={W} height={H} />;
