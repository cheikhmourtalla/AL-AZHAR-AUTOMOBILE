import { useEffect } from "react";
import { useLocation, Link } from "react-router-dom";

import Home from "./pages/Home";
import Cars from "./pages/Cars";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  const location = useLocation();

  useEffect(() => {
    const sectionId = location.pathname === "/" ? "home" : location.pathname.slice(1);
    const section = document.getElementById(sectionId);

    // Petit délai pour s'assurer que la section est rendue
    setTimeout(() => {
      if (section) section.scrollIntoView({ behavior: "smooth" });
    }, 50);
  }, [location]);

  return (
    <>
      <Navbar />

      <main>
        <Home />
        <About />
        <Cars />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

export default App;