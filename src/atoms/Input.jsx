const Input = ({ id, name, type = "text", value, onChange, placeholder, required = false }) => (
  <input
    id={id}
    name={name}
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    required={required}
    style={{
      width: "100%",
      padding: "13px 16px",
      borderRadius: "10px",
      border: "1.5px solid var(--slate-300)",
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      color: "var(--ink)",
      background: "var(--white)",
      transition: "border-color 0.15s ease",
    }}
    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--blue-600)")}
    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--slate-300)")}
  />
);

export default Input;
