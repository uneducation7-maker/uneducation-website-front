import { useState, useEffect, useRef } from "react";
import Logo from "../atoms/Logo";
import NavItem from "../molecules/NavItem";
import Button from "../atoms/Button";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const LINKS = [
  { to: "/", label: "Home" },
  { to: "/about-us", label: "About Us" },
  { to: "/university", label: "University" },
  { to: "/where-we-applied", label: "Where We Applied" },
  { to: "/contact-us", label: "Contact Us" },
];

// Small avatar-style menu for a logged-in user, and a two-option dropdown
// ("Student Login" / "Admin Login") for a signed-out visitor. Kept as its
// own component so both the desktop and mobile nav can reuse it.
const AccountMenu = ({ mobile = false }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const ref = useRef(null);

  useEffect(() => {
    if (mobile) return undefined;
    const onClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [mobile]);

  const goTo = (path) => {
    setOpen(false);
    navigate(path);
  };

  const handleLogout = async () => {
    setOpen(false);
    await logout();
    navigate("/", { replace: true });
  };

  if (isAuthenticated) {
    const dashboardPath = user.role === "admin" ? "/admin/dashboard" : "/student/dashboard";

    if (mobile) {
      return (
        <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
          <Button variant="primary" fullWidth onClick={() => goTo(dashboardPath)}>
            {user.role === "admin" ? "Admin Dashboard" : "My Dashboard"}
          </Button>
          <Button variant="outline" fullWidth onClick={handleLogout}>
            Log Out
          </Button>
        </div>
      );
    }

    return (
      <div style={{ position: "relative" }} ref={ref}>
        <button
          onClick={() => setOpen((o) => !o)}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255,255,255,0.08)",
            border: "1px solid rgba(255,255,255,0.18)",
            borderRadius: "999px",
            padding: "6px 14px 6px 6px",
            cursor: "pointer",
          }}
        >
          <span
            aria-hidden
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "var(--gradient-gold)",
              color: "var(--navy-950)",
              fontFamily: "var(--font-display)",
              fontWeight: 700,
              fontSize: "0.8rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {(user.fullName || "U").charAt(0).toUpperCase()}
          </span>
          <span style={{ color: "var(--white)", fontSize: "0.88rem", fontWeight: 600 }}>
            {user.fullName?.split(" ")[0]}
          </span>
          <span style={{ color: "rgba(255,255,255,0.6)", fontSize: "0.7rem" }}>{open ? "▲" : "▼"}</span>
        </button>

        {open && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 10px)",
              right: 0,
              background: "var(--white)",
              borderRadius: "12px",
              boxShadow: "var(--shadow-soft)",
              minWidth: "190px",
              overflow: "hidden",
              zIndex: 60,
            }}
          >
            <button
              onClick={() => goTo(dashboardPath)}
              style={menuItemStyle}
            >
              {user.role === "admin" ? "Admin Dashboard" : "My Dashboard"}
            </button>
            <button onClick={handleLogout} style={{ ...menuItemStyle, color: "#c62828" }}>
              Log Out
            </button>
          </div>
        )}
      </div>
    );
  }

  if (mobile) {
    return (
      <div style={{ display: "flex", gap: "10px" }}>
        <Button variant="outline" fullWidth onClick={() => goTo("/student/login")}>
          Student Login
        </Button>
        <Button variant="ghost" fullWidth onClick={() => goTo("/admin/login")}>
          Admin Login
        </Button>
      </div>
    );
  }

  return (
    <div style={{ position: "relative" }} ref={ref}>
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "6px",
          background: "transparent",
          border: "1.5px solid rgba(255,255,255,0.35)",
          borderRadius: "999px",
          padding: "10px 18px",
          color: "var(--white)",
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "0.9rem",
          cursor: "pointer",
        }}
      >
        Login <span style={{ fontSize: "0.7rem" }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 10px)",
            right: 0,
            background: "var(--white)",
            borderRadius: "12px",
            boxShadow: "var(--shadow-soft)",
            minWidth: "190px",
            overflow: "hidden",
            zIndex: 60,
          }}
        >
          <button onClick={() => goTo("/student/login")} style={menuItemStyle}>
            🎓 Student Login
          </button>
          <button onClick={() => goTo("/admin/login")} style={menuItemStyle}>
            🔐 Admin Login
          </button>
        </div>
      )}
    </div>
  );
};

