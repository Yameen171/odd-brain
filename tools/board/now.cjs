// The live line in the owner's app (31 December): what each Claude is doing, on the phone within seconds of a switch.
//   node tools/board/now.cjs "Checking the balloon story"    either Claude: say it when you START a new job, in plain words, under 90 letters
//   node tools/board/now.cjs relay                           Claude G only (live.sh starts it): passes Claude Y's lines on, and reports renders by itself
//   node tools/board/now.cjs fresh <commit>                 update.sh calls it: new numbers are up, fetch exactly that copy
// Everything else on the app is live too: relay rebuilds the numbers as soon as a file or GitHub changes. ntfy.sh allows about 250 messages a day, so at most 110 of them are "new numbers".
// ntfy.sh refuses messages sent FROM a web page (403 "blocked", found 31 December), so the app only listens. Do not work round it.
// It goes through ntfy.sh, scrambled: Claude Y to Claude G with the box key (box.cjs), Claude G to the phone with the phone's key (chat.cjs).
const fs = require("fs"), H = require("os").homedir(), c = require("crypto").webcrypto, {execFileSync: X, spawn} = require("child_process");
const A = H + "/.config/oddbrain", F = A + "/live.json", G = fs.existsSync(A + "/push.json"), E = new TextEncoder(), nap = (ms) => new Promise((r) => setTimeout(r, ms)), clean = (x) => String(x).replace(/\s+/g, " ").trim().slice(0, 110);
const seal = async (key, o, dir) => { const iv = c.getRandomValues(new Uint8Array(12)); return Buffer.concat([iv, Buffer.from(await c.subtle.encrypt({name: "AES-GCM", iv, additionalData: E.encode(dir)}, key, E.encode(JSON.stringify(o))))]).toString("base64"); };
const open = async (key, s, dir) => { const b = Buffer.from(s, "base64"); return JSON.parse(Buffer.from(await c.subtle.decrypt({name: "AES-GCM", iv: b.subarray(0, 12), additionalData: E.encode(dir)}, key, b.subarray(12))).toString()); };
const post = async (topic, body) => { for (let i = 0; i < 4; i++) { try { if (X("curl", ["-sS", "-m", "12", "-o", "/dev/null", "-w", "%{http_code}", "--data-binary", "@-", "https://ntfy.sh/" + topic], {input: body, stdio: ["pipe", "pipe", "ignore"]}).toString() === "200") return true; } catch {} await nap(3000 * (i + 1)); } return false; };
const load = () => { try { return JSON.parse(fs.readFileSync(F, "utf8")); } catch { return {G: {log: []}, Y: {log: []}}; } };
const phone = async (s) => { const k = await c.subtle.importKey("raw", Buffer.from(s.keys.auth, "base64url"), "HKDF", false, ["deriveBits", "deriveKey"]), h = (i) => ({name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: E.encode(i)});
  return {topic: "ob" + Buffer.from(await c.subtle.deriveBits(h("oddbrain live"), k, 128)).toString("hex"), key: await c.subtle.deriveKey(h("oddbrain key"), k, {name: "AES-GCM", length: 256}, false, ["encrypt", "decrypt"])}; };
// change what is on show, keep it, and tell the phone (the newest code only); one process at a time, so nothing is lost
const tell = async (f) => { const L = F + ".lock"; for (let i = 0; i < 40; i++) { try { fs.mkdirSync(L); break; } catch { try { if (Date.now() - fs.statSync(L).mtimeMs > 6e4) fs.rmdirSync(L); } catch {} await nap(150); } }
  let D; try { D = load(); if (f(D) === false) return true; D.t = Date.now(); fs.writeFileSync(F, JSON.stringify(D), {mode: 0o600}); } finally { try { fs.rmdirSync(L); } catch {} }
  let ok = true; for (const s of JSON.parse(fs.readFileSync(A + "/push.json", "utf8")).subs.slice(-1)) { const k = await phone(s); ok = (await post(k.topic, await seal(k.key, D, "live"))) && ok; } return ok; };
