import { useNavigate } from "react-router-dom";
import Button from "../atoms/Button";
import Tag from "../atoms/Tag";
import StatBlock from "../molecules/StatBlock";

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section
      style={{
        background: "var(--gradient-navy)",
        position: "relative",
        overflow: "hidden",
        paddingTop: "72px",
        paddingBottom: "96px",
      }}
    >
      <div
        className="container hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1.05fr 0.95fr",
          gap: "48px",
          alignItems: "center",
          position: "relative",
          zIndex: 2,
        }}
      >
        <div>
          <Tag>Study Abroad Consultancy</Tag>
          <h1
            style={{
              color: "var(--white)",
              fontSize: "3.1rem",
              marginTop: "20px",
              maxWidth: "620px",
            }}
          >
            Unlocking your{" "}
            <span
              style={{
                background: "var(--gradient-gold)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              next opportunity
            </span>{" "}
            to study worldwide
          </h1>
          <p style={{ color: "rgba(255,255,255,0.78)", fontSize: "1.05rem", marginTop: "22px", maxWidth: "540px" }}>
            From choosing the right university to landing the offer letter — U.N. Education
            walks with you through every step: shortlisting, applications, IELTS prep and visa
            guidance.
          </p>

          <div style={{ display: "flex", gap: "16px", marginTop: "34px", flexWrap: "wrap" }}>
            <Button variant="primary" onClick={() => navigate("/contact-us")}>
              Start Your Application
            </Button>
            <Button variant="outline" onClick={() => navigate("/university")}>
              Explore Universities
            </Button>
          </div>

          <div style={{ display: "flex", gap: "40px", marginTop: "56px", flexWrap: "wrap" }}>
            <StatBlock value="1,200+" label="Students Placed" light />
            <StatBlock value="30+" label="Partner Universities" light />
            <StatBlock value="12" label="Destination Countries" light />
          </div>
        </div>

        <div style={{ position: "relative" }} className="hero-visual">
          <HeroGlobeGraphic />
        </div>
      </div>

      {/* soft glow */}
      <div
        style={{
          position: "absolute",
          top: "-120px",
          right: "-120px",
          width: "420px",
          height: "420px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(240,165,0,0.28), transparent 70%)",
          zIndex: 1,
        }}
      />

      <style>{`
        @media (max-width: 900px) {
          .hero-grid { grid-template-columns: 1fr !important; }
          .hero-visual { order: -1; max-width: 320px; margin: 0 auto 20px; }
          h1 { font-size: 2.2rem !important; }
        }
      `}</style>
    </section>
  );
};

const HeroGlobeGraphic = () => (
  <svg viewBox="0 0 420 420" style={{ width: "100%", height: "auto" }}>
    <defs>
      <radialGradient id="globeGrad" cx="35%" cy="30%" r="75%">
        <stop offset="0%" stopColor="#4f9be0" />
        <stop offset="100%" stopColor="#0a2647" />
      </radialGradient>
      <linearGradient id="orbitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#b56a00" />
        <stop offset="50%" stopColor="#f0a500" />
        <stop offset="100%" stopColor="#ffce6b" />
      </linearGradient>
    </defs>

    <circle cx="210" cy="210" r="140" fill="url(#globeGrad)" opacity="0.95" />
    <g stroke="rgba(255,255,255,0.35)" fill="none" strokeWidth="1.2">
      <ellipse cx="210" cy="210" rx="140" ry="46" />
      <ellipse cx="210" cy="210" rx="140" ry="90" />
      <line x1="70" y1="210" x2="350" y2="210" />
      <ellipse cx="210" cy="210" rx="46" ry="140" />
      <ellipse cx="210" cy="210" rx="90" ry="140" />
    </g>

    <path
      d="M 40 260 C 140 340, 300 340, 390 190"
      stroke="url(#orbitGrad)"
      strokeWidth="14"
      strokeLinecap="round"
      fill="none"
    />

    <g transform="translate(360,150) rotate(-25)">
      <path d="M0 0 L34 6 L10 16 L14 30 L4 26 L-4 12 Z" fill="#1f6fc9" />
    </g>

    <circle cx="90" cy="90" r="5" fill="#f0a500" opacity="0.9" />
    <circle cx="345" cy="300" r="4" fill="#ffffff" opacity="0.6" />
    <circle cx="60" cy="330" r="3" fill="#ffffff" opacity="0.5" />
  </svg>
);

export default HeroSection;
