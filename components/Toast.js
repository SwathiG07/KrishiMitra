'use client';

import { useEffect, useState } from 'react';

export default function Toast({ message, show, onClose }) {
  const [visible, setVisible] = useState(false);
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (show) {
      setShouldRender(true);
      // Small delay to trigger the CSS transition
      const enterTimer = setTimeout(() => setVisible(true), 20);
      // Auto-dismiss after 3 seconds
      const dismissTimer = setTimeout(() => {
        setVisible(false);
      }, 3000);

      return () => {
        clearTimeout(enterTimer);
        clearTimeout(dismissTimer);
      };
    } else {
      setVisible(false);
    }
  }, [show]);

  // Remove from DOM after exit animation
  useEffect(() => {
    if (!visible && shouldRender) {
      const cleanup = setTimeout(() => {
        setShouldRender(false);
        if (onClose) onClose();
      }, 350);
      return () => clearTimeout(cleanup);
    }
  }, [visible, shouldRender, onClose]);

  if (!shouldRender) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999]">
      <div
        className={`flex items-center gap-3 bg-emerald-600 text-white pl-4 pr-5 py-3 rounded-xl shadow-2xl shadow-emerald-900/30 transition-all duration-300 ease-out ${
          visible
            ? 'translate-y-0 opacity-100 scale-100'
            : 'translate-y-4 opacity-0 scale-95'
        }`}
      >
        {/* Checkmark icon */}
        <span className="text-lg shrink-0">✅</span>

        {/* Message */}
        <p className="text-sm font-medium leading-snug">{message}</p>

        {/* Close button */}
        <button
          onClick={() => setVisible(false)}
          className="ml-2 shrink-0 w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/20 active:bg-white/30 transition-colors text-white/80 hover:text-white text-xs font-bold cursor-pointer"
          aria-label="Dismiss"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
