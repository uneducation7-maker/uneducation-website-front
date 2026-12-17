const Select = ({ id, name, value, onChange, options = [], placeholder, required = false }) => (
  <select
    id={id}
    name={name}
    value={value}
    onChange={onChange}
    required={required}
    style={{
      width: "100%",
      padding: "13px 16px",
      borderRadius: "10px",
      border: "1.5px solid var(--slate-300)",
      fontFamily: "var(--font-body)",
      fontSize: "0.95rem",
      color: value ? "var(--ink)" : "var(--slate-600)",
      background: "var(--white)",
    }}
  >
    <option value="" disabled>
      {placeholder}
    </option>
    {options.map((opt) => (
      <option key={opt} value={opt}>
        {opt}
      </option>
    ))}
  </select>
);

export default Select;
