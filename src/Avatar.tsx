import {AbsoluteFill, Still} from "remotion";
import {CORAL, INK, PINK, PURPLE, TEAL, YELLOW} from "./kit";

// Profile picture: everything important stays inside the circle that TikTok and YouTube crop to.
const Shape: React.FC<{grow?: number; fill?: string}> = ({grow = 0, fill = PINK}) => (
  <g fill={fill} stroke={fill} strokeWidth={grow} strokeLinejoin="round"><ellipse cx={0} cy={20} rx={220} ry={150} /><circle cx={-150} cy={-30} r={92} /><circle cx={-70} cy={-100} r={98} /><circle cx={50} cy={-108} r={102} /><circle cx={148} cy={-40} r={94} /><circle cx={-168} cy={60} r={78} /><circle cx={168} cy={62} r={78} /></g>
);
export const Face: React.FC<{v: number}> = ({v}) => (
        <g transform="translate(0 26) rotate(-5) scale(1.24)">
          <g transform="translate(0 14)"><Shape grow={34} fill={INK} /></g><Shape grow={30} fill={INK} /><Shape />
          <path d="M0 -196Q-20 -150 4 -122M-158 -92Q-112 -88 -112 -52M-232 14Q-192 6 -180 40M152 -106Q108 -96 112 -56M232 4Q194 2 180 38M-78 -188Q-98 -158 -74 -134M92 -196Q74 -162 98 -140M-194 112Q-160 122 -148 96M194 114Q160 124 150 98" stroke="#e8708f" strokeWidth={16} fill="none" strokeLinecap="round" />
          {/* mismatched eyes make him odd, and still read when tiny */}
          <circle cx={-72} cy={-8} r={74} fill="white" stroke={INK} strokeWidth={15} /><circle cx={-58} cy={-2} r={37} fill={INK} /><circle cx={-44} cy={-17} r={13} fill="white" />
          {v === 1
            ? <path d="M42 8Q82 -32 122 8" stroke={INK} strokeWidth={20} fill="none" strokeLinecap="round" />
            : <g><circle cx={82} cy={4} r={47} fill="white" stroke={INK} strokeWidth={15} /><circle cx={76} cy={0} r={21} fill={INK} /><circle cx={84} cy={-8} r={7} fill="white" /></g>}
          <path d={v === 1 ? "M36 -52Q80 -78 122 -48" : "M46 -74Q86 -104 130 -80"} stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />
          {v === 2
            ? <g><path d="M-52 92H62Q58 158 4 158Q-48 158 -52 92Z" fill={INK} stroke={INK} strokeWidth={7.4} strokeLinejoin="round" /><path d="M-30 142Q4 112 40 142Q24 158 4 158Q-16 158 -30 142Z" fill={CORAL} /><rect x={-12} y={90} width={34} height={22} rx={5} fill="white" /></g>
            : <path d="M-46 98Q16 146 78 84M66 78L88 92" stroke={INK} strokeWidth={18} fill="none" strokeLinecap="round" />}
        </g>
);
const Avatar: React.FC<{v: number}> = ({v}) => {
  const [bg, ray] = [[YELLOW, "#ffd968"], [PURPLE, "#9d8df0"], [TEAL, "#74cfc3"]][v];
  return (
    <AbsoluteFill style={{background: bg}}>
      <svg viewBox="-400 -400 800 800" width="100%" height="100%">
        {Array.from({length: 12}, (_, i) => <path key={i} d="M0 0L-75 -640H75Z" fill={ray} transform={`rotate(${i * 30 + 8})`} />)}
        <Face v={v} />
      </svg>
    </AbsoluteFill>
  );
};
export const Avatars: React.FC = () => <>{[0, 1, 2].map((v) => <Still key={v} id={`Avatar${v + 1}`} component={Avatar} defaultProps={{v}} width={1600} height={1600} />)}</>;
