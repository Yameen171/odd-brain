// Thumbnail for story 14: Henry waves from his tower with the wave of the century behind him
import {CREAM, INK, YELLOW} from "../kit";
import {Actor, Sky, cam} from "../eiffel/set";
import {ps} from "./A";
import {J, Reef, Swell, Tower2, Txt, Wet} from "./set";
export const EddyThumb: React.FC = () => <svg viewBox="0 0 1920 1080" style={{width: "100%", height: "100%", background: INK}}><defs><radialGradient id="lamp"><stop offset="0" stopColor="#ffe9a8" stopOpacity={0.95} /><stop offset="1" stopColor="#ffe9a8" stopOpacity={0} /></radialGradient></defs>
  <Sky t={3} L={cam(0, [[0, {x: 0, y: 0, z: 1}]])} k="storm" clouds={9} />
  <g transform="translate(1130 330) scale(1.55)"><path d="M-900 900Q-500 700 -330 330Q-200 40 70 0Q250 -10 300 130Q200 70 120 130Q40 200 100 340Q220 660 760 900Z" fill="#1f5c7e" {...J} strokeWidth={13} /><path d="M-300 380Q-170 90 80 44M-190 480Q-90 230 40 160M-60 600Q-40 440 20 340" stroke="#a9d3e6" strokeWidth={15} fill="none" strokeLinecap="round" />{[[-40, 6, 34], [40, -14, 42], [130, -14, 44], [216, 10, 40], [280, 70, 32], [310, 130, 22], [90, 120, 24]].map(([a, b, k], i) => <circle key={i} cx={a} cy={b} r={k} fill="#eaf5fb" {...J} strokeWidth={9} />)}</g>
  <g transform="translate(1480 1030) scale(1.12)"><Reef /><Tower2 t={1} /></g>
  <Swell t={1} y={1040} a={90} len={620} c="#133f5c" />
  <Wet t={1} />
  <g transform="translate(560 1420)"><Actor t={1} who="henhat" x={0} y={0} s={1.75} shadow={false} poses={ps([0, [220, -480], [8, -4], {smile: 1, open: 0.7, brow: 0.8}, [-200, -460]])} /></g>
  <g transform="rotate(-4 560 170)">{[["HE WISHED", 170, CREAM], ["FOR THIS", 330, YELLOW]].map(([a, y, c]) => <g key={a as string}><g stroke={INK} strokeWidth={34} strokeLinejoin="round"><Txt x={600} y={y as number} size={170} fill={INK}>{a as string}</Txt></g><Txt x={600} y={y as number} size={170} fill={c as string}>{a as string}</Txt></g>)}</g></svg>;
