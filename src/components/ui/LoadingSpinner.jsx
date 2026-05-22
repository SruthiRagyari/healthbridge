// LoadingSpinner — Clean minimal loader
import './LoadingSpinner.css';

const LoadingSpinner = ({ message = 'Analysing your symptoms…' }) => (
  <div className="ls-wrap" id="loading-spinner" role="status" aria-live="polite">
    <div className="ls-ring">
      <svg className="ls-svg" viewBox="0 0 50 50">
        <circle className="ls-track" cx="25" cy="25" r="20" fill="none" strokeWidth="3" />
        <circle className="ls-arc"   cx="25" cy="25" r="20" fill="none" strokeWidth="3" />
      </svg>
    </div>
    <div className="ls-text">
      <p className="ls-message">{message}</p>
      <div className="ls-steps">
        <span className="ls-step anim-fade-in d1">Parsing symptom data…</span>
        <span className="ls-step anim-fade-in d3">Calculating severity…</span>
        <span className="ls-step anim-fade-in d5">Matching care level…</span>
      </div>
    </div>
  </div>
);

export default LoadingSpinner;
