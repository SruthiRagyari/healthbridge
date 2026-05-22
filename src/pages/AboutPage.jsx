// AboutPage — Clean professional mission page
import { Link } from 'react-router-dom';
import './AboutPage.css';

const STACK = [
  { name: 'React 18',          role: 'UI component architecture' },
  { name: 'Vite',              role: 'Build tool & dev server'   },
  { name: 'React Router v6',   role: 'Client-side navigation'    },
  { name: 'JavaScript ES2023', role: 'Triage engine & hooks'     },
  { name: 'CSS Custom Tokens', role: 'Design system'             },
  { name: 'IntersectionObserver', role: 'Scroll animations'      },
];

const SDG_TARGETS = [
  { id: '3.1', title: 'Reduce maternal mortality',        aligned: 'Triage flags obstetric emergencies for immediate escalation.' },
  { id: '3.2', title: 'End preventable child deaths',     aligned: 'Age-group modifiers increase severity for infants and toddlers.' },
  { id: '3.4', title: 'Reduce NCDs & mental health burden', aligned: 'Mental health symptoms receive dedicated assessment & crisis numbers.' },
  { id: '3.8', title: 'Universal health coverage',        aligned: 'Free, no-signup triage accessible to anyone with a browser.' },
  { id: '3.d', title: 'Strengthen health risk capacity',  aligned: 'Structured triage supports healthcare workers in low-resource settings.' },
];

const AboutPage = () => (
  <div className="about-page page" id="about-page">
    <div className="container">

      {/* Header */}
      <div className="about-header">
        <span className="label label-green">UN SDG 3 — Good Health &amp; Well-being</span>
        <h1 className="about-h1">About HealthBridge</h1>
        <p className="about-lead">
          HealthBridge is an open-source clinical triage and healthcare access platform
          built for the UN SDG 3 Hackathon. It helps people know when and where to seek care —
          free, private, and in under 60 seconds.
        </p>
      </div>

      {/* Mission quote */}
      <div className="mission-card card card-p-lg">
        <div className="mission-quote">"</div>
        <blockquote>
          4.5 billion people — over half of the world's population — lack access to essential
          health services. HealthBridge exists to close that gap, one symptom check at a time.
        </blockquote>
        <div className="mission-sig">
          <div className="mission-sig-line" />
          <span>HealthBridge — SDG 3 Hackathon 2026</span>
        </div>
      </div>

      {/* SDG Targets */}
      <section className="about-section" id="sdg-targets">
        <div className="sh">
          <span className="sh-label">SDG Alignment</span>
          <h2>How HealthBridge advances SDG 3</h2>
        </div>
        <div className="sdg-table">
          <div className="sdg-table-head">
            <span>Target</span>
            <span>Goal</span>
            <span>Our approach</span>
          </div>
          {SDG_TARGETS.map(t => (
            <div className="sdg-table-row card" key={t.id} id={`sdg-${t.id}`}>
              <span className="sdg-id label label-green">{t.id}</span>
              <span className="sdg-title-col">{t.title}</span>
              <span className="sdg-aligned">{t.aligned}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="about-section" id="architecture">
        <div className="sh">
          <span className="sh-label">Codebase</span>
          <h2>Clean modular architecture</h2>
          <p>Designed for readability, maintainability, and AI documentation generation.</p>
        </div>
        <div className="card card-p arch-card">
          <pre className="arch-tree">{`healthbridge/src/
├── components/
│   ├── layout/         AppHeader, AppFooter
│   ├── symptom/        SymptomSearch, SymptomSelector, SymptomTag
│   ├── triage/         SeverityMeter, TriageResult, UrgencyBadge, PatientProfileForm
│   ├── hospital/       HospitalCard, HospitalList, CareTypeFilter
│   └── ui/             LoadingSpinner, AnimatedCounter
├── pages/
│   ├── HomePage        Landing page with features & SDG mission
│   ├── TriagePage      3-step symptom checker
│   ├── HospitalFinderPage  Filterable care facility browser
│   └── AboutPage       Project mission & architecture
├── hooks/
│   ├── useSymptomAnalysis  Symptom selection state
│   ├── useTriage           Assessment workflow & scoring
│   └── useHospitalFilter   Hospital filter & sort
├── data/
│   ├── symptoms.js     60+ symptoms by body region
│   ├── triageRules.js  5-tier severity framework
│   └── hospitals.js    Healthcare facility database
└── utils/
    ├── severityCalculator  Weighted triage algorithm
    ├── symptomMatcher      Fuzzy keyword search
    └── hospitalSorter      Filter, sort, directions`}
          </pre>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="about-section" id="tech-stack">
        <div className="sh">
          <span className="sh-label">Technology</span>
          <h2>Built with</h2>
        </div>
        <div className="stack-grid">
          {STACK.map((t, i) => (
            <div key={t.name} className="stack-card card card-p" id={`tech-${i}`}>
              <p className="stack-name">{t.name}</p>
              <p className="stack-role">{t.role}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Privacy */}
      <section className="about-section" id="privacy">
        <div className="privacy-card card card-p-lg">
          <h2>🔒 Privacy by design</h2>
          <p>
            Every assessment runs <strong>entirely in your browser</strong>.
            No data is ever sent to a server. No account is needed. No cookies are set.
            We collect nothing. This is a fundamental design decision — health data is
            the most sensitive kind, and it belongs to you alone.
          </p>
        </div>
      </section>

      {/* CTA */}
      <div className="about-cta card card-p-lg">
        <h2>Try it now</h2>
        <p>Free. Private. Results in under 60 seconds.</p>
        <div className="about-cta-btns">
          <Link to="/symptom-checker" className="btn btn-primary btn-lg" id="about-cta-checker">
            Check my symptoms →
          </Link>
          <Link to="/hospital-finder" className="btn btn-secondary" id="about-cta-finder">
            Find care near me
          </Link>
        </div>
      </div>

    </div>
  </div>
);

export default AboutPage;
