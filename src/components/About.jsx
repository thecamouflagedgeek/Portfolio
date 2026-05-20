import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import profilePic from "../assets/hazel.jpeg";
const TIMELINE = [
  {
    year: "2010 — 2020",
    era: "Early Years",
    title: "Curiosity Before Direction",
    body: "Spent most of my childhood questioning how things worked — gadgets, systems, websites, electronics, even stage setups during school events. I was always drawn towards creativity, astronomy, public speaking, and technology long before I knew those interests could actually become a career path.",
    accent: "#f472b6",
    icon: "◈",
    side: "left",
  },

  {
    year: "2020 — 2021",
    era: "School",
    title: "The Shift Towards Engineering",
    body: "Started taking technology more seriously during high school. Explored programming fundamentals, digital tools, design platforms, and analytical problem-solving while preparing for engineering entrance exams. Around this time, I also became deeply involved in communication, presentations, and public speaking.",
    accent: "#a78bfa",
    icon: "△",
    side: "right",
  },

  {
    year: "2022",
    era: "CRCE — Year 1",
    title: "Entering ECS at CRCE",
    body: "Joined Fr. Conceição Rodrigues College of Engineering as an Electronics and Communication Systems student. Stepped into a completely new environment and quickly became involved in technical communities, events, creative teams, and interdisciplinary activities instead of limiting myself to just academics.",
    accent: "#60a5fa",
    icon: "▣",
    side: "left",
  },

  {
    year: "2022 — Present",
    era: "College Life",
    title: "Building Beyond the Classroom",
    body: "Worked on projects across software, AI, IoT, embedded systems, and frontend development while simultaneously participating in hackathons, technical competitions, innovation programs, and collaborative communities. College became less about grades and more about building real capability.",
    accent: "#38bdf8",
    icon: "✦",
    side: "right",
  },

  {
    year: "Jun 2023 — Jul 2023",
    era: "Internship",
    title: "Learnyard",
    subtitle: "Digital Marketing Intern",
    body: "Worked on branding, outreach strategy, audience engagement, and communication-focused execution. This phase taught me how storytelling, psychology, and presentation directly influence how products and ideas are perceived.",
    accent: "#34d399",
    icon: "◌",
    side: "left",
  },

  {
    year: "2023",
    era: "Projects & Exploration",
    title: "Turning Ideas Into Systems",
    body: "Started building more serious technical projects involving full-stack development, APIs, system design, AI-based workflows, and frontend architecture. This was also the phase where I realized I genuinely enjoy designing how entire systems function together — not just writing isolated code.",
    accent: "#818cf8",
    icon: "◆",
    side: "right",
  },

  {
    year: "Jan 2024 — Mar 2024",
    era: "Leadership & Creativity",
    title: "Praadhva",
    subtitle: "Sr. Content Writing & Social Media Manager",
    body: "Handled communication strategy, content direction, branding, and platform management while balancing technical academics simultaneously. Learned how strong communication can shape identity, visibility, and impact just as much as technical execution.",
    accent: "#fb7185",
    icon: "▤",
    side: "left",
  },

  {
    year: "2024 — Present",
    era: "Hackathons & Innovation",
    title: "Learning Through Pressure",
    body: "Actively participated in hackathons, innovation challenges, technical competitions, and collaborative problem-solving environments. Worked on ideas involving AI, anomaly detection, sanitation technology, IoT systems, social-impact engineering, and intelligent platforms designed around real-world problems.",
    accent: "#fbbf24",
    icon: "⟡",
    side: "right",
  },

  {
    year: "2025",
    era: "Industry Experience",
    title: "Hirenotch Consultancy Services",
    subtitle: "Web Development & Design Intern",
    body: "Worked on frontend systems, deployment workflows, responsive interfaces, UI/UX improvements, and practical implementation pipelines while learning how real client-facing development differs from classroom projects.",
    accent: "#38bdf8",
    icon: "▢",
    side: "left",
  },

  {
    year: "2025 — Present",
    era: "Research & Growth",
    title: "Chanakya Program • TIH IIT Bombay",
    subtitle: "Research & Innovation Ecosystem",
    body: "Currently exploring research-driven innovation, advanced technical problem-solving, AI-integrated systems, and interdisciplinary engineering while working in a high-impact ecosystem focused on practical technological advancement and scalable thinking.",
    accent: "#22c55e",
    icon: "◉",
    side: "right",
  },

  {
    year: "Now",
    era: "Current Mindset",
    title: "Still Building",
    body: "Right now, I'm focused on becoming stronger across software, embedded systems, AI-driven technologies, communication, and product thinking — while continuing to build projects that feel meaningful, ambitious, and technically real. Still learning. Still experimenting. Still shipping.",
    accent: "#38bdf8",
    icon: "→",
    side: "left",
  },
];

const SKILLS = [
    {
  cat: "AI & Data",
  color: "#38bdf8",
  tags: [
    "TensorFlow",
    "Computer Vision",
    "Anomaly Detection",
    "CNNs",
    "ML Pipelines",
    "Data Analysis",
  ],
},{
  cat: "Backend & Systems",
  color: "#818cf8",
  tags: [
    "Flask",
    "Spring Boot",
    "REST APIs",
    "Node.js",
    "SQL",
    "MongoDB",
    "Git",
    "Docker",
  ],
},{
  cat: "Electronics",
  color: "#34d399",
  tags: [
    "Embedded C",
    "ESP32",
    "Arduino",
    "Sensors",
    "IoT Systems",
    "Circuit Design",
  ],
},
  {
  cat: "Creative & Product",
  color: "#f472b6",
  tags: [
    "Figma",
    "Canva",
    "UI/UX",
    "Presentation Design",
    "Public Speaking",
    "Content Strategy",
  ],
},
];

const NUMBERS = [
  {
    val: "10+",
    label: "Projects Built",
    sub: "from AI systems to full-stack apps",
    accent: "#38bdf8"
  },
  {
    val: "4+",
    label: "Hackathons & Competitions",
    sub: "including national-level participation",
    accent: "#818cf8"
  },
  {
    val: "3",
    label: "Domains Explored",
    sub: "software, AI, electronics",
    accent: "#34d399"
  },
  {
    val: "∞",
    label: "Ideas in Notes App",
    sub: "most started at 1am",
    accent: "#f472b6"
  },
];

/* ════════════════ UTILITY SHAPES (shared visual language) ════════════════ */

