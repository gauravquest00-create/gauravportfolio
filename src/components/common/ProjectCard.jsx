const ProjectCard = ({ project }) => {
  return (
    <div className="card">

      <h3>{project.name}</h3>
      <p style={{ color: "#6B7280", marginTop: "10px" }}>
        {project.description}
      </p>

      {/* Tech Stack */}
      <div style={{ marginTop: "10px", display: "flex", gap: "10px", flexWrap: "wrap" }}>
        {project.tech.map((t, i) => (
          <span key={i} style={{
            fontSize: "12px",
            border: "1px solid #1F2937",
            padding: "4px 8px",
            borderRadius: "6px"
          }}>
            {t}
          </span>
        ))}
      </div>

      {/* Buttons */}
      <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
        <a href={project.live} target="_blank">
          <button className="btn-primary">Live</button>
        </a>

        <a href={project.github} target="_blank">
          <button className="btn-outline">GitHub</button>
        </a>
      </div>

    </div>
  );
};

export default ProjectCard;