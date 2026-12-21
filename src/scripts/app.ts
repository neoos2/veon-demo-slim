// SLIM homepage interactions: district picker (signature), procedure switcher, team tabs, mobile bar, menu.
// Everything works on top of static HTML: without JS all branches, procedures and specialists are listed.

interface Chosen { id: string; name: string; tel: string; }
let chosen: Chosen | null = null; // kept only while the page is open: no cookies, no storage

const picker = document.querySelector<HTMLElement>("[data-picker]");
const radios = picker ? Array.from(picker.querySelectorAll<HTMLButtonElement>('[role="radio"]')) : [];
const rail = picker?.querySelector<HTMLElement>(".pick__rail");

function placeRail() {
  if (!picker || !rail || !chosen) return;
  const btn = radios.find((r) => r.dataset.id === chosen!.id);
  if (!btn) return;
  rail.style.setProperty("--rail-x", `${btn.offsetLeft}px`);
  rail.style.setProperty("--rail-y", `${btn.offsetTop}px`);
  rail.style.setProperty("--rail-h", `${btn.offsetHeight}px`);
}

function choose(btn: HTMLButtonElement, focus = false) {
  if (!picker) return;
  const first = !chosen;
  chosen = { id: btn.dataset.id!, name: btn.dataset.name!, tel: btn.dataset.tel! };
  radios.forEach((r) => {
    const on = r === btn;
    r.setAttribute("aria-checked", String(on));
    r.tabIndex = on ? 0 : -1;
  });
  if (first && rail) { rail.style.transition = "none"; placeRail(); void rail.offsetWidth; rail.style.transition = ""; }
  else placeRail();
  picker.classList.add("is-chosen");
  picker.querySelectorAll<HTMLElement>("[data-panel]").forEach((p) => p.classList.toggle("is-on", p.dataset.panel === chosen!.id));
  document.querySelectorAll<HTMLElement>("[data-branch]").forEach((li) => li.classList.toggle("is-chosen", li.dataset.branch === chosen!.id));
  const mark = document.querySelector<HTMLElement>("[data-mark]");
  if (mark) mark.textContent = chosen.name;
  if (focus) btn.focus();
  syncBook();
}

radios.forEach((r, i) => {
  r.addEventListener("click", () => choose(r));
  r.addEventListener("keydown", (e) => {
    const k = e.key;
    let n = -1;
    if (k === "ArrowRight" || k === "ArrowDown") n = (i + 1) % radios.length;
    if (k === "ArrowLeft" || k === "ArrowUp") n = (i - 1 + radios.length) % radios.length;
    if (k === "Home") n = 0;
    if (k === "End") n = radios.length - 1;
    if (n >= 0) { e.preventDefault(); choose(radios[n], true); }
  });
});
window.addEventListener("resize", placeRail, { passive: true });

// «Записатися»: before a choice — to the picker; after — straight to the branch phone
function syncBook() {
  document.querySelectorAll<HTMLAnchorElement>("[data-book]").forEach((a) => {
    if (chosen) { a.href = `tel:${chosen.tel}`; a.setAttribute("aria-label", `Записатися: подзвонити на ${chosen.name}`); }
  });
  const main = document.querySelector<HTMLAnchorElement>("[data-mbar-main]");
  const text = document.querySelector<HTMLElement>("[data-mbar-text]");
  if (main && text && chosen) { main.href = `tel:${chosen.tel}`; text.textContent = `${chosen.name} · Подзвонити`; }
}
document.querySelectorAll<HTMLAnchorElement>("[data-book]").forEach((a) => {
  a.addEventListener("click", () => {
    if (chosen) return;
    const target = radios[0];
    if (target) window.setTimeout(() => target.focus({ preventScroll: true }), 450);
  });
});

// Mobile bar after the first screen
const bar = document.querySelector<HTMLElement>("[data-mbar]");
const hero = document.getElementById("top");
if (bar && hero && "IntersectionObserver" in window) {
  new IntersectionObserver(([e]) => bar.classList.toggle("is-on", !e.isIntersecting), { threshold: 0 }).observe(hero);
}

