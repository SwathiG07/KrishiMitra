/**
 * Creates a Rythu Seva Kendra (RSK) triage ticket from diagnosis results.
 *
 * Priority logic:
 *   - High: if any diagnosis is related to pest spread (bollworm, whitefly, early_blight, root_rot)
 *   - Low:  if diagnoses are only nutrient deficiencies
 *
 * @param {{ farmerId: string, district: string, crop: string, imageOrTranscript: string, diagnoses: Array }} params
 * @returns {Object} The generated RSK ticket
 */
export function createRSKTicket({ farmerId, district, crop, imageOrTranscript, diagnoses }) {
  const timestamp = new Date().toISOString();
  const ticketId = 'RSK-' + Date.now();

  // Truncate imageOrTranscript to 200 characters
  const truncatedContent = imageOrTranscript
    ? String(imageOrTranscript).length > 200
      ? String(imageOrTranscript).slice(0, 200) + '...'
      : String(imageOrTranscript)
    : '';

  // Take top 2 diagnoses with confidence
  const top2Diagnoses = (diagnoses || []).slice(0, 2).map((d) => ({
    id: d.id,
    name: d.name,
    confidence: d.confidence,
    severity: d.severity,
    priorityTag: d.priorityTag,
    recommendation: d.recommendation,
  }));

  // Determine priority tag
  // High if any pest-spread related (bollworm, whitefly, early_blight, root_rot have High priorityTag)
  // Low if only deficiency-related
  const highPriorityIds = ['bollworm', 'whitefly', 'early_blight', 'root_rot'];
  const hasHighPriority = top2Diagnoses.some(
    (d) => highPriorityIds.includes(d.id) || d.priorityTag === 'High'
  );
  const priorityTag = hasHighPriority ? 'High' : 'Low';

  return {
    ticketId,
    farmerId,
    district,
    crop,
    imageOrTranscript: truncatedContent,
    top2Diagnoses,
    priorityTag,
    timestamp,
    status: 'Pending RSK Review',
  };
}
