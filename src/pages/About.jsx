// src/pages/About.jsx
import { motion, useScroll, useTransform } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";

const About = () => {
  // Scroll zoom effect
  const { scrollYProgress } = useScroll();
  const pageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.08, 1]);

  // Personal & Professional Data (with all 6 projects)
  const aboutLines = [
    { name: "whoami", desc: "Gaurav | System Architect & Full-Stack Developer" },
    { name: "location", desc: "Gurugram, India" },
    { name: "email", desc: "gaurav.work87@gmail.com" },
    { name: "phone", desc: "+91-9636291282" },
    { name: "work", desc: "Real Estate Sales Executive (Sept 2024 – Present)" },
    { name: "experience", desc: "Hands-on experience in Real Estate, SaaS Architecture, API Development, and Full-Stack Systems." },
    { name: "strength", desc: "AI-assisted development & modular system design" },
    { name: "education", desc: "BCA - Lords University, Alwar (2021-2024)" },
    // ✅ All 6 projects listed line by line
    { name: "project", desc: "DealNexis CRM - SaaS Platform" },
    { name: "project", desc: "WebCraft - Agency Platform" },
    { name: "project", desc: "LuxuryNest - Real Estate Platform" },
    { name: "project", desc: "Authify - Authentication System" },
    { name: "project", desc: "IronParadise - Gym Management" },
    { name: "project", desc: "GauravAssociates - Business Demo Site" },
    { name: "hobbies", desc: "Coding, exploring new tech, and coffee" },
  ];

  return (
    <motion.div
      style={{
        scale: pageScale,
        transformOrigin: "center center",
        width: "100%",
        overflow: "hidden",
      }}
    >
      <div className="container" style={{ paddingTop: "2rem", paddingBottom: "4rem" }}>
        <SectionTitle
          title="About Me"
          subtitle="Know the architect behind the code"
        />

        {/* Introduction - Scroll Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ maxWidth: "800px", margin: "0 auto" }}
        >
          <p
            style={{
              fontSize: "1.1rem",
              lineHeight: "1.8",
              color: "var(--text-secondary)",
              marginBottom: "2rem",
              textAlign: "center",
            }}
          >
            I'm a BCA graduate and a passionate Full-Stack Developer who loves building
            scalable, maintainable systems. With 6 live production projects and a deep
            understanding of system architecture, I bridge the gap between complex backend
            logic and smooth user experiences.
          </p>

          {/* Terminal Style Section - Personal Info & Projects */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              background: "var(--bg-terminal)",
              border: "1px solid var(--border-color)",
              borderRadius: "12px",
              padding: "1.5rem",
              marginBottom: "2rem",
              perspective: "1000px",
            }}
            whileHover={{ rotateX: -2, rotateY: 2 }}
          >
            <h3
              style={{
                color: "var(--primary-color)",
                marginBottom: "1rem",
                fontSize: "1.2rem",
              }}
            >
              $ whoami
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              {aboutLines.map((line, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  style={{
                    display: "flex",
                    gap: "1rem",
                    color: "var(--text-primary)",
                    flexWrap: "wrap",
                  }}
                >
                  <span style={{ color: "var(--primary-color)", fontWeight: "bold", minWidth: "80px" }}>
                    {line.name}:
                  </span>
                  <span style={{ color: "var(--text-secondary)" }}>{line.desc}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Skills Highlights - 3D Hover Cards */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
              gap: "1rem",
              perspective: "1000px",
            }}
          >
            {[
              "Full Stack Development",
              "System Architecture",
              "AI Integration",
              "API Design",
              "Cloud Deployment",
              "Problem Solving",
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{
                  scale: 1.05,
                  rotateX: -5,
                  rotateY: i % 2 === 0 ? 5 : -5,
                  boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
                  borderColor: "var(--primary-color)",
                }}
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  borderRadius: "10px",
                  padding: "1rem",
                  textAlign: "center",
                  color: "var(--text-primary)",
                  transition: "all 0.3s ease",
                  transformStyle: "preserve-3d",
                  cursor: "default",
                }}
              >
                {item}
              </motion.div>
            ))}
          </div>

          {/* Contact / Direct Connect CTA - Scroll Animation */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{
              marginTop: "3rem",
              padding: "1.5rem",
              background: "var(--bg-secondary)",
              border: "1px solid var(--border-color)",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <h4 style={{ color: "var(--primary-color)", marginBottom: "0.5rem" }}>
              Let's Connect
            </h4>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem" }}>
              Available for remote full-time roles & freelance projects.
            </p>
            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                justifyContent: "center",
                gap: "1.5rem",
                flexWrap: "wrap",
              }}
            >
              <a
                href="mailto:gaurav.work87@gmail.com"
                style={{
                  color: "var(--primary-color)",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                📧 Email Me
              </a>
              <a
                href="https://www.linkedin.com/in/gaurav-verma-10b287248"
                style={{
                  color: "var(--primary-color)",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                🔗 LinkedIn
              </a>
              <a
                href="https://github.com/gauravquest00-create"
                style={{
                  color: "var(--primary-color)",
                  textDecoration: "none",
                  fontWeight: "bold",
                }}
              >
                🐙 GitHub
              </a>
              {/* 📄 Download Resume */}
              <a
                href="/Resume.pdf"
                download="Gaurav_Resume.pdf"
                style={{
                  color: "var(--primary-color)",
                  textDecoration: "none",
                  fontWeight: "bold",
                  border: "1px solid var(--primary-color)",
                  padding: "0.3rem 1rem",
                  borderRadius: "6px",
                  transition: "0.3s",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = "var(--primary-color)";
                  e.target.style.color = "var(--primary-text)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = "transparent";
                  e.target.style.color = "var(--primary-color)";
                }}
              >
                📄 Download Resume
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;