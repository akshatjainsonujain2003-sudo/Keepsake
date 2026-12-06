// Builds the gift landing pages (search + AI-answer pages) from tools/gift-pages/pages.js.
// Run: node tools/gift-pages/build.js   (writes the .html files listed in pages.js)
const fs = require("fs"), path = require("path");
const root = path.resolve(__dirname, "../..");
const { SCENES, PAGES, UPDATED } = require("./pages.js");
const BASE = "https://getkeepsake.in";

const strip = s => String(s).replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/&#x27;/g, "'").replace(/\s+/g, " ").trim();
const attr = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const PRICE = { card: "₹99", play: "₹149", site: "₹299" };
const price = k => `<span data-price="${k}">${PRICE[k]}</span>`;
const fill = s => String(s).replace(/\{(card|play|site)\}/g, (_, k) => price(k));
const plain = s => strip(String(s).replace(/\{(card|play|site)\}/g, (_, k) => PRICE[k]));

const CSS = `.why{display:grid;grid-template-columns:repeat(4,1fr);gap:18px}.why div{background:#fff;border:1px solid #2a040915;border-radius:20px;padding:22px}.why h3{font:600 24px/1.2 "Cormorant Garamond",Georgia,serif;margin:0 0 8px}.why p{margin:0;font-size:15.5px;line-height:1.6}
.more{display:flex;flex-wrap:wrap;gap:10px}.more a{padding:10px 18px;border-radius:999px;border:1px solid #6b1a2455;color:var(--wine);text-decoration:none;font-size:15px;min-height:44px;display:inline-flex;align-items:center}.more a:hover{background:#6b1a2410}
.crumb{font-size:14px;opacity:.75;margin:0}.crumb a{color:inherit}
.answer{max-width:860px;margin:0 auto;background:#fff;border:1px solid #6b1a2422;border-radius:24px;padding:26px 28px;box-shadow:0 18px 40px -28px #4a0d1f55}
.answer h2{font:600 15px/1 "DM Sans",sans-serif;letter-spacing:.02em;color:#6e1a26;margin:0 0 10px}
.answer p{margin:0 0 12px;font-size:17px;line-height:1.65;color:#2a0409}.answer ul{margin:0;padding-left:20px;line-height:1.7}.answer li{margin:2px 0}
.list{counter-reset:i;display:grid;gap:14px;max-width:860px}.list>div{position:relative;background:#fff;border:1px solid #2a040915;border-radius:20px;padding:20px 22px 20px 70px}
.list>div::before{counter-increment:i;content:counter(i);position:absolute;left:20px;top:20px;width:34px;height:34px;border-radius:50%;background:#4a0d1f;color:#fff1ef;display:grid;place-items:center;font:600 15px/1 "DM Sans",sans-serif}
.list h3{font:600 23px/1.2 "Cormorant Garamond",Georgia,serif;margin:0 0 6px;color:#2a0409}.list p{margin:0;line-height:1.65}.list .tag{display:inline-block;margin-top:10px;font:600 13px/1 "DM Sans",sans-serif;color:#6e1a26}.list a{color:#6e1a26}
.ideas{display:grid;grid-template-columns:1fr 1fr;gap:16px}.ideas div{border-left:3px solid #c9984a;padding:6px 0 6px 18px}.ideas h3{font:600 22px/1.25 "Cormorant Garamond",Georgia,serif;margin:0 0 6px}.ideas p{margin:0;line-height:1.6}.ideas a{color:#6e1a26}
.tbl-wrap{overflow-x:auto;max-width:960px;border-radius:20px;border:1px solid #2a040918;background:#fff}
.tbl{width:100%;border-collapse:collapse;font-size:15.5px;min-width:560px}.tbl th,.tbl td{text-align:left;padding:14px 16px;border-bottom:1px solid #2a040912;vertical-align:top;line-height:1.5}.tbl thead th{background:#4a0d1f;color:#fff1ef;font:600 14.5px "DM Sans",sans-serif}.tbl tbody th{font-weight:600;color:#2a0409;white-space:nowrap}.tbl tr:last-child td,.tbl tr:last-child th{border-bottom:0}.tbl a{color:#6e1a26}
.scn{display:flex;gap:16px;overflow-x:auto;overscroll-behavior-x:none;scroll-snap-type:x mandatory;margin:0 -20px;padding:6px 20px 18px;scrollbar-width:none}.scn::-webkit-scrollbar{display:none}
.scn article{flex:none;width:min(76vw,280px);scroll-snap-align:center;border-radius:28px;padding:10px 10px 18px;background:var(--bg,#FFF6EE);border:1px solid #F6CFD3;text-align:center;display:flex;flex-direction:column}
.scn .ph{position:relative;display:block;aspect-ratio:600/1022;border-radius:22px;overflow:hidden;background:#2A0A12}.scn .ph img{width:100%;height:100%;object-fit:cover;display:block}
.scn .ph span{position:absolute;left:10px;top:10px;padding:5px 10px;border-radius:99px;background:#fffffff0;color:#4A0D1F;font:600 12.5px/1 "DM Sans",sans-serif}
.scn h3{margin:14px 6px 4px;font:700 21px/1.15 "Inter Tight",sans-serif;letter-spacing:-.02em;color:#4A0D1F}.scn p{margin:0 8px 14px;font-size:14.5px;line-height:1.45;color:#7E4A57}
.scn .cta{display:flex;gap:8px;justify-content:center;margin-top:auto}.scn .go{display:inline-flex;align-items:center;min-height:44px;padding:0 18px;border-radius:99px;background:#4A0D1F;color:#FFF1EF;font:600 14.5px "DM Sans",sans-serif;text-decoration:none}.scn .try{display:inline-flex;align-items:center;min-height:44px;padding:0 16px;border-radius:99px;border:1.5px solid #4A0D1F33;color:#4A0D1F;font:600 14.5px "DM Sans",sans-serif;text-decoration:none}
@media(min-width:980px){.scn{flex-wrap:wrap;overflow:visible;margin:0;padding:6px 0 18px}.scn article{width:258px}}
.gh-art.phones{gap:0;align-items:center}.gh-art.phones img{height:calc(var(--h) * 1.05);border-radius:22px;border:6px solid #fff;box-shadow:0 24px 40px -18px #4a0d1f88;filter:none;rotate:-5deg}.gh-art.phones img+img{rotate:6deg;margin-left:calc(var(--h) * -.12);margin-top:calc(var(--h) * .14)}
.prose{max-width:760px}.prose p{font-size:17px;line-height:1.7;margin:0 0 14px}.prose a{color:#6e1a26}
.upd{font-size:13.5px;opacity:.7;margin:14px 0 0}
@media(max-width:640px){.tbl-wrap{border:0;background:none;overflow:visible}.tbl{min-width:0}.tbl thead{display:none}.tbl,.tbl tbody,.tbl tr,.tbl th,.tbl td{display:block;width:auto}.tbl tr{background:#fff;border:1px solid #2a040918;border-radius:18px;padding:14px 16px;margin-bottom:12px}.tbl th,.tbl td{border:0;padding:3px 0}.tbl tbody th{font-size:17px;white-space:normal;margin-bottom:4px}.tbl td::before{content:attr(data-l) ': ';font-weight:600;color:#6e1a26}.tbl td[data-l='']::before{content:none}}
@media(max-width:900px){.why{grid-template-columns:1fr 1fr}}@media(max-width:560px){.why,.ideas{grid-template-columns:1fr}.list>div{padding:18px 18px 18px 62px}.list>div::before{left:16px}.answer{padding:22px 20px}}`;

