const InfoCard = ({ icon, title, description }) => (
  <div
    style={{
      background: "var(--white)",
      borderRadius: "var(--radius-md)",
      padding: "30px 26px",
      boxShadow: "var(--shadow-card)",
      border: "1px solid rgba(10,38,71,0.06)",
      height: "100%",
    }}
  >
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: "14px",
        background: "var(--gradient-navy)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "1.4rem",
        marginBottom: "18px",
      }}
    >
      {icon}
    </div>
    <h3 style={{ fontSize: "1.15rem", marginBottom: "10px" }}>{title}</h3>
    <p>{description}</p>
  </div>
);

export default InfoCard;
