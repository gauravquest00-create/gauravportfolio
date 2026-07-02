// src/world/SkillModal.jsx
import { motion, AnimatePresence } from "framer-motion";

const SkillModal = ({ skill, onClose }) => {
  if (!skill) return null;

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
          <h2 style={{ color: "var(--primary-color)" }}>{skill.name}</h2>
          <p style={{ color: "var(--text-secondary)" }}>{skill.description}</p>
          <div style={{ marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem" }}>
            <span style={{ fontWeight: "bold", color: "var(--text-primary)" }}>Level:</span>
            <div style={{ width: "100px", height: "6px", background: "var(--border-color)", borderRadius: "4px", overflow: "hidden" }}>
              <div style={{ width: `${skill.level}%`, height: "100%", background: "var(--primary-color)" }} />
            </div>
            <span style={{ color: "var(--text-secondary)" }}>{skill.level}%</span>
          </div>
          <button className="btn-outline" onClick={onClose} style={{ marginTop: "1rem" }}>
            Close
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default SkillModal;