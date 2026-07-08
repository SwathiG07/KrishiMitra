"use client";

import { useState } from "react";
import Link from "next/link";
import { getRecommendations } from "@/lib/logic/recommend";
import ConfidenceBadge from "@/components/ConfidenceBadge";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";

const t = {
  en: {
    title: "Crop Recommendation",
    subtitle: "Data-driven crop suggestions for your land",
    selectDistrict: "Select District",
    landSize: "Land Size (acres)",
    soilType: "Soil Type",
    groundwaterDepth: "Groundwater Depth (meters)",
    unknown: "Unknown",
    getRecommendations: "Get Recommendations",
    scoreBreakdown: "Score Breakdown",
    soil: "Soil Match",
    water: "Water Availability",
    land: "Land Viability",
    yieldLabel: "Typical Yield/Acre",
    market: "Market Price",
    season: "Season",
    waterNeed: "Water Need",
    excluded: "Not Viable",
    back: "← Back",
    confidenceReduced: "Confidence reduced — groundwater data unavailable.",
    dataStale: "Data last updated: 8 months ago",
    top3: "Top 3 Recommendations",
    otherCrops: "Other Crops",
  },
  te: {
    title: "పంట సిఫార్సు",
    subtitle: "మీ భూమికి డేటా-ఆధారిత పంట సలహాలు",
    selectDistrict: "జిల్లా ఎంచుకోండి",
    landSize: "భూమి విస్తీర్ణం (ఎకరాలు)",
    soilType: "నేల రకం",
    groundwaterDepth: "భూగర్భ జలాల లోతు (మీటర్లు)",
    unknown: "తెలియదు",
    getRecommendations: "సిఫార్సులు పొందండి",
    scoreBreakdown: "స్కోర్ విభజన",
    soil: "నేల సరిపోలిక",
    water: "నీటి లభ్యత",
    land: "భూమి అనుకూలత",
    yieldLabel: "ఎకరాకు దిగుబడి",
    market: "మార్కెట్ ధర",
    season: "కాలం",
    waterNeed: "నీటి అవసరం",
    excluded: "అనుకూలం కాదు",
    back: "← వెనుకకు",
    confidenceReduced: "విశ్వాసం తగ్గింది — భూగర్భ జల డేటా అందుబాటులో లేదు.",
    dataStale: "డేటా చివరిగా నవీకరించబడింది: 8 నెలల క్రితం",
    top3: "టాప్ 3 సిఫార్సులు",
    otherCrops: "ఇతర పంటలు",
  },
};

const cropEmojis = {
  cotton: "🧵",
  redgram: "🫘",
  paddy: "🌾",
  maize: "🌽",
  groundnut: "🥜",
  chilli: "🌶️",
};

const districts = ["Warangal", "Nalgonda", "Khammam"];
const soilTypes = ["Black cotton", "Red loamy", "Alluvial", "Sandy"];

