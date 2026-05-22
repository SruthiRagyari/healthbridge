// ============================================
// PatientProfileForm — Patient Detail Inputs
// Collects age, symptom duration, and conditions
// HealthBridge Clinical Profile Module
// ============================================

import './PatientProfileForm.css';

const PatientProfileForm = ({
  patientProfile,
  onSetAgeGroup,
  onSetDuration,
  onToggleCondition,
  AGE_SEVERITY_MODIFIERS,
  DURATION_SEVERITY_MODIFIERS,
  KNOWN_CONDITIONS_MODIFIERS,
}) => {
  return (
    <div className="patient-profile-form" id="patient-profile-form">
      <div className="profile-section">
        <h4 className="profile-section-label">
          <span>👤</span> Age Group
        </h4>
        <div className="profile-options-row">
          {Object.entries(AGE_SEVERITY_MODIFIERS).map(([key, mod]) => (
            <button
              key={key}
              id={`age-group-${key}`}
              className={`profile-option-btn ${patientProfile.ageGroup === key ? 'active' : ''}`}
              onClick={() => onSetAgeGroup(key)}
              aria-pressed={patientProfile.ageGroup === key}
            >
              {mod.label}
            </button>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h4 className="profile-section-label">
          <span>⏱</span> How long ago did symptoms start?
        </h4>
        <div className="profile-options-row">
          {Object.entries(DURATION_SEVERITY_MODIFIERS).map(([key, mod]) => (
            <button
              key={key}
              id={`duration-${key}`}
              className={`profile-option-btn ${patientProfile.duration === key ? 'active' : ''}`}
              onClick={() => onSetDuration(key)}
              aria-pressed={patientProfile.duration === key}
            >
              {mod.label}
            </button>
          ))}
        </div>
      </div>

      <div className="profile-section">
        <h4 className="profile-section-label">
          <span>📋</span> Known Medical Conditions{' '}
          <span className="profile-optional-tag">(optional)</span>
        </h4>
        <div className="profile-options-row flex-wrap">
          {Object.entries(KNOWN_CONDITIONS_MODIFIERS).map(([key, mod]) => {
            if (key === 'none') return null;
            return (
              <button
                key={key}
                id={`condition-${key}`}
                className={`profile-option-btn ${patientProfile.conditions.includes(key) ? 'active' : ''}`}
                onClick={() => onToggleCondition(key)}
                aria-pressed={patientProfile.conditions.includes(key)}
              >
                {mod.label}
              </button>
            );
          })}
        </div>
        {patientProfile.conditions.length > 0 && (
          <p className="profile-modifier-note">
            ⚡ Selected conditions increase severity assessment by up to{' '}
            <strong>{Math.round((Math.max(...patientProfile.conditions.map(c => KNOWN_CONDITIONS_MODIFIERS[c]?.modifier || 1)) - 1) * 100)}%</strong>
          </p>
        )}
      </div>
    </div>
  );
};

export default PatientProfileForm;
