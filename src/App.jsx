import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import University from "./pages/University";
import WhereWeApplied from "./pages/WhereWeApplied";
import ContactUs from "./pages/ContactUs";
import StudentLogin from "./pages/student/StudentLogin";
import StudentRegister from "./pages/student/StudentRegister";
import StudentDashboard from "./pages/student/StudentDashboard";
import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import SEO from "./components/SEO";
const App = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about-us" element={<AboutUs />} />
    <Route path="/university" element={<University />} />
    <Route path="/where-we-applied" element={<WhereWeApplied />} />
    <Route path="/contact-us" element={<ContactUs />} />

    <Route path="/student/login" element={<StudentLogin />} />
    <Route path="/student/register" element={<StudentRegister />} />
    <Route
      path="/student/dashboard"
      element={
        <ProtectedRoute roles={["student", "admin"]} loginPath="/student/login">
          <StudentDashboard />
        </ProtectedRoute>
      }
    />

    <Route path="/admin/login" element={<AdminLogin />} />
    <Route
      path="/admin/dashboard"
      element={
        <ProtectedRoute roles={["admin"]} loginPath="/admin/login">
          <AdminDashboard />
        </ProtectedRoute>
      }
    />

    <Route path="*" element={<Home />} />
  </Routes>
);

export default App;
