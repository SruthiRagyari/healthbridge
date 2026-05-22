// ============================================
// SymptomTag — Individual Symptom Chip
// Compact removable symptom display chip
// HealthBridge UI Component
// ============================================

import './SymptomTag.css';

const SymptomTag = ({ symptom, onRemove }) => {
  const severityColors = {
    1: { color: '#00e896', bg: 'rgba(0,232,150,0.1)' },
    2: { color: '#7fff7a', bg: 'rgba(127,255,122,0.1)' },
    3: { color: '#ffcc00', bg: 'rgba(255,204,0,0.1)' },
    4: { color: '#ff8c00', bg: 'rgba(255,140,0,0.12)' },
    5: { color: '#ff3b3b', bg: 'rgba(255,59,59,0.12)' },
  };

  const { color, bg } = severityColors[symptom.severity] || severityColors[1];

  return (
    <div
      className={`symptom-tag-chip ${symptom.urgent ? 'urgent' : ''}`}
      style={{ '--chip-color': color, '--chip-bg': bg }}
      id={`selected-symptom-chip-${symptom.id}`}
    >
      {symptom.urgent && <span className="chip-urgent-indicator" title="Urgent symptom">⚠</span>}
      <span className="chip-name">{symptom.name}</span>
      <button
        className="chip-remove-btn"
        onClick={() => onRemove(symptom.id)}
        aria-label={`Remove ${symptom.name}`}
        title="Remove symptom"
      >
        ✕
      </button>
    </div>
  );
};

export default SymptomTag;
