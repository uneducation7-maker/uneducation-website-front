import logo from "../assets/logo.png";

// The source artwork is a square PNG with a flat white background (not
// transparent), so it's always rendered inside a rounded white "chip" by its
// callers (Navbar, Footer, AuthLayout, DashboardLayout) rather than placed
// directly on a navy background — otherwise it shows up as a harsh white
// rectangle instead of a deliberately framed mark. `width: auto` keeps the
// original aspect ratio locked at every height so it's never stretched.
const Logo = ({ height = 48, className }) => (
  <img
    src={logo}
    alt="U.N. Education — Unlocking Next Opportunity"
    className={className}
    style={{ height, width: "auto", display: "block", objectFit: "contain" }}
  />
);

export default Logo;
