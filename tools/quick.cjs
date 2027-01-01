// Quick look at frames, in seconds instead of minutes (1 January): node tools/quick.cjs out.png cols scale File:t1,t2 [File2:...]
// File is a name in src (Goddard, deep/Night); every composition in it is found, or name one with File#Comp. Times in seconds.
// For looking only: no sound, no blur of movement. Videos are still rendered by Remotion, and a finished video is still checked from its own file.
const fs = require("fs"), os = require("os"), path = require("path"), R = path.resolve(__dirname, ".."), {buildSync} = require("esbuild"), {chromium} = require("playwright");
const [out, cols, scale, ...A] = process.argv.slice(2), d = fs.mkdtempSync(os.tmpdir() + "/quick-");
(async () => { try {
  const src = A.map((a, i) => { const f = a.split(":")[0].split("#")[0]; return `import * as M${i} from ${JSON.stringify(`${R}/src/${f}`)};`; }).join("\n");
  fs.writeFileSync(d + "/e.tsx", `import React from "react"; import {renderToStaticMarkup as r} from "react-dom/server"; ${src}
const g = globalThis as any, Ms: any[] = [${A.map((_, i) => "M" + i).join(",")}];
export const go = (jobs: any[]) => jobs.map(([i, comp, t]) => { g.QA = {}; for (const [k, C] of Object.entries(Ms[i])) if (/Composition/.test(k)) r(React.createElement(C as any)); const p = comp ? g.QA[comp] : Object.values(g.QA)[0] as any; if (!p) throw new Error("no composition"); g.QC = {width: p.width, height: p.height, fps: p.fps, durationInFrames: p.durationInFrames}; g.QF = Math.min(p.durationInFrames - 1, Math.round(t * p.fps)); return {w: p.width, h: p.height, html: r(React.createElement(p.component, p.defaultProps ?? {}))}; });`);
  buildSync({entryPoints: [d + "/e.tsx"], bundle: true, platform: "node", jsx: "automatic", outfile: d + "/e.cjs", format: "cjs", alias: {remotion: __dirname + "/quick/remotion.tsx"}, nodePaths: [R + "/node_modules"], logLevel: "error"});
  globalThis.QP = R + "/public"; const jobs = A.flatMap((a, i) => { const [f, ts] = a.split(":"); return ts.split(",").map((t) => [i, f.split("#")[1], +t]); }), F = require(d + "/e.cjs").go(jobs);
  const font = fs.readdirSync(R + "/public").filter((x) => /\.(woff2?|ttf)$/.test(x)), b = await chromium.launch(), p = await b.newPage({viewport: {width: 1920, height: 1920}, deviceScaleFactor: +scale});
  const kit = fs.readFileSync(R + "/src/kit.tsx", "utf8"), ff = /new FontFace\("([^"]+)", `?url\(\$\{staticFile\("([^"]+)"\)/.exec(kit) || [0, "Poppins", font[0]];
  const css = `<style>@font-face{font-family:"${ff[1]}";src:url(data:font/woff2;base64,${fs.readFileSync(`${R}/public/${ff[2]}`).toString("base64")});font-weight:100 900}*{box-sizing:border-box}body{margin:0}</style>`;
  for (let i = 0; i < F.length; i++) { const {w, h, html} = F[i]; await p.setViewportSize({width: w, height: h}); await p.setContent(`${css}<div style="position:relative;width:${w}px;height:${h}px;overflow:hidden;background:black">${html}</div>`); await p.evaluate(() => document.fonts.ready); await p.screenshot({path: `${d}/${String(i).padStart(4, "0")}.png`}); }
  await b.close(); fs.rmSync(out, {force: true}); require("child_process").execFileSync("ffmpeg", ["-v", "error", "-y", "-i", d + "/%04d.png", "-vf", `tile=${cols}x${Math.ceil(F.length / cols)}`, "-frames:v", "1", out]); console.log(F.length + " frames: " + out);
} finally { fs.rmSync(d, {recursive: true, force: true}); } })().catch((e) => { console.error(e.message); process.exit(1); });
