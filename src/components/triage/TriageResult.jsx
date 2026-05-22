// ============================================
// TriageResult — Assessment Results Panel
// Displays complete triage outcome with actions
// HealthBridge Clinical Decision Output Module
// ============================================

import { useNavigate } from 'react-router-dom';
import SeverityMeter from './SeverityMeter.jsx';
import UrgencyBadge from './UrgencyBadge.jsx';
import { EMERGENCY_NUMBERS } from '../../data/hospitals.js';
import './TriageResult.css';

const TriageResult = ({ triageResult, selectedSymptoms, onReset }) => {
  const navigate = useNavigate();
  const { severityLevel, finalScore, totalSymptoms, urgentSymptoms, assessedAt } = triageResult;
  const isCritical = finalScore >= 4;

  const assessedTime = new Date(assessedAt).toLocaleTimeString([], {
    hour: '2-digit', minute: '2-digit',
  });

  return (
    <div className={`triage-result ${isCritical ? 'critical-mode' : ''}`} id="triage-result-panel">

      {/* Critical Alert Banner */}
      {isCritical && (
        <div className="critical-alert-banner">
          <span className="alert-icon">🚨</span>
          <div>
            <strong>This is a Medical Emergency.</strong>
            <p>Call emergency services immediately. Do not attempt to drive yourself.</p>
          </div>
          <a href="tel:112" className="btn btn-danger btn-sm emergency-call-btn" id="emergency-call-btn">
            📞 Call 112
          </a>
        </div>
      )}

      <div className="result-main-grid">
        {/* Left: Severity Gauge */}
        <div className="result-gauge-section glass-card">
          <h3 className="result-section-title">Assessment Result</h3>
          <SeverityMeter severityLevel={severityLevel} finalScore={finalScore} />
          <UrgencyBadge level={finalScore} size="lg" showPulse={isCritical} />
          <p className="result-assessed-time">Assessed at {assessedTime}</p>
        </div>

        {/* Right: Recommendations */}
        <div className="result-info-section">
          {/* Care Summary */}
          <div className={`result-care-card glass-card ${severityLevel.bgClass}`}>
            <div className="care-card-header">
              <span className="care-card-icon">🏥</span>
              <div>
                <h4 className="care-card-title">Recommended Care</h4>
                <p className="care-card-value">{severityLevel.recommendedCare}</p>
              </div>
            </div>
            <div className="care-timeframe">
              <span className="timeframe-icon">⏱</span>
              <span>{severityLevel.timeframe}</span>
            </div>
          </div>

          {/* Description */}
          <div className="result-description glass-card">
            <p className="result-desc-text">{severityLevel.description}</p>
          </div>

          {/* Actions */}
          <div className="result-actions-card glass-card">
            <h4 className="actions-title">
              <span>✅</span> What To Do Now
            </h4>
            <ol className="actions-list">
              {severityLevel.actions.map((action, index) => (
                <li key={index} className="action-item">
                  <span className="action-number">{index + 1}</span>
                  <span>{action}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Warning Signals */}
          {severityLevel.warningSignals?.length > 0 && (
            <div className="result-warnings-card glass-card">
              <h4 className="warnings-title">
                <span>⚠️</span> Seek Immediate Help If…
              </h4>
              <ul className="warnings-list">
                {severityLevel.warningSignals.map((signal, index) => (
                  <li key={index} className="warning-item">{signal}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Symptom Summary */}
      <div className="result-symptoms-summary glass-card">
        <h4 className="summary-title">
          Symptoms Assessed ({totalSymptoms} total
          {urgentSymptoms.length > 0 && `, ${urgentSymptoms.length} flagged urgent`})
        </h4>
        <div className="summary-symptom-chips">
          {selectedSymptoms.map(symptom => (
            <span
              key={symptom.id}
              className={`summary-chip ${symptom.urgent ? 'urgent' : ''}`}
            >
              {symptom.urgent && '⚠ '}
              {symptom.name}
            </span>
          ))}
        </div>
      </div>

      {/* Emergency Numbers */}
      {isCritical && (
        <div className="emergency-numbers-card glass-card">
          <h4 className="emergency-numbers-title">🆘 Emergency Numbers</h4>
          <div className="emergency-numbers-grid">
            {EMERGENCY_NUMBERS.slice(0, 4).map(entry => (
              <a
                key={entry.number}
                href={`tel:${entry.number}`}
                className="emergency-number-chip"
                id={`emergency-num-${entry.number}`}
              >
                <span className="en-country">{entry.country}</span>
                <span className="en-number">{entry.number}</span>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="result-action-buttons">
        <button
          id="find-care-btn"
          className="btn btn-primary btn-lg"
          onClick={() => navigate('/hospital-finder')}
        >
          🏥 Find Nearest Care
        </button>
        <button
          id="restart-assessment-btn"
          className="btn btn-secondary"
          onClick={onReset}
        >
          ↩ Start New Assessment
        </button>
      </div>

      <p className="result-disclaimer">
        ⚠ HealthBridge provides informational triage guidance only. This is not a medical diagnosis.
        Always consult a qualified healthcare professional for medical advice.
      </p>
    </div>
  );
};

export default TriageResult;
