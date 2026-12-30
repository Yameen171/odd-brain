// Thumbnail: the ship going down on a sunny day, and one man who has just noticed
import {INK, YELLOW} from "../kit";
import {CineDefs, Deep} from "../Cinema";
import {Actor, Sky} from "../eiffel/set";
import {Bubbles, J, RED, Sea2, Ship, Stockholm} from "./set";
import {AbsoluteFill} from "remotion";
import {useFont} from "../kit";
const L = {x: 0, y: 0, z: 1, fx: 960, fy: 640};
export const VasaThumb: React.FC = () => { useFont(); const T: React.FC<{x: number; y: number; s: number; c: string; r?: number; a?: "start" | "middle"; children: string}> = ({x, y, s, c, r = 0, a = "start", children}) => <text x={x} y={y} textAnchor={a} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${r} ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><defs><linearGradient id="k-day" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#58b4e8" /><stop offset="0.6" stopColor="#d6f1ff" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#k-day)" /><Sky t={3} L={L} k="day" sun={[1700, 130]} clouds={4} /><Stockholm L={L} y={560} /><Deep {...L} d={1}><g transform="translate(760 900) rotate(-17) scale(1.02)"><Ship t={2} ports={1} sails={1} /></g><Sea2 t={2} y={800} amp={22} o={0.9} /><Bubbles t={1.4} x={620} y={930} n={12} s={2.2} h={150} /><Actor t={1.2} who="adm" x={1560} y={1240} s={1.75} turn={[[0, -1]]} poses={[[0, {handN: [250, -330], handF: [-170, -470], look: [14, 4], mood: {wide: 1, brow: 1, open: 1}}]]} /></Deep><g {...J}><path d="M-20 -20H1940V-20Z" /></g><T x={60} y={1010} s={210} c={YELLOW} r={-3}>20 MINUTES</T><rect x={8} y={8} width={1904} height={1064} fill="none" stroke={RED} strokeWidth={0} /></svg></AbsoluteFill>; };
