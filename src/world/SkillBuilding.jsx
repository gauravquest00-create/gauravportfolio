// src/world/SkillBuilding.jsx
import { useState } from "react";
import { Html } from "@react-three/drei";

const SkillBuilding = ({ skill, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={skill.position || [0, 0, 0]}>
      <mesh
        onClick={() => onClick(skill)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[1.2, 1.2, 1.2]} />
        <meshStandardMaterial color={hovered ? "#9CA3AF" : "#4B5563"} />
      </mesh>
      <Html distanceFactor={10}>
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            padding: "4px 8px",
            borderRadius: "6px",
            pointerEvents: "none",
            opacity: hovered ? 1 : 0.6,
            transition: "opacity 0.3s",
          }}
        >
          <span style={{ color: "var(--text-primary)", fontSize: "0.7rem" }}>
            {skill.name}
          </span>
        </div>
      </Html>
    </group>
  );
};

export default SkillBuilding;