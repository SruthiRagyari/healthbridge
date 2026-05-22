// ============================================
// useTriage.js — Triage Assessment Hook
// Manages triage state, profile, and result
// HealthBridge Clinical Decision Support Hook
// ============================================

import { useState, useCallback } from 'react';
import { runTriageAssessment } from '../utils/severityCalculator.js';
import {
  AGE_SEVERITY_MODIFIERS,
  DURATION_SEVERITY_MODIFIERS,
  KNOWN_CONDITIONS_MODIFIERS,
} from '../data/triageRules.js';

const DEFAULT_PROFILE = {
  ageGroup: 'adult',
  duration: 'hours',
  conditions: [],
  ageModifier: 1.0,
  durationModifier: 1.0,
  conditionModifier: 1.0,
};

/**
 * Custom hook for managing the full triage assessment workflow
 * Handles patient profile inputs and runs the triage engine
 */
const useTriage = () => {
  const [patientProfile, setPatientProfile] = useState(DEFAULT_PROFILE);
  const [triageResult, setTriageResult] = useState(null);
  const [isAssessing, setIsAssessing] = useState(false);

  /**
   * Update the patient's age group
   */
  const setAgeGroup = useCallback((ageGroupId) => {
    const modifier = AGE_SEVERITY_MODIFIERS[ageGroupId];
    setPatientProfile(prev => ({
      ...prev,
      ageGroup: ageGroupId,
      ageModifier: modifier?.modifier || 1.0,
    }));
  }, []);

  /**
   * Update the symptom duration selection
   */
  const setDuration = useCallback((durationId) => {
    const modifier = DURATION_SEVERITY_MODIFIERS[durationId];
    setPatientProfile(prev => ({
      ...prev,
      duration: durationId,
      durationModifier: modifier?.modifier || 1.0,
    }));
  }, []);

  /**
   * Toggle a known medical condition
   */
  const toggleCondition = useCallback((conditionId) => {
    setPatientProfile(prev => {
      const conditions = prev.conditions.includes(conditionId)
        ? prev.conditions.filter(c => c !== conditionId)
        : [...prev.conditions, conditionId];

      // Calculate the highest single condition modifier (worst case)
      const conditionModifier = conditions.length === 0
        ? 1.0
        : Math.max(...conditions.map(c => KNOWN_CONDITIONS_MODIFIERS[c]?.modifier || 1.0));

      return { ...prev, conditions, conditionModifier };
    });
  }, []);

  /**
   * Run the full triage assessment with selected symptoms and current profile
   */
  const runAssessment = useCallback((selectedSymptoms) => {
    setIsAssessing(true);

    // Simulate a brief "analyzing" delay for UX
    setTimeout(() => {
      const result = runTriageAssessment(selectedSymptoms, patientProfile);
      setTriageResult(result);
      setIsAssessing(false);
    }, 1800);
  }, [patientProfile]);

  /**
   * Reset the triage result and start over
   */
  const resetTriage = useCallback(() => {
    setTriageResult(null);
    setPatientProfile(DEFAULT_PROFILE);
    setIsAssessing(false);
  }, []);

  return {
    patientProfile,
    triageResult,
    isAssessing,
    setAgeGroup,
    setDuration,
    toggleCondition,
    runAssessment,
    resetTriage,
    AGE_SEVERITY_MODIFIERS,
    DURATION_SEVERITY_MODIFIERS,
    KNOWN_CONDITIONS_MODIFIERS,
  };
};

export default useTriage;
