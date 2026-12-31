// Thumbnail for story 15: the diver holds up a rock with a machine inside it
import {AbsoluteFill} from "remotion";
import {CREAM, INK, YELLOW, useFont} from "../kit";
import {CineDefs} from "../Cinema";
import {Actor, cam} from "../eiffel/set";
import {Bubbles, Lump, Wreck, pts} from "./set";
export const AntikThumb: React.FC = () => { useFont(); const T: React.FC<{x: number; y: number; s: number; c: string; children: string}> = ({x, y, s, c, children}) => <text x={x} y={y} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(-4 ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><Wreck t={2} L={cam(2, [[0, {x: 0, y: 0, z: 1.1}]])} dark={0.05} />
    <g transform="translate(1290 560)">{pts(16).map((i) => <path key={i} d="M0 0L-60 -1300H60Z" fill={YELLOW} opacity={0.13} transform={`rotate(${i * 22.5 + 6})`} />)}<circle r={560} fill="url(#lamp)" /></g>
    <Actor t={1.6} who="dDive" x={520} y={1330} s={1.75} shadow={false} poses={[[0, {handN: [330, -430], handF: [260, -300], look: [12, 0], mood: {}}]]} /><Bubbles t={2} x={560} y={330} n={7} />
    <g transform="translate(1330 640)"><Lump s={1.75} open={1.15} glow={1} id="th" /></g>
    <T x={690} y={200} s={132} c={CREAM}>2,000 YEARS OLD</T><T x={70} y={1010} s={170} c={YELLOW}>A COMPUTER?</T></svg></AbsoluteFill>; };