const NAV = `<header class="nav"><div class="nav-in"><a class="brand" href="/gifts" aria-label="GetKeepsake home">Keepsake</a><a class="btn gold sm nav-cta" href="/builder">Make yours</a><button class="menu-btn" aria-expanded="false" aria-controls="menu" aria-label="Menu"><span></span><span></span></button><nav id="menu" class="nav-links" aria-label="Main"><a href="/gift-ideas">Gift ideas</a><a href="/scene-card">Scene cards</a><a href="/designs#websites">Websites</a><a href="/designs#cards">Cards</a><a href="/gifts#pricing">Pricing</a><a href="https://wa.me/918302791217?text=Hi%20Keepsake" target="_blank" rel="noopener">Contact</a><a href="/account">My account</a><a class="btn gold sm" href="/builder">Make yours</a></nav></div></header>`;

const tick = `<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.200 4.200L19 7" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const FOOT = `<footer class="kfoot">
  <div class="wrap">
    <div class="kf-top">
      <div class="kf-say">
        <p class="kf-pill"><b>Free</b> to design and preview</p>
        <h2 class="kf-h">Your story, one tap <em>away.</em></h2>
        <div class="kf-cta">
          <a class="kf-btn" href="/builder">Make yours <i><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/></svg></i></a>
          <a class="kf-btn ghost" href="https://wa.me/918302791217?text=Hi%20Keepsake" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.600 15.100L2 22l5-1.300A10 10 0 1 0 12 2Zm0 18.200a8.200 8.200 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Z"/></svg> WhatsApp us</a>
        </div>
      </div>
      <nav class="kf-links" aria-label="Footer">
        <div><h3>Make</h3><a href="/builder">A love-story website</a><a href="/scene-card">A scene card</a><a href="/studio">A memory card</a><a href="/designs">All designs</a><a href="/gifts#pricing">Pricing</a></div>
        <div><h3>For</h3><a href="/gift-ideas">All gift ideas</a><a href="/gifts/anniversary">Anniversary</a><a href="/gifts/birthday">Birthday</a><a href="/gifts/digital-birthday-card">Birthday card</a><a href="/gifts/girlfriend">Her</a><a href="/gifts/boyfriend">Him</a><a href="/gifts/wife">Wife</a><a href="/gifts/husband">Husband</a><a href="/gifts/sorry">Saying sorry</a><a href="/gifts/proposal">A proposal</a><a href="/gifts/long-distance">Long-distance</a><a href="/gifts/last-minute">Last minute</a><a href="/gifts/under-200">Under ₹200</a><a href="/gifts/valentines-week">Valentine's Week</a></div>
        <div><h3>GetKeepsake</h3><a href="/about">About us</a><a href="/love-website-makers">Compare makers</a><a href="/account">My account</a><a href="/digital-gifts">Digital gifts</a><a href="/shops">For businesses</a><a href="https://www.instagram.com/getkeepsake.in/" target="_blank" rel="noopener"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.200"/><circle cx="17.400" cy="6.600" r="1" fill="currentColor" stroke="none"/></svg> Instagram</a></div>
      </nav>
    </div>
    <ul class="kf-checks">
      <li>${tick} Ready in about 10 minutes</li><li>${tick} Pay once, from <span data-price="card">₹99</span></li><li>${tick} Edit it any time</li><li>${tick} Lock it with a password</li>
    </ul>
    <div class="kf-base">
      <a class="kf-brand" href="/gifts" aria-label="GetKeepsake">Keepsake</a>
      <p>Call or WhatsApp <a href="tel:+918302791217">+91 83027 91217</a></p>
      <p class="kf-legal">&copy; 2026 GetKeepsake <a href="/terms">Terms</a> <a href="/privacy">Privacy</a> <a href="/refunds">Refunds</a> <a href="/shipping">Delivery</a></p>
    </div>
  </div>