const Star4 = ({ sz = 56, c = "#fff", style = {} }) => (
  <svg width={sz} height={sz} viewBox="0 0 60 60" style={style}>
    <defs>
      <radialGradient id={`sg-${c.replace("#","")}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff" stopOpacity="0.95" />
        <stop offset="100%" stopColor={c} stopOpacity="0.55" />
      </radialGradient>
    </defs>
    <path d="M30 2 L33.5 26.5 L58 30 L33.5 33.5 L30 58 L26.5 33.5 L2 30 L26.5 26.5 Z"
      fill={`url(#sg-${c.replace("#","")})`}
      style={{ filter: `drop-shadow(0 0 12px ${c}cc) drop-shadow(0 0 4px ${c})` }}
    />
  </svg>
);

const Checker = ({ sz = 40, c = "#fff", opacity = 0.85, style = {} }) => (
  <svg width={sz} height={sz} viewBox="0 0 40 40" style={style}>
    {[0,1,2,3].flatMap(r => [0,1,2,3].map(col =>
      (r + col) % 2 === 0
        ? <rect key={`${r}-${col}`} x={col*10} y={r*10} width={10} height={10} fill={c} opacity={opacity} />
        : null
    ))}
  </svg>
);

const HLines = ({ style = {}, w = 90 }) => (
  <div style={{ ...style }}>
    {[1, 0.82, 0.65, 0.5, 0.35, 0.2].map((op, i) => (
      <div key={i} style={{
        height: 2, borderRadius: 2, marginBottom: 4,
        background: "linear-gradient(to right, #3b82f6, #38bdf8)",
        width: `${w - i * 14}px`, opacity: op,
      }} />
    ))}
  </div>
);

const WSq = ({ sz = 16, style = {} }) =>
  <div style={{ width: sz, height: sz, background: "rgba(255,255,255,0.9)", borderRadius: 2, ...style }} />;

const BSq = ({ sz = 12, c = "#38bdf8", style = {} }) =>
  <div style={{ width: sz, height: sz, background: c, borderRadius: 2, ...style }} />;

/* ════════════════ PFP DISPLAY ════════════════ */
function PFPUpload() {
  const [scanPos, setScanPos] = useState(15);

  /* animated scan line */
  useEffect(() => {
    let pos = 15, dir = 1, raf;

    const tick = () => {
      pos += dir * 0.4;

      if (pos >= 85) dir = -1;
      if (pos <= 15) dir = 1;

      setScanPos(pos);
      raf = requestAnimationFrame(tick);
    };

    tick();

    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <div className="pfp pfp--loaded">
      
      {/* actual profile image */}
      <img src={profilePic} alt="Profile" className="pfp__img" />

      {/* scan line overlay */}
      <div
        className="pfp__scanline"
        style={{ top: `${scanPos}%` }}
      />

      {/* grid overlay */}
      <div className="pfp__grid" />

      {/* Permanent overlay elements */}
      <div className="pfp__border-glow" />

      <span className="pfp__badge pfp__badge--tl">
        [ PS ]
      </span>

      <span className="pfp__badge pfp__badge--br">
        2025 ✦
      </span>
    </div>
  );
}

/* ════════════════ STARS ════════════════ */
function Stars() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    let raf;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    resize(); addEventListener("resize", resize);
    const pts = Array.from({ length: 340 }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.4 + 0.1,
      o: Math.random() * 0.6 + 0.1,
      ph: Math.random() * Math.PI * 2,
      sp: 0.004 + Math.random() * 0.013,
    }));
    const bright = Array.from({ length: 6 }, () => ({
      x: Math.random() * innerWidth, y: Math.random() * innerHeight,
      r: 2.2 + Math.random() * 1.4, o: 0.85,
      ph: Math.random() * Math.PI * 2, sp: 0.003 + Math.random() * 0.006,
    }));
    let t = 0;
    const draw = () => {
      ctx.clearRect(0, 0, cv.width, cv.height);
      [...pts, ...bright].forEach(s => {
        const alpha = s.o * (0.4 + 0.6 * Math.sin(t * s.sp + s.ph));
        ctx.shadowBlur = s.r > 1.8 ? 10 : 0;
        ctx.shadowColor = "rgba(155,210,255,0.8)";
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,225,255,${alpha})`; ctx.fill();
      });
      ctx.shadowBlur = 0; t++; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); };
  }, []);
  return <canvas ref={ref} style={{ position:"fixed", inset:0, zIndex:0, pointerEvents:"none" }} />;
}

/* ════════════════ SCAN SWEEP ════════════════ */
function Sweep() {
  const [y, setY] = useState(-80);
  useEffect(() => {
    let p = -80, raf;
    const go = () => { p = (p + 0.5) % (innerHeight + 120); setY(p); raf = requestAnimationFrame(go); };
    go(); return () => cancelAnimationFrame(raf);
  }, []);
  return <div style={{
    position:"fixed", left:0, top:y, width:"100%", height:80, zIndex:2, pointerEvents:"none",
    background:"linear-gradient(to bottom,transparent,rgba(56,189,248,0.04),rgba(56,189,248,0.09),rgba(56,189,248,0.04),transparent)",
  }}/>;
}

/* ════════════════ TIMELINE CARD ════════════════ */
function TLCard({ item, idx }) {
  const ref = useRef(null);
  const [vis, setVis] = useState(false);
  const isLeft = item.side === "left";

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVis(true); obs.disconnect(); } },
      { threshold: 0.2 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`tl-row ${isLeft ? "tl-row--l" : "tl-row--r"} ${vis ? "tl-row--vis" : ""}`}
      style={{ "--ta": item.accent, "--di": `${idx * 0.07}s` }}
    >
      {/* Spacer for opposite side */}
      <div className="tl-spacer" />

      {/* Spine node */}
      <div className="tl-node">
        <div className="tl-node__pulse" />
        <div className="tl-node__core" />
      </div>

      {/* Card */}
      <div className="tl-card">
        {/* 3-D depth illusion */}
        <div className="tl-card__depth-r" />
        <div className="tl-card__depth-b" />

        <div className="tl-card__head">
          <span className="tl-icon">{item.icon}</span>
          <div>
            <span className="tl-year">{item.year}</span>
            <span className="tl-era">{item.era}</span>
          </div>
        </div>
        <h3 className="tl-title">{item.title}</h3>
        <p className="tl-body">{item.body}</p>

        {/* Hover glow */}
        <div className="tl-card__glow" />
        {/* Scan texture */}
        <div className="tl-card__scan" />
      </div>
    </div>
  );
}

/* ════════════════ MAIN ════════════════ */
export default function About() {
  const [skillTab, setSkillTab] = useState(0);
  const [glitching, setGlitching] = useState(false);

  /* Glitch effect on name every few seconds */
  useEffect(() => {
    const id = setInterval(() => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 600);
    }, 5000);
    return () => clearInterval(id);
  }, []);

  /* Load anime.js */
  useEffect(() => {
    const scr = document.createElement("script");
    scr.src = "https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js";
    scr.onload = () => {
      const a = window.anime;

      /* Nav */
      a({ targets: ".ni", opacity:[0,1], translateY:[-12,0],
          delay: a.stagger(40,{start:40}), duration:400, easing:"easeOutQuad" });

      /* Hero left column */
      a({ targets: ".h-badge", opacity:[0,1], translateX:[-28,0], delay:160, duration:550, easing:"easeOutExpo" });
      a({ targets: ".h-name",  opacity:[0,1], translateY:[50,0],  delay:240, duration:700, easing:"easeOutExpo" });
      a({ targets: ".h-roles", opacity:[0,1], translateY:[24,0],  delay:420, duration:550, easing:"easeOutExpo" });
      a({ targets: ".h-bio",   opacity:[0,1], translateY:[20,0],  delay:a.stagger(80,{start:560}), duration:580, easing:"easeOutExpo" });
      a({ targets: ".h-stat",  opacity:[0,1], scale:[0.82,1],     delay:a.stagger(60,{start:800}), duration:500, easing:"easeOutBack" });

      /* PFP */
      a({ targets: ".pfp-wrap", opacity:[0,1], scale:[0.88,1], delay:300, duration:750, easing:"easeOutExpo" });

      /* Floating shapes */
      a({ targets: ".fsh", opacity:[0,1], scale:[0.1,1],
          delay: a.stagger(45,{start:80}), duration:480, easing:"easeOutBack" });

      /* Continuous floats */
      document.querySelectorAll(".fsh").forEach((el,i) => {
        a({ targets:el, translateY:[0, -(10+i%5*5), 0], rotate:[0, i%2?9:-9, 0],
            loop:true, direction:"alternate", duration:2600+i*320, easing:"easeInOutSine", delay:i*110 });
      });
    };
    document.head.appendChild(scr);
  }, []);

  return (
    <div className="pg">
      <Stars />
      <Sweep />
      <div className="slines" />
      <div className="grain" />

      {/* ── FLOATING SHAPES ── */}
      <div className="fsh" style={{position:"fixed",top:52,left:62,zIndex:6,opacity:0}}><WSq sz={46}/></div>
      <div className="fsh" style={{position:"fixed",top:108,left:118,zIndex:6,opacity:0}}><WSq sz={15}/></div>
      <div className="fsh" style={{position:"fixed",top:206,left:42,zIndex:6,opacity:0}}><Star4 sz={58} c="#3b82f6"/></div>
      <div className="fsh" style={{position:"fixed",top:192,left:210,zIndex:6,opacity:0}}>
        <div style={{width:24,height:24,borderRadius:"50%",border:"1.5px solid rgba(140,195,255,0.45)"}}/>
      </div>
      <div className="fsh" style={{position:"fixed",top:46,right:148,zIndex:6,opacity:0}}><WSq sz={28}/></div>
      <div className="fsh" style={{position:"fixed",top:34,right:88,zIndex:6,opacity:0}}><WSq sz={15}/></div>
      <div className="fsh" style={{position:"fixed",top:130,right:74,zIndex:6,opacity:0}}><Star4 sz={64} c="#c8e0ff"/></div>
      <div className="fsh" style={{position:"fixed",top:"43%",right:52,zIndex:6,opacity:0}}>
        <svg width="30" height="36" viewBox="0 0 26 32">
          <polygon points="0,0 12,28 15,18 26,15" fill="#38bdf8" style={{filter:"drop-shadow(0 0 8px #38bdf8)"}}/>
        </svg>
      </div>
      <div className="fsh" style={{position:"fixed",bottom:180,left:42,zIndex:6,opacity:0}}><HLines w={88}/></div>
      <div className="fsh" style={{position:"fixed",bottom:162,left:42,zIndex:6,opacity:0}}><BSq sz={15} c="#3b82f6"/></div>
      <div className="fsh" style={{position:"fixed",bottom:74,right:52,zIndex:6,opacity:0}}><Checker sz={48}/></div>
      <div className="fsh" style={{position:"fixed",top:"37%",left:26,zIndex:6,opacity:0}}><BSq sz={8} c="#38bdf8"/></div>
      <div className="fsh" style={{position:"fixed",top:"25%",right:180,zIndex:6,opacity:0}}><WSq sz={7}/></div>

      {/* ── NAV ── */}
      <nav className="nav">
              <span className="ni nav-logo">PS<span style={{color:"#38bdf8"}}>.</span></span>
              <div className="nav-links">
                 <Link to="/about" className="nav-link">About</Link>
                 <Link to="/skills" className="nav-link">Skills</Link>
                 <Link to="/experience" className="nav-link">Experience</Link>
                 <Link to="/projects" className="nav-link">Projects</Link>
                 <Link to="/contact" className="nav-link">Contact</Link>
              </div>
              <button className="ni nav-cta">Hire Me ↗</button>
            </nav>

      {/* ══════════════════════════════
          HERO: name + pfp side by side
      ══════════════════════════════ */}
      <section className="hero">

        {/* LEFT: Identity */}
        <div className="hero-left">

          <div className="h-badge" style={{opacity:0}}>
            <WSq sz={10} style={{marginRight:9,flexShrink:0}}/>
            <div className="glass-tag">
              <div className="glass-shimmer"/>
              <span>About Me / 2025</span>
              <BSq sz={8} c="#38bdf8" style={{marginLeft:9,flexShrink:0}}/>
            </div>
          </div>

          <div className="h-roles" style={{opacity:0}}>
            {[
              [
  {txt:"Full Stack Dev", c:"#38bdf8"},
  {txt:"AI Builder", c:"#818cf8"},
  {txt:"Hackathon Finalist", c:"#34d399"},
  {txt:"Systems Thinker", c:"#f472b6"},
]
            ].map(r => (
              <span key={r.txt} className="role-pill" style={{"--rc":r.c}}>
                <span className="role-pip"/>
                {r.txt}
              </span>
            ))}
          </div>

          <p className="h-bio" style={{opacity:0}}>
            I build across the line where software, electronics, and design collide.Most of my ideas start with one question:“What real problem can this solve?”
          </p>
          <p className="h-bio" style={{opacity:0}}>
             From AI-based defect detection systems and credit-risk intelligence platforms
  to IoT healthcare concepts and full-stack web applications, I love building systems that feel ambitious, practical, and slightly insane.
          </p>
          <p className="h-bio" style={{opacity:0}}>I’m currently exploring embedded systems, machine learning, backend engineering,
  and intelligent product design while surviving hackathons, internships,
  debugging sessions at 2am, and way too many open Chrome tabs.
          </p>

          {/* Quick stats */}
          <div className="h-stats">
            {NUMBERS.map((n, i) => (
              <div key={i} className="h-stat" style={{"--sc":n.accent, opacity:0}}>
                <span className="h-stat__val">{n.val}</span>
                <span className="h-stat__label">{n.label}</span>
                <span className="h-stat__sub">{n.sub}</span>
                <div className="h-stat__glow"/>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: Photo */}
        <div className="pfp-wrap" style={{opacity:0}}>
          <PFPUpload/>
          {/* Floating accents around pfp */}
          <Star4 sz={28} c="#38bdf8" style={{position:"absolute",top:-16,right:-16,zIndex:10}}/>
          <Star4 sz={18} c="#f472b6" style={{position:"absolute",bottom:44,left:-20,zIndex:10}}/>
          <Checker sz={28} c="#3b82f6" style={{position:"absolute",bottom:-14,right:24,zIndex:10}}/>
          <div style={{position:"absolute",top:"50%",left:-28,transform:"translateY(-50%)",
            width:22,height:1.5,background:"linear-gradient(to right,#3b82f6,#38bdf8)",zIndex:10}}/>
          <div style={{position:"absolute",top:"50%",right:-28,transform:"translateY(-50%)",
            width:22,height:1.5,background:"linear-gradient(to left,#3b82f6,#38bdf8)",zIndex:10}}/>
        </div>
      </section>

      {/* ══════════════════════════════
          TIMELINE
      ══════════════════════════════ */}
      <section className="tl-section">
        <div className="sec-head">
          <div className="glass-tag sec-tag">
            <div className="glass-shimmer"/>
            <span>The Journey</span>
          </div>
          <p className="sec-sub">Not a career ladder. A constellation of defining moments.</p>
        </div>

        <div className="tl-wrap">
          {/* Spine */}
          <div className="tl-spine"/>

          {TIMELINE.map((item, i) => (
            <TLCard key={item.year + i} item={item} idx={i}/>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════
          SKILLS
      ══════════════════════════════ */}
      <section className="skills-sec">
        <div className="sec-head">
          <div className="glass-tag sec-tag">
            <div className="glass-shimmer"/>
            <span>What I Reach For</span>
          </div>
          <p className="sec-sub">Tools, tech, and things I actually know — not just listed for SEO.</p>
        </div>

        <div className="skill-layout">
          {/* Tab buttons */}
          <div className="skill-tabs">
            {SKILLS.map((s, i) => (
              <button key={s.cat}
                className={`skill-tab ${skillTab===i?"skill-tab--on":""}`}
                style={{"--tc": s.color}}
                onClick={() => setSkillTab(i)}>
                <span className="skill-tab__pip"/>
                {s.cat}
              </button>
            ))}
          </div>

          {/* Tags */}
          <div className="skill-cloud">
            {SKILLS[skillTab].tags.map((tag, i) => (
              <span key={tag} className="skill-chip"
                style={{"--tc": SKILLS[skillTab].color, animationDelay:`${i*55}ms`}}>
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════
          RAW QUOTE
      ══════════════════════════════ */}
      <section className="quote-sec">
        <div className="quote-box">
          <div className="quote-mark">"</div>
          <blockquote className="quote-text">
            <blockquote className="quote-text">
  I don’t want to just write code.
  I want to build systems that people actually use,
  remember, and depend on.
</blockquote>
          </blockquote>
          <p className="quote-attr">— something I'm working every day to earn</p>

          {/* Decorative corners on quote box */}
          {["tl","tr","bl","br"].map(c => (
            <div key={c} className={`q-corner q-corner--${c}`}/>
          ))}
          <Star4 sz={38} c="#3b82f6" style={{position:"absolute",top:-18,right:60}}/>
          <Checker sz={32} c="#38bdf8" style={{position:"absolute",bottom:-14,left:80}}/>
        </div>
      </section>

      {/* ══════════════════════════════
          CTA
      ══════════════════════════════ */}
      <section className="cta-sec">
        <p className="cta-eye">Convinced? Curious? Both are fine starting points.</p>
        <h2 className="cta-h">
          Let's build<br/>
          <span className="cta-blue">something real.</span>
        </h2>
        <div className="cta-row">
          <button className="btn-p">Get In Touch ↗</button>
          <a href="#" className="txt-lnk">LinkedIn</a>
          <a href="#" className="txt-lnk">GitHub</a>
          <a href="#" className="txt-lnk">Resume ↓</a>
        </div>
      </section>

      {/* ══ TICKER ══ */}
      <div className="ticker">
        <div className="ticker-t">
          {[...Array(3)].flatMap(() =>
            ["Engineer","Developer","Anchor","Speaker","CRCE","Learner","Creator","Builder"].flatMap(w => [
              <span className="tick-w">{w}</span>,
              <span className="tick-sep">✦</span>,
            ])
          )}
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer className="footer">
        <div>
          <HLines style={{marginBottom:6}}/>
          <span className="f-copy">© 2025 · Hazel Sequeira · Built to be remembered</span>
        </div>
        <span className="f-name">About<span className="f-yr"> · PS</span></span>
        <Checker sz={40} c="#3b82f6"/>
      </footer>

      {/* ══════════════════════════════
          STYLES
      ══════════════════════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }

        :root {
          --bg:    #00000a;
          --bl:    #3b82f6;
          --blL:   #38bdf8;
          --wh:    #edf4ff;
          --mu:    rgba(145,185,255,0.44);
          --bd:    rgba(59,130,246,0.17);
          --gbr:   rgba(80,148,255,0.34);
        }

        .pg {
          font-family:'Rajdhani',sans-serif;
          background:var(--bg); color:var(--wh);
          min-height:100vh; overflow-x:hidden; cursor:crosshair;
        }

        .slines {
          position:fixed; inset:0; z-index:1; pointer-events:none;
          background:repeating-linear-gradient(0deg,transparent,transparent 2px,
            rgba(0,4,22,0.19) 2px,rgba(0,4,22,0.19) 4px);
        }
        .grain {
          position:fixed; inset:0; z-index:1; pointer-events:none; opacity:0.025;
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.88' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size:155px;
        }

        /* ── NAV ── */
        .nav {
          position:fixed; top:0; left:0; right:0; z-index:100;
          display:flex; align-items:center; justify-content:space-between;
          padding:18px 52px;
          background:rgba(0,0,12,0.82);
          backdrop-filter:blur(28px) saturate(1.4);
          border-bottom:1px solid var(--bd);
        }
        .nav-logo {
          font-family:'Orbitron',monospace; font-size:1.05rem; font-weight:800;
          letter-spacing:3px; color:var(--wh); text-decoration:none; opacity:0;
        }
        .nav-dot { color:#38bdf8; }
        .nav-links { display:flex; gap:26px; }
        .nav-a {
          font-family:'DM Mono',monospace; font-size:0.7rem; letter-spacing:2px;
          text-transform:uppercase; color:var(--mu); text-decoration:none;
          transition:color 0.2s; opacity:0;
        }
        .nav-a:hover  { color:var(--wh); }
        .nav-a--on    { color:var(--blL) !important; }
        .nav-cta {
          font-family:'Rajdhani',sans-serif; font-size:0.78rem; letter-spacing:2px;
          text-transform:uppercase; background:transparent;
          border:1px solid var(--gbr); color:var(--blL);
          padding:8px 20px; border-radius:8px; cursor:pointer;
          transition:all 0.22s; opacity:0;
        }
        .nav-cta:hover { background:rgba(28,78,200,0.28); box-shadow:0 0 22px rgba(56,189,248,0.35); }

        /* ── GLASS TAG ── */
        .glass-tag {
          position:relative; overflow:hidden; display:inline-flex; align-items:center;
          padding:8px 18px; border-radius:10px;
          background:linear-gradient(135deg,rgba(16,52,168,0.42),rgba(5,18,78,0.68));
          border:1px solid rgba(78,148,255,0.38);
          backdrop-filter:blur(18px);
          font-family:'DM Mono',monospace; font-size:0.7rem;
          letter-spacing:2px; text-transform:uppercase;
          color:rgba(158,210,255,0.86);
          box-shadow:inset 0 1px 0 rgba(160,210,255,0.14), 0 6px 28px rgba(0,18,98,0.44);
        }
        .glass-shimmer {
          position:absolute; inset:0; pointer-events:none;
          background:linear-gradient(108deg,transparent 28%,rgba(148,204,255,0.10) 50%,transparent 72%);
          animation:shim 4.2s infinite;
        }
        @keyframes shim { 0%{transform:translateX(-130%)} 100%{transform:translateX(190%)} }

        /* ── SEC HEADER ── */
        .sec-tag { margin-right:0; }
        .sec-head { display:flex; align-items:center; gap:20px; margin-bottom:52px; flex-wrap:wrap; }
        .sec-sub {
          font-family:'Rajdhani',sans-serif; font-size:0.82rem;
          letter-spacing:2px; text-transform:uppercase; color:var(--mu);
        }

        /* ═══════════════════════════
           HERO
        ═══════════════════════════ */
        .hero {
          position:relative; z-index:5;
          min-height:100vh;
          display:flex; align-items:center; justify-content:space-between;
          padding:112px 8vw 80px;
          gap:52px;
        }
        .hero-left { flex:1; max-width:560px; }

        .h-badge { display:flex; align-items:center; gap:0; margin-bottom:30px; }

        /* Name */
        .h-name {
          font-family:'Orbitron',monospace; font-weight:900;
          font-size:clamp(3rem,6.8vw,7rem); line-height:0.88;
          letter-spacing:-1px; color:var(--wh); margin-bottom:24px;
          position:relative;
        }
        .h-name__first { display:block; }
        .h-name__last {
          display:inline-block;
          background:linear-gradient(95deg,#38bdf8 0%,#818cf8 60%,#3b82f6 100%);
          -webkit-background-clip:text; background-clip:text;
          -webkit-text-fill-color:transparent;
          filter:drop-shadow(0 0 32px rgba(56,189,248,0.55));
        }

        /* Glitch on name */
        .h-name--glitch .h-name__last {
          animation:glitch 0.6s steps(2) forwards;
        }
        @keyframes glitch {
          0%   { transform:none; filter:drop-shadow(0 0 32px rgba(56,189,248,0.55)); }
          20%  { transform:translate(-3px,1px) skewX(-3deg); filter:drop-shadow(-3px 0 #f472b6) drop-shadow(3px 0 #38bdf8); }
          40%  { transform:translate(3px,-1px) skewX(3deg);  filter:drop-shadow(3px 0 #818cf8) drop-shadow(-3px 0 #38bdf8); }
          60%  { transform:translate(-2px,0) skewX(-1deg);   filter:drop-shadow(-2px 0 #38bdf8); }
          80%  { transform:translate(1px,1px); }
          100% { transform:none; filter:drop-shadow(0 0 32px rgba(56,189,248,0.55)); }
        }

        /* Role pills */
        .h-roles { display:flex; flex-wrap:wrap; gap:9px; margin-bottom:28px; }
        .role-pill {
          display:flex; align-items:center; gap:7px;
          font-family:'DM Mono',monospace; font-size:0.67rem;
          letter-spacing:2px; text-transform:uppercase;
          color:rgba(156,208,255,0.76);
          border:1px solid rgba(var(--rc-rgb,70,128,240),0.28);
          padding:6px 14px; border-radius:6px;
          background:rgba(8,24,85,0.45);
          border-color:color-mix(in srgb,var(--rc) 35%,rgba(70,128,240,0.3));
        }
        .role-pip {
          width:5px; height:5px; border-radius:50%;
          background:var(--rc); flex-shrink:0;
          box-shadow:0 0 6px var(--rc);
        }

        /* Bio paragraphs */
        .h-bio {
          font-family:'Rajdhani',sans-serif; font-size:1.0rem;
          line-height:1.9; color:rgba(172,208,255,0.70);
          margin-bottom:16px; max-width:490px;
        }
        .h-bio:last-of-type { margin-bottom:36px; }
        .h-bio strong { color:var(--blL); font-weight:600; }

        /* Quick stats row */
        .h-stats {
          display:grid; grid-template-columns:repeat(2,1fr); gap:10px;
          margin-top:8px;
        }
        .h-stat {
          position:relative; overflow:hidden;
          padding:16px 18px; border-radius:10px;
          background:linear-gradient(145deg,rgba(4,12,48,0.92),rgba(2,6,26,0.96));
          border:1px solid rgba(48,98,220,0.20);
          transition:border-color 0.3s, transform 0.25s;
        }
        .h-stat:hover { border-color:var(--sc); transform:translateY(-2px); }
        .h-stat__val {
          font-family:'Orbitron',monospace; font-size:1.6rem; font-weight:800;
          color:var(--sc); display:block; line-height:1; margin-bottom:4px;
          text-shadow:0 0 22px color-mix(in srgb,var(--sc) 60%,transparent);
        }
        .h-stat__label {
          font-family:'Orbitron',monospace; font-size:0.6rem;
          letter-spacing:1.5px; color:var(--wh); display:block; margin-bottom:3px;
        }
        .h-stat__sub {
          font-family:'DM Mono',monospace; font-size:0.55rem;
          letter-spacing:1px; color:var(--mu); display:block; font-style:italic;
        }
        .h-stat__glow {
          position:absolute; inset:0; pointer-events:none; border-radius:10px;
          background:radial-gradient(ellipse at 50% 0%,
            color-mix(in srgb,var(--sc) 14%,transparent), transparent 68%);
        }

        /* ═══════════════════════════
           PFP UPLOAD
        ═══════════════════════════ */
        .pfp-wrap {
          flex-shrink:0; position:relative;
          width:min(360px,38vw);
        }
        .pfp {
          position:relative; width:100%; aspect-ratio:3/4;
          border-radius:16px; overflow:hidden; cursor:pointer;
          background:linear-gradient(155deg,rgba(4,12,55,0.97),rgba(1,5,28,0.99));
          border:1.5px solid rgba(78,148,255,0.36);
          box-shadow:
            0 0 55px rgba(56,189,248,0.16),
            0 0 110px rgba(59,130,246,0.07),
            inset 0 1px 0 rgba(160,210,255,0.11);
          transition:border-color 0.3s, box-shadow 0.3s;
        }
        .pfp:hover, .pfp--drag {
          border-color:var(--blL);
          box-shadow:0 0 80px rgba(56,189,248,0.38), 0 0 140px rgba(59,130,246,0.14);
        }
        .pfp__img { width:100%; height:100%; object-fit:cover; display:block; }

        .pfp__empty { width:100%; height:100%; display:flex; align-items:center; justify-content:center; }

        /* Crosshair corners */
        .pfp__corner {
          position:absolute; width:20px; height:20px;
          border-color:var(--blL); border-style:solid; opacity:0.65;
          transition:opacity 0.2s;
        }
        .pfp:hover .pfp__corner { opacity:1; }
        .pfp__corner--tl { top:14px; left:14px; border-width:2px 0 0 2px; border-radius:2px 0 0 0; }
        .pfp__corner--tr { top:14px; right:14px; border-width:2px 2px 0 0; border-radius:0 2px 0 0; }
        .pfp__corner--bl { bottom:14px; left:14px; border-width:0 0 2px 2px; border-radius:0 0 0 2px; }
        .pfp__corner--br { bottom:14px; right:14px; border-width:0 2px 2px 0; border-radius:0 0 2px 0; }

        /* Scan line */
        .pfp__scanline {
          position:absolute; left:0; right:0; height:1.5px;
          background:linear-gradient(to right,transparent,rgba(56,189,248,0.7),transparent);
          pointer-events:none; z-index:3;
          transition:top 0.04s linear;
        }

        /* Subtle grid */
        .pfp__grid {
          position:absolute; inset:0; pointer-events:none;
          background-image:
            linear-gradient(rgba(56,189,248,0.04) 1px,transparent 1px),
            linear-gradient(90deg,rgba(56,189,248,0.04) 1px,transparent 1px);
          background-size:30px 30px;
        }

        /* Centre content */
        .pfp__center {
          position:absolute; inset:0; display:flex; flex-direction:column;
          align-items:center; justify-content:center; gap:10px; z-index:2;
        }
        .pfp__circle {
          width:70px; height:70px; border-radius:50%;
          border:1px solid rgba(56,189,248,0.25);
          display:flex; align-items:center; justify-content:center;
          background:rgba(56,189,248,0.04);
        }
        .pfp__icon { font-size:2rem; color:rgba(56,189,248,0.35); }
        .pfp__label {
          font-family:'Orbitron',monospace; font-size:0.62rem;
          letter-spacing:3px; color:rgba(148,198,255,0.55); text-align:center;
        }
        .pfp__hint {
          font-family:'DM Mono',monospace; font-size:0.55rem;
          letter-spacing:2px; color:rgba(100,150,215,0.38); text-align:center;
        }

        .pfp__coord {
          position:absolute; font-family:'DM Mono',monospace;
          font-size:0.52rem; letter-spacing:2px;
          color:rgba(90,148,220,0.40); z-index:4;
        }
        .pfp__coord--tl { top:18px; left:18px; }
        .pfp__coord--br { bottom:18px; right:18px; }

        .pfp__border-glow {
          position:absolute; inset:0; border-radius:16px; pointer-events:none;
          box-shadow:inset 0 0 30px rgba(56,189,248,0.07);
        }
        .pfp__badge {
          position:absolute; font-family:'DM Mono',monospace;
          font-size:0.54rem; letter-spacing:2px;
          color:rgba(100,162,255,0.48); z-index:5;
        }
        .pfp__badge--tl { top:14px; left:46px; }
        .pfp__badge--br { bottom:14px; right:46px; }

        /* ═══════════════════════════
           TIMELINE
        ═══════════════════════════ */
        .tl-section {
          position:relative; z-index:5;
          padding:80px 8vw;
          border-top:1px solid var(--bd);
        }
        .tl-wrap { position:relative; max-width:960px; margin:0 auto; }

        /* Spine */
        .tl-spine {
          position:absolute; left:50%; top:0; bottom:0; width:1px;
          transform:translateX(-50%);
          background:linear-gradient(to bottom,
            transparent,
            rgba(56,189,248,0.55) 6%,
            rgba(56,189,248,0.28) 50%,
            rgba(59,130,246,0.55) 94%,
            transparent
          );
        }

        /* Row */
        .tl-row {
          display:flex; align-items:flex-start;
          margin-bottom:44px; position:relative;
          opacity:0;
          transition:
            opacity  0.62s var(--di,0s),
            transform 0.65s cubic-bezier(0.16,1,0.3,1) var(--di,0s);
        }
        .tl-row--l { flex-direction:row; transform:translateX(-44px); }
        .tl-row--r { flex-direction:row-reverse; transform:translateX(44px); }
        .tl-row--vis { opacity:1; transform:translateX(0) !important; }

        /* Spacer fills the opposite half */
        .tl-spacer { flex:1; }

        /* Spine node */
        .tl-node {
          position:absolute; left:50%; top:24px;
          transform:translateX(-50%);
          width:16px; height:16px;
          display:flex; align-items:center; justify-content:center; z-index:3;
        }
        .tl-node__pulse {
          position:absolute; inset:0; border-radius:50%;
          border:1.5px solid var(--ta,var(--blL));
          box-shadow:0 0 14px color-mix(in srgb,var(--ta,var(--blL)) 65%,transparent);
          animation:npulse 2.6s ease-in-out infinite;
        }
        @keyframes npulse {
          0%,100% { transform:scale(1); opacity:0.82; }
          50%      { transform:scale(1.4); opacity:0.36; }
        }
        .tl-node__core {
          width:6px; height:6px; border-radius:50%; z-index:1;
          background:var(--ta,var(--blL));
          box-shadow:0 0 8px var(--ta,var(--blL));
        }

        /* Card */
        .tl-card {
          flex:1; max-width:calc(50% - 36px);
          position:relative; overflow:visible;
          padding:22px 20px;
          background:linear-gradient(145deg,rgba(4,12,48,0.94),rgba(2,6,26,0.97));
          border:1px solid rgba(48,98,220,0.22);
          border-radius:12px;
          transition:border-color 0.3s, box-shadow 0.3s, transform 0.3s;
        }
        .tl-row--l .tl-card { margin-right:36px; }
        .tl-row--r .tl-card { margin-left:36px; }
        .tl-card:hover {
          border-color:var(--ta);
          transform:translateY(-3px);
          box-shadow:
            0 0 34px color-mix(in srgb,var(--ta) 34%,transparent),
            4px 4px 0 color-mix(in srgb,var(--ta) 22%,transparent);
        }

        /* 3-D depth faces */
        .tl-card__depth-r {
          position:absolute; top:5px; right:-6px; bottom:-5px; width:6px;
          background:linear-gradient(to right,rgba(22,58,178,0.18),rgba(6,22,78,0.08));
          border-radius:0 4px 4px 0;
          border-right:1px solid rgba(48,98,220,0.13);
        }
        .tl-card__depth-b {
          position:absolute; left:5px; right:-5px; bottom:-6px; height:6px;
          background:linear-gradient(to bottom,rgba(12,48,155,0.16),rgba(3,12,58,0.06));
          border-radius:0 0 4px 4px;
          border-bottom:1px solid rgba(48,98,220,0.11);
        }

        .tl-card__head { display:flex; align-items:center; gap:12px; margin-bottom:11px; }
        .tl-icon { font-size:1.45rem; line-height:1; }
        .tl-year {
          font-family:'Orbitron',monospace; font-size:0.92rem; font-weight:700;
          color:var(--ta,var(--blL)); display:block; line-height:1.1;
          text-shadow:0 0 18px color-mix(in srgb,var(--ta,var(--blL)) 55%,transparent);
        }
        .tl-era {
          font-family:'DM Mono',monospace; font-size:0.57rem;
          letter-spacing:2px; text-transform:uppercase;
          color:var(--mu); display:block; margin-top:2px;
        }
        .tl-title {
          font-family:'Orbitron',monospace; font-size:0.9rem; font-weight:700;
          letter-spacing:1px; color:var(--wh); margin-bottom:9px;
        }
        .tl-body {
          font-family:'Rajdhani',sans-serif; font-size:0.9rem;
          line-height:1.78; color:rgba(168,205,255,0.68); letter-spacing:0.2px;
        }
        .tl-card__glow {
          position:absolute; inset:0; border-radius:12px; pointer-events:none;
          background:radial-gradient(ellipse at 50% 0%,
            color-mix(in srgb,var(--ta,#38bdf8) 16%,transparent), transparent 65%);
          opacity:0; transition:opacity 0.35s;
        }
        .tl-card:hover .tl-card__glow { opacity:1; }
        .tl-card__scan {
          position:absolute; inset:0; border-radius:12px; pointer-events:none;
          background:repeating-linear-gradient(0deg,transparent,transparent 3px,
            rgba(0,6,32,0.08) 3px,rgba(0,6,32,0.08) 4px);
        }

        /* ═══════════════════════════
           SKILLS
        ═══════════════════════════ */
        .skills-sec {
          position:relative; z-index:5;
          padding:80px 8vw;
          border-top:1px solid var(--bd);
        }
        .skill-layout { display:flex; gap:36px; align-items:flex-start; flex-wrap:wrap; }

        .skill-tabs { display:flex; flex-direction:column; gap:9px; flex-shrink:0; min-width:160px; }
        .skill-tab {
          font-family:'Orbitron',monospace; font-size:0.7rem;
          letter-spacing:2px; text-transform:uppercase;
          background:linear-gradient(145deg,rgba(4,12,48,0.90),rgba(2,6,26,0.95));
          border:1px solid rgba(48,98,220,0.20);
          color:var(--mu); padding:12px 20px; border-radius:8px;
          cursor:pointer; transition:all 0.25s; text-align:left;
          display:flex; align-items:center; gap:9px;
        }
        .skill-tab:hover { border-color:var(--tc,var(--blL)); color:var(--wh); }
        .skill-tab--on {
          border-color:var(--tc,var(--blL)); color:var(--tc,var(--blL));
          background:linear-gradient(145deg,rgba(10,38,118,0.55),rgba(4,16,68,0.75));
          box-shadow:0 0 22px color-mix(in srgb,var(--tc,var(--blL)) 28%,transparent),
                     4px 4px 0 color-mix(in srgb,var(--tc,var(--blL)) 14%,transparent);
        }
        .skill-tab__pip {
          width:6px; height:6px; border-radius:50%; flex-shrink:0;
          background:var(--tc,var(--blL));
          box-shadow:0 0 6px var(--tc,var(--blL));
          opacity:0; transition:opacity 0.2s;
        }
        .skill-tab--on .skill-tab__pip { opacity:1; }

        .skill-cloud { display:flex; flex-wrap:wrap; gap:9px; flex:1; align-content:flex-start; }
        .skill-chip {
          font-family:'DM Mono',monospace; font-size:0.7rem;
          letter-spacing:1.5px; text-transform:uppercase;
          padding:9px 17px; border-radius:8px;
          background:linear-gradient(145deg,rgba(4,12,48,0.88),rgba(2,6,26,0.94));
          border:1px solid color-mix(in srgb,var(--tc,#38bdf8) 30%,rgba(48,98,220,0.3));
          color:rgba(148,205,255,0.80);
          animation:chipIn 0.38s cubic-bezier(0.34,1.56,.64,1) both;
          transition:border-color 0.22s, transform 0.22s, box-shadow 0.22s;
        }
        .skill-chip:hover {
          border-color:var(--tc,var(--blL));
          transform:translateY(-2px);
          box-shadow:0 4px 16px color-mix(in srgb,var(--tc,var(--blL)) 22%,transparent);
        }
        @keyframes chipIn {
          from { opacity:0; transform:scale(0.72); }
          to   { opacity:1; transform:scale(1); }
        }

        /* ═══════════════════════════
           QUOTE
        ═══════════════════════════ */
        .quote-sec {
          position:relative; z-index:5;
          padding:88px 8vw;
          border-top:1px solid var(--bd);
          border-bottom:1px solid var(--bd);
        }
        .quote-box {
          position:relative; max-width:720px; margin:0 auto;
          padding:52px 48px;
          background:linear-gradient(155deg,rgba(4,12,55,0.70),rgba(2,6,28,0.82));
          border:1px solid rgba(60,120,255,0.22);
          border-radius:16px;
          backdrop-filter:blur(12px);
          text-align:center;
        }
        .quote-mark {
          font-family:'Orbitron',monospace; font-size:6rem; font-weight:900;
          color:rgba(56,189,248,0.15); line-height:1;
          position:absolute; top:-16px; left:28px;
        }
        .quote-text {
          font-family:'Orbitron',monospace;
          font-size:clamp(0.88rem,2vw,1.25rem);
          font-weight:600; line-height:1.65; letter-spacing:0.4px;
          color:var(--wh); margin-bottom:22px;
          text-shadow:0 0 36px rgba(56,189,248,0.18);
        }
        .quote-attr {
          font-family:'DM Mono',monospace; font-size:0.65rem;
          letter-spacing:2px; text-transform:uppercase; color:var(--mu);
          font-style:italic;
        }
        /* Quote box corner decorations */
        .q-corner {
          position:absolute; width:16px; height:16px;
          border-color:rgba(56,189,248,0.45); border-style:solid; opacity:0.7;
        }
        .q-corner--tl { top:16px; left:16px; border-width:1.5px 0 0 1.5px; }
        .q-corner--tr { top:16px; right:16px; border-width:1.5px 1.5px 0 0; }
        .q-corner--bl { bottom:16px; left:16px; border-width:0 0 1.5px 1.5px; }
        .q-corner--br { bottom:16px; right:16px; border-width:0 1.5px 1.5px 0; }

        /* ═══════════════════════════
           CTA
        ═══════════════════════════ */
        .cta-sec {
          position:relative; z-index:5;
          padding:100px 8vw;
        }
        .cta-eye {
          font-family:'DM Mono',monospace; font-size:0.7rem;
          letter-spacing:2px; text-transform:uppercase; color:var(--mu);
          margin-bottom:16px;
        }
        .cta-h {
          font-family:'Orbitron',monospace; font-weight:800;
          font-size:clamp(2.4rem,5.5vw,5.5rem); line-height:0.94;
          letter-spacing:-0.5px; margin-bottom:44px;
        }
        .cta-blue {
          background:linear-gradient(90deg,#38bdf8,#818cf8);
          -webkit-background-clip:text; background-clip:text;
          -webkit-text-fill-color:transparent;
          filter:drop-shadow(0 0 22px rgba(56,189,248,0.48));
          display:inline-block;
        }
        .cta-row { display:flex; align-items:center; gap:22px; flex-wrap:wrap; }

        .btn-p {
          font-family:'Rajdhani',sans-serif; font-size:0.82rem; letter-spacing:2px;
          text-transform:uppercase;
          background:linear-gradient(135deg,#1d4ed8,#3b82f6 60%,#38bdf8);
          border:1px solid rgba(98,178,255,0.42); color:#fff;
          padding:13px 32px; border-radius:10px; cursor:pointer;
          box-shadow:0 0 30px rgba(59,130,246,0.42),inset 0 1px 0 rgba(255,255,255,0.13);
          transition:all 0.25s;
        }
        .btn-p:hover { box-shadow:0 0 54px rgba(56,189,248,0.72); transform:translateY(-2px); }
        .txt-lnk {
          font-family:'DM Mono',monospace; font-size:0.7rem; letter-spacing:2px;
          text-transform:uppercase; color:var(--mu); text-decoration:none;
          border-bottom:1px solid var(--bd); padding-bottom:2px;
          transition:color 0.2s, border-color 0.2s;
        }
        .txt-lnk:hover { color:var(--blL); border-color:var(--blL); }

        /* ═══════════════════════════
           TICKER
        ═══════════════════════════ */
        .ticker {
          position:relative; z-index:5;
          border-top:1px solid var(--bd); border-bottom:1px solid var(--bd);
          overflow:hidden; padding:13px 0; background:rgba(1,5,30,0.72);
        }
        .ticker-t { display:flex; white-space:nowrap; animation:tick 26s linear infinite; }
        @keyframes tick { from{transform:translateX(0)} to{transform:translateX(-50%)} }
        .tick-w {
          font-family:'Orbitron',monospace; font-size:0.68rem;
          letter-spacing:3px; text-transform:uppercase; color:var(--mu); padding:0 15px;
        }
        .tick-sep { color:#3b82f6; font-size:0.7rem; }

        /* ═══════════════════════════
           FOOTER
        ═══════════════════════════ */
        .footer {
          position:relative; z-index:5;
          padding:34px 8vw;
          border-top:1px solid var(--bd);
          display:flex; align-items:center; justify-content:space-between; gap:20px;
          background:rgba(0,0,10,0.86);
        }
        .f-copy {
          font-family:'DM Mono',monospace; font-size:0.62rem;
          letter-spacing:2px; text-transform:uppercase; color:var(--mu);
          display:block; margin-top:6px;
        }
        .f-name {
          font-family:'Orbitron',monospace; font-size:1.3rem; font-weight:700;
          color:var(--wh); letter-spacing:3px;
          text-shadow:0 0 28px rgba(56,189,248,0.32);
        }
        .f-yr { font-family:'Rajdhani',sans-serif; font-size:0.9rem; letter-spacing:4px; color:var(--mu); }

        /* ═══════════════════════════
           RESPONSIVE
        ═══════════════════════════ */
        @media (max-width:900px) {
          .hero { flex-direction:column-reverse; padding:100px 6vw 60px; gap:36px; }
          .pfp-wrap { width:min(300px,78vw); align-self:center; }
          .hero-left { max-width:100%; }
          .h-stats { grid-template-columns:1fr 1fr; }
          .tl-row--l, .tl-row--r { flex-direction:column; align-items:flex-start; }
          .tl-card { max-width:100%; width:100%; margin:0 0 0 30px !important; }
          .tl-spine { left:8px; }
          .tl-node  { left:8px; }
          .skill-layout { flex-direction:column; }
          .skill-tabs { flex-direction:row; flex-wrap:wrap; }
          .nav { padding:14px 22px; }
          .nav-links { display:none; }
          .tl-section,.skills-sec,.quote-sec,.cta-sec { padding:60px 6vw; }
          .footer { padding:28px 6vw; flex-wrap:wrap; gap:14px; }
          .quote-box { padding:36px 28px; }
        }
        @media (max-width:560px) {
          .h-stats { grid-template-columns:1fr; }
        }
      `}</style>
    </div>
  );
}