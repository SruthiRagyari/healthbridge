// SeverityMeter — Clean animated SVG gauge
import { useEffect, useState } from 'react';
import { scoreToGaugePercent } from '../../utils/severityCalculator.js';
import './SeverityMeter.css';

const SEG_COLORS = { 1: '#10b981', 2: '#84cc16', 3: '#f59e0b', 4: '#f97316', 5: '#ef4444' };

const SeverityMeter = ({ severityLevel, finalScore }) => {
  const [pct, setPct] = useState(0);
  const target = scoreToGaugePercent(finalScore);

  useEffect(() => {
    let start = null;
    const dur = 1200;
    const tick = (ts) => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const e = 1 - Math.pow(1 - p, 3);
      setPct(Math.round(e * target));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [target]);

  const r  = 52;
  const cx = 60; const cy = 60;
  const circ = 2 * Math.PI * r;
  const dash = circ - (pct / 100) * circ;

  return (
    <div className="severity-meter">
      <div className="meter-svg-wrap">
        <svg className="meter-svg" viewBox="0 0 120 120">
          {/* Track */}
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="9" />
          {/* Progress */}
          <circle
            cx={cx} cy={cy} r={r}
            fill="none"
            stroke={severityLevel.color}
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={dash}
            transform={`rotate(-90 ${cx} ${cy})`}
            style={{ transition: 'stroke 0.4s ease' }}
          />
        </svg>
        <div className="meter-center-text">
          <span className="meter-pct" style={{ color: severityLevel.color }}>{pct}%</span>
          <span className="meter-pct-label">Severity</span>
        </div>
      </div>

      <div className="meter-label-row">
        <span className="meter-level" style={{ color: severityLevel.color }}>
          {severityLevel.emoji} {severityLevel.label}
        </span>
        <p className="meter-tagline">{severityLevel.tagline}</p>
      </div>

      <div className="meter-segments">
        {[1,2,3,4,5].map(l => (
          <div
            key={l}
            className={`meter-seg ${finalScore >= l ? 'active' : ''}`}
            style={finalScore >= l ? { background: SEG_COLORS[l] } : {}}
          />
        ))}
      </div>
      <div className="meter-seg-labels">
        <span>Safe</span><span>Mild</span><span>Moderate</span><span>Urgent</span><span>Critical</span>
      </div>
    </div>
  );
};

export default SeverityMeter;