</footer>`;

function sceneCard(id, tag) {
  const s = SCENES[id];
  return `<article style="--bg:${s.bg}"><a class="ph" href="/templates/${id}" target="_blank" rel="noopener"><img src="/assets/${id}/showcase-2.webp" alt="${attr(s.alt)}" loading="lazy" width="600" height="1022"><span>${tag || s.tag}</span></a><h3>${s.name}</h3><p>${s.short}</p><div class="cta"><a class="try" href="/templates/${id}" target="_blank" rel="noopener">Try it</a><a class="go" href="/builder?tpl=${id}">Make yours</a></div></article>`;
}

function section(x, p) {
  const head = x.h ? `<div class="sec-head"><div>${x.eyebrow ? `<div class="eyebrow">${fill(x.eyebrow)}</div>` : ""}<h2 class="d">${fill(x.h)}</h2></div>${x.sub ? `<p>${fill(x.sub)}</p>` : ""}</div>` : "";
  let body = "";
  if (x.type === "list") body = `<div class="list">${x.items.map(i => `<div><h3>${fill(i.h)}</h3><p>${fill(i.p)}</p>${i.link ? `<a class="tag" href="${i.link[1]}">${i.link[0]}</a>` : ""}</div>`).join("")}</div>`;
  if (x.type === "ideas") body = `<div class="ideas">${x.items.map(i => `<div><h3>${i.h}</h3><p>${fill(i.p)}</p></div>`).join("")}</div>`;
  if (x.type === "why") body = `<div class="why">${x.items.map(i => `<div><h3>${i.h}</h3><p>${fill(i.p)}</p></div>`).join("")}</div>`;
  if (x.type === "scenes") body = `<div class="scn">${x.ids.map(i => Array.isArray(i) ? sceneCard(i[0], i[1]) : sceneCard(i)).join("")}</div>`;
  if (x.type === "table") body = `<div class="tbl-wrap"><table class="tbl"><thead><tr>${x.cols.map(c => `<th scope="col">${c}</th>`).join("")}</tr></thead><tbody>${x.rows.map(r => `<tr>${r.map((c, k) => k ? `<td data-l="${attr(x.cols[k])}">${fill(c)}</td>` : `<th scope="row">${fill(c)}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  if (x.type === "prose") body = `<div class="prose">${x.paras.map(t => `<p>${fill(t)}</p>`).join("")}</div>`;
  return `<section class="sec wrap"${x.id ? ` id="${x.id}"` : ""} style="padding-top:28px">${head}${body}${x.after ? `<p class="quick">${fill(x.after)}</p>` : ""}</section>`;
}

function build(p) {
  const url = BASE + p.path;
  const desc = p.desc;
  const crumbs = [["Home", "/"], ["Gifts", "/gifts"]].concat(p.crumb || []).concat([[p.crumbName || strip(p.h1), p.path]]);
  const graph = [
    { "@type": "WebPage", "@id": url, url, name: p.title, description: desc, isPartOf: { "@id": BASE + "/#website" }, about: { "@id": BASE + "/#org" }, inLanguage: p.lang || "en-IN", datePublished: p.published || UPDATED, dateModified: UPDATED, primaryImageOfPage: BASE + "/assets/" + p.art[0] + "/showcase-2.webp" },
    { "@type": "BreadcrumbList", itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c[0], item: BASE + c[1] })) },
    { "@type": "FAQPage", mainEntity: p.faq.map(q => ({ "@type": "Question", name: plain(q[0]), acceptedAnswer: { "@type": "Answer", text: plain(q[1]) } })) },
  ];
  const listSec = p.sections.find(s => s.type === "list" && s.itemList);
  if (listSec) graph.push({ "@type": "ItemList", name: strip(listSec.h), itemListOrder: "https://schema.org/ItemListUnordered", numberOfItems: listSec.items.length, itemListElement: listSec.items.map((i, k) => ({ "@type": "ListItem", position: k + 1, name: plain(i.h) })) });
  if (p.product) graph.push(p.product);
  const ld = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
  const lang = p.lang || "en-IN";
  const html = `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#FFF1EF"><title>${p.title}</title><meta name="description" content="${attr(desc)}"><link rel="canonical" href="${url}"><meta name="robots" content="index,follow,max-image-preview:large"><meta property="og:type" content="website"><meta property="og:site_name" content="GetKeepsake"><meta property="og:title" content="${attr(p.title)}"><meta property="og:description" content="${attr(desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="en_IN"><meta property="og:image" content="${BASE}/assets/og-image.jpg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:image" content="${BASE}/assets/og-image.jpg"><script type="application/ld+json">${ld.replace(/</g, "\\u003c")}</script><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500;1,600&family=DM+Sans:wght@400;500;600;700&family=Parisienne&display=swap"><link rel="stylesheet" href="/assets/ks3.css"><link rel="stylesheet" href="/assets/ks-gifts.v1.css">
<link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="192x192" href="/assets/icon-192.png"><link rel="icon" type="image/svg+xml" href="/assets/icon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png"><style>${CSS}</style><link rel="stylesheet" href="/assets/ks-berry.v3.css"><script src="/assets/ks-pixel.v1.js" defer></script><script src="/assets/ks-ref.v1.js" defer></script></head><body>
${NAV}<main><section class="gh"><div class="wrap gh-in"><div class="gh-copy"><p class="crumb"><a href="/gifts">Gifts</a> › <a href="/gift-ideas">Gift ideas</a></p><span class="gh-kick">${p.kick}</span><h1 class="d">${p.h1}</h1><p class="lead">${fill(p.lead)}</p><div class="cta-row"><a class="btn wine" href="${p.cta[1]}">${p.cta[0]}</a><a class="btn line-wine" href="${p.cta2[1]}">${p.cta2[0]}</a></div></div><div class="gh-art phones" aria-hidden="true"><img src="/assets/${p.art[0]}/showcase-2.webp" alt="" width="600" height="1022"><img src="/assets/${p.art[1]}/showcase-2.webp" alt="" width="600" height="1022"></div></div><div class="gh-floor"></div></section>
<section class="sec wrap" style="padding-top:44px"><div class="answer"><h2>${p.answerLabel || "The short answer"}</h2>${p.answer.map(t => `<p>${fill(t)}</p>`).join("")}${p.facts ? `<ul>${p.facts.map(f => `<li>${fill(f)}</li>`).join("")}</ul>` : ""}<p class="upd">Updated ${new Date(UPDATED + "T00:00:00Z").toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })} by the GetKeepsake team in Jaipur.</p></div></section>
${p.sections.map(s => section(s, p)).join("\n")}
<section class="faq wrap"><div class="faq-in"><div class="eyebrow" style="text-align:center">Good to know</div><h2 class="d">Questions</h2>${p.faq.map((q, i) => `<details${i ? "" : " open"}><summary>${q[0]}</summary><p>${fill(q[1])}</p></details>`).join("")}</div></section><section class="sec wrap" style="padding-top:20px"><div class="eyebrow">More gift ideas</div><nav class="more" aria-label="More gift ideas" style="margin-top:14px">${p.more.map(m => `<a href="${m[1]}">${m[0]}</a>`).join("")}</nav></section><section class="finale wrap"><div class="finale-box "><img src="/assets/fullMoon.webp" alt="" loading="lazy"><div class="finale-in"><h2 class="d">${p.finale || "Make it <em>tonight.</em>"}</h2><p>Designing is free. It goes live the moment you're happy with it.</p><div class="cta-row"><a class="btn gold" href="${p.cta[1]}">${p.cta[0]}</a><a class="btn line" href="/gift-ideas">More gift ideas</a></div></div></div></section></main>
${FOOT}
<script src="/assets/ks2.js" defer></script>
<script src="/assets/ks-sale.v2.js" defer></script>
</body></html>
`;
  const out = path.join(root, p.file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  return p.file;
}

if (require.main === module) console.log(PAGES.map(build).join("\n"));
module.exports = { build, strip, plain };
