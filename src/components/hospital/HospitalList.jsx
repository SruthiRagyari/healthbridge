// ============================================
// HospitalList — Facility Results Grid
// Renders filtered list of healthcare facilities
// HealthBridge Hospital Finder Display Module
// ============================================

import HospitalCard from './HospitalCard.jsx';
import './HospitalList.css';

const HospitalList = ({ hospitals, highlightedIds = [] }) => {
  if (hospitals.length === 0) {
    return (
      <div className="hospital-list-empty" id="hospital-list-empty">
        <span className="empty-icon">🏥</span>
        <h3>No facilities found</h3>
        <p>Try adjusting your filter or search query to find nearby care options.</p>
      </div>
    );
  }

  return (
    <div className="hospital-list">
      <p className="hospital-list-count">
        Showing <strong>{hospitals.length}</strong> healthcare facilit{hospitals.length === 1 ? 'y' : 'ies'}
      </p>
      <div className="hospital-cards-grid" id="hospital-cards-grid">
        {hospitals.map((hospital, index) => (
          <div
            key={hospital.id}
            className="hospital-card-wrapper animate-fade-up"
            style={{ animationDelay: `${index * 0.07}s` }}
          >
            <HospitalCard
              hospital={hospital}
              isHighlighted={highlightedIds.includes(hospital.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default HospitalList;
