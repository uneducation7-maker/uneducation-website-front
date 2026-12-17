import MainLayout from "../templates/MainLayout";
import AboutSection from "../organisms/AboutSection";
import CtaBanner from "../organisms/CtaBanner";

const AboutUs = () => (
  <MainLayout>
    <AboutSection />
    <CtaBanner
      title="Have questions about studying abroad?"
      subtitle="Our counsellors are ready to walk you through the process, step by step."
    />
  </MainLayout>
);

export default AboutUs;
