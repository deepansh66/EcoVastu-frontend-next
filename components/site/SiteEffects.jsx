"use client";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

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
  document.documentElement.lang = lang === "hi" ? "hi" : "en";
  document.querySelectorAll(".lang-btn").forEach((b) => {
    const on = b.getAttribute("data-lang") === lang;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
  try { localStorage.setItem(LANG_KEY, lang); } catch { /* private mode */ }
  if (window.__evCompassReadout) { evLang = lang; window.__evCompassReadout(); }
}

function bindPlanForm() {
  const planBtn = document.getElementById("planWaBtn");
  if (!planBtn || planBtn.dataset.evBound) return;
  planBtn.dataset.evBound = "1";
  const val = (id) => { const el = document.getElementById(id); return el ? el.value.trim() : ""; };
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
    planBtn.href = "https://wa.me/917710788800?text=" + encodeURIComponent(lines.join("\n"));
  };
  ["planPlotSize", "planFacing", "planFloors", "planType", "planRooms", "planCity", "planName", "planNotes"]
    .forEach((id) => {
      const el = document.getElementById(id);
      if (el) { el.addEventListener("input", refresh); el.addEventListener("change", refresh); }
    });
  refresh();
}


// Compare-copy enhancements: 3-line summary, section labels, slow reveal,
// compass fume energy + direction reading (ported from approved preview).
let evLang = "en";
function enhanceAndCompass(pathname) {
  const app = document.querySelector("main");
  if (!app) return;
  const route = pathname.replace(/^\/+|\/+$/g, "");
  evLang = storedLang();
  const lang = evLang;
  var EV_SUMMARIES={
"":["Vastu check for ready homes, maps for new homes, and interiors — one place.","Practical advice first, no unnecessary demolition.","Blog 7 guides and 6 client stories — tap any section below.","Ready ghar ka Vastu check, naye ghar ka map aur interiors — sab ek jagah.","Pehle practical advice, bina zaroorat tod-phod nahi.","Blog mein 7 guides aur 6 client stories — neeche kisi par bhi tap karein."],
"about":["Who EcoVastu Spaces is, and who does the work.","Rajiv Garg — 30+ years of site experience.","How to talk to us about your home.","EcoVastu Spaces kya hai, aur kaam kaun karta hai.","Rajiv Garg — 30+ years ka site experience.","Apne ghar ke baare mein humse baat kaise karein."],
"areas":["Where we come on-site, and where we work online.","City pages for Barnala, Sangrur, Ludhiana and Chandigarh.","Tap your city to see its page.","Hum kahan on-site aate hain, aur kahan online kaam karte hain.","Barnala, Sangrur, Ludhiana aur Chandigarh ke city pages.","Apne city par tap karke uska page dekhein."],
"blog":["7 easy Vastu guides in simple words.","Kitchen, mandir, flat, south-facing home — sab topics.","Tap any blog to read it full.","7 easy Vastu guides, simple words mein.","Kitchen, mandir, flat, south-facing ghar — sab topics.","Kisi bhi blog par tap karke poora padhein."],
"blog/chandigarh-ready-home-vastu-check":["Ready home in Chandigarh / Tricity — check before any change.","What can change in a flat, and what cannot.","Practical fixes without unnecessary demolition.","Chandigarh / Tricity ke ready home mein pehle check, phir change.","Flat mein kya badal sakta hai, kya nahi.","Bina zaroorat tod-phod ke practical fixes."],
"blog/choose-vastu-consultant-punjab":["How to choose a Vastu consultant in Punjab.","What to check before you book anyone.","Questions to ask, in simple words.","Punjab mein Vastu consultant kaise choose karein.","Booking se pehle kya check karein.","Kya sawaal poochne hain, easy words mein."],
"blog/flat-direction-check":["Before you book a flat, one direction check.","Stand in the right place and read the degree.","A 5-point check before the booking amount.","Flat book karne se pehle ek direction check.","Sahi jagah khade hokar degree padhein.","Booking amount se pehle 5-point check."],
"blog/mandir-direction":["In which direction should the mandir be?","Common mistakes people make at home.","Simple, practical mandir placement.","Ghar mein mandir kis direction mein hona chahiye?","Log aam taur par kya galti karte hain.","Simple aur practical mandir ki jagah."],
"blog/south-facing-house":["South-facing house — myths and facts.","Why people fear it, and what is really checked.","A practical checklist before you buy.","South-facing ghar — myths aur facts.","Log darte kyun hain, aur asal mein check kya hota hai.","Kharidne se pehle practical checklist."],
"blog/kitchen-vastu-builder-flats-chandigarh-tricity":["Kitchen Vastu in builder flats, Chandigarh and Tricity.","Gas stove, sink and fridge — kahan hon.","What can be fixed without breaking the kitchen.","Builder flat mein kitchen Vastu, Chandigarh aur Tricity ke liye.","Gas stove, sink aur fridge — kahan hon.","Kitchen tode bina kya theek ho sakta hai."],
"blog/choose-flat-mohali-zirakpur-vastu":["Choosing a flat in Mohali / Zirakpur.","Which of the two flats should you pick?","Direction check first, then decision.","Mohali / Zirakpur mein flat choose karna hai.","Do flats mein se kaunsa pick karein?","Pehle direction check, phir decision."],
"contact":["Talk to us about your home.","Call or WhatsApp — +91 77107 88800.","Tell us your city and your home type.","Apne ghar ke baare mein humse baat karein.","Call ya WhatsApp — +91 77107 88800.","Apna city aur ghar ka type batayein."],
"faq":["Common questions, answered straight.","Built homes, flats, kitchens, plots and shops.","Still unsure? Call or WhatsApp us.","Aam sawaal, seedhe jawaab.","Bane hue ghar, flat, kitchen, plot aur dukaan.","Phir bhi doubt hai? Call ya WhatsApp karein."],
"plan":["A Vastu plan for your new home, from your plot brief.","Share plot size, facing and rooms you need.","Three simple steps — that's it.","Aapke plot brief se naye ghar ka Vastu plan.","Plot size, facing aur rooms batayein.","Bas teen easy steps — ho gaya."],
"reviews":["Reviews live where everyone can check them.","Google and Facebook ratings, as published.","Tap to read the reviews yourself.","Reviews wahan hain jahan sab check kar sakte hain.","Google aur Facebook rating, jaise published hai.","Tap karke reviews khud padhein."],
"services":["Three services, each on its own page.","Vastu Consultation, House Maps and Interior Design.","Tap a service to see full detail.","Teen services, har ek ka apna page.","Vastu Consultation, House Maps aur Interior Design.","Service par tap karke poori detail dekhein."],
"services/consultation":["Vastu Consultation for your home or business.","Direction check first, then clear advice.","Practical remedies, no unnecessary demolition.","Aapke ghar ya business ke liye Vastu Consultation.","Pehle direction check, phir saaf advice.","Practical remedy, bina zaroorat tod-phod nahi."],
"services/house-maps":["Vastu House Maps for a new home.","Rooms placed on the Vastu grid, from your plot.","See sample concept plans also.","Naye ghar ke liye Vastu House Maps.","Aapke plot par rooms Vastu grid ke hisaab se.","Sample concept plans bhi dekhein."],
"services/interior-design":["Interior Design with Vastu in mind.","Rooms that look good and sit right.","Talk to us about your home.","Vastu ko dhyaan mein rakhkar Interior Design.","Rooms achhe bhi lagein, sahi jagah par bhi hon.","Apne ghar ke baare mein humse baat karein."],
"stories":["6 client stories, shown step by step.","Problem, site check, change, and the lesson.","Tap any story to read it full.","6 client stories, step by step.","Problem, site check, change aur seekh.","Kisi bhi story par tap karke poori padhein."],
"stories/bedroom-safe-zones":["Master bedroom and safe in the wrong zones.","What was seen on site, and what changed.","The lesson for your own home.","Master bedroom aur safe wrong zones mein the.","Site par kya dekha gaya, aur kya badla.","Aapke apne ghar ke liye seekh."],
"stories/kitchen-toilet-wall":["Kitchen and toilet on one common wall.","Why this matters, in simple words.","What was done, step by step.","Kitchen aur toilet ek hi common wall par.","Ye baat kyun important hai, easy words mein.","Kya kiya gaya, step by step."],
"stories/mandir-corner":["Mandir in the wrong corner.","What was checked on site.","The simple change that followed.","Mandir wrong corner mein tha.","Site par kya check kiya gaya.","Uske baad ka simple change."],
"stories/south-entrance-pada":["A South entrance on the wrong pada.","Why the pada matters for the entrance.","What the practical fix was.","South entrance wrong pada par tha.","Entrance ke liye pada kyun important hai.","Practical fix kya tha."],
"stories/barnala-bane-ghar-vastu-check":["Barnala ready home ka Vastu check.","Bina tod-phod, pehle poora check.","Kya badla, aur kya waisa hi raha.","Barnala ke ready home ka Vastu check.","Bina tod-phod, pehle poora check.","Kya badla, aur kya waisa hi raha."],
"stories/patiala-naya-ghar-vastu-map":["Patiala mein naya ghar — pehle map, phir deewarein.","Plot se Vastu planning kaise hui.","Ghar banne se pehle ki planning ki seekh.","Patiala mein naya ghar — pehle map, phir deewarein.","Plot se Vastu planning kaise hui.","Ghar banne se pehle ki planning ki seekh."],
"vastu-consultant-barnala":["Vastu Consultant in Barnala.","Ready home check, new home map, interiors.","How to start, and common questions.","Barnala mein Vastu Consultant.","Ready home check, naye ghar ka map, interiors.","Start kaise karein, aur aam sawaal."],
"vastu-consultant-sangrur":["Vastu Consultant in Sangrur.","Services for Sangrur homes and businesses.","How to start, and common questions.","Sangrur mein Vastu Consultant.","Sangrur ke gharon aur business ke liye services.","Start kaise karein, aur aam sawaal."],
"vastu-consultant-ludhiana":["Vastu Consultant in Ludhiana.","Factory bhi, ghar bhi — dono ka check.","Services, areas and common questions.","Ludhiana mein Vastu Consultant.","Factory bhi, ghar bhi — dono ka check.","Services, areas aur aam sawaal."],
"vastu-consultant-chandigarh":["Vastu Consultant in Chandigarh.","Sector house ya builder flat — check alag hota hai.","What we check, and practical solutions.","Chandigarh mein Vastu Consultant.","Sector house ya builder flat — check alag hota hai.","Hum kya check karte hain, aur practical solutions."],
"vastu-maps":["Sample Concept Plans — see how a map looks.","Ground and first floor concept example.","Your plan starts from your plot brief.","Sample Concept Plans — dekhein map kaisa dikhta hai.","Ground aur first floor ka concept example.","Aapka plan aapke plot brief se banta hai."],
"bana-hua-ghar-check":["Built home Vastu check — bina tod-phod.","Pehle direction aur rooms ka check.","Phir practical remedy, easy words mein.","Bane hue ghar ka Vastu check — bina tod-phod.","Pehle direction aur rooms ka check.","Phir practical remedy, easy words mein."],
"naya-ghar-naksha":["New home Vastu map, plot se start.","Rooms Vastu grid par, pehle din se sahi.","Map pehle, deewarein baad mein.","Naye ghar ka Vastu map, plot se start.","Rooms Vastu grid par, pehle din se sahi.","Map pehle, deewarein baad mein."],
"dukaan-factory-vastu":["Shop and factory Vastu.","Entrance, counter aur machine ki jagah.","Business ke hisaab se practical check.","Dukaan aur factory ka Vastu.","Entrance, counter aur machine ki jagah.","Business ke hisaab se practical check."],
"compass":["Online Compass \u2014 check any direction.","Turn your phone, or drag the dial, to read the degree and direction.","It also shows the positive and heavy energy side.","Online Compass \u2014 direction check karein.","Phone ghumayein ya dial drag karein, degree aur direction milega.","Positive aur heavy energy wali side bhi dikhegi."],
"privacy":["Your details stay with us.","What we collect, and why.","Questions? Talk to us directly.","Aapki details hamare paas hi rehti hain.","Hum kya lete hain, aur kyun.","Sawaal hai? Seedha humse baat karein."]
};

  function evLabelFor(text,routeName,no){
  var t=(text||"").toLowerCase();
  var rules=[
    [/problem/,["The Problem","Problem"]],
    [/site par|on site|checked|dekha gaya|what we check/,["On Site","Site Par"]],
    [/badla|changed|solution|remedy|fix/,["The Change","Kya Badla"]],
    [/seekh|lesson/,["The Lesson","Seekh"]],
    [/client|clients say|words mein/,["Client Words","Client Ke Words"]],
    [/faq|question|sawaal/,["Questions","Sawaal Jawaab"]],
    [/service/,["Services","Services"]],
    [/area|city/,["Areas","Areas"]],
    [/step|start|process|how it works/,["How to Start","Start Kaise Karein"]],
    [/blog|guide/,["Blog","Blog"]],
    [/stor/,["Client Stories","Client Stories"]],
    [/review|rating/,["Reviews","Reviews"]],
    [/plan|map|naksha/,["House Map","Ghar Ka Map"]],
    [/compass|direction/,["Direction","Direction"]],
    [/why|kyun|trust/,["Why EcoVastu","Kyun EcoVastu"]],
    [/need|chahiye|stage/,["Start Here","Yahaan Se Start"]],
    [/glance|nazar|straight there/,["Everything at a Glance","Sab Kuch Ek Nazar Mein"]]
  ];
  for(var i=0;i<rules.length;i++){ if(rules[i][0].test(t)) return rules[i][1]; }
  var base=routeName?routeName.replace(/[-/]/g," "):"EcoVastu Spaces";
  return [base,base];
}
function enhancePage(){
  var sum=EV_SUMMARIES[route];
  if(sum && !app.querySelector(".ev-summary")){
    var box=document.createElement("div");
    box.className="ev-summary";
    var html='<p class="ev-summary-label"><span data-en="The whole page in 30 seconds" data-hi="Poora page 30 second mein">The whole page in 30 seconds</span></p><ol>';
    for(var i=0;i<3;i++){
      html+='<li><b>0'+(i+1)+'</b><span data-en="'+sum[i].replace(/"/g,"&quot;")+'" data-hi="'+sum[i+3].replace(/"/g,"&quot;")+'">'+sum[i]+'</span></li>';
    }
    box.innerHTML=html+"</ol>";
    /* Same summary, same place on every page: right after the page head,
       never nested inside a card, a narrow column or the compass dial. */
    var hero=app.querySelector(".page-hero")||app.querySelector(".hero");
    var compassSec=app.querySelector(".compass-sec");
    var storyCard=app.querySelector("article.story-card");
    var detail=app.querySelector(".detail-grid")?app.querySelector(".detail"):null;
    var legacy=app.querySelector(":scope > main");
    if(hero){
      var wrap=document.createElement("div"); wrap.className="wrap ev-summary-wrap"; wrap.appendChild(box);
      hero.parentNode.insertBefore(wrap,hero.nextSibling);
    }else if(compassSec){
      var cwrap=document.createElement("div"); cwrap.className="wrap ev-summary-wrap ev-summary-after"; cwrap.appendChild(box);
      compassSec.parentNode.insertBefore(cwrap,compassSec.nextSibling);
    }else if(storyCard){
      box.classList.add("ev-summary-top");
      storyCard.parentNode.insertBefore(box,storyCard);
    }else if(detail){
      box.classList.add("ev-summary-top");
      detail.parentNode.insertBefore(box,detail);
    }else if(legacy){
      box.classList.add("ev-summary-top","ev-summary-legacy");
      var inner=legacy.firstElementChild, placed=false;
      if(inner){
        for(var k=0;k<inner.children.length;k++){
          var ch=inner.children[k], st=ch.getAttribute("style")||"";
          if(ch.tagName==="SECTION"||/display:\s*grid/.test(st)){ inner.insertBefore(box,ch); placed=true; break; }
        }
      }
      if(!placed&&inner) inner.appendChild(box);
    }else{
      var h1=app.querySelector("h1");
      if(h1&&h1.parentNode){ box.classList.add("ev-summary-top"); h1.parentNode.insertBefore(box,h1.nextSibling); }
    }
  }
  var no=0;
  app.querySelectorAll("h2").forEach(function(h){
    if(h.closest(".page-hero,.cta-band,.note-box,.glance,.ev-summary")) return;
    var prev=h.previousElementSibling;
    if(prev&&(prev.classList.contains("kicker")||prev.classList.contains("ev-sec-label"))) return;
    if(prev&&/letter-spacing/.test(prev.getAttribute("style")||"")) return;
    var en=h.getAttribute("data-en")||h.textContent||"";
    var clean=en.replace(/<[^>]+>/g," ").replace(/\s+/g," ").trim();
    no++;
    var lab=evLabelFor(clean,route,no);
    var p=document.createElement("p");
    p.className="ev-sec-label";
    p.innerHTML='<span class="ev-sec-no">'+(no<10?"0"+no:no)+'</span><span data-en="'+lab[0].replace(/"/g,"&quot;")+'" data-hi="'+lab[1].replace(/"/g,"&quot;")+'">'+lab[0]+'</span>';
    h.parentNode.insertBefore(p,h);
  });
  var targets=app.querySelectorAll("section,.ev-summary");
  if(!("IntersectionObserver" in window)){ return; }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("ev-in"); io.unobserve(e.target); } });
  },{threshold:0.06,rootMargin:"0px 0px -4% 0px"});
  targets.forEach(function(el,i){
    if(el.closest(".hero")) return;
    el.classList.add("ev-reveal");
    el.style.transitionDelay=Math.min((i%4)*90,270)+"ms";
    io.observe(el);
  });
}


  enhancePage();
  /* Compass */
