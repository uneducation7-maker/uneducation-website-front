import { useState } from "react";
import FormField from "../molecules/FormField";
import Button from "../atoms/Button";
import { useSubmitContact } from "../api/contactApi";

const COUNTRIES = [
  "Australia",
  "Canada",
  "United Kingdom",
  "United States",
  "Germany",
  "New Zealand",
  "Singapore",
  "Ireland",
];

const IELTS_BANDS = ["Below 5.5", "5.5", "6.0", "6.5", "7.0", "7.5", "8.0+", "Not taken yet"];

const initialState = {
  fullName: "",
  email: "",
  phone: "",
  ieltsScore: "",
  gpa: "",
  passedYear: "",
  country: "",
  interestedUniversity: "",
  message: "",
};

const ContactForm = () => {
  const [form, setForm] = useState(initialState);
  const { mutate, isPending, isSuccess, isError, error } = useSubmitContact();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    mutate(form, {
      onSuccess: () => setForm(initialState),
    });
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "var(--white)",
        borderRadius: "var(--radius-lg)",
        padding: "40px",
        boxShadow: "var(--shadow-soft)",
        border: "1px solid rgba(10,38,71,0.06)",
      }}
    >
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }} className="form-grid">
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
          as="select"
          id="ieltsScore"
          name="ieltsScore"
          label="IELTS Score"
          placeholder="Select your IELTS band"
          options={IELTS_BANDS}
          value={form.ieltsScore}
          onChange={handleChange}
          required
        />
        <FormField
          id="gpa"
          name="gpa"
          label="GPA / Percentage"
          placeholder="e.g. 3.4 or 78%"
          value={form.gpa}
          onChange={handleChange}
          required
        />
        <FormField
          id="passedYear"
          name="passedYear"
          label="Year Passed"
          placeholder="e.g. 2024"
          value={form.passedYear}
          onChange={handleChange}
          required
        />
        <FormField
          as="select"
          id="country"
          name="country"
          label="Preferred Country"
          placeholder="Select a country"
          options={COUNTRIES}
          value={form.country}
          onChange={handleChange}
          required
        />
        <FormField
          id="interestedUniversity"
          name="interestedUniversity"
          label="Interested University"
          placeholder="e.g. University of Melbourne"
          value={form.interestedUniversity}
          onChange={handleChange}
          required
        />
      </div>

      <div style={{ marginTop: "20px" }}>
        <FormField
          as="textarea"
          id="message"
          name="message"
          label="Anything else we should know?"
          placeholder="Optional message"
          rows={4}
          value={form.message}
          onChange={handleChange}
        />
      </div>

      <div style={{ marginTop: "26px" }}>
        <Button type="submit" variant="primary" fullWidth disabled={isPending}>
          {isPending ? "Submitting..." : "Submit Application"}
        </Button>
      </div>

      {isSuccess && (
        <p style={{ color: "#1a7f37", marginTop: "16px", fontSize: "0.9rem" }}>
          Thank you! Your application has been sent to our counselling team.
        </p>
      )}
      {isError && (
        <p style={{ color: "#c62828", marginTop: "16px", fontSize: "0.9rem" }}>
          {error?.response?.data?.message || "Something went wrong. Please try again."}
        </p>
      )}

      <style>{`
        @media (max-width: 640px) {
          .form-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </form>
  );
};

export default ContactForm;
