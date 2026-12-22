/* =====================================================================
   BUILD – makes the Act pages (acts/*.html) and sitemap.xml
   Run:  node build.js
   Reads materials.js, syllabus.js, acts-data.js and the design, menu and
   footer in index.html. Never edit files in acts/ by hand: they are
   overwritten here. Stops with a message, and writes nothing, if a PDF is
   missing or a date or link is wrong.
   ===================================================================== */
"use strict";
const fs = require("fs"), path = require("path"), vm = require("vm");
const ROOT = __dirname, SITE = "https://tamanggovinda.com.np";
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const ctx = { window: {}, console }; vm.createContext(ctx);
["materials.js", "syllabus.js", "acts-data.js"].forEach(f => vm.runInContext(read(f), ctx, { filename: f }));
const W = ctx.window, INFO = W.ACT_INFO, errors = [];
const bad = m => errors.push(m);
const list = v => [].concat(v || []).filter(Boolean);
const esc = s => String(s).replace(/&(?!\w+;)/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const okDate = d => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(new Date(d + "T00:00:00Z")) && new Date(d + "T00:00:00Z").toISOString().slice(0, 10) === d;
const fmt = d => { const [y, m, x] = d.split("-"); return `${+x} ${MON[m - 1]} ${y}`; };
const ytId = u => { const m = String(u || "").match(/(?:v=|youtu\.be\/|embed\/|shorts\/)([\w-]{11})/); return m ? m[1] : null; };

/* ---------- checks ---------- */
const SYL = W.SYLLABUS.map(x => ({ ...x, re: new RegExp(x.match, "i") }));
const C3 = W.CAP3_ACTS, C2 = W.CAP2_ACTS, BK = W.BANK_ACTS.filter(b => !b.from);
const EXAM = [...W.CAP3_EXAM, ...W.CAP2_EXAM];
const pdfs = new Map();
const addPdf = (f, where) => {
  if (!f || !f.file || /^https?:/.test(f.file)) return;
  if (!okDate(f.date)) bad(`${where}: wrong or missing date "${f.date}" for ${f.file}`);
  if (f.lawUpTo && !okDate(f.lawUpTo)) bad(`${where}: wrong lawUpTo date "${f.lawUpTo}" for ${f.file}`);
  if (!f.version) bad(`${where}: version missing for ${f.file}`);
  if (!fs.existsSync(path.join(ROOT, f.file))) bad(`${where}: PDF not found – ${f.file} (check the spelling and that it was uploaded)`);
  if (!pdfs.has(f.file) || pdfs.get(f.file) < f.date) pdfs.set(f.file, f.date);
};
const checkVideo = (v, where) => { if (!v) return;
  if (!ytId(v.link)) bad(`${where}: "${v.link}" is not a YouTube link`);
  if (!okDate(v.date)) bad(`${where}: wrong or missing video date "${v.date}"`); };
[...C3, ...C2, ...BK].forEach(a => { ["bareEn", "summary", "comp"].forEach(k => list(a[k]).forEach(f => addPdf(f, a.name)));
  checkVideo(a.video, a.name); list(a.more).forEach(m => checkVideo(m, a.name));
  list(a.bareNp).forEach(n => { if (!/^https?:\/\//.test(n.link)) bad(`${a.name}: Nepali link is wrong – "${n.link}"`); }); });
EXAM.forEach(m => { addPdf(m, m.title); list(m.files).forEach(f => addPdf(f, m.title)); checkVideo(m.video, m.title); });
(W.AMENDMENTS || []).forEach(a => { (a.ids || []).forEach(i => { if (!SYL.some(x => x.id === i)) bad(`Amendment tracker, ${a.act}: unknown id "${i}"`); });
  a.events.forEach(e => { if (e.date && !okDate(e.date)) bad(`Amendment tracker, ${a.act}: wrong date "${e.date}"`); }); });
const PAGES = SYL.filter(x => x.page);
const BS = /^\d{4}\.(0[1-9]|1[0-2])\.(0[1-9]|[12]\d|3[0-2])$/;
PAGES.forEach(x => { const i = INFO[x.id]; if (!i) return bad(`${x.name}: no line in acts-data.js`);
  if (!BS.test(i.first)) bad(`${x.name}: wrong first date "${i.first}" in acts-data.js`);
  if (i.amended ? !BS.test(i.last) || !i.lastBy : i.last) bad(`${x.name}: "amended", "last" and "lastBy" do not agree in acts-data.js`);
  i.related.forEach(r => { if (!SYL.some(s => s.id === r)) bad(`${x.name}: unknown related Act "${r}"`); }); });
if (new Set(PAGES.map(x => x.page)).size !== PAGES.length) bad("Two Acts have the same page address in syllabus.js");

/* ---------- pieces taken from index.html ---------- */
const HTML = read("index.html");
const grab = (re, what) => { const m = HTML.match(re); if (!m) bad(`index.html: ${what} not found`); return m ? m[1] : ""; };
const CSS = grab(/<style>([\s\S]*?)<\/style>/, "design (<style>)");
const FONTS = (HTML.match(/<link[^>]+fonts\.g[^>]+>/g) || []).join("\n");
const fix = s => s.replace(/(href|src)="(#|assets\/)/g, (m, a, b) => `${a}="/${b}`);
const TOP = fix(grab(/(<header class="top">[\s\S]*?<\/header>)/, "menu"));
const FOOT = fix(grab(/(<footer>[\s\S]*?<\/footer>)/, "footer"));
const EXTRA = `
.crumb{font-size:13.5px;color:var(--muted);margin-bottom:14px}.crumb a{color:var(--crimson);text-decoration:none;font-weight:600}
.ahead h1{font-size:clamp(30px,5vw,46px);line-height:1.12}.ahead .np{font-size:20px;color:var(--muted);margin:6px 0 10px}
.ahead .lead{margin:0 0 16px;max-width:74ch}
.facts{display:grid;grid-template-columns:1.1fr 2fr .7fr 1.4fr;gap:16px 24px;margin:0;padding:16px 20px;background:var(--surface);border:1px solid var(--line);border-radius:12px}
.facts dt{font-size:13px;color:var(--muted)}.facts dd{margin:2px 0 0;font:700 23px/1.25 var(--f-display)}
.facts small{display:block;font:400 13px/1.45 var(--f-body);color:var(--muted);margin-top:3px}
.stt{margin:14px 0 0;font-size:14.5px;display:flex;gap:6px 10px;flex-wrap:wrap;align-items:center;color:var(--muted)}
.stt a{color:var(--crimson);font-weight:600;text-decoration:none}.stt a:hover,.crumb a:hover{text-decoration:underline}
.stt b{color:var(--ink);font-weight:600}
.two{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}.two.one{grid-template-columns:minmax(0,560px)}
.reads{align-items:stretch}.reads .mat .btn{margin-top:auto}.reads .mat .btn+.btn{margin-top:0}
.lv h3{font-size:21px}.lv .btn.red{justify-content:center;gap:0}.lv .sx{margin:0;font-size:13.5px;color:var(--muted)}.lv .sx b{color:var(--ink)}
.lv .up{font-size:13px;color:var(--muted);margin-top:-4px}
.other{display:flex;gap:8px;flex-wrap:wrap}section+section{margin-top:36px}
a:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
@media(max-width:760px){.two,.two.one{grid-template-columns:1fr}.facts{grid-template-columns:1fr 1fr;padding:14px 16px}.facts div:first-child,.facts .wide{grid-column:1/-1}}
`;
const TRI = '<svg class="tri" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16l13-8z"/></svg>';
const PLAY = '<span class="play"><svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg></span>';

/* ---------- data for one Act ---------- */
const hits = a => SYL.filter(x => x.matrix !== false && x.re.test(a.name + " " + (a.covers || "")));
// files of a card that belong to Act x (cards such as "Employment / Labour Related Acts" hold several Acts)
const own = (a, v, x) => { const all = list(v); if (hits(a).length < 2 || !Array.isArray(v)) return all;
  return all.filter(f => { const t = f.label || a.name; return x.re.test(t) || (x.id === "nca" && /Regulations?, 2061/.test(t)); }); };
const href = f => /^https?:/.test(f.file) ? f.file : `/${f.file}?v=${encodeURIComponent(f.version)}`;
const gc = (k, x, i) => `data-goatcounter-click="act-${x.id}-${k}${i ? "-" + i : ""}"`;
const tracker = x => (W.AMENDMENTS || []).find(a => (a.ids || []).includes(x.id));
const lawTo = f => f.lawUpTo || f.date;   // date up to which a PDF covers the law
const lawEvent = x => { const t = tracker(x); return t && t.events.find(e => e.date && (e.process === "ordinance" || e.process === "act")); };

function since(x, a, files) {
  const e = lawEvent(x); if (!e) return "";
  const items = [...(a.video ? [["video", a.video.date]] : []), ...files.map(([k, f]) => [k, lawTo(f)])];
  const old = [...new Set(items.filter(i => i[1] < e.date).map(i => i[0]))]; if (!old.length) return "";
  const all = old.length === new Set(items.map(i => i[0])).size;
  return `<p class="since"><b>Law changed ${e.dateText ? "in " + e.dateText : "on " + fmt(e.date)}</b> by ${e.process === "ordinance" ? "ordinance" : "amending Act"}. ${all && old.length > 1 && old.includes("video") ? "The video and PDFs here" : `The ${old.join(", ").replace(/, ([^,]*)$/, " and $1")} here`} may not include the change. <a href="/#amendments/${x.id}">See what changed →</a></p>`;
}
function row(title, f, x, k) {
  return `<div class="mrow"><div class="l"><b>${esc(title)}</b><span class="mt">${esc(f.version)} · ${fmt(f.date)}</span></div><a class="mbtn" href="${href(f)}" download ${gc(k, x)} aria-label="Download PDF: ${esc(title)}">PDF</a></div>`;
}
function levelCard(x, a, o) {
  const group = hits(a).length > 1;
  const sum = own(a, a.summary, x), comp = own(a, a.comp, x), id = a.video && ytId(a.video.link);
  const files = [...sum.map(f => ["summary", f]), ...comp.map(f => ["compilation", f])];
  const name = (t, f, l) => t + (l.length > 1 && f.label ? ` – ${f.label}` : "");
  const pic = id ? `<a class="thumb" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" tabindex="-1" aria-hidden="true" ${gc("video-" + o.k, x)}><div class="ph"><b>${esc(a.name)}</b><small>Watch on YouTube</small></div><img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy" onerror="this.remove()">${PLAY}</a>`
    : `<div class="thumb none"><div class="ph"><b>${esc(x.name)}</b><small>Video coming soon</small></div>${PLAY}</div>`;
  return `<article class="acard lv">${pic}<div class="abody"><span class="eyebrow">${o.eyebrow}</span><h3>${o.title}</h3>
<p class="sx">${o.text}${group ? ` The video and summary are part of “${esc(a.name)}”, which covers ${hits(a).length} Acts together.` : ""}</p>${since(x, a, files)}
${id ? `<a class="btn red" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener" ${gc("video-" + o.k, x)}>${TRI}${o.watch}</a><span class="up">Uploaded ${fmt(a.video.date)}</span>` : ""}
${list(a.more).filter(m => ytId(m.link)).map((m, i) => `<a class="also" href="https://www.youtube.com/watch?v=${ytId(m.link)}" target="_blank" rel="noopener" ${gc("video-more", x, i)}>${TRI}Also watch: ${esc(m.label)} · ${fmt(m.date)}</a>`).join("")}
${files.length ? `<div>${sum.map(f => row(name(o.sum, f, sum), f, x, "sum-" + o.k)).join("")}${comp.map(f => row(name(o.comp, f, comp), f, x, "comp-" + o.k)).join("")}</div>` : `<p class="sx">${id ? "Summary PDF" : "Video and summary"} coming soon.</p>`}
<a class="also" href="/#${o.view}">${o.all} →</a></div></article>`;
}
const strip = v => !v || v === true ? "" : String(v).replace(/ ?\(new\)/, "");
function page(x) {
  const I = INFO[x.id], find = l => l.find(a => hits(a).some(h => h.id === x.id));
  const c3 = find(C3), c2 = find(C2), bk = find(BK), cards = [c3, c2, bk].filter(Boolean);
  const pick = k => { for (const a of cards) { const l = own(a, a[k], x); if (l.length) return l; } return []; };
  const en = pick("bareEn"), np = pick("bareNp"), lv = [];
  if (c3 || bk) { const a = c3 || bk, adv = strip(x.adv);
    const who = c3 ? "CAP III · Bankers · Auditors · Professionals" : x.adv ? "Advisory Level · Bankers · Professionals" : "Bankers · Auditors · Professionals";
    lv.push(levelCard(x, a, { k: c3 ? "full" : "beyond", eyebrow: who, title: "Complete coverage of the Act", watch: "Watch the complete video", sum: "Complete summary", comp: "CAP III Suggested Answers / RTP / PEPT",
      view: c3 ? "cap-iii" : "beyond-ca", all: c3 ? "All CAP III Acts" : "All Beyond CA Acts",
      text: `The whole Act, for ${c3 ? "CAP III students and " : ""}anyone who works with this law.${c3 && !x.adv ? " <b>Advisory (from June 2028):</b> not in the syllabus." : adv ? ` <b>Advisory (from June 2028):</b> ${esc(adv)}.` : ""}${!c2 && x.cap2old ? ` <b>Old CAP II:</b> ${esc(x.cap2old)}.` : ""}` })); }
  if (c2) lv.push(levelCard(x, c2, { k: "cap2", eyebrow: "CAP II / Application Level", title: "Application Level coverage", watch: "Watch the CAP II video", sum: "CAP II summary", comp: "CAP II question compilation", view: "cap-ii", all: "All CAP II Acts",
      text: `Follows the Application Level syllabus.${x.app ? ` <b>Application:</b> ${esc(x.app)}.` : ""}${x.cap2old ? ` <b>Old CAP II:</b> ${esc(x.cap2old)}.` : ""}` }));
  // status line
  const t = tracker(x), e = t && t.events[0], link = `<a href="/#amendments/${x.id}">See what changed →</a>`;
  const status = !t ? `<span class="stage force">In force</span> No ordinance or bill in our amendment tracker (checked ${fmt(W.AMENDMENTS_CHECKED)}).`
    : t.stage === "ord" ? `<span class="stage ord">Changed by ordinance</span> <span><b>${esc(e.title)}</b>, issued ${fmt(e.date)} – awaiting Parliament.</span> ${link}`
    : t.stage === "bill" ? `<span class="stage force">In force</span> <span><b>${e.repeal ? "Bill in Parliament to repeal this whole Act" : "Bill in Parliament"}:</b> ${esc(e.title)} – ${esc(e.status)} (as on ${fmt(e.asOf || W.AMENDMENTS_CHECKED)}).</span> <a href="/#amendments/${x.id}">Follow the bill →</a>`
    : `<span class="stage force">In force</span> <span>Latest amendment: <b>${esc(e.title)}</b>.</span> ${link}`;
  const facts = `<dl class="facts"><div><dt>${I.firstLabel}</dt><dd>${I.first}<small>${I.no}</small></dd></div>
<div class="wide"><dt>Last amended</dt><dd>${I.amended ? `${I.last}<small>By the ${esc(I.lastBy)}</small><small>Amended by ${I.amended} Act${I.amended > 1 ? "s" : ""} so far</small>` : `Not yet<small>No amending Act so far</small>`}</dd></div>
${I.chapters ? `<div><dt>Chapters</dt><dd>${I.chapters}</dd></div>` : `<div><dt>Chapters</dt><dd>–<small>Not divided into chapters</small></dd></div>`}
<div><dt>Sections</dt><dd>${I.sections}${I.sectionsNote ? `<small>${esc(I.sectionsNote)}</small>` : ""}</dd></div></dl>`;
  const notes = [I.wholeNote, I.extra].filter(Boolean).map(n => `<p class="note">${esc(n)}</p>`).join("");
  const url = `${SITE}/acts/${x.page}`, has = k => cards.some(a => k === "video" ? a.video : own(a, a[k], x).length);
  const bits = ["English translation PDF", has("video") && "video", has("summary") && "summary"].filter(Boolean);
  const title = `${x.name} (Nepal) – ${bits.join(", ").replace(/, ([^,]*)$/, " and $1")} | CA Govinda Tamang`;
  const desc = `${x.name} (${x.np}): official Nepali text, unofficial English translation${has("video") ? ", section-wise video" : ""}${has("summary") ? ", summary" : ""}${has("comp") ? " and past exam questions" : ""}. ${I.about}`;
  const ld = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Home", SITE + "/"], [x.name, url]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) };
  const rel = I.related.map(r => SYL.find(s => s.id === r)).filter(s => s.page);
  const dates = [W.AMENDMENTS_CHECKED && t && e.date, ...en.map(f => f.date), ...cards.flatMap(a => [a.video && a.video.date, ...own(a, a.summary, x).map(f => f.date), ...own(a, a.comp, x).map(f => f.date)])].filter(Boolean).sort();
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<!-- Made by build.js – do not edit this file by hand. -->
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<link rel="icon" type="image/jpeg" href="/assets/govinda.jpg">
<meta name="theme-color" content="#14213D">
<meta property="og:type" content="website">
<meta property="og:site_name" content="CA Govinda Tamang">
<meta property="og:title" content="${esc(x.name)} – Nepal Laws Explained">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/govinda.jpg">
<meta name="twitter:card" content="summary">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
${FONTS}
<script>window.goatcounter = { path: function () { return location.host + location.pathname; } };</script>
<script data-goatcounter="https://govinda.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>
<style>${CSS}${EXTRA}</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${TOP}
<main class="wrap" id="main" tabindex="-1">
<div class="crumb"><a href="/">Home</a> › <a href="/#translations">Acts</a> › ${esc(x.name)}</div>
<section class="ahead"><h1>${esc(x.name)}</h1><div class="np" lang="ne">${esc(x.np)}</div>
<p class="lead">${esc(I.about)}</p>
${facts}
<div class="stt">${status}</div>${notes}</section>
<section><div class="sec-head"><div><h2>Read the Act</h2></div></div>
<div class="two reads"><div class="mat"><span class="type">Original Nepali</span><h3>Official text</h3><p>Published by the Government of Nepal. This text prevails.</p>${np.map((n, i) => `<a class="btn line" href="${esc(n.link)}" target="_blank" rel="noopener" ${gc("nepali", x, i)}>${np.length > 1 ? esc(n.label.replace(/ \(Nepali\)/, "")) + " – " : ""}${/mof\.gov/.test(n.link) ? "Ministry of Finance" : (np.length > 1 ? "Law Commission" : "Open on Law Commission site")} ↗</a>`).join("")}</div>
<div class="mat"><span class="type">Unofficial English translation</span><h3>Full text in English</h3><p>For study use.</p>${en.map((f, i) => `<div class="meta"><span>${esc(f.version)}</span><span>${fmt(f.date)}</span></div><a class="btn dl" href="${href(f)}" download ${gc("english", x, i)}>${en.length > 1 ? esc(f.label) + " – PDF" : "Download English PDF"}</a>`).join("")}${(() => { const ev = lawEvent(x); return ev && en.some(f => lawTo(f) < ev.date) ? `<p class="since">${en.some(f => f.lawUpTo && f.lawUpTo < ev.date) ? `This translation does not include the ${ev.process === "ordinance" ? "ordinance" : "amending Act"} of ${ev.dateText || fmt(ev.date)}.` : `This translation is older than the ${ev.process === "ordinance" ? "ordinance" : "amending Act"} of ${ev.dateText || fmt(ev.date)} and may not include it.`}</p>` : ""; })()}</div></div></section>
<section><div class="sec-head"><div><h2>Video and study material</h2></div></div>
<div class="two${lv.length < 2 ? " one" : ""}">${lv.join("\n")}</div></section>
<section><div class="sec-head"><div><h2>Related Acts</h2></div></div>
<div class="other">${rel.map(r => `<a class="btn line" href="/acts/${r.page}">${esc(r.name)}</a>`).join("")}</div>
<p class="note">Translations are unofficial and for study. Where the English and the Nepali text differ, the Nepali text prevails.</p></section>
</main>
${FOOT}
</body>
</html>
`;
  return { html, url, mod: dates[dates.length - 1], np: np.length, en: en.length };
}

/* ---------- write ---------- */
let made = [];
if (!errors.length) { made = PAGES.map(x => ({ x, ...page(x) })); made.forEach(m => { if (!m.en) bad(`${m.x.name}: no English translation found for its page`); if (!m.np) bad(`${m.x.name}: no Nepali link found for its page`);
  if (/\b(undefined|null|NaN)\b/.test(m.html.replace(/<(script|style)[\s\S]*?<\/\1>/g, ""))) bad(`${m.x.name}: something is missing in its data (the page would show "undefined" or "null")`); }); }
if (errors.length) { console.error("BUILD STOPPED – nothing was changed. Please fix:\n - " + errors.join("\n - ")); process.exit(1); }
const dir = path.join(ROOT, "acts"); fs.mkdirSync(dir, { recursive: true });
fs.readdirSync(dir).filter(f => f.endsWith(".html") && !PAGES.some(x => x.page + ".html" === f)).forEach(f => fs.unlinkSync(path.join(dir, f)));
made.forEach(m => fs.writeFileSync(path.join(dir, m.x.page + ".html"), m.html));
const home = [...pdfs.values(), ...made.map(m => m.mod), ...W.NOTICES.map(n => n.date), W.AMENDMENTS_CHECKED].filter(Boolean).sort().pop();
const urls = [[SITE + "/", home], ...made.map(m => [m.url, m.mod]).sort(), ...[...pdfs].map(([f, d]) => [`${SITE}/${f}`, d]).sort()];
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, d]) => `  <url><loc>${u}</loc><lastmod>${d}</lastmod></url>`).join("\n")}\n</urlset>\n`);
console.log(`Done: ${made.length} Act pages, ${pdfs.size} PDFs checked, ${urls.length} addresses in sitemap.xml`);
