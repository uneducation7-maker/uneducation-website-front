import Tag from "../atoms/Tag";
import TimelineStep from "../molecules/TimelineStep";

const APPLICATIONS = [
  { year: "2026", university: "University of Melbourne", country: "Australia", outcome: "18 offers issued" },
  { year: "2025", university: "University of Toronto", country: "Canada", outcome: "24 offers issued" },
  { year: "2025", university: "University of Manchester", country: "United Kingdom", outcome: "31 offers issued" },
  { year: "2024", university: "TU Munich", country: "Germany", outcome: "9 offers issued" },
  { year: "2024", university: "National University of Singapore", country: "Singapore", outcome: "12 offers issued" },
  { year: "2023", university: "University of Auckland", country: "New Zealand", outcome: "15 offers issued" },
];

const ApplicationsTimeline = () => (
  <section className="section">
    <div className="container" style={{ maxWidth: 760 }}>
      <Tag>Where We Applied</Tag>
      <h1 style={{ fontSize: "2.4rem", marginTop: "16px" }}>
        A track record of applications and offers
      </h1>
      <p style={{ marginTop: "14px", marginBottom: "48px" }}>
        A snapshot of the universities our students have applied to and been admitted into over
        recent intakes.
      </p>

      <div>
        {APPLICATIONS.map((a, i) => (
          <TimelineStep key={a.university + a.year} {...a} isLast={i === APPLICATIONS.length - 1} />
        ))}
      </div>
    </div>
  </section>
);

export default ApplicationsTimeline;
