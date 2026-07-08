'use client';

import ConfidenceBadge from './ConfidenceBadge';

export default function RSKTicketCard({ ticket, lang = 'en' }) {
  const {
    ticketId,
    farmerId,
    district,
    crop,
    imageOrTranscript,
    top2Diagnoses,
    priorityTag,
    timestamp,
    status,
  } = ticket || {};

  const labels = {
    en: {
      ticketId: 'Ticket ID',
      farmerId: 'Farmer ID',
      district: 'District',
      crop: 'Crop',
      diagnoses: 'Top Diagnoses',
      transcript: 'Input / Transcript',
      created: 'Created',
      priority: 'Priority',
    },
    te: {
      ticketId: 'టిక్కెట్ ID',
      farmerId: 'రైతు ID',
      district: 'జిల్లా',
      crop: 'పంట',
      diagnoses: 'ప్రధాన రోగ నిర్ధారణలు',
      transcript: 'ఇన్‌పుట్ / ట్రాన్‌స్క్రిప్ట్',
      created: 'సృష్టించబడింది',
      priority: 'ప్రాధాన్యత',
    },
  };

  const t = labels[lang] || labels.en;

  // Status styling
  const statusStyles = {
    Pending: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Open: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    Resolved: 'bg-green-100 text-green-800 border-green-300',
    Closed: 'bg-gray-100 text-gray-600 border-gray-300',
  };
  const statusClass =
    statusStyles[status] || 'bg-blue-100 text-blue-800 border-blue-300';

  // Priority styling
  const isHighPriority =
    priorityTag?.toLowerCase() === 'high' ||
    priorityTag?.toLowerCase() === 'urgent';
  const priorityClass = isHighPriority
    ? 'bg-red-100 text-red-700 border-red-300'
    : 'bg-blue-100 text-blue-700 border-blue-300';

  // Format timestamp
  const formattedTime = timestamp
    ? new Date(timestamp).toLocaleString(lang === 'te' ? 'te-IN' : 'en-IN', {
        dateStyle: 'medium',
        timeStyle: 'short',
      })
    : '—';

  // Truncate transcript
  const truncatedTranscript =
    imageOrTranscript && imageOrTranscript.length > 120
      ? imageOrTranscript.slice(0, 120) + '…'
      : imageOrTranscript;

  return (
    <div className="relative bg-white rounded-2xl border-2 border-dashed border-gray-300 shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
      {/* Tear-line effect at top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-emerald-400 via-green-500 to-teal-500" />

      {/* Left accent strip */}
      <div
        className={`absolute top-0 left-0 w-1.5 h-full ${isHighPriority ? 'bg-red-500' : 'bg-blue-500'}`}
      />

      {/* Header */}
      <div className="px-6 pt-5 pb-3">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">
              {t.ticketId}
            </p>
            <p className="text-lg font-bold text-gray-900 font-mono tracking-wide mt-0.5">
              {ticketId || '—'}
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {/* Status badge */}
            <span
              className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${statusClass}`}
            >
              {status === 'Pending' && '⏳ '}
              {status === 'Resolved' && '✅ '}
              {status}
            </span>

            {/* Priority badge */}
            {priorityTag && (
              <span
                className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${priorityClass}`}
              >
                {isHighPriority ? '🔺' : '🔹'} {t.priority}: {priorityTag}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Dashed separator — tear-line effect */}
      <div className="mx-5 border-t-2 border-dashed border-gray-200 relative">
        <div className="absolute -left-7 -top-2.5 w-5 h-5 bg-gray-50 rounded-full border-2 border-gray-200" />
        <div className="absolute -right-7 -top-2.5 w-5 h-5 bg-gray-50 rounded-full border-2 border-gray-200" />
      </div>

      {/* Body */}
      <div className="px-6 py-4 space-y-4">
        {/* Info grid */}
        <div className="grid grid-cols-3 gap-3">
          <div className="bg-gray-50 rounded-xl px-3 py-2.5">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
              {t.farmerId}
            </p>
            <p className="text-sm font-semibold text-gray-800 mt-0.5 truncate">
              {farmerId || '—'}
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl px-3 py-2.5">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
              {t.district}
            </p>
            <p className="text-sm font-semibold text-gray-800 mt-0.5 truncate">
              {district || '—'}
            </p>
          </div>
          <div className="bg-gray-50 rounded-xl px-3 py-2.5">
            <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">
              {t.crop}
            </p>
            <p className="text-sm font-semibold text-gray-800 mt-0.5 truncate">
              {crop || '—'}
            </p>
          </div>
        </div>

        {/* Top 2 Diagnoses */}
        {top2Diagnoses && top2Diagnoses.length > 0 && (
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-2">
              {t.diagnoses}
            </p>
            <div className="space-y-2">
              {top2Diagnoses.slice(0, 2).map((diag, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between bg-gray-50/80 rounded-xl px-4 py-2.5 border border-gray-100"
                >
                  <span className="text-sm text-gray-700 font-medium">
                    {idx + 1}. {diag.label || diag.name || diag}
                  </span>
                  {(diag.confidence !== undefined || diag.score !== undefined) && (
                    <ConfidenceBadge
                      score={diag.confidence ?? diag.score}
                      size="sm"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Transcript / image info */}
        {imageOrTranscript && (
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium mb-1.5">
              {t.transcript}
            </p>
            <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl px-4 py-3 border border-gray-100 italic">
              &ldquo;{truncatedTranscript}&rdquo;
            </p>
          </div>
        )}
      </div>

      {/* Footer with timestamp */}
      <div className="px-6 py-3 bg-gray-50/70 border-t border-gray-100">
        <p className="text-xs text-gray-400">
          {t.created}: <span className="font-medium text-gray-500">{formattedTime}</span>
        </p>
      </div>
    </div>
  );
}
