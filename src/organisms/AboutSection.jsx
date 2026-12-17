import Tag from "../atoms/Tag";
import StatBlock from "../molecules/StatBlock";

const VALUES = [
  {
    title: "Honest guidance",
    text: "We recommend universities that fit your profile — not the ones that pay the highest commission.",
  },
  {
    title: "Hands-on support",
    text: "One counsellor follows your file from first consultation to visa stamping.",
  },
  {
    title: "Global network",
    text: "Direct partnerships with universities across the UK, Australia, Canada, Europe and Asia.",
  },
];

const AboutSection = () => (
  <>
    <section
      className="section"
      style={{ background: "var(--gradient-navy)", paddingBottom: "72px" }}
    >
      <div className="container" style={{ maxWidth: 780 }}>
        <Tag>About U.N. Education</Tag>
        <h1 style={{ color: "var(--white)", fontSize: "2.6rem", marginTop: "18px" }}>
          We help ambitious students unlock their next opportunity abroad
        </h1>
        <p style={{ color: "rgba(255,255,255,0.78)", marginTop: "18px", fontSize: "1.05rem" }}>
          U.N. Education was founded to close the gap between talented students and the
          universities that are the right fit for them — with clear advice, honest timelines,
          and support that doesn't stop at the offer letter.
        </p>

        <div style={{ display: "flex", gap: "48px", marginTop: "44px", flexWrap: "wrap" }}>
          <StatBlock value="8+" label="Years of Experience" light />
          <StatBlock value="1,200+" label="Students Placed" light />
          <StatBlock value="96%" label="Visa Success Rate" light />
        </div>
      </div>
    </section>

    <section className="section">
      <div className="container">
        <div style={{ maxWidth: 560, marginBottom: "44px" }}>
          <Tag>Our Values</Tag>
          <h2 style={{ fontSize: "2rem", marginTop: "16px" }}>What guides how we counsel</h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "24px",
          }}
          className="values-grid"
        >
          {VALUES.map((v, i) => (
            <div
              key={v.title}
              style={{
                background: "var(--white)",
                borderRadius: "var(--radius-md)",
                padding: "28px",
                boxShadow: "var(--shadow-card)",
                borderTop: "4px solid",
                borderImage: "var(--gradient-gold) 1",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 800,
                  color: "var(--gold-600)",
                  fontSize: "1.4rem",
                  marginBottom: "10px",
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "10px" }}>{v.title}</h3>
              <p style={{ fontSize: "0.92rem" }}>{v.text}</p>
            </div>
          ))}
        </div>

        <style>{`
          @media (max-width: 900px) {
            .values-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  </>
);

export default AboutSection;