// Menu: close after choosing a section, on Escape
const menu = document.querySelector<HTMLDetailsElement>("[data-menu]");
if (menu) {
  menu.addEventListener("click", (e) => { if ((e.target as HTMLElement).closest("a")) menu.open = false; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && menu.open) { menu.open = false; menu.querySelector("summary")?.focus(); } });
  menu.addEventListener("toggle", () => document.documentElement.style.overflow = menu.open ? "hidden" : "");
}

// Procedure switcher (effect 3: crossfade on wide screens)
const procItems = Array.from(document.querySelectorAll<HTMLElement>("[data-proc-item]"));
procItems.forEach((item) => {
  item.querySelector<HTMLButtonElement>(".proc__btn")?.addEventListener("click", () => {
    procItems.forEach((o) => {
      o.classList.toggle("is-on", o === item);
      o.querySelector(".proc__btn")?.setAttribute("aria-pressed", String(o === item));
    });
  });
});

// Team tabs with moving underline + strip arrows
const tablist = document.querySelector<HTMLElement>("[data-tabs]");
if (tablist) {
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  const ink = tablist.querySelector<HTMLElement>(".team__ink");
  const arrows = Array.from(document.querySelectorAll<HTMLButtonElement>(".team__arrow"));
  const panels = tabs.map((t) => document.getElementById(t.getAttribute("aria-controls")!)!);
  let current = 0;
  const track = () => panels[current]?.querySelector<HTMLElement>(".team__track");
  const syncArrows = () => {
    const t = track();
    if (!t) return;
    const max = t.scrollWidth - t.clientWidth - 2;
    arrows[0].disabled = t.scrollLeft <= 2;
    arrows[1].disabled = t.scrollLeft >= max;
  };
  const moveInk = () => {
    const t = tabs[current];
    if (!ink) return;
    ink.style.setProperty("--ink-x", `${t.offsetLeft}px`);
    ink.style.setProperty("--ink-s", String(t.offsetWidth / 100));
  };
  const select = (i: number, focus = false) => {
    current = i;
    tabs.forEach((t, j) => { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    panels.forEach((p, j) => p.classList.toggle("is-on", j === i));
    moveInk();
    syncArrows();
    if (focus) { tabs[i].focus(); tabs[i].scrollIntoView({ block: "nearest", inline: "nearest" }); }
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(i));
    t.addEventListener("keydown", (e) => {
      let n = -1;
      if (e.key === "ArrowRight") n = (i + 1) % tabs.length;
      if (e.key === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === "Home") n = 0;
      if (e.key === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(n, true); }
    });
  });
  arrows.forEach((a) => a.addEventListener("click", () => {
    const t = track();
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".team__card");
    const step = card ? card.offsetWidth + 24 : 280;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    t.scrollBy({ left: Number(a.dataset.dir) * step, behavior: reduce ? "auto" : "smooth" });
  }));
  panels.forEach((p) => p.querySelector(".team__track")?.addEventListener("scroll", syncArrows, { passive: true }));
  window.addEventListener("resize", () => { moveInk(); syncArrows(); }, { passive: true });
  select(0);
  window.addEventListener("load", moveInk, { once: true });
}

// FutureLink notes stay inside the viewport near the right edge
const fitNote = (e: Event) => {
  const link = (e.target as HTMLElement).closest?.(".future-link");
  const note = link?.querySelector<HTMLElement>(".future-link__note");
  if (!note) return;
  note.style.marginLeft = "0px";
  const r = note.getBoundingClientRect();
  const over = r.right - (document.documentElement.clientWidth - 8);
  if (over > 0) note.style.marginLeft = `${-Math.ceil(over)}px`;
};
document.addEventListener("pointerover", fitNote, { passive: true });
document.addEventListener("focusin", fitNote);
