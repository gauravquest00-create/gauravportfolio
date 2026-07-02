// src/world/ProjectBuilding.jsx
import { useState } from "react";
import { Html } from "@react-three/drei";

const ProjectBuilding = ({ project, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={project.position || [0, 0, 0]}>
      <mesh
        onClick={() => onClick(project)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[1.5, 1.5, 1.5]} />
        <meshStandardMaterial color={hovered ? "#22C55E" : "#0F1720"} />
      </mesh>
      <Html distanceFactor={10}>
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            padding: "6px 10px",
            borderRadius: "6px",
            pointerEvents: "none",
            opacity: hovered ? 1 : 0.6,
            transition: "opacity 0.3s",
          }}
        >
          <h4 style={{ color: "var(--primary-color)", margin: 0, fontSize: "0.8rem" }}>
            {project.name}
          </h4>
        </div>
      </Html>
    </group>
  );
};

export default ProjectBuilding;