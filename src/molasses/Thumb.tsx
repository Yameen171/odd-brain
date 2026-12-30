import {CORAL, INK, YELLOW, useFont} from "../kit";
import {Actor} from "../eiffel/set";
import {Defs0} from "../eiffel/A";
import {NorthEnd, RED, Road, Txt, Wave} from "./set";
// Story 06 thumbnail, drawn at 1920x1080
export const MolThumb: React.FC = () => {
  useFont(); const L = {x: 0, y: 0, z: 1, fx: 960, fy: 540}, edge = {filter: "drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"};
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><defs><linearGradient id="tb6" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3fa0d8" /><stop offset="0.8" stopColor="#d8f1f2" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#tb6)" /><NorthEnd t={1} L={L} y={960} /><Road y={960} />
    <g style={edge}><Wave t={1.1} x={870} y={1010} h={880} /></g><g style={edge}><Actor t={4.4} who="cop" x={1480} y={1430} s={1.75} shadow={false} turn={[[0, 1]]} poses={[[0, {look: [-14, -8], tilt: 6, handN: [170, -440], handF: [-150, -470], mood: {wide: 1, open: 0.9, brow: 1}}]]} /></g>
    <g transform="translate(600 640) rotate(-4)"><rect x={-550} y={-120} width={1100} height={224} rx={46} fill={YELLOW} stroke={INK} strokeWidth={20} /><Txt y={50} size={142}>IT'S TREACLE</Txt></g><g transform="translate(300 850) rotate(-4)"><rect x={-230} y={-74} width={460} height={140} rx={36} fill={RED} stroke={INK} strokeWidth={16} /><Txt y={34} size={94} fill="white">JAN 1919</Txt></g><g transform="translate(1080 170) rotate(5)"><rect x={-245} y={-84} width={490} height={158} rx={40} fill={CORAL} stroke={INK} strokeWidth={18} /><Txt y={38} size={108} fill="white">35 MPH</Txt></g>
  </svg>; };
