// src/sections/WhatIDoSection.jsx
import { motion } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import { FaCode, FaCloud, FaCogs, FaBrain, FaNetworkWired, FaLightbulb } from "react-icons/fa";

const WhatIDoSection = () => {
  const items = [
    {
      title: "Full Stack Development",
      icon: <FaCode />,
      desc: "Building end-to-end web applications with React, Node, and modern databases.",
    },
    {
      title: "System Architecture",
      icon: <FaNetworkWired />,
      desc: "Designing scalable, modular, and maintainable system structures.",
    },
    {
      title: "AI Integration",
      icon: <FaBrain />,
      desc: "Leveraging AI for code generation, debugging, and workflow automation.",
    },
    {
      title: "API Design & Development",
      icon: <FaCogs />,
      desc: "Creating robust RESTful APIs with clear documentation and security.",
    },
    {
      title: "Cloud Deployment",
      icon: <FaCloud />,
      desc: "Deploying applications on Vercel, Render, and managing CI/CD pipelines.",
    },
    {
      title: "Problem Solving",
      icon: <FaLightbulb />,
      desc: "Breaking down complex problems into simple, efficient solutions.",
    },
  ];

  return (
    <section className="section container">
      <SectionTitle title="What I Do" subtitle="My core expertise" />
      
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
        }}
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            className="card"
            whileHover={{
              scale: 1.05,
              rotateX: -5,
              rotateY: i % 2 === 0 ? 5 : -5,
              boxShadow: "var(--shadow-hover)",
              borderColor: "var(--border-hover)",
            }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{
              padding: "1.5rem",
              textAlign: "center",
              transformStyle: "preserve-3d",
              perspective: "1000px",
            }}
          >
            <div
              style={{
                fontSize: "2.5rem",
                color: "var(--primary-color)",
                marginBottom: "0.5rem",
              }}
            >
              {item.icon}
            </div>
            <h3 style={{ color: "var(--primary-color)", fontSize: "1.2rem", marginBottom: "0.5rem" }}>
              {item.title}
            </h3>
            <p style={{ color: "var(--text-secondary)", fontSize: "0.9rem", lineHeight: "1.5" }}>
              {item.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default WhatIDoSection;