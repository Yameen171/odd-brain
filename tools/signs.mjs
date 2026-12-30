/* global FontFace, document, process, console */
// Measures each sign: are its words at least 60px narrower than its box? Prints the tight ones.  node tools/signs.mjs Bike Greys
import {createRequire} from "module"; import fs from "fs"; const {chromium} = createRequire(import.meta.url)("playwright");
const b = await chromium.launch(), p = await b.newPage(); const f = fs.readFileSync("public/poppins.woff2").toString("base64");
await p.setContent("<canvas></canvas>"); await p.evaluate(async (f) => { const x = new FontFace("Poppins", `url(data:font/woff2;base64,${f})`, {weight: "900"}); await x.load(); document.fonts.add(x); }, f);
for (const c of process.argv.slice(2)) { const s = fs.readFileSync(`src/${c}.tsx`, "utf8"); for (const m of s.matchAll(/<\w+ [^\n]*?w=\{([^}]*)\}((?:(?!w=\{).)*?)size=\{(\d+)\}[^\n]*?>([^<\n]*)</g)) { const ws = [...m[1].matchAll(/\d+/g)].map(Number).filter((n) => n > 150); const t = [...m[4].matchAll(/"([^"]*)"/g)].map((q) => q[1]); const txt = t.length ? t : [m[4]]; for (const q of txt) { const w = await p.evaluate(([q, z]) => { const g = document.querySelector("canvas").getContext("2d"); g.font = `900 ${z}px Poppins`; return g.measureText(q).width; }, [q, +m[3]]); const room = Math.min(...ws) - w; if (room < 60) console.log(c, JSON.stringify(q), "pill", m[1], "words", Math.round(w), "room", Math.round(room)); } } }
await b.close();
