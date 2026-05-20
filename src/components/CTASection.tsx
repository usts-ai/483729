import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-[#8B0000] via-[#1C1C1C] to-[#8B0000]" />
      <div className="absolute inset-0 opacity-20">
        <img
          src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#FAF3E0] mb-6">
            Rejoignez le debat citoyen sur l IA
          </h2>
          <p className="text-[#FAF3E0]/70 text-lg mb-10 max-w-2xl mx-auto">
            Inscrivez-vous gratuitement, publiez vos articles et participez a la
            recherche collective sur l intelligence artificielle.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(255,219,88,0.5)" }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 bg-[#FFDB58] text-[#1C1C1C] font-bold rounded-full text-lg"
            >
              Creer un compte
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-full sm:w-auto px-10 py-4 bg-transparent text-[#FAF3E0] font-bold rounded-full text-lg border-2 border-[#FAF3E0]/40 hover:border-[#FAF3E0]"
            >
              Decouvrir la documentation
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
