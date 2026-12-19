"use strict";
const REPO = "https://github.com/aryafilan/ide-riset-s1";
const FIELD = {graf: "Graf", kombinatorika: "Kombinatorika", optimasi: "Optimasi", fuzzy: "Fuzzy"};
const DIFFICULTY = {dasar: "Dasar", menengah: "Menengah", lanjut: "Lanjut"};
const DOTS = {dasar: "●○○", menengah: "●●○", lanjut: "●●●"};
const STATUS = {draft: "Masih dipertajam", ready: "Siap dipilih", archived: "Arsip"};
const DATA = {
  "tidak-diperlukan": "Tidak perlu data",
  sintetis: "Sintetis (dibangkitkan sendiri)",
  terbuka: "Data terbuka",
  "perlu-izin": "Perlu izin pemilik data",
  "belum-dipastikan": "Belum dipastikan"
};
const DEFAULTS = {field: "all", difficulty: "all", status: "ready", q: ""};
const fieldOptions = document.getElementById("field-options");
const search = document.getElementById("search");
const difficulty = document.getElementById("difficulty");
const status = document.getElementById("status");
const list = document.getElementById("daftar");
const message = document.getElementById("message");
const results = document.getElementById("result-count");
const resetBtn = document.getElementById("reset");
let ideas = [];
let selectedField = "all";
let loaded = false;

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (typeof text === "string") el.textContent = text;
  if (className) el.className = className;
  return el;
}
function normalize(s) {
  return s.toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

/* ---------- Saringan tersimpan di URL (?bidang=graf&tingkat=dasar&status=ready&q=...) ---------- */
function readQuery() {
  const p = new URLSearchParams(location.search);
  const pick = (v, allowed, d) => (v && allowed.includes(v) ? v : d);
  selectedField = pick(p.get("bidang"), ["all", ...Object.keys(FIELD)], DEFAULTS.field);
  difficulty.value = pick(p.get("tingkat"), ["all", ...Object.keys(DIFFICULTY)], DEFAULTS.difficulty);
  status.value = pick(p.get("status"), ["ready", "active", "draft", "archived", "all"], DEFAULTS.status);
  search.value = p.get("q") || "";
  syncChips();
}
function writeQuery() {
  const p = new URLSearchParams();
  if (selectedField !== DEFAULTS.field) p.set("bidang", selectedField);
  if (difficulty.value !== DEFAULTS.difficulty) p.set("tingkat", difficulty.value);
  if (status.value !== DEFAULTS.status) p.set("status", status.value);
  if (search.value.trim()) p.set("q", search.value.trim());
  const qs = p.toString();
  history.replaceState(history.state, "", location.pathname + (qs ? "?" + qs : "") + location.hash);
  resetBtn.hidden = !qs;
}
function syncChips() {
  for (const b of fieldOptions.querySelectorAll("button[data-field]")) {
    b.setAttribute("aria-pressed", String(b.dataset.field === selectedField));
  }
}

function statusOk(idea, value) {
  if (value === "all") return true;
  if (value === "active") return idea.status !== "archived";
  return idea.status === value;
}
function matches(idea, opts = {}) {
  const st = opts.status ?? status.value;
  if (selectedField !== "all" && !idea.fields.includes(selectedField)) return false;
  if (difficulty.value !== "all" && idea.difficulty !== difficulty.value) return false;
  if (!statusOk(idea, st)) return false;
  const hay = normalize([idea.id, idea.title, idea.summary, idea.object, idea.importance, idea.potential, idea.minimum_output,
    ...idea.prerequisites, ...idea.tags, ...idea.fields.map(f => FIELD[f])].join(" "));
  return normalize(search.value.trim()).split(/\s+/).filter(Boolean).every(t => hay.includes(t));
}
function pill(idea) {
  return element("span", STATUS[idea.status], "pill " + idea.status);
}
function makeRow(idea) {
  const li = element("li", null, "row" + (idea.status === "archived" ? " is-archived" : ""));
  const a = element("a", null, "row-link");
  a.href = "#ide/" + idea.id;
  const id = element("span", idea.id, "row-id");
  const main = element("span", null, "row-main");
  const title = element("span", idea.title, "row-title");
  const sub = element("span", null, "row-sub");
  const need = element("span", null, "need");
  need.append(element("b", "Butuh "), document.createTextNode(idea.prerequisites.join(", ")));
  const out = element("span", null, "out");
  out.append(element("b", "Luaran "), document.createTextNode(idea.minimum_output));
  sub.append(need, out);
  main.append(title, element("span", idea.summary, "row-summary"), sub);
  const side = element("span", null, "row-side");
  const field = element("span", FIELD[idea.primary_field], "field-tag f-" + idea.primary_field);
  const dots = element("span", DOTS[idea.difficulty], "dots");
  dots.title = "Tingkat " + DIFFICULTY[idea.difficulty].toLowerCase();
  dots.setAttribute("aria-label", "Tingkat " + DIFFICULTY[idea.difficulty].toLowerCase());
  side.append(field, dots);
  if (idea.status !== "ready") side.append(pill(idea));
  a.append(id, main, side);
  li.append(a);
  return li;
}
function refreshCounts() {
  const base = ideas.filter(i => statusOk(i, status.value));
  for (const f of ["all", ...Object.keys(FIELD)]) {
    const n = f === "all" ? base.length : base.filter(i => i.fields.includes(f)).length;
    const el = document.querySelector('[data-count="' + f + '"]');
    el.textContent = String(n);
    el.closest("button").classList.toggle("is-zero", n === 0 && f !== "all");
  }
}
function showMessage(title, text, action) {
  message.replaceChildren(element("h2", title), element("p", text));
  if (action) {
    const b = element("button", action.label, "linkbtn");
    b.type = "button"; b.addEventListener("click", action.run);
    message.append(b);
  }
  message.hidden = false;
}
function render() {
  if (!loaded) return;
  writeQuery();
  refreshCounts();
  const shown = ideas.filter(i => matches(i)).sort((a, b) => b.updated.localeCompare(a.updated) || a.id.localeCompare(b.id));
  list.replaceChildren(...shown.map(makeRow));
  message.hidden = true;
  results.textContent = shown.length ? shown.length + " ide" : "";
  if (!ideas.length) {
    showMessage("Belum ada ide terdaftar", "Katalog sedang disusun. Ide akan muncul di sini setelah dicatat pengelola.");
  } else if (!shown.length) {
    const drafts = ideas.filter(i => matches(i, {status: "active"})).length;
    if (status.value === "ready" && drafts) {
      showMessage("Belum ada ide yang siap dipilih di sini",
        drafts + " ide yang cocok masih dipertajam. Ide seperti ini tetap boleh dilihat, tetapi perlu diperjelas dulu bersama pembimbing.",
        {label: "Tampilkan ide yang masih dipertajam", run: () => { status.value = "active"; render(); }});
    } else {
      showMessage("Tidak ada ide yang cocok", "Coba kata kunci lain atau hapus saringan.", {label: "Hapus saringan", run: resetAll});
    }
  }
}
function resetAll() {
  selectedField = DEFAULTS.field; difficulty.value = DEFAULTS.difficulty; status.value = DEFAULTS.status; search.value = "";
  syncChips(); render(); search.focus();
}
fieldOptions.addEventListener("click", ev => {
  const b = ev.target.closest("button[data-field]");
  if (!b) return;
  selectedField = b.dataset.field; syncChips(); render();
});
search.addEventListener("input", render);
difficulty.addEventListener("change", render);
status.addEventListener("change", render);
resetBtn.addEventListener("click", resetAll);
document.addEventListener("keydown", ev => {
  if (ev.key === "/" && !ev.ctrlKey && !ev.metaKey && !/^(INPUT|SELECT|TEXTAREA)$/.test(document.activeElement.tagName) && !reader.open) {
    ev.preventDefault(); search.focus(); search.select();
  }
});
readQuery();
fetch("catalog.json", {cache: "no-cache"})
  .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.json(); })
  .then(data => {
    if (data.schema_version !== 1 || !Array.isArray(data.ideas)) throw new Error("Format katalog tidak didukung");
    ideas = data.ideas.map(i => ({...i, prerequisites: Array.isArray(i.prerequisites) ? i.prerequisites : []}));
    loaded = true;
    render();
    route();
  })
  .catch(() => {
    loaded = false;
    list.replaceChildren();
    results.textContent = "";
    showMessage("Katalog belum dapat dimuat", "Muat ulang halaman, atau baca berkas ide langsung di GitHub.",
      {label: "Buka folder ide di GitHub ↗", run: () => { location.href = REPO + "/tree/main/ideas"; }});
  });

