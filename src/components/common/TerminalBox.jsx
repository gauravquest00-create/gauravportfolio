const TerminalBox = () => {
  return (
    <div className="terminal">
      <pre>
{`const skills = {
  frontend: ["React", "Vite", "HTML", "CSS"],
  backend: ["Node.js", "Express"],
  database: ["MongoDB", "PostgreSQL"],
  tools: ["Git", "Postman", "Vercel"],
};

console.log("Always building, always learning 🚀");`}
      </pre>
    </div>
  );
};

export default TerminalBox;