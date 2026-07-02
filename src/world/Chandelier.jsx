// src/world/Chandelier.jsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const Chandelier = ({ isNight, onToggle }) => {
  const ringRef = useRef();
  const glowRef = useRef();

  const glowIntensity = isNight ? 2.0 : 0.2;
  const lightIntensity = isNight ? 3 : 0.1;

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.y = state.clock.getElapsedTime() * 0.3;
    }
  });

  return (
    <group position={[0, 4.8, 0]}>
      {/* Invisible large clickable sphere – makes clicking easy */}
      <mesh
        onClick={() => {
          console.log("Chandelier clicked! isNight before:", isNight);
          onToggle();
        }}
        onPointerOver={() => (document.body.style.cursor = "pointer")}
        onPointerOut={() => (document.body.style.cursor = "default")}
        visible={false}
        position={[0, -0.5, 0]}
      >
        <sphereGeometry args={[1.2, 16, 16]} />
        <meshBasicMaterial transparent opacity={0} />
      </mesh>

      {/* Central rod */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.05, 0.05, 0.8, 8]} />
        <meshStandardMaterial color="#22C55E" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Main Glowing Ring */}
      <mesh ref={ringRef} position={[0, -0.5, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.8, 0.03, 16, 32]} />
        <meshStandardMaterial
          color="#22C55E"
          emissive="#22C55E"
          emissiveIntensity={glowIntensity}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Inner Glowing Orb (center) */}
      <mesh position={[0, -0.5, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial
          color="#22C55E"
          emissive="#22C55E"
          emissiveIntensity={glowIntensity}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Small hanging orbs */}
      {[-0.8, 0.8].map((x) => (
        <mesh key={x} position={[x, -0.5, 0]}>
          <sphereGeometry args={[0.06, 8, 8]} />
          <meshStandardMaterial color="#E5E7EB" emissive="#22C55E" emissiveIntensity={glowIntensity * 0.4} />
        </mesh>
      ))}

      {/* Point Light */}
      <pointLight
        ref={glowRef}
        position={[0, -0.5, 0]}
        intensity={lightIntensity}
        color="#22C55E"
        distance={15}
        decay={1}
      />
    </group>
  );
};

export default Chandelier;