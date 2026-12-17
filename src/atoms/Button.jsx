const VARIANT_STYLES = {
  primary: {
    background: "var(--gradient-gold)",
    color: "var(--navy-950)",
    border: "none",
  },
  outline: {
    background: "transparent",
    color: "var(--white)",
    border: "1.5px solid rgba(255,255,255,0.55)",
  },
  ghost: {
    background: "rgba(255,255,255,0.08)",
    color: "var(--white)",
    border: "1px solid rgba(255,255,255,0.2)",
  },
  // For use on light/white backgrounds (dashboard cards, tables) — the
  // existing "outline"/"ghost" variants are white-on-transparent and were
  // designed for the navy navbar, so they'd be invisible here.
  subtle: {
    background: "var(--white)",
    color: "var(--navy-800)",
    border: "1.5px solid var(--slate-300)",
  },
  // Destructive actions (delete a row / delete the selection).
  danger: {
    background: "var(--white)",
    color: "#c62828",
    border: "1.5px solid rgba(198,40,40,0.4)",
  },
};

// Compact sizing for buttons that sit inside table rows.
const SIZE_STYLES = {
  md: { padding: "13px 28px", fontSize: "0.95rem" },
  sm: { padding: "7px 14px", fontSize: "0.8rem" },
};

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  disabled = false,
  fullWidth = false,
  size = "md",
  title,
}) => (
  <button
    type={type}
    onClick={onClick}
    disabled={disabled}
    title={title}
    style={{
      ...VARIANT_STYLES[variant],
      ...SIZE_STYLES[size],
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      borderRadius: "999px",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.6 : 1,
      width: fullWidth ? "100%" : "auto",
      transition: "transform 0.15s ease, box-shadow 0.15s ease",
      boxShadow: variant === "primary" ? "0 10px 24px -8px rgba(217,130,12,0.55)" : "none",
    }}
    onMouseEnter={(e) => {
      if (!disabled) e.currentTarget.style.transform = "translateY(-2px)";
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.transform = "translateY(0)";
    }}
  >
    {children}
  </button>
);

export default Button;
