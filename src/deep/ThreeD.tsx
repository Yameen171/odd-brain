// Puts the voice, the eerie sound and our captions on a film drawn in real 3D (tools/3d). Film goes in public/3d/NNN.mp4 (not in git).
import React from "react";
import {AbsoluteFill, Audio, Composition, OffthreadVideo, staticFile, useCurrentFrame} from "remotion";
import {Captions, FPS, ramp, useFont} from "../kit";
type V = React.ComponentProps<typeof Captions>["voice"];
export const threeD = (id: string, film: string, sound: string, v: V, end: number) => {
  const Vid: React.FC = () => { const t = useCurrentFrame() / FPS; useFont(); return <AbsoluteFill style={{background: "#05070d"}}><Audio src={staticFile(`deep/${sound}.wav`)} /><OffthreadVideo muted src={staticFile(`3d/${film}.mp4`)} style={{width: "100%", height: "100%"}} /><AbsoluteFill style={{background: "#05070d", opacity: ramp(t, end - 0.35, end - 0.02)}} /><Captions t={t} voice={v} edge={10} box={{top: 1440, fontSize: 62}} /></AbsoluteFill>; };
  return () => <Composition id={id} component={Vid} durationInFrames={Math.round(end * FPS)} fps={FPS} width={1080} height={1920} />;
};
