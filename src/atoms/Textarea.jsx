const Textarea = ({ id, name, value, onChange, placeholder, rows = 4 }) => (
  <textarea
    id={id}
    name={name}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    rows={rows}
    style={{
      width: "100%",
      padding: "13px 16px",
      borderRadius: "10px",
      border: "1.5px solid var(--slate-300)",
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      color: "var(--ink)",
      background: "var(--white)",
      resize: "vertical",
    }}
  />
);

export default Textarea;
