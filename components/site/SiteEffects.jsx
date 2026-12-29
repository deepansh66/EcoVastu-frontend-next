"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { contactIntent, trackIntent } from "@/lib/intentAnalytics";

// Client behaviours ported from the preview's script (script1.js), minus view
// switching (views are real routes now): mobile menu, EN/Hinglish toggle
// (data-en/data-hi, persisted site-wide in localStorage), active nav state,
// and the Get Your Plot Plan WhatsApp-link builder.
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
  document.documentElement.lang = lang === "hi" ? "hi-Latn" : "en";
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
  let planHref = "";
  const refresh = () => {
    const lines = ["Namaste, mujhe apne plot ka map banwana hai."];
    if (val("planPlotSize")) lines.push("Plot size: " + val("planPlotSize"));
    if (val("planFacing")) lines.push("Facing: " + val("planFacing"));
    if (val("planFloors")) lines.push("Floors: " + val("planFloors"));
    if (val("planType")) lines.push("Type: " + val("planType"));
    if (val("planRooms")) lines.push("Rooms: " + val("planRooms"));
    if (val("planCity")) lines.push("City: " + val("planCity"));
    if (val("planName")) lines.push("Name: " + val("planName"));
    if (val("planNotes")) lines.push("Note: " + val("planNotes"));
    // Store the private prefill in a closure, not in a DOM link URL that
    // could be picked up by automatic outbound-link measurement.
    planHref = "https://wa.me/917710788800?text=" + encodeURIComponent(lines.join("\n"));
  };
  ["planPlotSize", "planFacing", "planFloors", "planType", "planRooms", "planCity", "planName", "planNotes"]
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.addEventListener("input", refresh); el.addEventListener("change", refresh); }
    });
  refresh();
  planBtn.disabled = false;
  planBtn.removeAttribute("aria-disabled");
  planBtn.addEventListener("click", () => {
    if (!planHref) return;
    trackIntent("click_whatsapp");
    window.open(planHref, "_blank", "noopener,noreferrer");
  });
}


// Compare-copy enhancements: 3-line summary, section labels, slow reveal,
// compass fume energy + direction reading (ported from approved preview).
// Online Compass — v18 premium dial: rotate .compass-rotor, readout "0° N"
// placed after the stage. Start button enables DeviceOrientation on the
// phone; dragging the dial tests a direction (no energy diagram any more).
function bindCompassForPage() {
  const app = document.querySelector("main");
  if (!app) return;
  const compassSvg = app.querySelector(".compass-svg");
  const startBtn = app.querySelector(".compass-start");
  if (!compassSvg) return;
  if (compassSvg.dataset.evBound) return;
  compassSvg.dataset.evBound = "1";
  let heading = 0;
  let dragging = false;
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const dialRotor = compassSvg.querySelector(".compass-rotor") || compassSvg;
  let readout = app.querySelector(".compass-readout");
  if (!readout) {
    readout = document.createElement("p");
    readout.className = "compass-readout";
    readout.setAttribute("aria-live", "polite");
    const stage = compassSvg.closest(".compass-stage");
    if (stage && stage.parentNode) stage.parentNode.insertBefore(readout, stage.nextSibling);
  }
  function paint() {
    const h = ((heading % 360) + 360) % 360;
    dialRotor.style.transform = "rotate(" + (-h) + "deg)";
    const dir = dirs[Math.round(h / 45) % 8];
    readout.textContent = Math.round(h) + "° " + dir;
    compassSvg.setAttribute("aria-label", "Compass heading " + Math.round(h) + " degrees " + dir);
  }
  paint();
  function pointerAngle(event) {
    const r = compassSvg.getBoundingClientRect();
    return Math.atan2(event.clientY - (r.top + r.height / 2), event.clientX - (r.left + r.width / 2)) * 180 / Math.PI;
  }
  let lastAngle = 0;
  compassSvg.addEventListener("pointerdown", function (event) {
    dragging = true;
    lastAngle = pointerAngle(event);
    try { compassSvg.setPointerCapture(event.pointerId); } catch (e) {}
  });
  compassSvg.addEventListener("pointermove", function (event) {
    if (!dragging) return;
    const angle = pointerAngle(event);
    heading -= angle - lastAngle;
    lastAngle = angle;
    paint();
  });
  compassSvg.addEventListener("pointerup", function () { dragging = false; });
  compassSvg.addEventListener("pointercancel", function () { dragging = false; });
  function onOrientation(event) {
    let h = null;
    if (typeof event.webkitCompassHeading === "number") h = event.webkitCompassHeading;
    else if (event.alpha !== null && event.alpha !== undefined) h = 360 - event.alpha;
    if (h !== null && !dragging) { heading = h; paint(); }
  }
  if (startBtn && !startBtn.dataset.evBound) {
    startBtn.dataset.evBound = "1";
    startBtn.addEventListener("click", function () {
      function listen() {
        window.addEventListener("deviceorientationabsolute", onOrientation, true);
        window.addEventListener("deviceorientation", onOrientation, true);
      }
      if (window.DeviceOrientationEvent && typeof window.DeviceOrientationEvent.requestPermission === "function") {
        window.DeviceOrientationEvent.requestPermission().then(function (state) { if (state === "granted") listen(); }).catch(function () {});
      } else {
        listen();
      }
    });
  }
}

