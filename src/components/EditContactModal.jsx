import { useEffect, useState } from "react";
import Button from "../atoms/Button";

const FIELDS = [
  { name: "fullName", label: "Full Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone" },
  { name: "ieltsScore", label: "IELTS Score", required: true },
  { name: "gpa", label: "GPA", required: true },
  { name: "passedYear", label: "Passed Year", required: true },
  { name: "country", label: "Country", required: true },
  { name: "interestedUniversity", label: "Interested University", required: true, wide: true },
];

const inputStyle = {
  width: "100%",
  padding: "10px 14px",
  borderRadius: "10px",
  border: "1.5px solid var(--slate-300)",
  fontSize: "0.9rem",
  fontFamily: "var(--font-body)",
  background: "var(--white)",
};

const labelStyle = {
  display: "block",
  marginBottom: "6px",
  fontSize: "0.78rem",
  fontWeight: 700,
  letterSpacing: "0.03em",
  textTransform: "uppercase",
  color: "var(--slate-600)",
  fontFamily: "var(--font-display)",
};

const toFormState = (contact) => ({
  fullName: contact?.fullName || "",
  email: contact?.email || "",
  phone: contact?.phone || "",
  ieltsScore: contact?.ieltsScore || "",
  gpa: contact?.gpa || "",
  passedYear: contact?.passedYear || "",
  country: contact?.country || "",
  interestedUniversity: contact?.interestedUniversity || "",
  message: contact?.message || "",
  emailStatus: contact?.emailStatus || "pending",
});

/**
 * Modal form for editing one application.
 *
 * @param {object}   contact  - the row being edited (null = closed)
 * @param {Function} onClose
 * @param {Function} onSave   - async ({ id, values }) => void
 * @param {boolean}  saving
 */
const EditContactModal = ({ contact, onClose, onSave, saving = false }) => {
  const [form, setForm] = useState(() => toFormState(contact));
  const [error, setError] = useState("");

  // Reload the form whenever a different row is opened.
  useEffect(() => {
    setForm(toFormState(contact));
    setError("");
  }, [contact]);

  // Escape closes the dialog — expected behaviour for a modal.
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && !saving) onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, saving]);

  if (!contact) return null;

  const handleChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    const missing = FIELDS.filter((f) => f.required && !form[f.name].trim());
    if (missing.length > 0) {
      setError(`${missing[0].label} is required.`);
      return;
    }

    try {
      await onSave({ id: contact._id, values: form });
    } catch (err) {
      const apiErrors = err?.response?.data?.errors;
      setError(apiErrors?.[0]?.msg || err?.response?.data?.message || "Could not save the changes.");
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Edit application"
      onMouseDown={(e) => {
        // Click on the backdrop (not the card) closes the modal.
        if (e.target === e.currentTarget && !saving) onClose();
      }}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(10,38,71,0.55)",
        backdropFilter: "blur(2px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "24px",
        zIndex: 100,
        overflowY: "auto",
      }}
    >
      <div
        style={{
          background: "var(--white)",
          borderRadius: "var(--radius-lg, 18px)",
          width: "100%",
          maxWidth: "720px",
          maxHeight: "92vh",
          overflowY: "auto",
          boxShadow: "0 30px 70px -20px rgba(0,0,0,0.45)",
        }}
      >
        <div
          style={{
            padding: "22px 26px",
            borderBottom: "1px solid rgba(10,38,71,0.08)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "16px",
          }}
        >
          <div>
            <h2 style={{ fontSize: "1.25rem", margin: 0 }}>Edit application</h2>
            <p style={{ fontSize: "0.82rem", color: "var(--slate-600)", margin: "4px 0 0" }}>
              Submitted {new Date(contact.createdAt).toLocaleString()}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close"
            style={{
              background: "transparent",
              border: "none",
              fontSize: "1.5rem",
              lineHeight: 1,
              cursor: saving ? "not-allowed" : "pointer",
              color: "var(--slate-600)",
            }}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} style={{ padding: "24px 26px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "16px",
            }}
          >
            {FIELDS.map((field) => (
              <div key={field.name} style={field.wide ? { gridColumn: "1 / -1" } : undefined}>
                <label htmlFor={`edit-${field.name}`} style={labelStyle}>
                  {field.label}
                  {field.required && <span style={{ color: "#c62828" }}> *</span>}
                </label>
                <input
                  id={`edit-${field.name}`}
                  name={field.name}
                  type={field.type || "text"}
                  value={form[field.name]}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
            ))}

            <div>
              <label htmlFor="edit-emailStatus" style={labelStyle}>
                Email Status
              </label>
              <select
                id="edit-emailStatus"
                name="emailStatus"
                value={form.emailStatus}
                onChange={handleChange}
                style={inputStyle}
              >
                <option value="pending">Pending</option>
                <option value="sent">Sent</option>
                <option value="failed">Failed</option>
              </select>
            </div>

            <div style={{ gridColumn: "1 / -1" }}>
              <label htmlFor="edit-message" style={labelStyle}>
                Message
              </label>
              <textarea
                id="edit-message"
                name="message"
                rows={4}
                value={form.message}
                onChange={handleChange}
                style={{ ...inputStyle, resize: "vertical" }}
              />
            </div>
          </div>

          {error && (
            <p style={{ color: "#c62828", fontSize: "0.86rem", marginTop: "16px" }}>{error}</p>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              gap: "12px",
              marginTop: "24px",
              flexWrap: "wrap",
            }}
          >
            <Button variant="subtle" onClick={onClose} disabled={saving}>
              Cancel
            </Button>
            <Button type="submit" variant="primary" disabled={saving}>
              {saving ? "Saving…" : "Save Changes"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditContactModal;
