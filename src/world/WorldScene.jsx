// src/world/WorldScene.jsx
import { Canvas, useFrame } from "@react-three/fiber";
import { PointerLockControls, Environment, Sky } from "@react-three/drei";
import { useMemo, useState, useRef, useEffect } from "react";
import { Vector3 } from "three";
import ProjectBuilding from "./ProjectBuilding";
import SkillBuilding from "./SkillBuilding";
import portfolioData from "../data/portfolio.json";
import skillsData from "../data/skills.json";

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

    // Boundary
    const boundary = 18;
    camera.position.x = Math.max(-boundary, Math.min(boundary, camera.position.x));
    camera.position.z = Math.max(-boundary, Math.min(boundary, camera.position.z));
  });

  return null;
};

const WorldScene = ({ onProjectClick, onSkillClick, onError }) => {
  // Fixed positions
  const projectPositions = useMemo(() => [
    [-6, 0, -6],
    [6, 0, -6],
    [-6, 0, 6],
    [6, 0, 6],
    [0, 0, -2],
  ], []);

  const skillPositions = useMemo(() => [
    [-3, 0, 6],
    [3, 0, 6],
    [-1, 0, 8],
    [1, 0, 8],
    [-4, 0, 8],
    [4, 0, 8],
  ], []);

  const projectsWithPos = useMemo(() => {
    return portfolioData.projects.map((p, i) => ({
      ...p,
      position: projectPositions[i % projectPositions.length],
    }));
  }, [projectPositions]);

  const skillsWithPos = useMemo(() => {
    return skillsData.map((s, i) => ({
      ...s,
      position: skillPositions[i % skillPositions.length],
    }));
  }, [skillPositions]);

  const [webGLError, setWebGLError] = useState(false);

  if (webGLError) {
    onError?.();
    return null;
  }

  return (
    <Canvas
      camera={{ position: [0, 2, 8], fov: 60 }}
      style={{ width: "100vw", height: "100vh" }}
      onCreated={({ gl }) => {
        gl.domElement.addEventListener("webglcontextlost", (e) => {
          e.preventDefault();
          setWebGLError(true);
        });
      }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} />
      <Environment preset="city" />
      <Sky />

      <PointerLockControls />
      <MovementControls />

      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
        <planeGeometry args={[40, 40]} />
        <meshStandardMaterial color="#1a2a3a" />
      </mesh>

      {/* Project Buildings */}
      {projectsWithPos.map((project) => (
        <ProjectBuilding
          key={project.id}
          project={project}
          onClick={onProjectClick}
        />
      ))}

      {/* Skill Buildings */}
      {skillsWithPos.map((skill) => (
        <SkillBuilding
          key={skill.name}
          skill={skill}
          onClick={onSkillClick}
        />
      ))}
    </Canvas>
  );
};

export default WorldScene;