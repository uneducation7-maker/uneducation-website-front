import Tag from "../atoms/Tag";
import UniversityCard from "../molecules/UniversityCard";

const UNIVERSITIES = [
  { name: "University of Melbourne", country: "Australia", initials: "UM", programs: "Business, Engineering, IT, Health Sciences" },
  { name: "University of Toronto", country: "Canada", initials: "UT", programs: "Computer Science, Commerce, Applied Sciences" },
  { name: "University of Manchester", country: "United Kingdom", initials: "MU", programs: "Engineering, Data Science, Law" },
  { name: "TU Munich", country: "Germany", initials: "TM", programs: "Mechanical Engineering, Robotics, Informatics" },
  { name: "National University of Singapore", country: "Singapore", initials: "NS", programs: "Business Analytics, Computing, Finance" },
  { name: "University of Auckland", country: "New Zealand", initials: "AU", programs: "Hospitality, Nursing, Engineering" },
];

const UniversityGrid = () => (
  <section className="section">
    <div className="container">
      <div style={{ maxWidth: 620, marginBottom: "44px" }}>
        <Tag>Partner Universities</Tag>
        <h1 style={{ fontSize: "2.4rem", marginTop: "16px" }}>
          Direct pathways into universities that fit your goals
        </h1>
        <p style={{ marginTop: "14px" }}>
          A sample of institutions we regularly place students into. Your counsellor will build
          a full shortlist matched to your grades, budget and preferred country.
        </p>
      </div>

      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "24px" }}
        className="university-grid"
      >
        {UNIVERSITIES.map((u) => (
          <UniversityCard key={u.name} {...u} />
        ))}
      </div>

      <style>{`
        @media (max-width: 980px) {
          .university-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 620px) {
          .university-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  </section>
);

export default UniversityGrid;
