import { motion } from "framer-motion";
import { socialLinks } from "../data/mockData";

const footerLinks = [
  {
    title: "Plateforme",
    links: ["Articles", "Commentaires", "Notifications", "Moderation"],
  },
  {
    title: "Ressources",
    links: ["Guide utilisateur", "API", "Documentation", "FAQ"],
  },
  {
    title: "Legal",
    links: ["Mentions legales", "Confidentialite", "CGU", "Cookies"],
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-[#1C1C1C] border-t border-[#FAF3E0]/10 overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#8B0000]/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFDB58]/10 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2">
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="flex items-center gap-3 mb-6"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8B0000] to-[#FFDB58] flex items-center justify-center">
                <span className="text-[#FAF3E0] font-bold text-xl">FC</span>
              </div>
              <div>
                <h3 className="text-[#FAF3E0] font-bold text-xl">Forum Citoyen</h3>
                <p className="text-[#FFDB58]/70 text-sm">Recherche developpeur IA</p>
              </div>
            </motion.div>
            <p className="text-[#FAF3E0]/60 text-sm leading-relaxed max-w-sm mb-6">
              Plateforme de debat citoyen dediee a la recherche collaborative sur
              l intelligence artificielle et la participation numerique.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-10 h-10 rounded-full bg-[#FAF3E0]/5 border border-[#FAF3E0]/10 flex items-center justify-center text-[#FAF3E0]/70 hover:text-[#FFDB58] hover:border-[#FFDB58]/50 transition-colors text-xs font-bold"
                >
                  {social.name.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-[#FFDB58] font-semibold mb-4 text-sm uppercase tracking-wider">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <motion.a
                      href="#"
                      whileHover={{ x: 4, color: "#FAF3E0" }}
                      className="text-[#FAF3E0]/50 hover:text-[#FAF3E0] text-sm transition-colors inline-block"
                    >
                      {link}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 pt-8 border-t border-[#FAF3E0]/10 flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-[#FAF3E0]/40 text-sm text-center sm:text-left">
            2026 Forum Citoyen. Tous droits reserves. Demo visuelle.
          </p>
          <div className="flex items-center gap-2">
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-2 h-2 rounded-full bg-green-500"
            />
            <span className="text-[#FAF3E0]/40 text-sm">Plateforme operationnelle</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
