'use client';

export default function ConfidenceBadge({ score, size = 'md' }) {
  const clampedScore = Math.max(0, Math.min(100, Math.round(score ?? 0)));

  // Color tiers
  let barColor, textColor, bgColor, glowColor;
  if (clampedScore <= 40) {
    barColor = 'bg-gradient-to-r from-red-500 to-rose-400';
    textColor = 'text-rose-600';
    bgColor = 'bg-rose-100';
    glowColor = 'shadow-rose-200';
  } else if (clampedScore <= 60) {
    barColor = 'bg-gradient-to-r from-amber-500 to-yellow-400';
    textColor = 'text-amber-600';
    bgColor = 'bg-amber-50';
    glowColor = 'shadow-amber-200';
  } else if (clampedScore <= 80) {
    barColor = 'bg-gradient-to-r from-emerald-500 to-green-400';
    textColor = 'text-emerald-600';
    bgColor = 'bg-emerald-50';
    glowColor = 'shadow-emerald-200';
  } else {
    barColor = 'bg-gradient-to-r from-green-500 to-lime-400';
    textColor = 'text-green-600';
    bgColor = 'bg-green-50';
    glowColor = 'shadow-green-200';
  }

  // Size variants
  const sizeConfig = {
    sm: {
      wrapper: 'gap-1.5',
      barHeight: 'h-1.5',
      barWidth: 'w-16',
      text: 'text-xs font-semibold',
      rounded: 'rounded-full',
      padding: 'px-2 py-0.5',
    },
    md: {
      wrapper: 'gap-2',
      barHeight: 'h-2',
      barWidth: 'w-24',
      text: 'text-sm font-semibold',
      rounded: 'rounded-full',
      padding: 'px-2.5 py-1',
    },
    lg: {
      wrapper: 'gap-2.5',
      barHeight: 'h-3',
      barWidth: 'w-32',
      text: 'text-base font-bold',
      rounded: 'rounded-full',
      padding: 'px-3 py-1.5',
    },
  };

  const s = sizeConfig[size] || sizeConfig.md;

  return (
    <div
      className={`inline-flex items-center ${s.wrapper} ${bgColor} ${s.padding} rounded-full shadow-sm ${glowColor}`}
    >
      {/* Progress bar track */}
      <div
        className={`${s.barWidth} ${s.barHeight} bg-gray-200/70 ${s.rounded} overflow-hidden relative`}
      >
        {/* Filled portion */}
        <div
          className={`${s.barHeight} ${s.rounded} ${barColor} transition-all duration-700 ease-out`}
          style={{ width: `${clampedScore}%` }}
        />
      </div>

      {/* Percentage text */}
      <span className={`${s.text} ${textColor} tabular-nums tracking-tight`}>
        {clampedScore}%
      </span>
    </div>
  );
}
