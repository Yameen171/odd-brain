import {CORAL, INK, Txt, useFont} from "../kit";
import {Notes, Tower} from "../Eiffel";
import {Actor, Sky} from "./set";
import {Defs0} from "./A";
import {Paris} from "./B";
import {Bill} from "./set";
export const StoryDefs: React.FC = () => <defs><linearGradient id="k-dusk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4b4f9e" /><stop offset="0.45" stopColor="#d9738a" /><stop offset="0.85" stopColor="#ffc07a" /></linearGradient><radialGradient id="tg"><stop offset="0" stopColor="#fff1c9" stopOpacity={0.95} /><stop offset="0.5" stopColor="#ffd79a" stopOpacity={0.45} /><stop offset="1" stopColor="#ffd79a" stopOpacity={0} /></radialGradient></defs>;
// Story 01 thumbnail, drawn at 1920x1080
export const EiffelThumb: React.FC = () => {
  useFont();
  const L = {x: 0, y: 0, z: 1, fx: 960, fy: 540}; return <svg viewBox="0 0 1920 1080" width={1920} height={1080}><Defs0 /><StoryDefs />
  <Sky t={3} L={L} k="dusk" sun={[1330, 560]} /><Paris L={L} k={0} />{Array.from({length: 14}, (_, i) => <path key={i} d="M0 0L-120 -1700H120Z" fill="#fff1c9" opacity={0.17} transform={`translate(1330 560) rotate(${i * 25.7 + 6})`} />)}<circle cx={1330} cy={520} r={760} fill="url(#tg)" />
  <g transform="translate(1330 1120) scale(1.06)"><Tower lit="#ffb25e" dark="#8a4a3c" /></g>
  <g transform="translate(1420 560) rotate(12) scale(1.12)"><path d="M-262 0Q-300 -170 -108 -170" stroke={INK} strokeWidth={15} fill="none" /><path d="M-330 0L-250 -120H400V120H-250Z" fill={CORAL} stroke={INK} strokeWidth={20} strokeLinejoin="round" /><circle cx={-262} r={22} fill="white" stroke={INK} strokeWidth={8.1} /><Txt x={68} y={62} size={176}>SOLD?</Txt></g>
  {([[960, 190, -24, 0.9], [1120, 860, 18, 1.15], [1730, 250, 20, 0.95], [1800, 850, -14, 1], [90, 260, 16, 0.8], [980, 520, 30, 0.7]] as const).map(([x, y, r, k], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><Bill /></g>)}
  <g style={{filter: "drop-shadow(0 0 0 white) drop-shadow(12px 0 0 white) drop-shadow(-12px 0 0 white) drop-shadow(0 -12px 0 white)"}}><Actor t={3} who="count" x={520} y={1560} s={2.25} shadow={false} poses={[[0, {look: [10, 5], tilt: -5, lean: 3, handN: [124, -330], mood: {smile: 1, lids: 0.35, brow: 0.9}}]]} held={Notes} /></g>
  </svg>; };
