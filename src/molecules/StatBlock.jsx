const StatBlock = ({ value, label, light = false }) => (
  <div>
    <div
      style={{
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: "2.1rem",
        background: "var(--gradient-gold)",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {value}
    </div>
    <div
      style={{
        fontSize: "0.85rem",
        color: light ? "rgba(255,255,255,0.75)" : "var(--slate-600)",
        marginTop: "4px",
      }}
    >
      {label}
    </div>
  </div>
);

export default StatBlock;
