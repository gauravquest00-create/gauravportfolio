// src/world/Controls.jsx
import { useFrame } from "@react-three/fiber";
import { useSphere, useBox } from "@react-three/cannon";
import { PointerLockControls } from "@react-three/drei";
import { useRef, useEffect } from "react";
import { Vector3 } from "three";

const Controls = () => {
  const { current: velocity } = useRef(new Vector3());
  const { current: direction } = useRef(new Vector3());
  const keys = useRef({ w: false, a: false, s: false, d: false });

  // Player physics sphere (collision + gravity)
  const [player, api] = useSphere(() => ({
    mass: 1,
    position: [0, 2, 0],
    args: [0.5],
    fixed: true,
  }));

  // Subscribe to key events
  useEffect(() => {
    const handleKeyDown = (e) => {
      keys.current[e.key.toLowerCase()] = true;
    };
    const handleKeyUp = (e) => {
      keys.current[e.key.toLowerCase()] = false;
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
    const speed = 5;
    const forward = new Vector3(0, 0, -1).applyQuaternion(state.camera.quaternion);
    const right = new Vector3(1, 0, 0).applyQuaternion(state.camera.quaternion);
    const move = new Vector3(0, 0, 0);
    if (w) move.add(forward);
    if (s) move.sub(forward);
    if (a) move.sub(right);
    if (d) move.add(right);
    move.normalize().multiplyScalar(speed);

    // Apply velocity to physics body (only horizontal)
    const currentPos = api.position.get();
    if (currentPos) {
      const newPos = new Vector3(
        currentPos.x + move.x * 0.02,
        currentPos.y,
        currentPos.z + move.z * 0.02
      );
      api.position.set(newPos.x, newPos.y, newPos.z);
    }
  });

  return (
    <>
      <PointerLockControls />
      <mesh ref={player} />
    </>
  );
};

export default Controls;