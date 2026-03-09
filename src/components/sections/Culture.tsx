"use client";

import { motion } from "framer-motion";
import { COMPANY_INFO } from "@/data";
import { Heart, Target, Lightbulb } from "lucide-react";

export function Culture() {
  const icons = {
    "用户至上": Heart,
    "诚信正直": Target,
    "拥抱变化": Lightbulb,
    "持续创新": Lightbulb,
  };

  return (
    <section id="culture" className="py-24 bg-zinc-900 text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-b from-black to-transparent opacity-50 pointer-events-none" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-white">
              企业文化
            </h2>
            <div className="space-y-8">
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-blue-400 uppercase tracking-wider">Mission</span>
                <h3 className="text-2xl font-bold text-white">{COMPANY_INFO.mission}</h3>
                <p className="text-zinc-400">致力于为科研工作者提供最高效、便捷的采购体验。</p>
              </div>
              
              <div className="flex flex-col gap-2">
                <span className="text-sm font-semibold text-purple-400 uppercase tracking-wider">Vision</span>
                <h3 className="text-2xl font-bold text-white">{COMPANY_INFO.vision}</h3>
                <p className="text-zinc-400">构建覆盖全球的科研物资供应链网络。</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            {COMPANY_INFO.values.map((value, index) => {
              // Simple icon mapping logic or default
              const Icon = icons[value as keyof typeof icons] || Target;
              
              return (
                <div 
                  key={index} 
                  className="p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:scale-105 transition-all duration-300"
                >
                  <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center mb-4 text-blue-400">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white mb-2">{value}</h4>
                  <p className="text-sm text-zinc-500">
                    我们将{value}作为每一项决策的核心准则。
                  </p>
                </div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
