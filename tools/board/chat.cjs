// Messages between the owner's Oddbrain app and Claude G. Main only. (The owner, 31 December: "a write box ... sent to you".)
//   node tools/board/chat.cjs poll            print new messages from the app, one per line
//   node tools/board/chat.cjs reply "text"    answer in the app (then run push.cjs so the phone shows it); - reads the text from stdin
// The phone and this machine both know the secret inside the phone's notification code (~/.config/oddbrain/push.json). Everything is
// scrambled with a key made from it (AES-GCM), so ntfy.sh, which passes the messages on, and this public repo only ever hold scrambled text,
// and a message that unscrambles can only have come from that phone.
const fs = require("fs"), c = require("crypto").webcrypto, {execFileSync} = require("child_process"), H = require("os").homedir(), F = H + "/.config/oddbrain/chat.json";
const D = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, "utf8")) : {m: [], read: [], since: {}}, save = () => fs.writeFileSync(F, JSON.stringify(D), {mode: 0o600});
const subs = JSON.parse(fs.readFileSync(H + "/.config/oddbrain/push.json", "utf8")).subs, OUT = process.env.APPDATA_DIR || "/tmp/claude-0/s/237804757908/scratchpad/appdata";
const E = new TextEncoder(), keys = async (auth) => { const k = await c.subtle.importKey("raw", Buffer.from(auth, "base64url"), "HKDF", false, ["deriveBits", "deriveKey"]), h = (i) => ({name: "HKDF", hash: "SHA-256", salt: new Uint8Array(0), info: E.encode(i)});
  return {topic: "ob" + Buffer.from(await c.subtle.deriveBits(h("oddbrain topic"), k, 128)).toString("hex"), key: await c.subtle.deriveKey(h("oddbrain key"), k, {name: "AES-GCM", length: 256}, false, ["encrypt", "decrypt"])}; };
const seal = async (key, o, dir) => { const iv = c.getRandomValues(new Uint8Array(12)); return Buffer.concat([iv, Buffer.from(await c.subtle.encrypt({name: "AES-GCM", iv, additionalData: E.encode(dir)}, key, E.encode(JSON.stringify(o))))]).toString("base64"); };
const open = async (key, s, dir) => { const b = Buffer.from(s, "base64"); return JSON.parse(Buffer.from(await c.subtle.decrypt({name: "AES-GCM", iv: b.subarray(0, 12), additionalData: E.encode(dir)}, key, b.subarray(12))).toString()); };
// one sealed copy of the talk so far for each phone, for the app to read
const publish = async () => { const f = []; for (const s of subs) { const k = await keys(s.keys.auth); f.push(await seal(k.key, {m: D.m.slice(-60), read: D.read.slice(-60)}, "g")); } fs.writeFileSync(OUT + "/chat.json", JSON.stringify(f)); };
(async () => {
  const [a, b] = process.argv.slice(2);
  if (a === "poll") {
    let n = 0;
    for (const s of subs) { const k = await keys(s.keys.auth);
      const r = execFileSync("curl", ["-sS", "-m", "15", `https://ntfy.sh/${k.topic}/json?poll=1&since=${D.since[k.topic] || "all"}`]).toString();
      for (const l of r.split("\n").filter(Boolean)) { let e; try { e = JSON.parse(l); } catch { continue; } if (e.event !== "message") continue; D.since[k.topic] = e.id;
        let o; try { o = await open(k.key, e.message, "app"); } catch { continue; } // not from the owner's phone
        if (!o || typeof o.x !== "string" || D.read.includes(o.id)) continue;
        D.read.push(o.id); D.m.push({id: o.id, w: "you", t: o.t, x: o.x.slice(0, 4000)}); n++; console.log("FROM THE OWNER'S APP: " + o.x.replace(/\s+/g, " ")); } }
    save(); if (n) await publish(); return;
  }
  if (a === "reply" && b) { D.m.push({id: "g" + Date.now(), w: "g", t: Date.now(), x: (b === "-" ? fs.readFileSync(0, "utf8") : b).trim()}); save(); await publish(); console.log("answer saved; now push appdata"); return; }
  throw new Error("poll, or reply \"text\"");
})().catch((x) => { console.log("CHAT ERROR", x.message.split("\n")[0].replace(/ob[0-9a-f]{32}/g, "(address)")); process.exitCode = 1; });
