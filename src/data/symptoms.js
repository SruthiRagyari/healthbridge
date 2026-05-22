// ============================================
// symptoms.js — Symptom Data Source
// Complete symptom library organized by body region
// SDG 3 Health Data Module
// ============================================

export const BODY_REGIONS = [
  { id: 'head',       label: 'Head & Face',        icon: '🧠', description: 'Brain, skull, face, eyes, ears, nose' },
  { id: 'chest',      label: 'Chest & Heart',       icon: '🫀', description: 'Heart, lungs, chest wall, breast' },
  { id: 'abdomen',    label: 'Abdomen & Gut',        icon: '🫁', description: 'Stomach, liver, intestines, kidneys' },
  { id: 'throat',     label: 'Throat & Neck',        icon: '🔬', description: 'Throat, neck, lymph nodes, thyroid' },
  { id: 'limbs',      label: 'Arms & Legs',          icon: '🦴', description: 'Muscles, joints, bones, circulation' },
  { id: 'skin',       label: 'Skin & Allergy',       icon: '🩺', description: 'Rashes, irritation, allergy, wounds' },
  { id: 'mental',     label: 'Mental & Emotional',   icon: '💭', description: 'Anxiety, depression, sleep, mood' },
  { id: 'general',    label: 'General / Whole Body', icon: '🌡️', description: 'Fever, fatigue, weight loss, weakness' },
];

