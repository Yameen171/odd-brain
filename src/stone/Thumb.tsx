// Thumbnail: two students, one stone, and a policeman's torch
import {AbsoluteFill} from "remotion";
import {CREAM, INK, YELLOW, useFont} from "../kit";
import {CineDefs} from "../Cinema";
import {Actor} from "../eiffel/set";
import {Beam, NAVE, NAVEL, Slab} from "./set";
export const StoneThumb: React.FC = () => { useFont(); const T: React.FC<{x: number; y: number; s: number; c: string; r?: number; children: string}> = ({x, y, s, c, r = 0, children}) => <text x={x} y={y} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${r} ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><rect width={1920} height={1080} fill="#2a2d66" />{[260, 960, 1660].map((x) => <g key={x} stroke={INK} strokeWidth={16} strokeLinejoin="round"><path d={`M${x - 250} 900V260Q${x - 230} 30 ${x} -90Q${x + 230} 30 ${x + 250} 260V900Z`} fill="#4f64b8" /><path d={`M${x} -90V900M${x - 246} 360H${x + 246}M${x - 246} 640H${x + 246}`} strokeWidth={6.8} /></g>)}{[-90, 610, 1310, 2010].map((x) => <path key={x} d={`M${x - 70} 940V-20H${x + 70}V940Z`} fill={NAVE} stroke={INK} strokeWidth={8.7} />)}{[-90, 610, 1310, 2010].map((x) => <path key={x} d={`M${x - 30} 930V-20`} stroke={NAVEL} strokeWidth={8.1} />)}<rect y={900} width={1920} height={200} fill="#23265a" stroke={INK} strokeWidth={8.7} />
    <Beam x={-60} y={300} r={24} o={0.9} w={520} />
    <Actor t={0.6} who="sIan" x={1040} y={1370} s={1.95} poses={[[0, {handN: [170, -330], handF: [150, -300], lean: 4, look: [-14, -4], mood: {wide: 1, brow: 1, smile: -0.4}}]]} /><Actor t={0.9} who="sKay" x={1690} y={1330} s={1.95} turn={[[0, -1]]} poses={[[0, {handN: [170, -330], handF: [150, -300], lean: 4, look: [12, -4], mood: {wide: 1, brow: 1, smile: -0.3}}]]} />
    <g transform="translate(1370 1030) scale(1.65)"><Slab /></g>
    <T x={50} y={230} s={160} c={CREAM} r={-4}>THE KING'S</T><T x={50} y={500} s={240} c={YELLOW} r={-4}>ROCK</T><T x={60} y={690} s={150} c={CREAM} r={-4}>IS GONE</T></svg></AbsoluteFill>; };
