// ============================================
// SymptomSelector — Region & Symptom Picker
// Body region selector and symptom tag chooser
// HealthBridge Symptom Selection Module
// ============================================

import { BODY_REGIONS } from '../../data/symptoms.js';
import './SymptomSelector.css';

const SymptomSelector = ({
  activeRegion,
  activeRegionSymptoms,
  onSelectRegion,
  onToggleSymptom,
  isSymptomSelected,
}) => {
  return (
    <div className="symptom-selector">
      <h3 className="selector-title">
        <span className="selector-title-icon">🔍</span>
        Browse by Body Region
      </h3>
      <p className="selector-subtitle">
        Click on a region to reveal its symptoms
      </p>

      <div className="body-region-grid" role="radiogroup" aria-label="Body regions">
        {BODY_REGIONS.map(region => (
          <button
            key={region.id}
            id={`region-btn-${region.id}`}
            className={`body-region-card ${activeRegion === region.id ? 'active' : ''}`}
            onClick={() => onSelectRegion(region.id)}
            aria-pressed={activeRegion === region.id}
            title={region.description}
          >
            <span className="region-icon">{region.icon}</span>
            <span className="region-label">{region.label}</span>
            {activeRegion === region.id && (
              <span className="region-active-dot" />
            )}
          </button>
        ))}
      </div>

      {activeRegion && activeRegionSymptoms.length > 0 && (
        <div className="region-symptoms-panel animate-fade-in">
          <div className="region-symptoms-header">
            <h4 className="region-symptoms-title">
              {BODY_REGIONS.find(r => r.id === activeRegion)?.icon}{' '}
              {BODY_REGIONS.find(r => r.id === activeRegion)?.label} Symptoms
            </h4>
            <span className="region-symptoms-count">
              {activeRegionSymptoms.length} symptoms
            </span>
          </div>

          <div className="symptom-tags-grid">
            {activeRegionSymptoms.map(symptom => {
              const selected = isSymptomSelected(symptom.id);
              return (
                <button
                  key={symptom.id}
                  id={`symptom-tag-${symptom.id}`}
                  className={`symptom-tag ${selected ? 'selected' : ''} ${symptom.urgent ? 'urgent' : ''}`}
                  onClick={() => onToggleSymptom(symptom)}
                  style={selected ? { '--severity-color': getSeverityColor(symptom.severity) } : {}}
                  title={symptom.urgent ? 'This symptom may require urgent attention' : ''}
                >
                  {symptom.urgent && <span className="tag-urgent-dot" />}
                  <span className="tag-name">{symptom.name}</span>
                  {selected && <span className="tag-check">✓</span>}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

const getSeverityColor = (severity) => {
  const colors = { 1: '#00e896', 2: '#7fff7a', 3: '#ffcc00', 4: '#ff8c00', 5: '#ff3b3b' };
  return colors[severity] || '#00d4ff';
};

export default SymptomSelector;