export default function RecommendPage() {
  const [lang, setLang] = useState("en");
  const [district, setDistrict] = useState("");
  const [landSize, setLandSize] = useState("");
  const [soilType, setSoilType] = useState("");
  const [gwDepth, setGwDepth] = useState("");
  const [gwUnknown, setGwUnknown] = useState(false);
  const [results, setResults] = useState(null);

  const labels = t[lang];

  function handleSubmit(e) {
    e.preventDefault();
    const depth = gwUnknown ? "Unknown" : parseFloat(gwDepth) || "Unknown";
    const res = getRecommendations({
      district: district || "Warangal",
      landSize: parseFloat(landSize) || 1,
      soilType: soilType || "Black cotton",
      groundwaterDepth: depth,
    });
    setResults(res);
  }

  function getScoreColor(score) {
    if (score >= 81) return "#22c55e";
    if (score >= 61) return "#4ade80";
    if (score >= 41) return "#f59e0b";
    return "#ef4444";
  }

  const top3 = results
    ? results.recommendations.filter((r) => !r.excluded).slice(0, 3)
    : [];
  const others = results
    ? results.recommendations.filter((r) => !top3.includes(r))
    : [];

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-[#6b7280] hover:text-white transition-colors">
            {labels.back}
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl">🌾</span>
            <span className="text-lg font-bold gradient-text">{labels.title}</span>
          </div>
        </div>
        <LanguageToggle lang={lang} onToggle={setLang} />
      </header>

      <main className="flex-1 px-6 py-8">
        <div className="max-w-5xl mx-auto">
          {/* Stale data banner */}
          <div className="stale-banner mb-6">
            <span>⚠️</span>
            <span>{labels.dataStale}</span>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="glass-card p-6 mb-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="form-label">{labels.selectDistrict}</label>
                <select
                  className="form-input"
                  value={district}
                  onChange={(e) => setDistrict(e.target.value)}
                  id="district-select"
                >
                  <option value="">{labels.selectDistrict}</option>
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">{labels.landSize}</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="e.g. 2.5"
                  value={landSize}
                  onChange={(e) => setLandSize(e.target.value)}
                  min="0.1"
                  step="0.1"
                  id="land-size-input"
                />
              </div>

              <div>
                <label className="form-label">{labels.soilType}</label>
                <select
                  className="form-input"
                  value={soilType}
                  onChange={(e) => setSoilType(e.target.value)}
                  id="soil-type-select"
                >
                  <option value="">{labels.soilType}</option>
                  {soilTypes.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="form-label">{labels.groundwaterDepth}</label>
                <div className="flex items-center gap-3">
                  <input
                    type="number"
                    className="form-input flex-1"
                    placeholder="e.g. 15"
                    value={gwDepth}
                    onChange={(e) => setGwDepth(e.target.value)}
                    disabled={gwUnknown}
                    min="0"
                    id="gw-depth-input"
                  />
                  <label className="flex items-center gap-2 text-sm text-[#9ca3af] cursor-pointer whitespace-nowrap">
                    <input
                      type="checkbox"
                      checked={gwUnknown}
                      onChange={(e) => setGwUnknown(e.target.checked)}
                      className="accent-[#22c55e] w-4 h-4"
                      id="gw-unknown-checkbox"
                    />
                    {labels.unknown}
                  </label>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <button type="submit" className="btn-primary" id="recommend-btn">
                🔍 {labels.getRecommendations}
              </button>
            </div>
          </form>

          {/* Groundwater unknown banner */}
          {results && results.groundwaterUnknown && (
            <div className="mb-6 rounded-xl p-4 flex items-center gap-3 text-sm"
              style={{
                background: "rgba(245, 158, 11, 0.08)",
                border: "1px solid rgba(245, 158, 11, 0.25)",
                color: "#f59e0b",
              }}>
              <span className="text-lg">⚠️</span>
              <span>{labels.confidenceReduced}</span>
            </div>
          )}

          {/* Results */}
          {results && (
            <>
              {/* Top 3 */}
              {top3.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-xl font-bold mb-4 text-white">{labels.top3}</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {top3.map((rec, i) => (
                      <div
                        key={rec.cropId}
                        className="glass-card p-5 relative overflow-hidden"
                        style={{
                          borderTop: `3px solid ${getScoreColor(rec.score)}`,
                        }}
                      >
                        {i === 0 && (
                          <div className="absolute top-3 right-3 text-xs font-bold px-2 py-1 rounded-full"
                            style={{
                              background: "rgba(34, 197, 94, 0.15)",
                              color: "#22c55e",
                            }}>
                            #1
                          </div>
                        )}
                        <div className="flex items-center gap-3 mb-3">
                          <span className="text-3xl">{cropEmojis[rec.cropId] || "🌱"}</span>
                          <div>
                            <h3 className="font-bold text-white text-lg">{rec.cropName}</h3>
                            <span className="text-xs text-[#6b7280]">{rec.growingSeason}</span>
                          </div>
                        </div>

                        <div className="mb-3">
                          <ConfidenceBadge score={Math.round(rec.score)} size="lg" />
                        </div>

                        <p className="text-sm text-[#9ca3af] mb-4 leading-relaxed">
                          {rec.reason}
                        </p>

                        {/* Score breakdown */}
                        <div className="space-y-2 text-xs">
                          <div className="flex justify-between items-center">
                            <span className="text-[#6b7280]">{labels.soil}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-1.5 rounded-full bg-[rgba(255,255,255,0.05)]">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${(rec.soilScore / 40) * 100}%`,
                                    background: getScoreColor((rec.soilScore / 40) * 100),
                                  }}
                                />
                              </div>
                              <span className="text-[#9ca3af] w-8 text-right">
                                {Math.round(rec.soilScore)}/40
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[#6b7280]">{labels.water}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-1.5 rounded-full bg-[rgba(255,255,255,0.05)]">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${(rec.waterScore / 35) * 100}%`,
                                    background: getScoreColor((rec.waterScore / 35) * 100),
                                  }}
                                />
                              </div>
                              <span className="text-[#9ca3af] w-8 text-right">
                                {Math.round(rec.waterScore)}/35
                              </span>
                            </div>
                          </div>
                          <div className="flex justify-between items-center">
                            <span className="text-[#6b7280]">{labels.land}</span>
                            <div className="flex items-center gap-2">
                              <div className="w-20 h-1.5 rounded-full bg-[rgba(255,255,255,0.05)]">
                                <div
                                  className="h-full rounded-full"
                                  style={{
                                    width: `${(rec.landScore / 25) * 100}%`,
                                    background: getScoreColor((rec.landScore / 25) * 100),
                                  }}
                                />
                              </div>
                              <span className="text-[#9ca3af] w-8 text-right">
                                {Math.round(rec.landScore)}/25
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Meta info */}
                        <div className="mt-4 pt-3 border-t border-[rgba(255,255,255,0.06)] grid grid-cols-2 gap-2 text-xs">
                          <div>
                            <span className="text-[#6b7280]">{labels.yieldLabel}</span>
                            <p className="text-white font-medium">{rec.yieldPerAcre}</p>
                          </div>
                          <div>
                            <span className="text-[#6b7280]">{labels.market}</span>
                            <p className="text-white font-medium">{rec.marketPrice}</p>
                          </div>
                          <div>
                            <span className="text-[#6b7280]">{labels.waterNeed}</span>
                            <p className="text-white font-medium">{rec.waterNeedCategory}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Other / Excluded Crops */}
              {others.length > 0 && (
                <div>
                  <h2 className="text-lg font-semibold mb-3 text-[#9ca3af]">{labels.otherCrops}</h2>
                  <div className="space-y-3">
                    {others.map((rec) => (
                      <div
                        key={rec.cropId}
                        className={`glass-card p-4 flex items-center justify-between ${rec.excluded ? "crop-excluded" : ""}`}
                      >
                        <div className="flex items-center gap-3">
                          <span className="text-2xl">{cropEmojis[rec.cropId] || "🌱"}</span>
                          <div>
                            <h3 className="font-semibold text-white">{rec.cropName}</h3>
                            {rec.excluded && (
                              <p className="text-xs text-[#ef4444]">
                                {labels.excluded}: {rec.excludeReason}
                              </p>
                            )}
                            {!rec.excluded && (
                              <p className="text-xs text-[#9ca3af]">{rec.reason}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex-shrink-0 ml-4">
                          <ConfidenceBadge score={Math.round(rec.score)} size="sm" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
