// src/components/common/CustomCursor.jsx
import { useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const CustomCursor = () => {
  const [isHovering, setIsHovering] = useState(false);

  // Smooth spring physics (lighter for less lag)
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  const springConfig = { damping: 20, stiffness: 500 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Track mouse position with CLAMPING (to prevent overflow)
    const moveCursor = (e) => {
      // Max cursor size used for clamping (so it never clips off screen)
      const maxCursorSize = 50; // 50px is the hover size
      const offset = 16; // Keep your original offset unchanged

      // Clamp X and Y to stay within viewport
      const x = Math.max(0, Math.min(e.clientX - offset, window.innerWidth - maxCursorSize));
      const y = Math.max(0, Math.min(e.clientY - offset, window.innerHeight - maxCursorSize));

      cursorX.set(x);
      cursorY.set(y);
    };

    // Hover effects on interactive elements
    const handleHover = () => setIsHovering(true);
    const handleLeave = () => setIsHovering(false);

    window.addEventListener("mousemove", moveCursor);

    // Attach listeners to all interactive elements
    const elements = document.querySelectorAll("a, button, input, textarea, .card");
    elements.forEach((el) => {
      el.addEventListener("mouseenter", handleHover);
      el.addEventListener("mouseleave", handleLeave);
    });

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      elements.forEach((el) => {
        el.removeEventListener("mouseenter", handleHover);
        el.removeEventListener("mouseleave", handleLeave);
      });
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Glowing Ring (Outer) - Style EXACTLY as before */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: isHovering ? "50px" : "35px",
          height: isHovering ? "50px" : "35px",
          borderRadius: "50%",
          border: `2px solid var(--primary-color)`,
          backgroundColor: isHovering ? "var(--primary-color)" : "transparent",
          opacity: isHovering ? 0.2 : 1,
          pointerEvents: "none",
          zIndex: 9999,
          x: cursorXSpring,
          y: cursorYSpring,
          transition: "width 0.3s, height 0.3s, background 0.3s, opacity 0.3s",
          willChange: "transform",
          mixBlendMode: "difference", // automatically adjusts to dark/light
        }}
      />

      {/* Inner Dot - Style EXACTLY as before */}
      <motion.div
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          backgroundColor: "var(--primary-color)",
          pointerEvents: "none",
          zIndex: 9999,
          x: cursorXSpring,
          y: cursorYSpring,
          transition: "background-color 0.3s",
          willChange: "transform",
        }}
      />
    </>
  );
};

export default CustomCursor;