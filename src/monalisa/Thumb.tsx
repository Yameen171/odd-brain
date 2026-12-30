import {CORAL, INK, Txt, YELLOW, useFont} from "../kit";
import {Actor} from "../eiffel/set";
import {Defs0} from "../eiffel/A";
import {Gap, Mona, Salon} from "./set";
// Story 03 thumbnail, drawn at 1920x1080
export const MonaThumb: React.FC = () => {
  useFont(); const edge = {filter: "drop-shadow(0 0 0 white) drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"};
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><defs><radialGradient id="tg3"><stop offset="0" stopColor="#ffe2a6" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ff9a7d" stopOpacity={0.35} /><stop offset="1" stopColor="#ff9a7d" stopOpacity={0} /></radialGradient></defs>
    <Salon t={1} L={{x: 480, y: -20, z: 1.3, fx: 960, fy: 640}} d={1} gap={false} c="#b03a4e" /><circle cx={420} cy={400} r={620} fill="url(#tg3)" /><g transform="translate(390 415) scale(1.75)"><Gap /></g>
    <g style={edge}><Actor t={4.4} who="thief" x={1010} y={1640} s={2.3} shadow={false} poses={[[0, {look: [-12, -2], tilt: 4, lean: 3, handN: [150, -300], handF: [120, -270], mood: {smile: 0.9, brow: 0.7, wide: 0.5}}]]} held={<g transform="translate(66 -26)"><Mona t={1} s={1.18} look={-1} shock={1} r={7} /></g>} /></g>
    <g transform="translate(430 868) rotate(-3)"><rect x={-410} y={-180} width={820} height={350} rx={46} fill={CORAL} stroke={INK} strokeWidth={20} /><Txt y={-34} size={112}>HE JUST</Txt><Txt y={118} size={112} fill={YELLOW}>WALKED OUT</Txt></g>
  </svg>; };
