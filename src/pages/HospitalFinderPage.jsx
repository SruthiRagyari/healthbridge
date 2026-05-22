// ============================================
// HospitalFinderPage — Location-Aware Care Finder
// Uses real GPS + OpenStreetMap to show actual
// healthcare facilities near the user
// HealthBridge SDG 3 — Universal Health Access
// ============================================

import { useState, useMemo, useEffect } from 'react';
import useGeolocation from '../hooks/useGeolocation.js';
import useNearbyFacilities from '../hooks/useNearbyFacilities.js';
import { HOSPITALS_DATABASE, CARE_TYPES, EMERGENCY_NUMBERS } from '../data/hospitals.js';
import { getDirectionsUrl, formatDistance } from '../utils/hospitalSorter.js';
import './HospitalFinderPage.css';

// ── Type filters ──────────────────────────────
const TYPE_FILTERS = [
  { id: 'all',          label: 'All Facilities',  icon: '🏥' },
  { id: 'emergency',    label: 'Emergency A&E',   icon: '🚨' },
  { id: 'urgent_care',  label: 'Urgent Care',     icon: '⚡' },
  { id: 'hospital',     label: 'Hospital',        icon: '🏨' },
  { id: 'gp',           label: 'GP / Doctor',     icon: '👨‍⚕️' },
  { id: 'pharmacy',     label: 'Pharmacy',        icon: '💊' },
  { id: 'mental_health',label: 'Mental Health',   icon: '🧠' },
];

const TYPE_COLORS = {
  emergency:    '#ef4444',
  urgent_care:  '#f97316',
  hospital:     '#8b5cf6',
  gp:           '#3b82f6',
  pharmacy:     '#10b981',
  mental_health:'#a78bfa',
};

// ── Format distance (real OSM results are in km) ──
const fmtDist = (km) => {
  if (km === null || km === undefined) return '—';
  if (km < 1) return `${Math.round(km * 1000)} m`;
  return `${km.toFixed(1)} km`;
};

// ── Single facility card ───────────────────────
const FacilityCard = ({ facility, index }) => {
  const typeColor = TYPE_COLORS[facility.type] || '#3b82f6';
  const typeLabel = CARE_TYPES[facility.type]?.label || facility.typeLabel || 'Clinic';
  const typeIcon  = CARE_TYPES[facility.type]?.icon  || '🏥';

  const mapsUrl = facility.latitude && facility.longitude
    ? `https://www.google.com/maps/dir/?api=1&destination=${facility.latitude},${facility.longitude}`
    : null;

  return (
    <div
      className="hospital-card card card-p anim-fade-up"
      style={{ animationDelay: `${index * 0.04}s` }}
      id={`hcard-${facility.id}`}
    >
      {/* Header */}
      <div className="hc-head">
        <div className="hc-type-badge" style={{ '--badge-color': typeColor }}>
          {typeIcon} {typeLabel}
        </div>
        <div className="hc-badges">
          {facility.open24h  && <span className="label label-green hc-badge">24h Open</span>}
          {facility.verified && <span className="label label-blue  hc-badge">✓ Verified</span>}
          {facility.source === 'openstreetmap' && (
            <span className="label label-gray hc-badge" title="Data from OpenStreetMap">OSM</span>
          )}
        </div>
      </div>

      {/* Name & address */}
      <div>
        <h3 className="hc-name">{facility.name}</h3>
        <p className="hc-address">📍 {facility.address}</p>
      </div>

      {/* Stats */}
      <div className="hc-stats">
        <div className="hc-stat">
          <span className="hc-stat-val">{fmtDist(facility.distance)}</span>
          <span className="hc-stat-label">Distance</span>
        </div>
        <div className="hc-stat-divider" />
        <div className="hc-stat">
          <span className="hc-stat-val">{facility.waitTime || '—'}</span>
          <span className="hc-stat-label">Wait time</span>
        </div>
        <div className="hc-stat-divider" />
        <div className="hc-stat">
          {facility.rating
            ? <><span className="hc-stat-val">⭐ {facility.rating}</span><span className="hc-stat-label">{facility.reviewCount} reviews</span></>
            : <><span className="hc-stat-val">—</span><span className="hc-stat-label">No rating</span></>
          }
        </div>
      </div>

      {/* Services */}
      <div className="hc-services">
        {facility.services.slice(0, 4).map(s => (
          <span key={s} className="hc-service-chip">{s}</span>
        ))}
        {facility.services.length > 4 && (
          <span className="hc-service-chip muted">+{facility.services.length - 4} more</span>
        )}
      </div>

      {/* Hours */}
      {facility.hours && <p className="hc-hours">🕐 {facility.hours}</p>}

      {/* Actions */}
      <div className="hc-actions">
        {facility.phone ? (
          <a href={`tel:${facility.phone}`} className="btn btn-secondary btn-sm" id={`call-${facility.id}`}>
            📞 Call
          </a>
        ) : (
          <span className="btn btn-secondary btn-sm disabled-btn" title="Phone not available">📞 No phone</span>
        )}
        {mapsUrl ? (
          <a href={mapsUrl} target="_blank" rel="noreferrer" className="btn btn-primary btn-sm" id={`dir-${facility.id}`}>
            Get Directions →
          </a>
        ) : (
          <span className="btn btn-primary btn-sm disabled-btn">No location data</span>
        )}
      </div>
    </div>
  );
};

// ── Main page ─────────────────────────────────
const HospitalFinderPage = () => {
  const { location, status, error: geoError, requestLocation } = useGeolocation();
  const { facilities, loading, error: fetchError, fetchFacilities } = useNearbyFacilities();

  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy,     setSortBy]     = useState('distance');
  const [search,     setSearch]     = useState('');
  const [radiusKm,   setRadiusKm]   = useState(5);

  // When we get a location, fetch real facilities
  useEffect(() => {
    if (location) {
      fetchFacilities(location.lat, location.lng, radiusKm * 1000);
    }
  }, [location, radiusKm]);

  // Decide which data to show: real (OSM) or demo fallback
  const rawList = location && facilities.length > 0
    ? facilities
    : HOSPITALS_DATABASE;   // demo fallback

  const usingRealData = location && facilities.length > 0;

  // Filter + sort the list
  const filtered = useMemo(() => {
    let list = [...rawList];

    if (typeFilter !== 'all') {
      list = list.filter(h => h.type === typeFilter);
    }

    if (search.trim().length >= 2) {
      const q = search.toLowerCase();
      list = list.filter(h =>
        h.name.toLowerCase().includes(q) ||
        (h.address || '').toLowerCase().includes(q) ||
        h.services.some(s => s.toLowerCase().includes(q))
      );
    }

    if (sortBy === 'rating') {
      list.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0));
    } else {
      list.sort((a, b) => (a.distance ?? 99) - (b.distance ?? 99));
    }

    return list;
  }, [rawList, typeFilter, sortBy, search]);

  return (
    <div className="finder-page page" id="hospital-finder-page">
      <div className="container">

        {/* Header */}
        <div className="finder-header">
          <h1>Find Care Near You</h1>
          <p>Real-time healthcare facilities near your location, powered by OpenStreetMap.</p>
        </div>

        {/* Emergency strip */}
        <div className="emergency-strip" id="emergency-strip">
          <div className="es-left">
            <span className="es-icon">🚨</span>
            <div>
              <strong>Life-threatening emergency?</strong>
              <span>Call emergency services immediately — do not wait or drive yourself.</span>
            </div>
          </div>
          <div className="es-numbers">
            {EMERGENCY_NUMBERS.slice(0, 4).map(e => (
              <a key={e.number} href={`tel:${e.number}`} className="es-num-btn" id={`emergency-${e.number}`} title={e.description}>
                <span className="es-country">{e.country}</span>
                <span className="es-num">{e.number}</span>
              </a>
            ))}
          </div>
        </div>

        {/* ── Location panel ── */}
        <div className="location-panel card card-p" id="location-panel">
          {status === 'idle' && (
            <div className="location-prompt">
              <div className="lp-icon">📍</div>
              <div className="lp-text">
                <h3>Show facilities near you</h3>
                <p>
                  Allow location access to see real healthcare facilities — hospitals, clinics,
                  pharmacies and more — sorted by actual distance from where you are right now.
                </p>
              </div>
              <button
                id="grant-location-btn"
                className="btn btn-primary"
                onClick={requestLocation}
              >
                Use My Location
              </button>
            </div>
          )}

          {status === 'requesting' && (
            <div className="location-requesting">
              <div className="loc-spinner" />
              <p>Requesting your location…</p>
            </div>
          )}

          {status === 'denied' && (
            <div className="location-denied">
              <span className="ld-icon">⚠️</span>
              <div>
                <strong>Location access denied</strong>
                <p>{geoError}</p>
                <p className="ld-hint">Showing demo facilities instead. Enable location in browser settings and refresh to see real results.</p>
              </div>
              <button id="retry-location-btn" className="btn btn-secondary btn-sm" onClick={requestLocation}>
                Try Again
              </button>
            </div>
          )}

          {status === 'unavailable' && (
            <div className="location-denied">
              <span className="ld-icon">🔇</span>
              <div>
                <strong>Geolocation not available</strong>
                <p>Your browser does not support location services. Showing demo facilities.</p>
              </div>
            </div>
          )}

          {status === 'granted' && (
            <div className="location-granted">
              <span className="lg-icon">✅</span>
              <div className="lg-text">
                <strong>Location found</strong>
                <p>
                  Showing real facilities within <strong>{radiusKm} km</strong> of your location
                  {location?.accuracy && ` (±${Math.round(location.accuracy)}m accuracy)`}.
                </p>
              </div>

              {/* Radius control */}
              <div className="radius-control">
                <label className="radius-label" htmlFor="radius-select">Search radius:</label>
                <select
                  id="radius-select"
                  className="radius-select"
                  value={radiusKm}
                  onChange={e => setRadiusKm(Number(e.target.value))}
                >
                  <option value={2}>2 km</option>
                  <option value={5}>5 km</option>
                  <option value={10}>10 km</option>
                  <option value={20}>20 km</option>
                </select>
              </div>

              <div className="lg-source">
                <span className="source-badge">
                  🌍 Data: OpenStreetMap
                </span>
                {loading && <span className="source-loading">Refreshing…</span>}
              </div>
            </div>
          )}
        </div>

        {/* ── Loading state while fetching OSM ── */}
        {loading && (
          <div className="finder-fetching" id="finder-fetching">
            <div className="fetch-spinner" />
            <div>
              <p className="fetch-msg">Searching OpenStreetMap for real facilities near you…</p>
              <p className="fetch-hint">This queries live global healthcare data and may take a few seconds.</p>
            </div>
          </div>
        )}

        {/* ── Fetch error ── */}
        {fetchError && !loading && (
          <div className="finder-fetch-error card card-p">
            <span>⚠️</span>
            <div>
              <strong>Could not load nearby facilities</strong>
              <p>{fetchError}</p>
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => location && fetchFacilities(location.lat, location.lng, radiusKm * 1000)}
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* ── Controls (show when we have data) ── */}
        {!loading && (
          <div className="finder-controls card card-p" id="finder-controls">
            {/* Data source banner */}
            <div className="data-source-row">
              {usingRealData ? (
                <span className="label label-green">
                  📍 Real data · {facilities.length} facilities within {radiusKm} km of you
                </span>
              ) : (
                <span className="label label-gray">
                  📋 Demo data · Grant location access to see real facilities
                </span>
              )}
            </div>

            {/* Search + Sort */}
            <div className="finder-search-row">
              <div className="finder-search-box">
                <svg className="fsb-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                </svg>
                <input
                  id="hospital-search-input"
                  className="fsb-input"
                  type="text"
                  placeholder="Search by name or service…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                />
                {search && <button className="fsb-clear" onClick={() => setSearch('')}>✕</button>}
              </div>
              <div className="finder-sort-row">
                <span className="sort-label">Sort:</span>
                <button id="sort-distance" className={`sort-btn ${sortBy === 'distance' ? 'active' : ''}`} onClick={() => setSortBy('distance')}>
                  📏 Distance
                </button>
                <button id="sort-rating" className={`sort-btn ${sortBy === 'rating' ? 'active' : ''}`} onClick={() => setSortBy('rating')}>
                  ⭐ Rating
                </button>
              </div>
            </div>

            {/* Type filter tabs */}
            <div className="type-filter-row" id="type-filter-row">
              {TYPE_FILTERS.map(f => (
                <button
                  key={f.id}
                  id={`filter-${f.id}`}
                  className={`type-filter-btn ${typeFilter === f.id ? 'active' : ''}`}
                  onClick={() => setTypeFilter(f.id)}
                  style={typeFilter === f.id && f.id !== 'all'
                    ? { '--filter-color': TYPE_COLORS[f.id] }
                    : {}
                  }
                >
                  <span>{f.icon}</span>
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results count */}
        {!loading && (
          <div className="finder-meta">
            <span className="finder-count">
              Showing <strong>{filtered.length}</strong> facilit{filtered.length === 1 ? 'y' : 'ies'}
              {typeFilter !== 'all' && ` · filtered by "${TYPE_FILTERS.find(f => f.id === typeFilter)?.label}"`}
            </span>
          </div>
        )}

        {/* ── Facility cards ── */}
        {!loading && filtered.length === 0 && status !== 'requesting' && (
          <div className="finder-empty card card-p">
            <span className="finder-empty-icon">🔍</span>
            <h3>No facilities found</h3>
            <p>
              {usingRealData
                ? 'No healthcare facilities matched your filters in this area. Try increasing the search radius or changing the filter.'
                : 'No demo facilities match your search. Try a different term.'
              }
            </p>
            <button className="btn btn-secondary" onClick={() => { setTypeFilter('all'); setSearch(''); }}>
              Clear filters
            </button>
          </div>
        )}

        {!loading && filtered.length > 0 && (
          <div className="hospital-grid" id="hospital-grid">
            {filtered.map((h, i) => (
              <FacilityCard key={h.id} facility={h} index={i} />
            ))}
          </div>
        )}

        {/* OSM attribution — required by OSM license */}
        {usingRealData && (
          <div className="osm-attribution">
            © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noreferrer">OpenStreetMap</a> contributors
            · Facility data may be incomplete. Always call ahead to verify opening hours.
          </div>
        )}

        {/* Demo disclaimer */}
        {!usingRealData && (
          <div className="finder-disclaimer card card-p">
            <strong>ℹ Demo mode</strong>
            <p>
              The facilities shown are placeholder data. Grant location access above to load
              real healthcare facilities near you from OpenStreetMap — no API key required.
            </p>
          </div>
        )}

      </div>
    </div>
  );
};

export default HospitalFinderPage;
