import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../templates/AuthLayout";
import FormField from "../../molecules/FormField";
import Button from "../../atoms/Button";
import GoogleSignInButton, { AuthDivider } from "../../components/GoogleSignInButton";
import { useAuth } from "../../context/AuthContext";

const AdminLogin = () => {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  // `as: "admin"` makes the backend reject any Google account that isn't
  // already an admin — signing in with Google can never CREATE an admin.
  const handleGoogleCredential = async (credential) => {
    setError("");
    setSubmitting(true);
    try {
      await loginWithGoogle({ credential, as: "admin" });
      navigate("/admin/dashboard", { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSubmitting(true);
    try {
      await login({ ...form, as: "admin" });
      navigate("/admin/dashboard", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Invalid email or password.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Admin Panel"
      title="Admin sign in"
      subtitle="Restricted access — authorized U.N. Education staff only."
      footer={
        <Link to="/student/login" style={{ color: "var(--slate-600)", fontSize: "0.85rem" }}>
          ← Back to student login
        </Link>
      }
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
        <FormField
          id="email"
          name="email"
          type="email"
          label="Admin Email"
          placeholder="admin@uneducation.example"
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
          {submitting ? "Signing in..." : "Sign In"}
        </Button>
      </form>

      <AuthDivider />
      <GoogleSignInButton
        text="signin_with"
        disabled={submitting}
        onCredential={handleGoogleCredential}
        onError={setError}
      />
      <p style={{ marginTop: "12px", fontSize: "0.78rem", color: "var(--slate-600)", textAlign: "center" }}>
        Only Google accounts already registered as admins can sign in here.
      </p>
    </AuthLayout>
  );
};

export default AdminLogin;
