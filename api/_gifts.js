// Gift-only owner analytics. Business (kind=biz) orders/pages are intentionally excluded.
const db=require("./_db");
const DAY=864e5,IST=5.5*36e5;
const dayKey=t=>new Date(t+IST).toISOString().slice(0,10);
const startOfDay=t=>{const d=new Date(t+IST);d.setUTCHours(0,0,0,0);return d.getTime()-IST;};
async function mget(keys){const out=[];for(let i=0;i<keys.length;i+=200)out.push(...await db.cmd("MGET",...keys.slice(i,i+200)));return out.map(v=>{try{return v?JSON.parse(v):null;}catch(e){return null;}});}
async function scan(pattern,cap=5000){let cur="0",keys=[];do{const r=await db.cmd("SCAN",cur,"MATCH",pattern,"COUNT",500);cur=String(r[0]);keys.push(...r[1]);}while(cur!=="0"&&keys.length<cap);return [...new Set(keys)].slice(0,cap);}
const isGift=o=>!!o&&(o.kind==="site"||o.kind==="card");
async function orders(limit=4000){const ids=await db.cmd("ZRANGE","orders-paid",0,limit-1,"REV");const os=await mget(ids.map(id=>"order:"+id));return ids.map((id,i)=>os[i]&&{id,...os[i]}).filter(isGift);}
function buildSummary(os){
 const now=Date.now(),today=startOfDay(now),since=from=>os.filter(o=>(+o.paidAt||0)>=from),rev=rows=>rows.reduce((n,o)=>n+(+o.amount||0),0);
 const days=Array.from({length:30},(_,i)=>{const t=today-(29-i)*DAY;return{d:dayKey(t),v:0,n:0};}),ix=Object.fromEntries(days.map((d,i)=>[d.d,i]));
 for(const o of os){const i=ix[dayKey(+o.paidAt||0)];if(i!==undefined){days[i].v+=+o.amount||0;days[i].n++;}}
 const mix={site:{n:0,rev:0},card:{n:0,rev:0}};for(const o of os){mix[o.kind].n++;mix[o.kind].rev+=+o.amount||0;}
 const referred=os.filter(o=>o.ref),owners=new Set(os.map(o=>o.owner).filter(Boolean));
 return{today:{n:since(today).length,rev:rev(since(today))},week:{n:since(today-6*DAY).length,rev:rev(since(today-6*DAY))},month:{n:since(today-29*DAY).length,rev:rev(since(today-29*DAY))},all:{n:os.length,rev:rev(os),limited:os.length>=4000},mix,days,customers:owners.size,referral:{n:referred.length,rev:rev(referred)},unattributed:{n:os.length-referred.length,rev:rev(os.filter(o=>!o.ref))},recent:os.slice(0,8)};
}
// One pass over every saved keepsake: gift rows (websites and cards) plus the owners of business pages, so shop owners stay out of the customer list.
async function scanMemories(){
 const keys=(await scan("customer-memory:*")).filter(k=>/^customer-memory:[a-z0-9]{8,16}$/i.test(k)),ms=await mget(keys),biz=new Set(),gift=[];
 keys.forEach((k,i)=>{const m=ms[i];if(!m)return;if(m.kind==="biz"){if(m.owner)biz.add(m.owner);return;}if(m.kind==="site"||m.kind==="card")gift.push([k.slice(16),m]);});
 return{gift,biz};
}
async function pagesFrom(gift){
 const ids=gift.map(x=>x[0]),rows=gift.map(x=>x[1]),views=await db.cmd("MGET",...(ids.length?ids.map(id=>"customer-memory-views:"+id):["-"]));
 const owners=[...new Set(rows.map(m=>m.owner).filter(Boolean))],us=await mget(owners.map(id=>"customer:"+id)),U=Object.fromEntries(owners.map((id,i)=>[id,us[i]||{}]));
 return ids.map((id,i)=>{const m=rows[i],u=U[m.owner]||{};return{id,kind:m.kind,title:m.title||"Untitled keepsake",owner_id:m.owner||"",owner:{name:u.name||m.ownerName||"",email:u.email||"",phone:u.phone||""},created:+m.created||0,updated:+m.updated||+m.created||0,views:+views[i]||0,live:m.paid!==false,plan:m.plan||"",design:m.design||"",tpl:(m.data&&m.data.tpl)||"",locked:!!m.lock,prepaid:m.prepaid||"",url:(m.kind==="site"?"/s/":"/m/")+id};}).sort((a,b)=>b.updated-a.updated);
}
async function pages(){return pagesFrom((await scanMemories()).gift);}
// Gift customers: everyone with a keepsake or a gift order, plus new sign-ups who haven't made anything yet. Shop owners (business pages only) are left out.
async function people(os,ps,biz){
 if(!os)os=await orders();if(!ps||!biz){const s=await scanMemories();ps=ps||await pagesFrom(s.gift);biz=biz||s.biz;}
 const keys=(await scan("customer:*")).filter(k=>/^customer:[a-f0-9]{16,128}$/.test(k)),us=await mget(keys),spend={},count={};
 for(const o of os){if(o.owner){spend[o.owner]=(spend[o.owner]||0)+(+o.amount||0);count[o.owner]=(count[o.owner]||0)+1;}}
 return keys.map((k,i)=>{const u=us[i];if(!u)return null;const id=k.slice(9),mine=ps.filter(p=>p.owner_id===id);if(!mine.length&&!spend[id]&&biz.has(id))return null;return{id,name:u.name||"",email:u.email||"",phone:u.phone||"",created:+u.created||0,lastLogin:+u.lastLogin||0,logins:+u.logins||0,spent:spend[id]||0,orders:count[id]||0,pages:mine.length,live:mine.filter(p=>p.live).length};}).filter(Boolean).sort((a,b)=>b.created-a.created);
}
// Sign-ins and sign-ups, newest first (kept since this was added; see customer-auth.js).
async function logins(ids){const rows=(await db.cmd("LRANGE","gift-logins",0,299)||[]).map(x=>{try{return JSON.parse(x);}catch(e){return null;}}).filter(Boolean);return ids?rows.filter(r=>ids.has(r.id)):rows;}
// Payments that were started for a gift but never finished (the last 7 days). The order record expires after 30 days.
async function pending(ps){
 const keys=(await scan("order:*",8000)).filter(k=>/^order:order_\w+$/.test(k)),os=await mget(keys),live=new Set(ps.filter(p=>p.live).map(p=>p.id)),since=Date.now()-7*DAY;
 return keys.map((k,i)=>os[i]&&{id:k.slice(6),...os[i]}).filter(o=>o&&isGift(o)&&o.status!=="paid"&&(+o.created||0)>=since).map(o=>({id:o.id,memory:o.memory,title:o.title||"",kind:o.kind,plan:o.plan,owner:o.owner||"",name:o.name||"",email:o.email||"",phone:o.phone||"",amount:+o.amount||0,ref:o.ref||"",product:o.product||"",created:+o.created||0,nowLive:live.has(o.memory)})).sort((a,b)=>b.created-a.created);
}
async function data(){
 const [os,mem]=await Promise.all([orders(),scanMemories()]),ps=await pagesFrom(mem.gift),us=await people(os,ps,mem.biz);
 const [lg,pd]=await Promise.all([logins(new Set(us.map(u=>u.id))),pending(ps)]);
 return{summary:buildSummary(os),orders:os,pages:ps,people:us,logins:lg,pending:pd};
}
async function summary(){return buildSummary(await orders());}
module.exports={summary,orders,pages,people,logins,pending,data};