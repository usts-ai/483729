import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { stats } from "../data/mockData";

function AnimatedCounter({
  value,
  suffix,
  inView,
}: {
  value: number;
  suffix: string;
  inView: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 2000;
    const step = Math.ceil(value / (duration / 16));
    const timer = setInterval(() => {
      start += step;
      if (start >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, value]);

  return (
    <span>
      {count.toLocaleString("fr-FR")}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const chartData = [65, 82, 45, 90, 72, 88, 95];
  const months = ["Jan", "Fev", "Mar", "Avr", "Mai", "Jun", "Jul"];

  return (
    <section id="communaute" className="py-24 bg-gradient-to-b from-[#FAF3E0] to-[#FAF3E0]/80 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#8B0000] text-sm font-semibold uppercase tracking-widest">
            Communaute active
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#1C1C1C] mt-3">
            Engagement en chiffres
          </h2>
        </motion.div>

        <div ref={ref} className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="text-center p-6 sm:p-8 rounded-2xl bg-white shadow-lg shadow-[#1C1C1C]/5 border border-[#1C1C1C]/5"
            >
              <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#8B0000] mb-2">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} inView={inView} />
              </div>
              <p className="text-[#1C1C1C]/60 text-xs sm:text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#1C1C1C] rounded-3xl p-6 sm:p-10 shadow-2xl"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <h3 className="text-[#FAF3E0] text-xl sm:text-2xl font-bold">
                Evolution de l engagement
              </h3>
              <p className="text-[#FAF3E0]/50 text-sm mt-1">
                Publications et commentaires sur 7 mois
              </p>
            </div>
            <div className="flex gap-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-[#FFDB58]" />
                <span className="text-[#FAF3E0]/60 text-xs">Articles</span>
              </div>
            </div>
          </div>

          <div className="flex items-end justify-between gap-2 sm:gap-4 h-40 sm:h-52">
            {chartData.map((height, i) => (
              <div key={months[i]} className="flex-1 flex flex-col items-center gap-2 h-full">
                <div className="flex-1 w-full max-w-12 flex items-end">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${height}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.8, ease: "easeOut" }}
                    whileHover={{ backgroundColor: "#FFDB58" }}
                    className="w-full rounded-t-lg bg-gradient-to-t from-[#8B0000] to-[#8B0000]/70 cursor-default transition-colors"
                    style={{ minHeight: 4 }}
                  />
                </div>
                <span className="text-[#FAF3E0]/40 text-xs">{months[i]}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
