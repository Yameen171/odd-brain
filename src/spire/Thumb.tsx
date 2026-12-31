// Thumbnail: the crown at sunset with the spike coming out, and the man who hid it
import {AbsoluteFill} from "remotion";
import {CREAM, INK, YELLOW, useFont} from "../kit";
import {CineDefs} from "../Cinema";
import {Actor, View} from "../eiffel/set";
import {Crown, NYC, RED} from "./set";
export const SpireThumb: React.FC = () => { useFont(); const L: View = {x: 0, y: 0, z: 1, fx: 960, fy: 540}; const T: React.FC<{x: number; y: number; s: number; c: string; r?: number; children: string}> = ({x, y, s, c, r = 0, children}) => <text x={x} y={y} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${r} ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><defs><linearGradient id="k-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0508a" /><stop offset="0.7" stopColor="#ffb87a" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#k-dusk)" /><NYC t={2} L={L} k="dusk" y={1150} clouds={5} /><circle cx={1500} cy={420} r={620} fill="url(#lamp)" /><g transform="translate(1540 1130)"><Crown s={0.92} spike={1} /></g>
    <Actor t={1.6} who="cVan" x={1010} y={1390} s={1.9} poses={[[0, {handN: [70, -372], look: [6, 0], mood: {smile: 0.9, brow: 0.5, lids: 0}}]]} />
    <path d="M1290 200Q1380 90 1470 150" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M1290 200Q1380 90 1470 150" fill="none" stroke={RED} strokeWidth={22} strokeLinecap="round" /><path d="M1500 170L1420 180L1470 106Z" fill={RED} stroke={INK} strokeWidth={7.4} strokeLinejoin="round" />
    <T x={50} y={230} s={190} c={CREAM} r={-4}>HE HID</T><T x={50} y={460} s={230} c={YELLOW} r={-4}>THIS</T><T x={60} y={650} s={150} c={CREAM} r={-4}>INSIDE</T></svg></AbsoluteFill>; };
