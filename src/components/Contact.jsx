import { useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import resumePDF from "../assets/Hazel Sequeira.pdf";

export default function Contact() {

  const canvasRef = useRef(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });

  /* ───────────────── STARS ───────────────── */

  useEffect(() => {

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    let raf;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resize();

    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 220 }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      r: Math.random() * 1.6,
      o: Math.random() * 0.7,
      s: Math.random() * 0.4,
    }));

    const draw = () => {

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      stars.forEach((star) => {

        star.y += star.s;

        if (star.y > window.innerHeight) {
          star.y = -5;
          star.x = Math.random() * window.innerWidth;
        }

        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);

        ctx.fillStyle = `rgba(180,220,255,${star.o})`;

        ctx.fill();
      });

      raf = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };

  }, []);

  /* ───────────────── EMAIL SEND ───────────────── */

  const sendEmail = async (e) => {

    e.preventDefault();

    try {

      await emailjs.send(
        "service_b9cbmnh",
        "template_by22bab",
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        "qaudKpoxAyzp7kmBz"
      );

      alert("Message sent successfully.");

      setForm({
        name: "",
        email: "",
        message: "",
      });

    } catch (error) {

      console.log(error);

      alert("Failed to send message.");

    }
  };

  return (
    <>
      <style>{`

      @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');

      *{
        margin:0;
        padding:0;
        box-sizing:border-box;
      }

      body{
        background:#00000a;
      }

      .contact{
        position:relative;
        min-height:100vh;
        overflow:hidden;
        background:
          radial-gradient(circle at top left, rgba(59,130,246,0.14), transparent 30%),
          radial-gradient(circle at bottom right, rgba(56,189,248,0.12), transparent 35%),
          #00000a;

        color:#edf4ff;
        font-family:'Rajdhani',sans-serif;
      }

      .contact-grid{
        position:fixed;
        inset:0;
        z-index:1;
        pointer-events:none;

        background-image:
          linear-gradient(rgba(56,189,248,0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(56,189,248,0.03) 1px, transparent 1px);

        background-size:40px 40px;
      }

      .scanlines{
        position:fixed;
        inset:0;
        z-index:2;
        pointer-events:none;

        background:
          repeating-linear-gradient(
            0deg,
            transparent,
            transparent 2px,
            rgba(0,4,20,0.22) 2px,
            rgba(0,4,20,0.22) 4px
          );
      }

      .grain{
        position:fixed;
        inset:0;
        z-index:2;
        pointer-events:none;
        opacity:0.03;

        background-image:
          url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
      }

      .contact-nav{
        position:fixed;
        top:0;
        left:0;
        right:0;
        z-index:50;

        display:flex;
        justify-content:space-between;
        align-items:center;

        padding:20px 60px;

        backdrop-filter:blur(20px);

        background:rgba(0,0,15,0.78);

        border-bottom:1px solid rgba(59,130,246,0.16);
      }

      .logo{
        font-family:'Orbitron',monospace;
        font-size:1rem;
        letter-spacing:3px;
        font-weight:800;
      }

      .nav-links{
        display:flex;
        gap:28px;
      }

      .nav-links a{
        text-decoration:none;
        color:rgba(180,210,255,0.72);

        font-family:'DM Mono',monospace;
        font-size:0.72rem;
        text-transform:uppercase;
        letter-spacing:2px;

        transition:0.2s ease;
      }

      .nav-links a:hover{
        color:#38bdf8;
      }

      .contact-wrap{
        position:relative;
        z-index:5;

        width:min(1200px,92%);
        margin:auto;

        padding-top:160px;

        display:grid;
        grid-template-columns:1fr 1fr;

        gap:50px;
      }

      .contact-left h1{
        font-family:'Orbitron',monospace;
        font-size:clamp(3rem,8vw,7rem);
        line-height:0.9;

        margin-bottom:28px;

        background:linear-gradient(
          90deg,
          #edf4ff,
          #38bdf8,
          #3b82f6
        );

        -webkit-background-clip:text;
        -webkit-text-fill-color:transparent;
      }

      .contact-left p{
        color:rgba(190,220,255,0.72);

        line-height:1.9;

        max-width:520px;

        margin-bottom:40px;
      }

      .info-card{
        padding:20px;
        margin-bottom:18px;

        border-radius:14px;

        background:linear-gradient(
          145deg,
          rgba(5,14,50,0.92),
          rgba(2,7,28,0.96)
        );

        border:1px solid rgba(59,130,246,0.18);

        backdrop-filter:blur(20px);
      }

      .info-label{
        font-family:'DM Mono',monospace;
        font-size:0.65rem;
        letter-spacing:2px;
        text-transform:uppercase;

        color:#38bdf8;

        margin-bottom:10px;
      }

      .info-text{
        font-size:1rem;
        color:#edf4ff;
      }

      .contact-form{
        padding:34px;

        border-radius:20px;

        background:linear-gradient(
          145deg,
          rgba(5,14,50,0.94),
          rgba(2,7,28,0.98)
        );

        border:1px solid rgba(59,130,246,0.18);

        backdrop-filter:blur(22px);

        box-shadow:
          0 0 60px rgba(56,189,248,0.08);
      }

      .field{
        margin-bottom:22px;
      }

      .field label{
        display:block;

        margin-bottom:10px;

        font-family:'DM Mono',monospace;
        font-size:0.65rem;

        letter-spacing:2px;
        text-transform:uppercase;

        color:#7dd3fc;
      }

      .field input,
      .field textarea{
        width:100%;

        background:rgba(255,255,255,0.04);

        border:1px solid rgba(255,255,255,0.08);

        border-radius:12px;

        padding:16px;

        color:white;

        font-family:'Rajdhani',sans-serif;
        font-size:1rem;

        outline:none;

        transition:0.25s ease;
      }

      .field textarea{
        min-height:140px;
        resize:none;
      }

      .field input:focus,
      .field textarea:focus{
        border-color:#38bdf8;

        box-shadow:
          0 0 24px rgba(56,189,248,0.16);
      }

      .download-btn{
        flex:1;

        border:none;

        padding:16px;

        border-radius:12px;

        cursor:pointer;

        font-family:'Orbitron',monospace;
        letter-spacing:2px;
        text-transform:uppercase;

        color:white;

        background:
          linear-gradient(
            135deg,
            #1d4ed8,
            #38bdf8
          );

        transition:0.3s ease;
      }

      .download-btn:hover{
        transform:translateY(-2px);

        box-shadow:
          0 0 35px rgba(56,189,248,0.35);
      }

      @media(max-width:900px){

        .contact-wrap{
          grid-template-columns:1fr;
          padding-top:130px;
          padding-bottom:80px;
        }

        .contact-nav{
          padding:18px 24px;
        }

        .nav-links{
          display:none;
        }

      }

      `}</style>

      <div className="contact">

        <canvas
          ref={canvasRef}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 0,
            pointerEvents: "none",
          }}
        />

        <div className="contact-grid" />
        <div className="scanlines" />
        <div className="grain" />

        <nav className="contact-nav">

          <div className="logo">
            HS.
          </div>

          <div className="nav-links">
            <a href="/">Home</a>
            <a href="/about">About</a>
            <a href="/projects">Projects</a>
            <a href="/contact">Contact</a>
          </div>

        </nav>

        <div className="contact-wrap">

          <div className="contact-left">

            <h1>
              Let's Build
              <br />
              Something.
            </h1>

            <p>
              Whether it's an AI system, hardware build,
              full-stack platform, research collaboration,
              or something completely unhinged but genius —
              I'm always down to create things that matter.
            </p>

            <div className="info-card">
              <div className="info-label">
                Email
              </div>

              <div className="info-text">
                sequeirahazel00@gmail.com
              </div>
            </div>

            <div className="info-card">
              <div className="info-label">
                Location
              </div>

              <div className="info-text">
                Mumbai, India
              </div>
            </div>

          </div>

          <form
            className="contact-form"
            onSubmit={sendEmail}
          >

            <div className="field">

              <label>
                Name
              </label>

              <input
                type="text"
                required
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
              />

            </div>

            <div className="field">

              <label>
                Email
              </label>

              <input
                type="email"
                required
                value={form.email}
                onChange={(e) =>
                  setForm({
                    ...form,
                    email: e.target.value,
                  })
                }
              />

            </div>

            <div className="field">

              <label>
                Message
              </label>

              <textarea
                required
                value={form.message}
                onChange={(e) =>
                  setForm({
                    ...form,
                    message: e.target.value,
                  })
                }
              />

            </div>

            <div
              style={{
                display: "flex",
                gap: "14px",
                marginTop: "10px",
                flexWrap: "wrap",
              }}
            >

              <button
                type="submit"
                className="download-btn"
              >
                Send Message
              </button>

              <a
                href={resumePDF}
                download="Hazel-Sequeira-Resume.pdf"
                className="download-btn"
                style={{
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                Download Resume
              </a>

            </div>

          </form>

        </div>

      </div>
    </>
  );
}