import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthLayout from "../../templates/AuthLayout";
import FormField from "../../molecules/FormField";
import Button from "../../atoms/Button";
import GoogleSignInButton, { AuthDivider } from "../../components/GoogleSignInButton";
import { useAuth } from "../../context/AuthContext";

const initialState = { fullName: "", email: "", phone: "", password: "", confirmPassword: "" };

const StudentRegister = () => {
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState(initialState);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  // Signing up with Google needs no password at all — the backend creates the
  // student record straight from the verified Google profile.
  const handleGoogleCredential = async (credential) => {
    setError("");
    setSubmitting(true);
    try {
      await loginWithGoogle({ credential });
      navigate("/student/dashboard", { replace: true });
    } finally {
      setSubmitting(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setSubmitting(true);
    try {
      await register({
        fullName: form.fullName,
        email: form.email,
        phone: form.phone,
        password: form.password,
      });
      navigate("/student/dashboard", { replace: true });
    } catch (err) {
      setError(err?.response?.data?.message || "Could not create your account.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AuthLayout
      eyebrow="Student Portal"
      title="Create your account"
      subtitle="Register to submit and track your university applications."
      footer={
        <>
          <span style={{ color: "var(--slate-600)" }}>Already have an account? </span>
          <Link to="/student/login" style={{ color: "var(--blue-600)", fontWeight: 600 }}>
            Log in
          </Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <FormField
          id="fullName"
          name="fullName"
          label="Full Name"
          placeholder="Your full name"
          value={form.fullName}
          onChange={handleChange}
          required
        />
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
          id="phone"
          name="phone"
          label="Phone Number"
          placeholder="Optional"
          value={form.phone}
          onChange={handleChange}
        />
        <FormField
          id="password"
          name="password"
          type="password"
          label="Password"
          placeholder="At least 8 characters"
          value={form.password}
          onChange={handleChange}
          required
        />
        <FormField
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm Password"
          placeholder="Re-enter your password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        {error && <p style={{ color: "#c62828", fontSize: "0.88rem" }}>{error}</p>}
        <Button type="submit" variant="primary" fullWidth disabled={submitting}>
          {submitting ? "Creating account..." : "Create Account"}
        </Button>
      </form>

      <AuthDivider />
      <GoogleSignInButton
        text="signup_with"
        disabled={submitting}
        onCredential={handleGoogleCredential}
        onError={setError}
      />
    </AuthLayout>
  );
};

export default StudentRegister;
