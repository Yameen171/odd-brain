import React from "react";
import {AbsoluteFill, Composition} from "remotion";
import {Ink} from "./ink";
import {Basketful, Brushes, Bulb, Calendar, Duck, Jar, K, Lg, Mirror, O, O2, Planks, Plant, Pump, R, Rg, Roll, Soap, Soft, Tiles, Towel, Tube, Window} from "./detail";

// The quality test the owner asked for (2 January): one still of the ring video's first line. Nothing else is drawn until they are happy.
const Sam = {skin: "#f2c79c", hair: "#8a5a34", cut: "swept", wear: "tee", c: "#5a6ea8", legs: "#2c2a44", seed: 3} as const;
const W = 400, H = 450, RY = 58;
const at = (d: number, y: number): [number, number] => { const a = d * Math.PI / 180; return [Math.sin(a) * W / 2 * 1.02, y + Math.cos(a) * RY]; };
const Hero: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}>
  <ellipse cx={70} cy={24} rx={290} ry={66} fill="#1a0a10" opacity={0.6} filter="url(#soft)" />
  <Roll id="hero" w={W} h={H} ry={RY} />
  <defs><Lg id="str" s={[[0, "#59618a"], [0.3, "#3c4470"], [0.75, "#232848"], [1, "#12142c"]]} /><Rg id="scr" s={[[0, "#253a5e"], [1, "#0c1226"]]} /></defs>
  <path d={`M${-W / 2 - 4} -282V-166A${W / 2 + 4} ${RY} 0 0 0 ${W / 2 + 4} -166V-282A${W / 2 + 4} ${RY} 0 0 1 ${-W / 2 - 4} -282Z`} fill="url(#str)" {...O} />
  <path d={`M${-W / 2 + 2} -270A${W / 2} ${RY} 0 0 0 ${W / 2 - 4} -270`} stroke="#8a94c8" strokeWidth={4} fill="none" opacity={0.7} />
  {[-66, -58, -50, -42, 42, 50, 58, 66].map((d) => { const [a, b] = at(d, -224); return <ellipse key={d} cx={a} cy={b} rx={6 * Math.cos(d * Math.PI / 180) + 1.5} ry={7} fill="#0c0e20" />; })}
  <g transform="translate(0 -166)"><rect x={-118} y={-132} width={236} height={264} rx={58} fill="#120818" opacity={0.45} transform="translate(12 16)" filter="url(#soft)" /><rect x={118} y={-34} width={18} height={54} rx={7} fill="#8a93ae" {...O2} /><rect x={-118} y={-132} width={236} height={264} rx={58} fill="#aab4cc" {...O} /><path d="M-102 70V-70Q-100 -116 -56 -118H50" stroke="white" strokeWidth={6} fill="none" opacity={0.85} {...R} /><rect x={-98} y={-112} width={196} height={224} rx={42} fill="url(#scr)" {...O} />
    <path d="M0 -32C-44 -62 -34 -98 -12 -94Q-2 -92 0 -80Q2 -92 12 -94C34 -98 44 -62 0 -32Z" fill="#ff4d5c" /><path d="M-18 -80q3 -7 9 -6" stroke="white" strokeWidth={5} fill="none" {...R} />
    <text y={56} textAnchor="middle" fontFamily="Poppins" fontWeight={800} fontSize={104} fill="white">81</text><path d="M-76 80H-30L-20 64L-6 98L6 72L14 80H76" stroke="#ff6a76" strokeWidth={6} fill="none" {...R} /><path d="M-84 -60Q-80 -96 -44 -98L-84 20Z" fill="white" opacity={0.13} /></g>
