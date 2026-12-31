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
    color: "#ffc857",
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
    en: "ENTER THE LIVING BRAIN · SCHOOL TO PHD & RISHI",
    hi: "मस्तिष्क लोक में प्रवेश · गुरुकुल से वैज्ञानिक व ऋषि स्तर तक"
  },
  navTabs: [
    { id: "brain", icon: "brain", label: { en: "3D Brain", hi: "३D मस्तिष्क" } },
    { id: "atlas", icon: "atlas", label: { en: "Chamber Map", hi: "कक्ष मानचित्र" } },
    { id: "bridges", icon: "bridges", label: { en: "Connections", hi: "अंतः-संबंध" } },
    { id: "lab", icon: "lab", label: { en: "Mind Lab", hi: "मन प्रयोगशाला" } }
  ],
  guideSteps: [
    {
      badge: "01 · WHERE YOU ARE",
      title: { en: "You Are Inside a Living 3D Human Brain", hi: "आप एक जीवंत ३D मानव मस्तिष्क के अंदर हैं" },
      body: {
        en: "Rotate & pinch the 3D brain. Every glowing neural pin marks a real brain region paired with a Knowledge Chamber — from physical Neurons & Psychology to Mann, Upanishads, Quantum & Chetna.",
        hi: "इस ३D मस्तिष्क को घुमाएँ और ज़ूम करें। हर चमकता बिंदु मस्तिष्क के वास्तविक भाग और एक ज्ञान-कक्ष को दर्शाता है — न्यूरॉन से लेकर मन, उपनिषद, क्वांटम और चेतना तक।"
      }
    },
    {
      badge: "02 · WHAT KNOWLEDGE IS ASSUMED",
      title: { en: "Start at Level 1 (School/Gurukul) — No Prerequisites", hi: "स्तर १ (स्कूल/गुरुकुल) से शुरू करें — कोई पूर्व ज्ञान जरूरी नहीं" },
      body: {
        en: "Every single chamber begins with a crystal-clear story & intuition assuming ZERO science or Sanskrit background. Climb smoothly through 4 levels up to PhD Scientist & Rishi depth. Each card clearly tells you what prior knowledge it assumes.",
        hi: "हर कक्ष शून्य पृष्ठभूमि मानकर सरल कहानी से शुरू होता है और ४ स्तरों से होते हुए PhD वैज्ञानिक व ऋषि स्तर तक जाता है। हर स्तर पर स्पष्ट लिखा है कि वह क्या पूर्व-ज्ञान मानता है।"
      }
    },
    {
      badge: "03 · REALISTIC 3D OBJECTS INSIDE",
      title: { en: "Tap Any Region to Dive Into Its 3D Lab", hi: "किसी भी क्षेत्र पर टैप करें और ३D प्रयोगशाला में प्रवेश करें" },
      body: {
        en: "When you tap a brain node (or pick a chamber in Chamber Map), the camera flies inside that region to reveal an interactive 3D object — a firing neuron, subconscious iceberg, Pancha Kosha shells, quantum wave, or Sahasrara Bindu.",
        hi: "किसी भी बिंदु पर टैप करने पर कैमरा मस्तिष्क के भीतर उड़ान भरता है और आपको विषय से जुड़ा ३D मॉडल मिलता है — सक्रिय न्यूरॉन, अवचेतन हिमशैल, पंचकोश या क्वांटम तरंग।"
      }
    }
  ]
};
