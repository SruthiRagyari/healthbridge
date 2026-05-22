// AppFooter — Clean professional footer
import { Link } from 'react-router-dom';
import './AppFooter.css';

const AppFooter = () => (
  <footer className="app-footer" id="app-footer">
    <div className="footer-inner container">

      {/* Brand */}
      <div className="footer-brand">
        <div className="footer-logo">
          <div className="footer-logo-mark">
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z"/>
            </svg>
          </div>
          <span>HealthBridge</span>
        </div>
        <p className="footer-tagline">
          AI-assisted health triage for everyone.<br />SDG 3 — Good Health &amp; Well-being.
        </p>
        <span className="footer-sdg-badge">🌍 UN SDG 3 Project</span>
      </div>

      {/* Nav columns */}
      <div className="footer-links">
        <div className="footer-col">
          <h4 className="footer-col-title">Product</h4>
          <Link to="/symptom-checker" id="footer-nav-checker">Symptom Checker</Link>
          <Link to="/hospital-finder" id="footer-nav-finder">Find Care</Link>
          <Link to="/about"           id="footer-nav-about">About</Link>
        </div>
        <div className="footer-col">
          <h4 className="footer-col-title">Emergency</h4>
          <a href="tel:112">Global — 112</a>
          <a href="tel:911">USA — 911</a>
          <a href="tel:999">UK — 999</a>
          <a href="tel:108">India — 108</a>
        </div>
        <div className="footer-col">
          <h4 className="footer-col-title">SDG 3 Targets</h4>
          <span>3.1 Maternal mortality</span>
          <span>3.4 NCDs &amp; mental health</span>
          <span>3.8 Universal coverage</span>
          <span>3.d Strengthen capacity</span>
        </div>
      </div>

    </div>

    {/* Bottom bar */}
    <div className="footer-bottom container">
      <p className="footer-disclaimer">
        ⚠ HealthBridge is for informational purposes only. It does not replace professional medical advice, diagnosis, or treatment.
        Always consult a qualified healthcare provider.
      </p>
      <p className="footer-copy">
        © {new Date().getFullYear()} HealthBridge · Built for the SDG 3 Hackathon
      </p>
    </div>
  </footer>
);

export default AppFooter;