</g>;
// a torn sheet, draped over the front edge
const Sheet = <g><path d="M486 1292L690 1288L716 1346L708 1540H478L470 1346Z" fill="#1a0a10" opacity={0.5} transform="translate(14 16)" filter="url(#soft)" /><path d="M484 1290Q590 1280 688 1288L712 1346Q716 1440 704 1528l-22 8l-20 -9l-22 9l-22 -9l-22 9l-22 -9l-22 9l-22 -9l-22 9l-26 -8Q466 1440 466 1346Z" fill="#f8efdf" {...O} /><path d="M466 1346Q590 1338 712 1346Q714 1380 712 1400Q590 1384 468 1400Z" fill="#c9b6ae" opacity={0.6} /><path d="M470 1348Q590 1340 710 1348" stroke="white" strokeWidth={6} fill="none" /><path d="M694 1360Q700 1440 688 1524" stroke="#b8a4a8" strokeWidth={10} fill="none" opacity={0.6} />
  {[[530, 1420], [590, 1420], [650, 1420], [560, 1464], [620, 1464], [530, 1504], [590, 1504], [650, 1504], [540, 1314], [600, 1310], [655, 1314]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) scale(0.9 ${y < 1340 ? 0.5 : 0.9})`} d="M0 11C-20 -2 -12 -15 0 -6C12 -15 20 -2 0 11Z" fill="none" stroke="#b8a2aa" strokeWidth={4} />)}</g>;
export const Bathroom: React.FC<{t: number}> = ({t}) => <svg viewBox="0 0 1080 1920" width={1080} height={1920}>
  <defs><Soft /><filter id="near" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="7" /></filter><Lg v id="wl" s={[[0, "#6a5a66"], [1, "#8a7470"]]} /><Lg id="cup2" s={[[0, "#5a7a78"], [1, "#3c5658"]]} /><Lg v id="fall" s={[[0, "#0c0618", 0], [1, "#0c0618", 0.75]]} /><Rg id="spot" s={[[0, "#fff0c8", 0.6], [0.5, "#ffd890", 0.22], [1, "#ffc870", 0]]} /><Rg id="vig" cx={0.52} cy={0.5} s={[[0, "#140a24", 0], [0.6, "#140a24", 0.04], [1, "#140a24", 0.5]]} /><Lg v id="beam" s={[[0, "#ffc890", 0]  , [0.25, "#ffc890", 0.3], [1, "#ffc890", 0]]} /></defs>
  {/* far: wall, window, lamp, mirror, calendar */}
  <rect width={1080} height={300} fill="url(#wl)" /><Tiles x0={0} x1={1080} y0={236} y1={1080} /><rect x={-10} y={214} width={1100} height={34} fill="#dcc9a4" {...O2} />{Array.from({length: 18}, (_, i) => <path key={i} d={`M${i * 62 + 10} 240l21 -18l21 18`} stroke="#a8583c" strokeWidth={6} fill="none" />)}
  <Window x={78} y={124} w={300} h={450} />
  <Mirror x={620} y={96} w={380} h={600}><Tiles x0={0} x1={380} y0={0} y1={640} w={100} h={50} c={["#7c9ea0", "#86a8a8", "#749698"]} /><rect x={34} y={120} width={140} height={600} fill="#7a5a44" stroke={K} strokeWidth={4} /><path d="M56 150h96v200h-96ZM56 380h96v200h-96Z" fill="#8c6a50" stroke="#4a3020" strokeWidth={4} /><circle cx={154} cy={370} r={9} fill="#e0b050" stroke={K} strokeWidth={3} /><Ink {...Sam} t={t} x={262} y={900} s={1.45} turn={-1.8} shadow={false} /></Mirror>
  <Calendar x={496} y={560} s={0.94} r={-2} year="2018" /><Bulb x={496} y={214} s={0.74} />
  <Plant x={130} y={664} s={0.78} /><Pump x={318} y={600} s={0.34} />
  <path d="M60 640L-60 1340H300L250 640ZM290 640L380 1340H560L400 640Z" fill="url(#beam)" opacity={0.5} />
  {/* back of the counter */}
  <rect x={-10} y={1030} width={1100} height={44} fill="#cfbb98" {...O2} /><path d="M0 1040H1080" stroke="white" strokeWidth={4} opacity={0.5} />
  {/* the person, behind the counter */}
  <Ink {...Sam} t={t} x={850} y={1610} s={2.25} turn={-0.3} tilt={-5} lean={-4} eye={[-9, 9]} emo={{wide: 1, open: 0.9, brow: 0.5, smile: -0.2}} hand={[90, -314]} hand2={[-66, -226]} shadow={false} prop={<g transform="rotate(14) scale(1.25)"><path d="M0 24V-58" stroke={K} strokeWidth={15} {...R} /><path d="M0 24V-58" stroke="#58a070" strokeWidth={7} {...R} /><rect x={-20} y={-66} width={16} height={34} rx={3} fill="#f6f2ee" stroke={K} strokeWidth={3.6} /><path d="M-18 -66q-10 -8 0 -14q8 -8 14 2" fill="white" stroke={K} strokeWidth={3} /><circle cy={2} r={12.5} fill={Sam.skin} stroke={K} strokeWidth={5} /><path d="M-9 -2h10M-9 5h10" stroke={K} strokeWidth={2.6} {...R} /></g>} />
  {/* the counter */}
  <Planks y0={1074} y1={1346} /><path d="M-10 1074H1090" stroke="#1a0a10" strokeWidth={16} opacity={0.4} /><rect x={-10} y={1346} width={1100} height={52} fill="#7a4a24" {...O} /><path d="M0 1356H1080" stroke="#e0aa6a" strokeWidth={5} opacity={0.8} />{[60, 210, 430, 760, 930].map((x) => <path key={x} d={`M${x} 1374q50 -10 110 2t90 0`} stroke="#4a2810" strokeWidth={3.6} fill="none" opacity={0.7} />)}
  {/* below: cupboards */}
  <rect x={-10} y={1398} width={1100} height={540} fill="#33494c" {...O} />{[-60, 300, 660, 1020].map((x) => <g key={x}><rect x={x + 16} y={1430} width={328} height={470} rx={8} fill="url(#cup2)" {...O} /><rect x={x + 56} y={1474} width={248} height={390} rx={6} fill="#4a6a6a" {...O2} /><path d={`M${x + 62} 1858V1480H${x + 298}`} stroke="#9ac0b8" strokeWidth={4} fill="none" opacity={0.5} /><path d={`M${x + 90} 1540q8 90 -2 260M${x + 150} 1500q-9 160 4 340M${x + 230} 1520q8 120 0 300`} stroke="#2c4648" strokeWidth={4} fill="none" opacity={0.6} /></g>)}
  <rect x={0} y={1398} width={1080} height={70} fill="url(#fall)" transform="matrix(1 0 0 -1 0 2866)" />
  {[272, 992].map((x) => <g key={x}><rect x={x} y={1560} width={20} height={110} rx={10} fill="#d8a84c" {...O2} /><path d={`M${x + 6} 1574v70`} stroke="#fff0c0" strokeWidth={4} {...R} /></g>)}
  <path d="M36 1478H252" stroke={K} strokeWidth={22} {...R} /><path d="M36 1476H252" stroke="#d8a84c" strokeWidth={11} {...R} /><Towel x={142} y={1470} w={176} h={300} />
  <Basketful x={850} y={1790} s={1.06} />
  {/* on the counter */}
  <Brushes x={112} y={1168} s={1.12} /><Jar x={1000} y={1196} s={1.05} />
  <circle cx={430} cy={980} r={520} fill="url(#spot)" />
  <Hero x={412} y={1214} />{Sheet}
  <Duck x={716} y={1262} s={0.92} /><Soap x={126} y={1318} s={0.92} /><Tube x={905} y={1306} s={0.72} r={-4} />
  {[[290, 1322, 9], [318, 1334, 6], [270, 1342, 5], [846, 1232, 7], [450, 1330, 6], [1020, 1262, 7]].map(([x, y, r], i) => <g key={i}><ellipse cx={x} cy={y} rx={r * 1.7} ry={r * 0.8} fill="#e8f6fa" opacity={0.75} stroke="#5a3418" strokeWidth={2.4} /></g>)}
  {/* light, then the near edge */}
  <rect width={1080} height={1920} fill="url(#vig)" />
  {Array.from({length: 26}, (_, i) => <circle key={i} cx={(i * 197) % 620 + 20} cy={(i * 271) % 800 + 200} r={2 + (i % 3)} fill="#ffe8b8" opacity={0.5} />)}
  <g filter="url(#near)"><Plant x={-14} y={2010} s={2.1} id="pl2" /></g>
</svg>;
const Still: React.FC = () => <AbsoluteFill><Bathroom t={1} /></AbsoluteFill>;
export const DetailTestComposition: React.FC = () => <Composition id="DetailTest" component={Still} width={1080} height={1920} fps={60} durationInFrames={120} />;
