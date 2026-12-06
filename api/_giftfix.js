// Gifts HQ: look at one keepsake or customer and fix common problems. Not a route: called from api/admin.js ("gifts-*" actions).
// Every fix on a keepsake is written to memory.hqLog (last 20), so the owner can see what was changed and when.
const crypto = require("crypto");
const db = require("./_db");
const T = require("./_cardtpl");
const pay = require("./_pay");

const ID = /^[a-z0-9]{8,16}$/i, CUST = /^[a-f0-9]{16,128}$/;
const clip = (v, n) => String(v == null ? "" : v).replace(/[<>]/g, "").trim().slice(0, n);
const sha = v => crypto.createHash("sha256").update(v).digest("hex");
const urlFor = (kind, id) => (kind === "site" ? "/s/" : "/m/") + id;
function phoneOf(v) {
  const d = String(v || "").replace(/\D/g, "");
  if (d.length === 10) return "+91" + d;
  if (d.length === 12 && d.startsWith("91")) return "+" + d;
  return "";
}
async function giftMemory(id) {
  if (!ID.test(String(id || ""))) return null;
  const m = await db.getj("customer-memory:" + id);
  return m && (m.kind === "site" || m.kind === "card") ? m : null;
}
const who = u => u ? { name: u.name || "", email: u.email || "", phone: u.phone || "" } : null;

// Everything about one keepsake that helps answer a customer.
async function keepsake(id) {
  const m = await giftMemory(id); if (!m) return { status: 404, error: "Keepsake not found." };
  const [u, views] = await Promise.all([m.owner ? db.getj("customer:" + m.owner) : null, db.cmd("GET", "customer-memory-views:" + id)]);
  const orders = (await Promise.all((m.orders || []).map(async oid => { const o = await db.getj("order:" + oid); return o && { id: oid, amount: +o.amount || 0, plan: o.plan, paidAt: o.paidAt || 0, status: o.status, ref: o.ref || "", ship: o.ship || "", tracking: o.tracking || "" }; }))).filter(Boolean).reverse();
  const design = m.kind === "card" ? (m.design || T.designOf(m.data)) : "";
  return { keepsake: {
    id, kind: m.kind, title: m.title || "Untitled keepsake", url: urlFor(m.kind, id), live: m.paid !== false, plan: m.plan || "",
    created: +m.created || 0, updated: +m.updated || +m.created || 0, activatedAt: +m.activatedAt || 0, views: +views || 0,
    design, designName: design && T.get(design) ? T.get(design).name : "", designLocked: !!m.design, prepaid: m.prepaid || "",
    lock: m.lock ? { style: m.lock.style || "word", hint: m.lock.hint || "" } : null, tpl: m.kind === "site" && m.data ? m.data.tpl || "" : "", product: m.product || "",
    owner_id: m.owner || "", owner: who(u), orders, log: (m.hqLog || []).slice().reverse()
  } };
}

