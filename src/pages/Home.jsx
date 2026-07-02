// src/pages/Home.jsx
import { useScroll, useTransform } from "framer-motion";
import { motion } from "framer-motion";

// Import your sections
import HeroSection from "../sections/HeroSection";
import ProjectsSection from "../sections/ProjectsSection";
import WhatIDoSection from "../sections/WhatIDoSection";
import TechStackSection from "../sections/TechStackSection";
import CTASection from "../sections/CTASection";

const Home = () => {
  // Scroll progress tracking (0 to 1)
  const { scrollYProgress } = useScroll();

  // Zoom In / Zoom Out animations for each section
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);
  const projectsScale = useTransform(scrollYProgress, [0.2, 0.5], [0.9, 1]);
  const whatIDoScale = useTransform(scrollYProgress, [0.5, 0.7], [0.8, 1]);
  const techScale = useTransform(scrollYProgress, [0.7, 0.9], [0.9, 1]);
  const ctaScale = useTransform(scrollYProgress, [0.9, 1], [0.8, 1]);

  return (
    <div style={{ width: "100%", overflow: "hidden", overflowX: "hidden" }}>
      <motion.div
        style={{
          scale: heroScale,
          transformOrigin: "center center",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <HeroSection />
      </motion.div>

      <motion.div
        style={{
          scale: projectsScale,
          transformOrigin: "center center",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <ProjectsSection />
      </motion.div>

      <motion.div
        style={{
          scale: whatIDoScale,
          transformOrigin: "center center",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <WhatIDoSection />
      </motion.div>

      <motion.div
        style={{
          scale: techScale,
          transformOrigin: "center center",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <TechStackSection />
      </motion.div>

      <motion.div
        style={{
          scale: ctaScale,
          transformOrigin: "center center",
          width: "100%",
          overflow: "hidden",
        }}
      >
        <CTASection />
      </motion.div>
    </div>
  );
};

export default Home;