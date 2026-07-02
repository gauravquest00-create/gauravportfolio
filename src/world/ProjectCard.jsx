// // src/world/ProjectCard.jsx
// import { useState } from "react";
// import { Text } from "@react-three/drei";

// const ProjectCard = ({ project, onClick, wall = "left" }) => {
//   const [hovered, setHovered] = useState(false);

//   const rotationY = wall === "left" ? -Math.PI / 2 : Math.PI / 2;

//   const description = project.description
//     ? project.description.slice(0, 60) + "..."
//     : "Click to learn more";

//   return (
//     <group position={project.position || [0, 0, 0]}>
//       {/* Frame body – attached to wall surface */}
//       <mesh
//         onClick={() => onClick(project)}
//         onPointerOver={() => setHovered(true)}
//         onPointerOut={() => setHovered(false)}
//         rotation={[0, rotationY, 0]}
//         scale={hovered ? 1.05 : 1}
//         renderOrder={0}
//       >
//         {/* Main frame with depth 0.15 */}
//         <boxGeometry args={[2.2, 3.2, 0.15]} />
//         <meshStandardMaterial
//           color={hovered ? "#1F2937" : "#0F1720"}
//           emissive={hovered ? "#22C55E" : "black"}
//           emissiveIntensity={hovered ? 0.2 : 0}
//           metalness={0.3}
//           roughness={0.5}
//         />

//         {/* Inner mat – background of the painting */}
//         <mesh position={[0, 0, 0.05]} renderOrder={0}>
//           <planeGeometry args={[1.8, 2.8]} />
//           <meshStandardMaterial
//             color={hovered ? "#22C55E20" : "#111827"}
//             transparent
//             opacity={0.8}
//           />
//         </mesh>
//       </mesh>

//       {/* 3D Text – placed clearly in front of the frame (z=0.5), mirrored horizontally */}
//       <group
//         position={[0, 0, 0.5]}
//         rotation={[0, rotationY, 0]}
//         renderOrder={1}
//         scaleX={-1} // 👈 Mirror effect (flip horizontally)
//       >
//         {/* Project Name */}
//         <Text
//           position={[0, 0.8, 0]}
//           fontSize={0.3}
//           color="#22C55E"
//           maxWidth={1.8}
//           textAlign="center"
//           anchorX="center"
//           anchorY="middle"
//           truncate="..."
//           outlineWidth={0.01}
//           outlineColor="#000000"
//           material-transparent
//           material-depthWrite={false}
//         >
//           {project.name}
//         </Text>

//         {/* Project Type */}
//         <Text
//           position={[0, 0.4, 0]}
//           fontSize={0.2}
//           color="#9CA3AF"
//           maxWidth={1.8}
//           textAlign="center"
//           anchorX="center"
//           anchorY="middle"
//           truncate="..."
//           outlineWidth={0.01}
//           outlineColor="#000000"
//           material-transparent
//           material-depthWrite={false}
//         >
//           {project.type}
//         </Text>

//         {/* Description – multi-line */}
//         <Text
//           position={[0, -0.1, 0]}
//           fontSize={0.15}
//           color="#6B7280"
//           maxWidth={1.8}
//           textAlign="center"
//           anchorX="center"
//           anchorY="middle"
//           truncate="..."
//           lineHeight={1.4}
//           outlineWidth={0.01}
//           outlineColor="#000000"
//           material-transparent
//           material-depthWrite={false}
//         >
//           {description}
//         </Text>

//         {/* Click indicator – appears on hover */}
//         {hovered && (
//           <Text
//             position={[0, -0.8, 0]}
//             fontSize={0.12}
//             color="#22C55E"
//             textAlign="center"
//             anchorX="center"
//             anchorY="middle"
//             outlineWidth={0.01}
//             outlineColor="#000000"
//             material-transparent
//             material-depthWrite={false}
//           >
//             Click for details
//           </Text>
//         )}
//       </group>
//     </group>
//   );
// };

// export default ProjectCard;