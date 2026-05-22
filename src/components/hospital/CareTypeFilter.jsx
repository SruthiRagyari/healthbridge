// ============================================
// CareTypeFilter — Filter Tab Bar
// Filter hospitals by type of care
// HealthBridge Hospital Finder Filter Module
// ============================================

import { CARE_TYPES } from '../../data/hospitals.js';
import './CareTypeFilter.css';

const ALL_FILTER = { id: 'all', label: 'All Facilities', icon: '🏥', color: '#00d4ff' };
const FILTER_OPTIONS = [ALL_FILTER, ...Object.values(CARE_TYPES)];

const CareTypeFilter = ({ activeFilter, onFilterChange, sortOrder, onSortChange }) => {
  return (
    <div className="care-type-filter" id="care-type-filter">
      <div className="filter-tab-bar">
        {FILTER_OPTIONS.map(option => (
          <button
            key={option.id}
            id={`filter-tab-${option.id}`}
            className={`filter-tab ${activeFilter === option.id ? 'active' : ''}`}
            onClick={() => onFilterChange(option.id)}
            style={activeFilter === option.id ? { '--tab-color': option.color } : {}}
            aria-pressed={activeFilter === option.id}
          >
            <span className="filter-tab-icon">{option.icon}</span>
            <span className="filter-tab-label">{option.label}</span>
          </button>
        ))}
      </div>

      <div className="sort-row">
        <span className="sort-label">Sort by:</span>
        <div className="sort-btns">
          <button
            id="sort-by-distance"
            className={`sort-btn ${sortOrder === 'distance' ? 'active' : ''}`}
            onClick={() => onSortChange('distance')}
          >
            📏 Distance
          </button>
          <button
            id="sort-by-rating"
            className={`sort-btn ${sortOrder === 'rating' ? 'active' : ''}`}
            onClick={() => onSortChange('rating')}
          >
            ⭐ Rating
          </button>
        </div>
      </div>
    </div>
  );
};

export default CareTypeFilter;
