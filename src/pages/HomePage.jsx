// HomePage — Clean, professional, real medical platform look
import { Link } from 'react-router-dom';
import AnimatedCounter from '../components/ui/AnimatedCounter.jsx';
import './HomePage.css';

const STATS = [
  { target: 60,  suffix: '+', label: 'Symptoms indexed'       },
  { target: 8,   suffix: '',  label: 'Healthcare facility types' },
  { target: 5,   suffix: '-tier', label: 'Severity framework'  },
  { target: 100, suffix: '%', label: 'Private — no data stored' },
];

const HOW_IT_WORKS = [
  { step: 1, title: 'Describe your symptoms', desc: 'Search or select from 60+ symptoms organised by body region. Add as many as apply.' },
  { step: 2, title: 'Complete your profile',  desc: 'Tell us your age group, how long symptoms have lasted, and any known medical conditions.' },
  { step: 3, title: 'Get your assessment',    desc: 'Our triage algorithm returns a colour-coded severity level with specific next steps.' },
  { step: 4, title: 'Find the right care',    desc: 'We match you to the exact type of facility you need — pharmacy, GP, urgent care, or ER.' },
];

const FEATURES = [
  { title: 'Symptom search',         desc: 'Real-time search across 60+ symptoms with body-region browsing.',    icon: '🔍' },
  { title: '5-tier triage engine',   desc: 'Weighted scoring adjusts for age, duration, and pre-existing conditions.', icon: '⚖️' },
  { title: 'Matched care finder',    desc: 'Filters facilities by the type of care your severity requires.',     icon: '🏥' },
  { title: 'Emergency mode',         desc: 'Critical symptoms trigger immediate guidance and emergency numbers.', icon: '🚨' },
  { title: 'Fully private',          desc: 'Zero data stored or transmitted. Assessment runs entirely in your browser.', icon: '🔒' },
  { title: 'UN SDG 3 aligned',       desc: 'Built to advance universal health access for the 4.5B without adequate care.', icon: '🌍' },
];

