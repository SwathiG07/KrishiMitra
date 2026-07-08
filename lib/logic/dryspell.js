import rainfallData from '../data/rainfallData.json';
import cropWaterNeeds from '../data/cropWaterNeeds.json';
import actions from '../data/actions.json';

/**
 * Analyzes dry spell risk for a given district and crop.
 *
 * Calculates rolling 7-day rainfall windows and compares against
 * the crop's weekly water requirement. Flags alerts when deficit
 * exceeds 50%.
 *
 * @param {{ district: string, crop: string }} params
 * @returns {{ alerts: Array, sensorCoverage: string, dailyRainfall: Array, weeklyRequirement: number }}
 */
export function analyzeDrySpell({ district, crop }) {
  // --- Fetch district data ---
  const districtData = rainfallData.districts[district];
  if (!districtData) {
    return {
      alerts: [],
      sensorCoverage: 'Unknown',
      dailyRainfall: [],
      weeklyRequirement: 0,
      error: `No rainfall data available for district: ${district}`,
    };
  }

  const { sensorCoverage, dailyRainfall } = districtData;

  // --- Fetch crop water needs ---
  const cropNeeds = cropWaterNeeds[crop];
  if (!cropNeeds) {
    return {
      alerts: [],
      sensorCoverage,
      dailyRainfall,
      weeklyRequirement: 0,
      error: `No water requirement data available for crop: ${crop}`,
    };
  }

  const weeklyRequirement = cropNeeds.weeklyRequirement_mm;

  // --- Certainty word based on sensor coverage ---
  const certaintyMap = {
    Sparse: 'Possible',
    Medium: 'Likely',
    Dense: 'Confirmed',
  };
  const certaintyWord = certaintyMap[sensorCoverage] || 'Possible';

  // --- Calculate rolling 7-day rainfall windows ---
  const alerts = [];
  const windowSize = 7;

  for (let i = 0; i <= dailyRainfall.length - windowSize; i++) {
    const window = dailyRainfall.slice(i, i + windowSize);
    const totalRainfall = window.reduce((sum, day) => sum + day.rainfall_mm, 0);
    const deficit = weeklyRequirement - totalRainfall;
    const deficitPercent = Math.round((deficit / weeklyRequirement) * 100);

    if (deficitPercent > 50) {
      // Determine severity
      const severity = deficitPercent > 70 ? 'Severe' : 'Moderate';
      const severityKey = severity.toLowerCase();

      // Find the matching action from actions.json
      const actionList = actions[severityKey] || [];
      const actionEntry = actionList.find((a) => a.crop === crop);
      const action = actionEntry
        ? actionEntry.action
        : `${severity} dry spell detected. Contact your local RSK for guidance.`;
      const actionTE = actionEntry ? actionEntry.actionTE : '';

      const windowStart = window[0].date;
      const windowEnd = window[window.length - 1].date;

      // Generate SMS preview (< 160 chars)
      const smsPreview = generateSmsPreview({
        certaintyWord,
        severity,
        crop,
        district,
        deficitPercent,
        action,
      });

      // Generate voice call script
      const voiceScript = generateVoiceScript({
        certaintyWord,
        severity,
        crop,
        district,
        deficitPercent,
        windowStart,
        windowEnd,
        action,
      });

      alerts.push({
        severity,
        deficitPercent,
        windowStart,
        windowEnd,
        certaintyWord,
        action,
        actionTE,
        smsPreview,
        voiceScript,
      });
    }
  }

  return {
    alerts,
    sensorCoverage,
    dailyRainfall,
    weeklyRequirement,
  };
}

/**
 * Generates an SMS preview under 160 characters.
 */
function generateSmsPreview({ certaintyWord, severity, crop, district, deficitPercent, action }) {
  // Build a concise message; truncate action if needed
  const prefix = `KrishiMitra: ${certaintyWord} ${severity.toLowerCase()} dry spell for ${crop} in ${district} (${deficitPercent}% deficit). `;
  const remaining = 160 - prefix.length;

  if (remaining <= 0) {
    return prefix.slice(0, 157) + '...';
  }

  const actionShort = action.length > remaining ? action.slice(0, remaining - 3) + '...' : action;
  const sms = prefix + actionShort;
  return sms.slice(0, 160);
}

/**
 * Generates a voice call script for IVR or human-read delivery.
 */
function generateVoiceScript({ certaintyWord, severity, crop, district, deficitPercent, windowStart, windowEnd, action }) {
  return (
    `Namaskar, this is KrishiMitra alert for ${district} district. ` +
    `A ${certaintyWord.toLowerCase()} ${severity.toLowerCase()} dry spell has been detected for your ${crop} crop ` +
    `from ${formatDateForVoice(windowStart)} to ${formatDateForVoice(windowEnd)}, ` +
    `with a ${deficitPercent} percent rainfall deficit. ` +
    `Recommended action: ${action} ` +
    `For more help, contact your nearest Rythu Seva Kendra. Dhanyavaad.`
  );
}

/**
 * Formats an ISO date string to a spoken format like "July 5th".
 */
function formatDateForVoice(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const months = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December',
  ];
  const day = date.getDate();
  const suffix = getOrdinalSuffix(day);
  return `${months[date.getMonth()]} ${day}${suffix}`;
}

/**
 * Returns ordinal suffix for a day number (st, nd, rd, th).
 */
function getOrdinalSuffix(day) {
  if (day >= 11 && day <= 13) return 'th';
  switch (day % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}
