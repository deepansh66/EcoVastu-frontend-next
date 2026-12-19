"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Client behaviours ported from the preview's script (script1.js), minus view
// switching (views are real routes now): mobile menu, EN/Hinglish toggle
// (data-en/data-hi, persisted site-wide in localStorage), active nav state,
// and the Online Vastu Plan WhatsApp-link builder.
const LANG_KEY = "ecovastu-lang";
const NAV_FOR_PATH = [
  ["/services", "services"], ["/areas", "areas"], ["/plan", "plan"],
  ["/blog", "blog"], ["/stories", "stories"], ["/reviews", "reviews"],
  ["/faq", "faq"], ["/about", "about"], ["/contact", "contact"],
];

function storedLang() {
  try { return localStorage.getItem(LANG_KEY) || "en"; } catch { return "en"; }
}

function setLang(lang) {
  document.querySelectorAll("[data-en],[data-hi]").forEach((n) => {
    const v = n.getAttribute(lang === "hi" ? "data-hi" : "data-en");
    if (v !== null) n.innerHTML = v;
  });
  document.querySelectorAll("img[data-alt-en]").forEach((n) => {
    const v = n.getAttribute(lang === "hi" ? "data-alt-hi" : "data-alt-en");
    if (v !== null) n.alt = v;
  });
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const on = b.getAttribute("data-lang") === lang;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* private mode */ }
}

function bindPlanForm() {
  const planBtn = document.getElementById("planWaBtn");
  if (!planBtn || planBtn.dataset.evBound) return;
  planBtn.dataset.evBound = "1";
  const val = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
  const refresh = () => {
    const lines = ["Namaste, mujhe Online Vastu Plan ke liye enquiry karni hai."];
    if (val("planPlotSize")) lines.push("Plot size: " + val("planPlotSize"));
    if (val("planFacing")) lines.push("Facing: " + val("planFacing"));
    if (val("planFloors")) lines.push("Floors: " + val("planFloors"));
    if (val("planType")) lines.push("Type: " + val("planType"));
    if (val("planRooms")) lines.push("Rooms: " + val("planRooms"));
    if (val("planCity")) lines.push("City: " + val("planCity"));
    if (val("planName")) lines.push("Name: " + val("planName"));
    if (val("planNotes")) lines.push("Note: " + val("planNotes"));
    planBtn.href = "https://wa.me/917710788800?text=" + encodeURIComponent(lines.join("\n"));
  };
  ["planPlotSize", "planFacing", "planFloors", "planType", "planRooms", "planCity", "planName", "planNotes"]
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.addEventListener("input", refresh); el.addEventListener("change", refresh); }
    });
  refresh();
}

export default function SiteEffects() {
  const pathname = usePathname();
  useEffect(() => {
    const menuBtn = document.getElementById("menuBtn");
    const nav = document.getElementById("mainNav");
    if (menuBtn && !menuBtn.dataset.evBound) {
      menuBtn.dataset.evBound = "1";
      menuBtn.addEventListener("click", () => {
        const open = nav.classList.toggle("open");
        menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
    }
    document.querySelectorAll(".lang-btn").forEach((b) => {
      if (b.dataset.evBound) return;
      b.dataset.evBound = "1";
      b.addEventListener("click", () => setLang(b.getAttribute("data-lang")));
    });
    // Fresh navigation: close the mobile menu, mark the active nav link,
    // re-apply the stored language to the newly rendered page, bind the
    // plan form when it is present.
    if (nav) nav.classList.remove("open");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    const active = pathname === "/"
      ? "home"
      : (NAV_FOR_PATH.find(([p]) => pathname === p || pathname.startsWith(p + "/")) || [])[1];
    document.querySelectorAll("nav.links a[data-nav]").forEach((a) => {
      a.classList.toggle("on", a.getAttribute("data-nav") === active);
    });
    setLang(storedLang());
    bindPlanForm();
  }, [pathname]);
  return null;
}
