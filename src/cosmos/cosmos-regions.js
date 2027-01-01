/**
 * Neural Cosmos Region Topology
 * Sculpted 3D spatial distribution framing Consciousness Core + 8 Mind Regions
 * naturally across both portrait mobile and widescreen viewports.
 */

export const COSMOS_REGIONS = [
  {
    id: "chetna",
    order: 9,
    cosmicTitle: { en: "Consciousness Core", hi: "चेतना केंद्र · शुद्ध साक्षी" },
    cosmicSubtitle: {
      en: "The luminous singularity of Pure Awareness & Turīya",
      hi: "समस्त मानसिक ब्रह्मांड का केंद्र — शुद्ध चेतना व तुरीय"
    },
    position: [0, 0, 0],
    cameraOffset: [0, 1.8, 9.5],
    accentHex: "#e0e7ff",
    nebulaHex: "#4338ca",
    radius: 2.6,
    isCore: true
  },
  {
    id: "neuroscience",
    order: 1,
    cosmicTitle: { en: "Intelligence", hi: "बुद्धि एवं तंत्रिका जाल" },
    cosmicSubtitle: {
      en: "86 billion firing synapses, cognition & living neural architecture",
      hi: "८६ अरब न्यूरॉन सिनैप्स, संज्ञान व जीवंत विद्युत प्रवाह"
    },
    position: [-6.6, 5.8, -2.4],
    cameraOffset: [-2.8, 1.6, 7.6],
    accentHex: "#93c5fd",
    nebulaHex: "#1e3a8a",
    radius: 2.4
  },
  {
    id: "psychology",
    order: 2,
    cosmicTitle: { en: "Memory & Emotions", hi: "स्मृति एवं भावना क्षेत्र" },
    cosmicSubtitle: {
      en: "Limbic resonance, emotional encoding & living memory constellations",
      hi: "भावनात्मक तरंगें, लिम्बिक तंत्र व स्मृति निर्माण"
    },
    position: [6.8, 4.6, -3.2],
    cameraOffset: [3.0, 1.4, 7.6],
    accentHex: "#c4b5fd",
    nebulaHex: "#3730a3",
    radius: 2.4
  },
  {
    id: "subconscious",
    order: 3,
    cosmicTitle: { en: "Dreams", hi: "स्वप्न एवं गहन अवचेतन" },
    cosmicSubtitle: {
      en: "Deep REM memory rifts, implicit patterns & the hidden 95%",
      hi: "गहन स्वप्न-लोक, अंतर्निहित प्रवृत्तियाँ व ९५% अवचेतन"
    },
    position: [5.4, -6.2, 4.2],
    cameraOffset: [2.6, -1.0, 8.0],
    accentHex: "#818cf8",
    nebulaHex: "#312e81",
    radius: 2.5
  },
  {
    id: "mann",
    order: 4,
    cosmicTitle: { en: "Perception", hi: "बोध एवं अंतःकरण (मन)" },
    cosmicSubtitle: {
      en: "Sensory binding, Manas-Buddhi-Ahaṅkāra & inner attention",
      hi: "इंद्रिय बोध, मन-बुद्धि-अहंकार व ध्यान की धारा"
    },
    position: [-6.2, -4.4, 4.8],
    cameraOffset: [-2.6, -0.8, 7.8],
    accentHex: "#ddd6fe",
    nebulaHex: "#4c1d95",
    radius: 2.3
  },
  {
    id: "upanishads",
    order: 5,
    cosmicTitle: { en: "Human Behaviour", hi: "मानव आचरण एवं पंचकोश" },
    cosmicSubtitle: {
      en: "Five-sheath inner ecology, discipline & Vedantic psychology",
      hi: "पंचकोश संतुलन, व्यवहार विज्ञान व उपनिषद दृष्टि"
    },
    position: [-1.4, 8.4, 5.2],
    cameraOffset: [-1.0, 2.4, 8.0],
    accentHex: "#bae6fd",
    nebulaHex: "#1e40af",
    radius: 2.2
  },
  {
    id: "philosophy",
    order: 7,
    cosmicTitle: { en: "Language & Meaning", hi: "भाषा, तर्क एवं दर्शन" },
    cosmicSubtitle: {
      en: "Symbolic thought, qualia, epistemology & semantic space",
      hi: "प्रतीक, भाषा, अनुभव-तत्व व दार्शनिक मीमांसा"
    },
    position: [-7.8, 0.8, -6.8],
    cameraOffset: [-3.2, 1.2, 7.8],
    accentHex: "#a5b4fc",
    nebulaHex: "#172554",
    radius: 2.3
  },
  {
    id: "quantum",
    order: 6,
    cosmicTitle: { en: "Quantum Observer", hi: "क्वांटम क्षेत्र व प्रेक्षक" },
    cosmicSubtitle: {
      en: "Microtubule coherence, wave-function & observer entanglement",
      hi: "सूक्ष्म क्वांटम सुसंगतता, तरंग पतन व प्रेक्षक संबंध"
    },
    position: [2.2, -7.8, -6.4],
    cameraOffset: [1.4, -1.4, 8.2],
    accentHex: "#c084fc",
    nebulaHex: "#581c87",
    radius: 2.4
  },
  {
    id: "brainwaves",
    order: 8,
    cosmicTitle: { en: "Neural Rhythms", hi: "मस्तिष्क तरंगें एवं ध्यान" },
    cosmicSubtitle: {
      en: "Delta-to-Gamma neural synchrony, lucid sleep & Dhyāna states",
      hi: "डेल्टा से गामा तरंग समकालिकता, तंद्रा व ध्यान अवस्थाएँ"
    },
    position: [7.6, -1.2, 3.6],
    cameraOffset: [3.2, 1.0, 7.8],
    accentHex: "#a5f3fc",
    nebulaHex: "#1e3a8a",
    radius: 2.2
  }
];

export const COSMOS_REGION_MAP = Object.fromEntries(
  COSMOS_REGIONS.map((r) => [r.id, r])
);

export const DEFAULT_OVERVIEW_CAMERA = {
  position: [0, 3.8, 32],
  target: [0, 0, 0]
};
