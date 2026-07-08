"use client";

import { useState } from "react";
import Link from "next/link";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";

const translations = {
  en: {
    appTitle: "KrishiMitra",
    appSubtitle: "Agricultural Intelligence for Indian Farmers",
    problemStatement:
      "Over 80% of India’s 120 million small farmers rely on monsoon rains. Unpredictable dry spells destroy crops and livelihoods. KrishiMitra bridges the data gap with voice-first, SMS-based intelligence — no smartphone or internet literacy required.",
    cropRecommendation: "Crop Recommendation",
    cropRecommendationDesc:
      "Get data-driven crop suggestions based on your soil type, land size, and groundwater availability. Scored and ranked for your specific conditions.",
    drySpellAdvisory: "Dry-Spell Advisory",
    drySpellAdvisoryDesc:
      "Monitor rainfall deficits with rolling 7-day analysis. Receive SMS and voice-call alerts with specific low-cost actions for your crop.",
    cropHealthDiagnosis: "Crop Health & RSK Routing",
    cropHealthDiagnosisDesc:
      "Diagnose crop issues via photo or voice description. Auto-generates RSK tickets for expert review when confidence is low.",
  },
  te: {
    appTitle: "కృషిమిత్ర",
    appSubtitle:
      "భారతీయ రైతులకు వ్యవసాయ మేధస్సు",
    problemStatement:
      "భారతదేశంలోని 12 కోట్ల చిన్న రైతులలో 80% మంది వర్షాధారంపై ఆధారపడతారు. అనూహ్య వర్షాభావం పంటలను, జీవనోపాధిని నాశనం చేస్తుంది. కృషిమిత్ర వాయిస్-ఫస్ట్, SMS ఆధారిత మేధస్సుతో డేటా అంతరాన్ని తగ్గిస్తుంది.",
    cropRecommendation: "పంట సిఫార్సు",
    cropRecommendationDesc:
      "మీ నేల రకం, భూమి విస్తీర్ణం, భూగర్భ జల లభ్యత ఆధారంగా డేటా-ఆధారిత పంట సలహాలు పొందండి.",
    drySpellAdvisory:
      "వర్షాభావ సలహా",
    drySpellAdvisoryDesc:
      "7-రోజుల విశ్లేషణతో వర్షపాతం లోటులను పరిశీలించండి. మీ పంటకు నిర్దిష్ట చర్యలతో SMS మరియు వాయిస్-కాల్ హెచ్చరికలు పొందండి.",
    cropHealthDiagnosis:
      "పంట ఆరోగ్యం & RSK రూటింగ్",
    cropHealthDiagnosisDesc:
      "ఫోటో లేదా వాయిస్ వివరణ ద్వారా పంట సమస్యలను గుర్తించండి. విశ్వాసం తక్కువగా ఉన్నప్పుడు నిపుణుల సమీక్ష కోసం RSK టిక్కెట్లు స్వయంచాలకంగా సృష్టిస్తాయి.",
  },
};

const modules = [
  {
    key: "cropRecommendation",
    descKey: "cropRecommendationDesc",
    href: "/recommend",
    icon: "🌾",
    accentFrom: "#22c55e",
    accentTo: "#16a34a",
  },
  {
    key: "drySpellAdvisory",
    descKey: "drySpellAdvisoryDesc",
    href: "/advisory",
    icon: "🌧️",
    accentFrom: "#f59e0b",
    accentTo: "#d97706",
  },
  {
    key: "cropHealthDiagnosis",
    descKey: "cropHealthDiagnosisDesc",
    href: "/diagnose",
    icon: "🩺",
    accentFrom: "#6366f1",
    accentTo: "#4f46e5",
  },
];

export default function HomePage() {
  const [lang, setLang] = useState("en");
  const t = translations[lang];

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🌱</span>
          <span className="text-lg font-bold gradient-text">{t.appTitle}</span>
        </div>
        <LanguageToggle lang={lang} onToggle={setLang} />
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="hero-gradient py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-4 gradient-text leading-tight">
              {t.appTitle}
            </h1>
            <p className="text-lg md:text-xl text-[#9ca3af] mb-6 font-light">
              {t.appSubtitle}
            </p>
            <div className="max-w-2xl mx-auto">
              <p className="text-sm md:text-base text-[#6b7280] leading-relaxed">
                {t.problemStatement}
              </p>
            </div>
          </div>
        </section>

        {/* Module Cards */}
        <section className="px-6 pb-20 -mt-4">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
            {modules.map((mod) => (
              <Link
                key={mod.key}
                href={mod.href}
                className="module-card"
                style={{
                  "--accent-from": mod.accentFrom,
                  "--accent-to": mod.accentTo,
                }}
              >
                <div className="text-4xl mb-5">{mod.icon}</div>
                <h2 className="text-xl font-bold mb-3 text-white">
                  {t[mod.key]}
                </h2>
                <p className="text-sm text-[#9ca3af] leading-relaxed">
                  {t[mod.descKey]}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-medium" style={{ color: mod.accentFrom }}>
                  <span>
                    {lang === "en" ? "Explore" : "అన్వేషించండి"}
                  </span>
                  <span>→</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