const HomePage = () => (
  <div className="home-page page" id="home-page">

    {/* ── HERO ── */}
    <section className="hero" id="hero-section">
      <div className="container">
        <div className="hero-content">
          <div className="hero-label anim-fade-in">
            <span className="hero-label-dot" />
            AI-assisted triage · SDG 3 initiative
          </div>

          <h1 className="hero-h1 anim-fade-up d1">
            Know exactly what to do<br />when you feel unwell.
          </h1>

          <p className="hero-p anim-fade-up d2">
            HealthBridge analyses your symptoms using a clinical triage framework,
            tells you how serious they are, and points you to the right care —
            in under 60 seconds. Free. Private. No account needed.
          </p>

          <div className="hero-actions anim-fade-up d3">
            <Link to="/symptom-checker" className="btn btn-primary btn-lg" id="hero-cta-primary">
              Check my symptoms
            </Link>
            <Link to="/hospital-finder" className="btn btn-secondary btn-lg" id="hero-cta-secondary">
              Find care near me
            </Link>
          </div>

          <div className="hero-trust anim-fade-up d4">
            <span>✓ No sign-up</span>
            <span>✓ No data collected</span>
            <span>✓ Results in &lt;60 seconds</span>
          </div>
        </div>

        {/* Right side — severity preview */}
        <div className="hero-preview anim-fade-up d2">
          <div className="preview-card card card-p">
            <div className="preview-card-head">
              <div className="preview-card-dots">
                <span /><span /><span />
              </div>
              <span className="preview-card-title">HealthBridge Triage Result</span>
            </div>

            <div className="preview-result">
              <div className="preview-sev-row">
                <div className="preview-sev-bar">
                  <div className="preview-sev-fill urgent" style={{ width: '72%' }} />
                </div>
                <span className="preview-sev-label urgent">72% — Urgent Care</span>
              </div>

              <div className="preview-care-box">
                <span className="preview-care-icon">🏥</span>
                <div>
                  <p className="preview-care-title">Recommended</p>
                  <p className="preview-care-value">Urgent Care Centre</p>
                  <p className="preview-care-time">Within 1–4 hours</p>
                </div>
              </div>

              <div className="preview-actions">
                <span className="preview-action-1">Find nearest urgent care →</span>
                <span className="preview-action-2">Start new assessment</span>
              </div>
            </div>

            <div className="preview-symptoms">
              <span className="preview-symptom-label">Assessed symptoms</span>
              <div className="preview-chips">
                <span className="preview-chip urgent">⚠ Chest Pain or Pressure</span>
                <span className="preview-chip">Difficulty Breathing</span>
                <span className="preview-chip">High Fever</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── STATS ── */}
    <section className="stats-section section-sm" id="stats-section">
      <div className="container">
        <div className="stats-row">
          {STATS.map(s => (
            <div key={s.label} className="stat-item">
              <AnimatedCounter target={s.target} suffix={s.suffix} label={s.label} duration={1800} />
            </div>
          ))}
        </div>
      </div>
    </section>

    <div className="container"><div className="divider" /></div>

    {/* ── HOW IT WORKS ── */}
    <section className="section" id="how-it-works">
      <div className="container">
        <div className="sh">
          <span className="sh-label">Simple process</span>
          <h2>How it works</h2>
          <p>Four steps from symptoms to care recommendation.</p>
        </div>
        <div className="steps-grid">
          {HOW_IT_WORKS.map((s, i) => (
            <div key={s.step} className="step-card card card-p anim-fade-up" style={{ animationDelay: `${i * 0.08}s` }} id={`step-${s.step}`}>
              <div className="step-num">{String(s.step).padStart(2, '0')}</div>
              <h3 className="step-title">{s.title}</h3>
              <p className="step-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <div className="container"><div className="divider" /></div>

    {/* ── FEATURES ── */}
    <section className="section" id="features-section">
      <div className="container">
        <div className="sh">
          <span className="sh-label">Capabilities</span>
          <h2>Built for real healthcare access</h2>
          <p>Every feature is designed to reduce the gap between people and the care they need.</p>
        </div>
        <div className="features-grid">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="feature-item card card-p anim-fade-up" style={{ animationDelay: `${i * 0.07}s` }} id={`feature-${i + 1}`}>
              <div className="feature-icon">{f.icon}</div>
              <h4 className="feature-title">{f.title}</h4>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <div className="container"><div className="divider" /></div>

    {/* ── SDG BANNER ── */}
    <section className="section" id="sdg-section">
      <div className="container">
        <div className="sdg-banner card card-p-lg">
          <div className="sdg-banner-left">
            <span className="sdg-banner-tag label label-green">UN SDG 3 — Good Health &amp; Well-being</span>
            <h2 className="sdg-banner-h2">4.5 billion people lack access to essential health services.</h2>
            <p className="sdg-banner-p">
              HealthBridge was built for the UN SDG 3 Hackathon to democratise access to intelligent health triage.
              No matter where you are in the world, you deserve to know when and where to seek care.
            </p>
            <Link to="/about" className="btn btn-secondary" id="sdg-learn-more">Learn about our mission →</Link>
          </div>
          <div className="sdg-banner-right">
            <div className="sdg-stat-card">
              <span className="sdg-stat-num">SDG 3.8</span>
              <span className="sdg-stat-label">Universal Health Coverage</span>
            </div>
            <div className="sdg-stat-card">
              <span className="sdg-stat-num">&lt;60s</span>
              <span className="sdg-stat-label">Average triage time</span>
            </div>
            <div className="sdg-stat-card highlight">
              <span className="sdg-stat-num">Free</span>
              <span className="sdg-stat-label">Zero cost, always</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    {/* ── CTA ── */}
    <section className="section-sm" id="cta-section">
      <div className="container">
        <div className="cta-block card card-p-lg">
          <h2>Ready to get assessed?</h2>
          <p>Takes less than 60 seconds. No account. No cost.</p>
          <Link to="/symptom-checker" className="btn btn-primary btn-lg" id="cta-main-btn">
            Start symptom checker →
          </Link>
        </div>
      </div>
    </section>

  </div>
);

export default HomePage;
