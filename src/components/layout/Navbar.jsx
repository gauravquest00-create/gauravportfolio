// src/components/layout/Navbar.jsx
import { useState, useContext, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ThemeContext } from "../../context/ThemeContext";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useContext(ThemeContext);

  const navLinks = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "PROJECTS", path: "/projects" },
    { name: "SKILLS", path: "/skills" },
    { name: "CONTACT", path: "/contact" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 1000,
        backdropFilter: isScrolled ? "blur(12px)" : "blur(0px)",
        backgroundColor: isScrolled ? "var(--bg-navbar)" : "transparent",
        borderBottom: isScrolled ? "1px solid var(--border-color)" : "none",
        boxShadow: isScrolled ? "0 4px 20px rgba(0,0,0,0.1)" : "none",
        transition: "background-color 0.4s ease, backdrop-filter 0.4s ease, border-bottom 0.4s ease, box-shadow 0.4s ease",
      }}
    >
      <div
        className="container"
        style={{
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {/* Logo – theme-aware */}
        <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
          {/* Option 1: Single logo with CSS invert for light theme */}
          <img
            src="/navlogo.png"
            alt="Gaurav Logo"
            style={{
              height: "40px",
              width: "auto",
              objectFit: "contain",
              filter: theme === "light" ? "invert(1)" : "none", // 👈 invert in light theme
              transition: "filter 0.3s ease",
            }}
          />
          <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center" }}>
  <p style={{ color: "var(--primary-color)", fontSize: "1.6rem", fontWeight: "bold", margin: 0 }}>
    Gaurav
  </p>
</Link>
          {/* 
            Option 2 (alternative): Use separate logos 
            <img 
              src={theme === 'dark' ? '/navlogo-dark.png' : '/navlogo-light.png'} 
              alt="Gaurav Logo" 
              style={{ height: '40px', width: 'auto', objectFit: 'contain' }} 
            />
          */}
        </Link>

        {/* Desktop Menu */}
        <div
          style={{
            display: "flex",
            gap: "2rem",
            alignItems: "center",
          }}
          className="desktop-menu"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              style={{
                color: location.pathname === link.path ? "var(--primary-color)" : "var(--text-primary)",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontWeight: "500",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--primary-color)")}
              onMouseLeave={(e) =>
                (e.target.style.color =
                  location.pathname === link.path ? "var(--primary-color)" : "var(--text-primary)")
              }
            >
              {link.name}
            </Link>
          ))}
          
          {/* Theme Toggle Button with Animation */}
          <motion.button
            onClick={toggleTheme}
            whileTap={{ scale: 0.9 }}
            animate={{ rotate: theme === "dark" ? 0 : 180 }}
            transition={{ duration: 0.5, type: "spring" }}
            style={{
              background: "transparent",
              border: "none",
              color: "var(--text-primary)",
              fontSize: "1.4rem",
              cursor: "pointer",
            }}
            aria-label="Toggle theme"
          >
            {theme === "dark" ? "🌙" : "☀️"}
          </motion.button>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <button
          onClick={toggleMenu}
          style={{
            display: "none",
            background: "transparent",
            border: "none",
            color: "var(--text-primary)",
            fontSize: "1.8rem",
            cursor: "pointer",
          }}
          className="hamburger"
        >
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Menu with Slide Animation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            style={{
              display: "flex",
              flexDirection: "column",
              backgroundColor: "var(--bg-navbar-mobile)",
              padding: "1rem 0",
              borderBottom: "1px solid var(--border-color)",
              position: "absolute",
              top: "100%",
              left: 0,
              width: "100%",
              zIndex: 999,
            }}
            className="mobile-menu"
          >
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                style={{
                  color: location.pathname === link.path ? "var(--primary-color)" : "var(--text-primary)",
                  textDecoration: "none",
                  fontSize: "1rem",
                  padding: "0.8rem 2rem",
                  transition: "background 0.2s",
                }}
                onMouseEnter={(e) => (e.target.style.background = "var(--bg-secondary)")}
                onMouseLeave={(e) => (e.target.style.background = "transparent")}
              >
                {link.name}
              </Link>
            ))}
            {/* Mobile Toggle */}
            <div style={{ padding: "0.8rem 2rem", borderTop: "1px solid var(--border-color)" }}>
              <button
                onClick={toggleTheme}
                style={{ background: "transparent", border: "none", color: "var(--text-primary)", fontSize: "1.2rem", cursor: "pointer" }}
              >
                {theme === "dark" ? "🌙 Switch to Light" : "☀️ Switch to Dark"}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CSS for Responsiveness */}
      <style>
        {`
          @media (max-width: 768px) {
            .desktop-menu { display: none !important; }
            .hamburger { display: block !important; }
          }
          @media (min-width: 769px) {
            .hamburger { display: none !important; }
            .mobile-menu { display: none !important; }
          }
        `}
      </style>
    </motion.nav>
  );
};

export default Navbar;