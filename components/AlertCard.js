'use client';

export default function AlertCard({
  severity,
  certaintyWord,
  deficitPercent,
  action,
  actionTE,
  smsPreview,
  voiceScript,
  onSendSMS,
  onSendVoice,
  lang = 'en',
  windowStart,
  windowEnd,
}) {
  const isSevere = severity?.toLowerCase() === 'severe';

  const cardBg = isSevere
    ? 'bg-gradient-to-br from-red-600 via-red-700 to-rose-800'
    : 'bg-gradient-to-br from-amber-500 via-orange-500 to-amber-600';

  const severityBadgeBg = isSevere
    ? 'bg-red-900/40 text-red-100 border-red-400/30'
    : 'bg-amber-900/30 text-amber-100 border-amber-300/30';

  const actionText = lang === 'te' && actionTE ? actionTE : action;

  const labels = {
    en: {
      severity: 'Severity',
      certainty: 'Certainty',
      deficit: 'Deficit',
      window: 'Alert Window',
      recommended: 'Recommended Action',
      smsPreview: 'SMS Preview',
      voiceScript: 'Voice Script',
      sendSMS: 'Send SMS',
      sendVoice: 'Send Voice Call',
      chars: 'chars',
    },
    te: {
      severity: 'తీవ్రత',
      certainty: 'నిశ్చయత',
      deficit: 'లోటు',
      window: 'హెచ్చరిక విండో',
      recommended: 'సిఫార్సు చర్య',
      smsPreview: 'SMS ప్రివ్యూ',
      voiceScript: 'వాయిస్ స్క్రిప్ట్',
      sendSMS: 'SMS పంపు',
      sendVoice: 'వాయిస్ కాల్ పంపు',
      chars: 'అక్షరాలు',
    },
  };

  const t = labels[lang] || labels.en;

  return (
    <div
      className={`${cardBg} rounded-2xl shadow-2xl overflow-hidden text-white`}
    >
      {/* Header strip */}
      <div className="px-6 pt-5 pb-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          {/* Severity badge */}
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-bold border ${severityBadgeBg} backdrop-blur-sm`}
          >
            {isSevere ? '🔴' : '🟡'} {severity}
          </span>

          {/* Window dates */}
          {windowStart && windowEnd && (
            <span className="text-xs text-white/70 font-medium bg-white/10 px-3 py-1 rounded-full">
              {t.window}: {windowStart} – {windowEnd}
            </span>
          )}
        </div>

        {/* Stats row */}
        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
            <p className="text-xs text-white/60 uppercase tracking-wider font-medium">
              {t.certainty}
            </p>
            <p className="text-lg font-bold mt-0.5">{certaintyWord}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3">
            <p className="text-xs text-white/60 uppercase tracking-wider font-medium">
              {t.deficit}
            </p>
            <p className="text-lg font-bold mt-0.5">{deficitPercent}%</p>
          </div>
        </div>
      </div>

      {/* Recommended action */}
      <div className="px-6 py-4 bg-black/10">
        <p className="text-xs text-white/60 uppercase tracking-wider font-medium mb-1.5">
          {t.recommended}
        </p>
        <p className="text-sm leading-relaxed font-medium text-white/95">
          {actionText}
        </p>
      </div>

      {/* SMS + Voice previews */}
      <div className="px-6 py-5 space-y-4 bg-black/15">
        {/* SMS Preview — phone bubble style */}
        {smsPreview && (
          <div>
            <p className="text-xs text-white/50 uppercase tracking-wider font-medium mb-2">
              📱 {t.smsPreview}
            </p>
            <div className="relative bg-white/95 text-gray-800 rounded-2xl rounded-bl-sm px-4 py-3 text-sm leading-relaxed shadow-lg max-w-sm">
              {smsPreview}
              <span className="block text-right text-xs text-gray-400 mt-1.5">
                {smsPreview.length} {t.chars}
                {smsPreview.length <= 160 && ' ✓'}
              </span>
              {/* Bubble tail */}
              <div className="absolute -bottom-0 -left-1.5 w-3 h-3 bg-white/95 rotate-45 rounded-sm" />
            </div>
          </div>
        )}

        {/* Voice script */}
        {voiceScript && (
          <div>
            <p className="text-xs text-white/50 uppercase tracking-wider font-medium mb-2">
              📞 {t.voiceScript}
            </p>
            <div className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm leading-relaxed text-white/90 italic backdrop-blur-sm">
              &ldquo;{voiceScript}&rdquo;
            </div>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="px-6 py-4 bg-black/20 flex gap-3 flex-wrap">
        <button
          onClick={onSendSMS}
          className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-white text-gray-900 font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-gray-100 active:scale-[0.98] transition-all duration-150 shadow-md cursor-pointer"
        >
          📱 {t.sendSMS}
        </button>
        <button
          onClick={onSendVoice}
          className="flex-1 min-w-[140px] inline-flex items-center justify-center gap-2 bg-white/15 border border-white/30 text-white font-semibold text-sm px-5 py-2.5 rounded-xl hover:bg-white/25 active:scale-[0.98] transition-all duration-150 backdrop-blur-sm cursor-pointer"
        >
          📞 {t.sendVoice}
        </button>
      </div>
    </div>
  );
}
