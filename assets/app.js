"use strict";
const REPO = "https://github.com/aryafilan/ide-riset-s1";
const FIELD = {graf:"Teori Graf",fuzzy:"Fuzzy",optimasi:"Optimasi",kombinatorika:"Kombinatorika"};
const STATUS = {new:"Usulan Topik",developable:"Peluang Lanjutan",completed:"Selesai",archived:"Arsip"};
const ORIGINS = {agent:"Usulan pengembangan",pemilik:"Usulan pengembangan",abstrak:"Saran pengembangan dari abstrak"};
const DATA = {"tidak-diperlukan":"Tidak diperlukan",sintetis:"Sintetis",terbuka:"Terbuka","perlu-izin":"Perlu izin","belum-dipastikan":"Belum dipastikan"};
const byId = id => document.getElementById(id);
const fieldOptions = byId("field-options");
const search = byId("search"), status = byId("status"), year = byId("year");
const cards = byId("cards"), message = byId("message"), results = byId("result-count"), stat = byId("active-stat");
let ideas = [], records = [], entries = [], parents = new Map(), selectedField = "all", loaded = false, pinnedOnly = false;
let timeline = {cards:[],entries:[]};
const prefs=window.catalogPrefs;
const pinFilter=byId("pinned-only");

function element(tag, text, className) {
  const el = document.createElement(tag);
  if (typeof text === "string") el.textContent = text;
  if (className) el.className = className;
  return el;
}
function link(label,href) {
  const a = element("a",label); a.href=href; return a;
}
function showMessage(title, description, showLinks=false) {
  message.replaceChildren(element("h3",title),element("p",description));
  if (showLinks) {
    const p=element("p"); p.append(link("Ide di GitHub ↗",REPO+"/tree/main/ideas"),document.createTextNode(" · "),link("Riwayat di GitHub ↗",REPO+"/blob/main/history/catalog.json")); message.append(p);
  }
  message.hidden=false;
}
function statusOf(entry) {
  if (entry.kind==="idea") return entry.data.status==="archived" ? "archived" : "new";
  return entry.data.extensions.some(p=>p.status==="open") ? "developable" : "completed";
}
function normalize(value) {
  return String(value ?? "").replace(/\\(mathbb|mathfrak|mathrm|operatorname|text|dfrac|tfrac|frac|sqrt|cdot|left|right|langle|rangle)/g," ").toLocaleLowerCase("id").normalize("NFKD")
    .replace(/[\u0300-\u036f]/g,"").replace(/['’‘`ʼ]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
function buildEntries() {
  parents = new Map();
  records.forEach(record => record.extensions.forEach(p => {
    if(p.idea_id) { if(!parents.has(p.idea_id)) parents.set(p.idea_id,[]); parents.get(p.idea_id).push(record); }
  }));
  entries = [
    ...ideas.map(data=>({kind:"idea",data})),
    ...records.map(data=>({kind:"history",data}))
  ].map(entry=>{
    const d=entry.data;
    const related=entry.kind==="idea" ? (parents.get(d.id)||[]) : [];
    const text=[d.id,d.title,d.summary,d.author,d.year,d.object,d.method,d.result,d.importance,d.potential,d.contribution,...(d.exploration||[]),...(d.applications||[]),
      ...(d.tags||[]),...d.fields.map(f=>FIELD[f]||f),...d.fields,
      ...(d.extensions||[]).flatMap(p=>[p.id,p.title,p.proposal]),...related.flatMap(r=>[r.title,r.author,r.year,r.summary])];
    return {...entry,haystack:normalize(text.join(" "))};
  });
  const rank={new:0,developable:1,completed:2,archived:3};
  entries.sort((a,b)=>rank[statusOf(a)]-rank[statusOf(b)] ||
    (b.data.year||0)-(a.data.year||0) || b.data.updated.localeCompare(a.data.updated) || a.data.title.localeCompare(b.data.title,"id"));
}
function matches(entry) {
  const d=entry.data;
  if(pinnedOnly && !prefs.hasPin(d.id)) return false;
  if(selectedField!=="all" && !d.fields.includes(selectedField)) return false;
  if(status.value!=="all" && statusOf(entry)!==status.value) return false;
  if(year.value!=="all" && (year.value==="unresearched" ? entry.kind!=="idea" : entry.kind!=="history" || String(d.year)!==year.value)) return false;
  return normalize(search.value).split(/\s+/).filter(Boolean).every(term=>entry.haystack.includes(term));
}
function ideaDetail(d) {
  const detail=element("div",null,"history-detail idea-detail");
  const research=element("section");
  research.append(element("h2",d.contribution?"Masalah":"Gagasan Penelitian"),element("p",d.summary));
  if(d.contribution) research.append(element("h2","Kontribusi"),element("p",d.contribution));
  if(d.applications && d.applications.length){
    const list=element("ul",null,"idea-explore");
    d.applications.forEach(x=>list.append(element("li",x)));
    research.append(element("h2","Contoh Penerapan"),list);
  }
  if(d.exploration && d.exploration.length){
    const list=element("ul",null,"idea-explore");
    d.exploration.forEach(x=>list.append(element("li",x)));
    research.append(element("h2","Arah Eksplorasi"),list);
  }
  research.append(element("h2","Objek Penelitian"),element("p",d.object));
  if(d.tags.length) {
    const tags=element("div",null,"history-fields");
    tags.setAttribute("aria-label","Kata kunci");
    d.tags.forEach(t=>tags.append(element("span",t,"history-field"))); research.append(tags);
  }
  const development=element("section");
  development.append(element("h2","Mengapa Penting"),element("p",d.importance),element("h2","Potensi Temuan"),element("p",d.potential));
  const related=parents.get(d.id)||[];
  if(related.length){
    research.append(element("h2","Dikembangkan dari Penelitian"));
    related.forEach(r=>{const p=element("p");p.append(link(r.title+" — "+r.author+" ("+r.year+")","#"+r.id));research.append(p);});
  }
  const siblings=(d.related||[]).map(id=>ideas.find(x=>x.id===id)).filter(Boolean);
  if(siblings.length){
    development.append(element("h2","Ide Terkait"));
    siblings.forEach(s=>{const p=element("p");p.append(link(s.id+" — "+s.title,"#ide/"+s.id));development.append(p);});
  }
  development.append(link("Baca ide lengkap →","#ide/"+d.id));
  detail.append(research,development);return detail;
}
function historyDetail(d) {
  const detail=element("div",null,"history-detail");
  const research=element("section");
  research.append(element("h2","Gagasan Penelitian"),element("p",d.summary),element("h2","Objek Penelitian"),element("p",d.object),element("h2","Metode"),element("p",d.method),element("h2","Hasil yang Dilaporkan"),element("p",d.result));
  if((d.tags||[]).length){
    const tags=element("div",null,"history-fields");
    tags.setAttribute("aria-label","Kata kunci");
    d.tags.forEach(t=>tags.append(element("span",t,"history-field"))); research.append(tags);
  }
  const urls=element("div",null,"history-source-links");
  d.sources.forEach((u,i)=>{
    const a=link(d.sources.length===1?"Sumber E-Theses ↗":"Sumber E-Theses "+(i+1)+" ↗",u);
    a.target="_blank";a.rel="noopener noreferrer";urls.append(a);
  });
  research.append(urls);
  const development=element("section");
  development.append(element("h2","Arah Pengembangan"));
  if(!d.extensions.length) development.append(element("p","Belum ada ide lanjutan untuk penelitian ini."));
  else{
    const props=element("div",null,"history-proposal-list");
    d.extensions.forEach(p=>{
      const prop=element("article",null,"history-proposal "+p.status);
      prop.append(element("h3",p.title),element("p",p.proposal));
      if(p.importance) prop.append(element("h4","Mengapa Penting"),element("p",p.importance));
      if(p.minimum_output) prop.append(element("h4","Luaran Minimum"),element("p",p.minimum_output));
      if((p.references||[]).length){                    // Referensi tertutup secara default
        const box=element("details",null,"history-references-box"),refs=element("ul",null,"history-references");
        p.references.forEach(r=>{const li=element("li");const a=link(r.title+" ↗",r.url);a.target="_blank";a.rel="noopener noreferrer";li.append(a);refs.append(li);});
        box.append(element("summary","Referensi"),refs);prop.append(box);
      }
      prop.append(element("span",ORIGINS[p.origin]+" · "+(p.status==="open"?"Terbuka":"Ditutup"),"history-origin"));
      if(p.status==="closed" && p.closed_reason) prop.append(element("p","Alasan: "+p.closed_reason));
      if(p.idea_id) prop.append(link("Baca ide skripsi lengkap →","#ide/"+encodeURIComponent(p.idea_id)));
      if(p.result_record_id) prop.append(link("Lihat penelitian lanjutan →","#"+encodeURIComponent(p.result_record_id)));
      props.append(prop);
    });
    development.append(props);
  }
  detail.append(research,development);return detail;
}
/* Riwayat satu kartu, dari riwayat.json, dari awal sampai yang terbaru. */
const TIMELINE_KIND={buka:"Pertama Dicatat",arah:"Arah Ditambahkan",dalami:"Pendalaman",koreksi:"Koreksi",literatur:"Literatur",uraian:"Uraian Diperbarui",keputusan:"Keputusan"};
function timelineOf(id) {return timeline.entries.filter(e=>e.card===id);}
function mathText(tag,text,cls) {const n=element(tag,null,cls);n.innerHTML=inline(text,"");return n;}   // inline() meng-escape teksnya
function timelineNode(id) {
  const box=element("div",null,"timeline"),card=timeline.cards.find(c=>c.id===id);
  if(card){
    const start=element("section",null,"tl-start");
    if(card.problem)start.append(element("h3","Masalah yang Dikejar"),mathText("p",card.problem));
    [["Pembatasan",card.limits],["Belum Terjawab",card.open]].forEach(([label,items])=>{
      if(!items.length)return;
      const list=element("ul");items.forEach(x=>list.append(mathText("li",x)));
      start.append(element("h3",label),list);
    });
    if(start.children.length)box.append(start);
  }
  box.append(element("p","Dari awal sampai yang terbaru. Setiap catatan menggambarkan keadaan pada waktu itu dan dapat dikoreksi oleh catatan sesudahnya."+(id.startsWith("RB-")?" Temuan di sini menyangkut arah pengembangan, bukan hasil skripsi yang dirujuk.":"")+" Waktu dalam WIB.","tl-note"));
  let current="",list=null;
  timelineOf(id).forEach(e=>{
    const date=e.at.slice(0,10);
    if(date!==current){
      current=date;list=element("ol",null,"tl-list");
      box.append(element("h3",new Date(date+"T12:00:00Z").toLocaleDateString("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric",timeZone:"UTC"}),"tl-day"),list);
    }
    const li=element("li",null,"tl-item"),time=element("time",e.at.slice(11).replace(":",".")),body=element("div"),meta=element("div",null,"tl-meta");
    li.dataset.kind=e.kind;time.dateTime=e.at+"+07:00";
    meta.append(element("span",TIMELINE_KIND[e.kind],"tl-kind"));
    body.append(mathText("h4",e.title),meta,mathText("p",e.text));
    if(e.points.length){
      const points=element("dl",null,"tl-points");let last="";
      e.points.forEach(x=>{if(x.label!==last)points.append(element("dt",x.label));last=x.label;points.append(mathText("dd",x.text));});
      body.append(points);
    }
    li.append(time,body);list.append(li);
  });
  return box;
}
function entryNode(entry) {
  const d=entry.data, state=statusOf(entry);
  const box=element("details",null,"history-record "+(entry.kind==="idea"?"new-record":"past-record"));box.id=d.id;
  const row=element("summary");
  const title=element("span",null,"history-topic");title.append(element("span",d.title));
  const author=element("span",entry.kind==="history"?d.author:"Belum diteliti","history-author");
  if(entry.kind==="history") author.append(element("span",String(d.year),"history-year"));
  const fields=element("span",null,"history-fields");
  d.fields.forEach(f=>fields.append(element("span",FIELD[f]||f,"history-field")));
  const n=entry.kind==="history"?d.extensions.filter(p=>p.status==="open").length:0;
  const label=element("span",STATUS[state],"history-status "+state);
  if(n>1){const c=element("span",String(n),"count-badge");c.title=n+" arah pengembangan terbuka";c.setAttribute("aria-label",n+" arah pengembangan");label.append(c);}   // lencana angka hanya bila lebih dari satu
  label.title={new:"Ide baru yang belum pernah diteliti",developable:"Penelitian terdahulu yang masih bisa dilanjutkan",completed:"Penelitian terdahulu yang belum punya arah lanjutan",archived:"Ide yang sudah diarsipkan"}[state];
  row.append(title,author,fields,label,prefs.pinButton(d.id,d.title),element("span",d.summary,"history-preview"));
  prefs.bindCardSummary(row,()=>openCard(entry));
  box.append(row,entry.kind==="idea"?ideaDetail(d):historyDetail(d));
  const notes=timelineOf(d.id).length;
  if(notes){   // tampilan daftar; pada tampilan kartu riwayat ada di tab pembaca
    const more=element("details",null,"row-timeline");more.append(element("summary","Riwayat ("+notes+" catatan)"));
    more.addEventListener("toggle",()=>{if(more.open && more.children.length===1){more.append(timelineNode(d.id));typeset(more);}});
    box.append(more);
  }
  return box;
}
function refreshCounts() {
  const n=state=>entries.filter(e=>statusOf(e)===state).length;
  stat.textContent=entries.length+" judul";
  syncPinFilter();
  stat.title=n("new")+" usulan topik · "+n("developable")+" peluang lanjutan · "+n("completed")+" selesai"+(n("archived")?" · "+n("archived")+" arsip":"");
  for(const f of ["all",...Object.keys(FIELD)]) {
    const node=document.querySelector('[data-count="'+f+'"]');
    if(node) node.textContent=String(f==="all"?entries.length:entries.filter(e=>e.data.fields.includes(f)).length);
  }
  [...year.querySelectorAll("option[data-history-year]")].forEach(o=>o.remove());
  [...new Set(records.map(r=>r.year))].sort((a,b)=>b-a).forEach(y=>{
    const o=element("option",String(y));o.value=String(y);o.dataset.historyYear="true";year.append(o);
  });
}
function render() {
  if(!loaded) return;
  const expanded=new Set([...cards.querySelectorAll("details[open]")].map(n=>n.id));
  // Judul yang dipin (tersimpan lokal di browser ini) selalu di atas; urutan lain tidak berubah.
  const filtered=entries.filter(matches).map((e,i)=>[e,i]).sort((a,b)=>(prefs.hasPin(b[0].data.id)-prefs.hasPin(a[0].data.id))||(a[1]-b[1])).map(x=>x[0]);
  cards.replaceChildren();
  if(filtered.length){
    const heading=element("div",null,"history-headings");
    heading.append(element("span","Judul Penelitian"),element("span","Penulis · Tahun"),element("span","Bidang"),element("span","Status"),prefs.pinHeading());
    cards.append(heading);
    filtered.forEach(entry=>{const node=entryNode(entry);if(!prefs.isCards() && expanded.has(node.id))node.open=true;cards.append(node);});
  }
  if(cards.textContent.includes("$")) typeset(cards);   // rumus LaTeX pada judul, ringkasan, dan detail
  message.hidden=true;
  byId("reset").classList.toggle("is-idle",!(search.value.trim()||status.value!=="all"||year.value!=="all"||pinnedOnly||selectedField!=="all"));
  results.textContent=filtered.length+" dari "+entries.length+" judul · "+filtered.filter(e=>statusOf(e)==="new").length+" usulan topik · "+filtered.filter(e=>statusOf(e)==="developable").length+" peluang lanjutan · "+filtered.filter(e=>statusOf(e)==="completed").length+" selesai"+(filtered.some(e=>statusOf(e)==="archived")?" · "+filtered.filter(e=>statusOf(e)==="archived").length+" arsip":"");
  if(!entries.length)showMessage("Belum ada judul yang tercatat","Ide dan riwayat penelitian akan tampil di sini setelah ditambahkan pengelola.");
  else if(!filtered.length)showMessage(pinnedOnly?"Tidak ada judul dipin yang cocok":"Tidak ada penelitian yang cocok",pinnedOnly?"Pin dulu judul yang menarik, atau ubah filter.":"Coba kata kunci lain atau hapus filter.");
}
function chooseField(field) {
  selectedField=field;
  for(const item of fieldOptions.querySelectorAll("button")) {
    const active=item.dataset.field===field;item.classList.toggle("selected",active);item.setAttribute("aria-pressed",String(active));
  }
}
function syncPinFilter() {
  prefs.updatePinFilter(pinFilter,entries.filter(e=>prefs.hasPin(e.data.id)).length,pinnedOnly);
}
function resetInputs() {search.value="";status.value="all";year.value="all";pinnedOnly=false;syncPinFilter();chooseField("all");}
pinFilter.addEventListener("click",()=>{pinnedOnly=!pinnedOnly;syncPinFilter();render();});
document.addEventListener("catalog-pins-change",()=>{syncPinFilter();render();});   // pin memindahkan judul ke atas
document.addEventListener("catalog-view-change",()=>prefs.syncCatalogView(cards));
fieldOptions.addEventListener("click",event=>{
  const button=event.target.closest("button[data-field]");if(!button)return;chooseField(button.dataset.field);render();
});
search.addEventListener("input",render);status.addEventListener("change",render);year.addEventListener("change",render);
byId("reset").addEventListener("click",()=>{resetInputs();render();search.focus();});
function fetchList(path,key) {
  return fetch(path,{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
    .then(data=>{if(data.schema_version!==1||!Array.isArray(data[key]))throw new Error("Format katalog tidak didukung");return data[key];});
}
const loadTimeline=fetch("riwayat.json",{cache:"no-cache"}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json();});
Promise.allSettled([fetchList("catalog.json","ideas"),fetchList("history/catalog.json","records"),loadTimeline]).then(([a,b,c])=>{
  if(c.status==="fulfilled")timeline=c.value;   // tanpa riwayat, katalog tetap berjalan
  if(a.status==="rejected" && b.status==="rejected") {
    stat.textContent="Katalog tidak tersedia";results.textContent="Gagal memuat data";showMessage("Katalog gagal dimuat","Muat ulang halaman, atau buka datanya langsung di GitHub.",true);return;
  }
  ideas=a.status==="fulfilled"?a.value:[];records=b.status==="fulfilled"?b.value:[];
  if(a.status==="rejected" || b.status==="rejected"){
    const warning=byId("load-warning");warning.hidden=false;warning.textContent=(a.status==="rejected"?"Data usulan topik":"Data riwayat penelitian")+" gagal dimuat, jadi daftar ini belum lengkap. Coba muat ulang halaman.";
  }
  buildEntries();loaded=true;refreshCounts();render();route();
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
const readerMeta = byId("reader-meta");
const readerLayout=byId("reader-layout");
let activeReaderHash="", readerToken=0;
const fullscreenButton=byId("reader-fullscreen");
function setReaderFullscreen(full) {
  reader.classList.toggle("reader-fullscreen",full);
  fullscreenButton.setAttribute("aria-pressed",String(full));
  prefs.setIcon(fullscreenButton,full?"minimize":"maximize");
  fullscreenButton.setAttribute("aria-label",full?"Keluar layar penuh":"Layar penuh");
  fullscreenButton.title=full?"Keluar layar penuh":"Layar penuh";
}
fullscreenButton.addEventListener("click",()=>setReaderFullscreen(!reader.classList.contains("reader-fullscreen")));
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
  const sibling = url.match(/^(?:\.\/)?(S1-\d{4,})-[a-z0-9-]+\.md$/);   // tautan antaride dibuka di pembaca
  if (sibling && /^ideas\//.test(basePath)) return "#ide/" + sibling[1];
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
  let i = 0, para = [], glance = false, refs = false;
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
      if (level === 2 && /^Riwayat Revisi\s*$/i.test(h[2])) {
        i++; while (i < lines.length && !/^#{1,2}\s+/.test(lines[i])) i++;
        continue;
      }
      if (level === 1) { i++; continue; }            // judul ditampilkan di kepala pembaca
      if (level === 2 && glance) { out.push("</section>"); glance = false; }
      if (level === 2 && refs) { out.push("</div></details>"); refs = false; }
      const id = slugify(h[2]);
      if (level === 2 && /^Sekilas\s*$/i.test(h[2])) {  // ringkasan masalah–kontribusi–eksplorasi
        toc.push([id, h[2]]); glance = true;
        out.push('<section class="idea-glance" aria-labelledby="' + id + '"><h3 id="' + id + '">Sekilas</h3>'); i++; continue;
      }
      if (level === 2 && /^Referensi\s*$/i.test(h[2])) {  // daftar rujukan, tertutup secara default
        toc.push([id, h[2]]); refs = true;
        out.push('<details class="reference-section" id="' + id + '"><summary>Referensi</summary><div class="reference-body">'); i++; continue;
      }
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
      out.push("<" + tag + (ordered ? ">" : ' role="list">') + items.map(t => "<li>" + inline(t, basePath) + "</li>").join("") + "</" + tag + ">"); continue;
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
  if (glance) out.push("</section>");
  if (refs) out.push("</div></details>");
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
function setReaderMeta(data) {
  const fields=(data.fields||[]).map(f=>FIELD[f]||f);
  const tags=data.tags||[];
  readerMeta.replaceChildren();
  fields.forEach(f=>readerMeta.append(element("span",f,"reader-meta-field")));
  if(tags.length) readerMeta.append(element("span",(fields.length?"· ":"")+tags.join(" · "),"reader-meta-tags"));
  readerMeta.setAttribute("aria-label",[
    fields.length?"Kelompok: "+fields.join(", "):"",
    tags.length?"Kata kunci: "+tags.join(", "):""
  ].filter(Boolean).join(". "));
  readerMeta.hidden=!fields.length && !tags.length;
}
function prepareReader(kind,id,title) {
  reader.classList.toggle("history-reader",kind==="history");
  readerBody.classList.toggle("prose",kind==="idea");
  readerBody.classList.toggle("history-reader-body",kind==="history");
  readerToc.hidden=kind==="history";
  prefs.bindPinButton(byId("reader-pin"),id,title);
  showTimelineTab(id);
  activeReaderHash=kind==="idea"?"#ide/"+id:"#"+id;
  readerToken++;
  return readerToken;
}
const readerTabs=byId("reader-tabs"),readerTimeline=byId("reader-timeline"),tabText=byId("tab-text"),tabHistory=byId("tab-history");
function chooseTab(history) {
  [[tabText,!history],[tabHistory,history]].forEach(([tab,on])=>{tab.setAttribute("aria-selected",String(on));tab.tabIndex=on?0:-1;});
  readerLayout.hidden=history;readerTimeline.hidden=!history;
}
function showTimelineTab(id) {
  const n=timelineOf(id).length;
  readerTabs.hidden=!n;tabHistory.textContent="Riwayat ("+n+")";
  readerTimeline.replaceChildren();readerTimeline.scrollTop=0;chooseTab(false);
  if(n){readerTimeline.append(timelineNode(id));typeset(readerTimeline);}
}
tabText.addEventListener("click",()=>chooseTab(false));
tabHistory.addEventListener("click",()=>chooseTab(true));
readerTabs.addEventListener("keydown",ev=>{
  if(!["ArrowLeft","ArrowRight"].includes(ev.key))return;
  ev.preventDefault();const history=readerTimeline.hidden;chooseTab(history);(history?tabHistory:tabText).focus();
});
function showReader() {
  if(!reader.open){lastFocus=document.activeElement;reader.showModal();}
  readerLayout.scrollTop=0;
}
// Geser hanya panel isi pembaca. scrollIntoView ikut menggeser jendela dialog
// sehingga header terdorong keluar dan muncul ruang kosong di bawah.
function scrollReaderTo(target) {
  if(!target)return;
  if(target.tagName==="DETAILS")target.open=true;      // Referensi dibuka saat dituju
  const top=target.getBoundingClientRect().top-readerLayout.getBoundingClientRect().top+readerLayout.scrollTop-8;
  readerLayout.scrollTo({top:Math.max(0,top),behavior:"smooth"});
}
readerBody.addEventListener("click",ev=>{             // tautan jangkar di dalam uraian (#bagian-...)
  const a=ev.target.closest('a[href^="#"]');
  if(!a || a.getAttribute("href").startsWith("#ide/"))return;
  const target=document.getElementById(decodeURIComponent(a.getAttribute("href").slice(1)));
  if(target && readerBody.contains(target)){ev.preventDefault();scrollReaderTo(target);}
});
function openReader(idea) {
  const token=prepareReader("idea",idea.id,idea.title);
  setReaderMeta(idea);
  const title=element("h2",idea.title);title.id="reader-title";   // kepala pembaca hanya berisi judul
  readerHead.replaceChildren(title);typeset(readerHead);
  readerToc.replaceChildren();
  readerBody.replaceChildren(element("p","Memuat uraian lengkap…","reader-loading"));
  showReader();
  fetch(idea.path,{cache:"no-cache"})
    .then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.text();})
    .then(text=>{
      if(token!==readerToken || !reader.open)return;
      const {html,toc}=markdownToHtml(text,idea.path);
      readerBody.innerHTML=html;
      toc.forEach(([id,label])=>{
        const a=element("a",label);a.href="#"+id;
        a.addEventListener("click",ev=>{ev.preventDefault();scrollReaderTo(document.getElementById(id));});
        readerToc.append(a);
      });
      typeset(readerBody);
    })
    .catch(()=>{
      if(token!==readerToken || !reader.open)return;
      const p=element("p","Uraian lengkap gagal dimuat. ","reader-loading");p.append(link("Baca berkas sumber ↗",REPO+"/blob/main/"+idea.path.split("/").map(encodeURIComponent).join("/")));readerBody.replaceChildren(p);
    });
}
function openHistoryReader(record) {
  prepareReader("history",record.id,record.title);
  setReaderMeta(record);
  const title=element("h2",record.title);title.id="reader-title";   // judul + penulis dan tahun karya terdahulu
  readerHead.replaceChildren(title,element("p",record.author+" · "+record.year,"reader-dates"));
  readerToc.replaceChildren();readerBody.replaceChildren(historyDetail(record));showReader();typeset(readerHead);typeset(readerBody);
}
function openCard(entry) {
  const hash=entry.kind==="idea"?"#ide/"+entry.data.id:"#"+entry.data.id;
  if(location.hash!==hash)history.pushState(null,"",hash);
  if(entry.kind==="idea")openReader(entry.data);else openHistoryReader(entry.data);
}
function closeReader(clearHash=true) {
  if(!reader.open)return;
  const hash=activeReaderHash;activeReaderHash="";readerToken++;
  reader.close();
  if(clearHash && location.hash===hash)history.replaceState(null,"",location.pathname+location.search);
}
function route() {
  if(!loaded)return;
  const m=location.hash.match(/^#ide\/(S1-\d{4,})$/);
  const idea=m&&ideas.find(x=>x.id===m[1]);
  if(idea){openReader(idea);return;}
  const id=location.hash.slice(1),record=/^RB-\d+$/.test(id)&&records.find(r=>r.id===id);
  if(record && prefs.isCards()){openHistoryReader(record);return;}
  closeReader(false);
  if(!record)return;
  let item=byId(id);
  if(!item){resetInputs();render();item=byId(id);}
  if(item){item.open=true;item.scrollIntoView({block:"start",behavior:"auto"});}
}
window.addEventListener("hashchange",route);
reader.addEventListener("close",()=>{
  if(reader.open)return;
  setReaderFullscreen(false);
  if(lastFocus && lastFocus.isConnected!==false)lastFocus.focus({preventScroll:true});
  else search.focus({preventScroll:true});
});
reader.addEventListener("cancel",ev=>{ev.preventDefault();closeReader();});
reader.addEventListener("click",ev=>{if(ev.target===reader)closeReader();});
byId("reader-close").addEventListener("click",()=>closeReader());
byId("reader-close-icon").addEventListener("click",()=>closeReader());
