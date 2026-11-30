// Usage: node build.js   -> writes yume-events/index.html from yume-data/*.json
const fs = require("fs"), path = require("path");
const dir = __dirname;
const rd = f => JSON.parse(fs.readFileSync(path.join(dir, "yume-data", f), "utf8"));
const communities = rd("communities.json"), events = rd("events.json");

// never lose history: refuse to build if an event id from the last build disappeared
const lockF = path.join(dir, "yume-data", "ids.lock.json");
const ids = events.map(e => e.id);
if (fs.existsSync(lockF)) {
  const gone = JSON.parse(fs.readFileSync(lockF, "utf8")).filter(i => !ids.includes(i));
  if (gone.length) { console.error("ABORT: events removed from events.json (the archive must keep them):", gone); process.exit(1); }
}
const dup = ids.filter((i, n) => ids.indexOf(i) !== n);
if (dup.length) { console.error("ABORT: duplicate ids", dup); process.exit(1); }

// images: webp posters come from yume-assets/img; logos use the small/<name>.jpg copy
const names = new Set(events.map(e => e.image).concat(communities.map(c => c.logo), ["yume-logo.png"]).filter(Boolean));
const IMG = {};
for (const n of names) {
  const small = path.join(dir, "small", n.replace(/\.\w+$/, ".jpg"));
  const big = path.join(dir, "yume-assets", "img", n);
  const f = /\.webp$/.test(n) && fs.existsSync(big) ? big : fs.existsSync(small) ? small : fs.existsSync(big) ? big : null;
  if (!f) { console.warn("missing image", n); continue; }
  const mime = /\.webp$/.test(f) ? "image/webp" : /\.png$/.test(f) ? "image/png" : "image/jpeg";
  IMG[n] = "data:" + mime + ";base64," + fs.readFileSync(f).toString("base64");
}

const today = new Date().toISOString().slice(0, 10);
const html = fs.readFileSync(path.join(dir, "yume-data", "template.html"), "utf8")
  .replace("__COMMUNITIES__", () => JSON.stringify(communities))
  .replace("__EVENTS__", () => JSON.stringify(events))
  .replace("__IMAGES__", () => JSON.stringify(IMG))
  .replace("__UPDATED__", today);
fs.mkdirSync(path.join(dir, "yume-events"), { recursive: true });
fs.writeFileSync(path.join(dir, "yume-events", "index.html"), html);
fs.writeFileSync(lockF, JSON.stringify(ids));
console.log("built", events.length, "events,", Object.keys(IMG).length, "images,", (html.length / 1024 | 0) + "KB");
