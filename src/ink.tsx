import {useId} from "react";
import {P, ik} from "./kit";
import {RND} from "./parts";

// The simple look: dot eyes, thin even lines, one hard shadow, light from the left. Same size as Person (feet at y, head centre 372 above).
// turn: 0 faces us, 1 side on to the right, 1.8 the back of the head (negative: to the left). It can be animated, so heads really turn.
const N = "#14122b", LW = 5.5;
const HEAD = "M-66 -8C-68 -52 -40 -78 0 -78C40 -78 68 -52 66 -8C65 40 38 72 0 72C-38 72 -65 40 -66 -8Z";
export type Cut = "side" | "crop" | "curl" | "long" | "bun" | "bald" | "swept";
export type Emo = {smile?: number; open?: number; brow?: number; angry?: number; lids?: number; wide?: number};
export type InkProps = {t: number; x: number; y: number; s?: number; m?: 1 | -1; turn?: number; tilt?: number; lean?: number; eye?: P; emo?: Emo; hand?: P; hand2?: P; prop?: React.ReactNode; prop2?: React.ReactNode; skin?: string; hair?: string; cut?: Cut; c?: string; legs?: string; wear?: "suit" | "shirt" | "tee" | "coat" | "dress" | "army"; tie?: string; hat?: React.ReactNode | ((turn: number) => React.ReactNode); beard?: boolean; stubble?: boolean; specs?: boolean; sweat?: number; seed?: number; sit?: boolean; shadow?: boolean};
const HAIR: Record<Cut, [string, string]> = {
  side: ["M-72 34C-82 -10 -78 -62 -40 -84C-10 -100 44 -98 66 -66C80 -44 78 0 72 34C40 60 -40 60 -72 34Z", "M-78 -14C-66 -22 -58 -34 -52 -48C-20 -28 30 -26 62 -44C66 -30 70 -20 80 -14V140H-78Z"],
  swept: ["M-70 34C-84 -8 -82 -58 -46 -82C-40 -98 -8 -104 8 -96C30 -108 62 -92 66 -70C84 -50 78 0 72 34C40 60 -40 60 -70 34Z", "M-78 -8C-66 -18 -60 -28 -56 -40C-34 -52 -10 -54 8 -44C24 -36 44 -36 60 -46C64 -30 70 -18 80 -10V140H-78Z"],
  crop: ["M-69 20C-78 -20 -70 -84 0 -84C70 -84 78 -20 69 20C40 50 -40 50 -69 20Z", "M-78 -6C-62 -16 -58 -30 -56 -44C-30 -54 30 -54 56 -44C58 -30 62 -16 78 -6V140H-78Z"],
  curl: ["M-70 30C-90 20 -92 -10 -80 -24C-92 -46 -74 -72 -54 -72C-46 -96 -14 -100 0 -88C18 -102 46 -92 52 -74C76 -74 90 -46 80 -26C94 -8 90 22 70 30C40 56 -40 56 -70 30Z", "M-78 -10C-66 -16 -62 -30 -48 -34C-36 -48 -22 -36 -12 -42C0 -50 14 -36 24 -42C38 -48 44 -34 54 -32C64 -26 66 -14 80 -10V140H-78Z"],
  long: ["M-72 110C-92 60 -86 -60 -44 -82C-14 -98 30 -98 52 -78C90 -52 92 60 72 110C50 124 -50 124 -72 110Z", "M-52 40C-60 -8 -54 -40 -10 -52C20 -44 52 -40 54 0C56 30 52 60 46 140H-46C-50 100 -48 70 -52 40Z"],
  bun: ["M-68 26C-80 -14 -72 -84 0 -86C72 -84 80 -14 68 26C40 52 -40 52 -68 26Z", "M-78 4C-60 -10 -56 -36 -10 -52C34 -44 58 -20 78 4V140H-78Z"],
  bald: ["M-69 36C-76 10 -72 -10 -64 -20C-40 -8 40 -8 64 -20C72 -10 76 10 69 36C50 50 -50 50 -69 36Z", "M-56 -60C-58 -20 -56 0 -58 20V140H58V20C56 0 58 -20 56 -60Z"],
};
const Skull: React.FC<InkProps> = ({t, turn = 0, eye = [0, 0], emo = {}, skin = "#f2c79c", hair = "#221f35", cut = "side", hat, beard, stubble, specs, sweat = 0, seed = 0}) => {
  const id = useId().replace(/:/g, ""), {smile = 0, open = 0, brow = 0, angry = 0, lids = 0, wide = 0} = emo, a = Math.min(1.8, Math.abs(turn)), d = turn < 0 ? -1 : 1, sx = 1 - 0.3 * Math.min(1, a), fx = d * (a <= 1 ? 50 * a : 50 + (a - 1) * 130), cx = fx + d * Math.min(1, a) * 8, g = 24 * (1 - 0.42 * Math.min(1, a));
  const bl = (t + 0.7 + seed * 1.3) % 3.7 < 0.11 ? 0.1 : 1, [H, W] = HAIR[cut], win = `translate(${fx} 0) scale(${sx * (turn < 0 && cut !== "long" ? 1 : 1)} 1)`, eh = 10.5 * (1 + wide * 0.35) * (1 - lids * 0.62) * bl;
  return <g><defs><clipPath id={`${id}h`}><path d={HEAD} /></clipPath><clipPath id={`${id}r`}><path d={H} /></clipPath><mask id={`${id}m`} maskUnits="userSpaceOnUse" x={-160} y={-160} width={320} height={340}><rect x={-160} y={-160} width={320} height={340} fill="white" /><path d={W} fill="black" transform={win} /></mask></defs>
    {cut === "bun" && <g><circle cx={-fx * 0.75} cy={-92 + Math.min(1, a) * 26} r={31} fill={hair} stroke={N} strokeWidth={LW} /><path d={`M${-fx * 0.75 - 16} ${-104 + Math.min(1, a) * 26}q14 -12 30 -2`} stroke="white" opacity={0.25} strokeWidth={5} fill="none" {...RND} /></g>}
    {cut === "long" && <g><path d={H} fill={hair} stroke={N} strokeWidth={LW} {...RND} /></g>}
    <path d={HEAD} fill={skin} stroke={N} strokeWidth={LW} />
    <g clipPath={`url(#${id}h)`}>
      <path d="M26 -84C62 -40 62 30 14 78H90V-84Z" fill="#2a1440" opacity={0.17} />
      {(beard || stubble) && <path d="M-46 22C-30 14 -22 22 0 20C22 22 30 14 46 22C60 10 66 0 80 -10V90H-80V-10C-66 0 -60 10 -46 22Z" fill={beard ? hair : "#2a1440"} opacity={beard ? 1 : 0.13} transform={win} />}
      <g transform={`translate(${cx + eye[0] * 0.8} ${2 + eye[1] * 0.8})`}>
        {[-1, 1].map((q) => a > 0.62 && q === d ? null : <g key={q} transform={`translate(${q * g} 0)`}><ellipse rx={6.4 * (1 + wide * 0.2)} ry={eh} cy={lids * 3} fill={N} />{wide > 0.5 && <circle cx={2} cy={-4} r={2.2} fill="white" />}{lids > 0.25 && <path d={`M-12 ${-eh * 0.6 + lids * 3}H12`} stroke={N} strokeWidth={4.6} {...RND} />}{(Math.abs(brow) > 0.12 || angry > 0.12) && <path d={`M${-11} ${-25 - brow * 8 + (angry > 0 ? -q * -5 * angry : -q * 3.5 * brow) * -1}L${11} ${-25 - brow * 8 + (angry > 0 ? -q * 5 * angry : q * 3.5 * brow)}`} stroke={N} strokeWidth={5} {...RND} />}</g>)}
        {specs && <g fill="#e8f4ff" fillOpacity={0.3} stroke={N} strokeWidth={4}>{[-1, 1].map((q) => <circle key={q} cx={q * g} r={18} />)}<path d={`M${-g + 18} 0H${g - 18}M${-g - 18} -2H-90M${g + 18} -2H90`} /></g>}
        <g transform={`translate(${-eye[0] * 0.2} 33) scale(${1 - 0.25 * Math.min(1, a)} 1)`}>{open > 0.08 ? <g><path d={`M-17 ${-smile * 5}Q0 ${smile * 4 - 3} 17 ${-smile * 5}Q${17 + open * 3} ${8 + open * 13} 0 ${7 + open * 17}Q${-17 - open * 3} ${8 + open * 13} -17 ${-smile * 5}Z`} fill={beard ? "#5a1a2a" : "#4a1228"} stroke={N} strokeWidth={4.6} {...RND} /><path d={`M-12 ${-smile * 3 + 2}Q0 ${smile * 4} 12 ${-smile * 3 + 2}L10 ${5 + open * 3}H-10Z`} fill="white" /></g> : <path d={`M-15 ${-smile * 5}Q0 ${smile * 11} 15 ${-smile * 5}`} stroke={beard ? "#f2c79c" : N} strokeWidth={5} fill="none" {...RND} />}</g>
      </g>
    </g>
    <g mask={`url(#${id}m)`}>{cut !== "long" && <path d={H} fill={hair} stroke={N} strokeWidth={LW} {...RND} />}{cut === "long" && <path d={H} fill={hair} />}<g clipPath={`url(#${id}r)`}><path d="M30 -110C74 -50 70 40 40 130H110V-110Z" fill="#05030f" opacity={0.28} /><path d="M-58 -34C-54 -58 -40 -72 -16 -78" stroke="white" strokeWidth={7} opacity={0.2} fill="none" {...RND} /></g></g>
    <g clipPath={`url(#${id}r)`}><path d={W} transform={win} fill="none" stroke={N} strokeWidth={LW} vectorEffect="non-scaling-stroke" {...RND} /></g>
    {sweat > 0 && [0, 1].map((i) => { const u = (t * 0.55 + i * 0.5) % 1; return <path key={i} d="M0 -12Q10 4 0 9T0 -12Z" fill="#9ad8f5" stroke={N} strokeWidth={3} opacity={Math.min(1, (1 - u) * 3) * sweat} transform={`translate(${-d * 30 + i * d * 12 + fx * 0.5} ${-38 + u * 62})`} />; })}
    {hat && <g transform={`translate(${fx * 0.06} -58) scale(0.86 0.8)`}>{typeof hat === "function" ? hat(turn) : hat}</g>}
  </g>;
};
const Arm: React.FC<{a: P; h: P; b: 1 | -1; c: string; skin: string}> = ({a, h, b, c, skin}) => { const e = ik(a, h, 74, 74, b), L = Math.hypot(h[0] - e[0], h[1] - e[1]) || 1, q: P = [h[0] - ((h[0] - e[0]) / L) * 13, h[1] - ((h[1] - e[1]) / L) * 13], d = `M${a[0]} ${a[1]}Q${e[0] * 1.24 - (a[0] + h[0]) * 0.12} ${e[1] * 1.24 - (a[1] + h[1]) * 0.12} ${q[0]} ${q[1]}`; return <g fill="none" {...RND}><circle cx={h[0]} cy={h[1]} r={12.5} fill={skin} stroke={N} strokeWidth={LW} /><path d={d} stroke={N} strokeWidth={26} /><path d={d} stroke={c} strokeWidth={15.5} /><path d={d} stroke="#2a1440" strokeWidth={5} opacity={0.2} transform="translate(4 3)" /></g>; };
export const Ink: React.FC<InkProps> = (p) => {
  const {t, x, y, s = 1, m = 1, turn = 0, tilt = 0, lean = 0, hand = [52, -168], hand2 = [-52, -168], prop, prop2, skin = "#f2c79c", c = "#2f3a66", legs = "#23223c", wear = "suit", tie = "#d8483c", seed = 0, sit, shadow = true} = p, id = useId().replace(/:/g, "");
  const b = Math.sin(t * 2.1 + seed * 2) * 2.4, a = Math.min(1, Math.abs(turn)), d = turn < 0 ? -1 : 1, bx = 1 - a * 0.16, o = d * a * 26, back = Math.abs(turn) > 1.35;
  const B = `M-32 ${-298 + b}C-52 ${-284 + b} -60 -200 -60 -134Q-60 -104 -34 -102H34Q60 -104 60 -134C60 -200 52 ${-284 + b} 32 ${-298 + b}Q0 ${-312 + b} -32 ${-298 + b}Z`, long = wear === "dress" || wear === "coat", D = `M-32 ${-298 + b}C-52 ${-284 + b} -60 -200 -${wear === "dress" ? 84 : 66} -52Q0 -36 ${wear === "dress" ? 84 : 66} -52C60 -200 52 ${-284 + b} 32 ${-298 + b}Q0 ${-312 + b} -32 ${-298 + b}Z`, body = long ? D : B;
  return <g transform={`translate(${x} ${y}) scale(${s * m} ${s})`}>
    {shadow && !sit && <ellipse cx={14} cy={2} rx={92} ry={13} fill="#0a0820" opacity={0.28} />}
    {!sit && [-1, 1].map((q) => <g key={q}><path d={`M${q * 21 * bx} -112V-12`} stroke={N} strokeWidth={28} /><path d={`M${q * 21 * bx} -112V-12`} stroke={legs} strokeWidth={17} /><path d={`M${q * 21 * bx - 13} 2V-14Q${q * 21 * bx + d * (a > 0.4 ? 1 : q) * 10} -20 ${q * 21 * bx + (a > 0.4 ? d : q) * 26} -4L${q * 21 * bx + (a > 0.4 ? d : q) * 26} 2Z`} fill="#17152c" stroke={N} strokeWidth={LW} {...RND} /></g>)}
    <g transform={`rotate(${lean} 0 -110)`}>
      <Arm a={[-38 * bx, -270 + b]} h={hand2} b={1} c={c} skin={skin} />{prop2 && <g transform={`translate(${hand2[0]} ${hand2[1]})`}>{prop2}</g>}
      <path d={`M-13 ${-318 + b}V${-286 + b}H13V${-318 + b}Z`} fill={skin} stroke={N} strokeWidth={LW} />
      <clipPath id={`${id}b`}><path d={body} /></clipPath><g transform={`scale(${bx} 1)`}><path d={body} fill={c} stroke={N} strokeWidth={LW} {...RND} /><g clipPath={`url(#${id}b)`}>
        {!back && <g transform={`translate(${o} ${b})`}>{(wear === "suit" || wear === "coat") && <g><path d="M-22 -312L0 -206L22 -312Z" fill="#f6f2ea" stroke={N} strokeWidth={4} /><path d="M-7 -292H7L4 -280L10 -232L0 -214L-10 -232L-4 -280Z" fill={tie} stroke={N} strokeWidth={3.4} {...RND} /><path d={`M-24 -306L-34 -268L-20 -260L0 -204M24 -306L34 -268L20 -260L0 -204M0 -204V${wear === "coat" ? -40 : -100}`} stroke={N} strokeWidth={4} fill="none" {...RND} /></g>}{wear === "shirt" && <g><path d="M-20 -306L0 -278L20 -306" fill={skin} stroke={N} strokeWidth={4} /><path d="M-22 -308L-14 -270L0 -280L14 -270L22 -308M0 -280V-100" fill="none" stroke={N} strokeWidth={4} {...RND} /></g>}{wear === "army" && <g><path d="M-22 -308L-16 -270L0 -286L16 -270L22 -308M0 -286V-100" fill="none" stroke={N} strokeWidth={4} {...RND} />{[-250, -210, -170].map((q) => <circle key={q} cx={7} cy={q} r={4} fill="#e8b84a" />)}<path d="M-50 -246H-22V-226H-50Z" fill="#d8483c" stroke={N} strokeWidth={3} /><path d="M22 -246H50V-212H22ZM22 -236H50" fill="none" stroke={N} strokeWidth={3.4} /></g>}{(wear === "tee" || wear === "dress") && <path d="M-22 -306Q0 -272 22 -306" fill={skin} stroke={N} strokeWidth={4} />}</g>}
        {wear === "army" && <path d="M-80 -146H80V-124H-80Z" fill="#4a3a2a" stroke={N} strokeWidth={4} />}
        <path d="M20 -330C44 -240 44 -160 30 -40H120V-330Z" fill="#2a1440" opacity={0.2} /></g></g>
      <g transform={`translate(0 ${b}) rotate(${tilt} 0 -306) translate(0 -372)`}><Skull {...p} /></g>
      <Arm a={[38 * bx, -270 + b]} h={hand} b={hand[1] < -310 && hand[0] > 60 ? 1 : -1} c={c} skin={skin} />{prop && <g transform={`translate(${hand[0]} ${hand[1]})`}>{prop}</g>}
    </g></g>;
};
export const ArmyCap = (turn: number) => { const back = Math.abs(turn) > 1.3, o = Math.max(-1, Math.min(1, turn)) * 62; return <g stroke={N} strokeWidth={LW} {...RND}><path d="M-92 -6C-104 -44 -60 -66 0 -66S104 -44 92 -6Q0 16 -92 -6Z" fill="#6f7a58" /><path d="M20 -66C80 -62 102 -40 92 -6Q70 2 44 6Q60 -30 20 -66Z" fill="#2a1440" opacity={0.2} stroke="none" />{!back && <path d={`M${-66 + o * 0.5} 12Q${o * 0.6} 28 ${66 + o * 0.5} 12Q${62 + o * 0.7} 38 ${o} 42Q${-62 + o * 0.7} 38 ${-66 + o * 0.5} 12Z`} fill="#1a1830" />}<path d="M-74 -10Q0 8 74 -10V14Q0 30 -74 14Z" fill="#c9483c" />{!back && <path d="M0 -48l6 13l14 1l-11 9l4 14l-13 -8l-13 8l4 -14l-11 -9l14 -1Z" fill="#e8b84a" strokeWidth={3} transform={`translate(${o} 0) scale(${1 - Math.abs(o) / 110} 1)`} />}</g>; };
