// ============================================
// useSymptomAnalysis.js — Symptom State Hook
// Manages symptom selection state and search
// HealthBridge Core Symptom Analysis Hook
// ============================================

import { useState, useCallback } from 'react';
import { SYMPTOMS_BY_REGION } from '../data/symptoms.js';
import { searchSymptoms } from '../utils/symptomMatcher.js';

/**
 * Custom hook for managing symptom selection and search
 * Provides symptom selection state, search results, and region filtering
 */
const useSymptomAnalysis = () => {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [activeRegion, setActiveRegion] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);

  /**
   * Toggle a symptom in the selected symptoms list
   */
  const toggleSymptom = useCallback((symptom) => {
    setSelectedSymptoms(prev => {
      const isSelected = prev.some(s => s.id === symptom.id);
      if (isSelected) {
        return prev.filter(s => s.id !== symptom.id);
      }
      return [...prev, symptom];
    });
  }, []);

  /**
   * Remove a specific symptom from the selection
   */
  const removeSymptom = useCallback((symptomId) => {
    setSelectedSymptoms(prev => prev.filter(s => s.id !== symptomId));
  }, []);

  /**
   * Clear all selected symptoms
   */
  const clearAllSymptoms = useCallback(() => {
    setSelectedSymptoms([]);
  }, []);

  /**
   * Handle search query changes and update search results
   */
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
    if (query.length >= 2) {
      const results = searchSymptoms(query);
      setSearchResults(results);
    } else {
      setSearchResults([]);
    }
  }, []);

  /**
   * Set the active body region for symptom browsing
   */
  const selectRegion = useCallback((regionId) => {
    setActiveRegion(prev => (prev === regionId ? null : regionId));
    setSearchQuery('');
    setSearchResults([]);
  }, []);

  /**
   * Get symptoms for the currently active region
   */
  const activeRegionSymptoms = activeRegion
    ? (SYMPTOMS_BY_REGION[activeRegion] || [])
    : [];

  /**
   * Check if a specific symptom is currently selected
   */
  const isSymptomSelected = useCallback((symptomId) => {
    return selectedSymptoms.some(s => s.id === symptomId);
  }, [selectedSymptoms]);

  return {
    selectedSymptoms,
    activeRegion,
    searchQuery,
    searchResults,
    activeRegionSymptoms,
    toggleSymptom,
    removeSymptom,
    clearAllSymptoms,
    handleSearch,
    selectRegion,
    isSymptomSelected,
  };
};

export default useSymptomAnalysis;
