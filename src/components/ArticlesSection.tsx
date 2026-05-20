import { motion } from "framer-motion";
import { featuredArticles } from "../data/mockData";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function ArticlesSection() {
  return (
    <section id="articles" className="py-24 bg-[#FAF3E0] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#FFDB58]/10 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#8B0000] text-sm font-semibold uppercase tracking-widest">
            Publications recentes
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C1C1C] mt-3">
            Articles a la une
          </h2>
          <p className="text-[#1C1C1C]/60 mt-4 max-w-xl mx-auto">
            Decouvrez les dernieres contributions de la communaute citoyenne sur
            l intelligence artificielle et la participation numerique.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {featuredArticles.map((article, index) => (
            <motion.article
              key={article.id}
              variants={item}
              whileHover={{ y: -8 }}
              className={`group relative bg-white rounded-2xl overflow-hidden shadow-xl shadow-[#1C1C1C]/5 ${
                index === 0 ? "md:col-span-2 lg:col-span-1 lg:row-span-1" : ""
              }`}
            >
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <motion.img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.08 }}
                  transition={{ duration: 0.6 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1C1C]/80 to-transparent" />
                <span className="absolute top-4 left-4 px-3 py-1 bg-[#8B0000] text-[#FAF3E0] text-xs font-semibold rounded-full">
                  {article.category}
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-[#1C1C1C]/50 text-xs mb-3">
                  <span>{article.author}</span>
                  <span>|</span>
                  <span>{article.date}</span>
                  <span>|</span>
                  <span>{article.readTime}</span>
                </div>

                <h3 className="text-xl font-bold text-[#1C1C1C] mb-3 group-hover:text-[#8B0000] transition-colors line-clamp-2">
                  {article.title}
                </h3>
                <p className="text-[#1C1C1C]/60 text-sm leading-relaxed line-clamp-3 mb-4">
                  {article.excerpt}
                </p>

                <div className="flex items-center justify-between pt-4 border-t border-[#1C1C1C]/10">
                  <div className="flex items-center gap-4 text-sm text-[#1C1C1C]/50">
                    <motion.span whileHover={{ scale: 1.1 }} className="flex items-center gap-1 cursor-default">
                      <svg className="w-4 h-4 text-[#8B0000]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 2 2 0 00-2 2v4H4.44a2 2 0 00-1.962 1.608l-1.2 6A2 2 0 004.44 18h2.106a4 4 0 003.388-2.11l.05-.025A2 2 0 009 15.763v-5.43z" />
                      </svg>
                      {article.likes}
                    </motion.span>
                    <motion.span whileHover={{ scale: 1.1 }} className="flex items-center gap-1 cursor-default">
                      <svg className="w-4 h-4 text-[#8B0000]" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7.5-8 7.5S2 13.866 2 10 5.582 2.5 10 2.5 10 6.134 10 10zm-2 0a6 6 0 11-12 0 6 6 0 0112 0zm-5-3a1 1 0 100 2 1 1 0 000-2zm0 4a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" />
                      </svg>
                      {article.comments}
                    </motion.span>
                  </div>
                  <motion.span
                    whileHover={{ x: 4 }}
                    className="text-[#8B0000] text-sm font-semibold flex items-center gap-1 cursor-default"
                  >
                    Lire
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.span>
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-3 bg-[#1C1C1C] text-[#FAF3E0] rounded-full font-semibold hover:bg-[#8B0000] transition-colors"
          >
            Voir tous les articles
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
