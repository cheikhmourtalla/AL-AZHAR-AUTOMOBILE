import { useState, useEffect } from "react";
import logo from "../assets/mon-logoo.jpg";
import { motion } from "framer-motion";

export default function Navbar() {
  const [darkMode, setDarkMode] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8 }}
      className="fixed top-0 w-full bg-white dark:bg-gray-900 text-black dark:text-white shadow-md px-6 py-4 z-50"
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center">

        <div className="flex items-center gap-2">
          <img src={logo} alt="AL AZHAR AUTOMOBILE" className="h-8 sm:h-10 w-auto" />
          <span className="font-bold text-orange-500 text-sm sm:text-lg">
            AL AZHAR AUTOMOBILE
          </span>
        </div>

        <div className="hidden md:flex gap-6 items-center">
          <a href="#home" className="hover:text-orange-500">Accueil</a>
          <a href="#about" className="hover:text-orange-500">A propos</a>
          <a href="#cars" className="hover:text-orange-500">Voitures</a>
          <a href="#contact" className="hover:text-orange-500">Contact</a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="border px-3 py-1 rounded"
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-2xl"
        >
          ☰
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden mt-4 flex flex-col items-center gap-4 pb-4">
          <a href="#home" onClick={() => setMenuOpen(false)}>Accueil</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>A propos</a>
          <a href="#cars" onClick={() => setMenuOpen(false)}>Voitures</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="border px-3 py-1 rounded"
          >
            {darkMode ? "☀️ Mode clair" : "🌙 Mode sombre"}
          </button>
        </div>
      )}
    </motion.nav>
  );
}