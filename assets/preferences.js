"use strict";
(() => {
  const root = document.documentElement;
  const prefix = "bank-ide-s1:";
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
    root.dataset[kind]=choice;
    if(persist) write(kind,choice);
    document.querySelectorAll("[data-"+kind+"-choice]").forEach(btn=>{
      btn.setAttribute("aria-pressed",String(btn.dataset[kind+"Choice"]===choice));
    });
    if(kind==="theme"){
      const meta=document.querySelector('meta[name="theme-color"]');
      if(meta)meta.setAttribute("content",choice==="dark"?"#17221f":"#ffffff");
    }
  }
  function updatePinButton(btn) {
    const pinned=pins.has(btn.dataset.pinId);
    btn.textContent=pinned?"Dipin":"Pin";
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
  window.catalogPrefs={hasPin:id=>pins.has(id),pinButton,bindPinButton,togglePin};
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
