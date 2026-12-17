import MainLayout from "../templates/MainLayout";
import HeroSection from "../organisms/HeroSection";
import ServicesSection from "../organisms/ServicesSection";
import CtaBanner from "../organisms/CtaBanner";
import SEO from "../components/SEO";
SEO
const Home = () => (

  <MainLayout>
    <SEO title="Home" description="Welcome to U.N. Education Nepal" />
    <HeroSection />
    <ServicesSection />
    <CtaBanner />
  </MainLayout>
);

export default Home;
