import React from "react";
import {AbsoluteFill, Audio, Composition, staticFile, useCurrentFrame} from "remotion";
import {Captions, FPS, P, ramp, useFont} from "../kit";
import {track} from "../Flow";
import {Body, DARK, G, Keys, Look, Person, act, lampAt, loop, steps, still} from "./noir";
import {BL, Fog, Row, bricks} from "./Scare";
import {Far, GasLamp, Ground, Loom, Mid, Smoke, Stage, WallSet} from "./noirset";
import {City, Cone, Desk, Man, Phone, Pen, Recv, Room, SIT, Seat, Shade, Street, Table, Tape, Win, talk} from "./Reporter";
// Everything an In Deep Trouble story needs in one import, and deep(): the whole film from its list of shots (1 January, so a new story is only its own pictures).
export {BL, Body, City, Cone, DARK, Desk, Far, Fog, G, GasLamp, Ground, Loom, Man, Mid, P, Pen, Person, Phone, Recv, Room, Row, SIT, Seat, Shade, Smoke, Stage, Street, Table, Tape, WallSet, Win, act, bricks, lampAt, loop, ramp, steps, still, talk};
export type {Keys, Look};
export const sn = Math.sin, cl = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x)), tr = (t: number, k: Keys, f = 0.6, z = 1) => track(t, k, f, z), blink = (t: number, s = 0) => ((t + s) % 2.9 < 0.13 ? 1 : 0);
export const Mir: React.FC<{m: number; l: P; children: (l: P) => React.ReactNode}> = ({m, l, children}) => <g transform={`translate(${2 * m} 0) scale(-1 1)`}>{children([2 * m - l[0], l[1]])}</g>;
export const Gone: React.FC<{b: number; children: React.ReactNode; o?: number}> = ({b, children, o = 1}) => <g style={{filter: `brightness(0) blur(${b}px)`}} opacity={o}>{children}</g>;
export const Foot: React.FC<{b: Body; o?: number}> = ({b, o = 0.75}) => <ellipse cx={b.hip[0]} cy={G + 4} rx={170} ry={17} fill="#020308" opacity={o} style={BL(8)} />;
// old paper with writing on it, drawn as lines; say = words big enough to read
export const Paper: React.FC<{x: number; y: number; w: number; h: number; r?: number; say?: [string, number, number?][]; lines?: [number, number, number]; c?: string}> = ({x, y, w, h, r = 0, say = [], lines, c = "#cdbf9f"}) => <g transform={`translate(${x} ${y}) rotate(${r})`}><path d={`M${-w / 2} ${-h / 2}L${w / 2 - 6} ${-h / 2 + 5}L${w / 2} ${h / 2 - 8}L${-w / 2 + 8} ${h / 2}Z`} fill={c} stroke={DARK} strokeWidth={7} strokeLinejoin="round" />{lines && Array.from({length: lines[2]}, (_, i) => <path key={i} d={`M${-w * 0.38} ${lines[0] + i * lines[1]}q${w * 0.1} -7 ${w * 0.2} 0t${w * 0.2} 0t${w * (i % 3 === 2 ? 0.14 : 0.32)} 0`} stroke="#2a2020" strokeWidth={4.5} fill="none" opacity={0.75} strokeLinecap="round" />)}{say.map(([q, yy, z = 60], i) => <text key={i} x={0} y={yy} textAnchor="middle" fontSize={z} fontFamily="Georgia, 'DejaVu Serif', serif" fontWeight={700} fill="#231617">{q}</text>)}</g>;
type V = {total: number; lines: {text: string; start: number; dur: number; words: number[]}[]};
// S[i] = when line i starts, E[i] = when it ends, W(i, "word") = when that word is said
export const times = (v: V) => ({S: v.lines.map((l) => l.start), E: v.lines.map((l) => l.start + l.dur), W: (i: number, w: string, n = 0) => { const q = v.lines[i].text.split(" "), at = q.map((x, k) => (x === w ? k : -1)).filter((k) => k >= 0)[n]; if (at === undefined) throw new Error(`no "${w}" in line ${i}`); return v.lines[i].words[at]; }});
export const deep = (id: string, n: string, v: V, cuts: [number, React.FC<{t: number}>][]) => { const end = v.total + 1.1; for (let i = 1; i < cuts.length; i++) if (cuts[i][0] <= cuts[i - 1][0]) throw new Error(`${id}: shot ${i} starts before shot ${i - 1}`);
  const Vid: React.FC = () => { const t = useCurrentFrame() / FPS; useFont(); let i = 0; while (i < cuts.length - 1 && t >= cuts[i + 1][0]) i++; const C = cuts[i][1]; return <AbsoluteFill style={{background: DARK}}><Audio src={staticFile(`deep/${n}.wav`)} /><svg viewBox="0 0 1080 1920" width="100%" height="100%"><C t={t} /></svg><AbsoluteFill style={{background: DARK, opacity: ramp(t, end - 0.5, end - 0.04)}} /><Captions t={t} voice={v as never} edge={10} box={{top: 1440, fontSize: 62}} /></AbsoluteFill>; };
  const Out: React.FC = () => <Composition id={id} component={Vid} width={1080} height={1920} fps={FPS} durationInFrames={Math.round(end * FPS)} />; return Out; };
