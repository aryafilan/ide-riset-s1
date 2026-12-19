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
  const link = element("a", "Baca ide lengkap ↗");
  link.href = REPO + "/blob/main/" + idea.path.split("/").map(encodeURIComponent).join("/");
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
  })
  .catch(() => {
    loaded = false;
    cards.replaceChildren();
    stat.textContent = "Katalog tidak tersedia";
    results.textContent = "Gagal memuat data";
    showMessage("Katalog belum dapat dimuat", "Coba muat ulang halaman atau baca langsung melalui repositori.", true);
  });
