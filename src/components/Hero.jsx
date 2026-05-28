import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

function Stars() {

  const ref = useRef(null);

  useEffect(() => {

    const canvas = ref.current;
    const ctx = canvas.getContext("2d");

    let raf;

    const resize = () => {

      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;

    };

    resize();

    window.addEventListener("resize", resize);

    const stars = Array.from(
      { length: 220 },
      () => ({

        x: Math.random() * window.innerWidth,

        y: Math.random() * window.innerHeight,

        r: Math.random() * 1.6,

        o: Math.random() * 0.7,

        s: Math.random() * 0.4,

      })
    );

    const draw = () => {

      ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
      );

      stars.forEach((star) => {

        star.y += star.s;

        if (
          star.y >
          window.innerHeight
        ) {

          star.y = -5;

          star.x =
            Math.random() *
            window.innerWidth;

        }

        ctx.beginPath();

        ctx.arc(
          star.x,
          star.y,
          star.r,
          0,
          Math.PI * 2
        );

        ctx.fillStyle =
          `rgba(
            180,
            220,
            255,
            ${star.o}
          )`;

        ctx.shadowBlur = 6;

        ctx.shadowColor =
          "rgba(56,189,248,0.4)";

        ctx.fill();

      });

      raf =
        requestAnimationFrame(
          draw
        );

    };

    draw();

    return () => {

      cancelAnimationFrame(
        raf
      );

      window.removeEventListener(
        "resize",
        resize
      );

    };

  }, []);

  return (

    <canvas

      ref={ref}

      style={{

        position:"fixed",

        inset:0,

        zIndex:0,

        pointerEvents:"none",

      }}

    />

  );

}
/* ══════════════════════════════════════════
   MOUSE SPOTLIGHT — radial glow that tracks cursor across the hero
   Gives a "someone is holding a torch" quality. Very human-feeling.
══════════════════════════════════════════ */
function Spotlight() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    let cx = -999, cy = -999;
    const move = e => {
      const rect = el.parentElement.getBoundingClientRect();
      cx = e.clientX - rect.left;
      cy = e.clientY - rect.top;
      el.style.background = `radial-gradient(600px circle at ${cx}px ${cy}px,
        rgba(56,130,246,0.07) 0%,
        rgba(30,80,200,0.04) 30%,
        transparent 70%)`;
    };
    const out = () => {
      el.style.background = "none";
    };
    el.parentElement.addEventListener("mousemove", move);
    el.parentElement.addEventListener("mouseleave", out);
    return () => {
      if (el.parentElement) {
        el.parentElement.removeEventListener("mousemove", move);
        el.parentElement.removeEventListener("mouseleave", out);
      }
    };
  }, []);
  return (
    <div
      ref={ref}
      style={{
        position: "absolute", inset: 0, zIndex: 1,
        pointerEvents: "none", transition: "background 0.1s ease",
      }}
    />
  );
}

const DOMAINS = [

  {
    label: "Full Stack Development",
    accent: "#818cf8"
  },

  {
    label: "Artificial Intelligence & Machine Learning",
    accent: "#34d399"
  },

  {
    label: "Embedded Systems",
    accent: "#38bdf8"
  },

  {
    label: "Research & System Design",
    accent: "#60a5fa"
  },

  {
    label: "Technical Communication",
    accent: "#a78bfa"
  },

  {
    label: "Hackathons & Innovation",
    accent: "#22d3ee"
  },

  {
    label: "Engineering Student • Mumbai",
    accent: "#f472b6"
  }

];

function Ticker() {

  const items = [...DOMAINS, ...DOMAINS, ...DOMAINS];

  return (

    <div className="ticker-wrap">

      <div className="ticker-row">

        <div className="ticker-track">

          {items.map((d, i) => (

            <span
              key={i}
              className="tick-chip"
              style={{ "--a": d.accent }}
            >

              <span className="tick-label">

                {d.label}

              </span>

              <span className="tick-div">

                ✦

              </span>

            </span>

          ))}

        </div>

      </div>

    </div>

  );

}

