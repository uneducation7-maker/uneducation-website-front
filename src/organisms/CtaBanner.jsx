import { useNavigate } from "react-router-dom";
import Button from "../atoms/Button";

const CtaBanner = ({
  title = "Ready to unlock your next opportunity?",
  subtitle = "Talk to our counsellors and get a free shortlist of universities that fit you.",
}) => {
  const navigate = useNavigate();
  return (
    <section
      className="section"
      style={{
        background: "var(--gradient-navy)",
        textAlign: "center",
      }}
    >
      <div className="container" style={{ maxWidth: 640 }}>
        <h2 style={{ color: "var(--white)", fontSize: "2rem" }}>{title}</h2>
        <p style={{ color: "rgba(255,255,255,0.75)", marginTop: "14px" }}>{subtitle}</p>
        <div style={{ marginTop: "30px" }}>
          <Button variant="primary" onClick={() => navigate("/contact-us")}>
            Book Free Consultation
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CtaBanner;