const menuItemStyle = {
  display: "block",
  width: "100%",
  textAlign: "left",
  padding: "13px 18px",
  background: "none",
  border: "none",
  borderBottom: "1px solid rgba(10,38,71,0.06)",
  color: "var(--navy-900)",
  fontFamily: "var(--font-body)",
  fontWeight: 600,
  fontSize: "0.88rem",
  cursor: "pointer",
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile menu is open so it doesn't fight
  // with the page behind it.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: "var(--navy-950)",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.1)" : "1px solid rgba(255,255,255,0.04)",
        boxShadow: scrolled ? "0 8px 24px -12px rgba(0,0,0,0.5)" : "none",
        transition: "background 0.2s ease, border-color 0.2s ease",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 24px",
          gap: "16px",
        }}
      >
        <div
          style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer", flexShrink: 0 }}
          onClick={() => navigate("/")}
        >
          {/* White chip behind the logo keeps its navy/gold artwork crisp against
              the dark navbar at every viewport instead of blending into it. */}
          <div
            className="navbar-logo-chip"
            style={{
              background: "rgba(255,255,255,0.96)",
              borderRadius: "12px",
              padding: "6px 10px",
              display: "flex",
              alignItems: "center",
              lineHeight: 0,
            }}
          >
            <Logo height={40} />
          </div>
        </div>

        <nav style={{ display: "flex", gap: "26px" }} className="nav-desktop">
          {LINKS.map((l) => (
            <NavItem key={l.to} to={l.to}>
              {l.label}
            </NavItem>
          ))}
        </nav>

        <div className="nav-desktop" style={{ display: "flex", alignItems: "center", gap: "14px" }}>
          <AccountMenu />
          <Button variant="primary" onClick={() => navigate("/contact-us")}>
            Apply Now
          </Button>
        </div>

        <button
          className="nav-mobile-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          style={{
            display: "none",
            background: "none",
            border: "1px solid rgba(255,255,255,0.3)",
            borderRadius: "8px",
            padding: "8px 12px",
            color: "var(--white)",
            fontSize: "1.2rem",
            flexShrink: 0,
          }}
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      <div
        className="nav-mobile-menu"
        style={{
          background: "var(--navy-950)",
          maxHeight: open ? "620px" : "0px",
          opacity: open ? 1 : 0,
          overflow: "hidden",
          transition: "max-height 0.32s ease, opacity 0.25s ease",
          borderTop: open ? "1px solid rgba(255,255,255,0.08)" : "none",
        }}
      >
        <div style={{ padding: "18px 24px 26px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {LINKS.map((l) => (
            <NavItem key={l.to} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </NavItem>
          ))}
          <Button
            variant="primary"
            fullWidth
            onClick={() => {
              setOpen(false);
              navigate("/contact-us");
            }}
          >
            Apply Now
          </Button>
          <div style={{ height: "1px", background: "rgba(255,255,255,0.1)", margin: "4px 0" }} />
          <AccountMenu mobile />
        </div>
      </div>

      <style>{`
        @media (max-width: 880px) {
          .nav-desktop { display: none !important; }
          .nav-mobile-toggle { display: inline-flex !important; }
        }
        @media (min-width: 881px) {
          .nav-mobile-menu { display: none !important; }
        }
        @media (max-width: 420px) {
          .navbar-logo-chip { padding: 5px 8px !important; }
        }
      `}</style>
    </header>
  );
};

export default Navbar;
