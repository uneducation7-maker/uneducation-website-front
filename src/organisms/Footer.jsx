import Logo from "../atoms/Logo";
import { Link } from "react-router-dom";

const Footer = () => (
  <footer style={{ background: "var(--navy-950)", color: "rgba(255,255,255,0.7)", paddingTop: "56px" }}>
    <div
      className="container"
      style={{
        display: "grid",
        gridTemplateColumns: "1.4fr 1fr 1fr 1.2fr",
        gap: "36px",
        paddingBottom: "40px",
      }}
    >
      <div>
        <div
          style={{
            background: "rgba(255,255,255,0.96)",
            borderRadius: "14px",
            padding: "10px 14px",
            display: "inline-flex",
          }}
        >
          <Logo height={48} />
        </div>
        <p style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", marginTop: "16px", maxWidth: 280 }}>
          Unlocking Next Opportunity — guiding students from application to admission at
          universities worldwide.
        </p>
      </div>

      <div>
        <h4 style={{ color: "var(--white)", fontSize: "0.95rem", marginBottom: "16px" }}>Explore</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <Link to="/">Home</Link>
          <Link to="/about-us">About Us</Link>
          <Link to="/university">University</Link>
          <Link to="/where-we-applied">Where We Applied</Link>
        </div>
      </div>

      <div>
        <h4 style={{ color: "var(--white)", fontSize: "0.95rem", marginBottom: "16px" }}>Services</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <span>University Selection</span>
          <span>Application Support</span>
          <span>IELTS Guidance</span>
          <span>Visa Counselling</span>
        </div>
      </div>

      <div>
        <h4 style={{ color: "var(--white)", fontSize: "0.95rem", marginBottom: "16px" }}>Contact</h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", fontSize: "0.9rem" }}>
          <a href="mailto:uneducation7@gmail.com">uneducation7@gmail.com</a>
          <Link to="/contact-us">Book a free consultation →</Link>
        </div>
      </div>
    </div>

    <div
      style={{
        borderTop: "1px solid rgba(255,255,255,0.1)",
        padding: "18px 0",
        textAlign: "center",
        fontSize: "0.8rem",
      }}
    >
      © {new Date().getFullYear()} U.N. Education. All rights reserved.
    </div>

    <style>{`
      @media (max-width: 860px) {
        footer .container { grid-template-columns: 1fr 1fr !important; }
      }
    `}</style>
  </footer>
);

export default Footer;
