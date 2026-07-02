// src/App.jsx
import { useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import Layout from "./components/layout/Layout";
import ThreeBackground from "./components/ThreeBackground";
import ScrollToTop from "./components/common/ScrollToTop";

import EntryPage from "./pages/EntryPage"; // 👈 Import EntryPage
import WorldHome from "./pages/WorldHome";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import ProjectDetail from "./pages/ProjectDetail";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

function AppContent() {
  const location = useLocation();
  const isWorld = location.pathname === "/world";

  return (
    <>
      {!isWorld && <ThreeBackground />}
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/world" element={<WorldHome />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:id" element={<ProjectDetail />} />
          <Route path="/skills" element={<Skills />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Layout>
    </>
  );
}

function App() {
  const [showEntry, setShowEntry] = useState(true);

  return (
    <BrowserRouter>
      {showEntry ? (
        <EntryPage onEnter={() => setShowEntry(false)} />
      ) : (
        <AppContent />
      )}
    </BrowserRouter>
  );
}

export default App;