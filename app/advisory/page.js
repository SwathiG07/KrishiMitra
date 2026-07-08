"use client";

import { useState } from "react";
import Link from "next/link";
import { analyzeDrySpell } from "@/lib/logic/dryspell";
import AlertCard from "@/components/AlertCard";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";
import Toast from "@/components/Toast";

const t = {
  en: {
    title: "Dry-Spell Advisory",
    subtitle: "Rolling 7-day rainfall deficit analysis",
    selectDistrict: "Select District",
    selectCrop: "Select Crop",
    analyze: "Analyze Rainfall",
    back: "← Back",
    noAlerts: "No significant dry-spell alerts detected for this combination.",
    rainfallChart: "14-Day Rainfall Data",
    sensorCoverage: "Sensor Coverage",
    weeklyReq: "Weekly Water Requirement",
    mmPerWeek: "mm/week",
    day: "Day",
    rainfall: "Rainfall (mm)",
    smsSent: "SMS simulation sent successfully!",
    voiceCallSent: "Voice call simulation initiated!",
    dataStale: "Data last updated: 8 months ago",
    alertsFound: "alerts detected",
  },
  te: {
    title: "వర్షాభావ సలహా",
    subtitle: "7-రోజుల వర్షపాతం లోటు విశ్లేషణ",
    selectDistrict: "జిల్లా ఎంచుకోండి",
    selectCrop: "పంట ఎంచుకోండి",
    analyze: "వర్షపాతం విశ్లేషించండి",
    back: "← వెనుకకు",
    noAlerts: "ఈ కలయికకు గణనీయమైన వర్షాభావ హెచ్చరికలు కనుగొనబడలేదు.",
    rainfallChart: "14-రోజుల వర్షపాతం డేటా",
    sensorCoverage: "సెన్సార్ కవరేజ్",
    weeklyReq: "వారపు నీటి అవసరం",
    mmPerWeek: "మి.మీ/వారం",
    day: "రోజు",
    rainfall: "వర్షపాతం (మి.మీ)",
    smsSent: "SMS అనుకరణ విజయవంతంగా పంపబడింది!",
    voiceCallSent: "వాయిస్ కాల్ అనుకరణ ప్రారంభించబడింది!",
    dataStale: "డేటా చివరిగా నవీకరించబడింది: 8 నెలల క్రితం",
    alertsFound: "హెచ్చరికలు కనుగొనబడ్డాయి",
  },
};

const districts = ["Warangal", "Nalgonda", "Khammam"];
const crops = [
  { id: "cotton", name: "Cotton", nameTE: "పత్తి" },
  { id: "paddy", name: "Paddy", nameTE: "వరి" },
  { id: "redgram", name: "Red Gram", nameTE: "కందులు" },
  { id: "maize", name: "Maize", nameTE: "మొక్కజొన్న" },
  { id: "groundnut", name: "Groundnut", nameTE: "వేరుశెనగ" },
  { id: "chilli", name: "Chilli", nameTE: "మిరప" },
];

