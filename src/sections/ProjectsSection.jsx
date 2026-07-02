// src/sections/ProjectsSection.jsx
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import portfolioData from "../data/portfolio.json";

const ProjectsSection = () => {
  const featured = portfolioData.projects.slice(0, 3);
  return (
    <section className="section container">
      <SectionTitle title="Live Projects" subtitle="Some of my recent work" />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "20px" }}>
        {featured.map((project, i) => (
          <motion.div
            key={project.id}
            className="card"
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <h3 style={{ color: "#22C55E", marginBottom: "0.5rem" }}>{project.name}</h3>
            <p style={{ color: "#9CA3AF", fontSize: "0.9rem", marginBottom: "0.5rem" }}>{project.type}</p>
            <p style={{ color: "#6B7280", marginTop: "10px" }}>{project.description}</p>
            <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap", marginTop: "1rem" }}>
              {project.tech.slice(0, 3).map((tech, idx) => (
                <span key={idx} style={{ background: "#1F2937", padding: "0.2rem 0.6rem", borderRadius: "4px", fontSize: "0.8rem", color: "#22C55E" }}>
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <div style={{ textAlign: "center", marginTop: "2rem" }}>
        <Link to="/projects"><button className="btn-outline">See All Projects</button></Link>
      </div>
    </section>
  );
};

export default ProjectsSection;