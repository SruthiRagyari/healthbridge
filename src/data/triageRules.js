// ============================================
// triageRules.js — Triage Decision Engine Data
// AI-powered severity assessment ruleset
// SDG 3: Universal Health Coverage Support
// ============================================

export const SEVERITY_LEVELS = {
  1: {
    level: 1,
    label: 'Self-Care',
    color: '#00e896',
    colorClass: 'severity-safe',
    bgClass: 'bg-severity-safe',
    emoji: '🟢',
    tagline: 'You can manage this at home.',
    description: 'Your symptoms are mild and do not require immediate medical attention. Rest, hydration, and over-the-counter remedies should help.',
    recommendedCare: 'Home Care',
    timeframe: 'Monitor for 24–48 hours',
    actions: [
      'Rest and stay hydrated',
      'Use appropriate OTC medication (paracetamol, antihistamines)',
      'Monitor symptoms closely for worsening',
      'Schedule a GP visit if symptoms persist beyond 48 hours',
    ],
    warningSignals: [
      'Symptoms worsen significantly',
      'New symptoms develop',
      'Fever rises above 39°C (102°F)',
    ],
    careTypes: ['pharmacy', 'gp'],
  },
  2: {
    level: 2,
    label: 'See a Doctor',
    color: '#ffcc00',
    colorClass: 'severity-moderate',
    bgClass: 'bg-severity-moderate',
    emoji: '🟡',
    tagline: 'Schedule a GP appointment today.',
    description: 'Your symptoms warrant a professional evaluation. These are not immediately life-threatening but should be assessed by a doctor within 24 hours.',
    recommendedCare: 'General Practitioner (GP)',
    timeframe: 'Within 24 hours',
    actions: [
      'Book a GP appointment as soon as possible',
      'Keep a log of your symptoms and when they started',
      'Avoid strenuous activity until seen by a doctor',
      'If symptoms sharply worsen, go to an urgent care centre',
    ],
    warningSignals: [
      'Symptoms escalate rapidly',
      'Chest pain or breathing difficulty begins',
      'Loss of consciousness or extreme confusion',
    ],
    careTypes: ['gp', 'urgent_care'],
  },
  3: {
    level: 3,
    label: 'Urgent Care',
    color: '#ff8c00',
    colorClass: 'severity-urgent',
    bgClass: 'bg-severity-urgent',
    emoji: '🟠',
    tagline: 'Visit an urgent care centre now.',
    description: 'Your symptoms suggest a potentially serious condition requiring prompt evaluation. Do not wait. Go to an urgent care centre or call your doctor immediately.',
    recommendedCare: 'Urgent Care Centre',
    timeframe: 'Within 1–4 hours',
    actions: [
      'Proceed to the nearest urgent care centre immediately',
      'Do not drive yourself — ask someone to take you or call a cab',
      'Bring a list of all current medications',
      'Inform the triage nurse about all symptoms including duration',
    ],
    warningSignals: [
      'You feel the situation is deteriorating quickly',
      'Breathing becomes difficult',
      'Pain becomes unbearable',
    ],
    careTypes: ['urgent_care', 'hospital'],
  },
  4: {
    level: 4,
    label: 'Emergency Room',
    color: '#ff4444',
    colorClass: 'severity-emergency',
    bgClass: 'bg-severity-emergency',
    emoji: '🔴',
    tagline: 'Go to the Emergency Room immediately.',
    description: 'Your reported symptoms are serious and may indicate a life-threatening condition. Please go to the nearest Emergency Room immediately or call emergency services.',
    recommendedCare: 'Emergency Department (A&E)',
    timeframe: 'IMMEDIATELY — Do not delay',
    actions: [
      'Call emergency services (112 / 911) if you cannot travel safely',
      'Do NOT drive yourself to the hospital',
      'Stay calm — sit or lie in a safe position',
      'Inform someone near you of your condition',
      'Bring any medications with you if possible',
    ],
    warningSignals: [
      'Any of the above apply right now',
    ],
    careTypes: ['emergency'],
  },
  5: {
    level: 5,
    label: 'CALL 112 NOW',
    color: '#ff0000',
    colorClass: 'severity-emergency',
    bgClass: 'bg-severity-emergency',
    emoji: '🚨',
    tagline: 'CALL EMERGENCY SERVICES IMMEDIATELY.',
    description: 'The symptoms you have described are life-threatening. Call 112 (or your local emergency number) IMMEDIATELY. Do not attempt to travel to the hospital on your own.',
    recommendedCare: 'Emergency Services (112 / 911)',
    timeframe: 'RIGHT NOW — Every second matters',
    actions: [
      '📞 CALL 112 / 911 IMMEDIATELY',
      'State your location clearly when the operator answers',
      'Do not hang up the phone — follow operator instructions',
      'If you are alone, unlock your front door so paramedics can enter',
      'Try to remain calm and avoid moving unnecessarily',
    ],
    warningSignals: [],
    careTypes: ['emergency'],
  },
};

export const AGE_SEVERITY_MODIFIERS = {
  infant:     { label: 'Infant (0–2)',    modifier: 1.4 },
  child:      { label: 'Child (3–12)',    modifier: 1.2 },
  teen:       { label: 'Teen (13–17)',    modifier: 1.0 },
  adult:      { label: 'Adult (18–64)',   modifier: 1.0 },
  senior:     { label: 'Senior (65+)',    modifier: 1.3 },
};

export const DURATION_SEVERITY_MODIFIERS = {
  minutes:  { label: 'Started just now', modifier: 1.5 },
  hours:    { label: 'A few hours ago',  modifier: 1.2 },
  day:      { label: 'About a day ago',  modifier: 1.0 },
  days:     { label: '2–5 days ago',     modifier: 0.9 },
  week:     { label: 'More than a week', modifier: 0.8 },
};

export const KNOWN_CONDITIONS_MODIFIERS = {
  diabetes:      { label: 'Diabetes',             modifier: 1.2 },
  heart_disease: { label: 'Heart Disease',         modifier: 1.3 },
  asthma:        { label: 'Asthma / COPD',         modifier: 1.2 },
  hypertension:  { label: 'High Blood Pressure',   modifier: 1.1 },
  pregnancy:     { label: 'Pregnant',              modifier: 1.3 },
  cancer:        { label: 'Cancer Treatment',      modifier: 1.4 },
  immunocomp:    { label: 'Immunocompromised',     modifier: 1.3 },
  none:          { label: 'None / Unknown',        modifier: 1.0 },
};
