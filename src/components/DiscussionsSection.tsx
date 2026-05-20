import { motion } from "framer-motion";
import { discussions } from "../data/mockData";

export default function DiscussionsSection() {
  return (
    <section className="py-24 bg-[#1C1C1C] relative overflow-hidden">
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-96 h-96 bg-[#8B0000]/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-[#FFDB58] text-sm font-semibold uppercase tracking-widest">
              Discussions en direct
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#FAF3E0] mt-3 mb-6">
              Echangez en temps reel
            </h2>
            <p className="text-[#FAF3E0]/50 leading-relaxed mb-8">
              Repondez aux commentaires, creez des fils de discussion structures et
              recevez des notifications instantanees pour chaque interaction.
            </p>

            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800&q=80"
                alt=""
                className="w-full h-64 sm:h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C] via-transparent to-transparent" />
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ repeat: Infinity, duration: 3 }}
                className="absolute bottom-4 left-4 right-4 p-4 bg-[#FAF3E0]/10 backdrop-blur-md rounded-xl border border-[#FAF3E0]/20"
              >
                <p className="text-[#FAF3E0] text-sm">
                  +47 nouveaux commentaires dans les dernieres 24h
                </p>
              </motion.div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {discussions.map((discussion, i) => (
              <motion.div
                key={discussion.id}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ x: 8, borderColor: "rgba(255,219,88,0.4)" }}
                className="flex gap-4 p-5 rounded-2xl bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 transition-all cursor-default"
              >
                <motion.img
                  src={discussion.avatar}
                  alt={discussion.user}
                  whileHover={{ scale: 1.1 }}
                  className="w-12 h-12 rounded-full object-cover flex-shrink-0 ring-2 ring-[#8B0000]/50"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[#FAF3E0] font-semibold text-sm truncate">
                      {discussion.user}
                    </span>
                    <span className="text-[#FAF3E0]/40 text-xs flex-shrink-0">
                      {discussion.time}
                    </span>
                  </div>
                  <p className="text-[#FAF3E0]/70 text-sm leading-relaxed">
                    {discussion.content}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-[#FFDB58] text-xs font-medium">
                      {discussion.replies} reponses
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 mt-4 rounded-xl border border-dashed border-[#FAF3E0]/20 text-[#FAF3E0]/60 hover:text-[#FFDB58] hover:border-[#FFDB58]/50 transition-colors text-sm"
            >
              Voir toutes les discussions
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
