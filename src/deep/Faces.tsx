import React from "react";
import {Composition} from "remotion";
import {Face, Look} from "./noir";
// the people of the Ripper story, close, to judge the faces
export const PC: Look = {coat: "#161c2b", hi: "#c9924f", skin: "#8a5a45", skinHi: "#eeb384", hair: "#1a100d", hat: "helmet", stubble: 0.5, age: 0.4}, TEC: Look = {coat: "#2a211b", hi: "#d09a58", skin: "#8d5f49", skinHi: "#f0b98c", hair: "#2a1710", hat: "bowler", tash: false, stubble: 1, age: 0.3, iris: "#4d6070"}, SIR: Look = {coat: "#14131b", hi: "#c08a4a", skin: "#85594a", skinHi: "#e8b08a", hair: "#4a4541", hat: "top", whiskers: true, stubble: 0, age: 0.95, angry: 0.6, iris: "#3d4a55"};
const F: React.FC = () => <svg viewBox="0 0 1500 1000" width="100%" height="100%"><rect width={1500} height={1000} fill="#0c0d14" />{([[PC, 0.9, {}], [PC, 0.35, {fear: 0.2}], [PC, -0.55, {fear: 0.8, open: 0.5}], [TEC, 0.6, {}], [SIR, -0.45, {}], [TEC, 0.05, {fear: 0.4}]] as [Look, number, Partial<Look>][]).map(([k, t, m], i) => <g key={i} transform={`translate(${250 + (i % 3) * 500} ${310 + Math.floor(i / 3) * 500}) scale(1.75)`}><Face b={{head: [0, 0], turn: t, nod: 0}} l={[0.75, 0.6]} k={{...k, ...m}} /></g>)}</svg>;
export const DeepFacesComposition: React.FC = () => <Composition id="DeepFaces" component={F} width={1500} height={1000} fps={60} durationInFrames={60} />;
