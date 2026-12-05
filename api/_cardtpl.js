// Memory card designs shared by the studio, the prepaid QR codes and Card HQ. Not a route.
// IDS is the studio's design list in the same order (studio.html "const templates"). A saved card stores its design
// by position in that list, so designs are only ever added at the end. A test checks the two lists match.
// DESIGNS are the ₹99 card designs on offer, each with where its QR is printed (qr: left, top, right, bottom as a
// share of the card) and its colours (ink: QR dots, accent: QR corners and frame).
const IDS = ["laceAlbum", "envelope", "floralClip", "burgundyFloral", "blueBotanical", "greenLily", "rugGarden", "pinkPalace", "navyPaper", "swanLace", "fullMoon", "greenVinyl", "mistForest", "goldenHaze", "meadowLight", "terracottaArch", "sunPostcard", "velvetNote", "ginghamNote", "pressedLinen", "moonLace", "lemonLetter", "swanSong", "sealedLove", "whiteRoses", "lilyLace", "hibiscusAlbum", "stargazer", "plumGarden", "sakuraOval", "persianRed", "blueToile", "sunMoon", "lotusMela", "roseRug", "sunflowerRug", "marigold", "hibiscusBow", "jasmine", "velvetLily"];
const DESIGNS = [
 {
  "id": "swanSong",
  "name": "Swan Song",
  "qr": [
   0.2389,
   0.3141,
   0.7611,
   0.725
  ],
  "ink": "#45301f",
  "accent": "#8a5f45",
  "title": "#5b3a29",
  "dark": false
 },
 {
  "id": "sealedLove",
  "name": "Sealed With Love",
  "qr": [
   0.1444,
   0.1812,
   0.8306,
   0.5
  ],
  "ink": "#4a1018",
  "accent": "#8e1b2b",
  "title": "#7a1424",
  "dark": false
 },
 {
  "id": "whiteRoses",
  "name": "White Roses",
  "qr": [
   0.2028,
   0.3969,
   0.7889,
   0.6297
  ],
  "ink": "#2f3b28",
  "accent": "#a8873a",
  "title": "#3f5a35",
  "dark": false
 },
 {
  "id": "lilyLace",
  "name": "Lily & Lace",
  "qr": [
   0.2,
   0.3563,
   0.7889,
   0.5969
  ],
  "ink": "#4a1018",
  "accent": "#8e1b2b",
  "title": "#7a1424",
  "dark": false
 },
 {
  "id": "hibiscusAlbum",
  "name": "Hibiscus Album",
  "qr": [
   0.2361,
   0.2703,
   0.7611,
   0.4656
  ],
  "ink": "#4a1018",
  "accent": "#8e1b2b",
  "title": "#7a1424",
  "dark": false
 },
 {
  "id": "stargazer",
  "name": "Stargazer",
  "qr": [
   0.2028,
   0.3688,
   0.8028,
   0.6813
  ],
  "ink": "#33331c",
  "accent": "#6b7a3a",
  "title": "#5a1735",
  "dark": false
 },
 {
  "id": "plumGarden",
  "name": "Plum Garden",
  "qr": [
   0.1556,
   0.2672,
   0.8361,
   0.7266
  ],
  "ink": "#3a2436",
  "accent": "#8a5a8f",
  "title": "#4b2a5e",
  "dark": false
 },
 {
  "id": "sakuraOval",
  "name": "Sakura Oval",
  "qr": [
   0.2472,
   0.3234,
   0.75,
   0.5594
  ],
  "ink": "#5a2a36",
  "accent": "#c77a90",
  "title": "#9a3d58",
  "dark": false
 },
 {
  "id": "persianRed",
  "name": "Persian Red",
  "qr": [
   0.2028,
   0.2812,
   0.7972,
   0.7344
  ],
  "ink": "#4a1a14",
  "accent": "#a3342a",
  "title": "#7a1a1a",
  "dark": false
 },
 {
  "id": "blueToile",
  "name": "Blue Toile",
  "qr": [
   0.2306,
   0.3312,
   0.7722,
   0.7188
  ],
  "ink": "#1e2a4f",
  "accent": "#2f4b9a",
  "title": "#1e3270",
  "dark": false
 },
 {
  "id": "sunMoon",
  "name": "Sun & Moon",
  "qr": [
   0.1639,
   0.3609,
   0.8333,
   0.7031
  ],
  "ink": "#5a3a18",
  "accent": "#b8862a",
  "title": "#8a5a12",
  "dark": false
 },
 {
  "id": "lotusMela",
  "name": "Lotus Mela",
  "qr": [
   0.0306,
   0.2047,
   0.5028,
   0.5891
  ],
  "ink": "#4a1a2a",
  "accent": "#c2306a",
  "title": "#8e1b4a",
  "dark": false
 },
 {
  "id": "roseRug",
  "name": "Rose Rug",
  "qr": [
   0.2528,
   0.3672,
   0.7611,
   0.625
  ],
  "ink": "#5a1a30",
  "accent": "#c43a6e",
  "title": "#9a1f4f",
  "dark": false
 },
 {
  "id": "sunflowerRug",
  "name": "Sunflower Rug",
  "qr": [
   0.3417,
   0.4156,
   0.8333,
   0.6484
  ],
  "ink": "#4a3010",
  "accent": "#a8741a",
  "title": "#7a4a10",
  "dark": false
 },
 {
  "id": "marigold",
  "name": "Marigold",
  "qr": [
   0.225,
   0.2719,
   0.7778,
   0.7328
  ],
  "ink": "#5a3010",
  "accent": "#d0701a",
  "title": "#a3470f",
  "dark": false
 },
 {
  "id": "hibiscusBow",
  "name": "Hibiscus Bow",
  "qr": [
   0.175,
   0.2672,
   0.8222,
   0.7953
  ],
  "ink": "#4a1424",
  "accent": "#9b1b3a",
  "title": "#7a1430",
  "dark": false
 },
 {
  "id": "jasmine",
  "name": "Jasmine",
  "qr": [
   0.2444,
   0.3219,
   0.75,
   0.6703
  ],
  "ink": "#2e3a2a",
  "accent": "#6a8a5a",
  "title": "#3e5a3a",
  "dark": false
 },
 {
  "id": "velvetLily",
  "name": "Velvet Lily",
  "qr": [
   0.2306,
   0.2516,
   0.7611,
   0.7172
  ],
  "ink": "#4a1018",
  "accent": "#7a1424",
  "title": "#f6e3c8",
  "dark": true
 }
];
const BY = Object.fromEntries(DESIGNS.map(d => [d.id, d]));
const has = id => Object.prototype.hasOwnProperty.call(BY, String(id || ""));
const get = id => has(id) ? BY[id] : null;
const indexOf = id => IDS.indexOf(String(id || ""));
// A card made from a printed code always keeps the code's design: its saved data points at that design and is never a custom design.
function fix(data, id) {
  const i = indexOf(id); if (i < 0 || !data || typeof data !== "object") return data;
  const out = { ...data, m: i }; delete out.c; if (Array.isArray(out.i) === false && data.c) out.i = [];
  return out;
}
const designOf = data => data && typeof data === "object" && !data.c && Number.isInteger(data.m) ? IDS[data.m] || "" : "";
module.exports = { IDS, DESIGNS, has, get, indexOf, fix, designOf };
