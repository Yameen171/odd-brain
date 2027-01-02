// @ts-nocheck
// Stand-in for remotion, only for tools/quick.sh: same picture for a given frame, without the slow bundle.
import type React from "react";
export {interpolate, interpolateColors, random, Easing, spring} from "../../node_modules/remotion/dist/cjs/index.js";
const g = globalThis as any;
export const useCurrentFrame = () => g.QF as number;
export const useVideoConfig = () => g.QC;
export const Composition = (p: any) => { g.QA = g.QA ?? {}; g.QA[p.id] = p; return null; };
export const Still = Composition, Folder = ({children}: any) => children, Audio = () => null, staticFile = (s: string) => /\.(png|jpg|webp)$/.test(s) ? `data:image/${s.endsWith("png") ? "png" : s.endsWith("webp") ? "webp" : "jpeg"};base64,${require("fs").readFileSync(`${g.QP}/${s}`).toString("base64")}` : `file://${g.QP}/${s}`, delayRender = () => 0, continueRender = () => {}, registerRoot = () => {};
export const Img = (p: any) => <img {...p} />;
export const AbsoluteFill = ({style, ...p}: any) => <div {...p} style={{position: "absolute", top: 0, left: 0, right: 0, bottom: 0, width: "100%", height: "100%", display: "flex", flexDirection: "column", ...style}} />;
