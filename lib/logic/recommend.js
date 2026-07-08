import cropSuitability from '../data/cropSuitability.json';

/**
 * Calculates crop recommendations based on farm parameters.
 *
 * Scoring breakdown (0-100):
 *   - Soil match:          40% (soilCompatibility[soilType] * 40)
 *   - Water availability:  35% (groundwaterDepth vs waterNeedCategory)
 *   - Land size viability: 25% (landSize vs minViableAcreage)
 *
 * @param {{ district: string, landSize: number, soilType: string, groundwaterDepth: number|string }} params
 * @returns {{ recommendations: Array, groundwaterUnknown: boolean }}
 */
export function getRecommendations({ district, landSize, soilType, groundwaterDepth }) {
  const groundwaterUnknown = groundwaterDepth === 'Unknown' || groundwaterDepth === undefined || groundwaterDepth === null || groundwaterDepth === '';

  const recommendations = cropSuitability.map((crop) => {
    // --- Soil score (40%) ---
    const soilCompatibilityValue = crop.soilCompatibility[soilType] ?? 0;
    const soilScore = Math.round(soilCompatibilityValue * 40 * 10) / 10;

    // --- Water availability score (35%) ---
    let waterScore = 0;
    if (groundwaterUnknown) {
      waterScore = 17.5; // half of 35 when unknown
    } else {
      const depth = Number(groundwaterDepth);
      const category = crop.waterNeedCategory; // 'High', 'Medium', 'Low'

      if (depth < 10) {
        // Shallow groundwater
        if (category === 'High') waterScore = 35;
        else if (category === 'Medium') waterScore = 30;
        else waterScore = 25; // Low
      } else if (depth <= 30) {
        // Medium depth
        if (category === 'High') waterScore = 20;
        else if (category === 'Medium') waterScore = 35;
        else waterScore = 30; // Low
      } else {
        // Deep (> 30m)
        if (category === 'High') waterScore = 10;
        else if (category === 'Medium') waterScore = 20;
        else waterScore = 35; // Low
      }
    }

    // --- Land size viability score (25%) ---
    let landScore = 0;
    if (landSize >= crop.minViableAcreage) {
      landScore = 25;
    } else if (landSize >= crop.minViableAcreage * 0.5) {
      landScore = 15;
    } else {
      landScore = 0;
    }

    // --- Total score ---
    let score = Math.round((soilScore + waterScore + landScore) * 10) / 10;

    // Cap at 60 if groundwater is unknown
    if (groundwaterUnknown && score > 60) {
      score = 60;
    }

    // --- Exclusion check ---
    let excluded = false;
    let excludeReason = '';
    if (landSize < crop.minViableAcreage) {
      excluded = true;
      excludeReason = crop.minViableReason || `Requires at least ${crop.minViableAcreage} acre(s) for viable cultivation.`;
    }

    // --- Plain-language reason ---
    const reason = generateReason(soilScore, waterScore, landScore, soilType, crop, groundwaterUnknown);

    return {
      cropId: crop.id,
      cropName: crop.name,
      score,
      soilScore,
      waterScore,
      landScore,
      excluded,
      excludeReason,
      yieldPerAcre: crop.typicalYieldPerAcre,
      marketPrice: crop.marketPrice,
      growingSeason: crop.growingSeason,
      waterNeedCategory: crop.waterNeedCategory,
      reason,
    };
  });

  // Sort by score descending
  recommendations.sort((a, b) => b.score - a.score);

  return {
    recommendations,
    groundwaterUnknown,
  };
}

/**
 * Generates a one-line, plain-language reason string based on individual scores.
 */
function generateReason(soilScore, waterScore, landScore, soilType, crop, groundwaterUnknown) {
  const parts = [];

  // Soil description
  const soilPercent = soilScore / 40; // 0–1 range
  if (soilPercent >= 0.85) {
    parts.push(`Excellent soil match for ${soilType} soil`);
  } else if (soilPercent >= 0.65) {
    parts.push(`Good soil compatibility with ${soilType} soil`);
  } else if (soilPercent >= 0.4) {
    parts.push(`Moderate soil match for ${soilType} soil`);
  } else {
    parts.push(`Poor soil compatibility with ${soilType} soil`);
  }

  // Water description
  if (groundwaterUnknown) {
    parts.push('water availability uncertain (groundwater depth unknown)');
  } else if (waterScore >= 30) {
    parts.push('adequate water availability');
  } else if (waterScore >= 20) {
    parts.push('moderate water availability');
  } else {
    parts.push('limited water availability for this crop');
  }

  // Land description
  if (landScore >= 25) {
    parts.push('sufficient land area');
  } else if (landScore >= 15) {
    parts.push('land area slightly below ideal');
  } else {
    parts.push(`needs at least ${crop.minViableAcreage} acre(s)`);
  }

  // Join first two with comma, third as separate clause if noteworthy
  if (landScore < 25) {
    return `${parts[0]}, ${parts[1]}, but ${parts[2]}`;
  }
  return `${parts[0]}, ${parts[1]}`;
}
