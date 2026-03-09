"use client";

import { motion } from "framer-motion";
import { MessageSquare, User } from "lucide-react";
import { useTranslations } from "next-intl";

export function ConsultantDialogue() {
  const t = useTranslations("ConsultantDialogue");
  const dialogues = t.raw("dialogues") as any[];

  return (
    <section id="consultant" className="py-24 bg-zinc-950 relative">
      <div className="container mx-auto px-4 md:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-purple-500/10 text-purple-400 text-sm font-semibold mb-4 border border-purple-500/20">
            {t("badge")}
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
            {t("title")}
          </h2>
          <p className="text-zinc-400 max-w-2xl mx-auto">
            {t("subtitle")}
          </p>
        </motion.div>

        <div className="space-y-12 max-w-4xl mx-auto">
          {dialogues.map((dialogue, index) => (
            <motion.div
              key={dialogue.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col md:flex-row gap-6 p-6 md:p-8 rounded-2xl bg-zinc-900/50 border border-zinc-800 hover:border-purple-500/30 transition-all duration-300"
            >
              {/* Question */}
              <div className="flex-1 md:w-1/3 border-b md:border-b-0 md:border-r border-zinc-800 pb-6 md:pb-0 md:pr-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center">
                    <User className="w-5 h-5 text-purple-400" />
                  </div>
                  <span className="text-sm font-bold text-purple-400">{t("consultant")}</span>
                </div>
                <h3 className="text-xl font-semibold text-white leading-snug">
                  {dialogue.question}
                </h3>
              </div>

              {/* Answer */}
              <div className="flex-[2] md:pl-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                    <MessageSquare className="w-5 h-5 text-blue-400" />
                  </div>
                  <span className="text-sm font-bold text-blue-400">{t("lead")}</span>
                </div>
                
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-zinc-900 border border-zinc-800/50">
                    <span className="text-xs font-mono text-zinc-500 uppercase tracking-wider block mb-2">{t("analysis")}</span>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      {dialogue.analysis}
                    </p>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-blue-900/10 border border-blue-500/10">
                    <span className="text-xs font-mono text-blue-400/70 uppercase tracking-wider block mb-2">{t("solution")}</span>
                    <p className="text-zinc-200 text-sm leading-relaxed font-medium">
                      {dialogue.solution}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
