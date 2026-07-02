// src/sections/CTASection.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const CTASection = () => {
  const journeyData = [
    {
      type: "work",
      title: "Real Estate Sales Executive",
      company: "LuxuryNest",
      period: "Sept 2024 – Present",
      description: "Handling client interactions, lead management, and building internal tech solutions for automation.",
    },
    {
      type: "education",
      title: "BCA (Bachelor of Computer Applications)",
      institution: "Lords University, Alwar",
      period: "2021 – 2024",
      description: "Focused on full-stack development, system design, and problem-solving.",
    },
  ];

  return (
    <section className="section container" style={{ textAlign: "center", paddingBottom: "2rem" }}>
      {/* Journey Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        style={{ marginBottom: "3rem", textAlign: "left", maxWidth: "800px", marginLeft: "auto", marginRight: "auto" }}
      >
        <h2
          style={{
            fontSize: "2rem",
            color: "var(--primary-color)",
            marginBottom: "2rem",
            textAlign: "center",
          }}
        >
          My Journey
        </h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
          {journeyData.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: "12px",
                padding: "1.5rem",
                borderLeft: `4px solid ${
                  item.type === "work" ? "var(--primary-color)" : "var(--text-secondary)"
                }`,
              }}
              whileHover={{ scale: 1.02, boxShadow: "var(--shadow-hover)" }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
                <h3 style={{ color: "var(--primary-color)", fontSize: "1.2rem", margin: 0 }}>
                  {item.title}
                </h3>
                <span style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>{item.period}</span>
              </div>

              <p style={{ marginTop: "0.5rem", color: "var(--text-secondary)", fontSize: "0.95rem" }}>
                {item.type === "work" ? item.company : item.institution}
              </p>
              <p style={{ marginTop: "0.25rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Original CTA */}
      <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 1 }}>
        <h2 style={{ fontSize: "2.5rem" }}>Let's Build Something Amazing 🚀</h2>
        <p style={{ color: "var(--text-muted)", marginTop: "10px" }}>
          Available for remote work & freelance projects
        </p>
        <Link to="/contact">
          <button className="btn-primary" style={{ marginTop: "20px" }}>CONTACT ME</button>
        </Link>
      </motion.div>
    </section>
  );
};

export default CTASection;