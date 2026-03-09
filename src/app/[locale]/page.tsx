import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { History } from "@/components/sections/History";
import { Culture } from "@/components/sections/Culture";
import { TechThinking } from "@/components/sections/TechThinking";
import { ConsultantDialogue } from "@/components/sections/ConsultantDialogue";
import { JsonLd } from "@/components/seo/JsonLd";
import { useTranslations } from "next-intl";

export default function Home() {
  const t = useTranslations("Footer");
  const year = new Date().getFullYear();

  return (
    <main className="min-h-screen bg-black text-white selection:bg-blue-500/30 selection:text-blue-200">
      <JsonLd />
      <Navbar />
      <Hero />
      <History />
      <Culture />
      <TechThinking />
      <ConsultantDialogue />
      
      {/* Footer */}
      <footer className="py-12 border-t border-zinc-800 bg-zinc-950 text-center text-zinc-500 text-sm">
        <div className="container mx-auto px-4">
          <div className="mb-8 flex flex-col md:flex-row justify-center items-center gap-6">
            <a href="#" className="hover:text-blue-400 transition-colors">{t("about")}</a>
            <a href="#" className="hover:text-blue-400 transition-colors">{t("contact")}</a>
            <a href="#" className="hover:text-blue-400 transition-colors">{t("join")}</a>
            <a href="#" className="hover:text-blue-400 transition-colors">{t("privacy")}</a>
          </div>
          <p>{t("rights", { year })}</p>
          <p className="mt-2 text-zinc-600">{t("poweredBy")}</p>
        </div>
      </footer>
    </main>
  );
}
