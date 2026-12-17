import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import AuthLayout from "../../templates/AuthLayout";
import FormField from "../../molecules/FormField";
import Button from "../../atoms/Button";
import GoogleSignInButton, { AuthDivider } from "../../components/GoogleSignInButton";
import { useAuth } from "../../context/AuthContext";

const StudentLogin = () => {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const goToDashboard = (user) => {
    const redirectTo =
      location.state?.from || (user.role === "admin" ? "/admin/dashboard" : "/student/dashboard");
    navigate(redirectTo, { replace: true });
  };

  // Google hands us a signed ID token; the backend verifies it and creates the
  // student account automatically on first sign-in.
  const handleGoogleCredential = async (credential) => {
    setError("");
    setSubmitting(true);
    try {
      const user = await loginWithGoogle({ credential });
      goToDashboard(user);
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      const user = await login({ ...form, as: "student" });
      goToDashboard(user);
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Student Portal"
      title="Welcome back"
      subtitle="Log in to track the status of your applications."
      footer={
        <>
          <span style={{ color: "var(--slate-600)" }}>New here? </span>
          <Link to="/student/register" style={{ color: "var(--blue-600)", fontWeight: 600 }}>
            Create a student account
          </Link>
          <div style={{ marginTop: "12px" }}>
            <Link to="/admin/login" style={{ color: "var(--slate-600)", fontSize: "0.85rem" }}>
              Are you an admin? Sign in here →
            </Link>
          </div>
        </>
      }
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <FormField
          id="email"
          name="email"
          type="email"
          label="Email Address"
          placeholder="you@example.com"
          value={form.email}
          onChange={handleChange}
          required
        />
        <FormField
          id="password"
          name="password"
          type="password"
          label="Password"
          placeholder="Your password"
          value={form.password}
          onChange={handleChange}
          required
        />
        {error && <p style={{ color: "#c62828", fontSize: "0.88rem" }}>{error}</p>}
        <Button type="submit" variant="primary" fullWidth disabled={submitting}>
          {submitting ? "Logging in..." : "Log In"}
        </Button>
      </form>

      <AuthDivider />
      <GoogleSignInButton
        text="signin_with"
        disabled={submitting}
        onCredential={handleGoogleCredential}
        onError={setError}
      />
    </AuthLayout>
  );
};

export default StudentLogin;
