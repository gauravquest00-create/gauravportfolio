// src/pages/EntryPage.jsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Environment, ContactShadows } from "@react-three/drei";
import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { motion } from "framer-motion";
import { AdditiveBlending } from "three";

// --- Spiral Galaxy Particles ---
const Galaxy = () => {
  const ref = useRef();
  const count = 4000;

  const { positions, colors } = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const cols = new Float32Array(count * 3);
    const radius = 6;
    const arms = 3;
    const spin = 2;
    const randomness = 0.5;

    for (let i = 0; i < count; i++) {
      const r = Math.random() * radius;
      const angle = (i / count) * arms * Math.PI * 2 + r * spin;
      const randomX = (Math.random() - 0.5) * randomness * r;
      const randomY = (Math.random() - 0.5) * randomness * r;
      const randomZ = (Math.random() - 0.5) * randomness * r;

      pos[i * 3] = Math.cos(angle) * r + randomX;
      pos[i * 3 + 1] = randomY;
      pos[i * 3 + 2] = Math.sin(angle) * r + randomZ;

      const mix = r / radius;
      cols[i * 3] = 0.13 + mix * 0.5;
      cols[i * 3 + 1] = 0.77 - mix * 0.3;
      cols[i * 3 + 2] = 0.13 + mix * 0.6;
    }
    return { positions: pos, colors: cols };
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = time * 0.03;
      ref.current.rotation.x = Math.sin(time * 0.01) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="position" count={count} array={positions} itemSize={3} />
        <bufferAttribute attach="color" count={count} array={colors} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        size={0.08}
        vertexColors
        transparent
        opacity={0.8}
        blending={AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
};

// --- Floating Particles ---
const FloatingParticles = () => {
  const ref = useRef();
  const count = 800;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ref.current) {
      ref.current.rotation.y = time * 0.01;
      ref.current.rotation.x = Math.sin(time * 0.005) * 0.03;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial
        color="#22C55E"
        size={0.06}
        transparent
        opacity={0.4}
        blending={AdditiveBlending}
      />
    </points>
  );
};

// --- Pulsing Rings ---
const PulsingRings = () => {
  const ring1 = useRef();
  const ring2 = useRef();
  const ring3 = useRef();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (ring1.current) {
      ring1.current.scale.setScalar(1 + Math.sin(time * 0.5) * 0.1);
      ring1.current.material.opacity = 0.5 + Math.sin(time * 0.5) * 0.2;
    }
    if (ring2.current) {
      ring2.current.scale.setScalar(1 + Math.sin(time * 0.7 + 1) * 0.1);
      ring2.current.material.opacity = 0.4 + Math.sin(time * 0.7 + 1) * 0.2;
    }
    if (ring3.current) {
      ring3.current.scale.setScalar(1 + Math.sin(time * 0.9 + 2) * 0.1);
      ring3.current.material.opacity = 0.3 + Math.sin(time * 0.9 + 2) * 0.15;
    }
  });

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      <mesh ref={ring1} position={[0, 0, 0]}>
        <ringGeometry args={[1.5, 1.55, 64]} />
        <meshBasicMaterial color="#22C55E" transparent opacity={0.5} />
      </mesh>
      <mesh ref={ring2} position={[0, 0, 0]}>
        <ringGeometry args={[2.0, 2.05, 64]} />
        <meshBasicMaterial color="#00D1FF" transparent opacity={0.4} />
      </mesh>
      <mesh ref={ring3} position={[0, 0, 0]}>
        <ringGeometry args={[2.5, 2.55, 64]} />
        <meshBasicMaterial color="#B200FF" transparent opacity={0.3} />
      </mesh>
    </group>
  );
};

// --- Background 3D Scene ---
const Scene = () => {
  return (
    <group>
      <Stars radius={100} depth={50} count={10000} factor={5} saturation={0} fade speed={1} />
      <Galaxy />
      <FloatingParticles />
      <PulsingRings />
      <mesh position={[5, 2, -8]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#00D1FF" emissive="#00D1FF" emissiveIntensity={0.5} />
      </mesh>
      <mesh position={[-4, -1, -10]}>
        <sphereGeometry args={[0.25, 16, 16]} />
        <meshStandardMaterial color="#B200FF" emissive="#B200FF" emissiveIntensity={0.4} />
      </mesh>
      <mesh position={[6, -3, -7]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
};

const EntryPage = ({ onEnter }) => {
  const [hover, setHover] = useState(false);

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        backgroundColor: "var(--bg-primary)",
        zIndex: 9999,
        overflow: "hidden",
        cursor: "grab",
      }}
    >
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[5, 5, 5]} intensity={0.5} />
        <Environment preset="city" />
        <fog attach="fog" args={["#0A0F14", 5, 15]} />
        <Scene />
        <ContactShadows position={[0, -2, 0]} opacity={0.2} scale={10} blur={2.5} far={4} />
        <OrbitControls
          enableZoom={true}
          enablePan={false}
          rotateSpeed={0.6}
          zoomSpeed={1.0}
          minDistance={3}
          maxDistance={20}
          autoRotate={true}
          autoRotateSpeed={0.3}
        />
      </Canvas>

      {/* 🎯 Logo + Button – Centered and Stacked */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          pointerEvents: "none", // container doesn't block clicks
        }}
      >
        {/* Logo – increased size */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          <img
            src="/ffff.png"
            alt="Gaurav Logo"
            style={{
              height: "auto",
              width: "clamp(180px, 35vw, 320px)", // ⬆ increased size
              objectFit: "contain",
              filter: "drop-shadow(0 0 30px var(--primary-color))",
            }}
          />
        </motion.div>

        {/* Button – directly below logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          style={{
            marginTop: "clamp(30px, 5vh, 50px)", // responsive gap
            pointerEvents: "auto", // allow clicking
          }}
        >
          <motion.button
            onClick={onEnter}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            animate={{
              y: hover ? 0 : [0, -10, 0],
            }}
            transition={{
              y: hover
                ? { duration: 0.2 }
                : { duration: 2, repeat: Infinity, ease: "easeInOut" },
            }}
            style={{
              padding: "clamp(12px, 2.5vw, 18px) clamp(28px, 5vw, 40px)",
              fontSize: "clamp(0.9rem, 2.5vw, 1.2rem)",
              borderRadius: "50px",
              border: "2px solid var(--primary-color)",
              background: hover ? "var(--primary-color)" : "transparent",
              color: hover ? "var(--primary-text)" : "var(--primary-color)",
              cursor: "pointer",
              boxShadow: hover ? "0 0 30px var(--primary-color)" : "none",
              transition: "all 0.3s ease",
              fontWeight: "bold",
              letterSpacing: "1px",
              whiteSpace: "nowrap",
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Enter Portfolio
          </motion.button>
        </motion.div>
      </div>
    </div>
  );
};

export default EntryPage;
