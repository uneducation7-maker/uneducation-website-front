import InfoCard from "../molecules/InfoCard";
import Tag from "../atoms/Tag";

const SERVICES = [
  {
    icon: "🎓",
    title: "University Selection",
    description: "Personalised shortlists matched to your grades, budget and career goals.",
  },
  {
    icon: "📝",
    title: "Application Support",
    description: "SOPs, LORs and documentation prepared and reviewed end to end.",
  },
  {
    icon: "🗣️",
    title: "IELTS & Test Prep",
    description: "Structured coaching and mock tests to help you hit your target band.",
  },
  {
    icon: "✈️",
    title: "Visa & Pre-Departure",
    description: "Visa filing guidance, interview prep and pre-departure briefings.",
  },
];

const ServicesSection = () => (
  <section className="section" style={{ background: "var(--paper)" }}>
    <div className="container">
      <div style={{ maxWidth: 560, marginBottom: "48px" }}>
        <Tag>What We Do</Tag>
        <h2 style={{ fontSize: "2.1rem", marginTop: "16px" }}>
          Everything you need, from shortlist to boarding pass
        </h2>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "24px",
        }}
        className="services-grid"
      >
        {SERVICES.map((s) => (
          <InfoCard key={s.title} {...s} />
        ))}
      </div>

      <style>{`
        @media (max-width: 980px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .services-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  </section>
);

export default ServicesSection;
