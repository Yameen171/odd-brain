// Thumbnail: Emily, one live rooster, and the bridge
import {AbsoluteFill} from "remotion";
import {CREAM, INK, YELLOW, useFont} from "../kit";
import {CineDefs} from "../Cinema";
import {Actor} from "../eiffel/set";
import {BB, RIVER, RIVL, Rooster} from "./set";
export const RoebThumb: React.FC = () => { useFont(); const T: React.FC<{x: number; y: number; s: number; c: string; r?: number; children: string}> = ({x, y, s, c, r = 0, children}) => <text x={x} y={y} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${r} ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><defs><linearGradient id="k-roe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#c0508a" /><stop offset="0.7" stopColor="#ffb87a" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#k-roe)" /><circle cx={1290} cy={420} r={330} fill="#ffe3a0" /><rect y={800} width={1920} height={300} fill={RIVER} /><path d="M0 800H1920" stroke={RIVL} strokeWidth={8.7} />
    <g transform="translate(760 790) scale(1.15)"><BB t={0.6} deep={230} /></g>
    <g transform="translate(1130 1600)"><Actor t={0.6} who="rEmH" x={0} y={0} s={2.3} poses={[[0, {handN: [170, -300], handF: [130, -310], look: [10, 0], mood: {smile: 0.9, brow: -0.3}}]]} /></g><g transform="translate(1610 960)"><Rooster t={0.3} s={2.05} m={-1} crow={1} /></g>
    <T x={60} y={235} s={190} c={CREAM} r={-4}>HIS JOB.</T><T x={60} y={470} s={190} c={YELLOW} r={-4}>HER</T><T x={60} y={675} s={190} c={YELLOW} r={-4}>BRIDGE.</T></svg></AbsoluteFill>; };
