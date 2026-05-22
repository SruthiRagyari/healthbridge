// ============================================
// useNearbyFacilities.js — Real Facility Fetcher
// Queries OpenStreetMap Overpass API for real
// healthcare facilities near the user's location
// Free · No API key · Global coverage
// ============================================

import { useState, useCallback } from 'react';

// Map OSM amenity tags to our internal facility types
const OSM_TYPE_MAP = {
  hospital:    { type: 'hospital',      label: 'Hospital',           icon: '🏥' },
  clinic:      { type: 'urgent_care',   label: 'Clinic',             icon: '⚡' },
  pharmacy:    { type: 'pharmacy',      label: 'Pharmacy',           icon: '💊' },
  doctors:     { type: 'gp',            label: 'GP / Doctor',        icon: '👨‍⚕️' },
  dentist:     { type: 'gp',            label: 'Dentist',            icon: '🦷' },
  health_post: { type: 'gp',            label: 'Health Post',        icon: '🏨' },
  nursing_home:{ type: 'hospital',      label: 'Nursing Home',       icon: '🏨' },
};

const OVERPASS_URL = 'https://overpass-api.de/api/interpreter';

/**
 * Build an Overpass QL query to find healthcare facilities within radiusKm
 */
const buildQuery = (lat, lng, radiusM = 5000) => `
[out:json][timeout:20];
(
  node["amenity"~"hospital|clinic|pharmacy|doctors|dentist|health_post"](around:${radiusM},${lat},${lng});
  way["amenity"~"hospital|clinic|pharmacy|doctors|dentist|health_post"](around:${radiusM},${lat},${lng});
  relation["amenity"~"hospital|clinic|pharmacy|doctors|dentist|health_post"](around:${radiusM},${lat},${lng});
);
out center tags;
`;

/**
 * Haversine distance between two lat/lng points — returns km
 */
const haversineKm = (lat1, lng1, lat2, lng2) => {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLng = ((lng2 - lng1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLng / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
};

/**
 * Transform a raw OSM element into our standard facility object
 */
const transformOsmElement = (el, userLat, userLng) => {
  const tags = el.tags || {};
  const amenity = tags.amenity || 'clinic';
  const typeInfo = OSM_TYPE_MAP[amenity] || OSM_TYPE_MAP.clinic;

  // Get coordinates (nodes have lat/lon directly; ways/relations have center)
  const lat = el.lat ?? el.center?.lat;
  const lng = el.lon ?? el.center?.lon;

  // Build a readable address from OSM tags
  const addressParts = [
    tags['addr:housenumber'],
    tags['addr:street'],
    tags['addr:city'] || tags['addr:town'] || tags['addr:suburb'],
    tags['addr:state'],
    tags['addr:country'],
  ].filter(Boolean);

  const address = addressParts.length > 0 ? addressParts.join(', ') : 'Address not listed';

  const distance = lat && lng
    ? haversineKm(userLat, userLng, lat, lng)
    : null;

  // Build services list from OSM tags
  const services = [];
  if (tags.emergency === 'yes')         services.push('Emergency');
  if (tags['healthcare:speciality'])    services.push(...tags['healthcare:speciality'].split(';').map(s => s.trim()));
  if (tags.dispensing === 'yes')        services.push('Dispensing');
  if (tags.wheelchair === 'yes')        services.push('Wheelchair Access');
  if (amenity === 'pharmacy')           services.push('Prescriptions', 'OTC Medications');
  if (amenity === 'hospital')           services.push('A&E', 'Inpatient Care');
  if (amenity === 'clinic')             services.push('Walk-in Consultations', 'Lab Tests');
  if (amenity === 'doctors')            services.push('GP Consultations', 'Referrals');
  if (services.length === 0)            services.push('General Healthcare');

  return {
    id: `osm-${el.type}-${el.id}`,
    name: tags.name || tags['name:en'] || `${typeInfo.label} (unnamed)`,
    type: typeInfo.type,
    typeLabel: typeInfo.label,
    address,
    distance,
    phone: tags.phone || tags['contact:phone'] || null,
    website: tags.website || tags['contact:website'] || null,
    open24h: tags.opening_hours === '24/7',
    hours: tags.opening_hours && tags.opening_hours !== '24/7' ? tags.opening_hours : null,
    services,
    rating: null, // OSM doesn't have ratings
    reviewCount: null,
    verified: false,
    latitude: lat,
    longitude: lng,
    source: 'openstreetmap',
  };
};

const useNearbyFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState(null);
  const [fetchedFor, setFetchedFor] = useState(null); // { lat, lng }

  const fetchFacilities = useCallback(async (lat, lng, radiusM = 5000) => {
    // Don't re-fetch for the exact same location
    if (fetchedFor && fetchedFor.lat === lat && fetchedFor.lng === lng) return;

    setLoading(true);
    setError(null);

    try {
      const query  = buildQuery(lat, lng, radiusM);
      const res    = await fetch(OVERPASS_URL, {
        method: 'POST',
        body: `data=${encodeURIComponent(query)}`,
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      if (!res.ok) throw new Error(`Overpass API returned ${res.status}`);

      const data = await res.json();
      const elements = data.elements || [];

      // Transform, filter out unnamed/no-location, sort by distance
      const transformed = elements
        .map(el => transformOsmElement(el, lat, lng))
        .filter(f => f.latitude && f.longitude && f.distance !== null)
        .sort((a, b) => a.distance - b.distance)
        .slice(0, 40); // cap at 40 results

      setFacilities(transformed);
      setFetchedFor({ lat, lng });
    } catch (err) {
      console.error('Overpass API error:', err);
      setError('Unable to load facilities. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, [fetchedFor]);

  const clearFacilities = useCallback(() => {
    setFacilities([]);
    setFetchedFor(null);
    setError(null);
  }, []);

  return { facilities, loading, error, fetchFacilities, clearFacilities };
};

export default useNearbyFacilities;
