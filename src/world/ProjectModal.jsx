// src/world/ProjectModal.jsx
import { motion, AnimatePresence } from "framer-motion";

const ProjectModal = ({ project, onClose }) => {
  if (!project) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.9 }}
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.7)",
          zIndex: 9999,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
        onClick={onClose}
      >
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            borderRadius: "16px",
            padding: "2rem",
            maxWidth: "500px",
            width: "90%",
            pointerEvents: "auto",
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <h2 style={{ color: "var(--primary-color)" }}>{project.name}</h2>
          <p style={{ color: "var(--text-secondary)" }}>{project.description}</p>
          <div style={{ display: "flex", gap: "10px", marginTop: "1rem" }}>
            {project.live && project.live !== "#" && (
              <a href={project.live} target="_blank" rel="noopener noreferrer">
                <button className="btn-primary">Live Demo</button>
              </a>
            )}
            <button className="btn-outline" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectModal;