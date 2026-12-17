const Tag = ({ children, light = false }) => (
  <span
    style={{
      display: "inline-block",
      padding: "6px 16px",
      borderRadius: "999px",
      fontSize: "0.8rem",
      fontWeight: 700,
      fontFamily: "var(--font-display)",
      color: light ? "var(--navy-950)" : "var(--gold-600)",
      background: light ? "var(--gold-300)" : "rgba(240,165,0,0.12)",
    }}
  >
    {children}
  </span>
);

export default Tag;
