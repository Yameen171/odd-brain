// The real product photo for the shop films, in a white frame with an AD badge. px, py: middle of the product in the photo (0 to 1); zoom: photo width in px
import React from "react";
import {Img, staticFile} from "remotion";
import {L, N, Txt} from "./film";
export const Photo: React.FC<{src: string; k: number; y: number; r?: number; w?: number; h?: number; zoom?: number; px?: number; py?: number; ratio?: number}> = ({src, k, y, r = 0, w = 740, h = 880, zoom = 900, px = 0.5, py = 0.5, ratio = 1}) => <g transform={`translate(540 ${y}) rotate(${r}) scale(${k})`}>
  <rect x={-w / 2 - 14} y={-h / 2 - 14} width={w + 28} height={h + 28} rx={50} fill={N} opacity={0.4} transform="translate(14 20)" />
  <foreignObject x={-w / 2} y={-h / 2} width={w} height={h}><div style={{width: w, height: h, borderRadius: 40, overflow: "hidden", position: "relative", background: "white"}}><Img src={staticFile(`shop/${src}.jpg`)} style={{position: "absolute", width: zoom, left: w / 2 - px * zoom, top: h / 2 - py * zoom * ratio}} /></div></foreignObject>
  <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={40} fill="none" stroke="white" strokeWidth={16} /><g transform={`translate(${w / 2 - 84} ${h / 2 - 74}) rotate(8)`}><circle r={92} fill="#d8323c" {...L} /><Txt x={0} y={28} size={78}>AD</Txt></g></g>;
