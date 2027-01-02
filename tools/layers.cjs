// Turn still scenery into sharp pictures so films render fast: node tools/layers.cjs src/ringsets.tsx public/ring [name ...]
// The file exports `sets`: {name: svg content for 1080x1920}. Each becomes public/ring/name.webp at twice the size, see-through where empty.
const fs = require("fs"), os = require("os"), path = require("path"), R = path.resolve(__dirname, ".."), {buildSync} = require("esbuild"), {chromium} = require("playwright"), {execFileSync} = require("child_process");
const [src, out, ...only] = process.argv.slice(2), d = fs.mkdtempSync(os.tmpdir() + "/lay-");
(async () => { try {
  fs.writeFileSync(d + "/e.tsx", `import React from "react"; import {renderToStaticMarkup as r} from "react-dom/server"; import {sets} from ${JSON.stringify(path.resolve(src))}; export const all = () => Object.entries(sets).map(([k, v]) => [k, () => r(<svg viewBox="0 0 1080 1920" width={1080} height={1920} style={{display: "block"}}>{v as any}</svg>)]);`);
  buildSync({entryPoints: [d + "/e.tsx"], bundle: true, platform: "node", jsx: "automatic", outfile: d + "/e.cjs", format: "cjs", alias: {remotion: __dirname + "/quick/remotion.tsx"}, nodePaths: [R + "/node_modules"], logLevel: "error"});
  const font = fs.readFileSync(R + "/src/kit.tsx", "utf8"), ff = /new FontFace\("([^"]+)", `?url\(\$\{staticFile\("([^"]+)"\)/.exec(font);
  const css = `<style>@font-face{font-family:"${ff[1]}";src:url(data:font/woff2;base64,${fs.readFileSync(`${R}/public/${ff[2]}`).toString("base64")});font-weight:100 900}body{margin:0;background:transparent}</style>`;
  fs.mkdirSync(out, {recursive: true}); const b = await chromium.launch(), p = await b.newPage({viewport: {width: 1080, height: 1920}, deviceScaleFactor: 2});
  for (const [k, f] of require(d + "/e.cjs").all()) { if (only.length && !only.includes(k)) continue; await p.setContent(css + f()); await p.evaluate(() => document.fonts.ready); await p.screenshot({path: `${d}/${k}.png`, omitBackground: true}); execFileSync("ffmpeg", ["-v", "error", "-y", "-i", `${d}/${k}.png`, "-c:v", "libwebp", "-quality", "92", "-compression_level", "3", `${out}/${k}.webp`]); console.log(k, Math.round(fs.statSync(`${out}/${k}.webp`).size / 1024) + "k"); }
  await b.close();
} finally { fs.rmSync(d, {recursive: true, force: true}); } })().catch((e) => { console.error(e.message); process.exit(1); });
