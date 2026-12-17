const ITEMS = [
  { label: "Email", value: "uneducation7@gmail.com", href: "mailto:uneducation7@gmail.com" },
  { label: "Office Hours", value: "Sun – Fri, 10:00 AM – 6:00 PM" },
  { label: "Response Time", value: "Within 24 hours on business days" },
];

const ContactInfoPanel = () => (
  <div
    style={{
      background: "var(--gradient-navy)",
      borderRadius: "var(--radius-lg)",
      padding: "40px",
      color: "var(--white)",
      height: "100%",
    }}
  >
    <h2 style={{ color: "var(--white)", fontSize: "1.6rem" }}>Let's plan your next step</h2>
    <p style={{ color: "rgba(255,255,255,0.75)", marginTop: "14px" }}>
      Fill out the form with your academic details and our counsellors will reach out with
      university matches and next steps.
    </p>

    <div style={{ marginTop: "34px", display: "flex", flexDirection: "column", gap: "24px" }}>
      {ITEMS.map((item) => (
        <div key={item.label}>
          <div style={{ fontSize: "0.78rem", color: "var(--gold-300)", fontWeight: 700 }}>
            {item.label}
          </div>
          {item.href ? (
            <a href={item.href} style={{ fontSize: "1rem", marginTop: "4px", display: "block" }}>
              {item.value}
            </a>
          ) : (
            <div style={{ fontSize: "1rem", marginTop: "4px" }}>{item.value}</div>
          )}
        </div>
      ))}
    </div>
  </div>
);

export default ContactInfoPanel;
