"use strict";
const FIELDS = {graf:"Graf",fuzzy:"Fuzzy",optimasi:"Optimasi",kombinatorika:"Kombinatorika"};
const ORIGINS = {agent:"Usulan pengembangan",pemilik:"Usulan pengembangan",abstrak:"Saran pengembangan dari abstrak"};
const search = document.getElementById("history-search");
const field = document.getElementById("history-field");
const year = document.getElementById("history-year");
const state = document.getElementById("history-status");
const list = document.getElementById("history-list");
const message = document.getElementById("history-message");
const count = document.getElementById("history-result-count");
const stats = document.getElementById("history-stats");
let records = [];
let loaded = false, pinnedOnly = false;
const prefs=window.catalogPrefs;
const pinFilter=document.getElementById("pinned-only");
const statusOf = record => record.extensions.some(p=>p.status==="open") ? "developable" : "completed";
function el(tag, value, cls) {
  const node = document.createElement(tag);
  if (typeof value === "string") node.textContent = value;
  if (cls) node.className = cls;
  return node;
}
function link(label, href) {
  const a = el("a",label);
  a.href=href;
  return a;
}
function statusLabel(record) {
  const n=record.extensions.filter(p=>p.status==="open").length;
  return n ? "Peluang Lanjutan" : "Selesai";
}
function statusNode(record) {   // label status + lencana angka bila arah pengembangan lebih dari satu
  const n=record.extensions.filter(p=>p.status==="open").length;
  const node=el("span",statusLabel(record),"history-status "+statusOf(record));
  if(n>1){const c=el("span",String(n),"count-badge");c.title=n+" arah pengembangan terbuka";c.setAttribute("aria-label",n+" arah pengembangan");node.append(c);}
  return node;
}
function recordNode(record) {
  const box=el("details",null,"history-record");
  box.id=record.id;
  const row=el("summary");
  const title=el("span",null,"history-topic");
  title.append(el("span",record.title));
  const author=el("span",record.author,"history-author");
  author.append(el("span",String(record.year),"history-year"));
  const fields=el("span",null,"history-fields");
  record.fields.forEach(f=>fields.append(el("span",FIELDS[f],"history-field")));
  row.append(title,author,fields,statusNode(record),prefs.pinButton(record.id,record.title),el("span",record.summary,"history-preview"));
  prefs.bindCardSummary(row,()=>openHistoryCard(record));
  box.append(row,recordDetail(record));return box;
}
function recordDetail(record) {
  const detail=el("div",null,"history-detail");
  const research=el("section");
  research.append(el("h2","Gagasan Penelitian"),el("p",record.summary),el("h2","Objek Penelitian"),el("p",record.object),el("h2","Metode"),el("p",record.method),el("h2","Hasil yang Dilaporkan"),el("p",record.result));
  if((record.tags||[]).length){
    const tags=el("div",null,"history-fields");
    tags.setAttribute("aria-label","Kata kunci");
    record.tags.forEach(t=>tags.append(el("span",t,"history-field"))); research.append(tags);
  }
  const urls=el("div",null,"history-source-links");
  record.sources.forEach((u,i)=>{
    const a=link(record.sources.length===1?"Sumber E-Theses ↗":"Sumber E-Theses "+(i+1)+" ↗",u);
    a.target="_blank";a.rel="noopener noreferrer";urls.append(a);
  });
  research.append(urls);

  const development=el("section");
  development.append(el("h2","Arah Pengembangan"));
  if (record.extensions.length===0) {
    development.append(el("p","Belum ada ide lanjutan untuk penelitian ini. Bagian ini akan diperbarui jika muncul pertanyaan baru."));
  } else {
    const props=el("div",null,"history-proposal-list");
    record.extensions.forEach(p=>{
      const prop=el("article",null,"history-proposal "+p.status);
      prop.append(el("h3",p.title),el("p",p.proposal));
      if(p.importance) prop.append(el("h4","Mengapa Penting"),el("p",p.importance));
      if(p.minimum_output) prop.append(el("h4","Luaran Minimum"),el("p",p.minimum_output));
      if((p.references||[]).length){                    // Referensi tertutup secara default
        const box=el("details",null,"history-references-box"),refs=el("ul",null,"history-references");
        p.references.forEach(r=>{const li=el("li");const a=link(r.title+" ↗",r.url);a.target="_blank";a.rel="noopener noreferrer";li.append(a);refs.append(li);});
        box.append(el("summary","Referensi"),refs);prop.append(box);
      }
      prop.append(el("span",ORIGINS[p.origin]+" · "+(p.status==="open"?"Terbuka":"Ditutup"),"history-origin"));
      if(p.status==="closed" && p.closed_reason) prop.append(el("p","Alasan: "+p.closed_reason));
      if(p.idea_id) prop.append(link("Baca ide skripsi lengkap ↗","./#ide/"+encodeURIComponent(p.idea_id)));
      if(p.result_record_id) prop.append(link("Lihat penelitian lanjutan ↗","#"+encodeURIComponent(p.result_record_id)));
      props.append(prop);
    });
    development.append(props);
  }
  detail.append(research,development);
  return detail;
}
function normalize(value) {
  return String(value ?? "").replace(/\\(mathbb|mathfrak|mathrm|operatorname|text|dfrac|tfrac|frac|sqrt|cdot|left|right|langle|rangle)/g," ").toLocaleLowerCase("id").normalize("NFKD")
    .replace(/[\u0300-\u036f]/g,"").replace(/['’‘`ʼ]/g,"").replace(/[^\p{L}\p{N}]+/gu," ").trim();
}
// Rumus ditulis sebagai LaTeX ($...$) dan dirender dengan KaTeX, sama seperti katalog utama.
const KATEX="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/";
let katexPromise=null;
function loadKatex(){
  if(katexPromise) return katexPromise;
  const add=(tag,attrs)=>new Promise((ok,fail)=>{const n=document.createElement(tag);Object.assign(n,attrs);n.onload=ok;n.onerror=fail;document.head.append(n);});
  katexPromise=add("link",{rel:"stylesheet",href:KATEX+"katex.min.css"}).then(()=>add("script",{src:KATEX+"katex.min.js"})).then(()=>add("script",{src:KATEX+"contrib/auto-render.min.js"})).catch(()=>null);
  return katexPromise;
}
function typeset(node){
  if(!node.textContent.includes("$")) return;
  loadKatex().then(()=>{if(typeof window.renderMathInElement==="function")window.renderMathInElement(node,{delimiters:[{left:"$$",right:"$$",display:true},{left:"$",right:"$",display:false}],throwOnError:false});});
}
function matches(record) {
  if(pinnedOnly && !prefs.hasPin(record.id)) return false;
  if (field.value!=="all" && !record.fields.includes(field.value)) return false;
  if (year.value!=="all" && String(record.year)!==year.value) return false;
  if (state.value!=="all" && statusOf(record)!==state.value) return false;
  const haystack=normalize([record.id,record.title,record.author,record.year,record.summary,record.object,record.method,record.result,...(record.tags||[]),...record.fields.map(f=>FIELDS[f]),...record.extensions.flatMap(x=>[x.title,x.proposal])].join(" "));
  return normalize(search.value).split(/\s+/).filter(Boolean).every(term=>haystack.includes(term));
}
function render() {
  if(!loaded) return;
  const expanded=new Set([...list.querySelectorAll("details[open]")].map(n=>n.id));
  // Judul yang dipin selalu di atas; urutan lain tidak berubah.
  const shown=records.filter(matches).map((r,i)=>[r,i]).sort((a,b)=>(prefs.hasPin(b[0].id)-prefs.hasPin(a[0].id))||(a[1]-b[1])).map(x=>x[0]);
  const headings=el("div",null,"history-headings");
  headings.append(el("span","Judul Penelitian"),el("span","Penulis · Tahun"),el("span","Bidang"),el("span","Pengembangan"),prefs.pinHeading());
  list.replaceChildren();
  if(shown.length) {
    list.append(headings);
    shown.forEach(record=>{
      const node=recordNode(record);
      if(!prefs.isCards() && expanded.has(record.id)) node.open=true;
      list.append(node);
    });
  }
  message.hidden=shown.length!==0;
  message.textContent=records.length===0?"Belum ada riwayat penelitian yang tercatat.":"Tidak ada penelitian yang cocok. Coba ubah filter.";
  count.textContent=shown.length+" dari "+records.length+" penelitian";
  typeset(list);
}
function syncPinFilter(){prefs.updatePinFilter(pinFilter,records.filter(r=>prefs.hasPin(r.id)).length,pinnedOnly);}
function resetInputs() { search.value="";field.value="all";year.value="all";state.value="all";pinnedOnly=false;syncPinFilter(); }
pinFilter.addEventListener("click",()=>{pinnedOnly=!pinnedOnly;syncPinFilter();render();});
document.addEventListener("catalog-pins-change",()=>{syncPinFilter();render();});   // pin memindahkan judul ke atas
document.addEventListener("catalog-view-change",()=>prefs.syncCatalogView(list));
const reader=document.getElementById("reader"),readerHead=document.getElementById("reader-head"),readerBody=document.getElementById("reader-body"),readerLayout=document.getElementById("reader-layout"),fullscreenButton=document.getElementById("reader-fullscreen");
let readerHash="",lastFocus=null;
function setReaderFullscreen(full){
  reader.classList.toggle("reader-fullscreen",full);
  fullscreenButton.setAttribute("aria-pressed",String(full));
  prefs.setIcon(fullscreenButton,full?"minimize":"maximize");
  fullscreenButton.setAttribute("aria-label",full?"Keluar layar penuh":"Layar penuh");fullscreenButton.title=full?"Keluar layar penuh":"Layar penuh";
}
fullscreenButton.addEventListener("click",()=>setReaderFullscreen(!reader.classList.contains("reader-fullscreen")));
function openHistoryReader(record){
  readerHash="#"+record.id;
  const meta=el("div",null,"card-meta");meta.append(statusNode(record));
  record.fields.forEach(f=>meta.append(el("span",FIELDS[f]||f,"tag")));
  const title=el("h2",record.title);title.id="reader-title";
  readerHead.replaceChildren(meta,title,el("p",record.author+" · "+record.year,"reader-dates"));
  readerBody.replaceChildren(recordDetail(record));typeset(readerHead);typeset(readerBody);
  prefs.bindPinButton(document.getElementById("reader-pin"),record.id,record.title);
  if(!reader.open){lastFocus=document.activeElement;reader.showModal();}
  readerLayout.scrollTop=0;
}
function openHistoryCard(record){
  const hash="#"+record.id;if(location.hash!==hash)history.pushState(null,"",hash);openHistoryReader(record);
}
function closeReader(clearHash=true){
  if(!reader.open)return;const hash=readerHash;readerHash="";reader.close();
  if(clearHash&&location.hash===hash)history.replaceState(null,"",location.pathname+location.search);
}
reader.addEventListener("close",()=>{if(reader.open)return;setReaderFullscreen(false);if(lastFocus&&lastFocus.isConnected!==false)lastFocus.focus({preventScroll:true});else search.focus({preventScroll:true});});
reader.addEventListener("cancel",ev=>{ev.preventDefault();closeReader();});
reader.addEventListener("click",ev=>{if(ev.target===reader)closeReader();});
document.getElementById("reader-close").addEventListener("click",()=>closeReader());
document.getElementById("reader-close-icon").addEventListener("click",()=>closeReader());
function openHash() {
  const id=location.hash.slice(1),record=/^RB-\d+$/.test(id)&&records.find(r=>r.id===id);
  if(record&&prefs.isCards()){openHistoryReader(record);return;}
  closeReader(false);
  if(!record)return;
  let item=document.getElementById(id);
  if(!item){resetInputs();render();item=document.getElementById(id);}
  if(item){item.open=true;item.scrollIntoView({block:"start",behavior:"auto"});}
}
search.addEventListener("input",render);
field.addEventListener("change",render);
year.addEventListener("change",render);
state.addEventListener("change",render);
document.getElementById("history-reset").addEventListener("click",()=>{resetInputs();render();search.focus();});
window.addEventListener("hashchange",openHash);
fetch("history/catalog.json",{cache:"no-cache"})
  .then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()})
  .then(data=>{
    if(data.schema_version!==1 || !Array.isArray(data.records))throw new Error("Format riwayat tidak didukung");
    records=[...data.records].sort((a,b)=>b.year-a.year||a.title.localeCompare(b.title,"id"));
    const available=records.filter(r=>statusOf(r)==="developable").length;
    stats.replaceChildren(el("strong",records.length+" penelitian"),el("span",available+" peluang lanjutan","available"),el("span",(records.length-available)+" selesai"));
    [...new Set(records.map(r=>r.year))].sort((a,b)=>b-a).forEach(y=>{const option=el("option",String(y));option.value=String(y);year.append(option);});
    loaded=true;syncPinFilter();render();openHash();
  })
  .catch(()=>{
    loaded=false;stats.textContent="Riwayat tidak tersedia";count.textContent="Gagal memuat data";
    message.hidden=false;message.replaceChildren(el("span","Riwayat gagal dimuat. "),link("Lihat data pada GitHub ↗","https://github.com/aryafilan/ide-riset-s1/blob/main/history/catalog.json"));
  });
