// src/pages/ProjectDetail.jsx
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import Card from "../components/common/Card";
import portfolioData from "../data/portfolio.json";

const ProjectDetail = () => {
  const { id } = useParams();
  const project = portfolioData.projects.find((p) => p.id === id);

  if (!project) {
    return (
      <div className="container" style={{ paddingTop: '4rem', textAlign: 'center' }}>
        <h2 style={{ color: '#22C55E' }}>Project not found</h2>
        <Link to="/projects">
          <button className="btn-outline" style={{ marginTop: '1rem' }}>Go Back</button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <SectionTitle title={project.name} subtitle={project.type} />
      
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card style={{ padding: '2rem' }}>
          {/* Overview */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#22C55E', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Overview</h3>
            <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8' }}>{project.overview}</p>
          </div>

          {/* Tech Stack */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#22C55E', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Tech Stack</h3>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              {project.tech.map((tech, idx) => (
                <span
                  key={idx}
                  style={{
                    background: '#1F2937',
                    padding: '0.3rem 0.8rem',
                    borderRadius: '20px',
                    fontSize: '0.85rem',
                    color: '#22C55E',
                    border: '1px solid #22C55E'
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Key Features */}
          <div style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#22C55E', fontSize: '1.2rem', marginBottom: '0.5rem' }}>Key Features</h3>
            <ul style={{ color: 'var(--text-secondary)', lineHeight: '2', paddingLeft: '1.2rem' }}>
              {project.features.map((feature, idx) => (
                <li key={idx}>{feature}</li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
            {project.live && project.live !== "#" && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <button className="btn-primary">🚀 Live Demo</button>
              </a>
            )}
            {project.github && project.github !== "#" && (
              <a href={project.github} target="_blank" rel="noopener noreferrer">
                <button className="btn-outline">📂 Source Code</button>
              </a>
            )}
            <Link to="/projects">
              <button className="btn-outline">← Back to Projects</button>
            </Link>
          </div>
        </Card>
      </motion.div>
    </div>
  );
};

export default ProjectDetail;