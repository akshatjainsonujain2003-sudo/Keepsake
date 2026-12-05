// Run: node --test tests/*.test.js
// Memory card designs in the studio. A saved card link stores its design by position in the list,
// so designs may only ever be added at the end; every design needs its artwork, thumbnail and paper rules.
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, ".."), studio = fs.readFileSync(path.join(root, "studio.html"), "utf8");
const list = studio.slice(studio.indexOf("const templates=["), studio.indexOf("];", studio.indexOf("const templates=[")));
const ids = [...list.matchAll(/\{id:"([A-Za-z0-9]+)"/g)].map(m => m[1]);
const FIRST = ["laceAlbum", "envelope", "floralClip", "burgundyFloral", "blueBotanical", "greenLily", "rugGarden", "pinkPalace", "navyPaper", "swanLace", "fullMoon", "greenVinyl", "mistForest", "goldenHaze", "meadowLight", "terracottaArch"];
const NEW = ["sunPostcard", "velvetNote", "ginghamNote", "pressedLinen", "moonLace", "lemonLetter"];

test("the first sixteen designs keep their places, so old card links still open the right design", () => {
  assert.deepEqual(ids.slice(0, FIRST.length), FIRST);
  assert.deepEqual(ids.slice(FIRST.length), NEW);
});

test("every design has its card image and thumbnail", () => {
  for (const id of ids) {
    assert.ok(fs.existsSync(path.join(root, "assets", id + ".webp")), id + ".webp");
    assert.ok(fs.existsSync(path.join(root, "assets", "t-" + id + ".webp")), "t-" + id + ".webp");
  }
});

test("each new design places the words on its paper and opens letters on paper", () => {
  for (const id of NEW) {
    assert.match(studio, new RegExp(`\\.memoryCard \\.themeContent\\.${id}\\{left:`), id + " words");
    assert.match(studio, new RegExp(`\\.personalStationery\\.${id} \\.personalPaper\\{left:`), id + " letter paper");
    assert.match(studio, new RegExp(`${id}:"${id}"`), id + " class");
  }
});

test("photo designs open messages on a paper card, not straight on the photo", () => {
  assert.match(studio, /personalStationery \$\{theme\}\$\{tpl\.photo\?" photo":""\}/);
  assert.match(studio, /\.personalStationery\.photo \.personalPaper\{left:/);
});

test("the galleries offer every design", () => {
  for (const page of ["gifts.html", "designs.html"]) {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    for (const id of ids) assert.ok(html.includes(`/studio?design=${id}"`), page + " " + id);
  }
});