export const SYMPTOMS_BY_REGION = {
  head: [
    { id: 'h1', name: 'Severe Headache', severity: 3, urgent: true,  keywords: ['head', 'migraine', 'throbbing'] },
    { id: 'h2', name: 'Sudden Vision Loss', severity: 4, urgent: true,  keywords: ['vision', 'blind', 'eye'] },
    { id: 'h3', name: 'Dizziness / Vertigo', severity: 2, urgent: false, keywords: ['dizzy', 'spinning', 'balance'] },
    { id: 'h4', name: 'Facial Drooping', severity: 5, urgent: true,  keywords: ['face', 'droop', 'stroke'] },
    { id: 'h5', name: 'Confusion / Disorientation', severity: 4, urgent: true,  keywords: ['confused', 'lost', 'disoriented'] },
    { id: 'h6', name: 'Mild Headache', severity: 1, urgent: false, keywords: ['headache', 'head', 'pain'] },
    { id: 'h7', name: 'Eye Pain or Redness', severity: 2, urgent: false, keywords: ['eye', 'red', 'pain'] },
    { id: 'h8', name: 'Ear Pain', severity: 2, urgent: false, keywords: ['ear', 'pain', 'earache'] },
    { id: 'h9', name: 'Ringing in Ears (Tinnitus)', severity: 1, urgent: false, keywords: ['ringing', 'ear', 'tinnitus'] },
    { id: 'h10', name: 'Memory Problems', severity: 2, urgent: false, keywords: ['memory', 'forget', 'dementia'] },
  ],
  chest: [
    { id: 'c1', name: 'Chest Pain or Pressure', severity: 5, urgent: true,  keywords: ['chest', 'pain', 'heart', 'pressure'] },
    { id: 'c2', name: 'Difficulty Breathing', severity: 4, urgent: true,  keywords: ['breath', 'breathing', 'shortness'] },
    { id: 'c3', name: 'Heart Palpitations', severity: 3, urgent: true,  keywords: ['heart', 'palpitations', 'racing'] },
    { id: 'c4', name: 'Persistent Cough', severity: 2, urgent: false, keywords: ['cough', 'coughing', 'chest'] },
    { id: 'c5', name: 'Coughing Blood', severity: 5, urgent: true,  keywords: ['blood', 'cough', 'hemoptysis'] },
    { id: 'c6', name: 'Wheezing', severity: 3, urgent: false, keywords: ['wheeze', 'asthma', 'breathing'] },
    { id: 'c7', name: 'Chest Tightness', severity: 3, urgent: false, keywords: ['tight', 'chest', 'squeeze'] },
    { id: 'c8', name: 'Rapid Heart Rate', severity: 3, urgent: false, keywords: ['rapid', 'fast', 'heart', 'tachycardia'] },
  ],
  abdomen: [
    { id: 'a1', name: 'Severe Abdominal Pain', severity: 4, urgent: true,  keywords: ['abdominal', 'stomach', 'pain', 'severe'] },
    { id: 'a2', name: 'Vomiting Blood', severity: 5, urgent: true,  keywords: ['vomit', 'blood', 'hematemesis'] },
    { id: 'a3', name: 'Nausea & Vomiting', severity: 2, urgent: false, keywords: ['nausea', 'vomit', 'sick'] },
    { id: 'a4', name: 'Severe Diarrhea', severity: 3, urgent: false, keywords: ['diarrhea', 'loose', 'stool'] },
    { id: 'a5', name: 'Blood in Stool', severity: 4, urgent: true,  keywords: ['blood', 'stool', 'rectal'] },
    { id: 'a6', name: 'Jaundice (Yellow Skin)', severity: 4, urgent: true,  keywords: ['yellow', 'jaundice', 'liver', 'skin'] },
    { id: 'a7', name: 'Bloating', severity: 1, urgent: false, keywords: ['bloat', 'gas', 'stomach'] },
    { id: 'a8', name: 'Loss of Appetite', severity: 2, urgent: false, keywords: ['appetite', 'eating', 'food'] },
    { id: 'a9', name: 'Heartburn / Acid Reflux', severity: 1, urgent: false, keywords: ['heartburn', 'acid', 'reflux', 'gerd'] },
  ],
  throat: [
    { id: 't1', name: 'Throat Swelling / Anaphylaxis', severity: 5, urgent: true,  keywords: ['swelling', 'throat', 'allergic', 'anaphylaxis'] },
    { id: 't2', name: 'Difficulty Swallowing', severity: 3, urgent: false, keywords: ['swallow', 'dysphagia', 'difficulty'] },
    { id: 't3', name: 'Sore Throat', severity: 1, urgent: false, keywords: ['sore', 'throat', 'strep'] },
    { id: 't4', name: 'Hoarse Voice', severity: 2, urgent: false, keywords: ['hoarse', 'voice', 'raspy'] },
    { id: 't5', name: 'Neck Stiffness', severity: 3, urgent: true,  keywords: ['neck', 'stiff', 'meningitis'] },
    { id: 't6', name: 'Swollen Lymph Nodes', severity: 2, urgent: false, keywords: ['lymph', 'nodes', 'swollen', 'glands'] },
  ],
  limbs: [
    { id: 'l1', name: 'Sudden Arm or Leg Weakness', severity: 4, urgent: true,  keywords: ['weak', 'arm', 'leg', 'stroke'] },
    { id: 'l2', name: 'Severe Joint Pain', severity: 3, urgent: false, keywords: ['joint', 'pain', 'arthritis'] },
    { id: 'l3', name: 'Limb Swelling', severity: 3, urgent: false, keywords: ['swelling', 'leg', 'arm', 'edema'] },
    { id: 'l4', name: 'Numbness or Tingling', severity: 2, urgent: false, keywords: ['numb', 'tingling', 'pins', 'needles'] },
    { id: 'l5', name: 'Muscle Cramps', severity: 1, urgent: false, keywords: ['cramp', 'muscle', 'spasm'] },
    { id: 'l6', name: 'Back Pain', severity: 2, urgent: false, keywords: ['back', 'pain', 'spine', 'lumbar'] },
    { id: 'l7', name: 'Inability to Move Limb', severity: 4, urgent: true,  keywords: ['cant move', 'paralysis', 'frozen'] },
  ],
  skin: [
    { id: 's1', name: 'Widespread Hives / Rash', severity: 3, urgent: true,  keywords: ['hives', 'rash', 'allergy', 'widespread'] },
    { id: 's2', name: 'Skin Turning Blue (Cyanosis)', severity: 5, urgent: true,  keywords: ['blue', 'purple', 'cyanosis', 'oxygen'] },
    { id: 's3', name: 'Localised Rash', severity: 1, urgent: false, keywords: ['rash', 'skin', 'spot'] },
    { id: 's4', name: 'Wound or Laceration', severity: 2, urgent: false, keywords: ['wound', 'cut', 'laceration', 'bleeding'] },
    { id: 's5', name: 'Unexplained Bruising', severity: 2, urgent: false, keywords: ['bruise', 'bruising', 'mark'] },
    { id: 's6', name: 'Severe Sunburn', severity: 2, urgent: false, keywords: ['sunburn', 'burn', 'blister'] },
    { id: 's7', name: 'Excessive Sweating', severity: 2, urgent: false, keywords: ['sweat', 'diaphoresis', 'wet'] },
  ],
  mental: [
    { id: 'm1', name: 'Suicidal Thoughts', severity: 5, urgent: true,  keywords: ['suicide', 'self-harm', 'kill', 'die'] },
    { id: 'm2', name: 'Severe Anxiety / Panic Attack', severity: 3, urgent: true,  keywords: ['anxiety', 'panic', 'attack', 'fear'] },
    { id: 'm3', name: 'Hallucinations', severity: 4, urgent: true,  keywords: ['hallucination', 'hearing', 'seeing', 'psychosis'] },
    { id: 'm4', name: 'Persistent Low Mood', severity: 2, urgent: false, keywords: ['depression', 'sad', 'low mood'] },
    { id: 'm5', name: 'Insomnia / Sleep Problems', severity: 1, urgent: false, keywords: ['sleep', 'insomnia', 'awake', 'nightmares'] },
    { id: 'm6', name: 'Mood Swings', severity: 2, urgent: false, keywords: ['mood', 'bipolar', 'emotional'] },
    { id: 'm7', name: 'Social Withdrawal', severity: 2, urgent: false, keywords: ['withdraw', 'isolated', 'alone'] },
  ],
  general: [
    { id: 'g1', name: 'High Fever (above 40°C / 104°F)', severity: 4, urgent: true,  keywords: ['fever', 'temperature', 'high', 'hot'] },
    { id: 'g2', name: 'Loss of Consciousness / Fainting', severity: 5, urgent: true,  keywords: ['faint', 'unconscious', 'pass out', 'syncope'] },
    { id: 'g3', name: 'Uncontrolled Seizure', severity: 5, urgent: true,  keywords: ['seizure', 'convulsion', 'epilepsy', 'fit'] },
    { id: 'g4', name: 'Extreme Fatigue', severity: 2, urgent: false, keywords: ['tired', 'fatigue', 'exhausted', 'no energy'] },
    { id: 'g5', name: 'Unexplained Weight Loss', severity: 3, urgent: false, keywords: ['weight loss', 'losing weight', 'thin'] },
    { id: 'g6', name: 'Mild Fever (37.5–39°C)', severity: 2, urgent: false, keywords: ['fever', 'temperature', 'warm'] },
    { id: 'g7', name: 'Dehydration', severity: 3, urgent: false, keywords: ['dehydrated', 'thirst', 'dry'] },
    { id: 'g8', name: 'Chills / Shivering', severity: 2, urgent: false, keywords: ['chills', 'shiver', 'cold', 'shaking'] },
  ],
};

export const ALL_SYMPTOMS = Object.values(SYMPTOMS_BY_REGION).flat();
