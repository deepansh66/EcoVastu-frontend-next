"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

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
  const router = useRouter();
  // Fast section switching: header/footer/page links are plain <a> tags
  // (preview markup), which forced a full page reload + JS re-parse on
  // every tap. Intercept internal links and navigate client-side instead,
  // and prefetch the main sections while the phone is idle so the next
  // section is already ready before it is tapped.
  useEffect(() => {
    const onClick = (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest && e.target.closest("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const href = a.getAttribute("href");
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      const url = new URL(href, window.location.origin);
      if (url.pathname === window.location.pathname) return; // same-page anchor
      e.preventDefault();
      router.push(url.pathname + url.search + url.hash);
    };
    document.addEventListener("click", onClick);
    const prefetchMain = () => {
      ["/", "/services", "/areas", "/blog", "/stories", "/reviews", "/faq", "/about", "/contact", "/plan", "/compass"]
        .forEach((p) => { try { router.prefetch(p); } catch { /* ignore */ } });
    };
    let idleId;
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(prefetchMain, { timeout: 3000 });
    else idleId = setTimeout(prefetchMain, 1200);
    return () => {
      document.removeEventListener("click", onClick);
      if ("cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
      else clearTimeout(idleId);
    };
  }, [router]);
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
