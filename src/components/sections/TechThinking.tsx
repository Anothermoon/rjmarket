"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Cpu, LineChart, Shield, Network } from "lucide-react";
import { useTranslations } from "next-intl";

const icons = {
  ecosystem: Network,
  performance: Cpu,
  seo: LineChart,
  ux: Shield,
};

export function TechThinking() {
  const t = useTranslations("TechThinking");
  const items = t.raw("items") as any[];

  return (
    <section id="tech-thinking" className="py-24 bg-black relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-400 text-sm font-semibold mb-4 border border-blue-500/20">
            {t("badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            {t("title")}
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => {
            const Icon = icons[item.id as keyof typeof icons] || Cpu;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative p-8 rounded-2xl bg-zinc-900 border border-zinc-800 hover:border-blue-500/50 transition-all duration-300"
              >
                {/* Glow Effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                <div className="relative z-10">
                  <div className="w-12 h-12 rounded-lg bg-blue-500/10 flex items-center justify-center mb-6 group-hover:bg-blue-500/20 transition-colors">
                    <Icon className="w-6 h-6 text-blue-400" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition-colors">
                    {item.title}
                  </h3>
                  
                  <div className="space-y-4 my-6">
                    <div className="flex items-start gap-3">
                      <span className="text-zinc-500 text-sm font-mono mt-1">Target</span>
                      <p className="text-sm font-medium text-zinc-300">{item.businessGoal}</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-zinc-500 text-sm font-mono mt-1">Tech</span>
                      <p className="text-sm font-medium text-blue-300">{item.techSolution}</p>
                    </div>
                  </div>
                  
                  <p className="text-zinc-400 text-sm leading-relaxed border-t border-zinc-800 pt-4 mt-4">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
