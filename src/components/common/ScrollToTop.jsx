// src/components/common/ScrollToTop.jsx
import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Jaise hi route change hoga, page top par scroll ho jayega
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth", // smooth scroll effect
    });
  }, [pathname]);

  return null; // Yeh kuch render nahi karta, bas logic handle karta hai
};

export default ScrollToTop;