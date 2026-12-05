// Run: node --test tests/*.test.js
// Memory card designs. A saved card stores its design by position in the studio's list, so designs are only ever
// added at the end, and old ones stay (hidden from the picker) so every card already made still opens.
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, ".."), studio = fs.readFileSync(path.join(root, "studio.html"), "utf8");
const T = require("../api/_cardtpl.js");
const list = studio.slice(studio.indexOf("const templates=["), studio.indexOf("];", studio.indexOf("const templates=[")));
const entries = [...list.matchAll(/\{id:"([A-Za-z0-9]+)"[^}]*\}/g)].map(m => ({ id: m[1], hide: /hide:1/.test(m[0]) }));
const ids = entries.map(e => e.id);
const OLD = ["laceAlbum", "envelope", "floralClip", "burgundyFloral", "blueBotanical", "greenLily", "rugGarden", "pinkPalace", "navyPaper", "swanLace", "fullMoon", "greenVinyl", "mistForest", "goldenHaze", "meadowLight", "terracottaArch", "sunPostcard", "velvetNote", "ginghamNote", "pressedLinen", "moonLace", "lemonLetter"];
const NEW = T.DESIGNS.map(d => d.id);

test("old designs keep their places and stay hidden; the 18 new ones follow", () => {
  assert.deepEqual(ids.slice(0, OLD.length), OLD);
  assert.deepEqual(ids.slice(OLD.length), NEW);
  assert.equal(NEW.length, 18);
  for (const e of entries) assert.equal(e.hide, OLD.includes(e.id), e.id);
});

test("the server's design list matches the studio's, so printed codes check the right design", () => {
  assert.deepEqual(T.IDS, ids);
});

test("every design has its card image and thumbnail, and the new ones a print master", () => {
  for (const id of ids) {
    assert.ok(fs.existsSync(path.join(root, "assets", id + ".webp")), id + ".webp");
    assert.ok(fs.existsSync(path.join(root, "assets", "t-" + id + ".webp")), "t-" + id + ".webp");
  }
  for (const id of NEW) assert.ok(fs.existsSync(path.join(root, "assets", "cards99", id + ".jpg")), "cards99/" + id + ".jpg");
});

test("each new design places the words on its paper and opens letters on paper", () => {
  for (const id of NEW) {
    assert.match(studio, new RegExp(`\\.memoryCard \\.themeContent\\.${id}\\{left:`), id + " words");
    assert.match(studio, new RegExp(`\\.personalStationery\\.${id} \\.personalPaper\\{left:`), id + " letter paper");
    assert.match(studio, new RegExp(`${id}:"${id}"`), id + " class");
  }
});

test("the galleries and the hero offer only the new designs", () => {
  for (const page of ["gifts.html", "designs.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    for (const id of NEW) assert.ok(html.includes(`/studio?design=${id}"`), page + " " + id);
    for (const id of OLD) assert.ok(!html.includes(`/studio?design=${id}"`), page + " still offers " + id);
  }
});

test("a code's design: saved data always points at it and is never a custom design", () => {
  const out = T.fix({ m: 0, t: "Us", c: { bg: "#000" }, i: [] }, "jasmine");
  assert.equal(out.m, ids.indexOf("jasmine")); assert.equal(out.c, undefined); assert.equal(out.t, "Us");
  assert.equal(T.designOf(out), "jasmine");
  for (const d of T.DESIGNS) { const [l, t, r, b] = d.qr; assert.ok(l >= 0 && t >= 0 && r <= 1 && b <= 1 && r - l > 0.2 && b - t > 0.15, d.id); }
});
