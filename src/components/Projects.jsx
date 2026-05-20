import { useEffect, useRef } from "react";

import defectlensImg from "../assets/defectlens.png";
import auraImg from "../assets/aura.png";
import virtuallabImg from "../assets/vrj.png";
import satyamevImg from "../assets/satyamev.png";
import raahiImg from "../assets/raahi.png";
import hunarImg from "../assets/hunar.png";
import espchatImg from "../assets/espchat.png";
import hygenieImg from "../assets/hygenie.png";
import nirikshanImg from "../assets/nirikshan.png";
import crisisbridgeImg from "../assets/crisisbridge.png";
const PROJECTS = [

  {
    title: "DEFECTLENS",
    year: "2026",
    type: "AI / COMPUTER VISION",
    image: defectlensImg,
    accent: "#818cf8",
    desc:
      "An industrial anomaly detection and intelligent inspection platform built using computer vision workflows for high-precision manufacturing defect identification and quality analysis.",
    stack: ["PyTorch", "OpenCV", "CNNs", "MVTec AD", "Deep Learning"],
    link: "https://github.com/thecamouflagedgeek/DefectLens",
  },

  {
    title: "NIRIKSHAN",
    year: "2025",
    type: "AI / POWERGRID ANALYTICS",
    image: nirikshanImg,
    accent: "#f59e0b",
    desc:
      "A predictive decision-support platform built to reduce project delays and cost overruns through infrastructure intelligence, risk visibility, and foresight-driven analytics.",
    stack: ["ERP", "Prediction Systems", "Dashboards", "Analytics"],
    link: "https://nirikshan-gamma.vercel.app/",
  },

  {
    title: "AURA",
    year: "2025",
    type: "AI / FinTech",
    image: auraImg,
    accent: "#06b6d4",
    desc:
      "AI-driven hedge fund simulator that uses market sentiment + price data to backtest trading strategies and evaluate portfolio performance.",
    stack: ["AI Simulation", "FinTech", "Analysis and Prediction", "Interaction Design"],
    link: "https://aura-frontend-n3vv.onrender.com/",
  },

  {
    title: "VIRTUAL LAB",
    year: "2024",
    type: "EDTECH / JAVA LEARNING",
    image: virtuallabImg,
    accent: "#38bdf8",
    desc:
      "An interactive Java learning platform featuring structured modules, simulations, APIs, and guided experiments to simplify programming education through virtual practical learning.",
    stack: ["Java", "Spring Boot", "APIs", "Learning Systems"],
    link: "https://virtuallabjava.netlify.app",
  },

  {
    title: "SATYAMEV",
    year: "2026",
    type: "AI / INFORMATION INTELLIGENCE",
    image: satyamevImg,
    accent: "#38bdf8",
    desc:
      "An AI-powered media intelligence platform transforming fragmented news streams into verified contextual understanding through evolving narrative analysis.",
    stack: ["React", "AI", "NLP", "Realtime Analysis"],
    link: "https://satyamev-jade.vercel.app/",
  },

  {
    title: "ESPCHAT",
    year: "2025",
    type: "HARDWARE / OFFLINE COMMUNICATION",
    image: espchatImg,
    accent: "#22c55e",
    desc:
      "A secure offline communication ecosystem using ESP microcontrollers for real-time peer-to-peer messaging without requiring internet infrastructure.",
    stack: ["ESP32", "Embedded Systems", "IoT", "Hardware"],
    link:
      "https://drive.google.com/drive/folders/1YZM5hnRDdOfpHxm6dLxqUtAnR0IiE673",
  },

  {
    title: "HYGENIE",
    year: "2024",
    type: "IOT / SMART HYGIENE",
    image: hygenieImg,
    accent: "#ec4899",
    desc:
      "An IoT-enabled hygiene and sanitary support system integrating monitoring, awareness, accessibility, and intelligent maintenance workflows.",
    stack: ["IoT", "Arduino", "Sensors", "Embedded Systems"],
    link:
      "https://drive.google.com/file/d/1wljcv73-a9y2rJlhGCcUfNo_82h199Ve/view?usp=sharing",
  },

  {
    title: "RAAHI",
    year: "2025",
    type: "SOCIAL IMPACT / TOURISM",
    image: raahiImg,
    accent: "#14b8a6",
    desc:
      "A human-centered accessibility and assistance platform designed to simplify navigation, communication, and real-world accessibility experiences through intelligent systems.",
    stack: ["Augmented Reality", "Tourism", "Blender", "Java"],
    link: "https://ar-deploy-vite.vercel.app/",
  },

  {
    title: "HUNAR",
    year: "2024",
    type: "SOCIAL IMPACT / ACCESSIBILITY  ",
    image: hunarImg,
    accent: "#14b8a6",
    desc:
      "Digital platform that reconnects people with India’s disappearing craft heritage through learning-first digital platform that reconnects people with India’s disappearing craft heritage through learning-first . ",
    stack: ["Accessibility", "AI", "UI/UX", "Systems Design"],
    link: "https://hunarprj.netlify.app/",
  },

  {
    title: "CRISISBRIDGE",
    year: "2024",
    type: "EMERGENCY / FULL STACK SYSTEM",
    image: crisisbridgeImg,
    accent: "#fb7185",
    desc:
      "A scalable emergency coordination and crisis response platform focused on intelligent communication, reporting workflows, and real-time resource management.",
    stack: ["React", "Flask", "APIs", "System Design"],
    link: "https://github.com/thecamouflagedgeek/Crisisbridge-Frontend",
  },

];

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

    const stars = Array.from({ length: 240 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.4,
      o: Math.random() * 0.8,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((s) => {
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${s.o})`;
        ctx.fill();
      });

      raf = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="stars" />;
}

function Card({ p }) {
  return (
    <div className="pcard" style={{ "--accent": p.accent }}>

      <div className="pcard-top">

        <div className="pcard-year">
          {p.year}
        </div>

        <div className="pcard-imgWrap">
          <img src={p.image} alt={p.title} className="pcard-img" />

          <div className="pcard-overlay" />
          <div className="pcard-scan" />
        </div>
      </div>

      <div className="pcard-body">

        <p className="pcard-type">
          {p.type}
        </p>

        <h2 className="pcard-title">
          {p.title}
        </h2>

        <p className="pcard-desc">
          {p.desc}
        </p>

        <div className="pcard-stack">
          {p.stack.map((s) => (
            <span key={s} className="chip">
              {s}
            </span>
          ))}
        </div>

        <a
          href={p.link}
          target="_blank"
          rel="noreferrer"
          className="pcard-link"
        >
          OPEN PROJECT ↗
        </a>
      </div>
    </div>
  );
}

export default function Projects() {

  return (
    <div className="projects">

      <Stars />

      <div className="scanlines" />
      <div className="grain" />

      <nav className="pnav">

        <div className="pnav-logo">
          HS.
        </div>

        <div className="pnav-links">
          <a href="/">HOME</a>
          <a href="/about">ABOUT</a>
          <a href="/projects" className="active">PROJECTS</a>
          <a href="/contact">CONTACT</a>
        </div>
      </nav>

      <section className="hero">

        <div className="hero-pill">
          <span>SELECTED SYSTEMS / WORK / EXPERIMENTS</span>
          <div className="hero-pill-shine" />
        </div>

        <h1 className="hero-title">
          PROJECTS
        </h1>

        <p className="hero-text">
          A curated archive of systems, interfaces, AI experiments,
          hardware builds, and research-driven products designed
          across software, electronics, and human-centered problem solving.
        </p>
      </section>

      <section className="projects-grid">

        {PROJECTS.map((p) => (
          <Card key={p.title} p={p} />
        ))}

      </section>

      <footer className="footer">

        <div>
          <p className="footer-name">
            HAZEL SEQUEIRA
          </p>

          <span className="footer-copy">
            ENGINEERING • SYSTEMS • DESIGN • AI
          </span>
        </div>

        <p className="footer-year">
          2026
        </p>
      </footer>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');

        *{
          margin:0;
          padding:0;
          box-sizing:border-box;
        }

        body{
          background:#020617;
        }

        .projects{
          min-height:100vh;
          overflow-x:hidden;
          position:relative;

          background:
            radial-gradient(circle at top left, rgba(59,130,246,0.14), transparent 32%),
            radial-gradient(circle at bottom right, rgba(139,92,246,0.14), transparent 28%),
            #020617;

          color:#edf4ff;
          font-family:'Rajdhani',sans-serif;
        }

        .stars{
          position:fixed;
          inset:0;
          z-index:0;
          pointer-events:none;
        }

        .scanlines{
          position:fixed;
          inset:0;
          z-index:1;
          pointer-events:none;

          background:
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 3px,
              rgba(0,0,0,0.16) 3px,
              rgba(0,0,0,0.16) 4px
            );
        }

        .grain{
          position:fixed;
          inset:0;
          z-index:1;
          opacity:0.03;
          pointer-events:none;

          background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
        }

        .pnav{
          position:fixed;
          top:0;
          left:0;
          right:0;
          z-index:100;

          display:flex;
          align-items:center;
          justify-content:space-between;

          padding:20px 60px;

          background:rgba(2,6,23,0.72);
          backdrop-filter:blur(20px);

          border-bottom:1px solid rgba(59,130,246,0.12);
        }

        .pnav-logo{
          font-family:'Orbitron',monospace;
          font-size:1rem;
          letter-spacing:4px;
          font-weight:800;
        }

        .pnav-links{
          display:flex;
          gap:30px;
        }

        .pnav-links a{
          text-decoration:none;

          color:rgba(190,220,255,0.6);

          font-family:'DM Mono',monospace;
          font-size:0.7rem;
          letter-spacing:2px;

          transition:0.2s ease;
        }

        .pnav-links a:hover,
        .pnav-links .active{
          color:#38bdf8;
        }

        .hero{
          position:relative;
          z-index:5;

          min-height:85vh;

          display:flex;
          flex-direction:column;
          justify-content:center;

          padding:140px 8vw 80px;
        }

        .hero-pill{
          position:relative;
          overflow:hidden;

          width:max-content;

          padding:10px 20px;

          border-radius:10px;

          border:1px solid rgba(80,150,255,0.3);

          background:
            linear-gradient(
              135deg,
              rgba(25,50,160,0.42),
              rgba(5,18,60,0.72)
            );

          font-family:'DM Mono',monospace;
          font-size:0.7rem;
          letter-spacing:2px;
          text-transform:uppercase;

          color:rgba(170,220,255,0.85);

          margin-bottom:36px;
        }

        .hero-pill-shine{
          position:absolute;
          inset:0;

          background:
            linear-gradient(
              110deg,
              transparent 20%,
              rgba(255,255,255,0.08) 50%,
              transparent 80%
            );

          animation:shine 4s linear infinite;
        }

        @keyframes shine{
          from{
            transform:translateX(-120%);
          }
          to{
            transform:translateX(180%);
          }
        }

        .hero-title{
          font-family:'Orbitron',monospace;
          font-size:clamp(4rem,10vw,9rem);
          line-height:0.9;
          font-weight:900;

          margin-bottom:28px;

          color:#edf4ff;

          text-shadow:
            0 0 40px rgba(56,189,248,0.45),
            0 0 100px rgba(59,130,246,0.18);
        }

        .hero-text{
          max-width:760px;

          color:rgba(190,220,255,0.72);

          line-height:1.9;
          font-size:1rem;
        }

        .projects-grid{
          position:relative;
          z-index:5;

          display:grid;
          grid-template-columns:repeat(auto-fit,minmax(360px,1fr));

          gap:28px;

          padding:0 8vw 100px;
        }

        .pcard{
          position:relative;
          overflow:hidden;

          border-radius:18px;

          background:
            linear-gradient(
              145deg,
              rgba(6,14,48,0.92),
              rgba(2,8,28,0.98)
            );

          border:1px solid rgba(70,130,255,0.14);

          transition:
            transform 0.35s ease,
            border-color 0.35s ease,
            box-shadow 0.35s ease;
        }

        .pcard:hover{
          transform:translateY(-8px);

          border-color:var(--accent);

          box-shadow:
            0 0 50px color-mix(in srgb, var(--accent) 20%, transparent),
            0 20px 70px rgba(0,0,0,0.45);
        }

        .pcard-top{
          position:relative;
        }

        .pcard-year{
          position:absolute;
          top:18px;
          right:18px;
          z-index:5;

          padding:8px 14px;

          border-radius:999px;

          background:rgba(0,0,0,0.45);

          border:1px solid rgba(255,255,255,0.08);

          backdrop-filter:blur(12px);

          font-family:'DM Mono',monospace;
          font-size:0.62rem;
          letter-spacing:2px;
        }

        .pcard-imgWrap{
          position:relative;
          height:260px;
          overflow:hidden;
        }

        .pcard-img{
          width:100%;
          height:100%;
          object-fit:cover;

          transition:transform 0.5s ease;
        }

        .pcard:hover .pcard-img{
          transform:scale(1.06);
        }

        .pcard-overlay{
          position:absolute;
          inset:0;

          background:
            linear-gradient(to top, rgba(2,6,23,0.96), transparent 55%),
            linear-gradient(to bottom, rgba(59,130,246,0.08), transparent);
        }

        .pcard-scan{
          position:absolute;
          inset:0;

          background:
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 3px,
              rgba(0,0,0,0.12) 3px,
              rgba(0,0,0,0.12) 4px
            );
        }

        .pcard-body{
          padding:28px;
        }

        .pcard-type{
          color:var(--accent);

          font-family:'DM Mono',monospace;
          font-size:0.62rem;
          letter-spacing:2px;

          margin-bottom:12px;
        }

        .pcard-title{
          font-family:'Orbitron',monospace;
          font-size:1.8rem;
          line-height:1.1;

          margin-bottom:18px;
        }

        .pcard-desc{
          color:rgba(190,220,255,0.68);

          line-height:1.8;
          font-size:0.96rem;

          margin-bottom:24px;
        }

        .pcard-stack{
          display:flex;
          flex-wrap:wrap;
          gap:10px;

          margin-bottom:30px;
        }

        .chip{
          padding:8px 14px;

          border-radius:999px;

          background:rgba(255,255,255,0.04);

          border:1px solid rgba(255,255,255,0.08);

          font-family:'DM Mono',monospace;
          font-size:0.6rem;
          letter-spacing:1.5px;

          color:rgba(220,235,255,0.75);
        }

        .pcard-link{
          text-decoration:none;

          color:white;

          font-family:'DM Mono',monospace;
          font-size:0.7rem;
          letter-spacing:2px;

          transition:0.2s ease;
        }

        .pcard-link:hover{
          color:var(--accent);
        }

        .footer{
          position:relative;
          z-index:5;

          margin-top:40px;

          padding:30px 8vw;

          border-top:1px solid rgba(59,130,246,0.12);

          display:flex;
          align-items:center;
          justify-content:space-between;

          background:rgba(0,0,0,0.35);
        }

        .footer-name{
          font-family:'Orbitron',monospace;
          font-size:1.2rem;
          letter-spacing:3px;
          font-weight:700;
        }

        .footer-copy{
          display:block;
          margin-top:8px;

          font-family:'DM Mono',monospace;
          font-size:0.65rem;
          letter-spacing:2px;

          color:rgba(180,210,255,0.6);
        }

        .footer-year{
          font-family:'DM Mono',monospace;
          font-size:0.8rem;
          letter-spacing:4px;

          color:rgba(180,210,255,0.5);
        }

        @media(max-width:768px){

          .pnav{
            padding:18px 24px;
          }

          .pnav-links{
            display:none;
          }

          .hero{
            padding:120px 6vw 70px;
          }

          .projects-grid{
            grid-template-columns:1fr;

            padding:0 6vw 80px;
          }

          .footer{
            padding:26px 6vw;
            flex-direction:column;
            align-items:flex-start;
            gap:16px;
          }
        }

      `}</style>
    </div>
  );
}