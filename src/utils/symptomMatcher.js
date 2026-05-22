// ============================================
// symptomMatcher.js — Symptom Search Utility
// Fuzzy search and keyword matching for symptoms
// HealthBridge Search Intelligence Module
// ============================================

import { ALL_SYMPTOMS } from '../data/symptoms.js';

/**
 * Search symptoms by name or keyword using fuzzy matching
 * @param {string} query - User's search query
 * @param {Array} symptomPool - Pool of symptoms to search in (defaults to ALL_SYMPTOMS)
 * @returns {Array} Sorted array of matching symptoms
 */
export const searchSymptoms = (query, symptomPool = ALL_SYMPTOMS) => {
  if (!query || query.trim().length < 2) return [];

  const normalizedQuery = query.toLowerCase().trim();

  const results = symptomPool
    .map(symptom => {
      const nameMatch = symptom.name.toLowerCase().includes(normalizedQuery);
      const keywordMatch = symptom.keywords?.some(k => k.includes(normalizedQuery));
      const exactName = symptom.name.toLowerCase() === normalizedQuery;

      let score = 0;
      if (exactName)     score = 100;
      if (nameMatch)     score += 60;
      if (keywordMatch)  score += 30;

      return { ...symptom, matchScore: score };
    })
    .filter(s => s.matchScore > 0)
    .sort((a, b) => b.matchScore - a.matchScore);

  return results.slice(0, 10);
};

/**
 * Filter symptoms from a specific body region
 * @param {string} regionId - The region ID (e.g., 'head', 'chest')
 * @param {Object} symptomsByRegion - The full symptoms-by-region dataset
 * @returns {Array} Symptoms belonging to the specified region
 */
export const getSymptomsByRegion = (regionId, symptomsByRegion) => {
  return symptomsByRegion[regionId] || [];
};

/**
 * Check if a combination of symptoms contains any life-threatening flags
 * @param {Array} selectedSymptoms - Currently selected symptom objects
 * @returns {boolean} True if any symptom is critically severe
 */
export const hasCriticalSymptoms = (selectedSymptoms) => {
  return selectedSymptoms.some(s => s.severity >= 5);
};

/**
 * Get the highest severity symptom from a list
 * @param {Array} symptoms - Array of symptom objects
 * @returns {Object|null} The most severe symptom
 */
export const getMostSevereSymptom = (symptoms) => {
  if (!symptoms || symptoms.length === 0) return null;
  return symptoms.reduce((max, s) => (s.severity > max.severity ? s : max), symptoms[0]);
};
