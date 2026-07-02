// src/components/layout/Layout.jsx
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useLocation, useNavigate } from "react-router-dom";
import CustomCursor from "../common/CustomCursor"; // 👈 Import CustomCursor

const Layout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === "/";

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <CustomCursor /> {/* 👈 Add it here */}
      <Navbar />

      {/* Back Button – Left aligned, only on non-home pages */}
      {!isHome && (
        <div
          className="container"
          style={{
            marginTop: "100px", // space below fixed navbar
            display: "flex",
            justifyContent: "flex-start",
          }}
        >
          <button className="btn-outline" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>
      )}

      {/* Main content */}
      <main
        style={{
          flex: 1,
          paddingTop: isHome ? "80px" : "40px",
        }}
      >
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default Layout;