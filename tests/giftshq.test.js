// Run: node --test tests/*.test.js
// Gifts HQ: the gift data (customers, sign-ins, unfinished payments) and the fixes on a keepsake or a customer.
const test = require("node:test"), assert = require("node:assert/strict"), path = require("path"), crypto = require("crypto");
const kv = new Map(), z = new Map(), sets = new Map(), lists = new Map();
const glob = p => new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*") + "$");
const cmd = async (c, ...a) => {
  switch (c) {
    case "GET": return kv.has(a[0]) ? kv.get(a[0]) : null;
    case "MGET": return a.map(k => kv.has(k) ? kv.get(k) : null);
    case "SET": if (a.includes("NX") && kv.has(a[0])) return null; kv.set(a[0], String(a[1])); return "OK";
    case "DEL": return a.reduce((n, k) => n + (kv.delete(k) ? 1 : 0), 0);
    case "SCAN": { const re = glob(a[2]); return ["0", [...kv.keys()].filter(k => re.test(k))]; }
    case "ZADD": { const m = z.get(a[0]) || new Map(); m.set(a[2], +a[1]); z.set(a[0], m); return 1; }
    case "ZRANGE": { const r = [...(z.get(a[0]) || new Map())].sort((x, y) => x[1] - y[1]).map(x => x[0]); if (a.includes("REV")) r.reverse(); return r.slice(+a[1], +a[2] < 0 ? undefined : +a[2] + 1); }
    case "SADD": { const s = sets.get(a[0]) || new Set(); s.add(a[1]); sets.set(a[0], s); return 1; }
    case "SREM": { const s = sets.get(a[0]); return s && s.delete(a[1]) ? 1 : 0; }
    case "SMEMBERS": return [...(sets.get(a[0]) || [])];
    case "LPUSH": { const l = lists.get(a[0]) || []; l.unshift(a[1]); lists.set(a[0], l); return l.length; }
    case "LTRIM": { const l = lists.get(a[0]) || []; lists.set(a[0], l.slice(+a[1], +a[2] + 1)); return "OK"; }
    case "LRANGE": return (lists.get(a[0]) || []).slice(+a[1], +a[2] + 1);
    case "INCR": { const n = (+kv.get(a[0]) || 0) + 1; kv.set(a[0], String(n)); return n; }
    case "EXPIRE": return 1;
  }
  throw new Error("unmocked " + c);
};
const fake = { ok: () => true, cmd, rid: () => "x" + Math.random().toString(36).slice(2, 8), getj: async k => { const v = await cmd("GET", k); return v ? JSON.parse(v) : null; }, setj: (k, v, ...x) => cmd("SET", k, JSON.stringify(v), ...x), reply: () => {} };
require.cache[path.resolve(__dirname, "../api/_db.js")] = { id: "db", filename: "db", loaded: true, exports: fake };
const G = require("../api/_gifts.js"), X = require("../api/_giftfix.js");
const sha = v => crypto.createHash("sha256").update(v).digest("hex");
const put = (k, v) => kv.set(k, JSON.stringify(v));

const asha = sha("asha@example.com"), ravi = sha("ravi@example.com"), shop = sha("shop@example.com"), newbie = sha("new@example.com");
const now = Date.now();
put("customer:" + asha, { name: "Asha", email: "asha@example.com", phone: "+919800000001", created: now - 9e6, lastLogin: now - 1e5, logins: 4 });
put("customer:" + ravi, { name: "Ravi", email: "ravi@example.com", phone: "", created: now - 8e6 });
put("customer:" + shop, { name: "Shop", email: "shop@example.com", created: now - 7e6 });
put("customer:" + newbie, { name: "New", email: "new@example.com", created: now - 1e6 });
put("customer-phone:+919800000001", asha);
put("customer-memory:site0001", { kind: "site", owner: asha, title: "Our story", paid: true, created: now - 5e6, data: { tpl: "wildflower" }, orders: ["order_aaa111"], lock: { salt: "s", hash: "h", style: "pin", hint: "our day" } });
put("customer-memory:card0001", { kind: "card", owner: ravi, title: "For Meera", paid: false, created: now - 4e6, data: { i: [], m: 22, c: { x: 1 } } });
put("customer-memory:shop0001", { kind: "biz", owner: shop, title: "Cafe", paid: true, created: now - 3e6 });
put("order:order_aaa111", { memory: "site0001", owner: asha, name: "Asha", email: "asha@example.com", kind: "site", plan: "digital", amount: 299, status: "paid", paidAt: now - 2e6, created: now - 2e6 });
z.set("orders-paid", new Map([["order_aaa111", now - 2e6]]));
put("order:order_bbb222", { memory: "card0001", owner: ravi, name: "Ravi", email: "ravi@example.com", kind: "card", plan: "digital", amount: 99, status: "created", created: now - 1e6 });
put("order:order_ccc333", { memory: "shop0001", owner: shop, kind: "biz", plan: "digital", amount: 1000, status: "created", created: now - 1e6 });
sets.set("customer-memories:" + ravi, new Set(["card0001"]));
lists.set("gift-logins", [JSON.stringify({ id: asha, how: "login", at: now - 1e5 }), JSON.stringify({ id: shop, how: "login", at: now - 2e5 })]);

