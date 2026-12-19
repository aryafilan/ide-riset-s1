"use strict";
const REPO = "https://github.com/aryafilan/ide-riset-s1";
const FIELD = {graf: "Teori Graf", kombinatorika: "Kombinatorika", optimasi: "Optimasi", fuzzy: "Fuzzy"};
const DIFFICULTY = {dasar: "Dasar", menengah: "Menengah", lanjut: "Lanjut"};
const STATUS = {draft: "Ide awal", ready: "Siap didiskusikan", archived: "Arsip"};
const DATA = {"tidak-diperlukan": "Tidak diperlukan", sintetis: "Sintetis", terbuka: "Terbuka", "perlu-izin": "Perlu izin", "belum-dipastikan": "Belum dipastikan"};
const fieldOptions = document.getElementById("field-options");
const search = document.getElementById("search");
const difficulty = document.getElementById("difficulty");
const status = document.getElementById("status");
const cards = document.getElementById("cards");
const message = document.getElementById("message");
const results = document.getElementById("result-count");
const stat = document.getElementById("active-stat");
let ideas = [];
let selectedField = "all";
let loaded = false;

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (typeof text === "string") el.textContent = text;
  if (className) el.className = className;
  return el;
}
function showMessage(title, description, link = false) {
  message.replaceChildren(element("h3", title), element("p", description));
  if (link) {
    const p = element("p"), a = element("a", "Buka folder ide pada GitHub ↗");
    a.href = REPO + "/tree/main/ideas"; p.append(a); message.append(p);
  }
  message.hidden = false;
}
function matches(idea) {
  if (selectedField !== "all" && !idea.fields.includes(selectedField)) return false;
  if (difficulty.value !== "all" && idea.difficulty !== difficulty.value) return false;
  if (status.value === "active" && idea.status === "archived") return false;
  if (status.value !== "active" && status.value !== "all" && idea.status !== status.value) return false;
  const haystack = [idea.id, idea.title, idea.summary, idea.object, idea.importance, idea.potential, idea.minimum_output, ...idea.tags, ...idea.fields.map(f => FIELD[f])].join(" ").toLocaleLowerCase("id");
  return search.value.trim().toLocaleLowerCase("id").split(/\s+/).filter(Boolean).every(term => haystack.includes(term));
}
function makeCard(idea) {
  const card = element("article", null, "card");
  const meta = element("div", null, "card-meta");
  meta.append(element("span", idea.id, "card-id"), element("span", FIELD[idea.primary_field], "badge"), element("span", STATUS[idea.status], "badge " + idea.status), element("span", DIFFICULTY[idea.difficulty], "tag"));
  card.append(meta, element("h3", idea.title), element("p", idea.summary));
  if (idea.tags.length) {
    const tags = element("ul");
    tags.setAttribute("aria-label", "Kata kunci");
    idea.tags.forEach(tag => tags.append(element("li", tag, "tag")));
    card.append(tags);
  }
  const details = element("details"), summary = element("summary", "Objek, alasan, dan potensi");
  const list = element("dl");
  [["Objek penelitian",idea.object],["Mengapa penting",idea.importance],["Potensi temuan",idea.potential],["Luaran minimum",idea.minimum_output],["Data",DATA[idea.data]]].forEach(([label,value]) => {
    list.append(element("dt",label),element("dd",value));
  });
  details.append(summary,list);
  card.append(details);
  const footer = element("div", null, "card-footer");
  const link = element("a", "Baca ide lengkap →", "read-link");
  link.href = "#ide/" + idea.id;
  footer.append(element("span", "Diperbarui " + idea.updated), link);
  card.append(footer);
  return card;
}
function refreshCounts() {
  const active = ideas.filter(idea => idea.status !== "archived");
  stat.textContent = active.length + " ide aktif";
  for (const field of ["all", ...Object.keys(FIELD)]) {
    document.querySelector('[data-count="' + field + '"]').textContent = String(field === "all" ? active.length : active.filter(idea => idea.fields.includes(field)).length);
  }
}
function render() {
  if (!loaded) return;
  const filtered = ideas.filter(matches).sort((a,b) => b.updated.localeCompare(a.updated) || a.id.localeCompare(b.id));
  cards.replaceChildren(...filtered.map(makeCard));
  message.hidden = true;
  results.textContent = filtered.length + " ide ditampilkan";
  if (ideas.length === 0) showMessage("Belum ada ide terdaftar", "Katalog ini masih dalam tahap penyusunan. Ide penelitian akan muncul setelah dicatat oleh pengelola.");
  else if (filtered.length === 0) showMessage("Tidak ada ide yang cocok", "Coba ubah kata kunci atau reset filter untuk melihat ide lain.");
}
fieldOptions.addEventListener("click", event => {
  const button = event.target.closest("button[data-field]");
  if (!button) return;
  selectedField = button.dataset.field;
  for (const item of fieldOptions.querySelectorAll("button")) {
    const active = item === button;
    item.classList.toggle("selected", active);
    item.setAttribute("aria-pressed", String(active));
  }
  render();
});
search.addEventListener("input", render);
difficulty.addEventListener("change", render);
status.addEventListener("change", render);
document.getElementById("reset").addEventListener("click", () => {
  search.value = "";
  difficulty.value = "all";
  status.value = "active";
  fieldOptions.querySelector('button[data-field="all"]').click();
  search.focus();
});
fetch("catalog.json", {cache:"no-cache"})
  .then(response => { if (!response.ok) throw new Error("HTTP " + response.status); return response.json(); })
  .then(data => {
    if (data.schema_version !== 1 || !Array.isArray(data.ideas)) throw new Error("Format katalog tidak didukung");
    ideas = data.ideas;
    loaded = true;
    refreshCounts();
    render();
    route();
  })
  .catch(() => {
    loaded = false;
    cards.replaceChildren();
    stat.textContent = "Katalog tidak tersedia";
    results.textContent = "Gagal memuat data";
    showMessage("Katalog belum dapat dimuat", "Coba muat ulang halaman atau baca langsung melalui repositori.", true);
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
function badge(text, cls) { return element("span", text, cls); }
function openReader(idea) {
  if (!reader.open) { lastFocus = document.activeElement; reader.showModal(); }
  const meta = element("div", null, "card-meta");
  meta.append(badge(idea.id, "card-id"), badge(FIELD[idea.primary_field], "badge"), badge(STATUS[idea.status], "badge " + idea.status),
    badge(DIFFICULTY[idea.difficulty], "tag"), badge("Data: " + DATA[idea.data], "tag"));
  idea.fields.slice(1).forEach(f => meta.append(badge("+ " + FIELD[f], "tag")));
  const title = element("h2", idea.title); title.id = "reader-title";
  const sub = element("p", "Dibuat " + idea.created + " · diperbarui " + idea.updated, "reader-dates");
  readerHead.replaceChildren(meta, title, sub);
  readerToc.replaceChildren();
  readerBody.replaceChildren(element("p", "Memuat uraian lengkap…", "reader-loading"));
  readerBody.scrollTop = 0;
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
  if (/^#ide\//.test(location.hash)) history.pushState("", document.title, location.pathname + location.search);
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
