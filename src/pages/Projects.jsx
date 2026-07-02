// src/pages/Projects.jsx
import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import Card from "../components/common/Card";
import portfolioData from "../data/portfolio.json";

const Projects = () => {
  // Scroll zoom effect (same as Home & About)
  const { scrollYProgress } = useScroll();
  const pageScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.08, 1]);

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
          title="All Projects"
          subtitle="6 live production-grade applications"
        />
        
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {portfolioData.projects.map((project) => (
            <Link
              key={project.id}
              to={`/projects/${project.id}`}
              style={{ textDecoration: "none", color: "inherit" }}
            >
              <motion.div
                whileHover={{ scale: 1.03 }}
                transition={{ duration: 0.2 }}
              >
                <Card style={{ padding: "1.5rem" }}>
                  <div style={{ marginBottom: "1rem" }}>
                    <span
                      style={{
                        background: "#22C55E20",
                        color: "#22C55E",
                        padding: "0.25rem 0.75rem",
                        borderRadius: "20px",
                        fontSize: "0.8rem",
                        border: "1px solid #22C55E",
                      }}
                    >
                      {project.type}
                    </span>
                  </div>
                  
                  <h3
                    style={{
                      color: "#22C55E",
                      fontSize: "1.5rem",
                      marginBottom: "0.5rem",
                    }}
                  >
                    {project.name}
                  </h3>
                  <p style={{ marginBottom: "1rem", color: "#9CA3AF" }}>
                    {project.description}
                  </p>
                  
                  <div
                    style={{
                      display: "flex",
                      gap: "0.5rem",
                      flexWrap: "wrap",
                      marginBottom: "1.5rem",
                    }}
                  >
                    {project.tech.slice(0, 3).map((tech, i) => (
                      <span
                        key={i}
                        style={{
                          background: "#1F2937",
                          padding: "0.2rem 0.6rem",
                          borderRadius: "4px",
                          fontSize: "0.8rem",
                          color: "#E5E7EB",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div
                    style={{
                      color: "#22C55E",
                      fontSize: "0.9rem",
                      display: "flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <span>View Details →</span>
                  </div>
                </Card>
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default Projects;