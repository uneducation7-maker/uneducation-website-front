import MainLayout from "../templates/MainLayout";
import ContactForm from "../organisms/ContactForm";
import ContactInfoPanel from "../organisms/ContactInfoPanel";
import Tag from "../atoms/Tag";

const ContactUs = () => (
  <MainLayout>
    <section className="section">
      <div className="container">
        <div style={{ maxWidth: 620, marginBottom: "44px" }}>
          <Tag>Contact Us</Tag>
          <h1 style={{ fontSize: "2.3rem", marginTop: "16px" }}>
            Start your application today
          </h1>
          <p style={{ marginTop: "14px" }}>
            Tell us about your academics and where you'd like to study — this goes straight to
            our counselling team.
          </p>
        </div>

        <div
          style={{ display: "grid", gridTemplateColumns: "0.85fr 1.15fr", gap: "32px" }}
          className="contact-grid"
        >
          <ContactInfoPanel />
          <ContactForm />
        </div>

        <style>{`
          @media (max-width: 900px) {
            .contact-grid { grid-template-columns: 1fr !important; }
          }
        `}</style>
      </div>
    </section>
  </MainLayout>
);

export default ContactUs;
