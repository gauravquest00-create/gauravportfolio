// src/world/ExhibitFrame.jsx
import { useState, useEffect } from "react";
import { Text } from "@react-three/drei";

// Responsive scale hook – adjusts based on viewport
const useResponsiveScale = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1920;
      const baseHeight = 1080;
      const widthScale = window.innerWidth / baseWidth;
      const heightScale = window.innerHeight / baseHeight;
      // Use the smaller scale to ensure text fits in both dimensions
      const newScale = Math.min(widthScale, heightScale);
      // Clamp between 0.5 and 1.5 to avoid extreme sizes
      setScale(Math.max(0.5, Math.min(1.5, newScale)));
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return scale;
};

const ExhibitFrame = ({ data, onClick, wall = "left" }) => {
  const [hovered, setHovered] = useState(false);
  const scale = useResponsiveScale(); // Get responsive scale

  // Rotation: left wall faces +x, right wall faces -x
  const rotationY = wall === "left" ? Math.PI / 2 : -Math.PI / 2;

  const description = data.description
    ? data.description.slice(0, 50) + "..."
    : "Click to learn more";

  // Scaled values
  const fontSizeName = 0.25 * scale;
  const fontSizeType = 0.16 * scale;
  const fontSizeDesc = 0.12 * scale;
  const fontSizeHover = 0.1 * scale;
  const maxWidth = 1.4 * scale;
  const lineHeight = 1.5;

  return (
    <group position={data.position || [0, 0, 0]}>
      <group
        rotation={[0, rotationY, 0]}
        scale={hovered ? 1.05 : 1}
        onClick={() => onClick(data)}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* FRAME */}
        <mesh>
          <boxGeometry args={[2.2, 3.2, 0.15]} />
          <meshStandardMaterial
            color={hovered ? "#1F2937" : "#0F1720"}
            emissive={hovered ? "#22C55E" : "black"}
            emissiveIntensity={hovered ? 0.2 : 0}
            metalness={0.3}
            roughness={0.5}
          />
        </mesh>

        {/* INNER MAT */}
        <mesh position={[0, 0, 0.05]}>
          <planeGeometry args={[1.8, 2.8]} />
          <meshStandardMaterial
            color={hovered ? "#22C55E20" : "#111827"}
            transparent
            opacity={0.85}
          />
        </mesh>

        {/* TEXT – scaled responsively */}
        <group position={[0, 0, 0.1]} renderOrder={10}>
          {/* Project Name */}
          <Text
            position={[0, 0.9 * scale, 0]}
            fontSize={fontSizeName}
            color="#22C55E"
            maxWidth={maxWidth}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
            truncate="..."
            outlineWidth={0.01}
            outlineColor="#000"
          >
            {data.name}
          </Text>

          {/* Project Type */}
          <Text
            position={[0, 0.5 * scale, 0]}
            fontSize={fontSizeType}
            color="#9CA3AF"
            maxWidth={maxWidth}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
            truncate="..."
          >
            {data.type}
          </Text>

          {/* Description */}
          <Text
            position={[0, -0.1 * scale, 0]}
            fontSize={fontSizeDesc}
            color="#6B7280"
            maxWidth={maxWidth}
            textAlign="center"
            anchorX="center"
            anchorY="middle"
            lineHeight={lineHeight}
            truncate="..."
          >
            {description}
          </Text>

          {/* Hover text */}
          {hovered && (
            <Text
              position={[0, -0.7 * scale, 0]}
              fontSize={fontSizeHover}
              color="#22C55E"
              textAlign="center"
              anchorX="center"
              anchorY="middle"
            >
              Click for details
            </Text>
          )}
        </group>
      </group>
    </group>
  );
};

export default ExhibitFrame;