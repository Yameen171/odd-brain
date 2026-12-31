// Sends a notification to the owner's Oddbrain app. Main only.
//   node tools/board/push.cjs "Title" "Message"      send
//   node tools/board/push.cjs --add OB1.xxxx         save the code the app gave the owner
// The private key and the phone's address live in ~/.config/oddbrain/push.json, never in this public repo.
// If that file is lost: make new keys (web-push generateVAPIDKeys), put the public one in app/index.html (KEY),
// raise the number in sw.js, and ask the owner to tap "Turn on notifications" again.
const fs = require("fs"), H = require("os").homedir(), F = H + "/.config/oddbrain/push.json", w = require(H + "/.cache/obpush/node_modules/web-push");
const D = JSON.parse(fs.readFileSync(F, "utf8")), [a, b] = process.argv.slice(2), save = () => fs.writeFileSync(F, JSON.stringify(D), {mode: 0o600});
const OK = /^https:\/\/([a-z0-9-]+\.)*(push\.apple\.com|fcm\.googleapis\.com|push\.services\.mozilla\.com|notify\.windows\.com)\//;
(async () => {
  if (a === "--add") {
    const s = JSON.parse(Buffer.from(b.trim().replace(/^OB1\./, ""), "base64").toString());
    if (!OK.test(s.endpoint) || !s.keys?.p256dh || !s.keys?.auth) throw new Error("not a phone code");
    D.subs = [...D.subs.filter((x) => x.endpoint !== s.endpoint), s]; save(); console.log("saved for", new URL(s.endpoint).host); return;
  }
  if (!a || !b) throw new Error("needs a title and a message");
  if (!D.subs.length) { console.log("NOT SENT: no phone added yet"); process.exitCode = 1; return; }
  for (const s of [...D.subs]) try {
    const r = await w.sendNotification(s, JSON.stringify({title: a, body: b}), {vapidDetails: {subject: "https://yameen171.github.io/odd-brain/", ...D.vapid}, TTL: 43200, urgency: "high", proxy: process.env.HTTPS_PROXY || process.env.https_proxy});
    console.log("sent", r.statusCode, new URL(s.endpoint).host);
  } catch (x) {
    process.exitCode = 1; console.log("NOT SENT", x.statusCode || "", String(x.body || x.message).slice(0, 200));
    if (x.statusCode === 404 || x.statusCode === 410) { D.subs = D.subs.filter((y) => y !== s); save(); console.log("that phone has turned them off; ask the owner to turn them on again"); }
  }
})().catch((x) => { console.log("ERROR", x.message); process.exitCode = 1; });
