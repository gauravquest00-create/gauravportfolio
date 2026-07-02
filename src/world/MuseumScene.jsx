// src/world/MuseumScene.jsx
import { Canvas, useFrame } from "@react-three/fiber";
import { PointerLockControls, Environment, Sky, Stars } from "@react-three/drei";
import { useMemo, useState, useRef, useEffect } from "react";
import { Vector3 } from "three";
import MuseumDoor from "./MuseumDoor";
import ExhibitFrame from "./ExhibitFrame";
import Chandelier from "./Chandelier";
import Crosshair from "./Crosshair";
import Statue from "./Statue";
import portfolioData from "../data/portfolio.json";

// Movement controls – WASD to move camera
const MovementControls = () => {
  const keys = useRef({ w: false, a: false, s: false, d: false });
  const speed = 5;

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "w" || e.key === "a" || e.key === "s" || e.key === "d") {
        keys.current[e.key] = true;
      }
    };
    const handleKeyUp = (e) => {
      if (e.key === "w" || e.key === "a" || e.key === "s" || e.key === "d") {
        keys.current[e.key] = false;
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  useFrame((state) => {
    const { w, a, s, d } = keys.current;
    const camera = state.camera;
    const forward = new Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    const right = new Vector3(1, 0, 0).applyQuaternion(camera.quaternion);
    const move = new Vector3(0, 0, 0);
    if (w) move.add(forward);
    if (s) move.sub(forward);
    if (a) move.sub(right);
    if (d) move.add(right);
    move.normalize().multiplyScalar(speed * 0.02);
    camera.position.add(move);
    camera.position.y = 2;

    // Keep inside museum boundaries
    const boundaryX = 9.5;
    const boundaryZ = 7;
    camera.position.x = Math.max(-boundaryX, Math.min(boundaryX, camera.position.x));
    camera.position.z = Math.max(-boundaryZ, Math.min(boundaryZ, camera.position.z));
  });

  return null;
};

const MuseumScene = ({ onProjectClick, onExit, onError }) => {
  const [entered, setEntered] = useState(false);
  const [isNight, setIsNight] = useState(true);
  const [webGLError, setWebGLError] = useState(false);

  // Distribute projects across walls
  const allProjects = portfolioData.projects;
  const maxPerWall = 5;

  const projectAssignments = useMemo(() => {
    const left = [];
    const right = [];
    let i = 0;
    while (i < allProjects.length && left.length < maxPerWall) {
      left.push(allProjects[i]);
      i++;
    }
    while (i < allProjects.length && right.length < maxPerWall) {
      right.push(allProjects[i]);
      i++;
    }
    return { left, right };
  }, [allProjects]);

  const getPositions = (projects, side) => {
    const x = side === "left" ? -9.7 : 9.7;
    const count = projects.length;
    const spacing = 2.5;
    const startZ = -(count - 1) * spacing / 2;
    return projects.map((p, idx) => ({
      ...p,
      position: [x, 2, startZ + idx * spacing],
    }));
  };

  const leftProjects = useMemo(() => getPositions(projectAssignments.left, "left"), [projectAssignments.left]);
  const rightProjects = useMemo(() => getPositions(projectAssignments.right, "right"), [projectAssignments.right]);

  const handleDoorEnter = () => setEntered(true);
  const handleExit = () => onExit?.();

  if (webGLError) {
    onError?.();
    return null;
  }

  return (
    <>
      <Canvas
        camera={{ position: [0, 2, 9.5], fov: 60 }}
        style={{ width: "100vw", height: "100vh" }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener("webglcontextlost", (e) => {
            e.preventDefault();
            setWebGLError(true);
          });
        }}
      >
        {/* Dynamic Lighting */}
        <ambientLight intensity={isNight ? 0.2 : 0.8} />
        <directionalLight position={[5, 5, 5]} intensity={isNight ? 0.2 : 1.5} />

        {/* Environment & Sky */}
        <Environment preset={isNight ? "night" : "city"} />
        <Sky sunPosition={isNight ? [0, -10, 0] : [0, 10, 0]} />
        {isNight && <Stars radius={50} depth={30} count={2000} factor={2} fade />}

        <PointerLockControls />
        <MovementControls />

        {/* Floor */}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
          <planeGeometry args={[20, 15]} />
          <meshStandardMaterial color="#1a2a3a" metalness={0.4} roughness={0.6} />
        </mesh>

        {/* Walls */}
        <mesh position={[0, 2.5, 7.5]}>
          <boxGeometry args={[20, 5, 0.2]} />
          <meshStandardMaterial color="#2c3e50" metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[0, 2.5, -7.5]}>
          <boxGeometry args={[20, 5, 0.2]} />
          <meshStandardMaterial color="#2c3e50" metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[-10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[15, 5, 0.2]} />
          <meshStandardMaterial color="#2c3e50" metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[10, 2.5, 0]} rotation={[0, Math.PI / 2, 0]}>
          <boxGeometry args={[15, 5, 0.2]} />
          <meshStandardMaterial color="#2c3e50" metalness={0.2} roughness={0.8} />
        </mesh>

        {/* Ceiling – pointerEvents none so chandelier gets clicks */}
        <mesh position={[0, 5, 0]} pointerEvents="none">
          <boxGeometry args={[20, 0.1, 15]} />
          <meshStandardMaterial color="#1a2a3a" metalness={0.1} roughness={0.9} transparent opacity={0.8} />
        </mesh>

        {/* Chandelier */}
        <Chandelier isNight={isNight} onToggle={() => setIsNight(!isNight)} />

        {/* Statue at center of floor */}
        <Statue />
        {/* Spotlight to illuminate the statue */}
        <spotLight
          position={[0, 3.5, 0]}
          angle={0.4}
          penumbra={0.5}
          intensity={isNight ? 2.5 : 1.2}
          color="#22C55E"
          target-position={[0, 0.8, 0]}
          distance={10}
          decay={1}
        />

        {/* Entrance Door */}
        <MuseumDoor position={[0, 0, 7.3]} onEnter={handleDoorEnter} exitMode={false} requireLock={false} />

        {/* Exit Door */}
        {entered && (
          <MuseumDoor position={[0, 0, -7.3]} onExit={handleExit} exitMode={true} />
        )}

        {/* Exhibits */}
        {entered && (
          <>
            {leftProjects.map((project) => (
              <ExhibitFrame key={project.id} data={project} onClick={onProjectClick} wall="left" />
            ))}
            {rightProjects.map((project) => (
              <ExhibitFrame key={project.id} data={project} onClick={onProjectClick} wall="right" />
            ))}
            {/* Floating particles */}
            <points>
              <pointsMaterial color="#22C55E" size={0.04} transparent opacity={0.3} />
              <bufferGeometry
                attach="geometry"
                positions={new Float32Array(Array.from({ length: 400 }, () => (Math.random() - 0.5) * 16))}
              />
            </points>
          </>
        )}
      </Canvas>

      {/* Crosshair overlay */}
      <Crosshair />
    </>
  );
};

export default MuseumScene;