var compass={dial:null,energy:null,readout:null,heading:0,started:false};
var DIRS=['North','North-East','East','South-East','South','South-West','West','North-West'];
function dirName(h){return DIRS[Math.round(((h%360)+360)%360/45)%8];}
function updateCompassReadout(){
  if(!compass.readout) return;
  var h=Math.round(((compass.heading%360)+360)%360);
  var idx=Math.round(h/45)%8, kind, label;
  if(idx===0||idx===1||idx===2){kind='pos';label=(evLang==='hi'?'Positive energy wali side':'Positive energy side');}
  else if(idx===4||idx===5||idx===6){kind='neg';label=(evLang==='hi'?'Heavy energy wali side':'Heavy energy side');}
  else{kind='mid';label=(evLang==='hi'?'Mixed energy wali side':'Mixed energy side');}
  compass.readout.innerHTML=h+'° · '+dirName(h)+'<span class="energy-tag '+kind+'">'+label+'</span>';
}
function setHeading(h){
  compass.heading=h;
  if(compass.dial) compass.dial.style.transform='rotate('+(-h)+'deg)';
  if(compass.energy) compass.energy.style.transform='rotate('+(-h)+'deg)';
  updateCompassReadout();
}
function bindCompass(){
  compass.dial=null;compass.energy=app.querySelector('.energy-rotor');compass.readout=null;compass.started=false;
  var svg=app.querySelector('svg[aria-label^="Compass"]');
  if(!svg) return;
  var groups=svg.querySelectorAll('g');
  for(var i=0;i<groups.length;i++){
    if((groups[i].getAttribute('style')||'').indexOf('rotate')>-1){compass.dial=groups[i];break;}
  }
  if(compass.dial){compass.dial.style.transformOrigin='200px 200px';}
  var btn=null;
  app.querySelectorAll('button').forEach(function(b){if(b.textContent.indexOf('Compass')>-1||b.querySelector('[data-en="Start Compass"]'))btn=b;});
  if(!btn) return;
  var holder=btn.parentElement;
  var readout=document.createElement('div');
  readout.className='compass-readout'; readout.setAttribute('aria-live','polite');
  var hint=document.createElement('div');
  hint.className='compass-hint';
  hint.setAttribute('data-en','Drag the dial to test a direction, or start the compass on your phone.');
  hint.setAttribute('data-hi','Direction test karne ke liye dial ghumayein, ya phone par compass start karein.');
  hint.textContent=hint.getAttribute(lang==='hi'?'data-hi':'data-en');
  holder.appendChild(readout); holder.appendChild(hint);
  compass.readout=readout; setHeading(0);

  function onOrient(e){
    var h=null;
    if(typeof e.webkitCompassHeading==='number') h=e.webkitCompassHeading;
    else if(e.alpha!==null&&e.alpha!==undefined) h=360-e.alpha;
    if(h!==null) setHeading(h);
  }
  btn.addEventListener('click',function(){
    function listen(){
      window.addEventListener('deviceorientationabsolute',onOrient,true);
      window.addEventListener('deviceorientation',onOrient,true);
      compass.started=true;
      btn.style.display='none';
    }
    if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){
      DeviceOrientationEvent.requestPermission().then(function(r){if(r==='granted')listen();}).catch(function(){});
    }else{listen();}
  });
  /* drag to rotate (desktop / testing) */
  var dragging=false,startAngle=0,startHeading=0;
  function angleOf(e){
    var r=svg.getBoundingClientRect();
    var x=(e.touches?e.touches[0].clientX:e.clientX)-(r.left+r.width/2);
    var y=(e.touches?e.touches[0].clientY:e.clientY)-(r.top+r.height/2);
    return Math.atan2(x,-y)*180/Math.PI;
  }
  var stage=app.querySelector('.energy-stage')||svg;
  stage.style.touchAction='none';
  stage.addEventListener('pointerdown',function(e){dragging=true;startAngle=angleOf(e);startHeading=compass.heading;try{stage.setPointerCapture(e.pointerId);}catch(err){}});
  stage.addEventListener('pointermove',function(e){if(dragging)setHeading(startHeading+(angleOf(e)-startAngle));});
  stage.addEventListener('pointerup',function(){dragging=false;});
  stage.addEventListener('pointercancel',function(){dragging=false;});
}

  window.__evCompassReadout = updateCompassReadout;
  bindCompass();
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
    enhanceAndCompass(pathname);
    setLang(storedLang());
    bindPlanForm();
  }, [pathname]);
  return null;
}
