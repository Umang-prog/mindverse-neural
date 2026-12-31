/**
 * Chambers 1–3:
 * 1. Neuroscience & Brain Wiring (Prefrontal Cortex)
 * 2. Psychology, Emotion & Memory (Limbic Vault)
 * 3. Subconscious Mind & Dreams (Deep Subcortex)
 */

export const CHAMBERS_PART_1 = [
  {
    id: "neuroscience",
    order: 1,
    regionName: { en: "Prefrontal Cortex", hi: "प्रीफ्रंटल कॉर्टेक्स (अग्र-मस्तिष्क)" },
    title: { en: "Neuroscience & Living Wiring", hi: "तंत्रिका विज्ञान और जीवंत तार-जाल" },
    shortPin: { en: "Neuroscience", hi: "तंत्रिका विज्ञान" },
    themeColor: "#38f2ff",
    badgeIcon: "⚡",
    essence: {
      en: "How 86 billion electrical cells weave thoughts, movement, and perception.",
      hi: "८६ अरब विद्युत कोशिकाएँ कैसे विचार, स्मृति और अनुभव रचती हैं।"
    },
    objectTitle: {
      en: "3D Multipolar Neuron, Myelin & Synapse",
      hi: "३D न्यूरॉन, माइलिन आवरण और सिनैप्स"
    },
    labControls: [
      { type: "button", action: "fire-ap", label: { en: "⚡ Fire Action Potential", hi: "⚡ तंत्रिका आवेग भेजें" } },
      { type: "range", param: "myelin", min: 0.2, max: 1.6, step: 0.05, default: 1.0, label: { en: "Myelin Insulation Speed", hi: "माइलिन गति" } }
    ],
    connections: [
      { targetId: "psychology", reason: { en: "Synaptic strength creates emotional habits & memory", hi: "सिनैप्स की मजबूती स्मृति और भावना बनाती है" } },
      { targetId: "quantum", reason: { en: "Are neural microtubules purely classical or quantum?", hi: "क्या मस्तिष्क के सूक्ष्म-नलिका तंतु क्वांटम नियम मानते हैं?" } },
      { targetId: "brainwaves", reason: { en: "Millions of synchronized neurons produce EEG rhythms", hi: "लाखों न्यूरॉनों की लय से मस्तिष्क तरंगें बनती हैं" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior science — imagine your brain as a living city of tiny glowing messengers.",
          hi: "पूर्व-ज्ञान: कोई आवश्यकता नहीं — मस्तिष्क को चमकते संदेशवाहकों का शहर समझें।"
        },
        storyAnalogy: {
          en: "Imagine 86 billion fireflies inside your skull holding hands in a dark forest. Whenever you smell mango, solve a puzzle, or smile at a friend, a tiny lightning spark jumps from one firefly (neuron) to the next across microscopic gaps called synapses.",
          hi: "कल्पना करें कि आपके सिर के भीतर ८६ अरब जुगनू एक-दूसरे का हाथ थामे हैं। जब भी आप आम की खुशबू लेते हैं या मुस्कुराते हैं, एक छोटी-सी बिजली की चिंगारी एक जुगनू (न्यूरॉन) से दूसरे तक कूदती है।"
        },
        coreConcept: {
          en: "Your brain weighs ~1.4 kg yet runs on only ~20 watts—less than a dim lightbulb! Every thought is an electrical pulse rushing along a cell's wire (axon) and releasing chemical droplets (neurotransmitters) across a tiny gap (synapse) to wake up the neighbor cell.",
          hi: "आपका मस्तिष्क लगभग १.४ किलोग्राम का है और मात्र २० वॉट ऊर्जा (एक छोटे बल्ब से भी कम) पर चलता है। हर विचार एक विद्युत संकेत है जो न्यूरॉन के तार (एक्सॉन) से दौड़कर अगले न्यूरॉन को रासायनिक संकेत देता है।"
        },
        formulaOrSutra: {
          expr: "1 Neuron × ~7,000 Synapses ≈ 100+ Trillion Connections",
          note: { en: "More connections inside one human brain than stars in the Milky Way galaxy.", hi: "एक मानव मस्तिष्क में आकाशगंगा के तारों से भी अधिक संयोग (कनेक्शन) हैं।" }
        },
        pillars: [
          {
            title: { en: "Dendrites (The Listeners)", hi: "डेंड्राइट्स (सुनने वाली शाखाएँ)" },
            body: { en: "Tree-like branches around the neuron body that catch incoming messages from thousands of neighboring neurons.", hi: "पेड़ की टहनियों जैसी शाखाएँ जो हजारों पड़ोसी न्यूरॉनों से संदेश ग्रहण करती हैं।" }
          },
          {
            title: { en: "Axon & Myelin (The Superhighway)", hi: "एक्सॉन और माइलिन (तेज़ राजमार्ग)" },
            body: { en: "A long cable wrapped in fatty insulation (Myelin) so signals travel up to 120 meters/second instead of leaking out.", hi: "एक लंबा तार जिस पर माइलिन की परत चढ़ी होती है ताकि संकेत १२० मीटर/सेकंड तक तेज़ी से दौड़ सकें।" }
          }
        ],
        glossary: [
          { term: "Neuron (न्यूरॉन)", def: { en: "An electrically excitable brain cell that processes and transmits signals.", hi: "मस्तिष्क की विद्युत-संकेत भेजने वाली मुख्य कोशिका।" } },
          { term: "Synapse (सिनैप्स)", def: { en: "The microscopic ~20 nm junction where one neuron passes chemicals to the next.", hi: "दो न्यूरॉनों के बीच का सूक्ष्म संगम-स्थान जहाँ रासायनिक संदेश कूदते हैं।" } }
        ],
        mananaCheck: {
          q: { en: "Why does Myelin insulation around an axon matter for quick reflexes?", hi: "एक्सॉन के चारों ओर माइलिन की परत त्वरित प्रतिक्रिया के लिए क्यों ज़रूरी है?" },
          options: [
            { en: "It lets the electrical impulse leap from node to node, dramatically boosting speed.", hi: "यह विद्युत संकेत को एक गाँठ से दूसरी पर छलांग लगाने देती है, जिससे गति बहुत बढ़ जाती है।" },
            { en: "It turns off the neuron so it saves electricity forever.", hi: "यह न्यूरॉन को हमेशा के लिए बंद कर देती है।" }
          ],
          answer: 0,
          rationale: { en: "Myelin prevents current leakage and enables saltatory conduction—crucial for fast thought and movement.", hi: "माइलिन विद्युत रिसाव रोकती है और सॉल्टेटरी कंडक्शन द्वारा संकेत की गति कई गुना बढ़ाती है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic idea of positive/negative electric ions (Na+, K+).",
          hi: "पूर्व-अपेक्षा: स्तर १ + धनात्मक/ऋणात्मक आयनों (Na+, K+) की सामान्य समझ।"
        },
        storyAnalogy: {
          en: "Think of a stadium wave: each person sits quietly (-70 mV resting potential) until enough neighbors nudge them past a threshold (-55 mV). Then they stand up all at once (+40 mV spike) and sit back down, passing the wave forward without moving seats.",
          hi: "स्टेडियम में दर्शकों की लहर (Wave) की तरह: हर न्यूरॉन -70 mV पर शांत रहता है; जैसे ही संकेत -55 mV की दहलीज पार करता है, वह +40 mV पर चमक उठता है और लहर आगे बढ़ जाती है।"
        },
        coreConcept: {
          en: "Action potentials obey the All-or-None law: voltage-gated Na+ channels snap open, rushing sodium inward to depolarize the membrane; milliseconds later K+ channels open to repolarize. At the axon terminal, Ca2+ influx fuses synaptic vesicles with the membrane, releasing glutamate (excitatory) or GABA (inhibitory).",
          hi: "एक्शन पोटेंशियल 'पूर्ण या शून्य' नियम का पालन करता है: वोल्टेज-गेटेड Na+ चैनल खुलने से कोशिका धनात्मक होती है, फिर K+ चैनल उसे पुनः संतुलित करते हैं। सिरे पर Ca2+ आयन वेसिकल्स को जोड़कर ग्लूटामेट (उत्तेजक) या GABA (शामक) छोड़ते हैं।"
        },
        formulaOrSutra: {
          expr: "V_rest ≈ -70 mV  →  Threshold (-55 mV)  →  Peak (+40 mV)  →  Refractory Reset",
          note: { en: "All-or-None electrochemical spike cycle (~1–2 ms duration).", hi: "विद्युत-रासायनिक आवेग चक्र (लगभग १–२ मिलीसेकंड)।" }
        },
        pillars: [
          {
            title: { en: "Excitation vs. Inhibition Balance (E/I)", hi: "उत्तेजना और संयम का संतुलन (E/I)" },
            body: { en: "Glutamate accelerates firing while GABA acts as the brakes. Healthy cognition requires ~80% excitatory and ~20% inhibitory precision.", hi: "ग्लूटामेट संकेत बढ़ाता है और GABA ब्रेक लगाता है। स्वस्थ बुद्धि के लिए दोनों का सटीक संतुलन अनिवार्य है।" }
          },
          {
            title: { en: "Neuroplasticity (Hebb's Rule)", hi: "न्यूरोप्लास्टिसिटी (हेब्ब का नियम)" },
            body: { en: "Neurons that fire together wire together: repeated practice physically enlarges dendritic spines and adds receptor channels.", hi: "जो न्यूरॉन साथ चमकते हैं, वे आपस में मजबूत जुड़ जाते हैं — अभ्यास से भौतिक संरचना बदल जाती है।" }
          }
        ],
        glossary: [
          { term: "Action Potential", def: { en: "Rapid 1 ms voltage reversal propagating down an axon.", hi: "एक्सॉन पर दौड़ने वाला १ मिलीसेकंड का तीव्र विद्युत आवेग।" } },
          { term: "Neuroplasticity", def: { en: "The brain's lifelong ability to rewire synaptic connections based on experience.", hi: "अनुभव और अभ्यास से मस्तिष्क के कनेक्शन बदलने की क्षमता।" } }
        ],
        mananaCheck: {
          q: { en: "What happens if GABA (inhibitory) signaling completely fails across the cortex?", hi: "यदि मस्तिष्क में शामक GABA संकेत पूरी तरह बंद हो जाएँ तो क्या होगा?" },
          options: [
            { en: "Runaway synchronized excitation—leading to seizures and signal overload.", hi: "अनियंत्रित उत्तेजना फैल जाएगी, जिससे दौरे (Seizures) और सूचना-अतिभार हो सकता है।" },
            { en: "Thinking becomes 10x clearer and calmer.", hi: "सोच १० गुना शांत और स्पष्ट हो जाएगी।" }
          ],
          answer: 0,
          rationale: { en: "Inhibitory interneurons sculpt signal timing; without GABA brakes, excitation cascades uncontrollably.", hi: "GABA तंत्रिका तंत्र के ब्रेक हैं; इनके बिना अत्यधिक विद्युत उबाल आ जाता है।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + calculus-based circuit intuition (conductance, capacitance).",
          hi: "पूर्व-अपेक्षा: स्तर २ + विद्युत परिपथ (धारिता और चालकता) की समझ।"
        },
        storyAnalogy: {
          en: "A neuron membrane behaves like a leaky biological capacitor hooked to variable ion batteries. Alan Hodgkin and Andrew Huxley won the Nobel Prize by modeling this exact biological circuit as differential equations.",
          hi: "न्यूरॉन की झिल्ली एक जैविक कैपेसिटर की तरह व्यवहार करती है जो आयन-बैटरियों से जुड़ी है। हॉजकिन और हक्सले ने इसी को अवकल समीकरणों (Differential Equations) में ढाला।"
        },
        coreConcept: {
          en: "At graduate depth, the Hodgkin-Huxley model describes membrane voltage dynamics via gating variables (m, h, n), while network neuroscience maps the human connectome as a small-world graph with rich-club hubs (precuneus, thalamus, prefrontal cortex) optimizing wiring cost versus global information integration.",
          hi: "मास्टर स्तर पर हॉजकिन-हक्सले मॉडल m, h, n गेटिंग चरों से झिल्ली विभव का सटीक वर्णन करता है, और नेटवर्क न्यूरोसाइंस मस्तिष्क को 'स्मॉल-वर्ल्ड ग्राफ़' के रूप में देखता है जहाँ प्रीक्यूनियस, थैलेमस और प्रीफ्रंटल कॉर्टेक्स मुख्य हब हैं।"
        },
        formulaOrSutra: {
          expr: "C_m (dV/dt) = I_ext - g_Na m³h(V - E_Na) - g_K n⁴(V - E_K) - g_L(V - E_L)",
          note: { en: "Hodgkin-Huxley membrane equation (1952) governing spike generation.", hi: "हॉजकिन-हक्सले समीकरण — न्यूरॉन के विद्युत स्पंदन का गणितीय आधार।" }
        },
        pillars: [
          {
            title: { en: "Cable Theory & Saltatory Optimization", hi: "केबल सिद्धांत और कंडक्शन अनुकूलन" },
            body: { en: "Myelin raises membrane resistance R_m and lowers capacitance C_m, expanding the length constant λ so current jumps across Nodes of Ranvier.", hi: "माइलिन झिल्ली प्रतिरोध बढ़ाती और धारिता घटाती है, जिससे लेंथ-कॉन्स्टेंट λ बढ़ता है।" }
          },
          {
            title: { en: "Connectome Rich-Club Topology", hi: "कनेक्टोम की 'रिच-क्लब' टोपोलॉजी" },
            body: { en: "High-degree hub nodes exchange dense long-range white-matter bundles, balancing local modular clustering with rapid global broadcast.", hi: "मुख्य हब नोड्स दूरस्थ क्षेत्रों को श्वेत-तंतुओं से जोड़कर स्थानीय और वैश्विक सूचना का समन्वय करते हैं।" }
          }
        ],
        glossary: [
          { term: "Connectome", def: { en: "The complete structural & functional wiring map of neural connections.", hi: "मस्तिष्क के समस्त तंत्रिका-संबंधों का संपूर्ण मानचित्र।" } },
          { term: "Small-World Network", def: { en: "A graph combining tight local clustering with short global path lengths.", hi: "ऐसा नेटवर्क जिसमें स्थानीय समूहों के साथ न्यूनतम वैश्विक दूरी हो।" } }
        ],
        mananaCheck: {
          q: { en: "In the Hodgkin-Huxley equation, what does C_m represent physically?", hi: "हॉजकिन-हक्सले समीकरण में C_m भौतिक रूप से क्या दर्शाता है?" },
          options: [
            { en: "The lipid bilayer's electrical capacitance separating intracellular and extracellular charges.", hi: "लिपिड झिल्ली की विद्युत धारिता जो भीतर और बाहर के आवेशों को अलग रखती है।" },
            { en: "The mass of the skull bone.", hi: "खोपड़ी की हड्डी का द्रव्यमान।" }
          ],
          answer: 0,
          rationale: { en: "The thin (~5 nm) insulating phospholipid bilayer acts as a biological parallel-plate capacitor.", hi: "पतली फॉस्फोलिपिड झिल्ली एक जैविक संधारित्र (कैपेसिटर) की तरह कार्य करती है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + information theory / dynamical systems / computational neuroscience.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + सूचना सिद्धांत और डायनामिकल सिस्टम्स की समझ।"
        },
        storyAnalogy: {
          en: "Modern PhD neuroscience no longer views the brain as a passive camera waiting for pixels. Instead, the cortex is a relentless Bayesian prediction engine constantly hallucinating reality top-down and correcting itself with bottom-up prediction errors.",
          hi: "आधुनिक PhD न्यूरोसाइंस मस्तिष्क को निष्क्रिय कैमरा नहीं मानता—यह एक निरंतर बेजियन भविष्यवाणी इंजन है जो ऊपर से मॉडल बनाता है और नीचे से आने वाली त्रुटियों से उसे सुधारता है।"
        },
        coreConcept: {
          en: "At the PhD frontier, Karl Friston's Free Energy Principle (Active Inference) unifies perception and action as variational minimization of surprise across hierarchical cortical columns (layer II/III superficial pyramidal cells carry precision-weighted prediction errors forward; deep layer V/VI pyramids send predictions backward). Open questions include how dendritic spike computations in single L5 pyramidal neurons rival deep artificial neural networks, and how temporal phase-precession binds distributed cortical assemblies without a central homunculus.",
          hi: "PhD सीमा पर कार्ल फ्रिस्टन का 'फ्री एनर्जी सिद्धांत' प्रत्यक्ष और कर्म को वैरिएशनल सरप्राइज न्यूनतमीकरण में एकीकृत करता है: कॉर्टिकल लेयर II/III त्रुटि-संकेत ऊपर भेजती हैं और लेयर V/VI भविष्यवाणियाँ नीचे लाती हैं। एकल L5 पिरामिडल न्यूरॉन की डेंड्रिटिक गणना और बिना किसी 'केंद्रीय दर्शक' के फेज़-बाइंडिंग आज के जीवंत शोध प्रश्न हैं।"
        },
        formulaOrSutra: {
          expr: "F = D_KL[q(θ) || p(θ)] - E_q[ln p(y|θ)] ≥ -ln p(y)   (Predictive Coding)",
          note: { en: "Variational Free Energy upper bound on sensory surprise; minimized by cortical message passing.", hi: "वैरिएशनल फ्री एनर्जी सीमा — मस्तिष्क द्वारा संवेदी अनिश्चितता को न्यूनतम करने का सिद्धांत।" }
        },
        pillars: [
          {
            title: { en: "Dendritic Coincidence Detection (L5 Pyramids)", hi: "डेंड्रिटिक सह-संयोग संवेदन (L5 पिरामिड्स)" },
            body: { en: "Apical tufts (top-down context) and basal dendrites (bottom-up input) integrate via Ca2+ plateau potentials, linking predictive context to conscious access.", hi: "एपिकल टफ्ट (ऊपरी संदर्भ) और बेसल डेंड्राइट्स (नीचले संकेत) Ca2+ पठार-आवेग द्वारा जुड़ते हैं—जो चेतन पहुँच से संबंधित हैं।" }
          },
          {
            title: { en: "Criticality & Edge-of-Chaos Dynamics", hi: "क्रिटिकैलिटी एवं अराजकता की सीमा" },
            body: { en: "Cortical avalanches follow power-law branching ratios σ ≈ 1.0, maximizing dynamic range, information capacity, and rapid state switching.", hi: "मस्तिष्क गतिविधि σ ≈ 1.0 की क्रांतिक अवस्था पर रहती है, जहाँ सूचना क्षमता और संवेदनशीलता अधिकतम होती है।" }
          }
        ],
        glossary: [
          { term: "Markov Blanket", def: { en: "Statistical boundary (sensory & active states) separating an organism's internal states from external reality.", hi: "सांख्यिकीय सीमा जो किसी तंत्र की आंतरिक अवस्था को बाह्य जगत से पृथक करती है।" } },
          { term: "Neural Criticality", def: { en: "Phase-transition regime between order and chaos yielding optimal computation.", hi: "व्यवस्था और अराजकता के बीच की वह सीमा जहाँ मस्तिष्क की गणना-शक्ति सर्वोच्च होती है।" } }
        ],
        mananaCheck: {
          q: { en: "In hierarchical Predictive Coding, what travels bottom-up from sensory cortex to higher areas?", hi: "पदानुक्रमित प्रिडिक्टिव कोडिंग में संवेदी कॉर्टेक्स से उच्च क्षेत्रों की ओर ऊपर क्या जाता है?" },
          options: [
            { en: "Precision-weighted prediction errors (the mismatch between expectation and sensory data).", hi: "त्रुटि-संकेत (अपेक्षा और वास्तविक संवेदन के बीच का अंतर)।" },
            { en: "Uncompressed raw video files.", hi: "असंपीड़ित कच्ची छवियाँ।" }
          ],
          answer: 0,
          rationale: { en: "Sending only prediction errors dramatically compresses bandwidth, matching the brain's 20W energy budget.", hi: "केवल अंतर (त्रुटि) भेजने से ऊर्जा की भारी बचत होती है और दक्षता बढ़ती है।" }
        }
      }
    }
  },

  {
    id: "psychology",
    order: 2,
    regionName: { en: "Limbic Vault", hi: "लिम्बिक कक्ष (भावना एवं स्मृति)" },
    title: { en: "Psychology, Emotion & Memory", hi: "मनोविज्ञान, भावना और स्मृति" },
    shortPin: { en: "Psychology", hi: "मनोविज्ञान" },
    themeColor: "#ff8f5a",
    badgeIcon: "🔥",
    essence: {
      en: "Why we feel before we think, how memories crystallize, and why biases fool us.",
      hi: "हम सोचने से पहले क्यों महसूस करते हैं, यादें कैसे बनती हैं और मानसिक भ्रम कैसे होते हैं।"
    },
    objectTitle: {
      en: "3D Hippocampus, Amygdala & Memory Engrams",
      hi: "३D हिप्पोकैम्पस, एमिग्डाला और स्मृति कण"
    },
    labControls: [
      { type: "range", param: "arousal", min: 0.05, max: 1.0, step: 0.05, default: 0.28, label: { en: "Amygdala Emotional Arousal", hi: "एमिग्डाला उत्तेजना स्तर" } }
    ],
    connections: [
      { targetId: "neuroscience", reason: { en: "LTP strengthens synapses inside the hippocampus", hi: "LTP हिप्पोकैम्पस के सिनैप्स को मजबूत करता है" } },
      { targetId: "subconscious", reason: { en: "Emotional conditioning writes automatic subconscious habits", hi: "भावनात्मक अनुभव अवचेतन आदतों का निर्माण करते हैं" } },
      { targetId: "mann", reason: { en: "Cognitive bias & emotion mirror Chitta-Vrittis", hi: "संज्ञानात्मक पूर्वाग्रह चित्त-वृत्तियों से मेल खाते हैं" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior psychology — just notice how your own feelings & memories work daily.",
          hi: "पूर्व-ज्ञान: कुछ नहीं — केवल अपने दैनिक अनुभव और भावनाओं को देखें।"
        },
        storyAnalogy: {
          en: "Inside your brain sit two fast teammates: a tiny almond-shaped alarm bell (Amygdala) that shouts 'Danger!' or 'Exciting!' in a split second, and a wise librarian shaped like a seahorse (Hippocampus) that turns today's experiences into lifelong memories while you sleep.",
          hi: "मस्तिष्क में दो साथी हैं: बादाम के आकार की एक अलार्म घंटी (एमिग्डाला) जो तुरंत खतरा या उत्साह पहचानती है, और समुद्री घोड़े के आकार का एक पुस्तकालयाध्यक्ष (हिप्पोकैम्पस) जो नींद में आपकी यादें सहेजता है।"
        },
        coreConcept: {
          en: "Emotions are not enemies of intelligence—they are survival compasses evolved over millions of years. Meanwhile, memory is not a video recorder; every time you recall a memory, your brain gently re-edits it with your present mood!",
          hi: "भावनाएँ बुद्धि की शत्रु नहीं, बल्कि करोड़ों वर्षों में विकसित जीवन-दिशासूचक हैं। और स्मृति कोई वीडियो कैमरा नहीं—हर बार याद करने पर मस्तिष्क उसे वर्तमान भाव के अनुसार थोड़ा नया रंग देता है।"
        },
        formulaOrSutra: {
          expr: "Emotion (Fast Alarm) + Memory (Context) + Attention = Human Behavior",
          note: { en: "Why intense emotional moments are remembered far more vividly than ordinary days.", hi: "तीव्र भावनात्मक क्षण सामान्य दिनों की तुलना में अधिक स्पष्ट क्यों याद रहते हैं।" }
        },
        pillars: [
          {
            title: { en: "Short-Term vs. Long-Term Memory", hi: "अल्पकालिक बनाम दीर्घकालिक स्मृति" },
            body: { en: "Working memory holds a phone number for 15 seconds; sleep & repetition move it into permanent cortical storage.", hi: "कार्यकारी स्मृति कुछ सेकंड के लिए नंबर रोकती है; नींद और दोहराव उसे स्थायी भंडार में ले जाते हैं।" }
          },
          {
            title: { en: "The Two-Speed Mind", hi: "दो गतियों वाला मन" },
            body: { en: "Fast thinking reacts instinctively; slow thinking checks math, empathy, and long-term consequences.", hi: "तेज़ सोच तुरंत प्रतिक्रिया देती है; धीमी सोच तर्क, धैर्य और परिणाम तौलती है।" }
          }
        ],
        glossary: [
          { term: "Amygdala (एमिग्डाला)", def: { en: "Almond-shaped threat & emotional salience detector deep inside each temporal lobe.", hi: "भय, खतरा और तीव्र भावना पहचानने वाला मस्तिष्क केंद्र।" } },
          { term: "Hippocampus (हिप्पोकैम्पस)", def: { en: "Curved memory hub essential for forming new facts and spatial maps.", hi: "नई स्मृतियों और दिशा-ज्ञान को सहेजने वाला केंद्र।" } }
        ],
        mananaCheck: {
          q: { en: "What happens every time you recall an old childhood memory?", hi: "जब भी आप बचपन की कोई पुरानी याद दोहराते हैं तो क्या होता है?" },
          options: [
            { en: "It enters a labile state and gets reconsolidated—slightly shaped by your present context.", hi: "वह पुनः सक्रिय होकर वर्तमान समझ के साथ थोड़ी संशोधित हो जाती है।" },
            { en: "It plays identically pixel-for-pixel like a locked DVD.", hi: "वह किसी लॉक की गई DVD की तरह अक्षरशः वैसी ही चलती है।" }
          ],
          answer: 0,
          rationale: { en: "Memory is reconstructive, not photographic—a cornerstone discovery of modern cognitive psychology.", hi: "स्मृति पुनर्निर्माणात्मक (Reconstructive) है, फोटोग्राफिक नहीं।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + curiosity about behavioral experiments and brain circuits.",
          hi: "पूर्व-अपेक्षा: स्तर १ + व्यवहारिक प्रयोगों और मस्तिष्क सर्किट की जिज्ञासा।"
        },
        storyAnalogy: {
          en: "Daniel Kahneman showed our minds use System 1 (fast, effortless intuition) and System 2 (slow, effortful logic). Try reading the word 'RED' printed in bright blue ink—your fast brain trips over the conflict!",
          hi: "डेनियल काह्नमैन के अनुसार मन में दो प्रणालियाँ हैं: सिस्टम-१ (तेज़ सहज ज्ञान) और सिस्टम-२ (धीमा तर्क)। यदि 'लाल' शब्द नीली स्याही में लिखा हो तो तेज़ मन तुरंत उलझ जाता है!"
        },
        coreConcept: {
          en: "Cognitive psychology reveals predictable mental shortcuts (heuristics) like Confirmation Bias and Loss Aversion. At the cellular level, Long-Term Potentiation (LTP) wires memories via NMDA glutamate receptors acting as molecular coincidence detectors, while high chronic cortisol impairs hippocampal encoding while hypertrophying the amygdala.",
          hi: "संज्ञानात्मक मनोविज्ञान पुष्टि पूर्वाग्रह (Confirmation Bias) और हानि-विमुखता जैसे शॉर्टकट उजागर करता है। कोशिकीय स्तर पर NMDA रिसेप्टर्स द्वारा LTP स्मृति को पक्का करता है, जबकि अत्यधिक तनाव (कॉर्टिसोल) हिप्पोकैम्पस को कमजोर और एमिग्डाला को अति-सक्रिय कर देता है।"
        },
        formulaOrSutra: {
          expr: "System 1 (Fast Heuristic) ↔ Prefrontal Executive Control (System 2)",
          note: { en: "Dual-Process Theory + Yerkes-Dodson Inverted-U Arousal Curve.", hi: "द्वि-प्रक्रिया सिद्धांत और यर्क्स-डॉडसन उत्तेजना वक्र।" }
        },
        pillars: [
          {
            title: { en: "Stroop Interference & Cognitive Control", hi: "स्ट्रूप व्यवधान और संज्ञानात्मक नियंत्रण" },
            body: { en: "The anterior cingulate cortex (ACC) detects conflict between automatic reading and deliberate color naming.", hi: "ACC स्वचालित पढ़ने और सचेत रंग पहचानने के बीच के द्वंद्व को पकड़ता है।" }
          },
          {
            title: { en: "Classical & Operant Conditioning", hi: "पावलॉव और स्किनर अनुबंधन" },
            body: { en: "Dopamine prediction-error signals in the ventral striatum encode whether an outcome was better or worse than expected.", hi: "डोपामाइन संकेत यह मापते हैं कि परिणाम अपेक्षा से बेहतर था या कमज़ोर।" }
          }
        ],
        glossary: [
          { term: "LTP (Long-Term Potentiation)", def: { en: "Persistent strengthening of synapses based on recent patterns of co-activation.", hi: "बार-बार सक्रिय होने से सिनैप्स का दीर्घकालिक सशक्तिकरण।" } },
          { term: "Confirmation Bias", def: { en: "Tendency to search for and remember evidence that confirms existing beliefs.", hi: "केवल अपनी पहले से बनी धारणा को सही ठहराने वाले प्रमाण देखने की प्रवृत्ति।" } }
        ],
        mananaCheck: {
          q: { en: "What triggers dopamine release in reward learning?", hi: "रिवॉर्ड लर्निंग में डोपामाइन मुख्यतः किस बात पर उत्सर्जित होता है?" },
          options: [
            { en: "Reward Prediction Error—getting an outcome better than expected.", hi: "अपेक्षा से बेहतर परिणाम मिलने पर (Reward Prediction Error)।" },
            { en: "Only after eating sweet food.", hi: "केवल मीठा भोजन खाने के बाद।" }
          ],
          answer: 0,
          rationale: { en: "Schultz's classic studies proved dopamine neurons encode prediction error δ = R - V(s), driving reinforcement learning.", hi: "शुल्ट्ज़ के शोध से सिद्ध हुआ कि डोपामाइन अपेक्षा-त्रुटि को कोड करता है।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + familiarity with statistical decision models or reinforcement learning.",
          hi: "पूर्व-अपेक्षा: स्तर २ + सांख्यिकीय निर्णय मॉडल या रीइन्फोर्समेंट लर्निंग की समझ।"
        },
        storyAnalogy: {
          en: "In Lisa Feldman Barrett's Theory of Constructed Emotion, your brain does not merely 'find' sadness or fear waiting inside an almond-shaped switch—it constructs the emotion out of interoception, past concepts, and context.",
          hi: "लिसा फेल्डमैन बैरेट के सिद्धांत के अनुसार मस्तिष्क भावनाओं को किसी स्विच से 'खोजता' नहीं, बल्कि आंतरिक शरीर-संकेतों (Interoception) और पिछले अनुभवों से उनका निर्माण करता है।"
        },
        coreConcept: {
          en: "At the graduate level, cognitive architectures model memory via Complementary Learning Systems (CLS): fast episodic pattern separation in the dentate gyrus/CA3 (avoiding catastrophic interference) paired with slow interleaved neocortical consolidation during slow-wave sleep spindles and sharp-wave ripples. Affect is modeled along valence–arousal manifolds coupled to insular interoceptive predictions.",
          hi: "मास्टर स्तर पर स्मृति को 'पूरक अधिगम प्रणाली' (CLS) से समझा जाता है: डेंटेट गाइरस/CA3 में तीव्र पैटर्न-पृथक्करण और धीमी तरंगों वाली नींद में शार्प-वेव रिपल्स द्वारा नियोकोर्टिकल समेकन। भावना को आंतरिक शारीरिक संकेतों के पूर्वानुमान से जोड़ा जाता है।"
        },
        formulaOrSutra: {
          expr: "δ_t = r_t + γ V(s_{t+1}) - V(s_t)   |   w_new = w_old + α · δ_t · ∇V",
          note: { en: "Temporal-Difference Reward Prediction Error implemented by midbrain dopaminergic projections.", hi: "टेम्पोरल-डिफरेंस त्रुटि समीकरण — मस्तिष्क में सीखने की गणितीय प्रक्रिया।" }
        },
        pillars: [
          {
            title: { en: "Pattern Separation vs. Pattern Completion", hi: "पैटर्न पृथक्करण बनाम पैटर्न पूर्णता" },
            body: { en: "Dentate gyrus orthogonalizes similar episodes so yesterday's lunch doesn't overwrite today's; CA3 recurrent collaterals reconstruct full memories from partial cues.", hi: "डेंटेट गाइरस समान यादों को अलग रखता है, जबकि CA3 आंशिक संकेत से पूरी स्मृति को पुनः रचता है।" }
          },
          {
            title: { en: "Prospect Theory & Bounded Rationality", hi: "प्रॉस्पेक्ट सिद्धांत और सीमित तार्किकता" },
            body: { en: "Value functions are concave for gains, steeper and convex for losses (λ ≈ 2.25), explaining irrational risk-seeking under loss.", hi: "लाभ की तुलना में हानि का मानसिक भार ~2.25 गुना अधिक होता है।" }
          }
        ],
        glossary: [
          { term: "Sharp-Wave Ripples", def: { en: "150–250 Hz hippocampal bursts during sleep that replay waking experiences to cortex.", hi: "नींद के दौरान हिप्पोकैम्पस की वे तीव्र तरंगें जो दिन के अनुभवों को स्थायी स्मृति में बदलती हैं।" } },
          { term: "Interoception", def: { en: "Brain's continuous sensing of internal visceral states (heartbeat, breath, gut).", hi: "हृदय, श्वास और आंतरिक अंगों की स्थिति का मस्तिष्क द्वारा सूक्ष्म बोध।" } }
        ],
        mananaCheck: {
          q: { en: "Why does the brain need two separate memory systems (Hippocampus + Neocortex)?", hi: "मस्तिष्क को दो अलग स्मृति तंत्रों (हिप्पोकैम्पस + नियोकॉर्टेक्स) की आवश्यकता क्यों है?" },
          options: [
            { en: "To store rapid unique episodes without overwriting older structured statistical knowledge.", hi: "ताकि नई घटनाएँ तुरंत सहेजी जा सकें और पुराना व्यवस्थित ज्ञान नष्ट न हो।" },
            { en: "Because one hemisphere only stores numbers and the other only songs.", hi: "क्योंकि एक भाग केवल संख्या और दूसरा केवल संगीत सहेजता है।" }
          ],
          answer: 0,
          rationale: { en: "Complementary Learning Systems prevent catastrophic forgetting in neural networks.", hi: "पूरक प्रणाली पुरानी सीखी हुई संरचना को मिटने (Catastrophic Forgetting) से बचाती है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + computational psychiatry, engram optogenetics, and cognitive neuroscience.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + कम्प्यूटेशनल साइकियाट्री और एनग्राम न्यूरोबायोलॉजी।"
        },
        storyAnalogy: {
          en: "In Tonegawa's optogenetic labs, neuroscientists shone blue laser light onto specific tagged hippocampal neurons in a mouse—and instantly reactivated a forgotten memory on command. Memory is not a ghost; it is a physically addressable engram ensemble.",
          hi: "टोनेगावा की प्रयोगशाला में वैज्ञानिकों ने नीली लेज़र रोशनी डालकर चूहे के विशिष्ट चिह्नित न्यूरॉनों को सक्रिय किया—और एक भूली हुई याद तुरंत जीवंत हो उठी। स्मृति भौतिक 'एनग्राम' समूह में बसती है।"
        },
        coreConcept: {
          en: "At the PhD frontier, memory engrams are studied as sparse CREB-biased cell assemblies stabilized by perineuronal nets and epigenetic chromatin remodeling, while Computational Psychiatry models depression, trauma, and psychosis as aberrant precision-weighting in hierarchical Bayesian inference (over-weighted negative priors or under-weighted sensory evidence). Meanwhile, cross-cultural contemplative psychology integrates mindfulness-based decentering (reducing self-referential DMN coupling) with predictive-processing models of suffering.",
          hi: "PhD स्तर पर स्मृति को CREB-सक्रियित एनग्राम समूहों व एपिजेनेटिक क्रोमैटिन बदलावों के रूप में देखा जाता है। कम्प्यूटेशनल साइकियाट्री अवसाद और ट्रॉमा को बेजियन हाइरार्की में 'प्रायर्स' की गलत प्रिसिजन-वेटिंग मानती है—जिसे भारतीय ध्यान परंपरा के 'साक्षी-विच्छेदन' (Decentering) से जोड़ा जा रहा है।"
        },
        formulaOrSutra: {
          expr: "μ_post = μ_prior + (π_sensory / (π_prior + π_sensory)) · (y - μ_prior)",
          note: { en: "Precision-weighted Bayesian belief update; aberrant π_prior/π_sensory drives psychopathology.", hi: "प्रिसिजन-वेटेड बेजियन समीकरण — मानसिक विकारों और ध्यान-उपचार का गणितीय आधार।" }
        },
        pillars: [
          {
            title: { en: "Engram Allocation & Silent Synapses", hi: "एनग्राम आवंटन और साइलेंट सिनैप्स" },
            body: { en: "Neurons with higher intrinsic excitability at encoding win competition to host an engram; retrieval requires structural spine maturation.", hi: "अधिक उत्तेजित न्यूरॉन प्रतिस्पर्धा जीतकर स्मृति-एनग्राम बनते हैं।" }
          },
          {
            title: { en: "Memory Reconsolidation & Trauma Extinction", hi: "स्मृति पुनर्स्थापन एवं आघात-मुक्ति" },
            body: { en: "Reactivating a trauma engram opens a ~6-hour protein-synthesis window where safe prediction errors can permanently update emotional valence.", hi: "पुरानी दर्दनाक याद को सुरक्षित संदर्भ में पुनः सक्रिय करने पर उसका भावनात्मक भार बदला जा सकता है।" }
          }
        ],
        glossary: [
          { term: "Engram (स्मृति-एनग्राम)", def: { en: "Physical biochemical & structural trace encoding a specific memory across a cell ensemble.", hi: "किसी विशिष्ट स्मृति को धारण करने वाला भौतिक कोशिकीय समूह।" } },
          { term: "Precision Weighting", def: { en: "Confidence/inverse-variance assigned to sensory data versus internal priors.", hi: "संवेदी आंकड़ों बनाम आंतरिक धारणा को दिया गया विश्वास-भार।" } }
        ],
        mananaCheck: {
          q: { en: "How does Computational Psychiatry explain persistent rigid rumination in depression?", hi: "कम्प्यूटेशनल साइकियाट्री अवसाद में बार-बार आने वाले नकारात्मक विचारों को कैसे समझाती है?" },
          options: [
            { en: "Excessively high precision weighting on negative prior beliefs that resists updating by positive sensory evidence.", hi: "नकारात्मक पूर्व-धारणाओं पर अत्यधिक 'प्रिसिजन भार', जो सकारात्मक प्रमाणों से भी नहीं बदलता।" },
            { en: "Complete disappearance of all synaptic glutamate.", hi: "सारे ग्लूटामेट का पूर्णतः समाप्त हो जाना।" }
          ],
          answer: 0,
          rationale: { en: "When negative internal priors carry hyper-precision, prediction errors cannot revise the gloomy world-model.", hi: "अति-सशक्त नकारात्मक पूर्वधारणा नए अनुभवों से भी सुधार नहीं होने देती।" }
        }
      }
    }
  },

  {
    id: "subconscious",
    order: 3,
    regionName: { en: "Deep Subcortex & REM Circuits", hi: "गहन अवचेतन और स्वप्न तंत्र" },
    title: { en: "Subconscious Mind, Habits & Dreams", hi: "अवचेतन मन, संस्कार और स्वप्न" },
    shortPin: { en: "Subconscious", hi: "अवचेतन मन" },
    themeColor: "#5c7cff",
    badgeIcon: "🌊",
    essence: {
      en: "The hidden 95% running your breathing, intuition, habits, and nocturnal dream worlds.",
      hi: "वह छिपा हुआ ९५% हिस्सा जो श्वास, आदतों, अंतर्ज्ञान और स्वप्न-जगत को चलाता है।"
    },
    objectTitle: {
      en: "3D Cortical-to-Subcortex Depth Section",
      hi: "३D सचेत-अवचेतन मस्तिष्क अनुभाग"
    },
    labControls: [
      { type: "button", action: "toggle-dive", label: { en: "🌊 Dive Underwater (Inspect 95%)", hi: "🌊 जल के नीचे झाँकें (९५% अवचेतन)" } }
    ],
    connections: [
      { targetId: "psychology", reason: { en: "Emotional conditioning settles into automatic basal ganglia loops", hi: "भावनात्मक अनुभव बेसल गैंग्लिया में आदत बन जाते हैं" } },
      { targetId: "mann", reason: { en: "Vasanas & Sanskaras live in Chitta—the Vedic subconscious", hi: "वासनाएँ और संस्कार चित्त (वैदिक अवचेतन) में रहते हैं" } },
      { targetId: "upanishads", reason: { en: "Mandukya maps Swapna (dream) & Sushupti (deep sleep)", hi: "माण्डूक्य उपनिषद स्वप्न और सुषुप्ति का विश्लेषण करता है" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior knowledge — think about riding a bicycle or blinking without trying.",
          hi: "पूर्व-ज्ञान: कुछ नहीं — सोचें कि आप बिना सोचे साइकिल कैसे चलाते हैं।"
        },
        storyAnalogy: {
          en: "Imagine an iceberg floating in the ocean. Only the small glowing tip above water (5%) is your conscious thinking mind ('What should I eat?'). Beneath the waves lies a giant hidden mountain (95%)—your subconscious—which keeps your heart beating, remembers how to walk, speaks your mother tongue effortlessly, and paints entire movie-like dreams while you sleep!",
          hi: "समुद्र में तैरते एक हिमशैल की कल्पना करें। पानी के ऊपर दिखने वाली छोटी नोक (५%) आपका सचेत मन है। पानी के नीचे छिपा विशाल पर्वत (९५%) आपका अवचेतन है—जो हृदय धड़काता है, बिना सोचे साइकिल चलवाता है और रात में पूरे स्वप्न रचता है!"
        },
        coreConcept: {
          en: "Your conscious mind handles ~40–50 bits of information per second, while your subconscious handles millions of bits silently in the background. Habits you repeat often sink from the conscious tip into the deep subconscious autopilot.",
          hi: "सचेत मन एक समय में कुछ ही बातों पर ध्यान दे सकता है, जबकि अवचेतन मन पृष्ठभूमि में लाखों संकेतों को संभालता है। बार-बार दोहराई गई आदतें सचेत से निकलकर अवचेतन ऑटोपायलट में चली जाती हैं।"
        },
        formulaOrSutra: {
          expr: "Conscious Tip (~5%)  ≪  Subconscious Engine (~95%): Habits + Autonomic + Dreams",
          note: { en: "Consciousness chooses the destination; the subconscious drives the vehicle.", hi: "सचेत मन दिशा चुनता है; अवचेतन मन वाहन चलाता है।" }
        },
        pillars: [
          {
            title: { en: "Autopilot Mastery (Procedural Memory)", hi: "स्वचालित दक्षता (प्रक्रियात्मक स्मृति)" },
            body: { en: "Once you learn typing or cricket shots, the basal ganglia & cerebellum execute them faster than conscious thought.", hi: "एक बार सीखने के बाद बेसल गैंग्लिया बिना सचेत प्रयास के तेज़ी से काम करवाता है।" }
          },
          {
            title: { en: "Why Do We Dream?", hi: "हम सपने क्यों देखते हैं?" },
            body: { en: "During REM sleep your brain replays fears, wishes, and daytime lessons in vivid stories to detoxify emotions and strengthen insight.", hi: "REM नींद में मस्तिष्क दिन के अनुभवों और भावनाओं को मिलाकर कहानियों के रूप में संतुलित करता है।" }
          }
        ],
        glossary: [
          { term: "Subconscious (अवचेतन)", def: { en: "Mental processes running smoothly below direct conscious spotlight yet shaping thoughts and habits.", hi: "वे मानसिक प्रक्रियाएँ जो सीधे ध्यान के नीचे चलकर हमारे व्यवहार को दिशा देती हैं।" } },
          { term: "REM Sleep", def: { en: "Rapid Eye Movement sleep stage where vivid dreaming and emotional sorting occur.", hi: "निद्रा की वह अवस्था जहाँ आँखें तेज़ी से हिलती हैं और जीवंत सपने आते हैं।" } }
        ],
        mananaCheck: {
          q: { en: "Why can you walk and talk at the same time without thinking about every muscle?", hi: "आप हर मांसपेशी पर ध्यान दिए बिना एक साथ चल और बोल कैसे सकते हैं?" },
          options: [
            { en: "Procedural motor programs run automatically in subconscious subcortical circuits.", hi: "क्योंकि चलने के मोटर प्रोग्राम अवचेतन उप-कॉर्टिकल परिपथों में स्वचालित चलते हैं।" },
            { en: "Your feet have separate conscious brains.", hi: "आपके पैरों में अलग सचेत मस्तिष्क होता है।" }
          ],
          answer: 0,
          rationale: { en: "Automating routines frees the prefrontal cortex to focus on conversation and creativity.", hi: "स्वचालित होने से प्रीफ्रंटल कॉर्टेक्स बातचीत और रचनात्मकता के लिए मुक्त रहता है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic idea of brain anatomy (basal ganglia, brainstem) & sleep stages.",
          hi: "पूर्व-अपेक्षा: स्तर १ + बेसल गैंग्लिया व निद्रा चरणों की सामान्य समझ।"
        },
        storyAnalogy: {
          en: "In Benjamin Libet's famous experiment, a rising electrical readiness potential in the brain appeared ~350 milliseconds BEFORE participants consciously felt the urge to flick their wrist—sparking decades of debate on subconscious preparation.",
          hi: "बेंजामिन लिबेट के प्रसिद्ध प्रयोग में व्यक्ति को हाथ हिलाने का सचेत निर्णय महसूस होने से लगभग ३५० मिलीसेकंड पहले ही मस्तिष्क में 'रेडीनेस पोटेंशियल' दिख गया!"
        },
        coreConcept: {
          en: "Modern cognitive science separates the 'cognitive unconscious' (implicit priming, subliminal perception, blindsight) from Freud's dynamic unconscious and Yoga's Vāsanās. Basal ganglia Cue–Routine–Reward loops automate habits, while during REM sleep the pons activates visual cortex while prefrontal executive control goes offline—creating bizarre dream logic.",
          hi: "आधुनिक विज्ञान 'संज्ञानात्मक अचेतन' (इम्प्लिसिट प्राइमिंग, ब्लाइंडसाइट) को फ्रायड के गतिशील अचेतन और योग की 'वासनाओं' से अलग करके परखता है। बेसल गैंग्लिया 'संकेत-क्रिया-पुरस्कार' चक्र चलाता है, और REM नींद में प्रीफ्रंटल नियंत्रण शिथिल होने से अनोखे स्वप्न बुनते हैं।"
        },
        formulaOrSutra: {
          expr: "Habit Loop = Cue (Trigger) → Basal Ganglia Routine → Dopamine Reward",
          note: { en: "Subcortical habit chunking frees cortical working memory.", hi: "आदत-चक्र कॉर्टेक्स की ऊर्जा बचाकर व्यवहार को स्वचालित बनाता है।" }
        },
        pillars: [
          {
            title: { en: "Blindsight & Implicit Priming", hi: "ब्लाइंडसाइट और अवचेतन प्राइमिंग" },
            body: { en: "Patients with V1 damage report total blindness yet can accurately dodge obstacles—proving visual pathways operate below conscious awareness.", hi: "प्राथमिक दृश्य क्षेत्र क्षतिग्रस्त होने पर भी व्यक्ति अचेतन पथों से बाधाओं को भाँप सकता है।" }
          },
          {
            title: { en: "REM Atonia & Threat Simulation", hi: "REM निष्क्रियता और स्वप्न-पूर्वाभ्यास" },
            body: { en: "Brainstem glycine/GABA inhibits spinal motor neurons during REM so you don't act out dreams physically.", hi: "REM नींद में मस्तिष्क-स्तंभ शरीर की मांसपेशियों को शांत कर देता है ताकि आप सपनों में चलने न लगें।" }
          }
        ],
        glossary: [
          { term: "Blindsight", def: { en: "Ability to respond to visual stimuli without conscious visual awareness.", hi: "सचेत रूप से देखे बिना दृश्य संकेतों पर सटीक प्रतिक्रिया देने की क्षमता।" } },
          { term: "Basal Ganglia", def: { en: "Deep subcortical nuclei governing habit formation and motor selection.", hi: "आदतों और गति-चयन को नियंत्रित करने वाला गहन मस्तिष्क केंद्र।" } }
        ],
        mananaCheck: {
          q: { en: "Why don't humans physically jump out of bed acting out every dream during REM sleep?", hi: "REM नींद में गहरे स्वप्न देखते समय हमारा शरीर बिस्तर से कूद क्यों नहीं पड़ता?" },
          options: [
            { en: "Brainstem circuits actively paralyze voluntary skeletal muscles (REM atonia) while keeping eyes and diaphragm free.", hi: "मस्तिष्क-स्तंभ स्वप्न के समय स्वैच्छिक मांसपेशियों को अस्थायी रूप से स्थिर (REM atonia) कर देता है।" },
            { en: "Because muscles lose all blood supply at night.", hi: "क्योंकि रात में मांसपेशियों में रक्त संचार रुक जाता है।" }
          ],
          answer: 0,
          rationale: { en: "Pons-mediated descending inhibition protects the sleeper during vivid motor-cortex dream activation.", hi: "पॉन्स द्वारा भेजे गए अवरोधक संकेत नींद में शरीर की रक्षा करते हैं।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + familiarity with Jungian archetypes, Yoga Sutras (Sanskaras), or sleep EEG.",
          hi: "पूर्व-अपेक्षा: स्तर २ + युंग के आर्किटाइप्स, योगसूत्र (संस्कार) या स्लीप EEG की समझ।"
        },
        storyAnalogy: {
          en: "Both Carl Jung and Patanjali noticed that beneath personal memories lies a deep ocean of inherited patterns: Jung called it the Collective Unconscious (archetypes); Patanjali called it Karmashaya & Vasana—deep latent grooves carved by repeated experience.",
          hi: "कार्ल युंग और महर्षि पतंजलि दोनों ने देखा कि व्यक्तिगत स्मृतियों के नीचे एक गहरा सागर है: युंग ने इसे 'सामूहिक अचेतन' कहा और पतंजलि ने 'कर्माशय व संस्कार'—बार-बार दोहराए गए अनुभवों के गहरे खाँचे।"
        },
        coreConcept: {
          en: "At Master depth, subconscious cognition bridges Bayesian generative priors, Jungian individuation, and Patanjali's Sanskara–Vritti cycle: every mental wave (Vritti) deposits a subtle trace (Sanskara), which later germinates into new thoughts and urges without conscious consent. Lucid dreaming (gamma reactivation in dorsolateral PFC during REM) proves hybrid conscious-subconscious states are neurobiologically real.",
          hi: "मास्टर स्तर पर अवचेतन मन बेजियन प्रायर्स, युंग के सामूहिक अचेतन और पतंजलि के 'संस्कार-वृत्ति चक्र' को जोड़ता है: हर वृत्ति एक संस्कार छोड़ती है और हर संस्कार नई वृत्ति को जन्म देता है। ल्यूसिड ड्रीमिंग (REM के साथ DLPFC में ४० Hz गामा सक्रियता) सचेत और अवचेतन के संकर अवस्था को सिद्ध करती है।"
        },
        formulaOrSutra: {
          expr: "Vṛtti (Thought Wave) ⇄ Saṃskāra (Latent Trace)  |  Lucid REM = REM + DLPFC γ (40 Hz)",
          note: { en: "Yoga Sutra 1.5–1.50 feedback loop vs. hybrid prefrontal-REM neurophysiology.", hi: "योगसूत्र का वृत्ति-संस्कार चक्र तथा ल्यूसिड स्वप्न का तंत्रिका-विज्ञान।" }
        },
        pillars: [
          {
            title: { en: "Lucid Dreaming & Hybrid Consciousness", hi: "ल्यूसिड ड्रीमिंग (सचेत स्वप्न)" },
            body: { en: "fMRI & EEG studies show 40 Hz frontotemporal gamma bursts allow dreamers to realize 'this is a dream' inside REM.", hi: "४० Hz गामा सक्रियता से व्यक्ति स्वप्न के भीतर ही जागृत बोध प्राप्त कर लेता है।" }
          },
          {
            title: { en: "Jung's Shadow & Integration", hi: "युंग की 'शैडो' और एकीकरण" },
            body: { en: "Repressed impulses don't vanish—they project onto others until brought into conscious witness awareness.", hi: "दबी हुई प्रवृत्तियाँ नष्ट नहीं होतीं, बल्कि सचेत स्वीकार तक बाहर प्रक्षेपित होती रहती हैं।" }
          }
        ],
        glossary: [
          { term: "Saṃskāra (संस्कार)", def: { en: "Subconscious latent impression left by action/thought that biases future behavior.", hi: "पूर्व अनुभव या कर्म द्वारा चित्त में छोड़ा गया सूक्ष्म अवचेतन चिह्न।" } },
          { term: "Lucid Dream", def: { en: "Dream state in which prefrontal metacognition activates inside REM sleep.", hi: "ऐसा स्वप्न जिसमें व्यक्ति जानता है कि वह स्वप्न देख रहा है।" } }
        ],
        mananaCheck: {
          q: { en: "What distinguishes Lucid REM sleep from ordinary dreaming on an EEG?", hi: "EEG पर सामान्य स्वप्न और ल्यूसिड (सचेत) स्वप्न में मुख्य अंतर क्या दिखता है?" },
          options: [
            { en: "Reactivation of 40 Hz gamma rhythms and dorsolateral prefrontal cortex (metacognition).", hi: "डॉर्सोलैटरल प्रीफ्रंटल कॉर्टेक्स में ४० Hz गामा तरंगों का पुनः सक्रिय होना।" },
            { en: "Complete flatline brain activity.", hi: "मस्तिष्क गतिविधि का पूरी तरह शून्य हो जाना।" }
          ],
          answer: 0,
          rationale: { en: "Voss et al. demonstrated frontolateral gamma restoration marks self-reflective awareness inside REM.", hi: "फ्रंटोलैटरल गामा पुनर्सक्रियता स्वप्न में आत्म-बोध का प्रमाण है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + computational generative modeling & Upanishadic / Yogacara epistemology.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + जनरेटिव मॉडलिंग एवं योगाचार / उपनिषद तत्व-मीमांसा।"
        },
        storyAnalogy: {
          en: "Allan Hobson's Protoconsciousness theory proposes that REM dreaming isn't random noise—it is a nocturnal virtual reality simulator pre-training our generative model before waking challenges arrive. Remarkably, Yogacara Buddhism's Alaya-Vijnana described this exact subconscious seed-matrix 1,600 years earlier.",
          hi: "एलन हॉब्सन का प्रोटोकॉन्शियसनेस सिद्धांत मानता है कि REM स्वप्न जागने से पहले मस्तिष्क के वर्चुअल-रियलिटी सिमुलेटर की तरह मॉडल को प्रशिक्षित करते हैं—ठीक जैसे योगाचार के 'आलय-विज्ञान' ने १६०० वर्ष पूर्व बीज-भंडार का वर्णन किया था।"
        },
        coreConcept: {
          en: "At PhD frontier, the subconscious is modeled via Hierarchical Deep Generative Models (over-parameterized waking world-models pruned via synaptic homeostasis and adversarial dream synthesis during sleep) and compared directly with Yogacara's 8th consciousness (Alaya-Vijnana) and Mandukya's Prajna (Sushupti—undifferentiated mass of latent potential, Prajnana-ghana). Meanwhile, the Libet/Soon readiness-potential debate has shifted to Schurger's stochastic accumulator model: unconscious neural noise drifts toward threshold rather than pre-deciding fate deterministically.",
          hi: "PhD सीमा पर अवचेतन को स्लीप-आधारित जनरेटिव मॉडल प्रूनिंग और योगाचार के ८वें विज्ञान 'आलय-विज्ञान' व माण्डूक्य के 'प्रज्ञानघन' (सुषुप्ति) से जोड़ा जाता है। साथ ही, शुर्गर के स्टोकास्टिक एक्यूमुलेटर मॉडल ने दिखाया कि लिबेट की रेडीनेस-पोटेंशियल कोई नियतिवाद नहीं, बल्कि दहलीज की ओर बढ़ता तंत्रिका-दोलन है।"
        },
        formulaOrSutra: {
          expr: "dx(t) = (I_bias - λx(t))dt + σ dW_t   (Schurger Stochastic Drift)   |   Ālaya-Vijñāna ⊃ Bīja",
          note: { en: "Stochastic accumulation explains readiness potentials without negating deliberate executive veto.", hi: "स्टोकास्टिक ड्रिफ्ट समीकरण — अचेतन तैयारी और सचेत निर्णय की आधुनिक व्याख्या।" }
        },
        pillars: [
          {
            title: { en: "Overfitted Brain Hypothesis (Hoel, 2021)", hi: "ओवरफिटेड ब्रेन परिकल्पना (होएल)" },
            body: { en: "Bizarre dream hallucinations inject stochastic data augmentation to prevent our waking neural networks from overfitting daily routines.", hi: "अजीब स्वप्न हमारे मस्तिष्क को दैनिक आदतों में जकड़ने (Overfitting) से बचाने के लिए रचनात्मक डेटा जोड़ते हैं।" }
          },
          {
            title: { en: "Sushupti (Prajnana-Ghana) & Offline Replay", hi: "सुषुप्ति (प्रज्ञानघन) और ऑफलाइन रिप्ले" },
            body: { en: "Slow-wave deep sleep (<1 Hz) minimizes external sensory entropy while glymphatic CSF waves flush metabolic amyloid waste.", hi: "गहन निद्रा (<1 Hz) में मस्तिष्क बाह्य शोर मिटाकर चयापचय अपशिष्ट की सफाई और स्मृति एकीकरण करता है।" }
          }
        ],
        glossary: [
          { term: "Ālaya-Vijñāna", def: { en: "Yogacara's 8th storehouse consciousness holding karmic seeds (Bija) that ripen into perception.", hi: "योगाचार दर्शन का आठवाँ आधार-विज्ञान जो समस्त संस्कार-बीजों को धारण करता है।" } },
          { term: "Glymphatic Clearance", def: { en: "Deep-sleep brain-washing flow clearing metabolic toxins like beta-amyloid.", hi: "गहरी नींद में मस्तिष्क के अपशिष्ट को साफ करने वाली जैविक प्रवाह प्रणाली।" } }
        ],
        mananaCheck: {
          q: { en: "How does Schurger's Stochastic Accumulator model reinterpret Libet's 'unconscious free-will veto' puzzle?", hi: "शुर्गर का स्टोकास्टिक मॉडल लिबेट की अचेतन इच्छा-पहेली की क्या नई व्याख्या देता है?" },
          options: [
            { en: "Early readiness potential reflects random sub-threshold neural fluctuations crossing a decision bound rather than an already-sealed unconscious command.", hi: "प्रारंभिक तरंग केवल दहलीज के पास होने वाला यादृच्छिक तंत्रिका-उतार-चढ़ाव है, न कि पहले से तय अचेतन आदेश।" },
            { en: "It proves humans never make any decisions.", hi: "यह सिद्ध करता है कि मनुष्य कोई निर्णय नहीं लेता।" }
          ],
          answer: 0,
          rationale: { en: "Schurger showed aligning EEG to spontaneous threshold crossings naturally produces the slow negative ramp.", hi: "दहलीज पार करने वाली यादृच्छिक गतिविधि से स्वाभाविक रूप से वही धीमी तरंग बनती है।" }
        }
      }
    }
  }
];
