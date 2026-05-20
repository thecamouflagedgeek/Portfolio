import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
const DOMAINS = [
  {
    id:"coding",
    label:"Full Stack Dev",
    tag:"02",
    glyph:"</>",
    accent:"#818cf8",
    desc:"React · Flask · Spring Boot · APIs"
  },
  {
    id:"ai",
    label:"AI & ML",
    tag:"03",
    glyph:"◈",
    accent:"#34d399",
    desc:"TensorFlow · DefectLens · Predictive Systems"
  },
  {
    id:"engineering",
    label:"Embedded Systems",
    tag:"01",
    glyph:"⚙",
    accent:"#38bdf8",
    desc:"Electronics · IoT · Hardware Design"
  },
  {
    id:"research",
    label:"Research",
    tag:"04",
    glyph:"⬡",
    accent:"#60a5fa",
    desc:"PRISM · Risk Modeling · Data Intelligence"
  },
  {
    id:"anchoring",
    label:"Public Speaking",
    tag:"05",
    glyph:"🎙",
    accent:"#a78bfa",
    desc:"Anchoring · Debates · Communication"
  },
  {
    id:"innovation",
    label:"Innovation",
    tag:"06",
    glyph:"✦",
    accent:"#22d3ee",
    desc:"Hackathons · Product Thinking · Problem Solving"
  },
  {
    id:"crce",
    label:"CRCE Journey",
    tag:"07",
    glyph:"🏛",
    accent:"#f472b6",
    desc:"Leadership · Community · Growth"
  },
];

/* ── Stars canvas ── */
function Stars() {
  const ref = useRef(null);
  useEffect(() => {
    const cv = ref.current, ctx = cv.getContext("2d");
    let raf;
    const resize = () => { cv.width = innerWidth; cv.height = innerHeight; };
    resize(); addEventListener("resize", resize);
    const S = Array.from({length:350}, () => ({
      x: Math.random()*innerWidth, y: Math.random()*innerHeight,
      r: Math.random()*1.4+0.1, base: Math.random()*0.6+0.1,
      ph: Math.random()*Math.PI*2, sp: 0.004+Math.random()*0.014,
    }));
    // A few bright "hero" stars
    const big = Array.from({length:6}, () => ({
      x: Math.random()*innerWidth, y: Math.random()*innerHeight,
      r: 2.2+Math.random()*1.5, base:0.9,
      ph: Math.random()*Math.PI*2, sp: 0.003+Math.random()*0.007,
    }));
    let t = 0;
    const draw = () => {
      ctx.clearRect(0,0,cv.width,cv.height);
      [...S,...big].forEach(s => {
        const o = s.base*(0.45+0.55*Math.sin(t*s.sp+s.ph));
        ctx.shadowBlur = s.r > 2 ? 10 : 0;
        ctx.shadowColor = "rgba(160,210,255,0.8)";
        ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,Math.PI*2);
        ctx.fillStyle = `rgba(195,220,255,${o})`; ctx.fill();
      });
      ctx.shadowBlur = 0; t++; raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize",resize); };
  },[]);
  return <canvas ref={ref} style={{position:"fixed",inset:0,zIndex:0,pointerEvents:"none"}}/>;
}

/* ── Scan line sweep ── */
function Scan() {
  const [y, setY] = useState(-80);
  useEffect(() => {
    let p=-80, raf;
    const run = () => { p=(p+0.55)%(innerHeight+120); setY(p); raf=requestAnimationFrame(run); };
    run(); return ()=>cancelAnimationFrame(raf);
  },[]);
  return <div style={{position:"fixed",left:0,top:y,width:"100%",height:80,zIndex:2,pointerEvents:"none",
    background:"linear-gradient(to bottom,transparent,rgba(56,189,248,0.05),rgba(56,189,248,0.10),rgba(56,189,248,0.05),transparent)"
  }}/>;
}

/* ── 4-point sparkle ── */
const Star4 = ({sz=60,c="#fff",style={}}) => (
  <svg width={sz} height={sz} viewBox="0 0 60 60" style={style}>
    <defs>
      <radialGradient id={`g${c.slice(1)}`} cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#fff"/>
        <stop offset="100%" stopColor={c} stopOpacity="0.6"/>
      </radialGradient>
    </defs>
    <path d="M30 2 L33.5 26.5 L58 30 L33.5 33.5 L30 58 L26.5 33.5 L2 30 L26.5 26.5 Z"
      fill={`url(#g${c.slice(1)})`}
      style={{filter:`drop-shadow(0 0 10px ${c}bb) drop-shadow(0 0 3px ${c})`}}/>
  </svg>
);

/* ── Checker ── */
const Checker = ({sz=40,c="#fff",style={}}) => (
  <svg width={sz} height={sz} viewBox="0 0 40 40" style={style}>
    {[0,1,2,3].flatMap(r=>[0,1,2,3].map(col=>(r+col)%2===0
      ? <rect key={`${r}${col}`} x={col*10} y={r*10} width={10} height={10} fill={c} opacity="0.85"/>
      : null
    ))}
  </svg>
);

