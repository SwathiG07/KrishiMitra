# KrishiMitra 🌱

**Agricultural Intelligence for Small & Marginal Indian Farmers**

## Problem

Over 80% of India's 120 million small and marginal farmers rely entirely on monsoon rains. Unpredictable dry spells, lack of soil-specific crop guidance, and delayed pest/disease diagnosis result in devastating crop failures. These farmers — often without smartphones or internet literacy — are the most data-disconnected stakeholders in Indian agriculture.

## Solution

KrishiMitra is a voice-first, SMS-based agricultural intelligence platform that delivers:

1. **Crop Recommendation Engine** — Data-driven crop suggestions scored against soil type, land size, and groundwater availability for Telangana districts
2. **Dry-Spell Advisory System** — Rolling 7-day rainfall deficit analysis with severity-graded alerts, SMS/voice-call previews, and crop-specific low-cost action recommendations
3. **Crop Health Diagnosis + RSK Routing** — Symptom-based diagnosis via text description or photo upload, with automatic escalation and ticket generation for Raitha Seva Kendra (RSK) experts when confidence is low

## Tech Stack

- **Framework**: Next.js (App Router)
- **Styling**: Tailwind CSS v4
- **Language**: JavaScript (ES modules)
- **Data**: Static JSON files (no external DB or API calls)
- **i18n**: English / Telugu toggle via hardcoded JSON translation dictionaries
- **Deployment**: Vercel-ready (zero config changes)

## Setup

```bash
npm install && npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
krishimitra/
├── app/
│   ├── layout.js           # Root layout with metadata
│   ├── page.js             # Landing page
│   ├── recommend/page.js   # Module 1: Crop Recommendation
│   ├── advisory/page.js    # Module 2: Dry-Spell Advisory
│   └── diagnose/page.js    # Module 3: Crop Health Diagnosis
├── components/
│   ├── AlertCard.js         # Dry-spell alert card with SMS/voice previews
│   ├── ConfidenceBadge.js   # Visual confidence percentage indicator
│   ├── Footer.js            # Site footer with data disclaimer
│   ├── LanguageToggle.js    # EN/తె language switch
│   ├── RSKTicketCard.js     # RSK support ticket display card
│   └── Toast.js             # Success notification toast
├── lib/
│   ├── data/
│   │   ├── actions.json          # Dry-spell advisory actions per crop
│   │   ├── cropSuitability.json  # 6 crops with soil, water, yield data
│   │   ├── cropWaterNeeds.json   # Weekly water requirements per crop
│   │   ├── rainfallData.json     # 14-day rainfall for 3 districts
│   │   ├── symptomPatterns.json  # 5 crop health issue patterns
│   │   └── translations.json    # EN/TE UI string translations
│   └── logic/
│       ├── recommend.js    # Crop scoring algorithm
│       ├── dryspell.js     # Rainfall deficit analysis
│       ├── diagnose.js     # Text/image diagnosis (mock CV)
│       └── triage.js       # RSK ticket generation
└── README.md
```

## Known Limitations / Production Roadmap

### What's Mocked in This Prototype

| Feature | Prototype Status | Production Integration |
|---------|-----------------|----------------------|
| Weather data | Static 14-day JSON | IMD API (India Meteorological Department) |
| Soil/crop data | Static JSON lookup tables | ISRO Bhuvan GIS layers, ICAR soil maps |
| Groundwater depth | Manual user input | CGWB (Central Ground Water Board) API |
| Crop image diagnosis | Deterministic hash-based mock | Trained CNN/Vision model (ResNet/EfficientNet) |
| Voice input | Text box simulating transcription | Bhashini ASR (Automatic Speech Recognition) |
| Voice output | Static script preview | Bhashini TTS (Text-to-Speech) |
| SMS delivery | Non-functional button with toast | Gupshup / Twilio SMS gateway |
| IVR voice calls | Non-functional button with toast | Twilio / Exotel IVR integration |
| RSK ticket routing | Local ticket object rendering | Integration with state agriculture dept CRM |
| Sensor coverage | Static per-district label | IoT rain gauge network / ISRO INSAT data |
| Language support | EN + Telugu (hardcoded JSON) | Bhashini NMT for 10+ Indian languages |
| User authentication | None (demo) | Aadhaar-linked farmer ID / OTP |

### What Would Change in Production

- **Real-time data pipelines** from IMD, ISRO, CGWB refreshed hourly/daily
- **ML models** for crop recommendation (collaborative filtering on historical yield data) and crop health diagnosis (computer vision on labeled disease datasets)
- **Voice-first UX** via toll-free IVR number — farmers call in, speak symptoms, receive advice in their language
- **SMS alerts** triggered automatically when dry-spell thresholds are crossed in a farmer's registered district
- **Offline-first PWA** for field agents with sync-when-connected capability
- **PMFBY integration** for automatic crop insurance claim initiation

## Data Sources (Prototype)

All data in this prototype is **static/cached** and representative of real Telangana agricultural conditions. District names (Warangal, Nalgonda, Khammam) and crops (cotton, redgram, paddy, maize, groundnut, chilli) are real. Numerical values are realistic approximations based on publicly available agricultural data.

**No live API calls are made. No real farmer data is collected or transmitted.**
