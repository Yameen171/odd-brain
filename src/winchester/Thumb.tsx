import {CORAL, INK, YELLOW, useFont} from "../kit";
import {Actor} from "../eiffel/set";
import {Defs0} from "../eiffel/A";
import {Door, RED, Txt} from "./set";
// Story 07 thumbnail, drawn at 1920x1080: the door with nothing behind it
export const WinThumb: React.FC = () => { useFont(); const edge = {filter: "drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"};
  return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><defs><linearGradient id="tb7" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#38b0ea" /><stop offset="1" stopColor="#d8f6ff" /></linearGradient></defs><rect width={1920} height={1080} fill="url(#tb7)" />
    {[[250, 210, 1], [860, 130, 0.7]].map(([x, y, s]) => <path key={x} transform={`translate(${x} ${y}) scale(${s})`} d="M-190 50Q-230 -30 -130 -50Q-90 -150 20 -110Q120 -150 150 -40Q230 -20 190 50Z" fill="white" />)}
    <g stroke={INK} strokeWidth={8.1} strokeLinejoin="round"><path d="M1000 1200V-60H2000V1200Z" fill="#f7e3b0" />{Array.from({length: 18}, (_, q) => <path key={q} d={`M1006 ${1060 - q * 66}H1914`} stroke="#d9b873" strokeWidth={7} />)}<path d="M-20 1200V1010Q300 960 620 1016T1000 1000V1200Z" fill="#6fb85a" />{[90, 330, 560, 810].map((x, q) => <circle key={x} cx={x} cy={1020 + (q % 2) * 20} r={50} fill={q % 2 ? "#4f9a4a" : "#5fae52"} />)}</g>
    <g transform="translate(1540 760)"><Door id="tdoor" w={400} h={680} open={0.95} bg="#3a1f4a" /></g>
    <path d="M1130 760V960M1080 900L1130 975L1180 900" stroke={RED} strokeWidth={34} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <g style={edge}><Actor t={4.4} who="tec" x={1370} y={870} s={1.28} shadow={false} r={-14} turn={[[0, -1]]} poses={[[0, {look: [8, 18], tilt: 8, handN: [230, -250], handF: [-170, -480], mood: {wide: 1, open: 1, brow: 1}}]]} /></g>
    <g transform="translate(520 460) rotate(-4)"><rect x={-450} y={-160} width={900} height={300} rx={46} fill={YELLOW} stroke={INK} strokeWidth={20} /><Txt y={-24} size={124}>DON'T OPEN</Txt><Txt y={100} size={124}>THIS DOOR</Txt></g><g transform="translate(400 740) rotate(-4)"><rect x={-300} y={-76} width={600} height={146} rx={36} fill={CORAL} stroke={INK} strokeWidth={16} /><Txt y={34} size={78} fill="white">2,000 DOORS</Txt></g>
  </svg>; };
