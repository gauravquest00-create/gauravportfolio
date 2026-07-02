// src/world/Statue.jsx
import { useRef } from "react";
import { useFrame } from "@react-three/fiber";

const Statue = () => {
  const knotRef = useRef();

  // Slow rotation for the art piece
  useFrame((state) => {
    if (knotRef.current) {
      knotRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
      knotRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.05;
    }
  });

  return (
    <group position={[0, 0, 0]}>
      {/* Pedestal base */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.6, 0.8, 0.3, 16]} />
        <meshStandardMaterial color="#4B5563" metalness={0.6} roughness={0.3} />
      </mesh>

      {/* Pedestal column */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.6, 12]} />
        <meshStandardMaterial color="#6B7280" metalness={0.5} roughness={0.4} />
      </mesh>

      {/* Pedestal top plate */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.1, 16]} />
        <meshStandardMaterial color="#9CA3AF" metalness={0.7} roughness={0.2} />
      </mesh>

      {/* Art piece – glowing torus knot */}
      <mesh ref={knotRef} position={[0, 0.8, 0]}>
        <torusKnotGeometry args={[0.25, 0.08, 64, 8]} />
        <meshStandardMaterial
          color="#22C55E"
          emissive="#22C55E"
          emissiveIntensity={0.8}
          metalness={0.6}
          roughness={0.2}
        />
      </mesh>

      {/* Small glow orb inside (optional) */}
      <mesh position={[0, 0.8, 0]}>
        <sphereGeometry args={[0.08, 8, 8]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={2} transparent opacity={0.6} />
      </mesh>
    </group>
  );
};

export default Statue;