test("gift data: customers leave out shop owners but keep new sign-ups, with sign-ins", async () => {
  const d = await G.data();
  assert.deepEqual(d.people.map(p => p.name).sort(), ["Asha", "New", "Ravi"]);
  const a = d.people.find(p => p.name === "Asha");
  assert.equal(a.spent, 299); assert.equal(a.logins, 4); assert.equal(a.pages, 1);
  assert.deepEqual(d.logins.map(l => l.id), [asha], "shop owner's sign-in is left out");
  assert.deepEqual(d.pages.map(p => p.id).sort(), ["card0001", "site0001"]);
  assert.equal(d.pages.find(p => p.id === "site0001").locked, true);
  assert.deepEqual(d.pending.map(o => o.id), ["order_bbb222"], "only unfinished gift payments");
  assert.equal(d.pending[0].nowLive, false);
});

test("keepsake detail shows owner, payments and lock but never the password hash", async () => {
  const r = await X.keepsake("site0001");
  assert.equal(r.keepsake.owner.email, "asha@example.com"); assert.equal(r.keepsake.orders[0].amount, 299);
  assert.deepEqual(r.keepsake.lock, { style: "pin", hint: "our day" }); assert.equal(r.keepsake.tpl, "wildflower");
  assert.ok(!JSON.stringify(r).includes('"hash"'));
  assert.equal((await X.keepsake("shop0001")).status, 404, "business pages are not gifts");
  assert.equal((await X.keepsake("../x")).status, 404);
});

test("fixes: make live, remove password, rename, design, move owner, and a log of each", async () => {
  assert.match((await X.fix({ id: "site0001", op: "live" })).error, /already live/);
  assert.ok((await X.fix({ id: "card0001", op: "live", note: "paid on UPI" })).ok);
  let m = JSON.parse(kv.get("customer-memory:card0001"));
  assert.equal(m.paid, true); assert.equal(m.plan, "digital"); assert.match(m.hqLog[0].note, /UPI/);
  assert.ok((await X.fix({ id: "site0001", op: "unlock" })).ok);
  assert.equal(JSON.parse(kv.get("customer-memory:site0001")).lock, undefined);
  assert.match((await X.fix({ id: "site0001", op: "unlock" })).error, /no password/);
  assert.ok((await X.fix({ id: "site0001", op: "title", value: "Our <b>story</b>" })).ok);
  assert.equal(JSON.parse(kv.get("customer-memory:site0001")).title, "Our bstory/b");
  assert.match((await X.fix({ id: "site0001", op: "design", value: "swanSong" })).error, /Only memory cards/);
  assert.match((await X.fix({ id: "card0001", op: "design", value: "nope" })).error, /Choose one/);
  assert.ok((await X.fix({ id: "card0001", op: "design", value: "sealedLove" })).ok);
  m = JSON.parse(kv.get("customer-memory:card0001"));
  assert.equal(require("../api/_cardtpl.js").designOf(m.data), "sealedLove"); assert.equal(m.data.c, undefined);
  assert.equal((await X.fix({ id: "card0001", op: "owner", value: "nobody@example.com" })).status, 404);
  assert.ok((await X.fix({ id: "card0001", op: "owner", value: "Asha@Example.com" })).ok);
  m = JSON.parse(kv.get("customer-memory:card0001"));
  assert.equal(m.owner, asha); assert.ok(sets.get("customer-memories:" + asha).has("card0001")); assert.ok(!sets.get("customer-memories:" + ravi).has("card0001"));
  assert.equal(m.hqLog.length, 3);
  assert.ok((await X.fix({ id: "card0001", op: "offline" })).ok);
  assert.equal(JSON.parse(kv.get("customer-memory:card0001")).paid, false);
  assert.match((await X.fix({ id: "card0001", op: "delete" })).error, /Unknown/);
});

test("sign-in link works with the normal password reset and lasts 30 minutes", async () => {
  const r = await X.loginLink(asha);
  const token = decodeURIComponent(r.link.split("token=")[1]);
  assert.match(r.link, /^https:\/\/getkeepsake\.in\/reset-password\?token=/);
  const rec = JSON.parse(kv.get("customer-reset:" + sha(token)));
  assert.equal(rec.id, asha);
  assert.match((await X.loginLink("zz")).error, /not found/);
});

test("customer name and phone: the number can't belong to someone else", async () => {
  assert.match((await X.saveCustomer({ id: ravi, name: "Ravi K", phone: "98000 00001" })).error, /Another account/);
  assert.match((await X.saveCustomer({ id: ravi, name: "Ravi K", phone: "123" })).error, /10-digit/);
  assert.ok((await X.saveCustomer({ id: ravi, name: "Ravi K", phone: "98000 00002" })).ok);
  assert.equal(JSON.parse(kv.get("customer-phone:+919800000002")), ravi);
  assert.ok((await X.saveCustomer({ id: ravi, name: "Ravi K", phone: "" })).ok);
  assert.equal(kv.has("customer-phone:+919800000002"), false);
});

test("checking a payment never marks it paid without Razorpay", async () => {
  delete process.env.RAZORPAY_KEY_ID;
  assert.match((await X.checkPayment("order_bbb222")).error, /Razorpay keys/);
  assert.equal((await X.checkPayment("order_ccc333")).status, 404, "business orders are left alone");
  assert.equal(JSON.parse(kv.get("order:order_bbb222")).status, "created");
});
