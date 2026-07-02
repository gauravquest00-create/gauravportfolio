// src/world/Crosshair.jsx
const Crosshair = () => {
  return (
    <div
      style={{
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%, -50%)",
        pointerEvents: "none",
        zIndex: 100,
        opacity: 0.7,
      }}
    >
      <div
        style={{
          width: "4px",
          height: "4px",
          background: "#22C55E",
          borderRadius: "50%",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        style={{
          width: "20px",
          height: "2px",
          background: "#22C55E",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
      <div
        style={{
          width: "2px",
          height: "20px",
          background: "#22C55E",
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
        }}
      />
    </div>
  );
};

export default Crosshair;