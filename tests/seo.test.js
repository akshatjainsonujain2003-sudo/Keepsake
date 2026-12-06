// Run: node --test tests/*.test.js
// Consumer product pages must remain crawlable, canonical and present in the sitemap.
const test = require("node:test"), assert = require("node:assert/strict"), fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "..");
const config = JSON.parse(fs.readFileSync(path.join(root, "vercel.json"), "utf8"));
const seo = require("../api/seo.js");

test("consumer product landing pages are not redirected away", () => {
  const sources = config.redirects.map(r => r.source);
  assert.ok(!sources.includes("/memory-card"));
  assert.ok(!sources.includes("/love-story-website"));
});

test("consumer product landing pages are included in the sitemap page list", () => {
  assert.ok(seo.PAGES.includes("/memory-card"));
  assert.ok(seo.PAGES.includes("/love-story-website"));
});

test("product landing pages are distinct from the consumer overview", () => {
  assert.ok(seo.PAGES.includes("/gifts"));
  assert.ok(seo.PAGES.includes("/digital-gifts"));
  assert.ok(seo.PAGES.includes("/memory-card"));
  assert.ok(seo.PAGES.includes("/love-story-website"));
});

test("consumer gifts page does not invoke installed-PWA splash behavior", () => {
  const gifts = fs.readFileSync(path.join(root, "gifts.html"), "utf8");
  assert.ok(!gifts.includes('<link rel="manifest" href="/site.webmanifest">'));
});

test("every sitemap gift page exists, is canonical and has valid JSON-LD with an FAQ", () => {
  const gift = seo.PAGES.filter(p => /^\/(gifts\/|gift-ideas|scene-card|hi\/.*gift)/.test(p));
  assert.ok(gift.length >= 17);
  for (const p of gift) {
    const f = path.join(root, p.slice(1) + ".html");
    assert.ok(fs.existsSync(f), p + " has a file");
    const s = fs.readFileSync(f, "utf8");
    assert.ok(s.includes(`<link rel="canonical" href="https://getkeepsake.in${p}">`), p + " canonical");
    const blocks = [...s.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
    const types = blocks.flatMap(b => (b["@graph"] || [b]).map(x => x["@type"]));
    assert.ok(types.includes("FAQPage"), p + " has FAQPage");
    assert.ok(!/ratingValue|reviewCount|"Review"/.test(s), p + " has no review markup");
  }
});

test("the scene card has its own product page with a ₹149 offer and is in llms.txt", () => {
  const s = fs.readFileSync(path.join(root, "scene-card.html"), "utf8");
  assert.match(s, /"price":"149","priceCurrency":"INR"/);
  const llms = fs.readFileSync(path.join(root, "llms.txt"), "utf8");
  assert.ok(llms.includes("https://getkeepsake.in/scene-card"));
});

test("generated gift pages are up to date with tools/gift-pages", () => {
  const { PAGES } = require("../tools/gift-pages/pages.js");
  for (const p of PAGES) assert.ok(seo.PAGES.includes(p.path), p.path + " in sitemap");
});

test("no price placeholders are left in generated gift pages", () => {
  const { PAGES } = require("../tools/gift-pages/pages.js");
  for (const p of PAGES) assert.ok(!/\{(card|play|site)\}/.test(fs.readFileSync(path.join(root, p.file), "utf8")), p.file);
});
