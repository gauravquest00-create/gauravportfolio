// src/sections/TechStackSection.jsx
import { motion } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import skillsData from "../data/skills.json";
import { FaCode, FaServer, FaDatabase, FaTools, FaUsers, FaTrophy } from "react-icons/fa";

const TechStackSection = () => {
  // Group technical skills into categories
  const skillGroups = [
    {
      category: "Frontend",
      icon: <FaCode />,
      skills: skillsData.filter((s) =>
        ["React.js", "JavaScript (ES6+)", "Vite", "Tailwind CSS"].includes(s.name)
      ),
    },
    {
      category: "Backend",
      icon: <FaServer />,
      skills: skillsData.filter((s) =>
        ["Node.js", "Express.js", "REST APIs"].includes(s.name)
      ),
    },
    {
      category: "Database",
      icon: <FaDatabase />,
      skills: skillsData.filter((s) =>
        ["MongoDB", "PostgreSQL"].includes(s.name)
      ),
    },
    {
      category: "Tools & Cloud",
      icon: <FaTools />,
      skills: skillsData.filter((s) =>
        ["Git & GitHub", "Vercel / Render", "Google Apps Script", "AI Prompt Engineering"].includes(s.name)
      ),
    },
  ];

  // Professional Soft Skills
  const softSkills = [
    "Communication",
    "Team Collaboration",
    "Problem Solving",
    "Time Management",
    "Adaptability",
  ];

  // Key Achievements (with numbers)
  const achievements = [
    "Built CRM that automated 40% of lead processing",
    "Deployed 6 live apps with 99.9% uptime",
    "Reduced debugging time by 50% using AI",
  ];

  return (
    <section className="section container">
      <SectionTitle
        title="Tech Stack"
        subtitle="Technologies I work with, grouped by category"
      />

      {/* ---------- Technical Skills (Grid) ---------- */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: "2rem",
        }}
      >
        {skillGroups.map((group, idx) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{
              scale: 1.02,
              boxShadow: "var(--shadow-hover)",
              borderColor: "var(--border-hover)",
            }}
            style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border-color)",
              borderRadius: "16px",
              padding: "1.5rem",
              transition: "all 0.3s ease",
            }}
          >
            {/* Category Header */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "1rem",
                marginBottom: "1rem",
                borderBottom: "1px solid var(--border-color)",
                paddingBottom: "0.75rem",
              }}
            >
              <div style={{ fontSize: "2rem", color: "var(--primary-color)" }}>
                {group.icon}
              </div>
              <h3 style={{ color: "var(--text-primary)", margin: 0, fontSize: "1.2rem" }}>
                {group.category}
              </h3>
            </div>

            {/* Skills List */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.6rem" }}>
              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "0.4rem 0.8rem",
                    background: "var(--bg-terminal)",
                    borderRadius: "8px",
                    border: "1px solid var(--border-color)",
                  }}
                >
                  <span style={{ color: "var(--text-primary)", fontWeight: "500" }}>
                    {skill.name}
                  </span>
                  <span
                    style={{
                      fontSize: "0.8rem",
                      color: "var(--primary-color)",
                      background: "var(--bg-card)",
                      padding: "0.2rem 0.6rem",
                      borderRadius: "12px",
                    }}
                  >
                    {skill.level}%
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* ---------- Professional Skills (Soft Skills) ---------- */}
      <div style={{ marginTop: "4rem" }}>
        <SectionTitle
          title="Professional Skills"
          subtitle="Soft skills that drive teamwork and success"
        />
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "1rem",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "var(--primary-color)",
              fontSize: "1.5rem",
              marginRight: "0.5rem",
            }}
          >
            <FaUsers />
          </div>
          {softSkills.map((skill) => (
            <span
              key={skill}
              style={{
                padding: "8px 16px",
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                borderRadius: "20px",
                color: "var(--text-primary)",
                fontSize: "0.9rem",
                transition: "0.3s",
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "var(--primary-color)";
                e.target.style.color = "var(--primary-color)";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = "var(--border-color)";
                e.target.style.color = "var(--text-primary)";
              }}
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* ---------- Key Achievements ---------- */}
      <div style={{ marginTop: "3rem" }}>
        <SectionTitle
          title="Key Achievements"
          subtitle="Measurable results I've delivered"
        />
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {achievements.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              style={{
                background: "var(--bg-secondary)",
                border: "1px solid var(--border-color)",
                borderRadius: "12px",
                padding: "1.2rem",
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
              whileHover={{ scale: 1.03, borderColor: "var(--primary-color)" }}
            >
              <div style={{ fontSize: "2rem", color: "var(--primary-color)", marginBottom: "0.5rem" }}>
                <FaTrophy />
              </div>
              <p style={{ color: "var(--text-secondary)", fontSize: "0.95rem", lineHeight: "1.4" }}>
                {item}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStackSection;