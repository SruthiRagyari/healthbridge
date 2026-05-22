// ============================================
// HospitalCard — Facility Display Card
// Premium healthcare facility card with details
// HealthBridge Hospital Finder Component
// ============================================

import { CARE_TYPES } from '../../data/hospitals.js';
import { formatDistance, getDirectionsUrl } from '../../utils/hospitalSorter.js';
import './HospitalCard.css';

const StarRating = ({ rating }) => {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5;
  const empty = 5 - full - (half ? 1 : 0);
  return (
    <span className="star-rating" aria-label={`Rating: ${rating} out of 5`}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  );
};

const HospitalCard = ({ hospital, isHighlighted = false }) => {
  const careType = CARE_TYPES[hospital.type];

  return (
    <div
      className={`hospital-card glass-card ${isHighlighted ? 'highlighted' : ''}`}
      id={`hospital-card-${hospital.id}`}
    >
      {/* Header */}
      <div className="hospital-card-header">
        <div className="hospital-type-badge" style={{ '--type-color': careType?.color }}>
          <span>{careType?.icon}</span>
          <span>{careType?.label}</span>
        </div>
        <div className="hospital-header-right">
          {hospital.open24h && (
            <span className="hospital-open-24 badge badge-green">24h Open</span>
          )}
          {hospital.verified && (
            <span className="hospital-verified" title="Verified facility">✓ Verified</span>
          )}
        </div>
      </div>

      {/* Name & Address */}
      <div className="hospital-info">
        <h3 className="hospital-name">{hospital.name}</h3>
        <p className="hospital-address">
          <span>📍</span> {hospital.address}
        </p>
      </div>

      {/* Key Stats */}
      <div className="hospital-stats-row">
        <div className="hospital-stat">
          <span className="stat-icon">📏</span>
          <span className="stat-value">{formatDistance(hospital.distance)}</span>
          <span className="stat-label">Away</span>
        </div>
        <div className="hospital-stat-divider" />
        <div className="hospital-stat">
          <span className="stat-icon">⏳</span>
          <span className="stat-value">{hospital.waitTime}</span>
          <span className="stat-label">Wait</span>
        </div>
        <div className="hospital-stat-divider" />
        <div className="hospital-stat">
          <span className="stat-icon">⭐</span>
          <span className="stat-value">{hospital.rating}</span>
          <span className="stat-label">({hospital.reviewCount})</span>
        </div>
      </div>

      {/* Star Visual */}
      <div className="hospital-star-row">
        <StarRating rating={hospital.rating} />
        <span className="hospital-review-count">{hospital.reviewCount} reviews</span>
      </div>

      {/* Services */}
      <div className="hospital-services">
        {hospital.services.slice(0, 4).map(service => (
          <span key={service} className="service-chip">{service}</span>
        ))}
        {hospital.services.length > 4 && (
          <span className="service-chip more">+{hospital.services.length - 4} more</span>
        )}
      </div>

      {/* Hours */}
      {hospital.hours && (
        <p className="hospital-hours">
          <span>🕐</span> {hospital.hours}
        </p>
      )}

      {/* Action Buttons */}
      <div className="hospital-actions">
        <a
          href={`tel:${hospital.phone}`}
          className="btn btn-secondary btn-sm hospital-call-btn"
          id={`call-btn-${hospital.id}`}
          title={`Call ${hospital.name}`}
        >
          📞 Call
        </a>
        <a
          href={getDirectionsUrl(hospital)}
          target="_blank"
          rel="noreferrer"
          className="btn btn-primary btn-sm hospital-directions-btn"
          id={`directions-btn-${hospital.id}`}
          title={`Get directions to ${hospital.name}`}
        >
          🗺 Directions
        </a>
      </div>
    </div>
  );
};

export default HospitalCard;
