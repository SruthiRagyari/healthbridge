// ============================================
// SymptomSearch — Search Component
// Real-time symptom search with autocomplete
// HealthBridge Symptom Intelligence Module
// ============================================

import './SymptomSearch.css';

const SymptomSearch = ({ searchQuery, searchResults, onSearch, onSelectSymptom, isSymptomSelected }) => {
  return (
    <div className="symptom-search-wrapper">
      <div className="symptom-search-box">
        <div className="search-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>
        <input
          id="symptom-search-input"
          type="text"
          className="symptom-search-input"
          placeholder="Type a symptom (e.g. 'chest pain', 'headache', 'fever')..."
          value={searchQuery}
          onChange={(e) => onSearch(e.target.value)}
          autoComplete="off"
        />
        {searchQuery && (
          <button
            className="search-clear-btn"
            onClick={() => onSearch('')}
            aria-label="Clear search"
          >
            ✕
          </button>
        )}
      </div>

      {searchResults.length > 0 && (
        <div className="search-results-dropdown" role="listbox">
          <p className="search-results-label">
            {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} found
          </p>
          {searchResults.map(symptom => {
            const selected = isSymptomSelected(symptom.id);
            return (
              <button
                key={symptom.id}
                id={`search-result-${symptom.id}`}
                className={`search-result-item ${selected ? 'selected' : ''}`}
                onClick={() => onSelectSymptom(symptom)}
                role="option"
                aria-selected={selected}
              >
                <div className="result-info">
                  <span className="result-name">{symptom.name}</span>
                  <span
                    className="result-severity"
                    style={{ color: getSeverityColor(symptom.severity) }}
                  >
                    {getSeverityLabel(symptom.severity)}
                  </span>
                </div>
                {symptom.urgent && (
                  <span className="result-urgent-tag">Urgent</span>
                )}
                <span className="result-action">
                  {selected ? '✓ Added' : '+ Add'}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {searchQuery.length >= 2 && searchResults.length === 0 && (
        <div className="search-no-results">
          <span>🔍</span>
          <p>No symptoms found for "<strong>{searchQuery}</strong>"</p>
          <p className="search-hint">Try browsing by body region below</p>
        </div>
      )}
    </div>
  );
};

const getSeverityColor = (severity) => {
  const colors = { 1: '#00e896', 2: '#7fff7a', 3: '#ffcc00', 4: '#ff8c00', 5: '#ff3b3b' };
  return colors[severity] || '#8ba4c8';
};

const getSeverityLabel = (severity) => {
  const labels = { 1: 'Mild', 2: 'Low', 3: 'Moderate', 4: 'High', 5: 'Critical' };
  return labels[severity] || '';
};

export default SymptomSearch;
