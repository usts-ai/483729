import { motion } from "framer-motion";

const automationFeatures = [
  {
    title: "Moderation IA",
    description: "Detection automatique des contenus inappropries avec file de validation humaine.",
    status: "Actif",
    progress: 94,
  },
  {
    title: "Publication planifiee",
    description: "Planifiez vos articles pour une diffusion optimale aux heures de pointe.",
    status: "Actif",
    progress: 87,
  },
  {
    title: "Notifications intelligentes",
    description: "Alertes personnalisees pour les reponses et mentions dans vos fils.",
    status: "Actif",
    progress: 91,
  },
];

export default function AutomationSection() {
  return (
    <section id="automatisation" className="py-24 bg-[#FAF3E0] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#8B0000] text-sm font-semibold uppercase tracking-widest">
            Automatisation
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C1C1C] mt-3">
            Intelligence au service de la moderation
          </h2>
          <p className="text-[#1C1C1C]/60 mt-4 max-w-2xl mx-auto">
            Des mecanismes automatises pour moderer les commentaires, planifier les
            publications et garantir une experience utilisateur optimale.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            {automationFeatures.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 rounded-2xl bg-white shadow-lg border border-[#1C1C1C]/5"
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-lg font-bold text-[#1C1C1C]">{feature.title}</h3>
                    <p className="text-[#1C1C1C]/60 text-sm mt-1">{feature.description}</p>
                  </div>
                  <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full flex-shrink-0">
                    {feature.status}
                  </span>
                </div>
                <div className="h-2 bg-[#1C1C1C]/10 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${feature.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.2, duration: 1, ease: "easeOut" }}
                    className="h-full bg-gradient-to-r from-[#8B0000] to-[#FFDB58] rounded-full"
                  />
                </div>
                <p className="text-right text-[#1C1C1C]/40 text-xs mt-2">
                  {feature.progress}% efficacite
                </p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&q=80"
                alt=""
                className="w-full h-72 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#8B0000]/60 to-[#1C1C1C]/80" />
            </div>

            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute -top-4 -right-4 sm:top-6 sm:right-6 p-4 bg-white rounded-2xl shadow-xl"
            >
              <div className="text-2xl font-bold text-[#8B0000]">2.4k</div>
              <div className="text-[#1C1C1C]/60 text-xs">Commentaires moderes</div>
            </motion.div>

            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, delay: 1 }}
              className="absolute -bottom-4 -left-4 sm:bottom-6 sm:left-6 p-4 bg-[#1C1C1C] rounded-2xl shadow-xl"
            >
              <div className="text-2xl font-bold text-[#FFDB58]">99.2%</div>
              <div className="text-[#FAF3E0]/60 text-xs">Disponibilite</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