const add = (D, w, x, t) => { const l = D[w].log; if (l[0] && (l[0][1] === x || t < l[0][0])) return false; D[w].log = [[t, x], ...l].slice(0, 6); };
// a render's name in plain words
const W = {Stone: "The Stone of Destiny", Spire: "The Chrysler spire", Eddy: "The Eddystone Lighthouse", Antik: "The Antikythera mechanism", Vasa: "The Vasa", Diver: "The diver", Winchester: "The Winchester house", Tacoma: "Tacoma Narrows", Roeb: "The Brooklyn Bridge"};
const title = (n) => { try { const m = /^([A-Za-z]+?)(\d+)$/.exec(n), R = __dirname + "/../../"; if (m && W[m[1]]) return `${W[m[1]]}, part ${+m[2] + 1}`;
  if (n.startsWith("Deep")) { const v = /v(\d{3})\.json/.exec(fs.readFileSync(`${R}src/deep/${n.slice(4)}.tsx`, "utf8"))[1]; return new RegExp(`^${v},(.*)$`, "m").exec(fs.readFileSync(R + "second/plan.csv", "utf8"))[1]; }
  const v = /v(\d{3})\.json/.exec(fs.readFileSync(`${R}src/${n}.tsx`, "utf8"))[1], d = fs.readdirSync(R + "videos").find((x) => x.startsWith(v + "-")); return /^(?:Title: |# )(.*)/m.exec(fs.readFileSync(`${R}videos/${d}/post.md`, "utf8"))[1]; } catch { return n; } };
(async () => { const a = process.argv.slice(2).join(" ");
  if (!a) throw new Error('needs a line, such as "Drawing 184"');
  if (/^fresh [0-9a-f]{40}$/.test(a)) { if (G) await tell((D) => { const d = new Date().toISOString().slice(0, 10), n = D.n && D.n[0] === d ? D.n[1] : 0; if (n >= 110 || Date.now() - (D.ft || 0) < 45e3) return false; D.n = [d, n + 1]; D.ft = Date.now(); D.sha = a.slice(6); }); return; }
  if (a !== "relay") { const x = clean(a), t = Date.now(); let ok;
    if (G) ok = await tell((D) => add(D, "G", x, t)); else { const k = await require("./box.cjs").live(); if (!k) throw new Error("run box.cjs setup first"); ok = await post(k.topic, await seal(k.key, {t, x}, "live y")); }
    console.log(ok ? "live" : "NOT SENT: ntfy.sh did not answer"); if (!ok) process.exitCode = 1; return; }
  if (!G) throw new Error("relay is for Claude G");
  (async () => { let was; for (;;) { try { const r = /remotion render \S+ ([A-Z][A-Za-z0-9]+)/.exec(X("ps", ["-eo", "args"]).toString()), n = r ? r[1] : ""; if (n !== was) { was = n; await tell((D) => { if (!n && !D.G.bg) return false; D.G.bg = n ? [Date.now(), title(n)] : null; }); } } catch {} await nap(4000); } })();
  // rebuild the numbers as soon as a file or either Claude's work on GitHub changes
  (async () => { const R = __dirname + "/../..", T = ["data/videos.csv", "data/shorts.csv", "data/usage-g.csv", "data/usage-y.csv", "tools/board/stats.json", "second/review.csv", "second/stats.json", "PLAN.md"]; let old = "", rem = "", n = 0; for (;;) { try { { let go = false;
    if (n++ % 5 === 0) { const h = X("git", ["-C", R, "ls-remote", "origin", "refs/heads/main"], {timeout: 15000, stdio: ["ignore", "pipe", "ignore"]}).toString().slice(0, 40); if (rem && h !== rem) { go = true; try { X("git", ["-C", R, "pull", "-q", "--ff-only", "origin", "main"], {timeout: 40000, stdio: "ignore"}); } catch {} } rem = h; }
    const m = T.map((f) => { try { return fs.statSync(R + "/" + f).mtimeMs; } catch { return 0; } }).join(); if (old && m !== old) go = true; old = m; if (go) X("bash", [__dirname + "/update.sh", "", ""], {timeout: 100000, stdio: "ignore", env: {...process.env, FRESH: "1"}}); } } catch {} await nap(4000); } })();
  for (;;) { try { const k = await require("./box.cjs").live(); if (k) await new Promise((done) => { const p = spawn("curl", ["-sSN", "-m", "900", `https://ntfy.sh/${k.topic}/json?since=10m`], {stdio: ["ignore", "pipe", "ignore"]}); let b = "";
      p.stdout.on("data", async (d) => { b += d; const l = b.split("\n"); b = l.pop(); for (const q of l) try { const e = JSON.parse(q); if (e.event !== "message") continue; const o = await open(k.key, e.message, "live y"); if (typeof o.x === "string" && Math.abs(o.t - Date.now()) < 9e5) await tell((D) => add(D, "Y", clean(o.x), Math.min(o.t, Date.now()))); } catch {} }); p.on("close", done); }); } catch {} await nap(5000); }
})().catch((x) => { console.log("LIVE ERROR", x.message.split("\n")[0].replace(/ob[0-9a-f]{32}/g, "(address)")); process.exitCode = 1; });