// One fix on a keepsake. op: live | offline | unlock | title | owner | design
async function fix(b) {
  const id = String(b.id || ""), m = await giftMemory(id); if (!m) return { status: 404, error: "Keepsake not found." };
  const k = "customer-memory:" + id, op = String(b.op || ""), now = Date.now(); let note = "";
  if (op === "live") {
    if (m.paid !== false) return { error: "This keepsake is already live." };
    m.paid = true; m.activatedAt = m.activatedAt || now; m.plan = m.plan || "digital"; m.freeFromHq = now;
    note = "Made live without payment" + (clip(b.note, 80) ? ": " + clip(b.note, 80) : "");
  } else if (op === "offline") {
    if (m.paid === false) return { error: "This keepsake is already offline." };
    m.paid = false; note = "Taken offline" + (clip(b.note, 80) ? ": " + clip(b.note, 80) : "");
  } else if (op === "unlock") {
    if (!m.lock) return { error: "This keepsake has no password." };
    delete m.lock; note = "Password removed";
  } else if (op === "title") {
    const t = clip(b.value, 80); if (t.length < 1) return { error: "Type a name for the keepsake." };
    note = "Renamed from “" + (m.title || "") + "”"; m.title = t;
  } else if (op === "owner") {
    const email = clip(b.value, 254).toLowerCase(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { error: "Type the email address of the customer's account." };
    const to = sha(email), u = await db.getj("customer:" + to); if (!u) return { status: 404, error: "No account uses that email. Ask the customer to sign up first." };
    if (to === m.owner) return { error: "It already belongs to that account." };
    const old = await db.getj("customer:" + m.owner);
    if (m.owner) await db.cmd("SREM", "customer-memories:" + m.owner, id);
    await db.cmd("SADD", "customer-memories:" + to, id);
    note = "Moved from " + ((old && old.email) || "no account") + " to " + email; m.owner = to; m.ownerName = u.name || "";
  } else if (op === "design") {
    if (m.kind !== "card") return { error: "Only memory cards have a card design." };
    if (!T.has(b.value)) return { error: "Choose one of the memory card designs." };
    m.data = T.fix(m.data || { i: [] }, b.value); if (m.design) m.design = b.value;
    note = "Design changed to " + T.get(b.value).name;
  } else return { error: "Unknown fix." };
  m.hqLog = [...(m.hqLog || []), { at: now, note }].slice(-20);
  await db.setj(k, m);
  return { ok: true, note };
}

// A one-time password reset link for a customer who can't sign in, to send them on WhatsApp. Works for 30 minutes, like the emailed one.
async function loginLink(id) {
  if (!CUST.test(String(id || ""))) return { error: "Customer not found." };
  const u = await db.getj("customer:" + id); if (!u) return { status: 404, error: "Customer not found." };
  const token = crypto.randomBytes(32).toString("base64url");
  await db.setj("customer-reset:" + sha(token), { id, created: Date.now(), hq: true }, "EX", 1800);
  return { link: "https://getkeepsake.in/reset-password?token=" + encodeURIComponent(token), name: u.name || "", phone: u.phone || "", email: u.email || "" };
}

// Fix a customer's name or mobile number. The mobile number is also how they sign in, so it must not belong to someone else.
async function saveCustomer(b) {
  const id = String(b.id || ""); if (!CUST.test(id)) return { error: "Customer not found." };
  const u = await db.getj("customer:" + id); if (!u) return { status: 404, error: "Customer not found." };
  const name = clip(b.name, 80); if (name.length < 2) return { error: "Type the customer's name." };
  const raw = clip(b.phone, 30), phone = phoneOf(raw);
  if (raw && !phone) return { error: "Type a 10-digit Indian mobile number, or leave it empty." };
  if (phone !== (u.phone || "")) {
    if (phone) { const other = await db.getj("customer-phone:" + phone); if (other && other !== id) return { error: "Another account already uses this mobile number." }; }
    if (u.phone) await db.cmd("DEL", "customer-phone:" + u.phone);
    if (phone) await db.setj("customer-phone:" + phone, id);
  }
  u.name = name; u.phone = phone; await db.setj("customer:" + id, u);
  return { ok: true, customer: { id, name, phone, email: u.email || "" } };
}

// A payment that was started but never finished: ask Razorpay whether money was actually taken. If it was, finish the order
// exactly like a normal payment (the keepsake goes live). Nothing is marked paid unless Razorpay says the payment was captured.
async function checkPayment(orderId) {
  orderId = String(orderId || ""); if (!/^order_\w{3,40}$/.test(orderId)) return { error: "Bad order." };
  const o = await db.getj("order:" + orderId); if (!o || !(o.kind === "site" || o.kind === "card")) return { status: 404, error: "Order not found." };
  if (o.status === "paid") return { ok: true, paid: true, already: true };
  if (!pay.configured()) return { error: "Razorpay keys aren't set in Vercel, so the payment can't be checked here." };
  const auth = Buffer.from(process.env.RAZORPAY_KEY_ID + ":" + process.env.RAZORPAY_KEY_SECRET).toString("base64");
  let j;
  try { const r = await fetch("https://api.razorpay.com/v1/orders/" + orderId + "/payments", { headers: { Authorization: "Basic " + auth } }); j = await r.json(); if (!r.ok) return { error: (j.error && j.error.description) || "Razorpay didn't answer. Try again." }; }
  catch (e) { return { error: "Couldn't reach Razorpay. Try again." }; }
  const items = (j && j.items) || [], got = items.find(p => p.status === "captured");
  if (!got) return { ok: true, paid: false, tries: items.length, failed: items.filter(p => p.status === "failed").length };
  await pay.markPaid(orderId, got.id);
  return { ok: true, paid: true, paymentId: got.id };
}

async function handle(b) {
  switch (b.action) {
    case "gifts-keepsake": return keepsake(b.id);
    case "gifts-fix": return fix(b);
    case "gifts-login-link": return loginLink(b.id);
    case "gifts-customer-save": return saveCustomer(b);
    case "gifts-check-payment": return checkPayment(b.order);
  }
  return { error: "Unknown action." };
}
module.exports = { handle, keepsake, fix, loginLink, saveCustomer, checkPayment };
