// Thumbnail: a road twisted like a ribbon, a little green car, and one very worried dog
import {AbsoluteFill} from "remotion";
import {CREAM, INK, YELLOW, useFont} from "../kit";
import {CineDefs} from "../Cinema";
import {Back, OnRoad, RED, RoadView, Tubby} from "./set";
const L = {x: 0, y: 0, z: 1, fx: 960, fy: 640};
export const TacomaThumb: React.FC = () => { useFont(); const t = 0.6, T: React.FC<{x: number; y: number; s: number; c: string; r?: number; children: string}> = ({x, y, s, c, r = 0, children}) => <text x={x} y={y} fontFamily="Poppins" fontWeight={900} fontSize={s} fill={c} stroke={INK} strokeWidth={s * 0.2} paintOrder="stroke" strokeLinejoin="round" transform={`rotate(${r} ${x} ${y})`}>{children}</text>;
  return <AbsoluteFill><svg viewBox="0 0 1920 1080" width="100%" height="100%"><CineDefs /><defs><linearGradient id="k-storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2b3a80" /><stop offset="0.55" stopColor="#b7a6dc" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#k-storm)" />
    <g transform="translate(300 40)"><RoadView t={t} amp={170} tw={38} L={L} crack={1}><OnRoad z={0.062} t={t} amp={170} tw={38} m={0.08} s={2.15}><Back t={t} id="thb"><rect x={-100} y={-340} width={200} height={170} fill="#dff3fa" /><g transform="translate(-10 -166) scale(0.6)"><Tubby t={t} mood="scared" /></g></Back></OnRoad></RoadView></g>
    <T x={60} y={250} s={200} c={CREAM} r={-4}>IT WAS</T><T x={60} y={470} s={250} c={YELLOW} r={-4}>WINDY</T><g fill="none" strokeLinecap="round" strokeLinejoin="round">{[[INK, 50], [RED, 27]].map(([c, w]) => <path key={String(c)} d="M430 560Q520 760 790 760M790 760L716 700M790 760L712 818" stroke={String(c)} strokeWidth={Number(w)} />)}</g></svg></AbsoluteFill>; };
