"use client";
import { useEffect, useRef, useState } from "react";

const DIRS = [
  ["N", "North · Uttar"], ["NE", "North-East · Ishaan"], ["E", "East · Purab"],
  ["SE", "South-East · Agneya"], ["S", "South · Dakshin"], ["SW", "South-West · Nairitya"],
  ["W", "West · Paschim"], ["NW", "North-West · Vayavya"],
];

export default function Compass() {
  const [heading, setHeading] = useState(null);
  const [state, setState] = useState("idle"); // idle | live | denied | unsupported
  const smooth = useRef(null);
  const raf = useRef(null);

  function onOrientation(e) {
    let h = null;
    if (typeof e.webkitCompassHeading === "number") h = e.webkitCompassHeading;
    else if (e.absolute && typeof e.alpha === "number") h = (360 - e.alpha) % 360;
    else if (typeof e.alpha === "number") h = (360 - e.alpha) % 360;
    if (h === null || Number.isNaN(h)) return;
    // shortest-path smoothing so the dial glides instead of jumping
    if (smooth.current === null) smooth.current = h;
    let diff = ((h - smooth.current + 540) % 360) - 180;
    smooth.current = (smooth.current + diff * 0.18 + 360) % 360;
    if (!raf.current) {
      raf.current = requestAnimationFrame(() => {
        raf.current = null;
        setHeading(Math.round(smooth.current));
        setState("live");
      });
    }
  }

  async function start() {
    try {
      if (typeof DeviceOrientationEvent !== "undefined" &&
          typeof DeviceOrientationEvent.requestPermission === "function") {
        const res = await DeviceOrientationEvent.requestPermission();
        if (res !== "granted") { setState("denied"); return; }
      }
      if (typeof DeviceOrientationEvent === "undefined") { setState("unsupported"); return; }
      window.addEventListener("deviceorientationabsolute", onOrientation, true);
      window.addEventListener("deviceorientation", onOrientation, true);
      setState("waiting");
      setTimeout(() => setState((s) => (s === "waiting" ? "unsupported" : s)), 3500);
    } catch { setState("denied"); }
  }

  useEffect(() => () => {
    window.removeEventListener("deviceorientationabsolute", onOrientation, true);
    window.removeEventListener("deviceorientation", onOrientation, true);
  }, []);

  const deg = heading ?? 0;
  const dir = DIRS[Math.round(deg / 45) % 8];
  const ticks = [];
  for (let d = 0; d < 360; d += 2) {
    const major = d % 30 === 0, mid = d % 10 === 0;
    ticks.push(
      <line key={d} x1="200" y1={major ? 18 : mid ? 26 : 32} x2="200" y2="44"
        stroke={major ? "#c9a24b" : "rgba(243,234,216,.55)"}
        strokeWidth={major ? 3 : mid ? 2 : 1}
        transform={`rotate(${d} 200 200)`} />
    );
  }
  const numbers = [];
  for (let d = 0; d < 360; d += 30) {
    const a = (d * Math.PI) / 180, r = 128;
    numbers.push(
      <text key={d} x={200 + r * Math.sin(a)} y={200 - r * Math.cos(a)}
        fill="rgba(243,234,216,.85)" fontSize="17" fontWeight="600"
        textAnchor="middle" dominantBaseline="middle"
        transform={`rotate(${d} ${200 + r * Math.sin(a)} ${200 - r * Math.cos(a)})`}>
        {d}
      </text>
    );
  }
  const letters = DIRS.map(([L], i) => {
    const d = i * 45, a = (d * Math.PI) / 180, r = 92;
    const cardinal = i % 2 === 0;
    return (
      <text key={L} x={200 + r * Math.sin(a)} y={200 - r * Math.cos(a)}
        fill={L === "N" ? "#e4572e" : cardinal ? "#f3ead8" : "#c9a24b"}
        fontSize={cardinal ? 40 : 26} fontWeight="800"
        textAnchor="middle" dominantBaseline="middle"
        transform={`rotate(${d} ${200 + r * Math.sin(a)} ${200 - r * Math.cos(a)})`}>
        {L}
      </text>
    );
  });

  return (
    <section style={{ minHeight: "calc(100dvh - 64px)", background: "radial-gradient(120% 90% at 50% 0%, #17503a 0%, #123c2d 55%, #0b2a1f 100%)", color: "#f3ead8", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "28px 16px 36px", textAlign: "center" }}>
      <h1 style={{ fontFamily: "'Playfair Display',serif", fontSize: "clamp(26px,5vw,38px)", margin: "0 0 4px", fontWeight: 600 }}>Online Compass</h1>
      <p data-en="Check your home's direction" data-hi="Apne ghar ki disha check karein" style={{ margin: "0 0 18px", opacity: .85, fontSize: 15 }}>Check your home&apos;s direction</p>

      <div style={{ position: "relative", width: "min(88vw,430px)", aspectRatio: "1" }}>
        {/* fixed lubber line */}
        <div aria-hidden style={{ position: "absolute", top: -6, left: "50%", transform: "translateX(-50%)", width: 0, height: 0, borderLeft: "11px solid transparent", borderRight: "11px solid transparent", borderTop: "18px solid #e4572e", zIndex: 3 }} />
        <svg viewBox="0 0 400 400" role="img" aria-label={`Compass heading ${deg} degrees ${dir[0]}`}
          style={{ width: "100%", height: "100%", display: "block", filter: "drop-shadow(0 24px 48px rgba(0,0,0,.45))" }}>
          <circle cx="200" cy="200" r="196" fill="#0e3326" stroke="#c9a24b" strokeWidth="3" />
          <circle cx="200" cy="200" r="182" fill="none" stroke="rgba(201,162,75,.35)" strokeWidth="1.5" />
          <g style={{ transform: `rotate(${-deg}deg)`, transformOrigin: "200px 200px", transition: "transform .18s linear" }}>
            {ticks}{numbers}{letters}
            {/* needle */}
            <polygon points="200,58 214,200 200,182 186,200" fill="#e4572e" />
            <polygon points="200,342 214,200 200,218 186,200" fill="#f3ead8" opacity=".92" />
          </g>
          <circle cx="200" cy="200" r="17" fill="#123c2d" stroke="#c9a24b" strokeWidth="3" />
          <circle cx="200" cy="200" r="5" fill="#c9a24b" />
        </svg>
      </div>

      <div aria-live="polite" style={{ marginTop: 20, minHeight: 92 }}>
        {state === "live" ? (
          <>
            <div style={{ fontSize: "clamp(44px,10vw,64px)", fontWeight: 800, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{deg}°</div>
            <div style={{ fontSize: 19, color: "#c9a24b", fontWeight: 700, marginTop: 6 }}>{dir[0]} — {dir[1]}</div>
          </>
        ) : (
          <>
            <button onClick={start} style={{ background: "#c9a24b", color: "#123c2d", border: 0, borderRadius: 999, padding: "15px 34px", fontSize: 18, fontWeight: 800, cursor: "pointer", boxShadow: "0 10px 28px rgba(0,0,0,.35)" }}>
              <span data-en="Start Compass" data-hi="Compass चालू करें">Start Compass</span>
            </button>
            {state === "unsupported" && (
              <p style={{ maxWidth: 420, margin: "16px auto 0", opacity: .9 }}>
                <span data-en="This device has no compass sensor. Please open this page on your phone." data-hi="Is device mein compass sensor nahi hai. Ye page apne phone par kholein.">This device has no compass sensor. Please open this page on your phone.</span>
              </p>
            )}
            {state === "denied" && (
              <p style={{ maxWidth: 420, margin: "16px auto 0", opacity: .9 }}>
                <span data-en="Motion permission was not allowed. Please allow it and tap Start again." data-hi="Motion ki permission nahi mili. Allow karke dobara Start dabayein.">Motion permission was not allowed. Please allow it and tap Start again.</span>
              </p>
            )}
          </>
        )}
      </div>

      <p style={{ margin: "10px 0 0", opacity: .8, fontSize: 14, maxWidth: 440 }}>
        <span data-en="Hold the phone flat, away from metal and magnets." data-hi="Phone ko flat rakhein, metal aur magnet se door.">Hold the phone flat, away from metal and magnets.</span>
      </p>
      <a href="https://wa.me/917710788800?text=Namaste%2C%20mujhe%20Vastu%20consultation%20chahiye" target="_blank" rel="noopener"
        style={{ marginTop: 22, color: "#c9a24b", fontWeight: 700, textDecoration: "none", fontSize: 15 }}>
        EcoVastu Spaces · WhatsApp +91 77107 88800
      </a>
    </section>
  );
}
