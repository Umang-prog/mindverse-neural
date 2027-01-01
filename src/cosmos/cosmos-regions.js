/**
 * Anatomical 3D Brain Topology for MindVerse Volumetric Neural Cosmos
 * Every knowledge region sits inside its true neuro-anatomical cosmic zone
 * (+Z = Frontal Brow, -Z = Occipital Pole, +Y = Parietal Crown, -Y = Stem/Limbic, ±X = Hemispheres).
 */

export const COSMOS_REGIONS = [
  {
    id: "chetna",
    order: 9,
    cosmicTitle: { en: "Consciousness Core", hi: "चेतना केंद्र" },
    cosmicSubtitle: {
      en: "Thalamic-pineal singularity — the luminous seat of Pure Chetna & Turīya",
      hi: "मस्तिष्क के मध्य स्थित दिव्य केंद्र — शुद्ध चेतना व साक्षी भाव"
    },
    position: [0, 0.4, 0.2],
    cameraOffset: [4.2, 2.2, 7.6],
    accentHex: "#eef2ff",
    nebulaHex: "#4f46e5",
    radius: 2.3,
    isCore: true
  },
  {
    id: "neuroscience",
    order: 1,
    cosmicTitle: { en: "Intelligence", hi: "बुद्धि · अग्र-मस्तिष्क" },
    cosmicSubtitle: {
      en: "Prefrontal executive cortex — 86 billion firing neurons & living thought",
      hi: "प्रीफ्रंटल कॉर्टेक्स — ८६ अरब न्यूरॉन सिनैप्स व तार्किक बुद्धि"
    },
    position: [1.4, 1.5, 7.1],
    cameraOffset: [4.2, 2.1, 6.8],
    accentHex: "#93c5fd",
    nebulaHex: "#1d4ed8",
    radius: 2.2
  },
  {
    id: "psychology",
    order: 2,
    cosmicTitle: { en: "Memory & Emotions", hi: "स्मृति व भावना" },
    cosmicSubtitle: {
      en: "Right temporal & limbic vault — amygdala resonance & memory formation",
      hi: "दायाँ टेम्पोरल व लिम्बिक कक्ष — भावनाएँ व स्मृति निर्माण"
    },
    position: [5.1, -1.1, 1.6],
    cameraOffset: [6.4, 1.2, 5.2],
    accentHex: "#c4b5fd",
    nebulaHex: "#4338ca",
    radius: 2.1
  },
  {
    id: "subconscious",
    order: 3,
    cosmicTitle: { en: "Dreams", hi: "स्वप्न व अवचेतन" },
    cosmicSubtitle: {
      en: "Pons, deep subcortex & REM brainstem — the hidden 95% of mind",
      hi: "गहन अवचेतन व ब्रेनस्टेम — स्वप्न-लोक और ९५% अंतर्मन"
    },
    position: [0.3, -4.6, -2.0],
    cameraOffset: [5.8, -1.0, 6.4],
    accentHex: "#818cf8",
    nebulaHex: "#312e81",
    radius: 2.1
  },
  {
    id: "mann",
    order: 4,
    cosmicTitle: { en: "Perception", hi: "बोध व मन" },
    cosmicSubtitle: {
      en: "Left parietal sensory integration — Manas, Buddhi & spatial awareness",
      hi: "बायाँ पैराइटल क्षेत्र — इंद्रिय बोध, मन, बुद्धि व अहंकार"
    },
    position: [-4.4, 3.6, -1.2],
    cameraOffset: [-6.0, 3.0, 5.4],
    accentHex: "#ddd6fe",
    nebulaHex: "#5b21b6",
    radius: 2.1
  },
  {
    id: "upanishads",
    order: 5,
    cosmicTitle: { en: "Human Behaviour", hi: "मानव आचरण" },
    cosmicSubtitle: {
      en: "Superior frontal-cingulate arch — Pancha Kosha & Vedantic harmony",
      hi: "ऊर्ध्व कॉर्टेक्स चाप — पंचकोश संतुलन व उपनिषद आचरण"
    },
    position: [-2.1, 4.9, 3.2],
    cameraOffset: [-4.2, 4.0, 6.8],
    accentHex: "#bae6fd",
    nebulaHex: "#1e40af",
    radius: 2.0
  },
  {
    id: "philosophy",
    order: 7,
    cosmicTitle: { en: "Language & Meaning", hi: "भाषा व दर्शन" },
    cosmicSubtitle: {
      en: "Left fronto-temporal speech & dialectic prism — language, logic & qualia",
      hi: "वाम भाषायी एवं दार्शनिक क्षेत्र — शब्द, अर्थ, तर्क व दर्शन"
    },
    position: [-5.1, -0.8, 2.8],
    cameraOffset: [-6.2, 1.4, 5.8],
    accentHex: "#a5b4fc",
    nebulaHex: "#1e3a8a",
    radius: 2.1
  },
  {
    id: "quantum",
    order: 6,
    cosmicTitle: { en: "Quantum Observer", hi: "क्वांटम प्रेक्षक" },
    cosmicSubtitle: {
      en: "Occipital visual-quantum horizon — observer collapse & deep coherence",
      hi: "पश्च ऑक्सीपिटल क्षेत्र — दृष्टि, क्वांटम सुसंगतता व प्रेक्षक"
    },
    position: [0.5, -0.2, -7.8],
    cameraOffset: [5.4, 1.8, -6.2],
    accentHex: "#c084fc",
    nebulaHex: "#6d28d9",
    radius: 2.2
  },
  {
    id: "brainwaves",
    order: 8,
    cosmicTitle: { en: "Neural Rhythms", hi: "मस्तिष्क तरंगें" },
    cosmicSubtitle: {
      en: "Cerebellar-parietal resonance — Delta to Gamma & Dhyāna synchrony",
      hi: "अनुमस्तिष्क व दायाँ चाप — डेल्टा से गामा तरंगें और ध्यान"
    },
    position: [4.0, -2.2, -5.2],
    cameraOffset: [6.4, 0.8, -4.6],
    accentHex: "#a5f3fc",
    nebulaHex: "#1e40af",
    radius: 2.1
  }
];

export const COSMOS_REGION_MAP = Object.fromEntries(
  COSMOS_REGIONS.map((r) => [r.id, r])
);

// Cinematic side-3/4 establishing angle framing the entire Brain silhouette cleanly on mobile & desktop
export const DEFAULT_OVERVIEW_CAMERA = {
  introPosition: [36.0, 9.2, 17.5],
  position: [27.2, 4.6, 11.2],
  target: [0, -0.1, -0.2]
};
