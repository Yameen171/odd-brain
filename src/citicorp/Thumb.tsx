import {CORAL, INK, Txt, YELLOW, useFont} from "../kit";
import {Actor, Sky} from "../eiffel/set";
import {Defs0} from "../eiffel/A";
import {Arc, ArcDefs, Church, Citi, Skyline, Wind} from "./set";
// Story 02 thumbnail, drawn at 1920x1080
export const CitiThumb: React.FC = () => {
  useFont();
  const L = {x: 0, y: 0, z: 1, fx: 960, fy: 640};
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><ArcDefs /><defs><linearGradient id="k-storm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#231d5c" /><stop offset="0.6" stopColor="#6a4aa8" /><stop offset="1" stopColor="#c2608f" /></linearGradient><radialGradient id="tg2"><stop offset="0" stopColor="#ffd79a" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ff9a7d" stopOpacity={0.4} /><stop offset="1" stopColor="#ff9a7d" stopOpacity={0} /></radialGradient></defs>
    <Sky t={3} L={L} k="storm" /><Skyline t={3} L={L} k="night" /><circle cx={1250} cy={520} r={820} fill="url(#tg2)" /><Wind t={2.3} x={860} y={250} r={6} n={3} len={420} o={0.95} />
    <path d="M-20 985H1940V1100H-20Z" fill="#2b2458" stroke={INK} strokeWidth={7.4} />
    <g transform="translate(1130 1000) scale(0.54)"><g style={{filter: "drop-shadow(0 0 0 white) drop-shadow(13px 0 0 white) drop-shadow(-13px 0 0 white) drop-shadow(0 -13px 0 white)"}}><Citi t={3} night={0} lit={0.7} lean={430} /></g>{[[-60, -640], [330, -930]].map(([x, y], i) => <Arc key={i} t={3 + i} x={x} y={y} s={1.1} />)}</g><g transform="translate(1130 1004) scale(0.72)"><Church t={3} /></g>
    <g transform="translate(1610 690) rotate(7)"><rect x={-300} y={-215} width={600} height={400} rx={46} fill={CORAL} stroke={INK} strokeWidth={20} /><Txt y={-52} size={128}>WILL IT</Txt><Txt y={124} size={190} fill={YELLOW}>FALL?</Txt></g>
    <g style={{filter: "drop-shadow(0 0 0 white) drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"}}><Actor t={4.4} who="engineer" x={400} y={1610} s={2.3} shadow={false} poses={[[0, {look: [13, -8], tilt: -8, lean: -3, handN: [104, -400], handF: [-70, -420], mood: {smile: -1, open: 0.7, wide: 1, brow: 1}}]]} /></g>
  </svg>; };
