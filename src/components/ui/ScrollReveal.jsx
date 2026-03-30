import { useEffect, useRef, useState, useCallback } from "react";

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Barlow+Condensed:wght@300;400;600;700&family=Barlow:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --red:    #FF1A1A;
    --red2:   #FF4500;
    --cyan:   #00F5FF;
    --dark:   #090909;
    --dark2:  #111111;
    --dark3:  #1a1a1a;
    --mid:    #2a2a2a;
    --light:  #f0ece4;
    --muted:  #888;
    --white:  #ffffff;
    --font-display: 'Bebas Neue', sans-serif;
    --font-cond:    'Barlow Condensed', sans-serif;
    --font-body:    'Barlow', sans-serif;
  }

  html { scroll-behavior: auto; }
  body { background: var(--dark); color: var(--white); font-family: var(--font-body); overflow-x: hidden; }

  /* ── SCROLL TRACK ── */
  .scroll-track {
    position: relative;
  }

  /* ── STICKY SCENE ── */
  .sticky-scene {
    position: sticky;
    top: 0;
    height: 100vh;
    width: 100%;
    overflow: hidden;
  }

  /* ── SCROLL SPACER ── */
  .scroll-spacer {
    height: var(--scroll-height, 400vh);
  }

  /* ── SECTION WRAPPER ── */
  .section-panel {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    will-change: opacity, transform;
    backface-visibility: hidden;
  }

  /* ── NOISE OVERLAY ── */
  .noise::after {
    content: '';
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.04'/%3E%3C/svg%3E");
    pointer-events: none;
    z-index: 100;
    opacity: 0.35;
  }

  /* ── SCANLINE ── */
  .scanline::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px);
    pointer-events: none;
    z-index: 99;
  }

  /* ── TYPOGRAPHY ── */
  .display-xl  { font-family: var(--font-display); font-size: clamp(5rem, 12vw, 13rem); line-height: 0.9; letter-spacing: 0.02em; }
  .display-lg  { font-family: var(--font-display); font-size: clamp(3rem, 8vw, 8rem);  line-height: 0.9; letter-spacing: 0.02em; }
  .display-md  { font-family: var(--font-display); font-size: clamp(2rem, 5vw, 5rem);  line-height: 1;   letter-spacing: 0.03em; }
  .label       { font-family: var(--font-cond); font-size: 0.75rem; letter-spacing: 0.3em; text-transform: uppercase; color: var(--red); }
  .body-copy   { font-family: var(--font-body); font-size: clamp(0.9rem, 1.5vw, 1.1rem); line-height: 1.7; color: rgba(255,255,255,0.7); }

  /* ── NEON GLOW ── */
  .glow-red  { text-shadow: 0 0 30px rgba(255,26,26,0.6),  0 0 80px rgba(255,26,26,0.3);  }
  .glow-cyan { text-shadow: 0 0 30px rgba(0,245,255,0.6),  0 0 80px rgba(0,245,255,0.25); }

  /* ── BTN ── */
  .btn-primary {
    font-family: var(--font-cond);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    padding: 14px 40px;
    background: var(--red);
    color: #fff;
    border: none;
    cursor: pointer;
    clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
    transition: background 0.2s, transform 0.15s, box-shadow 0.2s;
    position: relative;
  }
  .btn-primary:hover {
    background: var(--red2);
    transform: translateY(-2px);
    box-shadow: 0 8px 32px rgba(255,26,26,0.5);
  }
  .btn-ghost {
    font-family: var(--font-cond);
    font-size: 0.85rem;
    font-weight: 600;
    letter-spacing: 0.2em;
    text-transform: uppercase;
    padding: 13px 38px;
    background: transparent;
    color: var(--cyan);
    border: 1px solid var(--cyan);
    cursor: pointer;
    transition: all 0.2s;
  }
  .btn-ghost:hover {
    background: rgba(0,245,255,0.08);
    box-shadow: 0 0 24px rgba(0,245,255,0.2);
    transform: translateY(-2px);
  }

  /* ── PROGRESS BAR ── */
  .progress-bar {
    position: fixed;
    top: 0; left: 0;
    height: 2px;
    background: linear-gradient(90deg, var(--red), var(--cyan));
    z-index: 1000;
    transition: width 0.05s linear;
    box-shadow: 0 0 12px rgba(0,245,255,0.5);
  }

  /* ── NAV DOTS ── */
  .nav-dots {
    position: fixed;
    right: 2rem;
    top: 50%;
    transform: translateY(-50%);
    display: flex;
    flex-direction: column;
    gap: 12px;
    z-index: 500;
  }
  .nav-dot {
    width: 6px; height: 6px;
    border-radius: 50%;
    background: var(--mid);
    border: 1px solid var(--muted);
    cursor: pointer;
    transition: all 0.3s;
  }
  .nav-dot.active {
    background: var(--red);
    border-color: var(--red);
    box-shadow: 0 0 10px rgba(255,26,26,0.7);
    transform: scale(1.5);
  }

  /* ── SECTION LABELS ── */
  .section-label {
    position: absolute;
    bottom: 2.5rem;
    left: 2.5rem;
    display: flex;
    align-items: center;
    gap: 12px;
    z-index: 10;
  }
  .section-label-line { width: 40px; height: 1px; background: var(--red); }

  /* ── CLIP PATHS ── */
  .clip-slash { clip-path: polygon(5% 0%, 100% 0%, 95% 100%, 0% 100%); }
  .clip-corner { clip-path: polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px)); }

  /* ── GRID LINES BG ── */
  .grid-bg {
    background-image:
      linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px);
    background-size: 60px 60px;
  }

  /* ── RED RADIAL ── */
  .red-radial { background: radial-gradient(ellipse 60% 50% at 60% 50%, rgba(255,26,26,0.12) 0%, transparent 70%); }
  .cyan-radial { background: radial-gradient(ellipse 50% 60% at 40% 50%, rgba(0,245,255,0.08) 0%, transparent 70%); }

  /* ── STAT BOX ── */
  .stat-box {
    border: 1px solid rgba(255,255,255,0.06);
    background: rgba(255,255,255,0.03);
    backdrop-filter: blur(10px);
    padding: 1.5rem 2rem;
  }

  /* ── CARD HOVER ── */
  .card-hover {
    transition: transform 0.3s, box-shadow 0.3s;
    cursor: pointer;
  }
  .card-hover:hover {
    transform: translateY(-6px) scale(1.02);
    box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,26,26,0.2);
  }

  /* ── TESTIMONIAL ── */
  .quote-mark {
    font-family: var(--font-display);
    font-size: 8rem;
    line-height: 0.5;
    color: var(--red);
    opacity: 0.4;
    margin-bottom: -1rem;
  }

  /* ── PROGRESS RING ── */
  .ring-track { stroke: rgba(255,255,255,0.05); }
  .ring-fill { stroke: var(--red); stroke-linecap: round; transition: stroke-dashoffset 1.5s cubic-bezier(0.22,1,0.36,1); }

  /* ── CURSOR DOT ── */
  .cursor-dot {
    position: fixed;
    width: 8px; height: 8px;
    background: var(--cyan);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9999;
    transform: translate(-50%, -50%);
    transition: transform 0.1s, width 0.2s, height 0.2s, opacity 0.2s;
    mix-blend-mode: screen;
  }
  .cursor-ring {
    position: fixed;
    width: 40px; height: 40px;
    border: 1px solid rgba(0,245,255,0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transform: translate(-50%, -50%);
    transition: transform 0.12s ease, width 0.3s, height 0.3s, opacity 0.3s;
    mix-blend-mode: screen;
  }

  /* ── BEFORE/AFTER SLIDER ── */
  .ba-container { position: relative; overflow: hidden; }
  .ba-divider {
    position: absolute; top: 0; bottom: 0;
    width: 2px;
    background: var(--red);
    box-shadow: 0 0 20px rgba(255,26,26,0.8);
    cursor: ew-resize;
    z-index: 10;
  }
  .ba-handle {
    position: absolute;
    top: 50%;
    width: 40px; height: 40px;
    background: var(--red);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    display: flex; align-items: center; justify-content: center;
    box-shadow: 0 0 20px rgba(255,26,26,0.6);
    cursor: ew-resize;
  }

  /* ── PROGRAM CARD ── */
  .program-card {
    position: relative;
    overflow: hidden;
    background: var(--dark3);
    border: 1px solid rgba(255,255,255,0.04);
    transition: all 0.4s cubic-bezier(0.22,1,0.36,1);
  }
  .program-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(255,26,26,0.08) 0%, transparent 60%);
    opacity: 0;
    transition: opacity 0.3s;
  }
  .program-card:hover::before { opacity: 1; }
  .program-card:hover {
    transform: translateY(-8px);
    border-color: rgba(255,26,26,0.3);
    box-shadow: 0 24px 60px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,26,26,0.1);
  }

  /* ── CHALLENGE METER ── */
  .meter-bar {
    height: 4px;
    background: var(--mid);
    position: relative;
    overflow: hidden;
  }
  .meter-fill {
    position: absolute;
    top: 0; left: 0; height: 100%;
    background: linear-gradient(90deg, var(--red), var(--cyan));
    transition: width 1.5s cubic-bezier(0.22,1,0.36,1);
    box-shadow: 0 0 10px rgba(0,245,255,0.4);
  }

  /* ── AI SECTION ── */
  .ai-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 1px;
    background: rgba(255,255,255,0.04);
  }
  .ai-cell {
    background: var(--dark2);
    padding: 1.5rem;
    transition: background 0.3s;
  }
  .ai-cell:hover { background: var(--dark3); }

  .pulse {
    animation: pulse 2s ease-in-out infinite;
  }
  @keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.5; transform: scale(0.97); }
  }

  .ticker {
    display: inline-block;
    animation: ticker 20s linear infinite;
  }
  @keyframes ticker {
    0% { transform: translateX(0); }
    100% { transform: translateX(-50%); }
  }

  @media (max-width: 768px) {
    .display-xl { font-size: clamp(3.5rem, 15vw, 6rem); }
    .display-lg { font-size: clamp(2.5rem, 10vw, 4rem); }
    .nav-dots { display: none; }
    .section-label { bottom: 1rem; left: 1rem; }
  }

  /* Horizontal scroll for workout program */
  .h-scroll-track {
    overflow-x: auto;
    overflow-y: hidden;
    scrollbar-width: none;
  }
  .h-scroll-track::-webkit-scrollbar { display: none; }
