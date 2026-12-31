// Thumbnail for story 14: Henry waves in front of the biggest wave of his life
import {AbsoluteFill} from "remotion";
import {CREAM, INK, YELLOW, useFont} from "../kit";
import {CineDefs} from "../Cinema";
import {Actor} from "../eiffel/set";
import {Cloud} from "../Cinema";
import {J, Reef, Swell, Tower2, Wet} from "./set";
export const EddyThumb: React.FC = () => { useFont(); const T: React.FC<{x: number; y: number; s: number; c: string; children: string}> = ({x, y, s, c, children}) => <text x={x} y={y} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-4 ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><defs><linearGradient id="k-th" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4a4f9e" /><stop offset="0.8" stopColor="#8fb4d6" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#k-th)" />{[[1700, 220, 1.1], [900, 150, 1], [200, 640, 1]].map(([x, y, s]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}><Cloud seed={`t${x}`} x={0} y={0} s={1} body="#5f66b0" mid="#747cc6" lit="#9aa4dc" /></g>)}
    <g transform="translate(1050 470) scale(1.45)"><path d="M-900 900Q-500 700 -330 330Q-200 40 70 0Q250 -10 300 130Q200 70 120 130Q40 200 100 340Q220 660 760 900Z" fill="#1f6f92" {...J} strokeWidth={8.1} /><path d="M-300 380Q-170 90 80 44M-190 480Q-90 230 40 160M-60 600Q-40 440 20 340" stroke="#a9d3e6" strokeWidth={17} fill="none" strokeLinecap="round" />{[[-40, 6, 34], [40, -14, 42], [130, -14, 44], [216, 10, 40], [280, 70, 32], [310, 130, 22], [90, 120, 24]].map(([a, b, k], i) => <circle key={i} cx={a} cy={b} r={k} fill="#eaf5fb" {...J} strokeWidth={5.6} />)}</g>
    <g transform="translate(1530 960) scale(1.04)"><Reef /><Tower2 t={1} /></g><Swell t={1} y={1040} a={70} len={620} c="#17506e" /><Wet t={1} o={0.4} />
    <Actor t={1.6} who="henhat" x={620} y={1590} s={1.75} shadow={false} poses={[[0, {handN: [240, -470], handF: [-210, -450], look: [8, -4], mood: {smile: 1, open: 0.7, brow: 0.8}}]]} />
    <T x={50} y={215} s={176} c={CREAM}>HE WISHED</T><T x={50} y={410} s={196} c={YELLOW}>FOR THIS</T></svg></AbsoluteFill>; };
