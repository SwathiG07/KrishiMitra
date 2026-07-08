'use client';

export default function LanguageToggle({ lang, onToggle }) {
  const isEN = lang === 'en';

  return (
    <button
      onClick={() => onToggle(isEN ? 'te' : 'en')}
      className="relative inline-flex items-center h-9 w-[88px] rounded-full bg-gray-200/80 p-1 transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 shadow-inner cursor-pointer"
      aria-label={`Switch to ${isEN ? 'Telugu' : 'English'}`}
    >
      {/* Sliding pill */}
      <span
        className={`absolute top-1 h-7 w-10 rounded-full bg-white shadow-md transition-all duration-300 ease-in-out ${
          isEN ? 'left-1' : 'left-[42px]'
        }`}
      />

      {/* EN label */}
      <span
        className={`relative z-10 flex-1 text-center text-xs font-bold transition-colors duration-300 ${
          isEN ? 'text-emerald-700' : 'text-gray-400'
        }`}
      >
        EN
      </span>

      {/* Telugu label */}
      <span
        className={`relative z-10 flex-1 text-center text-xs font-bold transition-colors duration-300 ${
          !isEN ? 'text-emerald-700' : 'text-gray-400'
        }`}
      >
        తె
      </span>
    </button>
  );
}
