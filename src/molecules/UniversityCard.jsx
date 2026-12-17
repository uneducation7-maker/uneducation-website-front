const UniversityCard = ({ name, country, programs, initials }) => (
  <div
    style={{
      background: "var(--white)",
      borderRadius: "var(--radius-md)",
      overflow: "hidden",
      boxShadow: "var(--shadow-card)",
      border: "1px solid rgba(10,38,71,0.06)",
    }}
  >
    <div
      style={{
        height: 92,
        background: "var(--gradient-navy)",
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "0 22px",
      }}
    >
      <div
        style={{
          width: 46,
          height: 46,
          borderRadius: "12px",
          background: "var(--gradient-gold)",
          color: "var(--navy-950)",
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {initials}
      </div>
      <div>
        <div style={{ color: "var(--white)", fontFamily: "var(--font-display)", fontWeight: 700 }}>
          {name}
        </div>
        <div style={{ color: "var(--blue-200)", fontSize: "0.82rem" }}>{country}</div>
      </div>
    </div>
    <div style={{ padding: "18px 22px 22px" }}>
      <p style={{ fontSize: "0.9rem" }}>{programs}</p>
    </div>
  </div>
);

export default UniversityCard;
