import { Link } from "react-router-dom";
import Logo from "../atoms/Logo";

// Split-screen auth shell: gradient brand panel on the left (hidden on small
// screens so the form gets full width on mobile), form panel on the right.
const AuthLayout = ({ eyebrow, title, subtitle, children, footer }) => (
  <div style={{ minHeight: "100vh", display: "flex" }} className="auth-shell">
    <div
      className="auth-brand-panel"
      style={{
        flex: "0 0 42%",
        background: "var(--gradient-navy)",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "44px 48px",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "-120px",
          right: "-120px",
          width: "360px",
          height: "360px",
          borderRadius: "50%",
          background: "var(--gradient-gold)",
          opacity: 0.18,
          filter: "blur(10px)",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-140px",
          left: "-80px",
          width: "320px",
          height: "320px",
          borderRadius: "50%",
          background: "var(--blue-400)",
          opacity: 0.16,
          filter: "blur(10px)",
        }}
      />

      <Link to="/" style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            background: "rgba(255,255,255,0.95)",
            borderRadius: "16px",
            padding: "10px 16px",
            display: "inline-flex",
          }}
        >
          <Logo height={40} />
        </div>
      </Link>

      <div style={{ position: "relative", zIndex: 2 }}>
        <h2 style={{ color: "var(--white)", fontSize: "2.1rem", maxWidth: "380px", lineHeight: 1.2 }}>
          Unlocking your next opportunity, one application at a time.
        </h2>
        <p style={{ color: "rgba(255,255,255,0.75)", marginTop: "16px", maxWidth: "360px" }}>
          Track applications, manage inquiries, and stay connected — whether you're a student
          on your way abroad or part of the U.N. Education team.
        </p>
      </div>

      <p style={{ color: "rgba(255,255,255,0.45)", fontSize: "0.8rem", position: "relative", zIndex: 2 }}>
        © {new Date().getFullYear()} U.N. Education
      </p>
    </div>

    <div
      className="auth-form-panel"
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "32px 24px",
        background: "var(--paper)",
      }}
    >
      <div style={{ width: "100%", maxWidth: "420px" }}>
        <div className="auth-mobile-logo" style={{ display: "none", marginBottom: "24px" }}>
          <Logo height={40} />
        </div>

        {eyebrow && (
          <span
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.8rem",
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "var(--gold-600)",
            }}
          >
            {eyebrow}
          </span>
        )}
        <h1 style={{ fontSize: "1.9rem", marginTop: "8px" }}>{title}</h1>
        {subtitle && <p style={{ marginTop: "10px", marginBottom: "28px" }}>{subtitle}</p>}

        <div style={{ marginTop: subtitle ? 0 : "24px" }}>{children}</div>

        {footer && <div style={{ marginTop: "24px", textAlign: "center", fontSize: "0.9rem" }}>{footer}</div>}
      </div>
    </div>

    <style>{`
      @media (max-width: 880px) {
        .auth-brand-panel { display: none !important; }
        .auth-mobile-logo { display: block !important; }
      }
    `}</style>
  </div>
);

export default AuthLayout;
