const TimelineStep = ({ year, country, university, outcome, isLast }) => (
  <div style={{ display: "flex", gap: "22px" }}>
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      <div
        style={{
          width: 14,
          height: 14,
          borderRadius: "50%",
          background: "var(--gradient-gold)",
          flexShrink: 0,
          marginTop: "6px",
        }}
      />
      {!isLast && (
        <div style={{ width: 2, flex: 1, background: "var(--slate-300)", marginTop: "4px" }} />
      )}
    </div>
    <div style={{ paddingBottom: "36px" }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, color: "var(--gold-600)", fontSize: "0.85rem" }}>
        {year}
      </div>
      <h3 style={{ fontSize: "1.1rem", margin: "6px 0" }}>{university}</h3>
      <p style={{ fontSize: "0.9rem" }}>
        {country} · {outcome}
      </p>
    </div>
  </div>
);

export default TimelineStep;
