// src/components/layout/Footer.jsx
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        padding: "3rem 0 2rem",
        borderTop: "1px solid var(--border-color)",
        marginTop: "4rem",
        backgroundColor: "var(--bg-secondary)",
        transition: "background-color 0.3s, border-color 0.3s",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "2rem",
            marginBottom: "2rem",
          }}
        >
          {/* Logo Section */}
          <div style={{ flex: 1, minWidth: "150px" }}>
            <Link to="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <img
                src="/navlogo.png"
                alt="Gaurav Logo"
                style={{
                  height: "40px",
                  width: "auto",
                  objectFit: "contain",
                  // Invert in light theme
                  filter: "var(--text-primary) === '#E5E7EB' ? 'none' : 'invert(1)'",
                  transition: "filter 0.3s ease",
                }}
              />
              <span
                style={{
                  color: "var(--primary-color)",
                  fontWeight: "bold",
                  fontSize: "1.2rem",
                  letterSpacing: "1px",
                }}
              >
                GAURAV_
              </span>
            </Link>
          </div>

          {/* Social Links Section */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              alignItems: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="https://github.com/gauravquest00-create"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.6rem",
                transition: "color 0.3s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "var(--primary-color)";
                e.target.style.transform = "scale(1.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "var(--text-secondary)";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaGithub />
            </a>
            <a
              href="https://www.linkedin.com/in/gaurav-verma-10b287248"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.6rem",
                transition: "color 0.3s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "var(--primary-color)";
                e.target.style.transform = "scale(1.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "var(--text-secondary)";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaLinkedin />
            </a>
            <a
              href="mailto:gaurav.work87@gmail.com"
              style={{
                color: "var(--text-secondary)",
                fontSize: "1.6rem",
                transition: "color 0.3s, transform 0.2s",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "var(--primary-color)";
                e.target.style.transform = "scale(1.15)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "var(--text-secondary)";
                e.target.style.transform = "scale(1)";
              }}
            >
              <FaEnvelope />
            </a>
          </div>
        </div>

        {/* Copyright Line – with Webcraft link */}
        <div
          style={{
            borderTop: "1px solid var(--border-color)",
            paddingTop: "1.5rem",
            textAlign: "center",
          }}
        >
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem" }}>
            © {currentYear} Gaurav. Built with{" "}
            <span style={{ color: "var(--primary-color)" }}>React</span> &amp; AI.
            {" "} Made by{" "}
            <a
              href="https://webcraft-woad.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--primary-color)",
                textDecoration: "underline",
                transition: "color 0.3s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "var(--primary-hover)")}
              onMouseLeave={(e) => (e.target.style.color = "var(--primary-color)")}
            >
              Webcraft
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;