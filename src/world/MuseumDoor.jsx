// src/world/MuseumDoor.jsx
import { useState, useRef } from "react";
import { Html } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

const MuseumDoor = ({
  position,
  onEnter,
  onExit,
  exitMode = false,
  requireLock = true, // 👈 New prop: if false, door opens directly without lock
}) => {
  const [hovered, setHovered] = useState(false);
  const [locked, setLocked] = useState(requireLock); // start locked only if requireLock is true
  const [isOpen, setIsOpen] = useState(false);
  const doorPanelRef = useRef();
  const lockRef = useRef();

  useFrame(() => {
    if (doorPanelRef.current) {
      const targetZ = isOpen ? 2.2 : 0.15;
      const currentZ = doorPanelRef.current.position.z;
      const newZ = currentZ + (targetZ - currentZ) * 0.08;
      doorPanelRef.current.position.z = newZ;
    }
    if (lockRef.current && locked && !isOpen) {
      lockRef.current.rotation.y += 0.05;
      lockRef.current.position.y = 1.8 + Math.sin(Date.now() * 0.005) * 0.02;
    }
  });

  const handleClick = () => {
    if (exitMode) {
      onExit?.();
      return;
    }
    if (requireLock && locked) {
      // Unlock
      setLocked(false);
      setTimeout(() => {
        setIsOpen(true);
        setTimeout(() => onEnter?.(), 600);
      }, 500);
    } else {
      // No lock required – open immediately
      setIsOpen(true);
      setTimeout(() => onEnter?.(), 600);
    }
  };

  return (
    <group position={position}>
      {/* Door Frame */}
      <mesh position={[0, 1.8, 0]}>
        <boxGeometry args={[2.6, 3.6, 0.3]} />
        <meshStandardMaterial color="#1F2937" metalness={0.3} roughness={0.7} />
      </mesh>

      {/* Door Panel */}
      <mesh
        ref={doorPanelRef}
        position={[0, 1.8, 0.15]}
        onClick={handleClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[2.2, 3.2, 0.1]} />
        <meshStandardMaterial
          color={hovered ? "#0F1720" : "#0A0F14"}
          emissive={hovered ? "#22C55E" : "black"}
          emissiveIntensity={hovered ? 0.2 : 0}
          metalness={0.5}
          roughness={0.3}
        />
      </mesh>

      {/* Lock – only if requireLock is true and not open */}
      {requireLock && !isOpen && (
        <mesh
          ref={lockRef}
          position={[0.7, 1.8, 0.25]}
          onClick={handleClick}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <boxGeometry args={[0.2, 0.2, 0.2]} />
          <meshStandardMaterial
            color={locked ? "#FF4444" : "#22C55E"}
            emissive={locked ? "#FF4444" : "#22C55E"}
            emissiveIntensity={locked ? 0.8 : 1.5}
          />
        </mesh>
      )}

      {/* Handle – always visible when open or exitMode */}
      {(isOpen || exitMode) && (
        <mesh position={[0.7, 1.8, 0.25]} onClick={handleClick}>
          <boxGeometry args={[0.05, 0.4, 0.05]} />
          <meshStandardMaterial color="#22C55E" emissive="#22C55E" emissiveIntensity={1} />
        </mesh>
      )}

      {/* Hover label */}
      <Html distanceFactor={10} position={[0, 3.6, 0]}>
        <div
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            padding: "4px 12px",
            borderRadius: "6px",
            pointerEvents: "none",
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.3s",
            fontSize: "0.8rem",
          }}
        >
          {exitMode
            ? "Exit to Portfolio"
            : requireLock && locked
            ? "Click Lock to Unlock"
            : isOpen
            ? "Enter"
            : "Click to Enter"}
        </div>
      </Html>
    </group>
  );
};

export default MuseumDoor;