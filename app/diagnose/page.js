"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { diagnoseFromText, diagnoseFromImage } from "@/lib/logic/diagnose";
import { createRSKTicket } from "@/lib/logic/triage";
import ConfidenceBadge from "@/components/ConfidenceBadge";
import RSKTicketCard from "@/components/RSKTicketCard";
import LanguageToggle from "@/components/LanguageToggle";
import Footer from "@/components/Footer";

const t = {
  en: {
    title: "Crop Health & RSK Routing",
    subtitle: "Diagnose crop issues and route to expert support",
    back: "← Back",
    uploadPhoto: "Upload Photo",
    voiceInput: "Voice input (simulated transcription)",
    voicePlaceholder: "Describe the symptoms you see on your crop... e.g. 'My cotton plants have small holes in the bolls and I see caterpillars'",
    diagnose: "Diagnose",
    diagnosisResults: "Diagnosis Results",
    aiDemoLabel: "AI Diagnosis (prototype demo model, not live CV inference)",
    diagnosisUnclear: "Diagnosis unclear — escalating to expert",
    rskTicket: "RSK Ticket Generated",
    selectDistrict: "Select District",
    selectCrop: "Select Crop",
    farmerId: "Farmer ID",
    farmerIdPlaceholder: "e.g. TG-WGL-00451",
    confidence: "Confidence",
    recommendation: "Recommendation",
    severity: "Severity",
    affectedCrops: "Affected Crops",
    orSeparator: "OR",
    photoSelected: "Photo selected",
    analyzePhoto: "Analyze Photo",
    analyzeText: "Analyze Description",
    dataStale: "Data last updated: 8 months ago",
  },
  te: {
    title: "పంట ఆరోగ్యం & RSK రూటింగ్",
    subtitle: "పంట సమస్యలను గుర్తించి నిపుణులకు పంపండి",
    back: "← వెనుకకు",
    uploadPhoto: "ఫోటో అప్‌లోడ్ చేయండి",
    voiceInput: "వాయిస్ ఇన్‌పుట్ (అనుకరణ ట్రాన్స్‌క్రిప్షన్)",
    voicePlaceholder: "మీ పంటపై కనిపించే లక్షణాలను వివరించండి...",
    diagnose: "విశ్లేషించండి",
    diagnosisResults: "విశ్లేషణ ఫలితాలు",
    aiDemoLabel: "AI విశ్లేషణ (ప్రోటోటైప్ డెమో మోడల్)",
    diagnosisUnclear: "రోగ నిర్ధారణ అస్పష్టం — నిపుణులకు పంపబడుతోంది",
    rskTicket: "RSK టిక్కెట్ సృష్టించబడింది",
    selectDistrict: "జిల్లా ఎంచుకోండి",
    selectCrop: "పంట ఎంచుకోండి",
    farmerId: "రైతు ID",
    farmerIdPlaceholder: "ఉదా. TG-WGL-00451",
    confidence: "విశ్వాసం",
    recommendation: "సిఫార్సు",
    severity: "తీవ్రత",
    affectedCrops: "ప్రభావిత పంటలు",
    orSeparator: "లేదా",
    photoSelected: "ఫోటో ఎంచుకోబడింది",
    analyzePhoto: "ఫోటో విశ్లేషించండి",
    analyzeText: "వివరణ విశ్లేషించండి",
    dataStale: "డేటా చివరిగా నవీకరించబడింది: 8 నెలల క్రితం",
  },
};

const districts = ["Warangal", "Nalgonda", "Khammam"];
const crops = [
  { id: "cotton", name: "Cotton" },
  { id: "paddy", name: "Paddy" },
  { id: "redgram", name: "Red Gram" },
  { id: "maize", name: "Maize" },
  { id: "groundnut", name: "Groundnut" },
  { id: "chilli", name: "Chilli" },
];

