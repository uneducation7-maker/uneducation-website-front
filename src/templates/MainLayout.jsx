import Navbar from "../organisms/Navbar";
import Footer from "../organisms/Footer";

const MainLayout = ({ children }) => (
  <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
    <Navbar />
    <main style={{ flex: 1 }}>{children}</main>
    <Footer />
  </div>
);

export default MainLayout;
