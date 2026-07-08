import symptomPatterns from '../data/symptomPatterns.json';

/**
 * Diagnoses crop issues from a text description by matching against
 * known symptom keyword patterns.
 *
 * Confidence = (matchCount / totalKeywords) * 100, capped at 95, min 30 if any match.
 *
 * @param {string} text - Free-form text description of symptoms
 * @returns {{ diagnoses: Array, unclear: boolean }}
 */
export function diagnoseFromText(text) {
  if (!text || typeof text !== 'string') {
    return { diagnoses: [], unclear: true };
  }

  const lowerText = text.toLowerCase();

  const scored = symptomPatterns.map((pattern) => {
    const totalKeywords = pattern.keywords.length;

    // Count how many keywords appear in the input text
    const matchCount = pattern.keywords.reduce((count, keyword) => {
      return lowerText.includes(keyword.toLowerCase()) ? count + 1 : count;
    }, 0);

    // Calculate confidence
    let confidence = 0;
    if (matchCount > 0) {
      confidence = Math.round((matchCount / totalKeywords) * 100);
      confidence = Math.max(30, confidence); // minimum 30 if any match
      confidence = Math.min(95, confidence); // cap at 95
    }

    return {
      id: pattern.id,
      name: pattern.name,
      nameTE: pattern.nameTE,
      confidence,
      recommendation: pattern.recommendation,
      recommendationTE: pattern.recommendationTE,
      severity: pattern.severity,
      priorityTag: pattern.priorityTag,
      affectedCrops: pattern.affectedCrops,
      matchCount,
    };
  });

  // Filter to those with at least one match, sort by confidence descending
  const matched = scored
    .filter((s) => s.matchCount > 0)
    .sort((a, b) => b.confidence - a.confidence || b.matchCount - a.matchCount);

  // Take top 2
  const top2 = matched.slice(0, 2).map(({ matchCount, ...rest }) => rest);

  // If top confidence < 70, mark as unclear
  const unclear = top2.length === 0 || top2[0].confidence < 70;

  return {
    diagnoses: top2,
    unclear,
  };
}

/**
 * [MOCK / PROTOTYPE] Diagnoses crop issues from an uploaded image.
 *
 * This is a deterministic mock that generates a diagnosis based on
 * the file name and size. In production, this would be replaced by
 * an actual ML vision model API call.
 *
 * Hash logic:
 *   - patternIndex = (sum of charCodes of fileName+fileSize) % numPatterns
 *   - confidence = ((charCodeSum * 7) + fileSize) % 56 + 40  →  range 40–95
 *
 * @param {string} fileName - Name of the uploaded image file
 * @param {number} fileSize - Size of the image file in bytes
 * @returns {{ diagnoses: Array, unclear: boolean, isMock: true }}
 */
export function diagnoseFromImage(fileName, fileSize) {
  if (!fileName) {
    return { diagnoses: [], unclear: true, isMock: true };
  }

  const combinedStr = String(fileName) + String(fileSize || 0);
  const fileSizeNum = Number(fileSize) || 0;

  // Compute a simple deterministic hash from the combined string
  let charCodeSum = 0;
  for (let i = 0; i < combinedStr.length; i++) {
    charCodeSum += combinedStr.charCodeAt(i);
  }

  // Select primary pattern
  const primaryIndex = charCodeSum % symptomPatterns.length;
  const primaryPattern = symptomPatterns[primaryIndex];

  // Calculate primary confidence (40–95 range)
  let primaryConfidence = ((charCodeSum * 7) + fileSizeNum) % 56 + 40;
  primaryConfidence = Math.min(95, primaryConfidence);

  // Select secondary pattern (different from primary)
  const secondaryIndex = (primaryIndex + 1 + (charCodeSum % Math.max(1, symptomPatterns.length - 1))) % symptomPatterns.length;
  const secondaryPattern = secondaryIndex !== primaryIndex
    ? symptomPatterns[secondaryIndex]
    : symptomPatterns[(primaryIndex + 1) % symptomPatterns.length];

  // Secondary confidence is lower
  let secondaryConfidence = Math.max(30, primaryConfidence - 15 - (charCodeSum % 20));
  secondaryConfidence = Math.min(primaryConfidence - 5, secondaryConfidence); // always lower than primary

  const diagnoses = [
    {
      id: primaryPattern.id,
      name: primaryPattern.name,
      nameTE: primaryPattern.nameTE,
      confidence: primaryConfidence,
      recommendation: primaryPattern.recommendation,
      recommendationTE: primaryPattern.recommendationTE,
      severity: primaryPattern.severity,
      priorityTag: primaryPattern.priorityTag,
      affectedCrops: primaryPattern.affectedCrops,
    },
    {
      id: secondaryPattern.id,
      name: secondaryPattern.name,
      nameTE: secondaryPattern.nameTE,
      confidence: secondaryConfidence,
      recommendation: secondaryPattern.recommendation,
      recommendationTE: secondaryPattern.recommendationTE,
      severity: secondaryPattern.severity,
      priorityTag: secondaryPattern.priorityTag,
      affectedCrops: secondaryPattern.affectedCrops,
    },
  ];

  const unclear = diagnoses[0].confidence < 70;

  return {
    diagnoses,
    unclear,
    isMock: true,
  };
}