/* ── White square ── */
const WSq = ({sz=16,style={}}) => <div style={{width:sz,height:sz,background:"rgba(255,255,255,0.92)",borderRadius:2,...style}}/>;

/* ── Blue square ── */
const BSq = ({sz=14,c="#38bdf8",style={}}) => <div style={{width:sz,height:sz,background:c,borderRadius:2,...style}}/>;

/* ── Arrow cursor ── */
const Arrow = ({sz=30,style={}}) => (
  <svg width={sz} height={sz*1.2} viewBox="0 0 26 32" style={style}>
    <polygon points="0,0 12,28 15,18 26,15"
      fill="#38bdf8" style={{filter:"drop-shadow(0 0 8px #38bdf8)"}}/>
  </svg>
);

/* ── HLines ── */
const HLines = ({style={}}) => (
  <div style={{...style}}>
    {[1,0.82,0.65,0.5,0.36,0.22].map((op,i)=>(
      <div key={i} style={{height:2,borderRadius:2,marginBottom:4,
        background:"linear-gradient(to right,#3b82f6,#38bdf8)",
        width:`${80-i*11}px`,opacity:op}}/>
    ))}
  </div>
);

/* ── Domain Card ── */
function DCard({d, active, onHover, idx}) {
  const on = active===d.id;
  return (
    <div className={`dcard ${on?"dcard--on":""}`}
      style={{"--a":d.accent,"--delay":`${idx*0.07}s`}}
      onMouseEnter={()=>onHover(d.id)}
      onMouseLeave={()=>onHover(null)}>
      {/* 3-D depth faces */}
      <div className="dcard__sr"/>
      <div className="dcard__sb"/>
      {/* content */}
      <div className="dcard__tag">{d.tag}</div>
      <div className="dcard__glyph">{d.glyph}</div>
      <div className="dcard__label">{d.label}</div>
      <div className="dcard__desc">{d.desc}</div>
      {/* glow overlay */}
      <div className="dcard__glow"/>
      <div className="dcard__scan"/>
    </div>
  );
}

