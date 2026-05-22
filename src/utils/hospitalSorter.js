// ============================================
// hospitalSorter.js — Hospital Sorting Utility
// Sorts and filters healthcare facilities by care type and distance
// SDG 3: Healthcare Access Optimization
// ============================================

/**
 * Filter hospitals by care types relevant to the severity level
 * @param {Array} hospitals - Full hospitals dataset
 * @param {Array} careTypes - Array of care type IDs (e.g., ['gp', 'urgent_care'])
 * @returns {Array} Filtered hospitals
 */
export const filterHospitalsByCareType = (hospitals, careTypes) => {
  if (!careTypes || careTypes.length === 0) return hospitals;
  return hospitals.filter(hospital => careTypes.includes(hospital.type));
};

/**
 * Sort hospitals by distance (nearest first)
 * @param {Array} hospitals - Array of hospital objects with distance property
 * @returns {Array} Sorted hospitals
 */
export const sortHospitalsByDistance = (hospitals) => {
  return [...hospitals].sort((a, b) => a.distance - b.distance);
};

/**
 * Sort hospitals by rating (highest first)
 * @param {Array} hospitals - Array of hospital objects
 * @returns {Array} Sorted hospitals
 */
export const sortHospitalsByRating = (hospitals) => {
  return [...hospitals].sort((a, b) => b.rating - a.rating);
};

/**
 * Get recommended hospitals for a given triage result
 * Combines care type filtering and distance sorting
 * @param {Array} hospitals - Full hospitals database
 * @param {Object} triageResult - Result from runTriageAssessment
 * @param {number} limit - Max number of hospitals to return
 * @returns {Array} Recommended hospitals
 */
export const getRecommendedHospitals = (hospitals, triageResult, limit = 4) => {
  if (!triageResult || !triageResult.severityLevel) return [];

  const { careTypes } = triageResult.severityLevel;
  const filtered = filterHospitalsByCareType(hospitals, careTypes);
  const sorted = sortHospitalsByDistance(filtered);
  return sorted.slice(0, limit);
};

/**
 * Generate a directions URL for a hospital
 * @param {Object} hospital - Hospital object with latitude/longitude
 * @returns {string} Google Maps directions URL
 */
export const getDirectionsUrl = (hospital) => {
  const { latitude, longitude, name } = hospital;
  return `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}&destination_place_id=${encodeURIComponent(name)}`;
};

/**
 * Format distance for display
 * @param {number} km - Distance in kilometers
 * @returns {string} Formatted distance string
 */
export const formatDistance = (km) => {
  if (km < 1) return `${Math.round(km * 1000)}m`;
  return `${km.toFixed(1)} km`;
};