`;

/* ─────────────────────────────────────────────
   HOOK: useScrollProgress
───────────────────────────────────────────── */
function useScrollProgress(ref) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const totalHeight = el.offsetHeight - window.innerHeight;
      const scrolled = -rect.top;
      setProgress(Math.max(0, Math.min(1, scrolled / totalHeight)));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, [ref]);
  return progress;
}

/* ─────────────────────────────────────────────
   UTILITY: lerp / easeInOut / clamp
───────────────────────────────────────────── */
const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const mapRange = (v, a, b, c, d) => c + ((v - a) / (b - a)) * (d - c);
const inRange = (v, a, b) => clamp(mapRange(v, a, b, 0, 1), 0, 1);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);

/* ─────────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────────── */
function CustomCursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ringPos = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dot.current) {
        dot.current.style.left = e.clientX + "px";
        dot.current.style.top  = e.clientY + "px";
      }
    };
    let raf;
    const lerp = (a, b, t) => a + (b - a) * t;
    const tick = () => {
      ringPos.current.x = lerp(ringPos.current.x, pos.current.x, 0.12);
      ringPos.current.y = lerp(ringPos.current.y, pos.current.y, 0.12);
      if (ring.current) {
        ring.current.style.left = ringPos.current.x + "px";
        ring.current.style.top  = ringPos.current.y + "px";
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    window.addEventListener("mousemove", move);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);
  return (
    <>
      <div ref={dot} className="cursor-dot" style={{ position: "fixed", zIndex: 9999, pointerEvents: "none" }} />
      <div ref={ring} className="cursor-ring" style={{ position: "fixed", zIndex: 9998, pointerEvents: "none" }} />
    </>
  );
}

/* ─────────────────────────────────────────────
   SECTION 1: TRANSFORMATION SHOWCASE
   Scroll behavior: Split-screen before/after that
   reveals with draggable divider, stats count-up
───────────────────────────────────────────── */
function TransformationSection({ progress }) {
  const [sliderX, setSliderX] = useState(50);
  const [dragging, setDragging] = useState(false);
  const containerRef = useRef(null);
  const [counted, setCounted] = useState(false);
  const [counts, setCounts] = useState([0, 0, 0]);

  const reveal = easeOut(inRange(progress, 0, 0.15));
  const pin    = inRange(progress, 0.05, 0.85);
  const fadeOut = 1 - easeOut(inRange(progress, 0.82, 1));
  const opacity = Math.min(reveal, fadeOut);
  const scale   = 0.92 + 0.08 * reveal;
  const yShift  = (1 - reveal) * 60;

  useEffect(() => {
    if (pin > 0.3 && !counted) {
      setCounted(true);
      const targets = [30, 85, 12];
      const dur = 1200;
      const start = Date.now();
      const tick = () => {
        const t = Math.min((Date.now() - start) / dur, 1);
        const e = 1 - Math.pow(1 - t, 3);
        setCounts(targets.map(v => Math.round(v * e)));
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, [pin, counted]);

  const onMove = useCallback((e) => {
    if (!dragging || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSliderX(clamp(pct, 5, 95));
  }, [dragging]);

  useEffect(() => {
    const up = () => setDragging(false);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchend", up);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchmove", onMove);
    return () => {
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchend", up);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchmove", onMove);
    };
  }, [onMove]);

  return (
    <div className="section-panel noise scanline"
      style={{
        opacity,
        transform: `scale(${scale}) translateY(${yShift}px)`,
        background: "var(--dark)",
      }}>

      <div style={{ position: "absolute", inset: 0 }} className="red-radial" />

      {/* TICKER TOP */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, borderBottom: "1px solid rgba(255,255,255,0.04)", padding: "10px 0", overflow: "hidden", zIndex: 20 }}>
        <span className="ticker" style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", letterSpacing: "0.3em", color: "var(--muted)", whiteSpace: "nowrap" }}>
          {"REAL RESULTS · REAL PEOPLE · 90 DAY TRANSFORMATION · NO SHORTCUTS · "}
          {"REAL RESULTS · REAL PEOPLE · 90 DAY TRANSFORMATION · NO SHORTCUTS · "}
        </span>
      </div>

      <div style={{ width: "100%", maxWidth: 1200, padding: "0 2rem", display: "flex", flexDirection: "column", gap: "3rem", alignItems: "center" }}>

        {/* HEADER */}
        <div style={{ textAlign: "center" }}>
          <div className="label" style={{ marginBottom: "0.8rem" }}>Real Transformations</div>
          <h2 className="display-lg" style={{ color: "var(--white)" }}>
            BEFORE <span className="glow-red" style={{ color: "var(--red)" }}>AFTER</span>
          </h2>
        </div>

        {/* SPLIT SCREEN */}
        <div
          ref={containerRef}
          className="ba-container"
          style={{ width: "100%", maxWidth: 800, height: "clamp(280px, 45vh, 420px)", borderRadius: 2, overflow: "hidden", position: "relative", userSelect: "none" }}>

          {/* BEFORE */}
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #0d0d0d 0%, #1a0a0a 100%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ textAlign: "center" }}>
              {/* Placeholder physique silhouette BEFORE */}
              <svg width="120" height="220" viewBox="0 0 120 220" fill="none" style={{ opacity: 0.7 }}>
                <ellipse cx="60" cy="28" rx="22" ry="22" fill="#444" />
                <path d="M30 70 Q60 60 90 70 L100 180 Q60 190 20 180 Z" fill="#333" />
                <rect x="20" y="70" width="20" height="80" rx="8" fill="#2a2a2a" />
                <rect x="80" y="70" width="20" height="80" rx="8" fill="#2a2a2a" />
                <rect x="34" y="160" width="20" height="60" rx="6" fill="#2a2a2a" />
                <rect x="66" y="160" width="20" height="60" rx="6" fill="#2a2a2a" />
              </svg>
              <div style={{ color: "rgba(255,255,255,0.3)", fontFamily: "var(--font-cond)", fontSize: "0.8rem", letterSpacing: "0.2em", marginTop: "0.5rem" }}>DAY 0</div>
            </div>
          </div>

          {/* AFTER – clips to slider */}
          <div style={{ position: "absolute", inset: 0, clipPath: `inset(0 0 0 ${sliderX}%)`, background: "linear-gradient(135deg, #0d0d1a 0%, #001a1a 100%)", display: "flex", alignItems: "center", justifyContent: "center", transition: "clip-path 0.05s" }}>
            <div style={{ textAlign: "center" }}>
              <svg width="120" height="220" viewBox="0 0 120 220" fill="none" style={{ opacity: 0.9 }}>
                <ellipse cx="60" cy="28" rx="22" ry="22" fill="#4a4a6a" />
                <path d="M36 70 Q60 55 84 70 L90 180 Q60 188 30 180 Z" fill="#2a3a5a" />
                {/* Muscle definition lines */}
                <line x1="60" y1="75" x2="60" y2="155" stroke="rgba(0,245,255,0.15)" strokeWidth="1" />
                <path d="M46 90 Q60 85 74 90" stroke="rgba(0,245,255,0.1)" strokeWidth="1" fill="none" />
                <path d="M44 110 Q60 105 76 110" stroke="rgba(0,245,255,0.1)" strokeWidth="1" fill="none" />
                <rect x="22" y="70" width="18" height="72" rx="9" fill="#354060" />
                <rect x="80" y="70" width="18" height="72" rx="9" fill="#354060" />
                <rect x="36" y="158" width="18" height="62" rx="7" fill="#2a3a50" />
                <rect x="66" y="158" width="18" height="62" rx="7" fill="#2a3a50" />
              </svg>
              <div style={{ color: "var(--cyan)", fontFamily: "var(--font-cond)", fontSize: "0.8rem", letterSpacing: "0.2em", marginTop: "0.5rem", textShadow: "0 0 10px var(--cyan)" }}>DAY 90</div>
            </div>
            {/* Cyan glow */}
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,245,255,0.06) 0%, transparent 70%)" }} />
          </div>

          {/* DIVIDER */}
          <div className="ba-divider" style={{ left: `${sliderX}%` }}
            onMouseDown={() => setDragging(true)}
            onTouchStart={() => setDragging(true)}>
            <div className="ba-handle">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M5 8L2 5M5 8L2 11M11 8L14 5M11 8L14 11" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
              </svg>
            </div>
          </div>

          {/* LABELS */}
          <div style={{ position: "absolute", top: 16, left: 16, fontFamily: "var(--font-cond)", fontSize: "0.75rem", letterSpacing: "0.2em", color: "var(--muted)" }}>BEFORE</div>
          <div style={{ position: "absolute", top: 16, right: 16, fontFamily: "var(--font-cond)", fontSize: "0.75rem", letterSpacing: "0.2em", color: "var(--cyan)" }}>AFTER</div>
        </div>

        {/* STATS */}
        <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
          {[
            { val: counts[0], suffix: "lbs", label: "Fat Lost" },
            { val: counts[1], suffix: "%", label: "Success Rate" },
            { val: counts[2], suffix: "wks", label: "Program Length" },
          ].map((s, i) => (
            <div key={i} className="stat-box clip-corner" style={{ minWidth: 140, textAlign: "center" }}>
              <div className="display-md glow-red" style={{ color: "var(--red)" }}>{s.val}{s.suffix}</div>
              <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.75rem", letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase", marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-label">
        <div className="section-label-line" />
        <span className="label">01 / Transformation</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION 2: EQUIPMENT DEMO
   3D-ish product rotate + spec reveal on scroll
───────────────────────────────────────────── */
function EquipmentSection({ progress }) {
  const reveal = easeOut(inRange(progress, 0, 0.12));
  const fadeOut = 1 - easeOut(inRange(progress, 0.85, 1));
  const opacity = Math.min(reveal, fadeOut);
  const yShift  = (1 - reveal) * 80;

  const localP = inRange(progress, 0.1, 0.8);
  const rotateY = mapRange(localP, 0, 1, -25, 25);
  const [activeSpec, setActiveSpec] = useState(0);

  useEffect(() => {
    setActiveSpec(Math.floor(localP * 4));
  }, [localP]);

  const specs = [
    { label: "Smart Load Cells", desc: "Real-time weight sensing with ±0.1lb accuracy across 8 independent sensors." },
    { label: "Carbon Frame", desc: "Aerospace-grade carbon fiber core. 2,000lb rated. Zero flex." },
    { label: "Live Coach Display", desc: "4K AMOLED touch panel with integrated AI form-check camera." },
    { label: "Magnetic Resistance", desc: "64-level eddy-current system. Whisper quiet. Instant response." },
  ];

  return (
    <div className="section-panel noise grid-bg"
      style={{
        opacity,
        transform: `translateY(${yShift}px)`,
        background: "var(--dark2)",
      }}>

      <div style={{ position: "absolute", inset: 0 }} className="cyan-radial" />

      <div style={{ width: "100%", maxWidth: 1200, padding: "0 2rem", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

        {/* PRODUCT VISUAL */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "2rem" }}>
          <div style={{ position: "relative", perspective: 1000 }}>
            <div style={{ transform: `rotateY(${rotateY}deg) rotateX(5deg)`, transition: "transform 0.1s linear", transformStyle: "preserve-3d" }}>
              {/* Equipment illustration */}
              <svg width="340" height="340" viewBox="0 0 340 340" fill="none">
                {/* Barbell */}
                <rect x="40" y="158" width="260" height="24" rx="4" fill="#1e1e1e" stroke="rgba(0,245,255,0.2)" strokeWidth="1" />
                {/* Plates left */}
                <rect x="28" y="130" width="28" height="80" rx="6" fill="#222" stroke="rgba(255,26,26,0.4)" strokeWidth="1.5" />
                <rect x="12" y="120" width="20" height="100" rx="6" fill="#1a1a1a" stroke="rgba(255,26,26,0.3)" strokeWidth="1" />
                {/* Plates right */}
                <rect x="284" y="130" width="28" height="80" rx="6" fill="#222" stroke="rgba(255,26,26,0.4)" strokeWidth="1.5" />
                <rect x="308" y="120" width="20" height="100" rx="6" fill="#1a1a1a" stroke="rgba(255,26,26,0.3)" strokeWidth="1" />
                {/* Knurling */}
                {[100,114,128,142,156,170,184,198,212,226].map(x => (
                  <line key={x} x1={x} y1="158" x2={x} y2="182" stroke="rgba(255,255,255,0.06)" strokeWidth="2" />
                ))}
                {/* Collar highlights */}
                <rect x="58" y="154" width="12" height="32" rx="2" fill="#2a2a2a" stroke="rgba(0,245,255,0.3)" strokeWidth="1" />
                <rect x="270" y="154" width="12" height="32" rx="2" fill="#2a2a2a" stroke="rgba(0,245,255,0.3)" strokeWidth="1" />
                {/* Sensor dots */}
                {[80,120,160,200,240].map((x, i) => (
                  <circle key={i} cx={x} cy="170" r="3" fill="var(--cyan)" style={{ opacity: activeSpec === 0 ? 1 : 0.15, filter: "drop-shadow(0 0 4px var(--cyan))", transition: "opacity 0.3s" }} />
                ))}
                {/* Glow under */}
                <ellipse cx="170" cy="210" rx="120" ry="20" fill="rgba(0,245,255,0.04)" />
                <ellipse cx="170" cy="215" rx="80" ry="12" fill="rgba(0,245,255,0.06)" />
              </svg>
            </div>

            {/* Rotating ring decoration */}
            <div style={{ position: "absolute", inset: -20, borderRadius: "50%", border: "1px dashed rgba(0,245,255,0.1)", animation: "spin 20s linear infinite", pointerEvents: "none" }} />
          </div>

          {/* Spec Indicators */}
          <div style={{ display: "flex", gap: "8px" }}>
            {specs.map((_, i) => (
              <div key={i} style={{ width: i === activeSpec ? 24 : 8, height: 4, background: i === activeSpec ? "var(--cyan)" : "var(--mid)", transition: "all 0.3s", boxShadow: i === activeSpec ? "0 0 8px var(--cyan)" : "none" }} />
            ))}
          </div>
        </div>

        {/* SPEC COPY */}
        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          <div>
            <div className="label" style={{ marginBottom: "0.8rem" }}>Equipment Demo</div>
            <h2 className="display-lg" style={{ color: "var(--white)", lineHeight: 0.95 }}>
              BUILT FOR<br /><span className="glow-cyan" style={{ color: "var(--cyan)" }}>PERFORMANCE</span>
            </h2>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
            {specs.map((s, i) => (
              <div key={i}
                className="card-hover"
                style={{
                  padding: "1.2rem 1.5rem",
                  borderLeft: `2px solid ${i === activeSpec ? "var(--cyan)" : "var(--mid)"}`,
                  background: i === activeSpec ? "rgba(0,245,255,0.04)" : "transparent",
                  transition: "all 0.3s",
                  cursor: "pointer",
                }}
                onClick={() => setActiveSpec(i)}>
                <div style={{ fontFamily: "var(--font-cond)", fontWeight: 700, fontSize: "1rem", letterSpacing: "0.1em", color: i === activeSpec ? "var(--cyan)" : "var(--white)", marginBottom: 4, transition: "color 0.3s" }}>
                  {String(i + 1).padStart(2, "0")} — {s.label}
                </div>
                {i === activeSpec && (
                  <div className="body-copy" style={{ fontSize: "0.9rem" }}>{s.desc}</div>
                )}
              </div>
            ))}
          </div>

          <button className="btn-ghost">View Full Specs →</button>
        </div>
      </div>

      <div className="section-label">
        <div className="section-label-line" />
        <span className="label">02 / Equipment</span>
      </div>

      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION 3: ATHLETE TESTIMONIALS
   Cinematic full-bleed quote carousel with
   parallax background + clip-path transitions
───────────────────────────────────────────── */
const ATHLETES = [
  { name: "MARCUS CHEN", role: "Pro Powerlifter", tag: "@mpower", quote: "Three years trying every platform. APEX is the only one that actually scaled with my programming. The load cell data changed how I coach myself.", stat: "500kg Total" },
  { name: "SIERRA WADE", role: "CrossFit Athlete", tag: "@sierra_rx", quote: "The AI caught my knee cave before my coach did. Injury prevention alone is worth every cent.", stat: "Top 200 Open" },
  { name: "DMITRI VOLKOV", role: "Olympic Weightlifter", tag: "@volkov_lifts", quote: "My snatch went from 130 to 155 in one season. The program adaptation is unlike anything I've used.", stat: "+25kg PR" },
];

function AthletesSection({ progress }) {
  const reveal = easeOut(inRange(progress, 0, 0.1));
  const fadeOut = 1 - easeOut(inRange(progress, 0.88, 1));
  const opacity = Math.min(reveal, fadeOut);

  const localP = inRange(progress, 0.05, 0.85);
  const idx = Math.min(Math.floor(localP * ATHLETES.length), ATHLETES.length - 1);
  const athlete = ATHLETES[idx];

  const bgParallax = mapRange(localP, 0, 1, -8, 8);

  return (
    <div className="section-panel noise"
      style={{ opacity, background: "#060606", overflow: "hidden" }}>

      {/* Parallax BG texture */}
      <div style={{
        position: "absolute", inset: "-10%",
        background: `radial-gradient(ellipse 70% 60% at ${40 + idx * 10}% 50%, rgba(255,26,26,0.07) 0%, transparent 70%)`,
        transform: `translateY(${bgParallax}%)`,
        transition: "background 0.8s ease",
      }} />

      {/* Diagonal stripe */}
      <div style={{ position: "absolute", inset: 0, background: "repeating-linear-gradient(-45deg, transparent, transparent 40px, rgba(255,26,26,0.01) 40px, rgba(255,26,26,0.01) 41px)", pointerEvents: "none" }} />

      {/* Large BG number */}
      <div style={{
        position: "absolute", right: "-2rem", top: "50%", transform: "translateY(-50%)",
        fontFamily: "var(--font-display)", fontSize: "clamp(20rem, 40vw, 35rem)",
        color: "rgba(255,255,255,0.02)", lineHeight: 1,
        transition: "opacity 0.5s",
        userSelect: "none", pointerEvents: "none",
      }}>
        {String(idx + 1).padStart(2, "0")}
      </div>

      <div style={{ width: "100%", maxWidth: 1100, padding: "0 3rem", position: "relative", zIndex: 10 }}>

        <div style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: "4rem", alignItems: "center" }}>

          {/* AVATAR COLUMN */}
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.5rem" }}>
            {/* Avatar placeholder */}
            <div style={{
              width: 120, height: 120,
              borderRadius: "50%",
              background: "linear-gradient(135deg, var(--dark3), var(--mid))",
              border: "2px solid rgba(255,26,26,0.4)",
              display: "flex", alignItems: "center", justifyContent: "center",
              boxShadow: "0 0 30px rgba(255,26,26,0.2)",
              position: "relative",
              overflow: "hidden",
            }}>
              <svg width="70" height="70" viewBox="0 0 70 70" fill="none">
                <circle cx="35" cy="26" r="14" fill="#333" />
                <ellipse cx="35" cy="60" rx="22" ry="18" fill="#2a2a2a" />
              </svg>
              {/* Ring */}
              <svg style={{ position: "absolute", inset: -2 }} width="124" height="124" viewBox="0 0 124 124">
                <circle cx="62" cy="62" r="58" stroke="var(--red)" strokeWidth="1.5" strokeDasharray="6 4" fill="none" />
              </svg>
            </div>

            {/* Index dots */}
            <div style={{ display: "flex", gap: 8 }}>
              {ATHLETES.map((_, i) => (
                <div key={i} style={{ width: 6, height: 6, borderRadius: "50%", background: i === idx ? "var(--red)" : "var(--mid)", boxShadow: i === idx ? "0 0 8px var(--red)" : "none", transition: "all 0.3s" }} />
              ))}
            </div>
          </div>

          {/* QUOTE COLUMN */}
          <div key={athlete.name} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <div className="label">{athlete.role} · {athlete.tag}</div>
            </div>

            <div>
              <div className="quote-mark">"</div>
              <p style={{ fontFamily: "var(--font-cond)", fontSize: "clamp(1.3rem, 2.5vw, 1.9rem)", fontWeight: 300, lineHeight: 1.4, color: "var(--light)", maxWidth: 640 }}>
                {athlete.quote}
              </p>
            </div>

            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div className="display-md glow-red" style={{ color: "var(--red)" }}>{athlete.stat}</div>
                <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", letterSpacing: "0.05em", color: "var(--white)", marginTop: "-0.2rem" }}>{athlete.name}</div>
              </div>
              <button className="btn-primary" style={{ whiteSpace: "nowrap" }}>Join Them</button>
            </div>
          </div>
        </div>
      </div>

      {/* SCROLL HINT */}
      <div style={{ position: "absolute", bottom: "2.5rem", right: "2.5rem", display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.65rem", letterSpacing: "0.3em", color: "var(--muted)", textTransform: "uppercase", writingMode: "vertical-rl" }}>
          Scroll to see more
        </div>
        <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--muted), transparent)" }} />
      </div>

      <div className="section-label">
        <div className="section-label-line" />
        <span className="label">03 / Athletes</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION 4: WORKOUT PROGRAM PREVIEW
   Horizontal scroll cards on scroll, week-by-week
───────────────────────────────────────────── */
const PROGRAMS = [
  { week: "WK 01", title: "Foundation", tag: "Strength", days: "4 Days / Week", focus: "Build base strength with compound movements. Linear progression, high volume.", color: "var(--red)", intensity: 40 },
  { week: "WK 03", title: "Hypertrophy", tag: "Volume", days: "5 Days / Week", focus: "Muscle-building phase. Increased TUT, moderate weight, controlled tempo.", color: "#ff6b35", intensity: 62 },
  { week: "WK 06", title: "Power", tag: "Explosive", days: "4 Days / Week", focus: "Convert strength to power. Olympic derivatives, plyometrics, speed work.", color: "#ffaa00", intensity: 78 },
  { week: "WK 09", title: "Peak", tag: "Max Strength", days: "3 Days / Week", focus: "1RM preparation. Specificity, reduced volume, neural activation.", color: "var(--cyan)", intensity: 95 },
  { week: "WK 11", title: "Deload", tag: "Recovery", days: "3 Days / Week", focus: "Active recovery. 40–50% load. Mobility, flush work, CNS reset.", color: "#7a7aff", intensity: 28 },
];

function ProgramSection({ progress }) {
  const reveal = easeOut(inRange(progress, 0, 0.1));
  const fadeOut = 1 - easeOut(inRange(progress, 0.88, 1));
  const opacity = Math.min(reveal, fadeOut);

  const localP = inRange(progress, 0.05, 0.9);
  const [hovered, setHovered] = useState(null);

  // Stagger card reveals
  const cardReveal = (i) => easeOut(inRange(localP, i * 0.12, i * 0.12 + 0.2));

  return (
    <div className="section-panel noise grid-bg"
      style={{ opacity, background: "var(--dark)", flexDirection: "column", justifyContent: "center", alignItems: "flex-start", padding: "0 4rem" }}>

      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 80% 40% at 50% 80%, rgba(0,245,255,0.04) 0%, transparent 60%)" }} />

      <div style={{ width: "100%", maxWidth: 1400, position: "relative", zIndex: 10 }}>

        {/* HEADER */}
        <div style={{ marginBottom: "3rem" }}>
          <div className="label" style={{ marginBottom: "0.8rem" }}>12-Week Program</div>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1rem" }}>
            <h2 className="display-lg" style={{ color: "var(--white)" }}>
              YOUR PATH TO<br /><span className="glow-cyan" style={{ color: "var(--cyan)" }}>PEAK</span>
            </h2>
            <button className="btn-primary">Start Program</button>
          </div>
        </div>

        {/* PROGRAM CARDS */}
        <div style={{ display: "flex", gap: "1.5rem", overflow: "visible", flexWrap: "wrap" }}>
          {PROGRAMS.map((p, i) => (
            <div key={i}
              className="program-card"
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              style={{
                flex: "1 1 180px",
                minWidth: 180,
                padding: "1.8rem 1.5rem",
                opacity: cardReveal(i),
                transform: `translateY(${(1 - cardReveal(i)) * 40}px)`,
              }}>

              {/* Accent line */}
              <div style={{ width: "100%", height: 2, background: p.color, boxShadow: `0 0 10px ${p.color}`, marginBottom: "1.5rem" }} />

              <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", letterSpacing: "0.25em", color: "var(--muted)", textTransform: "uppercase", marginBottom: 4 }}>{p.week}</div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: "2.2rem", color: "var(--white)", lineHeight: 1, marginBottom: 4 }}>{p.title}</div>
              <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.75rem", letterSpacing: "0.15em", color: p.color, marginBottom: "1.2rem" }}>{p.tag}</div>

              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", color: "rgba(255,255,255,0.5)", lineHeight: 1.6, marginBottom: "1.5rem" }}>{p.focus}</div>

              {/* Intensity meter */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase" }}>Intensity</span>
                  <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.65rem", color: p.color }}>{p.intensity}%</span>
                </div>
                <div className="meter-bar">
                  <div className="meter-fill" style={{ width: hovered === i ? `${p.intensity}%` : "0%", background: `linear-gradient(90deg, ${p.color}, var(--cyan))` }} />
                </div>
              </div>

              <div style={{ marginTop: "1rem", fontFamily: "var(--font-cond)", fontSize: "0.75rem", letterSpacing: "0.1em", color: "var(--muted)" }}>{p.days}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="section-label">
        <div className="section-label-line" />
        <span className="label">04 / Program</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION 5: COMMUNITY CHALLENGE
   Live challenge board, social proof, streak UI
───────────────────────────────────────────── */
const CHALLENGES = [
  { title: "30-Day Squat", emoji: "🏋️", members: 8420, progress: 68, prize: "$500 STORE CREDIT" },
  { title: "Iron Mile Run",  emoji: "🏃", members: 3180, progress: 41, prize: "PRO MEMBERSHIP" },
  { title: "Plank Century",  emoji: "💪", members: 12050, progress: 82, prize: "APEX HOODIE" },
];

function CommunitySection({ progress }) {
  const reveal = easeOut(inRange(progress, 0, 0.12));
  const fadeOut = 1 - easeOut(inRange(progress, 0.88, 1));
  const opacity = Math.min(reveal, fadeOut);

  const localP = inRange(progress, 0.1, 0.8);
  const [filled, setFilled] = useState([false, false, false]);

  useEffect(() => {
    if (localP > 0.1) setFilled([true, false, false]);
    if (localP > 0.35) setFilled([true, true, false]);
    if (localP > 0.6) setFilled([true, true, true]);
  }, [localP]);

  const yShift = (1 - reveal) * 60;

  return (
    <div className="section-panel noise"
      style={{
        opacity,
        transform: `translateY(${yShift}px)`,
        background: "var(--dark2)"
      }}>

      <div style={{ position: "absolute", inset: 0 }}>
        {/* Background hex grid */}
        <svg style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.04 }} xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="hex" x="0" y="0" width="60" height="52" patternUnits="userSpaceOnUse">
              <polygon points="30,2 58,17 58,47 30,62 2,47 2,17" fill="none" stroke="white" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex)" />
        </svg>
        <div style={{ position: "absolute", inset: 0 }} className="red-radial" />
      </div>

      <div style={{ width: "100%", maxWidth: 1100, padding: "0 2rem", position: "relative", zIndex: 10 }}>
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div className="label" style={{ marginBottom: "0.8rem" }}>Active Challenges</div>
          <h2 className="display-lg" style={{ color: "var(--white)" }}>
            COMPETE.<br /><span className="glow-red" style={{ color: "var(--red)" }}>CONQUER.</span>
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "1.5rem" }}>
          {CHALLENGES.map((c, i) => (
            <div key={i}
              className="card-hover clip-corner"
              style={{
                background: "var(--dark3)",
                border: "1px solid rgba(255,255,255,0.05)",
                padding: "2rem",
                opacity: filled[i] ? 1 : 0.2,
                transform: `translateY(${filled[i] ? 0 : 30}px) scale(${filled[i] ? 1 : 0.96})`,
                transition: "all 0.6s cubic-bezier(0.22,1,0.36,1)",
              }}>

              <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>{c.emoji}</div>

              <div style={{ fontFamily: "var(--font-display)", fontSize: "1.8rem", color: "var(--white)", marginBottom: "0.3rem" }}>{c.title}</div>

              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: "1.5rem" }}>
                <div style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--red)", boxShadow: "0 0 8px var(--red)" }} className="pulse" />
                <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.8rem", letterSpacing: "0.1em", color: "var(--muted)" }}>
                  {c.members.toLocaleString()} athletes enrolled
                </span>
              </div>

              {/* Progress */}
              <div style={{ marginBottom: "1.5rem" }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                  <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase" }}>Community Progress</span>
                  <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", color: "var(--red)" }}>{c.progress}%</span>
                </div>
                <div className="meter-bar" style={{ height: 6 }}>
                  <div className="meter-fill" style={{ width: filled[i] ? `${c.progress}%` : "0%", transitionDelay: `${i * 0.15}s` }} />
                </div>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", marginBottom: 2 }}>Prize</div>
                  <div style={{ fontFamily: "var(--font-cond)", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.1em", color: "var(--cyan)", textShadow: "0 0 8px var(--cyan)" }}>{c.prize}</div>
                </div>
                <button className="btn-primary" style={{ padding: "10px 20px", fontSize: "0.75rem" }}>Join</button>
              </div>
            </div>
          ))}
        </div>

        {/* Live leaderboard hint */}
        <div style={{ marginTop: "3rem", textAlign: "center", display: "flex", alignItems: "center", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 12px #22c55e" }} className="pulse" />
          <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.8rem", letterSpacing: "0.15em", color: "var(--muted)", textTransform: "uppercase" }}>
            Live leaderboard updates every 60 seconds
          </span>
        </div>
      </div>

      <div className="section-label">
        <div className="section-label-line" />
        <span className="label">05 / Community</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION 6: AI SMART GEAR / PRODUCT HIGHLIGHT
   Futuristic AI trainer interface feel
───────────────────────────────────────────── */
function AISection({ progress }) {
  const reveal = easeOut(inRange(progress, 0, 0.1));
  const fadeOut = 1 - easeOut(inRange(progress, 0.9, 1));
  const opacity = Math.min(reveal, fadeOut);
  const localP  = inRange(progress, 0.05, 0.85);

  const [metric, setMetric] = useState(0);
  const [frameCount, setFrameCount] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setFrameCount(f => f + 1), 80);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    setMetric(Math.floor(localP * 4));
  }, [localP]);

  const metrics = [
    { label: "Form Score", val: "9.4 / 10", sub: "Excellent hip hinge detected", icon: "⚡" },
    { label: "Load Efficiency", val: "87%", sub: "Reduce weight 5% next set", icon: "📊" },
    { label: "Recovery Score", val: "74 HRV", sub: "Moderate. Sleep 8hrs tonight.", icon: "💤" },
    { label: "Projected 1RM", val: "195 lbs", sub: "+12lbs vs last week", icon: "🎯" },
  ];

  const bars = Array.from({ length: 24 }, (_, i) => Math.sin(i * 0.7 + frameCount * 0.15) * 0.4 + 0.6);

  return (
    <div className="section-panel noise scanline"
      style={{ opacity, background: "#040608", overflow: "hidden" }}>

      {/* Circuit board grid */}
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)", backgroundSize: "80px 80px" }} />
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,245,255,0.05) 0%, transparent 70%)" }} />

      <div style={{ width: "100%", maxWidth: 1200, padding: "0 2rem", position: "relative", zIndex: 10 }}>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center" }}>

          {/* LEFT: AI INTERFACE */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
            <div>
              <div className="label" style={{ color: "var(--cyan)", marginBottom: "0.8rem" }}>AI Training Intelligence</div>
              <h2 className="display-lg" style={{ color: "var(--white)", lineHeight: 0.9 }}>
                YOUR AI<br /><span className="glow-cyan" style={{ color: "var(--cyan)" }}>COACH</span><br />
                <span style={{ fontSize: "clamp(1.5rem, 3vw, 3rem)" }}>IS ALWAYS ON</span>
              </h2>
            </div>

            <p className="body-copy" style={{ maxWidth: 400 }}>
              Real-time biomechanical analysis. Form correction before injuries happen. Programming that adapts to how your body responds — not just how it's supposed to.
            </p>

            {/* Metric display */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              {metrics.map((m, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: "1rem",
                  padding: "0.8rem 1rem",
                  background: i === metric ? "rgba(0,245,255,0.06)" : "transparent",
                  border: `1px solid ${i === metric ? "rgba(0,245,255,0.2)" : "transparent"}`,
                  transition: "all 0.4s",
                }}>
                  <span style={{ fontSize: "1.2rem" }}>{m.icon}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase" }}>{m.label}</div>
                    <div style={{ fontFamily: "var(--font-display)", fontSize: "1.4rem", color: i === metric ? "var(--cyan)" : "var(--white)", transition: "color 0.3s" }}>{m.val}</div>
                  </div>
                  {i === metric && (
                    <div style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", color: "rgba(0,245,255,0.6)", maxWidth: 140, textAlign: "right" }}>{m.sub}</div>
                  )}
                </div>
              ))}
            </div>

            <div style={{ display: "flex", gap: "1rem" }}>
              <button className="btn-primary">Try AI Coach</button>
              <button className="btn-ghost">Learn More</button>
            </div>
          </div>

          {/* RIGHT: WAVEFORM / ANALYZER VISUAL */}
          <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>

            {/* Simulated camera feed */}
            <div style={{ position: "relative", background: "#050a0a", border: "1px solid rgba(0,245,255,0.15)", padding: "1.5rem", aspectRatio: "4/3" }}>
              {/* Corner brackets */}
              {[[0,0,1,1],[0,100,1,-1],[100,0,-1,1],[100,100,-1,-1]].map(([x,y,sx,sy], i) => (
                <div key={i} style={{ position: "absolute", top: `${y}%`, left: `${x}%`, width: 20, height: 20, borderTop: `${sy > 0 ? "1px solid var(--cyan)" : "none"}`, borderBottom: `${sy < 0 ? "1px solid var(--cyan)" : "none"}`, borderLeft: `${sx > 0 ? "1px solid var(--cyan)" : "none"}`, borderRight: `${sx < 0 ? "1px solid var(--cyan)" : "none"}`, transform: `translate(${sx > 0 ? 0 : -100}%, ${sy > 0 ? 0 : -100}%)` }} />
              ))}

              {/* Skeleton pose placeholder */}
              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100%", position: "relative" }}>
                <svg width="140" height="220" viewBox="0 0 140 220" fill="none" opacity="0.6">
                  {/* Head */}
                  <circle cx="70" cy="22" r="16" stroke="rgba(0,245,255,0.5)" strokeWidth="1.5" fill="none" />
                  {/* Spine */}
                  <line x1="70" y1="38" x2="70" y2="120" stroke="rgba(0,245,255,0.4)" strokeWidth="1.5" />
                  {/* Arms */}
                  <line x1="70" y1="55" x2="30" y2="95" stroke="rgba(0,245,255,0.4)" strokeWidth="1.5" />
                  <line x1="70" y1="55" x2="110" y2="95" stroke="rgba(0,245,255,0.4)" strokeWidth="1.5" />
                  <line x1="30" y1="95" x2="18" y2="140" stroke="rgba(0,245,255,0.3)" strokeWidth="1.5" />
                  <line x1="110" y1="95" x2="122" y2="140" stroke="rgba(0,245,255,0.3)" strokeWidth="1.5" />
                  {/* Hips */}
                  <line x1="50" y1="120" x2="90" y2="120" stroke="rgba(0,245,255,0.4)" strokeWidth="1.5" />
                  {/* Legs */}
                  <line x1="55" y1="120" x2="44" y2="180" stroke="rgba(0,245,255,0.4)" strokeWidth="1.5" />
                  <line x1="85" y1="120" x2="96" y2="180" stroke="rgba(0,245,255,0.4)" strokeWidth="1.5" />
                  <line x1="44" y1="180" x2="38" y2="218" stroke="rgba(0,245,255,0.3)" strokeWidth="1.5" />
                  <line x1="96" y1="180" x2="102" y2="218" stroke="rgba(0,245,255,0.3)" strokeWidth="1.5" />
                  {/* Joint dots */}
                  {[[70,22],[70,55],[30,95],[110,95],[18,140],[122,140],[50,120],[90,120],[44,180],[96,180]].map(([cx,cy],i) => (
                    <circle key={i} cx={cx} cy={cy} r="3.5" fill="var(--cyan)" style={{ filter: "drop-shadow(0 0 4px var(--cyan))" }} />
                  ))}
                </svg>

                {/* Scan line */}
                <div style={{ position: "absolute", left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, var(--cyan), transparent)", top: `${30 + Math.sin(frameCount * 0.06) * 30}%`, opacity: 0.5, transition: "top 0.1s linear" }} />
              </div>

              {/* HUD elements */}
              <div style={{ position: "absolute", top: "1rem", right: "1rem", fontFamily: "var(--font-cond)", fontSize: "0.65rem", letterSpacing: "0.2em", color: "var(--cyan)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", boxShadow: "0 0 8px #22c55e" }} className="pulse" />
                  LIVE ANALYSIS
                </div>
                <div style={{ color: "rgba(0,245,255,0.5)" }}>30 FPS · HD</div>
              </div>
            </div>

            {/* Waveform */}
            <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 60, padding: "0 1rem", background: "rgba(0,245,255,0.02)", border: "1px solid rgba(0,245,255,0.06)" }}>
              {bars.map((h, i) => (
                <div key={i} style={{ flex: 1, height: `${h * 100}%`, background: `rgba(0,245,255,${0.3 + h * 0.4})`, borderRadius: "2px 2px 0 0", transition: "height 0.08s" }} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="section-label">
        <div className="section-label-line" />
        <span className="label">06 / AI Coach</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   SECTION WRAPPER (pinned sticky container)
───────────────────────────────────────────── */
function ScrollSection({ children, scrollHeight = "400vh", id }) {
  const trackRef = useRef(null);
  const progress = useScrollProgress(trackRef);
  return (
    <div id={id} ref={trackRef} className="scroll-track" style={{ "--scroll-height": scrollHeight, height: scrollHeight }}>
      <div className="sticky-scene">
        {children(progress)}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   HERO (non-scroll, normal section)
───────────────────────────────────────────── */
function Hero() {
  return (
    <section style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", position: "relative", background: "var(--dark)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 50% 60% at 50% 40%, rgba(255,26,26,0.1) 0%, transparent 60%)" }} />
      <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
      <div style={{ textAlign: "center", position: "relative", zIndex: 10, padding: "0 2rem" }}>
        <div className="label" style={{ marginBottom: "1.5rem" }}>Scroll to Experience</div>
        <h1 className="display-xl glow-red" style={{ color: "var(--white)", maxWidth: 900 }}>
          FORGE YOUR<br /><span style={{ color: "var(--red)" }}>LEGEND</span>
        </h1>
        <p className="body-copy" style={{ maxWidth: 500, margin: "1.5rem auto 2.5rem" }}>
          Premium gym equipment. AI-powered coaching. A community that pushes you further than you thought possible.
        </p>
        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <button className="btn-primary">Start Training</button>
          <button className="btn-ghost">See Our Programs</button>
        </div>
        {/* Scroll hint */}
        <div style={{ marginTop: "4rem", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, animation: "float 2s ease-in-out infinite" }}>
          <span style={{ fontFamily: "var(--font-cond)", fontSize: "0.7rem", letterSpacing: "0.3em", color: "var(--muted)" }}>SCROLL DOWN</span>
          <div style={{ width: 1, height: 40, background: "linear-gradient(to bottom, var(--muted), transparent)" }} />
        </div>
      </div>
      <style>{`@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(8px)} }`}</style>
    </section>
  );
}

/* ─────────────────────────────────────────────
   PROGRESS BAR + NAV DOTS
───────────────────────────────────────────── */
const SECTION_IDS = ["transform", "equipment", "athletes", "program", "community", "ai"];
const SECTION_NAMES = ["Transform", "Equipment", "Athletes", "Program", "Community", "AI Coach"];

function GlobalNav() {
  const [scrollP, setScrollP] = useState(0);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const total = document.body.scrollHeight - window.innerHeight;
      const p = window.scrollY / total;
      setScrollP(p);

      // Find active section
      SECTION_IDS.forEach((id, i) => {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) setActive(i);
        }
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <div className="progress-bar" style={{ width: `${scrollP * 100}%` }} />
      <nav className="nav-dots">
        {SECTION_IDS.map((id, i) => (
          <div key={id} title={SECTION_NAMES[i]} className={`nav-dot ${active === i ? "active" : ""}`} onClick={() => scrollTo(id)} />
        ))}
      </nav>
    </>
  );
}

/* ─────────────────────────────────────────────
   ROOT APP
───────────────────────────────────────────── */
export default function App() {
  return (
    <>
      <style>{CSS}</style>
      <CustomCursor />
      <GlobalNav />

      <Hero />

      <ScrollSection id="transform" scrollHeight="500vh">
        {(p) => <TransformationSection progress={p} />}
      </ScrollSection>

      <ScrollSection id="equipment" scrollHeight="450vh">
        {(p) => <EquipmentSection progress={p} />}
      </ScrollSection>

      <ScrollSection id="athletes" scrollHeight="480vh">
        {(p) => <AthletesSection progress={p} />}
      </ScrollSection>

      <ScrollSection id="program" scrollHeight="420vh">
        {(p) => <ProgramSection progress={p} />}
      </ScrollSection>

      <ScrollSection id="community" scrollHeight="460vh">
        {(p) => <CommunitySection progress={p} />}
      </ScrollSection>

      <ScrollSection id="ai" scrollHeight="450vh">
        {(p) => <AISection progress={p} />}
      </ScrollSection>

      {/* FOOTER */}
      <footer style={{ background: "#060606", padding: "4rem 2rem", textAlign: "center", borderTop: "1px solid rgba(255,255,255,0.04)" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: "3rem", color: "var(--white)", marginBottom: "1rem" }}>APEX</div>
        <p className="body-copy" style={{ fontSize: "0.85rem" }}>© 2025 Apex Performance. All rights reserved.</p>
        <div style={{ display: "flex", justifyContent: "center", gap: "2rem", marginTop: "2rem", flexWrap: "wrap" }}>
          {["Programs", "Equipment", "AI Coach", "Community", "Support"].map(l => (
            <span key={l} style={{ fontFamily: "var(--font-cond)", fontSize: "0.75rem", letterSpacing: "0.2em", color: "var(--muted)", textTransform: "uppercase", cursor: "pointer" }}>{l}</span>
          ))}
        </div>
      </footer>
    </>
  );
}