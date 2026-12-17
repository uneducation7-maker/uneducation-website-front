import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../templates/DashboardLayout";
import Button from "../../atoms/Button";
import { useMyApplications } from "../../api/contactApi";
import { useAuth } from "../../context/AuthContext";

const STATUS_STYLES = {
  sent: { bg: "rgba(26,127,55,0.1)", color: "#1a7f37", label: "Received by our team" },
  failed: { bg: "rgba(217,130,12,0.12)", color: "var(--gold-700)", label: "Saved — follow-up pending" },
  pending: { bg: "rgba(31,111,201,0.1)", color: "var(--blue-600)", label: "Processing" },
};

const StatusTag = ({ status }) => {
  const s = STATUS_STYLES[status] || STATUS_STYLES.pending;
  return (
    <span
      style={{
        display: "inline-block",
        padding: "6px 16px",
        borderRadius: "999px",
        fontSize: "0.78rem",
        fontWeight: 700,
        fontFamily: "var(--font-display)",
        background: s.bg,
        color: s.color,
        whiteSpace: "nowrap",
      }}
    >
      {s.label}
    </span>
  );
};

const StudentDashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { data, isLoading, isError } = useMyApplications();
  const applications = data?.data || [];

  return (
    <DashboardLayout
      eyebrow="Student Portal"
      title={`Welcome, ${user?.fullName?.split(" ")[0] || "Student"}`}
      subtitle="Here's every application you've submitted through U.N. Education."
      actions={
        <Button variant="primary" onClick={() => navigate("/contact-us")}>
          + Submit New Application
        </Button>
      }
    >
      {isLoading && <p style={{ color: "var(--slate-600)" }}>Loading your applications…</p>}
      {isError && <p style={{ color: "#c62828" }}>Couldn't load your applications right now.</p>}

      {!isLoading && !isError && applications.length === 0 && (
        <div
          style={{
            background: "var(--white)",
            borderRadius: "var(--radius-lg)",
            padding: "48px 32px",
            textAlign: "center",
            boxShadow: "var(--shadow-card)",
            border: "1px solid rgba(10,38,71,0.06)",
          }}
        >
          <p style={{ fontSize: "1.05rem", marginBottom: "18px" }}>
            You haven't submitted an application yet. Note: applications are matched to your
            account by the email address you register with.
          </p>
          <Button variant="primary" onClick={() => navigate("/contact-us")}>
            Submit Your First Application
          </Button>
        </div>
      )}

      <div style={{ display: "grid", gap: "18px" }}>
        {applications.map((app) => (
          <div
            key={app._id}
            style={{
              background: "var(--white)",
              borderRadius: "var(--radius-md)",
              padding: "24px 26px",
              boxShadow: "var(--shadow-card)",
              border: "1px solid rgba(10,38,71,0.06)",
              display: "flex",
              justifyContent: "space-between",
              gap: "16px",
              flexWrap: "wrap",
            }}
          >
            <div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: "6px" }}>{app.interestedUniversity}</h3>
              <p style={{ fontSize: "0.9rem" }}>
                {app.country} · IELTS {app.ieltsScore} · GPA {app.gpa} · Passed {app.passedYear}
              </p>
              <p style={{ fontSize: "0.8rem", color: "var(--slate-600)", marginTop: "8px" }}>
                Submitted {new Date(app.createdAt).toLocaleDateString()}
              </p>
            </div>
            <div style={{ display: "flex", alignItems: "center" }}>
              <StatusTag status={app.emailStatus} />
            </div>
          </div>
        ))}
      </div>
    </DashboardLayout>
  );
};

export default StudentDashboard;