/* ══ MAIN ══ */
export default function Portfolio() {
  const [active, setActive] = useState(null);
  const activeDomain = DOMAINS.find(d=>d.id===active);

  /* Load anime.js and run entrance animations */
  useEffect(()=>{
    const el = document.createElement("script");
    el.src = "https://cdnjs.cloudflare.com/ajax/libs/animejs/3.2.1/anime.min.js";
    el.onload = () => {
      const a = window.anime;

      /* Nav */
      a({ targets:".ni", opacity:[0,1], translateY:[-14,0],
          delay:a.stagger(40,{start:50}), duration:450, easing:"easeOutQuad" });

      /* Hero title rows */
      a({ targets:".hero-title-row", opacity:[0,1], translateY:[50,0],
          delay:a.stagger(100,{start:180}), duration:700, easing:"easeOutExpo" });

      /* Eyebrow */
      a({ targets:".hero-eyebrow", opacity:[0,1], translateX:[-30,0],
          delay:150, duration:600, easing:"easeOutExpo" });

      /* Sub + CTAs */
      a({ targets:".hero-sub",  opacity:[0,1], translateY:[20,0], delay:700, duration:600, easing:"easeOutExpo" });
      a({ targets:".hero-cta",  opacity:[0,1], translateY:[20,0],
          delay:a.stagger(80,{start:900}), duration:550, easing:"easeOutExpo" });

      /* Floating shapes */
      a({ targets:".fsh", opacity:[0,1], scale:[0.1,1],
          delay:a.stagger(55,{start:80}), duration:550, easing:"easeOutBack" });

      /* Float loops */
      document.querySelectorAll(".fsh").forEach((el,i)=>{
        a({ targets:el, translateY:[0,-(10+i%5*5),0],
            rotate:[0,i%2?9:-9,0], loop:true, direction:"alternate",
            duration:2600+i*300, easing:"easeInOutSine", delay:i*120 });
      });

      /* Domain cards stagger in */
      a({ targets:".dcard", opacity:[0,1], translateY:[30,0],
          delay:a.stagger(60,{start:600}), duration:600, easing:"easeOutExpo" });

      /* Stat count-up */
      setTimeout(()=>{
        [[".sv1",50],[".sv2",9800],[".sv3",7]].forEach(([sel,to])=>{
          const node = document.querySelector(sel);
          if(!node) return;
          a({ targets:{v:0}, v:to, round:1, duration:1800, easing:"easeOutExpo",
              update(an){ node.textContent=Math.round(an.animations[0].currentValue).toLocaleString()+"+"; }
          });
        });
      }, 1200);
    };
    document.head.appendChild(el);
  },[]);

  return (
    <div className="pf">
      <Stars/>
      <Scan/>
      <div className="slines"/>
      <div className="grain"/>

      {/* ── FLOATING DECORATIONS ── */}
      {/* top-left white squares (matching image) */}
      <div className="fsh" style={{position:"fixed",top:52,left:68,zIndex:6,opacity:0}}>
        <WSq sz={48}/>
      </div>
      <div className="fsh" style={{position:"fixed",top:108,left:124,zIndex:6,opacity:0}}>
        <WSq sz={16}/>
      </div>
      {/* Blue 4-pt star left */}
      <div className="fsh" style={{position:"fixed",top:215,left:48,zIndex:6,opacity:0}}>
        <Star4 sz={58} c="#3b82f6"/>
      </div>
      {/* circle */}
      <div className="fsh" style={{position:"fixed",top:192,left:218,zIndex:6,opacity:0}}>
        <div style={{width:26,height:26,borderRadius:"50%",border:"1.5px solid rgba(150,200,255,0.5)"}}/>
      </div>
      {/* top-right white squares */}
      <div className="fsh" style={{position:"fixed",top:48,right:148,zIndex:6,opacity:0}}>
        <WSq sz={30}/>
      </div>
      <div className="fsh" style={{position:"fixed",top:36,right:88,zIndex:6,opacity:0}}>
        <WSq sz={16}/>
      </div>
      {/* white sparkle top-right */}
      <div className="fsh" style={{position:"fixed",top:130,right:78,zIndex:6,opacity:0}}>
        <Star4 sz={64} c="#c8e0ff"/>
      </div>
      {/* arrow cursor */}
      <div className="fsh" style={{position:"fixed",top:"43%",right:58,zIndex:6,opacity:0}}>
        <Arrow sz={34}/>
      </div>
      {/* bottom-left lines + square */}
      <div className="fsh" style={{position:"fixed",bottom:180,left:46,zIndex:6,opacity:0}}>
        <HLines/>
      </div>
      <div className="fsh" style={{position:"fixed",bottom:162,left:46,zIndex:6,opacity:0}}>
        <BSq sz={16} c="#3b82f6"/>
      </div>
      {/* bottom-right checker */}
      <div className="fsh" style={{position:"fixed",bottom:78,right:58,zIndex:6,opacity:0}}>
        <Checker sz={50}/>
      </div>
      {/* tiny accents */}
      <div className="fsh" style={{position:"fixed",top:"38%",left:28,zIndex:6,opacity:0}}>
        <BSq sz={9} c="#38bdf8"/>
      </div>
      <div className="fsh" style={{position:"fixed",top:"26%",right:182,zIndex:6,opacity:0}}>
        <WSq sz={7}/>
      </div>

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

      {/* ══ HERO ══ */}
      <section className="hero">

        {/* eyebrow pill */}
        <div className="hero-eyebrow" style={{opacity:0}}>
          <WSq sz={12} style={{marginRight:10,flexShrink:0}}/>
          <div className="epill">
            <div className="epill-shine"/>
            <span>Multi-Dimensional Creator</span>
            <BSq sz={9} c="#38bdf8" style={{marginLeft:10,flexShrink:0}}/>
          </div>
        </div>

        {/* ── TITLE ── */}
        <div className="hero-title">

          {/* Row 1: "Port" + glass-box "folio" */}
          <div className="hero-title-row htrow1" style={{opacity:0}}>
            {/* "Port" plain white */}
            <span className="t-port"> Hazel </span>

            {/* "folio" in glass box — THE FIX:
                We DON'T use background-clip:text inside backdrop-filter.
                Instead we layer a gradient div ON TOP of solid white text
                using mix-blend-mode:multiply so the gradient colors show
                through while the text stays fully opaque and visible. */}
            <div className="folio-box">
              <div className="folio-box__shine"/>
              <span className="t-folio">Sequeira</span>
            </div>
          </div>

          {/* Row 2: "2025" */}
          <div className="hero-title-row htrow2" style={{opacity:0}}>
            <span className="t-year">2023 - 2027 </span>
          </div>
        </div>

        <p className="hero-sub" style={{opacity:0}}>
          Engineer &nbsp;·&nbsp; Developer &nbsp;·&nbsp; Anchor &nbsp;·&nbsp; Speaker &nbsp;·&nbsp; Learner
        </p>

        <div className="hero-ctas">
          <button className="hero-cta btn-p" style={{opacity:0}}>Explore My World ↗</button>
          <button className="hero-cta btn-g" style={{opacity:0}}>Download CV</button>
        </div>

        {/* bottom-left label strip (like "Graphic Design" in image) */}
        <div className="hero-label-strip">
          <BSq sz={14} c="#3b82f6" style={{marginRight:10,flexShrink:0}}/>
          <div className="hlabel-pill">
            <div className="folio-box__shine"/>
            Building Intelligence Into Systems
          </div>
        </div>
      </section>

      {/* ══ DOMAINS ══ */}
      <section className="sec sec--domains">
        <div className="sec-hd">
          <div className="sec-pill">
            <div className="folio-box__shine"/>
            <span>My Dimensions</span>
          </div>
          <p className="sec-sub">Seven worlds. One creator. Each fully inhabited.</p>
        </div>

        <div className="dgrid">
          {DOMAINS.map((d,i)=>(
            <DCard key={d.id} d={d} idx={i} active={active} onHover={setActive}/>
          ))}
        </div>

        {/* Info bar */}
        <div className="dbar" style={{
          "--dc": activeDomain?.accent ?? "#38bdf8",
          borderColor: activeDomain?.accent ?? "rgba(56,189,248,0.15)",
          boxShadow: activeDomain
            ? `0 0 30px ${activeDomain.accent}44, inset 0 0 16px ${activeDomain.accent}10`
            : "none",
        }}>
          {activeDomain ? <>
            <span className="dbar-g">{activeDomain.glyph}</span>
            <span className="dbar-l" style={{color:activeDomain.accent}}>{activeDomain.label}</span>
            <span className="dbar-sep">·</span>
            <span className="dbar-d">{activeDomain.desc}</span>
          </> : <span className="dbar-idle">↑ Hover a dimension card to explore</span>}
        </div>
      </section>

      {/* ══ STATS ══ */}
      <section className="sec sec--stats">
        {[
          {cls:"sv1", n:"50+",   label:"Events Anchored",  ico:<Star4 sz={38} c="#38bdf8"/>},
          {cls:"sv2", n:"9800+", label:"Lines of Code",    ico:<Checker sz={34} c="#818cf8"/>},
          {cls:"sv3", n:"7+",    label:"Domains Mastered", ico:<Star4 sz={38} c="#22d3ee"/>},
          {cls:"sv4", n:"∞",     label:"Curiosity",        ico:<Star4 sz={38} c="#f472b6"/>},
        ].map((s,i)=>(
          <div key={i} className="scard">
            <div className="scard-ico">{s.ico}</div>
            <div className={`scard-n ${s.cls}`}>{s.n}</div>
            <div className="scard-l">{s.label}</div>
            <div className="scard-glow"/>
          </div>
        ))}
      </section>

      {/* ══ ABOUT ══ */}
      <section className="sec sec--about">
        <div className="about-l">
          <div className="sec-pill" style={{marginBottom:28,display:"inline-flex"}}>
            <div className="folio-box__shine"/>
            <span>About Me</span>
          </div>
          <h2 className="about-h">
            I don't fit<br/>
            <span className="about-em">one&nbsp;box.</span>
          </h2>
          <p className="about-p">
            From soldering circuits on a lab bench to commanding a stage in front of thousands —
            my story spans seven dimensions. <em>CRCE forged my foundation.</em> Code became my
            language. The microphone, my second home. And curiosity? My constant companion.
          </p>
          <div className="about-ctas">
            <a
  href="tel:+919969940724"
  className="btn-p"
  style={{
    textDecoration: "none",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  Let's Talk ↗
</a>
            <a
  href="https://github.com/thecamouflagedgeek"
  target="_blank"
  rel="noreferrer"
  className="txt-lnk"
>
  GitHub
</a>
            <a
  href="https://www.linkedin.com/in/hazel-sequeira-57634634a"
  target="_blank"
  rel="noreferrer"
  className="txt-lnk"
>
  LinkedIn
</a>
          </div>
        </div>
        <div className="about-r">
          <Star4 sz={80} c="#3b82f6" style={{marginBottom:20}}/>
          <Star4 sz={44} c="#22d3ee" style={{marginLeft:60,marginBottom:16}}/>
          <HLines style={{marginTop:10}}/>
          <Checker sz={52} c="#3b82f6" style={{marginTop:20}}/>
        </div>
      </section>

      {/* ══ TICKER ══ */}
      <div className="ticker">
        <div className="ticker-t">
          {[...DOMAINS,...DOMAINS,...DOMAINS].map((d,i)=>(
            <span key={i} className="tick-i">
              <span style={{color:d.accent}}>{d.glyph}</span>&ensp;{d.label}&ensp;
              <span style={{color:"#3b82f6"}}>✦</span>&ensp;
            </span>
          ))}
        </div>
      </div>

      {/* ══ FOOTER ══ */}
      <footer className="footer">
        <div>
          <HLines style={{marginBottom:6}}/>
          <span className="f-copy">© 2026 · Built to be remembered</span>
        </div>
        <span className="f-name">Portfolio<span className="f-yr"> 2026</span></span>
        <Checker sz={42} c="#3b82f6"/>
      </footer>

      {/* ══════════════ STYLES ══════════════ */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');

        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }

        :root {
          --bg:  #00000a;
          --bl:  #3b82f6;
          --blL: #38bdf8;
          --blD: #1d4ed8;
          --wh:  #edf4ff;
          --mu:  rgba(148,185,255,0.45);
          --bd:  rgba(59,130,246,0.18);
          --gb:  rgba(10,30,100,0.55);
          --gbr: rgba(80,150,255,0.35);
        }

        .pf {
          font-family:'Rajdhani',sans-serif;
          background:var(--bg);
          color:var(--wh);
          min-height:100vh;
          overflow-x:hidden;
          cursor:crosshair;
        }

        /* scanlines */
        .slines {
          position:fixed;inset:0;z-index:1;pointer-events:none;
          background:repeating-linear-gradient(0deg,transparent,transparent 2px,
            rgba(0,4,20,0.20) 2px,rgba(0,4,20,0.20) 4px);
        }

        /* grain */
        .grain {
          position:fixed;inset:0;z-index:1;pointer-events:none;opacity:0.028;
          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size:160px;
        }

        /* ── NAV ── */
        .nav {
          position:fixed;top:0;left:0;right:0;z-index:100;
          display:flex;align-items:center;justify-content:space-between;
          padding:18px 52px;
          background:rgba(0,0,12,0.82);
          backdrop-filter:blur(28px) saturate(1.4);
          border-bottom:1px solid var(--bd);
        }
        .nav-logo {
          font-family:'Orbitron',monospace;font-size:1.05rem;font-weight:800;
          letter-spacing:3px;color:var(--wh);cursor:default;opacity:0;
        }
        .nav-links { display:flex; gap:26px; }
        .nav-a {
          font-family:'DM Mono',monospace;font-size:0.7rem;letter-spacing:2px;
          text-transform:uppercase;color:var(--mu);text-decoration:none;
          transition:color 0.2s;opacity:0;
        }
        .nav-a:hover { color:var(--wh); }
        .nav-cta {
          font-family:'Rajdhani',sans-serif;font-size:0.78rem;letter-spacing:2px;
          text-transform:uppercase;background:transparent;
          border:1px solid var(--gbr);color:var(--blL);
          padding:8px 20px;border-radius:8px;cursor:pointer;
          transition:all 0.22s;opacity:0;
        }
        .nav-cta:hover { background:rgba(30,80,200,0.28);
          box-shadow:0 0 22px rgba(56,189,248,0.35); }

        /* ── GLASS REUSABLES ── */
        /* Eyebrow pill */
        .epill {
          position:relative;overflow:hidden;display:flex;align-items:center;
          padding:8px 18px;border-radius:10px;
          background:linear-gradient(135deg,rgba(18,55,170,0.42),rgba(6,20,80,0.68));
          border:1px solid rgba(80,150,255,0.38);
          backdrop-filter:blur(18px);
          font-family:'DM Mono',monospace;font-size:0.7rem;
          letter-spacing:2px;text-transform:uppercase;color:rgba(160,210,255,0.85);
          box-shadow:inset 0 1px 0 rgba(160,210,255,0.14), 0 6px 28px rgba(0,20,100,0.45);
        }
        .epill-shine {
          position:absolute;inset:0;pointer-events:none;
          background:linear-gradient(108deg,transparent 28%,rgba(150,205,255,0.10) 50%,transparent 72%);
          animation:shim 4s infinite;
        }
        @keyframes shim { 0%{transform:translateX(-130%)} 100%{transform:translateX(190%)} }

        /* Section pill */
        .sec-pill {
          position:relative;overflow:hidden;display:inline-flex;align-items:center;
          padding:8px 22px;border-radius:10px;
          background:linear-gradient(135deg,rgba(18,55,170,0.42),rgba(6,20,80,0.68));
          border:1px solid rgba(80,150,255,0.38);
          backdrop-filter:blur(18px);
          font-family:'DM Mono',monospace;font-size:0.7rem;
          letter-spacing:2px;text-transform:uppercase;color:rgba(160,210,255,0.85);
          box-shadow:inset 0 1px 0 rgba(160,210,255,0.12), 0 6px 28px rgba(0,20,100,0.4);
        }

        /* ── FOLIO BOX ──
           KEY FIX: The "folio" text is plain white (#fff).
           On top of it, we layer a gradient div (pointer-events:none)
           using mix-blend-mode:screen so the blue gradient tints it.
           This avoids background-clip:text failing inside backdrop-filter. */
        .folio-box {
          position:relative;display:inline-flex;align-items:center;
          padding:8px 36px 8px 30px;
          border-radius:18px;
          background:linear-gradient(160deg,
            rgba(30,70,200,0.55) 0%,
            rgba(10,40,140,0.70) 40%,
            rgba(5,25,100,0.80) 100%
          );
          border:1.5px solid rgba(100,170,255,0.50);
          box-shadow:
            inset 0 1px 0 rgba(160,220,255,0.22),
            inset 0 -1px 0 rgba(10,40,160,0.35),
            0 0 50px rgba(56,189,248,0.30),
            0 0 120px rgba(59,130,246,0.12);
          overflow:hidden;
        }
        /* shine sweep */
        .folio-box__shine {
          position:absolute;inset:0;pointer-events:none;z-index:2;
          background:linear-gradient(108deg,
            transparent 20%,
            rgba(180,225,255,0.13) 48%,
            transparent 76%
          );
          animation:shim 3.5s infinite;
        }
        /* gradient color overlay that tints the white text */
        .folio-box::after {
          content:'';position:absolute;inset:0;z-index:3;pointer-events:none;
          background:linear-gradient(180deg,
            rgba(220,240,255,0.00) 0%,
            rgba(100,180,255,0.18) 40%,
            rgba(30,100,255,0.32) 75%,
            rgba(10,50,200,0.40) 100%
          );
          mix-blend-mode:screen;
        }
        .t-folio {
          font-family:'Orbitron',monospace;
          font-size:clamp(4rem,10vw,9.5rem);
          font-weight:800;letter-spacing:-2px;
          color:#e8f3ff;         /* solid near-white — always visible */
          position:relative;z-index:4;
          text-shadow:
            0 0 40px rgba(56,189,248,0.9),
            0 0 80px rgba(59,130,246,0.5),
            0 2px 0 rgba(0,30,120,0.6);
          display:block;
        }

        /* ── HERO ── */
        .hero {
          position:relative;z-index:5;
          min-height:100vh;
          display:flex;flex-direction:column;
          align-items:flex-start;justify-content:center;
          padding:110px 8vw 80px;
        }
        .hero-eyebrow {
          display:flex;align-items:center;gap:0;margin-bottom:36px;
        }

        .hero-title { display:flex;flex-direction:column;gap:0;margin-bottom:36px;line-height:0.88; }
        .hero-title-row { display:flex;align-items:center;gap:18px;flex-wrap:wrap; }
        .htrow2 { margin-top:8px; }

        .t-port {
          font-family:'Orbitron',monospace;
          font-size:clamp(4rem,10vw,9.5rem);
          font-weight:800;letter-spacing:-2px;color:var(--wh);display:inline-block;
          text-shadow:0 0 60px rgba(255,255,255,0.15);
        }
        .t-year {
          font-family:'Rajdhani',sans-serif;
          font-size:clamp(1.5rem,3vw,2.8rem);
          font-weight:600;letter-spacing:10px;color:var(--mu);
          padding-left:4px;margin-top:4px;display:inline-block;
        }

        .hero-sub {
          font-family:'DM Mono',monospace;font-size:clamp(0.68rem,1.2vw,0.85rem);
          letter-spacing:2.5px;text-transform:uppercase;color:var(--mu);
          margin-bottom:40px;max-width:560px;line-height:1.8;
        }
        .hero-ctas { display:flex;gap:14px;flex-wrap:wrap; }

        /* label strip */
        .hero-label-strip {
          display:flex;align-items:center;gap:0;
          position:absolute;bottom:52px;left:8vw;
        }
        .hlabel-pill {
          position:relative;overflow:hidden;
          padding:8px 20px;border-radius:10px;
          background:linear-gradient(135deg,rgba(14,44,150,0.40),rgba(4,16,70,0.65));
          border:1px solid rgba(70,130,240,0.35);
          font-family:'DM Mono',monospace;font-size:0.68rem;
          letter-spacing:2px;text-transform:uppercase;color:rgba(148,195,255,0.80);
          backdrop-filter:blur(14px);
        }

        /* ── BUTTONS ── */
        .btn-p {
          font-family:'Rajdhani',sans-serif;font-size:0.82rem;letter-spacing:2px;
          text-transform:uppercase;
          background:linear-gradient(135deg,#1d4ed8,#3b82f6 60%,#38bdf8);
          border:1px solid rgba(100,180,255,0.42);color:#fff;
          padding:13px 32px;border-radius:10px;cursor:pointer;
          box-shadow:0 0 32px rgba(59,130,246,0.45),inset 0 1px 0 rgba(255,255,255,0.14);
          transition:all 0.25s;
        }
        .btn-p:hover {
          box-shadow:0 0 55px rgba(56,189,248,0.75),inset 0 1px 0 rgba(255,255,255,0.2);
          transform:translateY(-2px);
        }
        .btn-g {
          font-family:'Rajdhani',sans-serif;font-size:0.82rem;letter-spacing:2px;
          text-transform:uppercase;background:transparent;
          border:1px solid rgba(80,150,255,0.35);color:var(--blL);
          padding:13px 30px;border-radius:10px;cursor:pointer;transition:all 0.22s;
        }
        .btn-g:hover { background:rgba(30,80,200,0.22); }

        /* ── SECTIONS ── */
        .sec {
          position:relative;z-index:5;
          padding:80px 8vw;
          border-top:1px solid var(--bd);
        }
        .sec-hd { display:flex;align-items:center;gap:20px;margin-bottom:44px;flex-wrap:wrap; }
        .sec-sub {
          font-family:'Rajdhani',sans-serif;font-size:0.82rem;
          letter-spacing:2px;text-transform:uppercase;color:var(--mu);
        }

        /* ── DOMAIN CARDS ── */
        .dgrid {
          display:grid;grid-template-columns:repeat(4,1fr);gap:14px;margin-bottom:22px;
        }
        @media(max-width:960px){.dgrid{grid-template-columns:repeat(2,1fr);}}
        @media(max-width:500px){.dgrid{grid-template-columns:1fr;}}

        .dcard {
          position:relative;overflow:visible;
          padding:26px 20px;
          background:linear-gradient(145deg,rgba(5,14,50,0.94),rgba(2,7,28,0.97));
          border:1px solid rgba(50,100,220,0.20);
          border-radius:12px;cursor:pointer;
          /* Always visible — opacity set by CSS, overridden by anime.js */
          opacity:0;
          transition:transform 0.35s cubic-bezier(0.34,1.56,.64,1),
                     border-color 0.3s, box-shadow 0.3s;
        }

        /* 3-D depth side faces */
        .dcard__sr {
          position:absolute;top:5px;right:-7px;bottom:-5px;width:7px;
          background:linear-gradient(to right,rgba(25,60,180,0.18),rgba(8,25,80,0.08));
          border-radius:0 4px 4px 0;
          border-right:1px solid rgba(50,100,220,0.14);
          border-top:1px solid rgba(50,100,220,0.10);
        }
        .dcard__sb {
          position:absolute;left:5px;right:-5px;bottom:-7px;height:7px;
          background:linear-gradient(to bottom,rgba(15,50,160,0.18),rgba(4,14,60,0.06));
          border-radius:0 0 4px 4px;
          border-bottom:1px solid rgba(50,100,220,0.13);
        }

        .dcard:hover,.dcard--on {
          border-color:var(--a);
          transform:translate(-3px,-5px);
          box-shadow:
            5px 5px 0 color-mix(in srgb,var(--a) 28%,transparent),
            0 0 36px color-mix(in srgb,var(--a) 38%,transparent),
            inset 0 0 18px color-mix(in srgb,var(--a) 7%,transparent);
        }
        .dcard__tag {
          font-family:'DM Mono',monospace;font-size:0.58rem;letter-spacing:3px;
          color:var(--a,#38bdf8);margin-bottom:12px;opacity:0.65;
        }
        .dcard__glyph { font-size:2rem;margin-bottom:10px;display:block;line-height:1; }
        .dcard__label {
          font-family:'Orbitron',monospace;font-size:0.85rem;font-weight:700;
          letter-spacing:2px;color:var(--wh);margin-bottom:6px;
        }
        .dcard__desc {
          font-family:'Rajdhani',sans-serif;font-size:0.72rem;
          letter-spacing:1.5px;text-transform:uppercase;
          color:var(--mu);line-height:1.5;
        }
        .dcard__glow {
          position:absolute;inset:0;border-radius:12px;pointer-events:none;
          background:radial-gradient(ellipse at 50% 0%,
            color-mix(in srgb,var(--a,#38bdf8) 22%,transparent),transparent 65%);
          opacity:0;transition:opacity 0.35s;
        }
        .dcard:hover .dcard__glow,.dcard--on .dcard__glow{opacity:1;}
        .dcard__scan {
          position:absolute;inset:0;border-radius:12px;pointer-events:none;
          background:repeating-linear-gradient(0deg,transparent,transparent 3px,
            rgba(0,8,35,0.09) 3px,rgba(0,8,35,0.09) 4px);
        }

        /* info bar */
        .dbar {
          display:flex;align-items:center;gap:14px;
          min-height:50px;padding:12px 22px;
          background:rgba(3,10,42,0.85);
          border:1px solid transparent;border-radius:10px;
          backdrop-filter:blur(14px);
          transition:border-color 0.35s,box-shadow 0.35s;
          font-family:'Rajdhani',sans-serif;
        }
        .dbar-g { font-size:1.35rem; }
        .dbar-l { font-family:'Orbitron',monospace;font-size:0.88rem;font-weight:700;letter-spacing:2px; }
        .dbar-sep { color:var(--mu); }
        .dbar-d { font-size:0.76rem;letter-spacing:1.5px;text-transform:uppercase;color:var(--mu); }
        .dbar-idle { font-size:0.72rem;letter-spacing:2px;text-transform:uppercase;color:var(--mu);font-style:italic; }

        /* ── STATS ── */
        .sec--stats {
          display:grid;grid-template-columns:repeat(4,1fr);gap:14px;
          padding:60px 8vw;
        }
        @media(max-width:800px){.sec--stats{grid-template-columns:repeat(2,1fr);}}
        .scard {
          position:relative;overflow:hidden;padding:36px 24px;
          background:linear-gradient(145deg,rgba(5,14,50,0.92),rgba(2,7,28,0.96));
          border:1px solid var(--bd);border-radius:12px;text-align:center;
          transition:border-color 0.3s,transform 0.3s;
        }
        .scard:hover { border-color:var(--blL);transform:translateY(-4px); }
        .scard-ico { display:flex;justify-content:center;margin-bottom:16px; }
        .scard-n {
          font-family:'Orbitron',monospace;font-size:2.6rem;font-weight:800;
          color:#e0f0ff;margin-bottom:8px;
          text-shadow:0 0 30px rgba(56,189,248,0.8),0 0 60px rgba(59,130,246,0.4);
        }
        .scard-l {
          font-family:'DM Mono',monospace;font-size:0.64rem;
          letter-spacing:2.5px;text-transform:uppercase;color:var(--mu);
        }
        .scard-glow {
          position:absolute;inset:0;pointer-events:none;
          background:radial-gradient(ellipse at 50% 0%,rgba(56,189,248,0.07),transparent 65%);
        }

        /* ── ABOUT ── */
        .sec--about { display:flex;gap:60px;align-items:flex-start; }
        .about-l { flex:1; }
        .about-h {
          font-family:'Orbitron',monospace;
          font-size:clamp(2rem,4vw,3.8rem);font-weight:800;
          line-height:1;letter-spacing:1px;margin-bottom:22px;
        }
        .about-em {
          background:linear-gradient(90deg,#38bdf8,#3b82f6);
          -webkit-background-clip:text;background-clip:text;
          -webkit-text-fill-color:transparent;
        }
        .about-p {
          font-family:'Rajdhani',sans-serif;font-size:1rem;
          line-height:1.9;color:rgba(170,205,255,0.7);
          max-width:500px;margin-bottom:36px;
        }
        .about-p em { color:var(--blL);font-style:normal;font-weight:600; }
        .about-ctas { display:flex;align-items:center;gap:20px;flex-wrap:wrap; }
        .txt-lnk {
          font-family:'DM Mono',monospace;font-size:0.7rem;letter-spacing:2px;
          text-transform:uppercase;color:var(--mu);text-decoration:none;
          border-bottom:1px solid var(--bd);padding-bottom:2px;transition:color 0.2s,border-color 0.2s;
        }
        .txt-lnk:hover { color:var(--blL);border-color:var(--blL); }
        .about-r {
          display:flex;flex-direction:column;align-items:center;
          padding-top:10px;flex-shrink:0;
        }
        @media(max-width:880px){.sec--about{flex-direction:column;}.about-r{flex-direction:row;gap:20px;}}

        /* ── TICKER ── */
        .ticker {
          position:relative;z-index:5;
          border-top:1px solid var(--bd);border-bottom:1px solid var(--bd);
          overflow:hidden;padding:14px 0;background:rgba(2,6,32,0.7);
        }
        .ticker-t {
          display:flex;white-space:nowrap;
          animation:tick 25s linear infinite;
        }
        @keyframes tick{from{transform:translateX(0)}to{transform:translateX(-33.334%)}}
        .tick-i {
          font-family:'Orbitron',monospace;font-size:0.68rem;
          letter-spacing:3px;text-transform:uppercase;color:var(--mu);padding:0 16px;
        }

        /* ── FOOTER ── */
        .footer {
          position:relative;z-index:5;
          padding:34px 8vw;
          border-top:1px solid var(--bd);
          display:flex;align-items:center;justify-content:space-between;gap:20px;
          background:rgba(0,0,10,0.85);
        }
        .f-copy {
          font-family:'DM Mono',monospace;font-size:0.64rem;
          letter-spacing:2px;text-transform:uppercase;color:var(--mu);
          display:block;margin-top:6px;
        }
        .f-name {
          font-family:'Orbitron',monospace;font-size:1.3rem;font-weight:700;
          color:var(--wh);letter-spacing:3px;
          text-shadow:0 0 30px rgba(56,189,248,0.4);
        }
        .f-yr { font-family:'Rajdhani',sans-serif;font-size:0.9rem;letter-spacing:4px;color:var(--mu); }

        @media(max-width:700px){
          .nav{padding:14px 22px;}.nav-links{display:none;}
          .hero{padding:90px 6vw 60px;}
          .sec{padding:60px 6vw;}
          .sec--stats{padding:60px 6vw;}
          .footer{padding:28px 6vw;}
          .t-port{font-size:clamp(3rem,13vw,5rem) !important;}
          .t-folio{font-size:clamp(3rem,13vw,5rem) !important;}
        }
      `}</style>
    </div>
  );
}