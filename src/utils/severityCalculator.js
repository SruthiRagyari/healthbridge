// ============================================
// severityCalculator.js — Triage Algorithm
// Core symptom severity scoring utility
// Based on weighted symptom analysis
// ============================================

import { SEVERITY_LEVELS } from '../data/triageRules.js';

/**
 * Calculates the weighted severity score from selected symptoms
 * @param {Array} selectedSymptoms - Array of symptom objects with severity scores
 * @returns {number} Raw severity score (1-5)
 */
export const calculateRawSeverityScore = (selectedSymptoms) => {
  if (!selectedSymptoms || selectedSymptoms.length === 0) return 0;

  // If any symptom is level 5 (life-threatening), immediately return 5
  const hasEmergency = selectedSymptoms.some(s => s.severity === 5);
  if (hasEmergency) return 5;

  // Check for any urgent flag
  const urgentCount = selectedSymptoms.filter(s => s.urgent).length;
  const maxSeverity = Math.max(...selectedSymptoms.map(s => s.severity));

  // Weighted average: max severity has most weight, urgency adds pressure
  const avgSeverity = selectedSymptoms.reduce((sum, s) => sum + s.severity, 0) / selectedSymptoms.length;
  const weightedScore = (maxSeverity * 0.6) + (avgSeverity * 0.3) + (urgentCount * 0.25);

  // Multiple symptoms increase severity
  const symptomCountBonus = Math.min(selectedSymptoms.length * 0.1, 0.5);

  return Math.min(5, weightedScore + symptomCountBonus);
};

/**
 * Applies patient profile modifiers to the raw score
 * @param {number} rawScore - Base severity score
 * @param {Object} patientProfile - Age, duration, and condition modifiers
 * @returns {number} Adjusted score (1–5)
 */
export const applyPatientModifiers = (rawScore, patientProfile) => {
  const { ageModifier = 1.0, durationModifier = 1.0, conditionModifier = 1.0 } = patientProfile;
  const compoundModifier = ageModifier * durationModifier * conditionModifier;
  const adjustedScore = rawScore * compoundModifier;
  return Math.min(5, Math.max(1, Math.round(adjustedScore)));
};

/**
 * Maps a numeric severity score to the full SeverityLevel object
 * @param {number} score - Final severity score (1–5)
 * @returns {Object} Severity level definition from triageRules
 */
export const getSeverityLevel = (score) => {
  const clampedScore = Math.min(5, Math.max(1, Math.round(score)));
  return SEVERITY_LEVELS[clampedScore];
};

/**
 * Full triage pipeline: symptoms + profile → severity result
 * @param {Array} selectedSymptoms - Selected symptom objects
 * @param {Object} patientProfile - Age group, duration, conditions
 * @returns {Object} Full triage result with severity level and score
 */
export const runTriageAssessment = (selectedSymptoms, patientProfile) => {
  const rawScore = calculateRawSeverityScore(selectedSymptoms);
  const finalScore = applyPatientModifiers(rawScore, patientProfile);
  const severityLevel = getSeverityLevel(finalScore);

  return {
    rawScore,
    finalScore,
    severityLevel,
    totalSymptoms: selectedSymptoms.length,
    urgentSymptoms: selectedSymptoms.filter(s => s.urgent),
    assessedAt: new Date().toISOString(),
  };
};

/**
 * Returns a percentage (0-100) for the severity gauge UI
 * @param {number} score - Severity score (1–5)
 * @returns {number} Percentage for progress/gauge display
 */
export const scoreToGaugePercent = (score) => {
  return Math.round(((score - 1) / 4) * 100);
};
