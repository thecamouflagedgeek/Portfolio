import { useEffect, useState } from "react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className={`ds-header ${scrolled ? "ds-header--scrolled" : ""}`}>
        {/* LEFT */}
        <div className="ds-header__left">
          <a href="/" className="ds-logo">
            HS.
          </a>

          <div className="ds-status">
            <span className="ds-status__dot" />
            <span className="ds-status__text">SYSTEM ONLINE</span>
          </div>
        </div>

        {/* CENTER */}
        <nav className="ds-nav">
          <a href="/" className="ds-nav__item active">
            HOME
          </a>

          <a href="/about" className="ds-nav__item">
            ABOUT
          </a>

          <a href="/projects" className="ds-nav__item">
            PROJECTS
          </a>

          <a href="/contact" className="ds-nav__item">
            CONTACT
          </a>
        </nav>

        {/* RIGHT */}
        <div className="ds-header__right">
          <a href="mailto:hazelsequeira.work@gmail.com" className="ds-btn">
            CONNECT
          </a>
        </div>
      </header>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=DM+Mono:wght@300;400;500&display=swap');

        .ds-header{
          position:fixed;
          top:0;
          left:0;
          right:0;
          z-index:999;

          height:82px;

          display:flex;
          align-items:center;
          justify-content:space-between;

          padding:0 54px;

          background:
            linear-gradient(
              to bottom,
              rgba(2,6,23,0.78),
              rgba(2,6,23,0.38)
            );

          backdrop-filter:blur(18px) saturate(1.4);

          border-bottom:1px solid rgba(80,130,255,0.08);

          transition:
            background 0.3s ease,
            border-color 0.3s ease,
            height 0.3s ease;
        }

        .ds-header--scrolled{
          height:74px;

          background:
            linear-gradient(
              to bottom,
              rgba(1,4,18,0.92),
              rgba(1,4,18,0.74)
            );

          border-bottom:1px solid rgba(80,130,255,0.14);

          box-shadow:
            0 10px 40px rgba(0,0,0,0.28);
        }

        .ds-header__left{
          display:flex;
          align-items:center;
          gap:22px;
        }

        .ds-logo{
          position:relative;

          text-decoration:none;

          font-family:'Orbitron', monospace;
          font-size:1rem;
          font-weight:800;
          letter-spacing:4px;

          color:#edf4ff;

          text-shadow:
            0 0 20px rgba(56,189,248,0.45);

          transition:0.25s ease;
        }

        .ds-logo:hover{
          color:#38bdf8;
        }

        .ds-status{
          display:flex;
          align-items:center;
          gap:10px;

          padding:8px 14px;

          border-radius:999px;

          border:1px solid rgba(80,150,255,0.14);

          background:
            linear-gradient(
              135deg,
              rgba(20,40,120,0.32),
              rgba(5,15,50,0.6)
            );

          backdrop-filter:blur(10px);
        }

        .ds-status__dot{
          width:8px;
          height:8px;

          border-radius:50%;

          background:#38bdf8;

          box-shadow:
            0 0 12px #38bdf8,
            0 0 28px rgba(56,189,248,0.8);

          animation:pulse 2s infinite;
        }

        @keyframes pulse{
          0%{
            transform:scale(1);
            opacity:1;
          }

          50%{
            transform:scale(1.4);
            opacity:0.7;
          }

          100%{
            transform:scale(1);
            opacity:1;
          }
        }

        .ds-status__text{
          font-family:'DM Mono', monospace;
          font-size:0.62rem;
          letter-spacing:2px;

          color:rgba(190,220,255,0.72);
        }

        .ds-nav{
          display:flex;
          align-items:center;
          gap:14px;
        }

        .ds-nav__item{
          position:relative;

          text-decoration:none;

          padding:12px 18px;

          border-radius:10px;

          font-family:'DM Mono', monospace;
          font-size:0.68rem;
          letter-spacing:2px;
          text-transform:uppercase;

          color:rgba(180,210,255,0.62);

          transition:
            color 0.25s ease,
            background 0.25s ease,
            border-color 0.25s ease;
        }

        .ds-nav__item::before{
          content:"";

          position:absolute;
          inset:0;

          border-radius:10px;

          border:1px solid transparent;

          transition:0.25s ease;
        }

        .ds-nav__item:hover{
          color:#edf4ff;

          background:
            linear-gradient(
              135deg,
              rgba(30,80,200,0.16),
              rgba(8,20,70,0.24)
            );
        }

        .ds-nav__item:hover::before{
          border-color:rgba(80,150,255,0.18);
        }

        .ds-nav__item.active{
          color:#38bdf8;

          background:
            linear-gradient(
              135deg,
              rgba(30,80,200,0.2),
              rgba(8,20,70,0.3)
            );

          box-shadow:
            inset 0 0 18px rgba(56,189,248,0.06),
            0 0 22px rgba(56,189,248,0.12);
        }

        .ds-nav__item.active::before{
          border-color:rgba(80,150,255,0.22);
        }

        .ds-header__right{
          display:flex;
          align-items:center;
        }

        .ds-btn{
          position:relative;
          overflow:hidden;

          text-decoration:none;

          padding:12px 24px;

          border-radius:10px;

          font-family:'Rajdhani', sans-serif;
          font-size:0.78rem;
          font-weight:600;
          letter-spacing:2px;
          text-transform:uppercase;

          color:#edf4ff;

          border:1px solid rgba(90,160,255,0.22);

          background:
            linear-gradient(
              135deg,
              rgba(25,60,180,0.8),
              rgba(56,189,248,0.85)
            );

          box-shadow:
            0 0 28px rgba(56,189,248,0.22);

          transition:
            transform 0.25s ease,
            box-shadow 0.25s ease;
        }

        .ds-btn::after{
          content:"";

          position:absolute;
          top:0;
          left:-120%;

          width:80%;
          height:100%;

          background:
            linear-gradient(
              90deg,
              transparent,
              rgba(255,255,255,0.28),
              transparent
            );

          transform:skewX(-24deg);

          transition:0.7s ease;
        }

        .ds-btn:hover{
          transform:translateY(-2px);

          box-shadow:
            0 0 40px rgba(56,189,248,0.42);
        }

        .ds-btn:hover::after{
          left:150%;
        }

        @media(max-width:980px){

          .ds-header{
            padding:0 24px;
          }

          .ds-nav{
            display:none;
          }

          .ds-status{
            display:none;
          }
        }

        @media(max-width:600px){

          .ds-header{
            height:74px;
          }

          .ds-btn{
            padding:10px 18px;
            font-size:0.7rem;
          }

          .ds-logo{
            font-size:0.9rem;
          }
        }

      `}</style>
    </>
  );
}
