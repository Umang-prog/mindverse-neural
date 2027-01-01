/**
 * Bilingual UI Strings, 4-Tier Depth Ladder Metadata,
 * First-Time Clarity Onboarding Guide & Global Navigation Labels
 */

export const DEPTH_TIERS = [
  {
    id: "school",
    step: 1,
    badge: "LVL 1",
    color: "#38f2ff",
    title: { en: "School / Gurukul", hi: "स्तर १ · स्कूल / गुरुकुल" },
    subtitle: { en: "Pure Intuition & Story", hi: "सरल कहानी और मूल समझ" },
    assumes: {
      en: "Assumes: Zero prior background. Only everyday curiosity.",
      hi: "पूर्व-अपेक्षा: कोई वैज्ञानिक ज्ञान आवश्यक नहीं — केवल जिज्ञासा।"
    }
  },
  {
    id: "college",
    step: 2,
    badge: "LVL 2",
    color: "#34d399",
    title: { en: "College / Acharya", hi: "स्तर २ · कॉलेज / आचार्य" },
    subtitle: { en: "Mechanisms & Experiments", hi: "कार्य-प्रणाली और प्रयोग" },
    assumes: {
      en: "Assumes: Level 1 + basic high-school biology, logic, or Upanishad intro.",
      hi: "पूर्व-अपेक्षा: स्तर १ + बुनियादी विज्ञान या प्रारंभिक दर्शन समझ।"
    }
  },
  {
    id: "master",
    step: 3,
    badge: "LVL 3",
    color: "#a78bfa",
    title: { en: "Master / Researcher", hi: "स्तर ३ · मास्टर / शोधकर्ता" },
    subtitle: { en: "Models, Equations & Sutras", hi: "समीकरण, मॉडल और सूत्र" },
    assumes: {
      en: "Assumes: Level 2 + university neuroscience/physics or Darshana study.",
      hi: "पूर्व-अपेक्षा: स्तर २ + स्नातक स्तर का विज्ञान या भारतीय दर्शन।"
    }
  },
  {
    id: "phd",
    step: 4,
    badge: "LVL 4",
    color: "#f4c465",
    title: { en: "PhD / Scientist / Rishi", hi: "स्तर ४ · PhD / वैज्ञानिक / ऋषि" },
    subtitle: { en: "Frontier Mysteries & Non-Duality", hi: "गहन शोध सीमा और अद्वैत तत्व" },
    assumes: {
      en: "Assumes: Level 3 + comfort with formal theories, quantum paradoxes, or Advaita dialectics.",
      hi: "पूर्व-अपेक्षा: स्तर ३ + गहन सैद्धांतिक विज्ञान एवं उपनिषद तत्व-मीमांसा।"
    }
  }
];

export const UI_COPY = {
  brandName: "MINDVERSE",
  brandSub: {
    en: "CODEX OF MIND · SCHOOL TO PHD & RISHI",
    hi: "मस्तिष्क ज्ञान-कोश · गुरुकुल से वैज्ञानिक व ऋषि स्तर"
  },
  navTabs: [
    { id: "brain", label: { en: "Brain Atlas", hi: "मस्तिष्क एटलस" } },
    { id: "atlas", label: { en: "Chambers", hi: "सभी कक्ष" } },
    { id: "bridges", label: { en: "Connections", hi: "अंतः-संबंध" } },
    { id: "lab", label: { en: "Mind Lab", hi: "मन प्रयोगशाला" } }
  ],
  guideSteps: [
    {
      badge: "01 · WHERE YOU ARE",
      title: { en: "Orbit & Enter the 3D Volumetric Neural Cosmos", hi: "3D तंत्रिका ब्रह्मांड में भ्रमण और प्रवेश" },
      body: {
        en: "Drag to orbit, pinch to zoom, and tap any luminous cosmic region—Intelligence, Memory & Emotions, Dreams, Perception, Language, Human Behaviour, Quantum Observer, or the Consciousness Core—to dive inside its knowledge chamber.",
        hi: "उंगली से घुमाएँ, ज़ूम करें और किसी भी दिव्य क्षेत्र—चेतना केंद्र, बुद्धि, स्मृति व भावना, स्वप्न, बोध, भाषा या क्वांटम क्षेत्र—पर टैप करके उसके ज्ञान-कक्ष में प्रवेश करें।"
      }
    },
    {
      badge: "02 · WHAT KNOWLEDGE IS ASSUMED",
      title: { en: "Start at Level 1 (School/Gurukul) — Zero Prerequisites", hi: "स्तर १ (स्कूल/गुरुकुल) से शुरू करें — कोई पूर्व ज्ञान जरूरी नहीं" },
      body: {
        en: "Every chamber opens with everyday stories assuming ZERO science or Sanskrit background, then climbs through 4 tiers up to PhD Scientist & Rishi depth. Every level explicitly states what prior knowledge it assumes.",
        hi: "हर कक्ष शून्य पृष्ठभूमि मानकर सरल उदाहरण से शुरू होता है और ४ स्तरों से होते हुए PhD वैज्ञानिक व ऋषि स्तर तक जाता है। हर स्तर पर पूर्व-अपेक्षा स्पष्ट लिखी है।"
      }
    },
    {
      badge: "03 · INTERACTIVE 2D SCIENTIFIC LABS",
      title: { en: "Editorial Plates + Live Simulators Inside Every Chamber", hi: "हर कक्ष में विशेष कला-चित्र और लाइव वैज्ञानिक प्रयोगशाला" },
      body: {
        en: "Inside each chamber you get a bespoke anatomical/scientific illustration plus an interactive 2D simulator (Action Potential oscilloscope, Double-Slit quantum collapse, EEG wave tuner, Pancha Kosha layers, and Sākṣī field).",
        hi: "हर कक्ष में सूक्ष्म चित्रों के साथ एक जीवंत प्रयोगशाला है—एक्शन पोटेंशियल ग्राफ, डबल-स्लिट क्वांटम संकुचन, EEG तरंग यंत्र, पंचकोश परतें और साक्षी क्षेत्र।"
      }
    }
  ]
};
