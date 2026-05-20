import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const words = ["Debat", "Citoyen", "Intelligence", "Collective"];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="accueil"
      ref={ref}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1C1C1C]"
    >
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#1C1C1C]/60 via-[#1C1C1C]/80 to-[#1C1C1C]" />
      </motion.div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-[#FFDB58]/10"
            style={{
              width: 100 + i * 80,
              height: 100 + i * 80,
              left: `${10 + i * 15}%`,
              top: `${20 + (i % 3) * 20}%`,
            }}
            animate={{
              scale: [1, 1.1, 1],
              opacity: [0.1, 0.3, 0.1],
            }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#8B0000]/30 border border-[#8B0000]/50 mb-8"
        >
          <motion.span
            animate={{ opacity: [1, 0.5, 1] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-2 h-2 rounded-full bg-[#FFDB58]"
          />
          <span className="text-[#FAF3E0]/90 text-sm font-medium tracking-wide">
            Recherche developpeur IA pour forum citoyen
          </span>
        </motion.div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-[#FAF3E0] leading-tight mb-6">
          <span className="block">La voix citoyenne</span>
          <span className="block mt-2">
            au service de{" "}
            <span className="bg-gradient-to-r from-[#FFDB58] via-[#FAF3E0] to-[#FFDB58] bg-clip-text text-transparent">
              l innovation
            </span>
          </span>
        </h1>

        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {words.map((word, i) => (
            <motion.span
              key={word}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.15, type: "spring" }}
              whileHover={{ scale: 1.1, backgroundColor: "rgba(139,0,0,0.5)" }}
              className="px-4 py-2 rounded-full bg-[#FAF3E0]/5 border border-[#FAF3E0]/20 text-[#FFDB58] text-sm sm:text-base font-medium cursor-default"
            >
              {word}
            </motion.span>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="text-[#FAF3E0]/60 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Publiez, commentez et echangez sur l intelligence artificielle dans un
          espace democratique, modere et accessible a tous les citoyens.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,219,88,0.3)" }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-[#8B0000] to-[#8B0000]/70 text-[#FAF3E0] font-semibold rounded-full text-lg border border-[#FFDB58]/30"
          >
            Explorer le forum
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-full sm:w-auto px-8 py-4 bg-transparent text-[#FAF3E0] font-semibold rounded-full text-lg border border-[#FAF3E0]/30 hover:border-[#FFDB58]"
          >
            Publier un article
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="mt-16 flex justify-center"
        >
          <motion.a
            href="#articles"
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="flex flex-col items-center gap-2 text-[#FAF3E0]/40 hover:text-[#FFDB58] transition-colors"
          >
            <span className="text-xs uppercase tracking-widest">Decouvrir</span>
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
