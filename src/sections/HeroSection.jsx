// src/sections/HeroSection.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import CoderTerminal from "../components/CoderTerminal";

const HeroSection = () => {
  return (
    <section className="section container" style={{
      display: "flex",
      gap: "40px",
      alignItems: "center",
      minHeight: "90vh",
      flexWrap: "wrap",
    }}>
      {/* Left side */}
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        style={{ flex: 1, minWidth: "280px" }}
      >
        <p style={{ color: "var(--primary-color)" }}>&gt; HELLO, I'M</p>
        <h1 style={{
          fontSize: "clamp(2.5rem, 10vw, 56px)",
          margin: "10px 0",
          color: "var(--text-primary)"
        }}>
          GAURAV
        </h1>
        <h3 style={{
          color: "var(--text-secondary)",
          fontSize: "clamp(1rem, 3vw, 1.5rem)"
        }}>
          Full Stack Developer & System Architect
        </h3>
        <p style={{
          marginTop: "20px",
          color: "var(--text-muted)",
          maxWidth: "500px",
          fontSize: "clamp(0.9rem, 2vw, 1rem)"
        }}>
          I build scalable, efficient and production-ready web applications using modern technologies.
        </p>
        
        {/* Buttons container */}
        <div style={{
          marginTop: "20px",
          display: "flex",
          gap: "15px",
          flexWrap: "wrap",
        }}>
          <Link to="/projects">
            <button className="btn-primary" style={{ width: "auto" }}>VIEW MY WORK</button>
          </Link>
          <Link to="/contact">
            <button className="btn-outline" style={{ width: "auto" }}>CONTACT ME</button>
          </Link>
          <a href="/Resume.pdf" download="Gaurav_Resume.pdf">
            <button className="btn-outline" style={{ width: "auto" }}>📄 DOWNLOAD RESUME</button>
          </a>
          {/* 👇 NEW: Explore 3D Museum Button */}
          <Link to="/world">
            <button 
              className="btn-primary" 
              style={{ 
                width: "auto", 
                background: "transparent", 
                border: "2px solid var(--primary-color)",
                color: "var(--primary-color)",
                boxShadow: "0 0 15px rgba(34,197,94,0.3)",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "var(--primary-color)";
                e.target.style.color = "var(--primary-text)";
                e.target.style.boxShadow = "0 0 25px rgba(34,197,94,0.6)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "transparent";
                e.target.style.color = "var(--primary-color)";
                e.target.style.boxShadow = "0 0 15px rgba(34,197,94,0.3)";
              }}
            >
              🌍 Explore 3D Museum
            </button>
          </Link>
        </div>
      </motion.div>

      {/* Right side – Coder Terminal */}
      <motion.div
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        style={{
          flex: 1,
          minWidth: "280px",
          display: "flex",
          justifyContent: "center",
        }}
      >
        <CoderTerminal />
      </motion.div>

      {/* Inline CSS for responsive adjustments */}
      <style>{`
        @media (max-width: 768px) {
          .section {
            flex-direction: column !important;
            gap: 30px !important;
            min-height: auto !important;
            padding: 60px 0 !important;
          }
          .section h1 {
            font-size: 2.5rem !important;
          }
          .section h3 {
            font-size: 1.1rem !important;
          }
          .section p {
            max-width: 100% !important;
          }
          .section .btn-primary,
          .section .btn-outline {
            width: 100% !important;
            text-align: center !important;
          }
        }
        @media (max-width: 480px) {
          .section h1 {
            font-size: 2rem !important;
          }
          .section h3 {
            font-size: 0.95rem !important;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
