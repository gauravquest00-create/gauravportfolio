// src/pages/WorldHome.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import MuseumScene from "../world/MuseumScene";
import ProjectModal from "../world/ProjectModal";

const WorldHome = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [hasError, setHasError] = useState(false);
  const navigate = useNavigate();

  const handleClose = () => setSelectedProject(null);
  const handleExit = () => navigate("/");

  if (hasError) {
    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        background: "var(--bg-primary)",
        color: "var(--text-primary)",
      }}>
        <h2 style={{ color: "var(--primary-color)" }}>⚠️ WebGL not supported</h2>
        <p>Your browser may not support 3D graphics.</p>
        <Link to="/">
          <button className="btn-primary">Return to Portfolio</button>
        </Link>
      </div>
    );
  }

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "var(--bg-primary)",
      }}
    >
      <MuseumScene
        onProjectClick={setSelectedProject}
        onExit={handleExit}
        onError={() => setHasError(true)}
      />

      {/* Return to Portfolio Button (backup) */}
      <div style={{ position: "absolute", bottom: "20px", right: "20px", zIndex: 10 }}>
        <Link to="/">
          <button className="btn-primary">Return to Portfolio</button>
        </Link>
      </div>

      {/* Instructions - updated text */}
      <div style={{ position: "absolute", bottom: "20px", left: "20px", zIndex: 10, color: "var(--text-muted)", fontSize: "0.8rem" }}>
        <p>WASD to move • Click to lock mouse • Click door to enter</p>
      </div>

      {/* Project Modal */}
      <ProjectModal project={selectedProject} onClose={handleClose} />
    </div>
  );
};

export default WorldHome;