/* ---------- Pembaca ide di dalam situs ----------
   Rute: #ide/S1-0001. Markdown dibaca dari berkas yang sama (ideas/*.md),
   dirender oleh pengurai kecil di bawah ini. Semua teks di-escape; tidak ada
   HTML dari Markdown yang dieksekusi. Rumus $...$ dan $$...$$ dirender KaTeX
   bila CDN dapat dimuat; jika gagal, rumus tetap tampil sebagai teks TeX. */
const reader = document.getElementById("reader");
const readerBody = document.getElementById("reader-body");
const readerToc = document.getElementById("reader-toc");
const readerHead = document.getElementById("reader-head");
const KATEX = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
let katexPromise = null;
let lastFocus = null;

function esc(s) {
  return s.replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function safeHref(url, basePath) {
  if (/^https?:\/\//i.test(url)) return url;
  if (/^[a-z][a-z0-9+.-]*:/i.test(url) || url.startsWith("//")) return null;
  if (url.startsWith("#")) return url;
  const parts = basePath.split("/").slice(0, -1);
  for (const seg of url.split("/")) {
    if (seg === "..") parts.pop(); else if (seg && seg !== ".") parts.push(seg);
  }
  return REPO + "/blob/main/" + parts.map(encodeURIComponent).join("/");
}
function inline(text, basePath) {
  const store = [];
  const keep = html => "\u0000" + (store.push(html) - 1) + "\u0000";
  text = text.replace(/`([^`]+)`/g, (m, c) => keep("<code>" + esc(c) + "</code>"));
  text = text.replace(/\$\$[^$]+\$\$|\$[^$\n]+\$/g, m => keep(esc(m)));
  text = text.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (m, label, url) => {
    const href = safeHref(url, basePath);
    return href ? keep('<a href="' + esc(href) + '"' + (href.startsWith("#") ? "" : ' target="_blank" rel="noopener"') + ">" + esc(label) + "</a>") : keep(esc(label));
  });
  text = esc(text)
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*\w])\*([^*\s][^*]*?)\*(?!\w)/g, "$1<em>$2</em>");
  return text.replace(/\u0000(\d+)\u0000/g, (m, i) => store[Number(i)]);
}
function slugify(s) {
  return "bagian-" + s.toLocaleLowerCase("id").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
function splitRow(line) {
  return line.trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(c => c.trim());
}
function markdownToHtml(src, basePath) {
  const lines = src.replace(/\r\n?/g, "\n").split("\n");
  const out = [], toc = [];
  let i = 0, para = [];
  const flush = () => { if (para.length) { out.push("<p>" + inline(para.join(" "), basePath) + "</p>"); para = []; } };
  while (i < lines.length) {
    const line = lines[i];
    if (/^```/.test(line)) {
      flush(); const code = []; i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      i++; out.push("<pre><code>" + esc(code.join("\n")) + "</code></pre>"); continue;
    }
    if (/^\s*\$\$/.test(line) && !/^\s*\$\$.+\$\$\s*$/.test(line)) {
      flush(); const math = [line]; i++;
      while (i < lines.length && !/\$\$\s*$/.test(lines[i])) math.push(lines[i++]);
      if (i < lines.length) math.push(lines[i++]);
      out.push('<div class="math-block">' + esc(math.join("\n")) + "</div>"); continue;
    }
    const h = line.match(/^(#{1,4})\s+(.*)$/);
    if (h) {
      flush(); const level = h[1].length;
      if (level === 1) { i++; continue; }            // judul ditampilkan di kepala pembaca
      const id = slugify(h[2]);
      if (level === 2) toc.push([id, h[2]]);
      out.push("<h" + (level + 1) + ' id="' + id + '">' + inline(h[2], basePath) + "</h" + (level + 1) + ">"); i++; continue;
    }
    if (/^\s*\|/.test(line) && i + 1 < lines.length && /^\s*\|?\s*:?-{3,}/.test(lines[i + 1])) {
      flush(); const head = splitRow(line); i += 2; const rows = [];
      while (i < lines.length && /^\s*\|/.test(lines[i])) rows.push(splitRow(lines[i++]));
      if (head[0] === "Metadata") continue;           // metadata sudah tampil sebagai lencana
      out.push('<div class="table-wrap"><table><thead><tr>' + head.map(c => "<th>" + inline(c, basePath) + "</th>").join("") + "</tr></thead><tbody>" +
        rows.map(r => "<tr>" + r.map(c => "<td>" + inline(c, basePath) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>");
      continue;
    }
    const li = line.match(/^\s*([-*]|\d+\.)\s+(.*)$/);
    if (li) {
      flush(); const ordered = /\d/.test(li[1]); const items = [];
      while (i < lines.length) {
        const m = lines[i].match(/^\s*([-*]|\d+\.)\s+(.*)$/);
        if (m && /\d/.test(m[1]) === ordered) { items.push(m[2]); i++; }
        else if (lines[i].trim() && /^\s{2,}/.test(lines[i]) && items.length) { items[items.length - 1] += " " + lines[i].trim(); i++; }
        else break;
      }
      const tag = ordered ? "ol" : "ul";
      out.push("<" + tag + ">" + items.map(t => "<li>" + inline(t, basePath) + "</li>").join("") + "</" + tag + ">"); continue;
    }
    if (/^\s*>\s?/.test(line)) {
      flush(); const q = [];
      while (i < lines.length && /^\s*>\s?/.test(lines[i])) q.push(lines[i++].replace(/^\s*>\s?/, ""));
      out.push("<blockquote>" + inline(q.join(" "), basePath) + "</blockquote>"); continue;
    }
    if (!line.trim()) { flush(); i++; continue; }
    para.push(line.trim()); i++;
  }
  flush();
  return {html: out.join("\n"), toc};
}
function loadKatex() {
  if (katexPromise) return katexPromise;
  const add = (tag, attrs) => new Promise((ok, fail) => {
    const el = document.createElement(tag); Object.assign(el, attrs);
    el.onload = ok; el.onerror = fail; document.head.append(el);
  });
  katexPromise = add("link", {rel: "stylesheet", href: KATEX + "katex.min.css"})
    .then(() => add("script", {src: KATEX + "katex.min.js"}))
    .then(() => add("script", {src: KATEX + "contrib/auto-render.min.js"}))
    .catch(() => null);
  return katexPromise;
}
function typeset(node) {
  loadKatex().then(() => {
    if (typeof window.renderMathInElement !== "function") return;
    window.renderMathInElement(node, {
      delimiters: [{left: "$$", right: "$$", display: true}, {left: "$", right: "$", display: false}],
      throwOnError: false
    });
  });
}
function summaryBox(label, value) {
  const d = element("div", null, "fact");
  d.append(element("span", label, "fact-label"), element("span", value, "fact-value"));
  return d;
}
function openReader(idea) {
  if (!reader.open) { lastFocus = document.activeElement; reader.showModal(); }
  const meta = element("p", null, "reader-meta");
  meta.append(element("span", idea.id, "row-id"),
    element("span", idea.fields.map(f => FIELD[f]).join(" + ")),
    element("span", DOTS[idea.difficulty] + " " + DIFFICULTY[idea.difficulty].toLowerCase()),
    pill(idea));
  const title = element("h2", idea.title); title.id = "reader-title";
  const facts = element("div", null, "facts");
  facts.setAttribute("aria-label", "Ringkasan 30 detik");
  facts.append(summaryBox("Pertanyaan inti", idea.summary),
    summaryBox("Kamu perlu", idea.prerequisites.join(", ") || "Lihat bagian Prasyarat"),
    summaryBox("Dianggap selesai jika", idea.minimum_output),
    summaryBox("Data", DATA[idea.data]));
  const dates = element("p", "Dibuat " + idea.created + " · diperbarui " + idea.updated, "reader-dates");
  readerHead.replaceChildren(meta, title, facts, dates);
  readerToc.replaceChildren();
  readerBody.replaceChildren(element("p", "Memuat uraian lengkap…", "reader-loading"));
  document.getElementById("reader-scroll").scrollTop = 0;
  document.getElementById("reader-github").href = REPO + "/blob/main/" + idea.path.split("/").map(encodeURIComponent).join("/");
  fetch(idea.path, {cache: "no-cache"})
    .then(r => { if (!r.ok) throw new Error("HTTP " + r.status); return r.text(); })
    .then(text => {
      const {html, toc} = markdownToHtml(text, idea.path);
      readerBody.innerHTML = html;
      toc.forEach(([id, label]) => {
        const a = element("a", label); a.href = "#" + id;
        a.addEventListener("click", ev => { ev.preventDefault(); document.getElementById(id).scrollIntoView({behavior: "smooth", block: "start"}); });
        readerToc.append(a);
      });
      typeset(readerBody);
    })
    .catch(() => {
      readerBody.replaceChildren(element("p", "Uraian lengkap belum dapat dimuat. Gunakan tautan GitHub di atas.", "reader-loading"));
    });
}
function closeReader() {
  if (reader.open) reader.close();
}
function route() {
  if (!loaded) return;
  const m = location.hash.match(/^#ide\/(S1-\d{4,})$/);
  const idea = m && ideas.find(x => x.id === m[1]);
  if (idea) openReader(idea);
  else closeReader();
}
window.addEventListener("hashchange", route);
reader.addEventListener("close", () => {
  if (/^#ide\//.test(location.hash)) history.replaceState(history.state, document.title, location.pathname + location.search);
  if (lastFocus) lastFocus.focus();
});
reader.addEventListener("click", ev => { if (ev.target === reader) closeReader(); });
document.getElementById("reader-close").addEventListener("click", closeReader);
document.getElementById("reader-copy").addEventListener("click", ev => {
  const btn = ev.currentTarget;
  const url = location.href;
  const done = () => { btn.textContent = "Tautan disalin ✓"; setTimeout(() => { btn.textContent = "Salin tautan"; }, 1800); };
  if (navigator.clipboard) navigator.clipboard.writeText(url).then(done, () => window.prompt("Salin tautan ini:", url));
  else window.prompt("Salin tautan ini:", url);
});