const sensorBadge = {
  Sparse: { color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  Medium: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  Dense: { color: "#22c55e", bg: "rgba(34,197,94,0.1)" },
};

export default function AdvisoryPage() {
  const [lang, setLang] = useState("en");
  const [district, setDistrict] = useState("");
  const [crop, setCrop] = useState("");
  const [results, setResults] = useState(null);
  const [toast, setToast] = useState({ show: false, message: "" });
  const labels = t[lang];

  function handleAnalyze(e) {
    e.preventDefault();
    if (!district || !crop) return;
    const res = analyzeDrySpell({ district, crop });
    setResults(res);
  }

  function handleSendSMS() {
    setToast({ show: true, message: labels.smsSent });
  }

  function handleSendVoice() {
    setToast({ show: true, message: labels.voiceCallSent });
  }

  const maxRain = results
    ? Math.max(...results.dailyRainfall.map((d) => d.rainfall_mm), 10)
    : 10;

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      <header className="px-6 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-[#6b7280] hover:text-white transition-colors">
            {labels.back}
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl">🌧️</span>
            <span className="text-lg font-bold gradient-text">{labels.title}</span>
          </div>
        </div>
        <LanguageToggle lang={lang} onToggle={setLang} />
      </header>

      <main className="flex-1 px-6 py-8">
        <div className="max-w-5xl mx-auto">
          <div className="stale-banner mb-6">
            <span>⚠️</span>
            <span>{labels.dataStale}</span>
          </div>

          {/* Form */}
          <form onSubmit={handleAnalyze} className="glass-card p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">{labels.selectDistrict}</label>
                <select className="form-input" value={district} onChange={(e) => setDistrict(e.target.value)} id="advisory-district">
                  <option value="">{labels.selectDistrict}</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">{labels.selectCrop}</label>
                <select className="form-input" value={crop} onChange={(e) => setCrop(e.target.value)} id="advisory-crop">
                  <option value="">{labels.selectCrop}</option>
                  {crops.map((c) => (
                    <option key={c.id} value={c.id}>
                      {lang === "en" ? c.name : c.nameTE}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mt-6">
              <button type="submit" className="btn-primary" id="analyze-btn">
                📈 {labels.analyze}
              </button>
            </div>
          </form>

          {results && (
            <>
              {/* Info bar */}
              <div className="flex flex-wrap gap-4 mb-6">
                <div className="glass-card px-4 py-3 flex items-center gap-2">
                  <span className="text-xs text-[#6b7280]">{labels.sensorCoverage}:</span>
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      color: sensorBadge[results.sensorCoverage]?.color,
                      background: sensorBadge[results.sensorCoverage]?.bg,
                    }}
                  >
                    {results.sensorCoverage}
                  </span>
                </div>
                <div className="glass-card px-4 py-3 flex items-center gap-2">
                  <span className="text-xs text-[#6b7280]">{labels.weeklyReq}:</span>
                  <span className="text-xs font-semibold text-white">
                    {results.weeklyRequirement} {labels.mmPerWeek}
                  </span>
                </div>
              </div>

              {/* Rainfall chart */}
              <div className="glass-card p-5 mb-8">
                <h3 className="text-sm font-semibold text-[#9ca3af] mb-4">{labels.rainfallChart}</h3>
                <div className="flex items-end gap-1 h-32">
                  {results.dailyRainfall.map((d, i) => {
                    const pct = (d.rainfall_mm / maxRain) * 100;
                    const isDry = d.rainfall_mm <= 3;
                    return (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <span className="text-[10px] text-[#6b7280]">{d.rainfall_mm}</span>
                        <div
                          className="w-full rounded-t-sm transition-all duration-300"
                          style={{
                            height: `${Math.max(pct, 2)}%`,
                            background: isDry
                              ? "rgba(239, 68, 68, 0.4)"
                              : "linear-gradient(to top, #16a34a, #22c55e)",
                            minHeight: "2px",
                          }}
                        />
                        <span className="text-[9px] text-[#6b7280]">
                          {d.date.slice(8)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Alerts */}
              {results.alerts.length === 0 ? (
                <div className="glass-card p-6 text-center">
                  <span className="text-3xl block mb-2">✅</span>
                  <p className="text-[#9ca3af]">{labels.noAlerts}</p>
                </div>
              ) : (
                <div>
                  <p className="text-sm text-[#9ca3af] mb-4">
                    {results.alerts.length} {labels.alertsFound}
                  </p>
                  <div className="space-y-4">
                    {results.alerts.map((alert, i) => (
                      <AlertCard
                        key={i}
                        severity={alert.severity}
                        certaintyWord={alert.certaintyWord}
                        deficitPercent={alert.deficitPercent}
                        action={alert.action}
                        actionTE={alert.actionTE}
                        smsPreview={alert.smsPreview}
                        voiceScript={alert.voiceScript}
                        onSendSMS={handleSendSMS}
                        onSendVoice={handleSendVoice}
                        lang={lang}
                        windowStart={alert.windowStart}
                        windowEnd={alert.windowEnd}
                      />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer lang={lang} />
      <Toast
        message={toast.message}
        show={toast.show}
        onClose={() => setToast({ show: false, message: "" })}
      />
    </div>
  );
}