function bindFinder(){
const form=document.getElementById('finderForm');if(form && !form.dataset.evBound){form.dataset.evBound="1";form.querySelector("[type=submit]").disabled=false;const result=document.getElementById('finderResult'),error=document.getElementById('formError');let lastData=null;
let started=false,briefReady=false,finderHref="";
const whatsappButton=document.getElementById("finderWhatsApp");
whatsappButton.addEventListener("click",()=>{if(!finderHref)return;trackIntent("click_whatsapp");window.open(finderHref,"_blank","noopener,noreferrer")});
const markStart=()=>{if(!started){started=true;trackIntent("consultation_start")}};
form.addEventListener("input",markStart);
form.addEventListener("change",markStart);
function recommend(d){const h=document.documentElement.lang==='hi-Latn';let r=d.property==='New home / plot'?['New Home Vastu Map','Naye ghar ka Vastu map','Start with your plot size, facing and floor requirements.']:d.property==='Shop / office / factory'?['Business Space Vastu Check','Business space ka Vastu check','Share your business layout and the main concern.']:d.property==='Interiors'?['Interior Design Consultation','Interior design consultation','Share your existing layout and design priorities.']:['Built Home Vastu Check','Bane hue ghar ka Vastu check','Share your map and photos for the consultant to review.'];document.getElementById('recommendation').textContent=h?r[1]:r[0];document.getElementById('resultText').textContent=r[2]+' Final scope and fee will be confirmed by the consultant.';const msg='Hello EcoVastu Spaces, I would like a consultation.\n\nProperty: '+d.property+'\nLocation: '+d.location+'\nStage: '+d.stage+'\nConcern: '+d.concern+'\nTimeline: '+d.timeline+'\nMap available: '+d.map+'\nPreference: '+d.mode+'\nSuggested service: '+r[0];document.getElementById('summary').textContent=msg;finderHref='https://wa.me/917710788800?text='+encodeURIComponent(msg);whatsappButton.disabled=false;whatsappButton.removeAttribute('aria-disabled');result.hidden=false}
form.addEventListener('submit',e=>{e.preventDefault();if(!form.reportValidity()){error.textContent='Please complete the required fields.';return}error.textContent='';markStart();lastData=Object.fromEntries(new FormData(form));recommend(lastData);if(!briefReady){briefReady=true;trackIntent('consultation_brief_ready')}result.scrollIntoView({behavior:'smooth',block:'nearest'})});document.querySelectorAll('[data-lang]').forEach(b=>b.addEventListener('click',()=>{if(lastData)recommend(lastData)}))}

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
      // In-page table-of-contents / anchor links: smooth-scroll to the
      // section, clear of the sticky header. Native href="#id" also works
      // without JS; this only adds the offset + smooth motion.
      const anchorId = a.getAttribute("data-anchor") ||
        (href && href.startsWith("#") && href.length > 1 ? href.slice(1) : null);
      if (anchorId) {
        const el = document.getElementById(anchorId);
        if (el) {
          e.preventDefault();
          const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
          window.scrollTo({ top: y, behavior: Math.abs(y - window.pageYOffset) > 1600 ? "instant" : "smooth" });
          try { history.replaceState(null, "", "#" + anchorId); } catch { /* ignore */ }
        }
        return;
      }
      if (!href || !href.startsWith("/") || href.startsWith("//")) return;
      const url = new URL(href, window.location.origin);
      if (url.pathname === window.location.pathname) return; // same-page anchor
      e.preventDefault();
      router.push(url.pathname + url.search + url.hash);
    };
    // Capture contact intent before routing/default navigation, including
    // target=_blank WhatsApp links. Never send the href or link/form contents.
    const onContactClick = (event) => {
      const anchor = event.target.closest?.("a[href]");
      if (!anchor || anchor.getAttribute("aria-disabled") === "true") return;
      const name = contactIntent(anchor.getAttribute("href"));
      if (name) trackIntent(name);
      if (name && window.location.pathname === "/blog/west-facing-property") {
        const events = {checklist_top:"west_checklist_click", construction:"west_construction_click", flat_comparison:"west_flat_comparison_click", article_end:"west_consultation_click", article_call:"west_call_click"};
        if (events[anchor.dataset.cta]) trackIntent(events[anchor.dataset.cta]);
      }
    };
    document.addEventListener("click", onContactClick, true);
    document.addEventListener("click", onClick);
    const prefetchMain = () => {
      ["/", "/services", "/areas", "/blog", "/stories", "/reviews", "/faq", "/about", "/contact", "/plan", "/compass"]
        .forEach((p) => { try { router.prefetch(p); } catch { /* ignore */ } });
    };
    let idleId;
    if ("requestIdleCallback" in window) idleId = window.requestIdleCallback(prefetchMain, { timeout: 3000 });
    else idleId = setTimeout(prefetchMain, 1200);
    return () => {
      document.removeEventListener("click", onContactClick, true);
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
        menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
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
    if (nav) { nav.classList.remove("open"); nav.querySelectorAll("a").forEach(a=>{a.onclick=()=>{nav.classList.remove("open");menuBtn.setAttribute("aria-expanded","false")}}); }
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    const active = pathname === "/"
      ? "home"
      : (NAV_FOR_PATH.find(([p]) => pathname === p || pathname.startsWith(p + "/")) || [])[1];
    document.querySelectorAll("#mainNav a, .desktop-links a").forEach((a) => {
      const href = a.getAttribute("href");
      if (href === pathname || (href !== "/" && !href.includes("#") && pathname.startsWith(href + "/"))) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    bindCompassForPage();
    setLang(storedLang());
    bindPlanForm();
    bindFinder();
  }, [pathname]);
  return null;
}