const severityColors = {
  High: { color: "#ef4444", bg: "rgba(239,68,68,0.1)" },
  Medium: { color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
  Low: { color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
};

export default function DiagnosePage() {
  const [lang, setLang] = useState("en");
  const [district, setDistrict] = useState("Warangal");
  const [crop, setCrop] = useState("cotton");
  const [farmerId, setFarmerId] = useState("TG-WGL-00451");
  const [textInput, setTextInput] = useState("");
  const [selectedFile, setSelectedFile] = useState(null);
  const [diagResult, setDiagResult] = useState(null);
  const [ticket, setTicket] = useState(null);
  const [inputMode, setInputMode] = useState(null); // 'text' | 'image'
  const fileInputRef = useRef(null);
  const labels = t[lang];

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      setTextInput("");
    }
  }

  function handleDiagnoseText(e) {
    e.preventDefault();
    if (!textInput.trim()) return;
    setInputMode("text");
    const result = diagnoseFromText(textInput);
    setDiagResult(result);

    // Always create RSK ticket
    const tkt = createRSKTicket({
      farmerId: farmerId || "TG-UNKNOWN",
      district,
      crop,
      imageOrTranscript: textInput,
      diagnoses: result.diagnoses,
    });
    setTicket(tkt);
  }

  function handleDiagnoseImage(e) {
    e.preventDefault();
    if (!selectedFile) return;
    setInputMode("image");
    const result = diagnoseFromImage(selectedFile.name, selectedFile.size);
    setDiagResult(result);

    const tkt = createRSKTicket({
      farmerId: farmerId || "TG-UNKNOWN",
      district,
      crop,
      imageOrTranscript: `[Photo: ${selectedFile.name}]`,
      diagnoses: result.diagnoses,
    });
    setTicket(tkt);
  }

  return (
    <div className="min-h-screen flex flex-col bg-grid">
      <header className="px-6 py-4 flex items-center justify-between border-b border-[rgba(255,255,255,0.06)]">
        <div className="flex items-center gap-4">
          <Link href="/" className="text-sm text-[#6b7280] hover:text-white transition-colors">
            {labels.back}
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-xl">🩺</span>
            <span className="text-lg font-bold gradient-text">{labels.title}</span>
          </div>
        </div>
        <LanguageToggle lang={lang} onToggle={setLang} />
      </header>

      <main className="flex-1 px-6 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="stale-banner mb-6">
            <span>⚠️</span>
            <span>{labels.dataStale}</span>
          </div>

          {/* Context inputs */}
          <div className="glass-card p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="form-label">{labels.farmerId}</label>
                <input
                  type="text"
                  className="form-input"
                  value={farmerId}
                  onChange={(e) => setFarmerId(e.target.value)}
                  placeholder={labels.farmerIdPlaceholder}
                  id="farmer-id-input"
                />
              </div>
              <div>
                <label className="form-label">{labels.selectDistrict}</label>
                <select className="form-input" value={district} onChange={(e) => setDistrict(e.target.value)} id="diag-district">
                  {districts.map((d) => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="form-label">{labels.selectCrop}</label>
                <select className="form-input" value={crop} onChange={(e) => setCrop(e.target.value)} id="diag-crop">
                  {crops.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Input modes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Photo upload */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#9ca3af] mb-4 flex items-center gap-2">
                📷 {labels.uploadPhoto}
              </h3>
              <div
                className="border-2 border-dashed border-[rgba(255,255,255,0.1)] rounded-xl p-8 text-center cursor-pointer hover:border-[rgba(34,197,94,0.3)] transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  className="hidden"
                  accept="image/*"
                  onChange={handleFileChange}
                  id="photo-upload"
                />
                {selectedFile ? (
                  <div>
                    <span className="text-3xl block mb-2">📸</span>
                    <p className="text-sm text-white font-medium">{selectedFile.name}</p>
                    <p className="text-xs text-[#6b7280] mt-1">
                      {(selectedFile.size / 1024).toFixed(1)} KB • {labels.photoSelected}
                    </p>
                  </div>
                ) : (
                  <div>
                    <span className="text-3xl block mb-2">🖼️</span>
                    <p className="text-sm text-[#6b7280]">{labels.uploadPhoto}</p>
                  </div>
                )}
              </div>
              {selectedFile && (
                <button onClick={handleDiagnoseImage} className="btn-primary mt-4 w-full justify-center" id="diagnose-photo-btn">
                  🔬 {labels.analyzePhoto}
                </button>
              )}
            </div>

            {/* Text / voice input */}
            <div className="glass-card p-6">
              <h3 className="text-sm font-semibold text-[#9ca3af] mb-4 flex items-center gap-2">
                🎙️ {labels.voiceInput}
              </h3>
              <textarea
                className="form-input h-32 resize-none"
                placeholder={labels.voicePlaceholder}
                value={textInput}
                onChange={(e) => {
                  setTextInput(e.target.value);
                  setSelectedFile(null);
                }}
                id="voice-input-text"
              />
              {textInput.trim() && (
                <button onClick={handleDiagnoseText} className="btn-primary mt-4 w-full justify-center" id="diagnose-text-btn">
                  🔬 {labels.analyzeText}
                </button>
              )}
            </div>
          </div>

          {/* Diagnosis Results */}
          {diagResult && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-2">{labels.diagnosisResults}</h2>

              {/* Demo label */}
              {inputMode === "image" && (
                <div className="mb-4 rounded-xl p-3 flex items-center gap-2 text-xs"
                  style={{ background: "rgba(99,102,241,0.1)", border: "1px solid rgba(99,102,241,0.25)", color: "#818cf8" }}>
                  <span>ℹ️</span>
                  <span>{labels.aiDemoLabel}</span>
                </div>
              )}

              {/* Unclear escalation */}
              {diagResult.unclear && (
                <div className="mb-4 rounded-xl p-4 flex items-center gap-3"
                  style={{ background: "rgba(245,158,11,0.1)", border: "1px solid rgba(245,158,11,0.25)", color: "#f59e0b" }}>
                  <span className="text-xl">⚠️</span>
                  <span className="font-medium">{labels.diagnosisUnclear}</span>
                </div>
              )}

              {/* Diagnosis cards */}
              {!diagResult.unclear && (
                <div className="space-y-4">
                  {diagResult.diagnoses.map((diag, i) => (
                    <div key={diag.id} className="glass-card p-5">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-white">
                            {lang === "te" && diag.nameTE ? diag.nameTE : diag.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1">
                            <span
                              className="text-xs font-semibold px-2 py-0.5 rounded-full"
                              style={{
                                color: severityColors[diag.severity]?.color,
                                background: severityColors[diag.severity]?.bg,
                              }}
                            >
                              {labels.severity}: {diag.severity}
                            </span>
                            {diag.affectedCrops && (
                              <span className="text-xs text-[#6b7280]">
                                {labels.affectedCrops}: {diag.affectedCrops.join(", ")}
                              </span>
                            )}
                          </div>
                        </div>
                        <ConfidenceBadge score={Math.round(diag.confidence)} />
                      </div>

                      <div className="mt-3 p-3 rounded-lg" style={{ background: "rgba(255,255,255,0.03)" }}>
                        <p className="text-xs text-[#6b7280] mb-1">{labels.recommendation}</p>
                        <p className="text-sm text-[#d1d5db]">
                          {lang === "te" && diag.recommendationTE
                            ? diag.recommendationTE
                            : diag.recommendation}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* RSK Ticket */}
          {ticket && (
            <div className="mb-8">
              <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                🎥 {labels.rskTicket}
              </h2>
              <RSKTicketCard ticket={ticket} lang={lang} />
            </div>
          )}
        </div>
      </main>

      <Footer lang={lang} />
    </div>
  );
}