/* ══ HERO ══ */
export default function Hero() {

  useEffect(() => {
    const el = document.createElement("script");
    el.src = "https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js";
    el.onload = () => {
      const a = window.anime;

      a({
        targets: ".ni", opacity: [0, 1], translateY: [-14, 0],
        delay: a.stagger(40, { start: 50 }), duration: 450, easing: "easeOutQuad",
      });
      a({ targets: ".hero-eyebrow", opacity: [0, 1], translateX: [-20, 0], delay: 100, duration: 500, easing: "easeOutExpo" });
      a({
        targets: ".hero-title-row", opacity: [0, 1], translateY: [60, 0],
        delay: a.stagger(120, { start: 200 }), duration: 800, easing: "easeOutExpo",
      });
      a({ targets: ".hero-year-note", opacity: [0, 1], translateX: [20, 0], delay: 750, duration: 600, easing: "easeOutExpo" });
      a({ targets: ".hero-role-line", opacity: [0, 1], translateY: [12, 0], delay: 700, duration: 600, easing: "easeOutExpo" });
      a({
        targets: ".hero-cta", opacity: [0, 1], translateY: [16, 0],
        delay: a.stagger(80, { start: 900 }), duration: 500, easing: "easeOutExpo",
      });
      a({ targets: ".currently-strip", opacity: [0, 1], translateY: [10, 0], delay: 1100, duration: 500, easing: "easeOutExpo" });
      a({ targets: ".v-accent", opacity: [0, 0.6], delay: 400, duration: 900, easing: "easeOutExpo" });
      a({ targets: ".ticker-wrap", opacity: [0, 1], delay: 1300, duration: 700, easing: "easeOutExpo" });
    };
    document.head.appendChild(el);
  }, []);

  return (
    <div className="pf">
      <Stars />
      <div className="slines" />
      <div className="grain" />

      {/* ── NAV ── */}
      <nav className="nav">
        <span className="ni nav-logo">PS<span style={{ color: "#38bdf8" }}>.</span></span>
        <div className="nav-links">
          <Link to="/about" className="ni nav-link">About</Link>
          <Link to="/skills" className="ni nav-link">Skills</Link>
          <Link to="/experience" className="ni nav-link">Experience</Link>
          <Link to="/projects" className="ni nav-link">Projects</Link>
          <Link to="/contact" className="ni nav-link">Contact</Link>
        </div>
        <button className="ni nav-cta">Hire Me ↗</button>
      </nav>

      {/* ══ HERO ══ */}
      <section className="hero">
        <Spotlight />

        {/* Vertical accent — GitHub handle rotated left margin */}
        <div className="v-accent" style={{ opacity: 0 }}>
          <span className="v-accent-text">@thecamouflagedgeek</span>
        </div>

        {/* Eyebrow — factual */}
        <div className="hero-eyebrow" style={{ opacity: 0 }}>
          <span className="eyebrow-text">CRCE</span>
          <span className="eyebrow-sep">·</span>
          <span className="eyebrow-text">Mumbai</span>
          <span className="eyebrow-sep">·</span>
          <span className="eyebrow-text eyebrow-text--accent">'27</span>
        </div>

        {/* Title + year note */}
        <div className="hero-title-wrap">
          <div className="hero-title">
            <div className="hero-title-row" style={{ opacity: 0 }}>
              <span className="t-first">Hazel</span>
            </div>
            <div className="hero-title-row" style={{ opacity: 0 }}>
              <div className="folio-box">
                <div className="folio-box__shine" />
                <span className="t-last">Sequeira</span>
              </div>
            </div>
          </div>
          <div className="hero-year-note" style={{ opacity: 0 }}>
            <span className="yn-label">batch</span>
            <span className="yn-value">2023 — 2027</span>
          </div>
        </div>

        {/* Role line — asymmetric */}
        <div className="hero-role-line" style={{ opacity: 0 }}>
          <span className="role role--muted">Engineer</span>
          <span className="role-dot" />
          <span className="role role--accent">Developer</span>
          <span className="role-dot" />
          <span className="role role--muted">Anchor</span>
          <span className="role-dot" />
          <span className="role role--muted">Speaker</span>
          <span className="role-sep">—</span>
          <span className="role role--muted role--last">always curious</span>
        </div>

        {/* CTAs */}
        <div className="hero-ctas">
          <button className="hero-cta btn-primary" style={{ opacity: 0 }}>
            Explore My Work ↗
          </button>
          <a href="https://github.com/thecamouflagedgeek" target="_blank" rel="noreferrer"
            className="hero-cta btn-ghost" style={{ opacity: 0 }}>
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/hazel-sequeira-57634634a" target="_blank" rel="noreferrer"
            className="hero-cta btn-ghost" style={{ opacity: 0 }}>
            LinkedIn
          </a>
        </div>

        {/* Currently strip */}
        <div className="currently-strip" style={{ opacity: 0 }}>
          <span className="cs-label">currently</span>
          <span className="cs-items">
            building DefectLens
            <span className="cs-div" />
            co-anchoring TechFest 2026
            <span className="cs-div" />
            Sem 6 exams incoming
          </span>
        </div>
      </section>

      {/* ══ INFINITE TICKER CAROUSEL ══ */}
      <Ticker />

      {/* ══════════════ STYLES ══════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        :root {
          --bg:  #00000a;
          --bl:  #3b82f6;
          --blL: #38bdf8;
          --wh:  #edf4ff;
          --mu:  rgba(148,185,255,0.45);
          --bd:  rgba(59,130,246,0.18);
        }

        .pf {
          font-family: 'Rajdhani', sans-serif;
          background: var(--bg);
          color: var(--wh);
          min-height: 100vh;
          overflow-x: hidden;
          cursor: crosshair;
        }

        .slines {
          position: fixed; inset: 0; z-index: 1; pointer-events: none;
          background: repeating-linear-gradient(0deg, transparent, transparent 2px,
            rgba(0,4,20,0.13) 2px, rgba(0,4,20,0.13) 4px);
        }

        .grain {
          position: fixed; inset: 0; z-index: 1; pointer-events: none; opacity: 0.024;
          background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 160px;
        }

        /* ── NAV ── */
        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 100;
          display: flex; align-items: center; justify-content: space-between;
          padding: 18px 52px;
          background: rgba(0,0,12,0.82);
          backdrop-filter: blur(28px) saturate(1.4);
          border-bottom: 1px solid var(--bd);
        }
        .nav-logo {
          font-family: 'Orbitron', monospace; font-size: 1.05rem; font-weight: 800;
          letter-spacing: 3px; color: var(--wh); cursor: default; opacity: 0;
        }
        .nav-links { display: flex; gap: 26px; }
        .nav-link {
          font-family: 'DM Mono', monospace; font-size: 0.7rem; letter-spacing: 2px;
          text-transform: uppercase; color: var(--mu); text-decoration: none;
          transition: color 0.2s; opacity: 0;
        }
        .nav-link:hover { color: var(--wh); }
        .nav-cta {
          font-family: 'Rajdhani', sans-serif; font-size: 0.78rem; letter-spacing: 2px;
          text-transform: uppercase; background: transparent;
          border: 1px solid rgba(80,150,255,0.35); color: var(--blL);
          padding: 8px 20px; border-radius: 8px; cursor: pointer;
          transition: all 0.22s; opacity: 0;
        }
        .nav-cta:hover { background: rgba(30,80,200,0.28); box-shadow: 0 0 22px rgba(56,189,248,0.35); }

        /* ── HERO ── */
        .hero {
          position: relative; z-index: 5;
          min-height: 100vh;
          display: flex; flex-direction: column;
          align-items: flex-start; justify-content: center;
          padding: 110px 8vw 100px 10vw;
          overflow: hidden;
        }

        /* ── VERTICAL ACCENT ── */
        .v-accent {
          position: absolute; left: 4.5vw; top: 50%;
          transform: translateY(-50%);
          display: flex; flex-direction: column; align-items: center;
          gap: 0; opacity: 0;
        }
        .v-accent::before {
          content: ''; width: 1px; height: 80px;
          background: linear-gradient(to bottom, transparent, rgba(56,189,248,0.45));
          display: block; margin-bottom: 12px;
        }
        .v-accent::after {
          content: ''; width: 1px; height: 80px;
          background: linear-gradient(to bottom, rgba(56,189,248,0.45), transparent);
          display: block; margin-top: 12px;
        }
        .v-accent-text {
          font-family: 'DM Mono', monospace; font-size: 0.58rem;
          letter-spacing: 3px; text-transform: lowercase;
          color: rgba(100,160,255,0.40);
          writing-mode: vertical-rl; text-orientation: mixed;
          transform: rotate(180deg);
        }

        /* ── EYEBROW ── */
        .hero-eyebrow {
          display: flex; align-items: center; gap: 10px;
          margin-bottom: 32px; opacity: 0;
        }
        .eyebrow-text {
          font-family: 'DM Mono', monospace; font-size: 0.68rem;
          letter-spacing: 3px; text-transform: uppercase;
          color: rgba(130,175,255,0.50);
        }
        .eyebrow-text--accent { color: var(--blL); }
        .eyebrow-sep { color: rgba(80,120,200,0.30); font-size: 0.65rem; }

        /* ── TITLE ── */
        .hero-title-wrap { position: relative; width: 100%; margin-bottom: 32px; }
        .hero-title { display: flex; flex-direction: column; gap: 0; line-height: 0.88; }
        .hero-title-row { display: flex; align-items: center; opacity: 0; }

        .t-first {
          font-family: 'Orbitron', monospace;
          font-size: clamp(4rem, 10vw, 9.5rem);
          font-weight: 800; letter-spacing: -2px; color: var(--wh);
          text-shadow: 0 0 60px rgba(255,255,255,0.10);
        }

        /* Folio box — glass treatment on last name only */
        .folio-box {
          position: relative; display: inline-flex; align-items: center;
          padding: 8px 36px 8px 30px; border-radius: 18px;
          background: linear-gradient(160deg,
            rgba(30,70,200,0.55) 0%, rgba(10,40,140,0.70) 40%, rgba(5,25,100,0.80) 100%);
          border: 1.5px solid rgba(100,170,255,0.50);
          box-shadow:
            inset 0 1px 0 rgba(160,220,255,0.22),
            inset 0 -1px 0 rgba(10,40,160,0.35),
            0 0 50px rgba(56,189,248,0.26),
            0 0 120px rgba(59,130,246,0.09);
          overflow: hidden;
        }
        .folio-box__shine {
          position: absolute; inset: 0; pointer-events: none; z-index: 2;
          background: linear-gradient(108deg, transparent 20%, rgba(180,225,255,0.12) 48%, transparent 76%);
          animation: shim 3.5s infinite;
        }
        @keyframes shim { 0%{transform:translateX(-130%)} 100%{transform:translateX(190%)} }
        .folio-box::after {
          content: ''; position: absolute; inset: 0; z-index: 3; pointer-events: none;
          background: linear-gradient(180deg,
            rgba(220,240,255,0.00) 0%, rgba(100,180,255,0.16) 40%,
            rgba(30,100,255,0.28) 75%, rgba(10,50,200,0.36) 100%);
          mix-blend-mode: screen;
        }
        .t-last {
          font-family: 'Orbitron', monospace;
          font-size: clamp(4rem, 10vw, 9.5rem);
          font-weight: 800; letter-spacing: -2px; color: #e8f3ff;
          position: relative; z-index: 4;
          text-shadow:
            0 0 40px rgba(56,189,248,0.9),
            0 0 80px rgba(59,130,246,0.5),
            0 2px 0 rgba(0,30,120,0.6);
          display: block;
        }

        /* Year note — margin annotation, bottom-right */
        .hero-year-note {
          position: absolute; right: 0; bottom: -8px;
          display: flex; flex-direction: column; align-items: flex-end;
          gap: 2px; opacity: 0;
        }
        .yn-label {
          font-family: 'DM Mono', monospace; font-size: 0.52rem;
          letter-spacing: 3px; text-transform: uppercase;
          color: rgba(100,140,220,0.38);
        }
        .yn-value {
          font-family: 'DM Mono', monospace; font-size: 0.72rem;
          letter-spacing: 2px; color: rgba(130,175,255,0.46);
        }

        /* ── ROLE LINE ── */
        .hero-role-line {
          display: flex; align-items: center; gap: 0; flex-wrap: wrap;
          margin-bottom: 40px; opacity: 0; row-gap: 8px;
        }
        .role {
          font-family: 'DM Mono', monospace;
          font-size: clamp(0.65rem, 1.1vw, 0.82rem);
          letter-spacing: 2px; text-transform: uppercase;
        }
        .role--muted { color: rgba(100,140,200,0.38); }
        .role--accent {
          color: var(--blL);
          font-size: clamp(0.72rem, 1.3vw, 0.92rem);
          letter-spacing: 2.5px;
          text-shadow: 0 0 20px rgba(56,189,248,0.5);
        }
        .role--last {
          font-family: 'Rajdhani', sans-serif;
          font-size: clamp(0.7rem, 1.1vw, 0.84rem);
          letter-spacing: 1.5px; font-style: italic;
          color: rgba(100,140,200,0.32);
        }
        .role-dot {
          width: 3px; height: 3px; border-radius: 50%;
          background: rgba(80,120,180,0.28);
          margin: 0 12px; flex-shrink: 0;
        }
        .role-sep {
          font-family: 'Rajdhani', sans-serif;
          color: rgba(80,120,180,0.28);
          margin: 0 10px 0 8px; font-size: 1rem;
        }

        /* ── CTAs ── */
        .hero-ctas {
          display: flex; align-items: center; gap: 24px;
          flex-wrap: wrap; margin-bottom: 56px;
        }
        .btn-primary {
          font-family: 'Rajdhani', sans-serif; font-size: 0.82rem; letter-spacing: 2px;
          text-transform: uppercase;
          background: linear-gradient(135deg, #1d4ed8, #3b82f6 60%, #38bdf8);
          border: 1px solid rgba(100,180,255,0.42); color: #fff;
          padding: 13px 32px; border-radius: 10px; cursor: pointer;
          box-shadow: 0 0 32px rgba(59,130,246,0.45), inset 0 1px 0 rgba(255,255,255,0.14);
          transition: all 0.25s;
          text-decoration: none; display: inline-flex; align-items: center;
        }
        .btn-primary:hover {
          box-shadow: 0 0 55px rgba(56,189,248,0.75), inset 0 1px 0 rgba(255,255,255,0.2);
          transform: translateY(-2px);
        }
        .btn-ghost {
          font-family: 'DM Mono', monospace; font-size: 0.68rem; letter-spacing: 2px;
          text-transform: uppercase; background: transparent; border: none;
          color: rgba(100,150,220,0.52); cursor: pointer; padding: 0;
          text-decoration: none;
          border-bottom: 1px solid rgba(60,100,180,0.22);
          padding-bottom: 2px;
          transition: color 0.2s, border-color 0.2s;
          display: inline-flex; align-items: center;
        }
        .btn-ghost:hover { color: var(--blL); border-color: var(--blL); }

        /* ── CURRENTLY STRIP ── */
        .currently-strip {
          display: flex; align-items: center; gap: 14px;
          flex-wrap: wrap; row-gap: 6px; opacity: 0;
        }
        .cs-label {
          font-family: 'DM Mono', monospace; font-size: 0.58rem;
          letter-spacing: 3px; text-transform: uppercase;
          color: rgba(56,189,248,0.52);
          padding: 4px 10px;
          border: 1px solid rgba(56,189,248,0.18);
          border-radius: 4px; flex-shrink: 0;
        }
        .cs-items {
          font-family: 'DM Mono', monospace; font-size: 0.62rem;
          letter-spacing: 1.5px; text-transform: lowercase;
          color: rgba(130,170,230,0.42);
          display: flex; align-items: center; flex-wrap: wrap;
          gap: 10px; row-gap: 6px;
        }
        .cs-div {
          width: 1px; height: 10px;
          background: rgba(80,120,200,0.22); flex-shrink: 0;
        }

       /* ══ TICKER CAROUSEL ══ */

.ticker-wrap {
  position: relative;
  z-index: 5;
  border-top: 1px solid rgba(59,130,246,0.12);
  overflow: hidden;
  padding: 0;
  background: rgba(0,2,18,0.6);
  opacity: 0;
}

.ticker-wrap::before,
.ticker-wrap::after {
  content: '';
  position: absolute;
  top: 0;
  bottom: 0;
  width: 120px;
  z-index: 10;
  pointer-events: none;
}

.ticker-wrap::before {
  left: 0;
  background:
  linear-gradient(
    to right,
    rgba(0,2,18,1),
    transparent
  );
}

.ticker-wrap::after {
  right: 0;
  background:
  linear-gradient(
    to left,
    rgba(0,2,18,1),
    transparent
  );
}

.ticker-row {
  overflow: hidden;
  padding: 12px 0;
}

.ticker-track {

  display:flex;

  white-space:nowrap;

  width:max-content;

  animation:ticker 38s linear infinite;
}

.ticker-track:hover {

  animation-play-state:paused;
}

@keyframes ticker {

  from {

    transform:translateX(0);

  }

  to {

    transform:translateX(-33%);

  }

}

.tick-chip {

  display:inline-flex;

  align-items:center;

  gap:10px;

  padding:6px 24px;

  font-family:'Orbitron', monospace;

  font-size:.65rem;

  letter-spacing:2px;

  text-transform:uppercase;

  color:var(--mu);

  flex-shrink:0;

  transition:.2s;
}

.tick-chip:hover {

  color:var(--a, var(--blL));

}

.tick-label {

  color:inherit;

}

.tick-div {

  color:rgba(59,130,246,.25);

  font-size:.55rem;

  margin-left:8px;

}
        /* ── RESPONSIVE ── */
        @media(max-width: 700px) {
          .nav { padding: 14px 22px; }
          .nav-links { display: none; }
          .hero { padding: 90px 6vw 80px 9vw; }
          .t-first, .t-last { font-size: clamp(3rem, 14vw, 5rem) !important; }
          .hero-year-note { display: none; }
          .v-accent { display: none; }
        }
        @media(max-width: 500px) {
          .role--last, .role-sep { display: none; }
        }
      `}</style>
    </div>
  );
}