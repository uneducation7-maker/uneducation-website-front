const Label = ({ htmlFor, children }) => (
  <label
    htmlFor={htmlFor}
    style={{
      display: "block",
      marginBottom: "6px",
      fontSize: "0.85rem",
      fontWeight: 600,
      color: "var(--navy-800)",
    }}
  >
    {children}
  </label>
);

export default Label;
