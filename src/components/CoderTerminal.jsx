// src/components/CoderTerminal.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const CoderTerminal = () => {
  const lines = [
    { command: "whoami", output: "Gaurav — System Architect & Full-Stack Developer" },
    { command: "skills", output: "React, Node, Three.js, AI, Cloud" },
    { command: "projects", output: "6 live production apps" },
    { command: "status", output: "🚀 Ready to build something amazing" },
  ];

  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [text, setText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [charIndex, setCharIndex] = useState(0);
  const [isCommand, setIsCommand] = useState(true);

  useEffect(() => {
    const line = lines[currentLineIndex];
    const targetText = isCommand ? `> ${line.command}` : line.output;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        // Typing
        if (charIndex < targetText.length) {
          setText(targetText.substring(0, charIndex + 1));
          setCharIndex(charIndex + 1);
        } else {
          // Pause after typing the line
          setTimeout(() => {
            if (isCommand) {
              // After typing command, switch to output
              setIsCommand(false);
              setCharIndex(0);
            } else {
              // After output, either move to next command or repeat
              setTimeout(() => {
                if (currentLineIndex < lines.length - 1) {
                  setCurrentLineIndex(currentLineIndex + 1);
                  setIsCommand(true);
                  setCharIndex(0);
                  setText("");
                } else {
                  // Restart from first line
                  setTimeout(() => {
                    setCurrentLineIndex(0);
                    setIsCommand(true);
                    setCharIndex(0);
                    setText("");
                  }, 2000);
                }
              }, 1500);
            }
          }, 500);
        }
      }
    }, isCommand ? 40 : 30); // typing speed

    return () => clearTimeout(timer);
  }, [charIndex, isDeleting, currentLineIndex, isCommand]);

  return (
    <div
      style={{
        background: "var(--bg-terminal)",
        border: "1px solid var(--border-color)",
        borderRadius: "12px",
        padding: "1.5rem",
        fontFamily: "'JetBrains Mono', monospace",
        minHeight: "200px",
        width: "100%",
        maxWidth: "500px",
        boxShadow: "0 0 20px rgba(34,197,94,0.15)",
        position: "relative",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "6px", marginBottom: "10px" }}>
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FF5F57" }} />
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#FEBC2E" }} />
        <span style={{ width: "10px", height: "10px", borderRadius: "50%", background: "#28C840" }} />
        <span style={{ marginLeft: "auto", fontSize: "0.7rem", color: "var(--text-muted)" }}>bash — 80×24</span>
      </div>
      <div style={{ lineHeight: "1.6", color: "var(--text-primary)", minHeight: "120px" }}>
        <motion.div
          key={currentLineIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.1 }}
        >
          <span style={{ color: "var(--primary-color)" }}>{text}</span>
          <span style={{ opacity: 0.7, marginLeft: "2px" }}>▊</span>
        </motion.div>
        <div style={{ marginTop: "8px", fontSize: "0.75rem", color: "var(--text-muted)" }}>
          {currentLineIndex < lines.length - 1 ? `→ ${lines[currentLineIndex + 1].command}` : "✔ Ready"}
        </div>
      </div>
    </div>
  );
};

export default CoderTerminal;