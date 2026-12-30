import {CORAL, INK, YELLOW, useFont} from "../kit";
import {Actor} from "../eiffel/set";
import {Defs0} from "../eiffel/A";
import {Duomo, Hills, Lawn, RED, Tower, Txt} from "./set";
// Story 05 thumbnail, drawn at 1920x1080
export const PisaThumb: React.FC = () => {
  useFont(); const L = {x: 0, y: 0, z: 1, fx: 960, fy: 540}, edge = {filter: "drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"};
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><defs><linearGradient id="tb5" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ff7a5c" /><stop offset="0.8" stopColor="#ffd98a" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#tb5)" /><Hills L={L} y={820} /><Duomo L={L} x={-30} y={960} /><Lawn y={960} />
    <g style={edge}><g transform="translate(1110 1010) scale(1.32)"><Tower t={1} lean={15} bend={0} mood="shock" look={-0.8} up={0.1} flag={false} /></g></g>
    <g style={edge}><Actor t={4.4} who="eng1" x={760} y={1500} s={1.75} shadow={false} poses={[[0, {look: [12, -6], tilt: -4, handN: [170, -470], handF: [110, -420], mood: {wide: 1, open: 0.8, brow: 1}}]]} /></g>
    <g transform="translate(560 170) rotate(-3)"><rect x={-500} y={-120} width={1000} height={224} rx={46} fill={YELLOW} stroke={INK} strokeWidth={20} /><Txt y={50} size={160}>THEY DID IT</Txt></g><g transform="translate(330 400) rotate(-3)"><rect x={-265} y={-74} width={530} height={140} rx={36} fill={RED} stroke={INK} strokeWidth={16} /><Txt y={34} size={94} fill="white">SEPT 1995</Txt></g><path d="M1620 330Q1800 430 1780 640M1734 590L1782 648L1822 584" stroke={INK} strokeWidth={54} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M1620 330Q1800 430 1780 640M1734 590L1782 648L1822 584" stroke={CORAL} strokeWidth={28} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </svg>; };
