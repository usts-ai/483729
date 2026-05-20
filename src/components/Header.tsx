import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navLinks } from "../data/mockData";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#1C1C1C]/95 backdrop-blur-xl shadow-lg shadow-black/30 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        <motion.a
          href="#accueil"
          className="flex items-center gap-2 group"
          whileHover={{ scale: 1.02 }}
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#8B0000] to-[#FFDB58] flex items-center justify-center shadow-lg shadow-[#8B0000]/40">
            <span className="text-[#FAF3E0] font-bold text-lg">FC</span>
          </div>
          <div className="hidden sm:block">
            <span className="text-[#FAF3E0] font-bold text-lg tracking-tight block leading-tight">
              Forum Citoyen
            </span>
            <span className="text-[#FFDB58]/80 text-xs tracking-widest uppercase">
              Recherche IA
            </span>
          </div>
        </motion.a>

        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * i }}
              className="relative px-4 py-2 text-[#FAF3E0]/80 hover:text-[#FAF3E0] text-sm font-medium transition-colors group"
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-[#FFDB58] group-hover:w-3/4 transition-all duration-300" />
            </motion.a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 text-sm text-[#FAF3E0]/90 hover:text-[#FAF3E0] transition-colors"
          >
            Connexion
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(255,219,88,0.4)" }}
            whileTap={{ scale: 0.95 }}
            className="px-5 py-2.5 text-sm font-semibold bg-gradient-to-r from-[#8B0000] to-[#8B0000]/80 text-[#FAF3E0] rounded-full border border-[#FFDB58]/30 hover:border-[#FFDB58] transition-all"
          >
            Rejoindre
          </motion.button>
        </div>

        <button
          type="button"
          aria-label="Menu"
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
        >
          <motion.span
            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-[#FAF3E0] block"
          />
          <motion.span
            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
            className="w-6 h-0.5 bg-[#FAF3E0] block"
          />
          <motion.span
            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
            className="w-6 h-0.5 bg-[#FAF3E0] block"
          />
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#1C1C1C]/98 backdrop-blur-xl border-t border-[#FAF3E0]/10 overflow-hidden"
          >
            <nav className="flex flex-col p-4 gap-1">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.05 * i }}
                  onClick={() => setMenuOpen(false)}
                  className="px-4 py-3 text-[#FAF3E0] hover:bg-[#8B0000]/20 rounded-lg transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-[#FAF3E0]/10">
                <button
                  type="button"
                  className="px-4 py-3 text-[#FAF3E0] border border-[#FAF3E0]/20 rounded-lg"
                >
                  Connexion
                </button>
                <button
                  type="button"
                  className="px-4 py-3 bg-[#8B0000] text-[#FAF3E0] rounded-lg font-semibold"
                >
                  Rejoindre
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
