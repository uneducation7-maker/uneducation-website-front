import { useNavigate } from "react-router-dom";
import Logo from "../atoms/Logo";
import Button from "../atoms/Button";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = ({ eyebrow, title, subtitle, actions, children }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/", { replace: true });
  };

  return (
    <div style={{ minHeight: "100vh", background: "var(--paper)" }}>
      <header
        style={{
          background: "var(--navy-950)",
          padding: "16px 24px",
          position: "sticky",
          top: 0,
          zIndex: 30,
          boxShadow: "0 8px 24px -14px rgba(0,0,0,0.5)",
        }}
      >
        <div
          className="container dashboard-topbar"
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "16px" }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px", cursor: "pointer" }} onClick={() => navigate("/")}>
            <div style={{ background: "rgba(255,255,255,0.95)", borderRadius: "10px", padding: "6px 10px" }}>
              <Logo height={30} />
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
            <div style={{ textAlign: "right" }} className="dashboard-user-info">
              <p style={{ color: "var(--white)", fontWeight: 600, fontSize: "0.9rem", margin: 0 }}>{user?.fullName}</p>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: "0.75rem", margin: 0, textTransform: "capitalize" }}>
                {user?.role}
              </p>
            </div>
            <Button variant="outline" onClick={handleLogout}>
              Log Out
            </Button>
          </div>
        </div>
      </header>

      <main className="container" style={{ padding: "40px 24px 64px" }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: "16px",
            marginBottom: "32px",
          }}
        >
          <div>
            {eyebrow && (
              <span
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 700,
                  fontSize: "0.8rem",
                  letterSpacing: "0.06em",
                  textTransform: "uppercase",
                  color: "var(--gold-600)",
                }}
              >
                {eyebrow}
              </span>
            )}
            <h1 style={{ fontSize: "2rem", marginTop: "6px" }}>{title}</h1>
            {subtitle && <p style={{ marginTop: "8px", maxWidth: "560px" }}>{subtitle}</p>}
          </div>
          {actions && <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>{actions}</div>}
        </div>

        {children}
      </main>

      <style>{`
        @media (max-width: 640px) {
          .dashboard-user-info { display: none; }
        }
      `}</style>
    </div>
  );
};

export default DashboardLayout;
