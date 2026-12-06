// Run: node --test tests/*.test.js
// Love.exe: the ₹149 interactive card is a website design priced on its own.
const test = require("node:test"), assert = require("node:assert/strict"), path = require("path"), fs = require("fs");
const kv = new Map();
const fake = { ok: () => true, cmd: async () => null, getj: async k => kv.get(k) || null, setj: async (k, v) => { kv.set(k, v); return "OK"; }, reply: () => {} };
require.cache[path.resolve(__dirname, "../api/_db.js")] = { id: "db", filename: "db", loaded: true, exports: fake };
const pay = require("../api/_pay.js");
const root = path.resolve(__dirname, "..");

test("Love.exe is priced at ₹149, other designs stay ₹299", () => {
  const lx = { kind: "site", paid: false, data: { tpl: "loveexe" } }, wf = { kind: "site", paid: false, data: { tpl: "wildflower" } };
  assert.equal(pay.productOf(lx), "play"); assert.equal(pay.productOf(wf), "site"); assert.equal(pay.productOf({ kind: "card", data: { i: [] } }), "card");
  const c = pay.catalog();
  assert.equal(c.products.play.price, c.products.play.was || 149);
  assert.equal(pay.amountFor(lx, "digital").rupees, c.products.play.price);
  assert.equal(pay.amountFor(wf, "digital").rupees, c.products.site.price);
  assert.match(pay.describe(lx, "digital", false), /Scene card/);
});

test("the design is allowed everywhere a website design is checked", () => {
  assert.match(fs.readFileSync(root + "/api/customer-memories.js", "utf8"), /"sunkissed", "loveexe", "birthday"/);
  assert.match(fs.readFileSync(root + "/site.html", "utf8"), /"loveexe", "birthday"/);
  assert.ok(fs.existsSync(root + "/templates/loveexe.html"));
  assert.match(fs.readFileSync(root + "/templates/loveexe.html", "utf8"), /ks-templates\.v6\.js/);
  assert.match(fs.readFileSync(root + "/builder.html", "utf8"), /ks-templates\.v6\.js/);
});

test("the kit has demo data and builder fields for every Love.exe field it reads", () => {
  global.window = {}; global.location = { search: "" };
  require("../assets/ks-templates.v6.js");
  const K = window.KSKit, d = K.DEMO.loveexe;
  assert.equal(d.tpl, "loveexe"); assert.equal(K.NAMES.loveexe, "Love.exe");
  const keys = K.FIELDS.loveexe.flatMap(g => g.fields.map(f => f.key));
  for (const k of ["a", "b", "date", "headline", "photos.p1", "sticky", "loginQ", "loginA", "moments", "chat", "song.url", "reasons", "letter", "sign", "endLine"]) assert.ok(keys.includes(k), k);
  for (const k of keys) assert.notEqual(K.get(d, k), undefined, "demo has " + k);
  // every image the card uses exists
  const html = fs.readFileSync(root + "/templates/loveexe.html", "utf8");
  const imgs = [...new Set([...html.matchAll(/\/assets\/loveexe\/([\w-]+)\.webp/g)].map(m => m[1]))];
  for (const i of imgs) assert.ok(fs.existsSync(root + "/assets/loveexe/" + i + ".webp"), i);
  for (const n of [1, 2, 3, 4]) assert.ok(fs.existsSync(root + "/assets/loveexe/plant" + n + ".webp"));
  for (const n of ["photos", "chat", "song", "letter", "reasons", "days", "bin"]) assert.ok(fs.existsSync(root + "/assets/loveexe/i-" + n + ".webp"));
});

test("every scene card is priced at ₹149, has a page, demo data and art", () => {
  global.window = global.window || {}; global.location = { search: "" };
  require("../assets/ks-templates.v6.js"); const K = window.KSKit;
  for (const id of pay.PLAY) {
    assert.equal(pay.productOf({ kind: "site", data: { tpl: id } }), "play", id);
    assert.ok(fs.existsSync(root + "/templates/" + id + ".html"), id + " page");
    assert.ok(K.DEMO[id] && K.FIELDS[id] && K.NAMES[id], id + " in the kit");
    const html = fs.readFileSync(root + "/templates/" + id + ".html", "utf8");
    for (const m of html.matchAll(/\/assets\/([\w-]+)\/([\w-]+)\.webp/g)) if (m[1] === id || m[1] === "loveexe" || m[1] === "birthday") assert.ok(fs.existsSync(root + "/assets/" + m[1] + "/" + m[2] + ".webp"), m[0]);
    assert.match(fs.readFileSync(root + "/builder.html", "utf8"), new RegExp('\\["' + id + '",'), id + " in the builder");
  }
});
