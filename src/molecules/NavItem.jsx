import { NavLink } from "react-router-dom";

const NavItem = ({ to, children, onClick }) => (
  <NavLink
    to={to}
    onClick={onClick}
    style={({ isActive }) => ({
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: "0.95rem",
      color: isActive ? "var(--gold-500)" : "var(--white)",
      padding: "8px 4px",
      borderBottom: isActive ? "2px solid var(--gold-500)" : "2px solid transparent",
      transition: "color 0.15s ease",
    })}
  >
    {children}
  </NavLink>
);

export default NavItem;
