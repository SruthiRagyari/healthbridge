// ============================================
// TriagePage — Symptom Checker (Fixed UX)
// All buttons always visible with clear state
// ============================================

import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useSymptomAnalysis from '../hooks/useSymptomAnalysis.js';
import useTriage from '../hooks/useTriage.js';
import { BODY_REGIONS, SYMPTOMS_BY_REGION } from '../data/symptoms.js';
import { searchSymptoms } from '../utils/symptomMatcher.js';
import SeverityMeter from '../components/triage/SeverityMeter.jsx';
import UrgencyBadge from '../components/triage/UrgencyBadge.jsx';
import { EMERGENCY_NUMBERS, HOSPITALS_DATABASE } from '../data/hospitals.js';
import { getRecommendedHospitals, formatDistance, getDirectionsUrl } from '../utils/hospitalSorter.js';
import LoadingSpinner from '../components/ui/LoadingSpinner.jsx';
import './TriagePage.css';

const STEPS = ['Select Symptoms', 'Your Profile', 'Results'];

const TriagePage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeRegion, setActiveRegion] = useState(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const {
    patientProfile, triageResult, isAssessing,
    setAgeGroup, setDuration, toggleCondition, runAssessment, resetTriage,
    AGE_SEVERITY_MODIFIERS, DURATION_SEVERITY_MODIFIERS, KNOWN_CONDITIONS_MODIFIERS,
  } = useTriage();

  const toggleSymptom = (symptom) => {
    setSelectedSymptoms(prev =>
      prev.some(s => s.id === symptom.id)
        ? prev.filter(s => s.id !== symptom.id)
        : [...prev, symptom]
    );
  };

  const isSelected = (id) => selectedSymptoms.some(s => s.id === id);

  const regionSymptoms = activeRegion ? (SYMPTOMS_BY_REGION[activeRegion] || []) : [];
  const searchResults  = searchQuery.length >= 2 ? searchSymptoms(searchQuery) : [];

  const handleRunAssessment = () => {
    setStep(2);
    runAssessment(selectedSymptoms);
  };

  const handleReset = () => {
    resetTriage();
    setSelectedSymptoms([]);
    setStep(0);
    setSearchQuery('');
    setActiveRegion(null);
  };

  const recommendedHospitals = triageResult
    ? getRecommendedHospitals(HOSPITALS_DATABASE, triageResult, 3)
    : [];

  const isCritical = triageResult && triageResult.finalScore >= 4;

  return (
    <div className="triage-page page" id="triage-page">
      <div className="container">

        {/* Page header */}
        <div className="tp-header">
          <h1 className="tp-title">Symptom Checker</h1>
          <p className="tp-sub">Answer a few questions and get a triage assessment in under 60 seconds.</p>
        </div>

        {/* Step bar */}
        <div className="stepbar" id="stepbar" role="progressbar">
          {STEPS.map((label, i) => (
            <div key={i} className={`stepbar-item ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
              <div className="stepbar-circle">{i < step ? '✓' : i + 1}</div>
              <span className="stepbar-label">{label}</span>
              {i < STEPS.length - 1 && <div className="stepbar-line" />}
            </div>
          ))}
        </div>

        {/* ── STEP 0: Symptoms ── */}
        {step === 0 && (
          <div className="tp-body anim-fade-up" id="step-symptoms">
            <div className="tp-main">

              {/* Search */}
              <div className="tp-section">
                <h2 className="tp-section-title">Search for a symptom</h2>
                <div className="symptom-search-wrap">
                  <svg className="ss-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
                  <input
                    id="symptom-search-input"
                    className="input ss-input"
                    type="text"
                    placeholder="e.g. chest pain, headache, fever…"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    autoComplete="off"
                  />
                  {searchQuery && (
                    <button className="ss-clear" onClick={() => setSearchQuery('')}>✕</button>
                  )}
                </div>

                {/* Search results */}
                {searchResults.length > 0 && (
                  <div className="search-results">
                    {searchResults.map(sym => (
                      <button
                        key={sym.id}
                        id={`sr-${sym.id}`}
                        className={`search-result-row ${isSelected(sym.id) ? 'selected' : ''}`}
                        onClick={() => toggleSymptom(sym)}
                      >
                        <div className="sr-left">
                          <span className="sr-name">{sym.name}</span>
                          {sym.urgent && <span className="sr-urgent-tag">Urgent</span>}
                        </div>
                        <span className="sr-action">{isSelected(sym.id) ? '✓ Added' : '+ Add'}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Region browser */}
              <div className="tp-section">
                <h2 className="tp-section-title">Or browse by body area</h2>
                <div className="region-grid">
                  {BODY_REGIONS.map(r => (
                    <button
                      key={r.id}
                      id={`region-${r.id}`}
                      className={`region-btn ${activeRegion === r.id ? 'active' : ''}`}
                      onClick={() => setActiveRegion(prev => prev === r.id ? null : r.id)}
                    >
                      <span className="region-btn-icon">{r.icon}</span>
                      <span className="region-btn-label">{r.label}</span>
                    </button>
                  ))}
                </div>

                {activeRegion && (
                  <div className="region-symptoms-list anim-fade-in">
                    <div className="rsl-header">
                      <span className="rsl-title">
                        {BODY_REGIONS.find(r => r.id === activeRegion)?.label} symptoms
                      </span>
                      <span className="rsl-count">{regionSymptoms.length} options</span>
                    </div>
                    <div className="rsl-grid">
                      {regionSymptoms.map(sym => (
                        <button
                          key={sym.id}
                          id={`sym-btn-${sym.id}`}
                          className={`sym-btn ${isSelected(sym.id) ? 'selected' : ''} ${sym.urgent ? 'urgent' : ''}`}
                          onClick={() => toggleSymptom(sym)}
                        >
                          {sym.urgent && <span className="sym-urgent-dot" />}
                          <span>{sym.name}</span>
                          {isSelected(sym.id) && <span className="sym-check">✓</span>}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="tp-sidebar">
              <div className="selected-panel card card-p">
                <div className="selected-panel-head">
                  <span className="sp-title">Selected symptoms</span>
                  {selectedSymptoms.length > 0 && (
                    <button className="sp-clear" onClick={() => setSelectedSymptoms([])}>Clear all</button>
                  )}
                </div>

                {selectedSymptoms.length === 0 ? (
                  <div className="sp-empty">
                    <p>No symptoms selected yet.</p>
                    <p>Search above or click a body region, then select your symptoms.</p>
                  </div>
                ) : (
                  <div className="sp-chips">
                    {selectedSymptoms.map(s => (
                      <div key={s.id} className={`sp-chip ${s.urgent ? 'urgent' : ''}`}>
                        {s.urgent && <span>⚠</span>}
                        <span className="sp-chip-name">{s.name}</span>
                        <button
                          className="sp-chip-remove"
                          onClick={() => toggleSymptom(s)}
                          aria-label={`Remove ${s.name}`}
                        >✕</button>
                      </div>
                    ))}
                  </div>
                )}

                {selectedSymptoms.some(s => s.urgent) && (
                  <div className="sp-urgent-warn">
                    <span>⚠️</span>
                    One or more symptoms flagged as potentially urgent.
                  </div>
                )}

                <div className="sp-footer">
                  {selectedSymptoms.length === 0 ? (
                    <p className="sp-hint">Select at least 1 symptom to continue</p>
                  ) : (
                    <span className="sp-count">{selectedSymptoms.length} symptom{selectedSymptoms.length !== 1 ? 's' : ''} selected</span>
                  )}
                  <button
                    id="continue-to-profile-btn"
                    className="btn btn-primary"
                    onClick={() => setStep(1)}
                    disabled={selectedSymptoms.length === 0}
                    style={{ width: '100%', marginTop: '8px' }}
                  >
                    Continue to profile →
                  </button>
                </div>
              </div>

              <div className="tips-card card card-p">
                <h4 className="tips-title">Tips</h4>
                <ul className="tips-list">
                  <li>Select ALL symptoms you have right now</li>
                  <li>⚠ orange dot = potentially urgent symptom</li>
                  <li>Be as accurate as possible for a better result</li>
                </ul>
              </div>
            </div>
          </div>
        )}

        {/* ── STEP 1: Profile ── */}
        {step === 1 && (
          <div className="tp-profile-body anim-fade-up" id="step-profile">
            <div className="profile-form card card-p-lg">
              <h2 className="tp-section-title">Tell us about yourself</h2>
              <p style={{ marginBottom: '28px', fontSize: '0.9rem' }}>This personalises your triage result. All data stays on your device.</p>

              <div className="pf-group">
                <label className="pf-label">Age group</label>
                <div className="pf-options">
                  {Object.entries(AGE_SEVERITY_MODIFIERS).map(([key, mod]) => (
                    <button
                      key={key}
                      id={`age-${key}`}
                      className={`pf-option ${patientProfile.ageGroup === key ? 'active' : ''}`}
                      onClick={() => setAgeGroup(key)}
                    >
                      {mod.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pf-group">
                <label className="pf-label">When did symptoms start?</label>
                <div className="pf-options">
                  {Object.entries(DURATION_SEVERITY_MODIFIERS).map(([key, mod]) => (
                    <button
                      key={key}
                      id={`dur-${key}`}
                      className={`pf-option ${patientProfile.duration === key ? 'active' : ''}`}
                      onClick={() => setDuration(key)}
                    >
                      {mod.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pf-group">
                <label className="pf-label">Known medical conditions <span className="pf-optional">(optional)</span></label>
                <div className="pf-options">
                  {Object.entries(KNOWN_CONDITIONS_MODIFIERS).map(([key, mod]) => {
                    if (key === 'none') return null;
                    return (
                      <button
                        key={key}
                        id={`cond-${key}`}
                        className={`pf-option ${patientProfile.conditions.includes(key) ? 'active' : ''}`}
                        onClick={() => toggleCondition(key)}
                      >
                        {mod.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pf-actions">
                <button id="back-to-step0" className="btn btn-secondary" onClick={() => setStep(0)}>← Back</button>
                <button id="run-assessment-btn" className="btn btn-primary btn-lg" onClick={handleRunAssessment}>
                  Run my assessment →
                </button>
              </div>

              <p className="pf-privacy">🔒 Your data is never stored or sent anywhere.</p>
            </div>

            <div className="profile-recap card card-p">
              <h4 className="recap-head">Symptoms to assess</h4>
              <div className="recap-list">
                {selectedSymptoms.map(s => (
                  <div key={s.id} className={`recap-item ${s.urgent ? 'urgent' : ''}`}>
                    {s.urgent ? '⚠ ' : '· '}{s.name}
                  </div>
                ))}
              </div>
              <button className="btn btn-ghost btn-sm" style={{ marginTop: '12px' }} onClick={() => setStep(0)}>
                ← Edit symptoms
              </button>
            </div>
          </div>
        )}

        {/* ── STEP 2: Results ── */}
        {step === 2 && (
          <div className="tp-results-body" id="step-results">
            {isAssessing ? (
              <LoadingSpinner />
            ) : triageResult ? (
              <div className="results-layout anim-fade-up">

                {/* Critical banner */}
                {isCritical && (
                  <div className="critical-banner" id="critical-banner">
                    <span className="critical-banner-icon">🚨</span>
                    <div>
                      <strong>This is a medical emergency.</strong>
                      <p>Call emergency services immediately. Do not drive yourself.</p>
                    </div>
                    <a href="tel:112" className="btn btn-danger" id="call-112-btn">📞 Call 112</a>
                  </div>
                )}

                {/* Main result */}
                <div className="result-grid">

                  {/* Left — Gauge */}
                  <div className="result-gauge-col card card-p">
                    <p className="result-col-label">Assessment result</p>
                    <SeverityMeter severityLevel={triageResult.severityLevel} finalScore={triageResult.finalScore} />
                    <UrgencyBadge level={triageResult.finalScore} size="md" />
                    <div className="result-care-box" style={{ borderColor: triageResult.severityLevel.color + '40' }}>
                      <span className="result-care-rec">Recommended care</span>
                      <span className="result-care-val">{triageResult.severityLevel.recommendedCare}</span>
                      <span className="result-care-time" style={{ color: triageResult.severityLevel.color }}>
                        {triageResult.severityLevel.timeframe}
                      </span>
                    </div>
                  </div>

                  {/* Right — Details */}
                  <div className="result-detail-col">
                    <div className="card card-p result-desc-card">
                      <p className="result-desc">{triageResult.severityLevel.description}</p>
                    </div>

                    <div className="card card-p result-actions-card">
                      <h4 className="result-actions-title">What to do now</h4>
                      <ol className="result-action-list">
                        {triageResult.severityLevel.actions.map((a, i) => (
                          <li key={i}>{a}</li>
                        ))}
                      </ol>
                    </div>

                    {triageResult.severityLevel.warningSignals?.length > 0 && (
                      <div className="card card-p result-warn-card">
                        <h4 className="result-warn-title">⚠ Seek help immediately if…</h4>
                        <ul className="result-warn-list">
                          {triageResult.severityLevel.warningSignals.map((w, i) => (
                            <li key={i}>{w}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                {/* Recommended facilities */}
                {recommendedHospitals.length > 0 && (
                  <div className="recommended-facilities">
                    <h3 className="rf-title">Recommended nearby facilities</h3>
                    <div className="rf-grid">
                      {recommendedHospitals.map(h => (
                        <div key={h.id} className="rf-card card card-p" id={`rf-${h.id}`}>
                          <div className="rf-card-top">
                            <div>
                              <p className="rf-name">{h.name}</p>
                              <p className="rf-address">📍 {h.address}</p>
                            </div>
                            <span className="rf-dist">{formatDistance(h.distance)}</span>
                          </div>
                          <div className="rf-meta">
                            <span className="rf-wait">⏳ {h.waitTime}</span>
                            <span className="rf-rating">⭐ {h.rating}</span>
                            {h.open24h && <span className="rf-24h label label-green">24h</span>}
                          </div>
                          <div className="rf-actions">
                            <a href={`tel:${h.phone}`} className="btn btn-secondary btn-sm" id={`call-${h.id}`}>📞 Call</a>
                            <a href={getDirectionsUrl(h)} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" id={`dir-${h.id}`}>Directions →</a>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Emergency numbers */}
                {isCritical && (
                  <div className="emergency-nums card card-p">
                    <h4 className="en-title">Emergency numbers</h4>
                    <div className="en-grid">
                      {EMERGENCY_NUMBERS.map(e => (
                        <a key={e.number} href={`tel:${e.number}`} className="en-item" id={`en-${e.number}`}>
                          <span className="en-country">{e.country}</span>
                          <span className="en-num">{e.number}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {/* Symptoms summary */}
                <div className="result-symptoms-summary card card-p">
                  <h4 className="rss-title">Symptoms assessed ({selectedSymptoms.length})</h4>
                  <div className="rss-chips">
                    {selectedSymptoms.map(s => (
                      <span key={s.id} className={`rss-chip ${s.urgent ? 'urgent' : ''}`}>
                        {s.urgent && '⚠ '}{s.name}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom actions */}
                <div className="result-bottom-actions">
                  <button id="find-care-btn" className="btn btn-primary btn-lg" onClick={() => navigate('/hospital-finder')}>
                    Browse all care facilities →
                  </button>
                  <button id="restart-btn" className="btn btn-secondary" onClick={handleReset}>
                    Start new assessment
                  </button>
                </div>

                <p className="result-disclaimer">
                  ⚠ HealthBridge provides informational guidance only and is not a medical diagnosis.
                  Always consult a qualified healthcare professional.
                </p>
              </div>
            ) : null}
          </div>
        )}
      </div>
    </div>
  );
};

export default TriagePage;
