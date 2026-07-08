'use client';

export default function Footer({ lang = 'en' }) {
  const disclaimer = {
    en: 'Data sources: static/cached datasets for prototype demo. Production would integrate IMD, ISRO Bhuvan, CGWB, Bhashini ASR/TTS, Gupshup/Twilio SMS-IVR.',
    te: 'డేటా మూలాలు: ప్రోటోటైప్ డెమో కోసం స్టాటిక్/కాష్ చేసిన డేటాసెట్లు. ప్రొడక్షన్లో IMD, ISRO భువన్, CGWB, భాషిణి ASR/TTS, Gupshup/Twilio SMS-IVR అనుసంధానం.',
  };

  const text = disclaimer[lang] || disclaimer.en;

  return (
    <footer className="w-full border-t border-gray-200/60 bg-gray-50/50 backdrop-blur-sm">
      <div className="max-w-5xl mx-auto px-6 py-5">
        <div className="flex items-start gap-2">
          <span className="text-gray-300 text-sm mt-0.5 shrink-0">ℹ️</span>
          <p className="text-xs leading-relaxed text-gray-400 font-medium">
            {text}
          </p>
        </div>
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
          <p className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold">
            KrishiMitra
          </p>
          <p className="text-[10px] text-gray-300">
            © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
}
