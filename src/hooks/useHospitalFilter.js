// ============================================
// useHospitalFilter.js — Hospital Filter Hook
// Manages hospital search, sorting, and filtering state
// HealthBridge Care Finder Module Hook
// ============================================

import { useState, useMemo, useCallback } from 'react';
import { HOSPITALS_DATABASE } from '../data/hospitals.js';
import {
  sortHospitalsByDistance,
  sortHospitalsByRating,
  filterHospitalsByCareType,
  getRecommendedHospitals,
} from '../utils/hospitalSorter.js';

/**
 * Custom hook for filtering and sorting healthcare facilities
 */
const useHospitalFilter = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('distance');
  const [searchQuery, setSearchQuery] = useState('');

  /**
   * Apply active care type filter
   */
  const filteredHospitals = useMemo(() => {
    let results = [...HOSPITALS_DATABASE];

    // Apply care type filter
    if (activeFilter !== 'all') {
      results = filterHospitalsByCareType(results, [activeFilter]);
    }

    // Apply search query
    if (searchQuery.trim().length >= 2) {
      const q = searchQuery.toLowerCase();
      results = results.filter(
        h =>
          h.name.toLowerCase().includes(q) ||
          h.address.toLowerCase().includes(q) ||
          h.services.some(s => s.toLowerCase().includes(q))
      );
    }

    // Apply sort
    if (sortOrder === 'distance') return sortHospitalsByDistance(results);
    if (sortOrder === 'rating')   return sortHospitalsByRating(results);
    return results;
  }, [activeFilter, sortOrder, searchQuery]);

  /**
   * Get hospitals recommended for a specific triage result
   */
  const getRecommendations = useCallback((triageResult) => {
    return getRecommendedHospitals(HOSPITALS_DATABASE, triageResult, 4);
  }, []);

  return {
    filteredHospitals,
    activeFilter,
    sortOrder,
    searchQuery,
    setActiveFilter,
    setSortOrder,
    setSearchQuery,
    getRecommendations,
    totalCount: HOSPITALS_DATABASE.length,
  };
};

export default useHospitalFilter;
