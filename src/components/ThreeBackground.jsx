// src/components/ThreeBackground.jsx
import { Canvas, useFrame } from "@react-three/fiber";
import { useScroll, ScrollControls, Stars } from "@react-three/drei";
import { useRef, useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

// Camera zoom based on scroll (unchanged)
const CameraZoom = () => {
  const scroll = useScroll();
  const cameraRef = useRef();

  useFrame(() => {
    if (cameraRef.current) {
      const minZoom = 5;
      const maxZoom = 10;
      const zoom = maxZoom - scroll.offset * (maxZoom - minZoom);
      cameraRef.current.position.z = zoom;
    }
  });

  return <perspectiveCamera ref={cameraRef} position={[0, 0, 10]} makeDefault />;
};

// Slow constant rotation for the ring and orbs (independent of scroll)
const RotatingGroup = ({ children, speed = 0.1 }) => {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.getElapsedTime() * speed;
      ref.current.rotation.x = Math.sin(state.clock.getElapsedTime() * speed * 0.5) * 0.1;
    }
  });

  return <group ref={ref}>{children}</group>;
};

const ThreeBackground = () => {
  const { theme } = useContext(ThemeContext);

  // Colors based on theme
  const primaryColor = theme === "dark" ? "#22C55E" : "#3B82F6";
  const secondaryColor = theme === "dark" ? "#E5E7EB" : "#1F2937";
  const tertiaryColor = theme === "dark" ? "#9CA3AF" : "#6B7280";

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: -1,
        pointerEvents: "none",
      }}
    >
      <Canvas camera={{ position: [0, 0, 8], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />

        <ScrollControls pages={3} damping={0.1}>
          {/* Starfield - vast open space */}
          <Stars
            radius={100}
            depth={50}
            count={5000}
            factor={4}
            saturation={0}
            fade
            speed={1}
          />

          {/* Rotating cosmic objects (theme-aware) */}
          <RotatingGroup speed={0.15}>
            {/* Glowing ring (primary color) */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[1.8, 0.03, 16, 100]} />
              <meshStandardMaterial
                color={primaryColor}
                emissive={primaryColor}
                emissiveIntensity={0.4}
                transparent
                opacity={0.6}
              />
            </mesh>

            {/* Distant glowing orbs */}
            <mesh position={[4, 2, -6]}>
              <sphereGeometry args={[0.2, 16, 16]} />
              <meshStandardMaterial
                color={secondaryColor}
                emissive={secondaryColor}
                emissiveIntensity={0.2}
                transparent
                opacity={0.4}
              />
            </mesh>
            <mesh position={[-3, -1, -8]}>
              <sphereGeometry args={[0.15, 16, 16]} />
              <meshStandardMaterial
                color={tertiaryColor}
                emissive={tertiaryColor}
                emissiveIntensity={0.2}
                transparent
                opacity={0.3}
              />
            </mesh>
            <mesh position={[1.5, 2.5, -10]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshStandardMaterial
                color={primaryColor}
                emissive={primaryColor}
                emissiveIntensity={0.15}
                transparent
                opacity={0.3}
              />
            </mesh>
          </RotatingGroup>

          <CameraZoom />
        </ScrollControls>
      </Canvas>
    </div>
  );
};

export default ThreeBackground;