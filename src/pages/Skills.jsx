// src/pages/Skills.jsx
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionTitle from "../components/common/SectionTitle";
import skillsData from "../data/skills.json";

const Skills = () => {
  // State to track which skill is expanded (store id or index)
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '4rem' }}>
      <SectionTitle 
        title="Technical Skills" 
        subtitle="Click on any skill to explore more" 
      />
      
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '1.5rem',
        }}
      >
        {skillsData.map((skill, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            viewport={{ once: true }}
            style={{
              perspective: '1000px', // needed for 3D effect
            }}
          >
            <motion.div
              onClick={() => toggleExpand(index)}
              whileHover={{
                rotateX: -5,
                rotateY: index % 2 === 0 ? 5 : -5,
                scale: 1.02,
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              }}
              transition={{ type: 'spring', stiffness: 300 }}
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                borderRadius: '12px',
                padding: '1.5rem',
                cursor: 'pointer',
                position: 'relative',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Skill Name */}
              <h3
                style={{
                  color: 'var(--primary-color)',
                  fontSize: '1.3rem',
                  marginBottom: '0.5rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                }}
              >
                {skill.name}
                <span
                  style={{
                    fontSize: '0.8rem',
                    color: 'var(--text-secondary)',
                    background: 'var(--bg-secondary)',
                    padding: '0.2rem 0.6rem',
                    borderRadius: '20px',
                  }}
                >
                  {expandedIndex === index ? '▲' : '▼'}
                </span>
              </h3>

              {/* Always visible: level bar */}
              <div
                style={{
                  width: '100%',
                  height: '6px',
                  background: 'var(--border-color)',
                  borderRadius: '4px',
                  overflow: 'hidden',
                  marginBottom: '0.8rem',
                }}
              >
                <div
                  style={{
                    width: `${skill.level}%`,
                    height: '100%',
                    background: 'var(--primary-color)',
                    borderRadius: '4px',
                  }}
                />
              </div>

              {/* Short description (always visible) */}
              <p
                style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem',
                  margin: 0,
                }}
              >
                {skill.description.length > 60
                  ? skill.description.slice(0, 60) + '...'
                  : skill.description}
              </p>

              {/* Expanded content */}
              <AnimatePresence>
                {expandedIndex === index && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{
                      overflow: 'hidden',
                      marginTop: '1rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-color)',
                    }}
                  >
                    <p style={{ color: 'var(--text-primary)', lineHeight: '1.6' }}>
                      {skill.description}
                    </p>
                    <div
                      style={{
                        marginTop: '0.8rem',
                        display: 'flex',
                        gap: '0.5rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      {/* You can add tags like "Projects", "Certificates", etc. */}
                      {skill.projects && skill.projects.length > 0 && (
                        <span
                          style={{
                            background: 'var(--bg-secondary)',
                            padding: '0.2rem 0.8rem',
                            borderRadius: '12px',
                            fontSize: '0.8rem',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          Used in {skill.projects.join(', ')}
                        </span>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Skills;