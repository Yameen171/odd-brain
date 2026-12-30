import {CORAL, INK, YELLOW, useFont} from "../kit";
import {Actor} from "../eiffel/set";
import {Defs0} from "../eiffel/A";
import {Bridge, Cactus, Dunes, Mesas, RED, Txt} from "./set";
// Story 04 thumbnail, drawn at 1920x1080
export const LbridgeThumb: React.FC = () => {
  useFont(); const L = {x: 0, y: 0, z: 1, fx: 960, fy: 540}, edge = {filter: "drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"};
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><defs><linearGradient id="tb4" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f9fdc" /><stop offset="0.75" stopColor="#c4ecf5" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#tb4)" /><circle cx={330} cy={330} r={330} fill="#fff1b8" opacity={0.55} /><Mesas L={L} y={760} /><g transform="translate(1080 850) scale(1.42)"><Bridge t={1} mood="shock" look={-0.7} up={-0.2} lamps={false} /></g><Dunes y={960} /><Cactus x={1770} y={1040} s={0.95} />
    <g style={edge}><Actor t={4.4} who="mac" x={300} y={1560} s={2.15} shadow={false} poses={[[0, {look: [12, -2], tilt: -3, handN: [130, -330], handF: [-40, -250], mood: {smile: 1, open: 0.7, brow: 0.9, wide: 0.4}}]]} /></g>
    <g transform="translate(1180 640) rotate(-7)"><rect x={-330} y={-120} width={660} height={220} rx={26} fill={RED} stroke="white" strokeWidth={18} /><Txt y={52} size={186} fill="white">SOLD</Txt></g>
    <g transform="translate(1130 150) rotate(-2)"><rect x={-660} y={-112} width={1320} height={204} rx={46} fill={YELLOW} stroke={INK} strokeWidth={20} /><Txt y={42} size={138}>WRONG BRIDGE?</Txt></g><g transform="translate(1180 960)"><rect x={-360} y={-84} width={720} height={156} rx={40} fill={CORAL} stroke={INK} strokeWidth={16} /><Txt y={36} size={104} fill="white">$2,460,000</Txt></g>
  </svg>; };
