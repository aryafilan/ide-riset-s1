"use strict";
(() => {
  const root = document.documentElement;
  const prefix = "bank-ide-s1:";
  const icons = {"pin":"<svg class=\"ui-icon icon-pin\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path class=\"pin-shape\" d=\"M16 9V4l1-1H7l1 1v5l-4 5v2h16v-2l-4-5Z\"/><path d=\"M12 16v6\"/></svg>","maximize":"<svg class=\"ui-icon icon-maximize\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5\"/></svg>","minimize":"<svg class=\"ui-icon icon-minimize\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\" focusable=\"false\"><path d=\"M3 8h5V3m13 5h-5V3M8 21v-5H3m13 5v-5h5\"/></svg>"};
  function setIcon(el,name) { el.innerHTML = icons[name] || ""; }
  function pinHeading() { const el=document.createElement("span");el.className="pin-heading";el.setAttribute("aria-label","Pin");el.title="Pin";setIcon(el,"pin");return el; }
  function updatePinFilter(btn,count,active) {
    setIcon(btn,"pin");const n=document.createElement("span");n.textContent=String(count);btn.append(n);
    btn.setAttribute("aria-pressed",String(active));btn.setAttribute("aria-label",(active?"Tampilkan semua judul":"Tampilkan judul dipin")+" ("+count+")");btn.title=active?"Tampilkan semua judul":"Tampilkan judul dipin";
  }
  function read(key) { try { return localStorage.getItem(prefix+key); } catch { return null; } }
  function write(key,value) { try { localStorage.setItem(prefix+key,value); } catch { /* This session can still use preferences. */ } }
  const validId = id => typeof id === "string" && /^(S1-\d{4,}|RB-\d+)$/.test(id);
  function readPins() {
    try { const data=JSON.parse(read("pins:v1") || "[]"); return new Set(Array.isArray(data)?data.filter(validId):[]); }
    catch { return new Set(); }
  }
  let pins=readPins();
  function setChoice(kind,value,persist=false) {
    const allowed=kind==="theme"?["light","dark"]:["cards","list"];
    const choice=allowed.includes(value)?value:allowed[0];
    const previous=root.dataset[kind];
    root.dataset[kind]=choice;
    if(persist) write(kind,choice);
    document.querySelectorAll("[data-"+kind+"-choice]").forEach(btn=>{
      btn.setAttribute("aria-pressed",String(btn.dataset[kind+"Choice"]===choice));
    });
    if(kind==="theme"){
      const meta=document.querySelector('meta[name="theme-color"]');
      if(meta)meta.setAttribute("content",choice==="dark"?"#19191b":"#f9fbfe");
    }
    if(kind==="view" && previous!==choice)document.dispatchEvent(new CustomEvent("catalog-view-change"));
  }
  function updatePinButton(btn) {
    const pinned=pins.has(btn.dataset.pinId);
    if(!btn.querySelector(".ui-icon"))setIcon(btn,"pin");
    btn.setAttribute("aria-pressed",String(pinned));
    btn.setAttribute("aria-label",(pinned?"Lepas pin: ":"Pin: ")+(btn.dataset.pinTitle||"judul penelitian"));
    btn.title=pinned?"Lepas pin":"Simpan di browser ini";
  }
  function bindPinButton(btn,id,title) {
    btn.type="button";btn.dataset.pinId=id;btn.dataset.pinTitle=title;
    updatePinButton(btn);return btn;
  }
  function pinButton(id,title) {
    const btn=document.createElement("button");btn.className="pin-button";
    return bindPinButton(btn,id,title);
  }
  function announcePins() {
    document.querySelectorAll("[data-pin-id]").forEach(updatePinButton);
    document.dispatchEvent(new CustomEvent("catalog-pins-change"));
  }
  function togglePin(id) {
    if(!validId(id))return;
    if(pins.has(id))pins.delete(id);else pins.add(id);
    write("pins:v1",JSON.stringify([...pins]));announcePins();
  }
  function syncPreferenceButtons() {
    setChoice("theme",root.dataset.theme);setChoice("view",root.dataset.view);
  }
  function isCards(){return root.dataset.view==="cards";}
  function bindCardSummary(row,open) {
    if(isCards())row.setAttribute("aria-haspopup","dialog");
    row.addEventListener("click",event=>{
      if(!isCards() || event.target.closest("button"))return;
      event.preventDefault();open(row);
    });
  }
  function syncCatalogView(list) {
    list.querySelectorAll("details.history-record").forEach(box=>{
      const row=box.querySelector("summary");
      if(isCards()){box.open=false;row.setAttribute("aria-haspopup","dialog");}
      else row.removeAttribute("aria-haspopup");
    });
  }
  window.catalogPrefs={isCards,bindCardSummary,syncCatalogView,hasPin:id=>pins.has(id),pinButton,bindPinButton,togglePin,pinHeading,updatePinFilter,setIcon};
  setChoice("theme",read("theme"));setChoice("view",read("view"));
  document.addEventListener("DOMContentLoaded",syncPreferenceButtons);
  document.addEventListener("click",e=>{
    const btn=e.target.closest("button");
    if(!btn)return;
    if(btn.dataset.themeChoice){setChoice("theme",btn.dataset.themeChoice,true);return;}
    if(btn.dataset.viewChoice){setChoice("view",btn.dataset.viewChoice,true);return;}
    if(btn.dataset.pinId){e.preventDefault();e.stopPropagation();togglePin(btn.dataset.pinId);}
  });
  window.addEventListener("storage",e=>{
    if(e.key===prefix+"pins:v1" || e.key===null){pins=readPins();announcePins();}
    if(e.key===prefix+"theme" || e.key===null)setChoice("theme",read("theme"));
    if(e.key===prefix+"view" || e.key===null)setChoice("view",read("view"));
  });
})();
