/**
 * Chambers 4–6:
 * 4. Mann / Antahkarana (Manas, Buddhi, Chitta, Ahankara)
 * 5. Upanishads Mind Knowledge (Pancha Kosha, Katha Chariot, Mandukya)
 * 6. Quantum Physics & Consciousness (Superposition, Observer, Orch-OR, Decoherence)
 */

export const CHAMBERS_PART_2 = [
  {
    id: "mann",
    order: 4,
    regionName: { en: "Antahkarana Core (ACC)", hi: "अंतःकरण केंद्र (मन, बुद्धि, चित्त, अहंकार)" },
    title: { en: "Mann: The Inner Mind Engine", hi: "मन: अंतःकरण की चार परतें" },
    shortPin: { en: "Mann · मन", hi: "मन व अंतःकरण" },
    themeColor: "#ffc857",
    badgeIcon: "☸",
    essence: {
      en: "Why Indian wisdom splits 'mind' into 4 clear tools: Manas, Buddhi, Chitta & Ahankara.",
      hi: "भारतीय ज्ञान परंपरा 'मन' को चार सटीक यंत्रों में क्यों बाँटती है: मन, बुद्धि, चित्त और अहंकार।"
    },
    objectTitle: {
      en: "3D Antahkarana Four-Fold Gyroscope",
      hi: "३D अंतःकरण चतुष्टय यंत्र"
    },
    labControls: [
      { type: "range", param: "stillness", min: 0.0, max: 1.0, step: 0.05, default: 0.55, label: { en: "Restless (Chanchal) ↔ Still (Sthira)", hi: "चंचल मन ↔ स्थिर बुद्धि" } }
    ],
    connections: [
      { targetId: "upanishads", reason: { en: "Katha Upanishad maps Manas as reins & Buddhi as charioteer", hi: "कठोपनिषद मन को लगाम और बुद्धि को सारथी कहता है" } },
      { targetId: "psychology", reason: { en: "Manas vs. Buddhi parallels System 1 vs. System 2", hi: "मन और बुद्धि आधुनिक सिस्टम-१ व सिस्टम-२ से जुड़ते हैं" } },
      { targetId: "chetna", reason: { en: "All four Antahkarana layers borrow their light from Chetna", hi: "अंतःकरण के चारों भाग चेतना के प्रकाश से ही चमकते हैं" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior philosophy — just think about a time your heart wanted junk food while your wisdom said 'wait'.",
          hi: "पूर्व-ज्ञान: कुछ नहीं — बस उस पल को याद करें जब दिल कुछ चाहता था पर समझ ने रोका।"
        },
        storyAnalogy: {
          en: "In Gurukul teaching, your inner mind is not one messy box—it is a 4-member team! Manas is the restless scout running to eyes and ears ('Ooh, tasty!'). Ahankara is the identity stamp ('That's MY phone!'). Buddhi is the wise judge ('Wait—is this actually good for me?'). And Chitta is the deep photo-album storing every memory.",
          hi: "गुरुकुल परंपरा में आपका मन एक उलझा हुआ डिब्बा नहीं, बल्कि ४ सदस्यों की टीम है! मन वह चंचल दूत है जो इंद्रियों की ओर भागता है। अहंकार 'मैं और मेरा' की मुहर लगाता है। बुद्धि वह विवेकी न्यायाधीश है जो सही-गलत तौलती है। और चित्त स्मृतियों की गहरी तिजोरी है।"
        },
        coreConcept: {
          en: "Most confusion happens because we say 'my mind' for everything. By separating sensory impulse (Manas) from clear discernment (Buddhi), you immediately see why you can feel angry or tempted yet still choose wisely.",
          hi: "जब हम हर चीज़ को सिर्फ 'मन' कह देते हैं तो भ्रम होता है। आवेग (मन) और विवेक (बुद्धि) को अलग पहचानते ही समझ आ जाता है कि क्रोध या लालच आने पर भी हम सही निर्णय कैसे ले सकते हैं।"
        },
        formulaOrSutra: {
          expr: "Antaḥkaraṇa = Manas (Impulse) + Ahaṅkāra (Me/Mine) + Buddhi (Wisdom) + Citta (Memory Lake)",
          note: { en: "The four-fold 'Inner Instrument' of classical Indian psychology.", hi: "भारतीय मनोविज्ञान का चतुर्विध अंतःकरण सिद्धांत।" }
        },
        pillars: [
          {
            title: { en: "Manas (Sankalpa–Vikalpa)", hi: "मन (संकल्प-विकल्प)" },
            body: { en: "Gathers sight, sound, taste, and constantly asks 'Should I do this or that?' It moves fast and loves novelty.", hi: "पाँचों इंद्रियों से संकेत लेकर 'यह करूँ या वह करूँ' के विकल्प रचता है।" }
          },
          {
            title: { en: "Buddhi (Nishchaya / Discernment)", hi: "बुद्धि (निश्चयात्मिका शक्ति)" },
            body: { en: "The calm decision-maker that weighs truth, consequences, and long-term values.", hi: "सत्य, तर्क और दीर्घकालिक हित के आधार पर स्पष्ट निर्णय लेने वाली शक्ति।" }
          }
        ],
        glossary: [
          { term: "Antaḥkaraṇa (अंतःकरण)", def: { en: "Literally 'Inner Instrument'—the four-part mental apparatus inside consciousness.", hi: "चेतना के भीतर कार्य करने वाला चार भागों का आंतरिक यंत्र।" } },
          { term: "Citta (चित्त)", def: { en: "Deep memory lake and subtle impression reservoir beneath active thought.", hi: "गहरी स्मृति, ध्यान और संस्कारों का शांत सरोवर।" } }
        ],
        mananaCheck: {
          q: { en: "Which part of Antahkarana says 'I am hungry, and this victory belongs to ME'?", hi: "अंतःकरण का कौन-सा भाग कहता है 'यह मेरी जीत है, मैं श्रेष्ठ हूँ'?" },
          options: [
            { en: "Ahaṅkāra (the I-maker / self-appropriating lens).", hi: "अहंकार (मैं और मेरे का भाव गढ़ने वाला केंद्र)।" },
            { en: "Outer skin cells.", hi: "त्वचा की बाहरी कोशिकाएँ।" }
          ],
          answer: 0,
          rationale: { en: "Ahankara binds raw sensory experience to a personal 'I' identity.", hi: "अहंकार किसी भी अनुभव को 'मैं' के केंद्र से जोड़ता है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic acquaintance with brain networks (PFC, DMN, Salience).",
          hi: "पूर्व-अपेक्षा: स्तर १ + मस्तिष्क के मुख्य नेटवर्कों (PFC, DMN) की प्रारंभिक पहचान।"
        },
        storyAnalogy: {
          en: "Notice how modern neuroscience independently rediscovered the Antahkarana! Manas resembles sensory-thalamic gating + Salience Network; Ahankara maps closely to the Default Mode Network's 'narrative me'; Buddhi maps to dorsolateral Prefrontal Executive Control; and Chitta mirrors distributed hippocampal-cortical memory traces.",
          hi: "रोचक बात यह है कि आधुनिक न्यूरोसाइंस ने इन्हीं चारों को अलग नामों से खोजा है: मन = थैलेमस/सैलियंस गेटिंग; अहंकार = DMN (आत्म-कथा नेटवर्क); बुद्धि = DLPFC कार्यकारी नियंत्रण; और चित्त = हिप्पोकैम्पल-कॉर्टिकल स्मृति संचय!"
        },
        coreConcept: {
          en: "In Samkhya & Vedanta, Manas is considered an 'internal sense organ' (antar-indriya) because it is restless and automatic like the eyes or ears. Real mental strength is training Buddhi to stay unclouded by Manas's cravings and Ahankara's defensive ego.",
          hi: "सांख्य और वेदांत में मन को 'अंतरिंद्रिय' (भीतरी इंद्रिय) माना गया है क्योंकि यह आँख-कान की तरह स्वतः चंचल है। मानसिक परिपक्वता तब आती है जब बुद्धि मन की चंचलता और अहंकार के आवेग से ऊपर उठकर स्पष्ट निर्णय लेती है।"
        },
        formulaOrSutra: {
          expr: "Indriyas → Manas (Synthesizer) → Ahaṅkāra (Self-Tagging) → Buddhi (Executive Judgment)",
          note: { en: "Upward cognitive processing pipeline in Samkhya Karika.", hi: "सांख्य कारिका में संवेदन से निर्णय तक की क्रमिक धारा।" }
        },
        pillars: [
          {
            title: { en: "Why Meditation Calms the DMN", hi: "ध्यान DMN (अहं-तंत्र) को कैसे शांत करता है" },
            body: { en: "When attention rests on breath without judging, self-referential Ahankara/DMN chatter drops measurably on fMRI.", hi: "जब ध्यान बिना आकलन श्वास पर टिकता है, तो fMRI पर DMN (अहं-प्रलाप) की सक्रियता घटती है।" }
          },
          {
            title: { en: "Manas as Attention Bottleneck", hi: "ध्यान-द्वार के रूप में मन" },
            body: { en: "Nyaya philosophy proved Manas is atomic (anu) and sequential—explaining why you cannot fully focus on two conversations simultaneously.", hi: "न्याय दर्शन ने तर्क दिया कि मन एक समय में एक ही विषय से जुड़ता है (अणु-परिमाण)—इसीलिए मल्टीटास्किंग कठिन है।" }
          }
        ],
        glossary: [
          { term: "Sthitaprajña (स्थितप्रज्ञ)", def: { en: "A mind whose Buddhi remains steady and unshaken amidst pleasure or crisis.", hi: "वह स्थिति जहाँ बुद्धि सुख-दुःख में स्थिर और निष्पक्ष रहती है।" } },
          { term: "Default Mode Network", def: { en: "Brain network active during daydreaming, worry, and self-referential storytelling.", hi: "दिवास्वप्न और 'मेरे बारे में' विचार चलने पर सक्रिय होने वाला मस्तिष्क नेटवर्क।" } }
        ],
        mananaCheck: {
          q: { en: "According to Samkhya, why is Manas grouped with the senses rather than higher intelligence?", hi: "सांख्य दर्शन मन को इंद्रियों के वर्ग में क्यों रखता है, उच्च बुद्धि में क्यों नहीं?" },
          options: [
            { en: "Because Manas passively reacts to sensory inputs and doubt, whereas Buddhi evaluates and decides.", hi: "क्योंकि मन इंद्रियों के साथ संशय और प्रतिक्रिया करता है, जबकि बुद्धि विवेक से निश्चय करती है।" },
            { en: "Because Manas is located in the fingertips.", hi: "क्योंकि मन उंगलियों के सिरों में रहता है।" }
          ],
          answer: 0,
          rationale: { en: "Sankalpa-vikalpa (oscillating desire/doubt) belongs to Manas; Nishchaya (certain discernment) belongs to Buddhi.", hi: "संकल्प-विकल्प मन का कार्य है और निश्चय करना बुद्धि का।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + Yoga Sutras (Chitta-Vrittis) & computational cognitive control.",
          hi: "पूर्व-अपेक्षा: स्तर २ + योगसूत्र की चित्त-वृत्तियों और संज्ञानात्मक नियंत्रण की समझ।"
        },
        storyAnalogy: {
          en: "Patanjali opens the Yoga Sutras with a razor-sharp definition: 'Yogaś citta-vṛtti-nirodhaḥ.' Imagine Chitta as a crystal-clear mountain lake; Vrittis are wind-driven ripples distorting the moon's reflection. Still the ripples, and reality reflects undistorted.",
          hi: "महर्षि पतंजलि योगसूत्र के दूसरे सूत्र में कहते हैं: 'योगश्चित्तवृत्तिनिरोधः'। चित्त एक स्वच्छ पर्वतीय झील है और वृत्तियाँ हवा से उठती लहरें हैं जो चंद्रमा का प्रतिबिंब बिगाड़ती हैं।"
        },
        coreConcept: {
          en: "At Master depth, Patanjali classifies all mental activity into 5 Vrittis—Pramana (valid cognition), Viparyaya (misperception), Vikalpa (verbal imagination), Nidra (sleep), and Smriti (memory)—each carrying either afflictive (Klishta) or liberating (Aklishta) momentum. Modern dynamical systems theory frames this as attractor basins in cognitive state-space: Kleshas (Avidya, Asmita, Raga, Dvesha, Abhinivesha) carve deep emotional attractors that hijack executive control.",
          hi: "मास्टर स्तर पर पतंजलि सभी मानसिक तरंगों को ५ वृत्तियों में बाँटते हैं: प्रमाण, विपर्यय, विकल्प, निद्रा और स्मृति। आधुनिक डायनामिकल सिस्टम में पाँच क्लेश (अविद्या, अस्मिता, राग, द्वेष, अभिनिवेश) गहरे 'अट्रैक्टर बेसिन' हैं जो बार-बार मन को उसी खाँचे में खींच लेते हैं।"
        },
        formulaOrSutra: {
          expr: "योगश्चित्तवृत्तिनिरोधः (YS 1.2)   |   5 Vṛttis × (Kliṣṭa / Akliṣṭa) = State-Space Landscape",
          note: { en: "Cessation of mental turbulence reveals the Seer (Drashta) resting in its own true nature.", hi: "वृत्तियों के शांत होने पर द्रष्टा अपने वास्तविक स्वरूप में स्थित हो जाता है।" }
        },
        pillars: [
          {
            title: { en: "Abhyāsa & Vairāgya (Twin Regulators)", hi: "अभ्यास और वैराग्य (द्वि-नियंत्रक)" },
            body: { en: "Abhyasa builds new neural plasticity toward stillness; Vairagya starves reactive craving loops of reinforcement.", hi: "अभ्यास स्थिरता के नए तंत्रिका-मार्ग बनाता है और वैराग्य पुराने आवेगों को ईंधन देना बंद करता है।" }
          },
          {
            title: { en: "Asmitā vs. Pure I-Sense", hi: "अस्मिता बनाम शुद्ध बोध" },
            body: { en: "Yoga defines Asmita as mistaking the illuminated mirror (Buddhi) for the Light itself (Purusha).", hi: "बुद्धि रूपी दर्पण को ही प्रकाश मान लेना 'अस्मिता' (भ्रमित अहं) कहलाता है।" }
          }
        ],
        glossary: [
          { term: "Vṛtti (वृत्ति)", def: { en: "Any modification, thought-wave, or whirlpool arising in the field of Chitta.", hi: "चित्त के सरोवर में उठने वाली कोई भी विचार-तरंग या भँवर।" } },
          { term: "Kleśa (क्लेश)", def: { en: "Root cognitive distortions: ignorance, ego-identification, attachment, aversion, fear of death.", hi: "पाँच मूल मानसिक बाधाएँ: अविद्या, अस्मिता, राग, द्वेष और अभिनिवेश।" } }
        ],
        mananaCheck: {
          q: { en: "In Patanjali's model, what are the two forces that calm turbulent Chitta-Vrittis?", hi: "पतंजलि के अनुसार चंचल चित्त-वृत्तियों को शांत करने के दो मुख्य स्तंभ क्या हैं?" },
          options: [
            { en: "Abhyāsa (consistent practice) and Vairāgya (non-reactive detachment).", hi: "अभ्यास (निरंतर साधना) और वैराग्य (आसक्ति-रहित समभाव)।" },
            { en: "Forcefully suppressing all sleep and food.", hi: "भोजन और नींद को बलपूर्वक रोक देना।" }
          ],
          answer: 0,
          rationale: { en: "Yoga Sutra 1.12 explicitly prescribes 'Abhyāsa-vairāgyābhyāṃ tan-nirodhaḥ'—gentle repetition plus non-clinging.", hi: "सूत्र १.१२ स्पष्ट कहता है: अभ्यास और वैराग्य से ही वृत्तियों का निरोध होता है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + Advaita Vedanta / Samkhya metaphysics & phenomenal self-modeling.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + अद्वैत वेदांत / सांख्य तत्वमीमांसा और सेल्फ-मॉडलिंग सिद्धांत।"
        },
        storyAnalogy: {
          en: "Thomas Metzinger's Phenomenal Self-Model (PSM) states: 'Nobody ever WAS or HAD a self'—the brain generates a transparent user-interface avatar ('I') so efficiently that we mistake the avatar for who we are. Advaita Vedanta calls this exact optical illusion 'Adhyāsa' (superimposition)!",
          hi: "थॉमस मेट्ज़िंगर का आधुनिक सिद्धांत कहता है कि मस्तिष्क एक पारदर्शी 'स्व-अवतार' (Avatar) बनाता है और हम उसी को 'मैं' समझ बैठते हैं। अद्वैत वेदांत में शंकराचार्य ने हूबहू इसी भ्रम को 'अध्यास' कहा है!"
        },
        coreConcept: {
          en: "At PhD & Rishi depth, Antahkarana is understood as Prakriti (subtle matter-energy)—even luminous Buddhi is insentient (jada) in itself, borrowing apparent awareness via Chidabhasa (reflected consciousness), just as the moon shines by reflected sunlight. In predictive-processing terms, Ahankara is the highest-level counterfactual self-model minimizing expected free energy across social and bodily survival; when this self-model becomes phenomenally opaque (seen AS a construct rather than reality), existential dukkha dissolves.",
          hi: "PhD व ऋषि स्तर पर अंतःकरण को प्रकृति का ही सूक्ष्म रूप माना जाता है—अत्यंत शुद्ध बुद्धि भी स्वयं में जड़ है और 'चिदाभास' (प्रतिबिंबित चेतना) से ही सचेत प्रतीत होती है। प्रिडिक्टिव प्रोसेसिंग में अहंकार केवल एक उच्च-स्तरीय उत्तरजीविता-मॉडल है; जैसे ही यह 'स्व' को एक रचना के रूप में पारदर्शी देखता है, द्वैत-दुःख विलीन हो जाता है।"
        },
        formulaOrSutra: {
          expr: "Cidābhāsa (Reflected Light in Buddhi) ≠ Cit (Self-Luminous Witness)   |   PSM Transparency → Opacity",
          note: { en: "Vedantic Viveka (discrimination between reflector and Light) meets neurophenomenology of non-self.", hi: "वेदांत का दृक्-दृश्य विवेक और आत्म-मॉडल के विघटन का आधुनिक तंत्रिका-दर्शन।" }
        },
        pillars: [
          {
            title: { en: "Adhyāsa & Predictive Opacity", hi: "अध्यास और संज्ञानात्मक पारदर्शिता" },
            body: { en: "Superimposing changing bodily/mental attributes onto changeless Witness mirrors mistaking a dynamic avatar for the observer.", hi: "बदलते शरीर-मन के गुणों को अपरिवर्तनीय साक्षी पर आरोपित करना ही मूल अध्यास है।" }
          },
          {
            title: { en: "Manonāśa (Dissolution of Thought-Construct)", hi: "मनोनाश (निर्मल अव्यग्र चित्त)" },
            body: { en: "Not brain death—rather the cessation of compulsive ego-referential narrative while perceptual clarity sharpens.", hi: "मस्तिष्क की निष्क्रियता नहीं, बल्कि अनावश्यक 'मैं-केंद्रित' प्रलाप के शांत होते हुए स्पष्ट बोध का उदय।" }
          }
        ],
        glossary: [
          { term: "Cidābhāsa (चिदाभास)", def: { en: "Reflected appearance of pure consciousness within the mirror of Buddhi/brain.", hi: "बुद्धि रूपी दर्पण में पड़ने वाला शुद्ध चेतना का प्रतिबिंब।" } },
          { term: "Phenomenal Transparency", def: { en: "When a mental representation is so seamless you look through it without noticing it is a construct.", hi: "जब मन की कोई रचना इतनी सजीव लगे कि हम उसे ही वास्तविक सत्य मान लें।" } }
        ],
        mananaCheck: {
          q: { en: "Why does Advaita Vedanta call Buddhi 'jada' (non-conscious in itself) despite its brilliance?", hi: "अद्वैत वेदांत अत्यंत तीव्र और प्रखर बुद्धि को भी स्वयं में 'जड़' क्यों कहता है?" },
          options: [
            { en: "Because like a mirror or computer screen, Buddhi is an object witnessed by awareness—it shines by reflected consciousness (Cidābhāsa).", hi: "क्योंकि बुद्धि स्वयं साक्षी द्वारा देखी जाने वाली प्रक्रिया है; वह चिदाभास (प्रतिबिंबित चेतना) से चमकती है।" },
            { en: "Because ancient sages didn't know brains exist.", hi: "क्योंकि प्राचीन ऋषि मस्तिष्क के बारे में नहीं जानते थे।" }
          ],
          answer: 0,
          rationale: { en: "Anything that changes, arises, and is observed (thoughts, intellect, ego) belongs to the observed field, not the invariant Observer.", hi: "जो कुछ भी बदलता और देखा जाता है वह दृश्य है, द्रष्टा नहीं।" }
        }
      }
    }
  },

  {
    id: "upanishads",
    order: 5,
    regionName: { en: "Vedic Sanctum (Parietal)", hi: "वैदिक ज्ञान कक्ष (उपनिषद)" },
    title: { en: "Upanishads & Rishi Mind Science", hi: "उपनिषद, पंचकोश और ऋषि मन-विज्ञान" },
    shortPin: { en: "Upanishads", hi: "उपनिषद ज्ञान" },
    themeColor: "#f4a261",
    badgeIcon: "🪔",
    essence: {
      en: "5 sheaths of human existence (Pancha Kosha), the Katha Chariot & the Mandukya map.",
      hi: "मानव अस्तित्व के पाँच कोश (पंचकोश), कठोपनिषद का रथ रूपक और माण्डूक्य का मानचित्र।"
    },
    objectTitle: {
      en: "3D Pancha Kosha Nested Luminous Shells",
      hi: "३D पंचकोश आवरण और आत्म-दीप"
    },
    labControls: [
      { type: "range", param: "koshaSpread", min: 0.0, max: 1.0, step: 0.05, default: 0.45, label: { en: "Peel & Inspect 5 Kosha Layers", hi: "पंचकोश परतें खोलें (१ → ५)" } }
    ],
    connections: [
      { targetId: "mann", reason: { en: "Manomaya & Vijnanamaya Koshas house Manas & Buddhi", hi: "मनोमय और विज्ञानमय कोश में मन और बुद्धि बसते हैं" } },
      { targetId: "chetna", reason: { en: "Mandukya Upanishad reveals Turiya beyond the 3 states", hi: "माण्डूक्य तीन अवस्थाओं के परे चतुर्थ 'तुरीय' को प्रकट करता है" } },
      { targetId: "philosophy", reason: { en: "Upanishadic inquiry parallels modern Phenomenology & Idealism", hi: "उपनिषद-चिंतन आधुनिक तत्वमीमांसा से संवाद करता है" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior Sanskrit or scripture — just picture nesting Russian dolls or layers of an onion.",
          hi: "पूर्व-ज्ञान: कोई संस्कृत ज्ञान आवश्यक नहीं — केवल प्याज़ की परतों की तरह ५ स्तर समझें।"
        },
        storyAnalogy: {
          en: "Think of yourself as a glowing lamp hidden inside 5 concentric lanterns (Pancha Kosha from Taittiriya Upanishad): (1) Outer clay body (food), (2) Breath & energy flow, (3) Thoughts & feelings, (4) Wise intellect, and (5) Deep joyful peace—with your true Self shining silently at the center!",
          hi: "स्वयं को ५ पारदर्शी आवरणों (पंचकोश — तैत्तिरीय उपनिषद) के भीतर जलते एक दिव्य दीप की तरह देखें: (१) अन्नमय — भोजन से बना शरीर, (२) प्राणमय — श्वास और ऊर्जा, (३) मनोमय — विचार और भाव, (४) विज्ञानमय — बुद्धि और विवेक, और (५) आनंदमय — गहन शांति, जिसके केंद्र में शुद्ध आत्मा प्रकाशित है।"
        },
        coreConcept: {
          en: "The Upanishads are the world's oldest fearless laboratories of inner inquiry ('Upa-ni-shad' means sitting close to a teacher to ask deep questions). Rather than blind belief, Rishis asked: 'Who is watching my thoughts right now?'",
          hi: "'उपनिषद' का अर्थ है गुरु के समीप बैठकर निर्भय होकर सत्य पूछना। ऋषियों ने अंधविश्वास नहीं सिखाया, बल्कि प्रयोग किया: 'इस समय मेरे विचारों को कौन देख रहा है?'"
        },
        formulaOrSutra: {
          expr: "Annamaya (Body) ⊃ Prāṇamaya (Energy) ⊃ Manomaya (Mind) ⊃ Vijñānamaya (Wisdom) ⊃ Ānandamaya (Bliss)",
          note: { en: "Taittiriya Upanishad's 5-layer human architecture from gross matter to subtle stillness.", hi: "तैत्तिरीय उपनिषद द्वारा वर्णित मनुष्य की ५ सूक्ष्म परतें।" }
        },
        pillars: [
          {
            title: { en: "Katha Upanishad's Chariot Metaphor", hi: "कठोपनिषद का प्रसिद्ध रथ-रूपक" },
            body: { en: "Body = Chariot, Senses = 5 Horses, Mind (Manas) = Reins, Intellect (Buddhi) = Charioteer, True Self = Passenger.", hi: "शरीर रथ है, इंद्रियाँ ५ घोड़े हैं, मन लगाम है, बुद्धि सारथी है और आत्मा रथ का स्वामी है।" }
          },
          {
            title: { en: "Pancha Kosha Harmony", hi: "पंचकोश संतुलन" },
            body: { en: "Food & sleep care for Annamaya; breathing (Pranayama) calms Pranamaya; kindness & study refine Manomaya & Vijnanamaya.", hi: "स्वस्थ आहार से अन्नमय, प्राणायाम से प्राणमय और स्वाध्याय-करुणा से मनोमय व विज्ञानमय कोश निखरते हैं।" }
          }
        ],
        glossary: [
          { term: "Pañca Kośa (पंचकोश)", def: { en: "Five concentric sheaths wrapping pure awareness from physical body to deep bliss.", hi: "स्थूल शरीर से सूक्ष्म आनंद तक चेतना को ढकने वाले पाँच आवरण।" } },
          { term: "Prāṇa (प्राण)", def: { en: "Vital bio-energy regulating breath, heartbeat, and nervous vitality.", hi: "श्वास, हृदय और तंत्रिकाओं को चलाने वाली जीवन-ऊर्जा।" } }
        ],
        mananaCheck: {
          q: { en: "In the Katha Upanishad chariot metaphor, what happens if the charioteer (Buddhi) falls asleep and drops the reins (Manas)?", hi: "कठोपनिषद के रथ-रूपक में यदि सारथी (बुद्धि) सो जाए और लगाम (मन) छूट जाए तो क्या होगा?" },
          options: [
            { en: "The untamed horses (senses) pull the chariot off the road into chaos.", hi: "अनियंत्रित घोड़े (इंद्रियाँ) रथ को मार्ग से भटकाकर संकट में डाल देंगे।" },
            { en: "The chariot flies straight to heaven automatically.", hi: "रथ अपने आप स्वर्ग पहुँच जाएगा।" }
          ],
          answer: 0,
          rationale: { en: "When Buddhi stays alert, the mind's reins guide the senses safely toward freedom.", hi: "जाग्रत बुद्धि मन की लगाम थामकर इंद्रियों को सही दिशा देती है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic familiarity with waking, dreaming, and deep sleep.",
          hi: "पूर्व-अपेक्षा: स्तर १ + जाग्रत, स्वप्न और सुषुप्ति अवस्थाओं की सामान्य समझ।"
        },
        storyAnalogy: {
          en: "In just 12 short verses, the Mandukya Upanishad maps EVERY human state of consciousness you will ever experience in 24 hours: Waking outward awareness (Vaishvanara), inward dream cinema (Taijasa), dreamless deep sleep (Prajna), and the silent 4th backdrop witnessing all three (Turiya).",
          hi: "केवल १२ मंत्रों में माण्डूक्य उपनिषद आपके २४ घंटों के हर अनुभव का मानचित्र बना देता है: बाह्य जाग्रत अवस्था (वैश्वानर), आंतरिक स्वप्न लोक (तैजस), स्वप्न-रहित गहरी नींद (प्राज्ञ) और इन तीनों को देखने वाला शांत चौथा साक्षी (तुरीय)।"
        },
        coreConcept: {
          en: "Upanishadic Rishis mapped psychology via phenomenology—direct first-person observation of consciousness across waking, dreaming, and sleep—complementing third-person neuroscience (fMRI/EEG). In Kena Upanishad, the student asks: 'By whom impelled does the mind alight on its objects?'—identifying awareness as 'the ear of the ear, the mind of the mind'.",
          hi: "उपनिषद के ऋषियों ने प्रथम-व्यक्ति प्रत्यक्ष अनुभव (Phenomenology) से चेतना का विज्ञान खोजा, जो आधुनिक तृतीय-व्यक्ति EEG/fMRI का पूरक है। केनोपनिषद पूछता है: 'किसकी प्रेरणा से मन अपने विषयों पर जाता है?'—उत्तर मिलता है कि चेतना 'मन का भी मन और कान का भी कान' है।"
        },
        formulaOrSutra: {
          expr: "A (Jāgrat / Vaiśvānara) + U (Svapna / Taijasa) + M (Suṣupti / Prājña) ⊂ Silence (Turīya)",
          note: { en: "Mandukya Upanishad's phonetic & experiential mapping of AUM onto 4 dimensions of mind.", hi: "माण्डूक्य उपनिषद में 'अ-उ-म' (ॐ) और चेतना के चारों पादों का वैज्ञानिक समन्वय।" }
        },
        pillars: [
          {
            title: { en: "Kena Upanishad's Paradox", hi: "केनोपनिषद का गूढ़ प्रश्न" },
            body: { en: "That which cannot be thought by the mind, yet by which the mind thinks—know THAT alone as Brahman (pure awareness), not what objects you worship.", hi: "जो मन से सोचा नहीं जा सकता, बल्कि जिसकी शक्ति से मन सोचता है—वही परम चेतना है।" }
          },
          {
            title: { en: "Pranayama & Vagal Neurophysiology", hi: "प्राणायाम और वेगस तंत्रिका विज्ञान" },
            body: { en: "Slow exhalation stimulates the vagus nerve, shifting autonomic balance from sympathetic fight-or-flight to parasympathetic rest-and-insight.", hi: "धीमा श्वास-प्रश्वास वेगस तंत्रिका को सक्रिय कर तनाव घटाता और मन को शांत करता है।" }
          }
        ],
        glossary: [
          { term: "Māṇḍūkya (माण्डूक्य)", def: { en: "12-verse Upanishad systematically analyzing waking, dreaming, deep sleep, and Turiya.", hi: "१२ मंत्रों का अद्वितीय उपनिषद जो चेतना की चार अवस्थाओं का विश्लेषण करता है।" } },
          { term: "Śrotrasya Śrotram", def: { en: "Kena Upanishad phrase: 'The Ear of the ear'—awareness behind sensory organs.", hi: "'श्रोत्रस्य श्रोत्रम्' — कान के पीछे सुनने वाली मूल चेतना।" } }
        ],
        mananaCheck: {
          q: { en: "In Mandukya Upanishad, why is dreamless deep sleep (Sushupti / Prajna) significant?", hi: "माण्डूक्य उपनिषद में स्वप्न-रहित गहरी नींद (सुषुप्ति / प्राज्ञ) इतना महत्वपूर्ण क्यों है?" },
          options: [
            { en: "It shows all mental divisions and desires temporarily dissolve into unified restful potential—proving 'I' didn't vanish when thoughts stopped.", hi: "क्योंकि विचारों व इच्छाओं के थमने पर भी हमारा अस्तित्व बना रहता है और हम शांति का अनुभव करते हैं।" },
            { en: "Because nothing at all happens in deep sleep.", hi: "क्योंकि गहरी नींद में कुछ भी अस्तित्व में नहीं रहता।" }
          ],
          answer: 0,
          rationale: { en: "Upon waking we say 'I slept peacefully and knew nothing'—indicating an unbroken witness even in Sushupti.", hi: "जागने पर 'मैं सुख से सोया' की स्मृति सूक्ष्म साक्षी की निरंतरता दर्शाती है।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + Vedantic epistemology (Drig-Drishya Viveka) & Pancha Prana / Chakra physiology.",
          hi: "पूर्व-अपेक्षा: स्तर २ + दृक्-दृश्य विवेक और पंच-प्राण की समझ।"
        },
        storyAnalogy: {
          en: "The Brihadaranyaka Upanishad presents Yajnavalkya's famous 'Light' dialogue with King Janaka: 'When the sun sets, the moon sets, fire goes out, and speech falls silent—what is the light of a human being?' Yajnavalkya answers: 'Atmaivāsya jyotir bhavati'—Self-luminous awareness itself is the light!",
          hi: "बृहदारण्यक उपनिषद में राजा जनक याज्ञवल्क्य से पूछते हैं: 'सूर्य, चंद्र, अग्नि और वाणी भी शांत हो जाएँ तो मनुष्य का प्रकाश क्या है?' उत्तर मिलता है: 'आत्मैवास्य ज्योतिर्भवति'—आत्म-चेतना ही स्वयं का प्रकाश है!"
        },
        coreConcept: {
          en: "At Master depth, the Upanishadic method of 'Drig-Drishya Viveka' (Seer–Seen Discrimination) operates like formal phenomenology (Husserl's epoché): anything observable—sensory pixels, thoughts, memories, even subtle bliss—is an object (Drishya), so it cannot be the ultimate Subject (Drig). Meanwhile, Chandogya's 'Tat Tvam Asi' and Brihadaranyaka's 'Neti Neti' (not this, not this) strip away objectified neural representations until only non-relational consciousness remains.",
          hi: "मास्टर स्तर पर 'दृक्-दृश्य विवेक' हुसर्ल की फेनोमेनोलॉजी की तरह कार्य करता है: जो कुछ भी देखा जा सकता है (शरीर, विचार, स्मृति, यहाँ तक कि आनंद भी) वह 'दृश्य' है, अतः वह अंतिम 'द्रष्टा' नहीं हो सकता। छान्दोग्य का 'तत्त्वमसि' और बृहदारण्यक का 'नेति नेति' समस्त मानसिक आरोपण हटाकर शुद्ध साक्षी को प्रकट करता है।"
        },
        formulaOrSutra: {
          expr: "नेति नेति (Not This, Not This)  ⇒  दृक् (Invariant Seer) ≠ दृश्य (Observed Neural/Mental Content)",
          note: { en: "Systematic subtraction of observed objects reveals the non-objectifiable Witness.", hi: "देखी जाने वाली हर वस्तु को अलग करने पर अपरिवर्तनीय द्रष्टा शेष रहता है।" }
        },
        pillars: [
          {
            title: { en: "Pancha Prana Bio-Cybernetics", hi: "पंच-प्राण जैव-नियंत्रण" },
            body: { en: "Prana (inward/respiratory), Apana (downward/eliminative), Samana (metabolic), Udana (upward speech/ascent), Vyana (systemic circulation)—five functional vectors of living physiology.", hi: "प्राण, अपान, समान, उदान और व्यान—शरीर की पाँच मुख्य ऊर्जा-दिशाएँ आधुनिक स्वायत्त तंत्रिका कार्य से मेल खाती हैं।" }
          },
          {
            title: { en: "Vijnanamaya vs. Anandamaya Threshold", hi: "विज्ञानमय और आनंदमय की संधि" },
            body: { en: "Intellectual brilliance still carries subtle duality ('I understand'); deep non-reactive joy in Anandamaya borders pure awareness.", hi: "विज्ञानमय में 'मैं जानता हूँ' का सूक्ष्म द्वैत रहता है; आनंदमय में वह शांत समरसता में ढलने लगता है।" }
          }
        ],
        glossary: [
          { term: "Dṛg-Dṛśya Viveka", def: { en: "Analytical distinction between the unchanging Seer and ever-changing observed phenomena.", hi: "अपरिवर्तनीय द्रष्टा और परिवर्तनशील दृश्य के बीच सूक्ष्म विवेक।" } },
          { term: "Neti Neti (नेति नेति)", def: { en: "Apophatic inquiry ('Not this, not this') rejecting finite labels for ultimate consciousness.", hi: "सीमित परिभाषाओं को नकारकर अनंत सत्य की ओर संकेत करने की विधि।" } }
        ],
        mananaCheck: {
          q: { en: "In Drig-Drishya Viveka, why is even a profound thought like 'I feel peaceful' classified as Drishya (the Seen)?", hi: "दृक्-दृश्य विवेक में 'मुझे शांति महसूस हो रही है' जैसे सुंदर अनुभव को भी 'दृश्य' क्यों कहा जाता है?" },
          options: [
            { en: "Because it arises, changes, and is noticed by you—the aware Witness watching it.", hi: "क्योंकि वह अनुभव उत्पन्न होता है, बदलता है और आपके द्वारा देखा जाता है।" },
            { en: "Because peace is harmful to the brain.", hi: "क्योंकि शांति मस्तिष्क के लिए हानिकारक है।" }
          ],
          answer: 0,
          rationale: { en: "The Seer is never an object inside the seen; whatever appears in awareness is observed by awareness.", hi: "जो भी चेतना के भीतर प्रकट होता है वह दृश्य है; उसे जानने वाला साक्षी ही दृक् है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + Gaudapada's Mandukya Karika, Kashmir Shaivism (36 Tattvas), & philosophy of consciousness.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + गौड़पाद की माण्डूक्य कारिका, काश्मीर शैव दर्शन एवं चेतना-दर्शन।"
        },
        storyAnalogy: {
          en: "Gaudapada's Mandukya Karika (6th CE) anticipates Kant and simulation epistemology with a stunning insight: waking objects and dream objects share identical ontological status while inside experience—both are mental appearances projected within non-dual awareness (Ajātivāda).",
          hi: "आचार्य गौड़पाद की 'माण्डूक्य कारिका' कांट और आधुनिक सिमुलेशन दर्शन से सदियों पहले अद्भुत तर्क देती है: अनुभव के भीतर जाग्रत और स्वप्न दोनों की प्रतीति मन की ही रचना है—सत्य केवल अद्वैत अजात चेतना (अजातिवाद) है।"
        },
        coreConcept: {
          en: "At the PhD & Rishi frontier, Upanishadic Advaita and Kashmir Shaivism (Pratyabhijñā) solve the Hard Problem of Consciousness by inverting the physicalist arrow: rather than asking how insentient matter accidentally secretes subjectivity, they analyze how unified Prakāśa–Vimarśa (luminous awareness + dynamic self-reflection) contracts via Māyā into space-time, mind, and neural matter (the 36 Tattvas). Meanwhile, contemporary dialogue between Evan Thompson ('Waking, Dreaming, Being') and contemplative neuroscientists tests whether cessation states (Nirodha / Turīya) reveal 'pure awareness events' devoid of intentional object-content.",
          hi: "PhD व ऋषि स्तर पर उपनिषदीय अद्वैत और काश्मीर शैव दर्शन ('प्रत्यभिज्ञा') चेतना की कठिन समस्या को उलट देते हैं: जड़ पदार्थ से चेतना कैसे निकलेगी, इसके बजाय अद्वैत 'प्रकाश-विमर्श' कैसे संकुचित होकर मन, काल और भौतिक तंत्रिका बनता है (३६ तत्व)। समकालीन वैज्ञानिक (जैसे इवान थॉम्पसन) 'निरोध-समापत्ति' और 'तुरीय' को विषय-रहित शुद्ध बोध की अवस्था के रूप में परख रहे हैं।"
        },
        formulaOrSutra: {
          expr: "Prakāśa (Luminosity) ⊗ Vimarśa (Self-Reflexive Dynamism)  →  36 Tattvas  |  सत्यं ज्ञानमनन्तं ब्रह्म",
          note: { en: "Taittiriya 2.1.1 & Kashmir Shaiva Pratyabhijñā unity of consciousness and cosmos.", hi: "तैत्तिरीय उपनिषद (२.१.१) एवं काश्मीर शैव दर्शन का प्रकाश-विमर्श अद्वैत।" }
        },
        pillars: [
          {
            title: { en: "Gaudapada's Alāta-Śānti (Firebrand Illusion)", hi: "गौड़पाद का अलात-शांति (अग्नि-चक्र दृष्टांत)" },
            body: { en: "A single swirling torch creates the illusion of solid circles and lines—just as a single vibrating consciousness projects space, time, and plurality.", hi: "घूमती हुई एक मशाल जैसे हवा में वृत्त और रेखाएँ रच देती है, वैसे ही एक अद्वैत चेतना जगत के विविध रूप रचती है।" }
          },
          {
            title: { en: "Empirical Contemplative Neurophenomenology", hi: "प्रायोगिक ध्यान-तंत्रिका विज्ञान" },
            body: { en: "High-density EEG/MEG studies of advanced Vipassana/Advaita practitioners during Nirodha show sharp global alpha/gamma reorganization without loss of alertness.", hi: "उन्नत साधकों में निरोध अवस्था के दौरान बिना बेहोशी के समग्र मस्तिष्क तरंगों का अनूठा पुनर्गठन मापा गया है।" }
          }
        ],
        glossary: [
          { term: "Prakāśa–Vimarśa", def: { en: "Kashmir Shaiva polarity: pure luminous awareness (Shiva) + creative self-knowing energy (Shakti).", hi: "शुद्ध प्रकाश (शिव) और उसकी स्वाभाविक आत्म-स्फुरण शक्ति (विमर्श / शक्ति) का अद्वैत।" } },
          { term: "Ajātivāda (अजातिवाद)", def: { en: "Gaudapada's radical thesis that absolute reality is unborn, unchanging non-dual awareness.", hi: "परम सत्य कभी उत्पन्न या नष्ट नहीं होता—सब प्रतीति अद्वैत चेतना में ही है।" } }
        ],
        mananaCheck: {
          q: { en: "How does Gaudapada's swinging firebrand (Alāta) metaphor explain multiplicity in consciousness?", hi: "गौड़पाद का घूमती हुई मशाल (अलात) वाला दृष्टांत विविधता को कैसे समझाता है?" },
          options: [
            { en: "Rapid movement of a single point creates apparent geometric shapes that have no independent substance outside the flame.", hi: "एक ही बिंदु की तीव्र गति से अनेक आकृतियाँ दिखती हैं जिनका उस ज्योति से अलग कोई अस्तित्व नहीं।" },
            { en: "It shows fire burns oxygen in the cortex.", hi: "यह बताता है कि मस्तिष्क में अग्नि ऑक्सीजन जलाती है।" }
          ],
          answer: 0,
          rationale: { en: "Just as patterns vanish when the torch stops spinning, phenomenal plurality resolves into non-dual awareness when mental projection stills.", hi: "मशाल रुकते ही आकृतियाँ ज्योति में लीन हो जाती हैं—उसी तरह मन शांत होते ही द्वैत लीन हो जाता है।" }
        }
      }
    }
  },

  {
    id: "quantum",
    order: 6,
    regionName: { en: "Quantum Synapse", hi: "क्वांटम सिनैप्स (सूक्ष्म कण-चेतना)" },
    title: { en: "Quantum Physics & The Observer", hi: "क्वांटम विज्ञान और प्रेक्षक (Observer)" },
    shortPin: { en: "Quantum", hi: "क्वांटम विज्ञान" },
    themeColor: "#a78bfa",
    badgeIcon: "⚛",
    essence: {
      en: "Superposition, entanglement, the measurement puzzle, and honest brain-quantum science.",
      hi: "सुपरपोज़िशन, उलझाव (Entanglement), मापन रहस्य और मस्तिष्क में क्वांटम की वास्तविक सीमा।"
    },
    objectTitle: {
      en: "3D Wavefunction, Microtubule & Qubits",
      hi: "३D तरंग-फलन, सूक्ष्म-नलिका और क्यूबिट्स"
    },
    labControls: [
      { type: "button", action: "collapse-wave", label: { en: "👁 Observe / Collapse Wavefunction", hi: "👁 प्रेक्षण करें (तरंग संकुचित करें)" } }
    ],
    connections: [
      { targetId: "neuroscience", reason: { en: "Penrose-Hameroff Orch-OR vs. Tegmark decoherence timescales in neurons", hi: "न्यूरॉनों में क्वांटम सुसंगतता बनाम डिकोहेरेंस की बहस" } },
      { targetId: "philosophy", reason: { en: "Wigner, Wheeler & QBism ask what 'observation' means", hi: "विग्नर, व्हीलर और क्यूबिज़्म 'प्रेक्षक' का अर्थ पूछते हैं" } },
      { targetId: "chetna", reason: { en: "Does consciousness collapse the wave, or witness decoherence?", hi: "क्या चेतना तरंग को संकुचित करती है या साक्षी मात्र है?" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior physics — imagine ripples on a pond vs. a single thrown pebble.",
          hi: "पूर्व-ज्ञान: कोई आवश्यकता नहीं — तालाब की लहरों और एक कंकड़ के अंतर की कल्पना करें।"
        },
        storyAnalogy: {
          en: "In our everyday world, a cricket ball is always in ONE place. But inside atoms, tiny particles like electrons behave like a spreading ripple on a pond—existing in MANY possibilities at once (Superposition) until you look closely to measure where it landed!",
          hi: "हमारी रोज़मर्रा की दुनिया में क्रिकेट की गेंद एक ही जगह होती है। लेकिन परमाणु के भीतर इलेक्ट्रॉन जैसे कण तालाब की लहर की तरह एक साथ कई संभावनाओं में फैले रहते हैं (सुपरपोज़िशन)—जब तक आप उन्हें मापकर किसी एक बिंदु पर पकड़ न लें!"
        },
        coreConcept: {
          en: "Quantum physics is the rulebook of the ultra-small universe (atoms, light photons, chemical bonds). It proves nature at its deepest root is built on probability waves and mysterious instant links called Entanglement—not solid little billiard balls.",
          hi: "क्वांटम भौतिकी अति-सूक्ष्म ब्रह्मांड (परमाणु, प्रकाश कण, रासायनिक बंधन) का नियम है। यह सिद्ध करता है कि प्रकृति की सबसे गहरी जड़ें ठोस कंचे जैसी नहीं, बल्कि संभावना की तरंगों और 'एन्टैंगलमेंट' से बनी हैं।"
        },
        formulaOrSutra: {
          expr: "Before Looking: Wave of Possibilities (ψ)   →   On Measurement: Single Particle Spot",
          note: { en: "The famous Double-Slit mystery—a single electron interferes with itself like a wave.", hi: "डबल-स्लिट प्रयोग का रहस्य — एक अकेला इलेक्ट्रॉन भी तरंग की तरह व्यवहार करता है।" }
        },
        pillars: [
          {
            title: { en: "Superposition (Many At Once)", hi: "सुपरपोज़िशन (एक साथ अनेक संभावनाएँ)" },
            body: { en: "Like a spinning coin that is neither heads nor tails until your hand slaps it down.", hi: "घूमते हुए सिक्के की तरह जो रुकने से पहले न चित है न पट—दोनों की संभावना लिए हुए।" }
          },
          {
            title: { en: "Entanglement (Spooky Twin Connection)", hi: "क्वांटम एन्टैंगलमेंट (जुड़वाँ कण)" },
            body: { en: "Two linked particles stay correlated across kilometers—measuring one immediately reveals the partner's state.", hi: "दो जुड़े हुए कण मीलों दूर रहकर भी एक-दूसरे की स्थिति से तुरंत संबंधित रहते हैं।" }
          }
        ],
        glossary: [
          { term: "Superposition", def: { en: "Quantum state existing as a combination of multiple possibilities simultaneously until measured.", hi: "मापे जाने से पहले एक ही कण का अनेक संभावित अवस्थाओं में एक साथ रहना।" } },
          { term: "Quantum Entanglement", def: { en: "Deep non-local correlation linking two or more quantum particles regardless of distance.", hi: "दो कणों का ऐसा अदृश्य जुड़ाव जो दूरी बढ़ने पर भी बना रहता है।" } }
        ],
        mananaCheck: {
          q: { en: "In the Double-Slit experiment, what happens if you place a detector to watch WHICH slit each electron goes through?", hi: "डबल-स्लिट प्रयोग में यदि आप यह देखने के लिए सेंसर लगा दें कि इलेक्ट्रॉन किस छिद्र से गया, तो क्या होगा?" },
          options: [
            { en: "The wave interference pattern disappears and the electrons behave like ordinary particles.", hi: "तरंग पैटर्न गायब हो जाता है और इलेक्ट्रॉन साधारण कण की तरह व्यवहार करने लगते हैं।" },
            { en: "The electrons speed up to infinite velocity.", hi: "इलेक्ट्रॉन अनंत गति से उड़ने लगते हैं।" }
          ],
          answer: 0,
          rationale: { en: "Gaining 'which-path' information entangles the electron with the detector, collapsing its interference.", hi: "रास्ता मापते ही तरंग-व्यतिकरण समाप्त हो जाता है और कण स्थानीयकृत हो जाता है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic idea of waves, probability, and chemistry bonds.",
          hi: "पूर्व-अपेक्षा: स्तर १ + तरंगों, प्रायिकता और रासायनिक बंधनों की बुनियादी समझ।"
        },
        storyAnalogy: {
          en: "Wait—does 'observer' in quantum physics mean a human soul watching? Not automatically! Any physical interaction (even a stray air molecule bumping an electron) acts as a measurement, scrambling delicate quantum phases in trillionths of a second—a process called Decoherence.",
          hi: "एक ज़रूरी वैज्ञानिक स्पष्टता: क्वांटम में 'प्रेक्षक' का अर्थ हमेशा कोई इंसान देखना नहीं होता! हवा का एक अणु भी यदि इलेक्ट्रॉन से टकरा जाए तो वह नाज़ुक क्वांटम तरंग को बिखेर देता है—इसे 'डिकोहेरेंस' कहते हैं।"
        },
        coreConcept: {
          en: "Every chemical reaction inside your neurons obeys quantum mechanics—enzymes tunnel protons, and visual rhodopsin in your retina catches single photons quantum-mechanically. However, scientists carefully distinguish proven Quantum Biology (photosynthesis coherence, avian magnetoreception via cryptochrome) from speculative Quantum Mind hypotheses.",
          hi: "आपके न्यूरॉनों की हर रासायनिक क्रिया क्वांटम नियमों से चलती है और आँख की रेटिना एक-एक फोटॉन को क्वांटम ढंग से पकड़ती है। किंतु वैज्ञानिक सिद्ध 'क्वांटम जीवविज्ञान' (पक्षी नेविगेशन, प्रकाश-संश्लेषण) और अटकलबाज़ी वाले 'क्वांटम चेतना' दावों के बीच स्पष्ट अंतर रखते हैं।"
        },
        formulaOrSutra: {
          expr: "P(x) = |ψ(x)|²   (Born Rule)   |   Δx · Δp ≥ ħ / 2   (Heisenberg Uncertainty)",
          note: { en: "Max Born's probability density & Heisenberg's fundamental measurement bound.", hi: "बॉर्न का प्रायिकता नियम और हाइज़ेनबर्ग अनिश्चितता सिद्धांत।" }
        },
        pillars: [
          {
            title: { en: "Decoherence: Why Brains Feel Classical", hi: "डिकोहेरेंस: मस्तिष्क सामान्य क्यों दिखता है" },
            body: { en: "Warm, wet brain tissue (~310 K) constantly collides with water ions, destroying macroscopic quantum superposition ultra-fast.", hi: "गर्म और गीले मस्तिष्क (310 K) में जल के अणुओं की टकराहट क्वांटम अवस्था को पलक झपकते तोड़ देती है।" }
          },
          {
            title: { en: "Real Quantum Biology", hi: "प्रमाणित क्वांटम जीवविज्ञान" },
            body: { en: "Migratory birds likely navigate Earth's magnetic field using quantum spin-entangled radical pairs inside retinal cryptochrome proteins.", hi: "प्रवासी पक्षी अपनी आँखों के क्रिप्टोक्रोम प्रोटीन में क्वांटम स्पिन-युग्मन से पृथ्वी का चुंबकीय क्षेत्र पढ़ते हैं।" }
          }
        ],
        glossary: [
          { term: "Decoherence", def: { en: "Loss of quantum interference when a system leaks phase information to its warm environment.", hi: "बाहरी वातावरण से टकराकर क्वांटम तरंग-संयोग का नष्ट हो जाना।" } },
          { term: "Born Rule", def: { en: "Law stating probability of finding a particle equals the squared amplitude |ψ|² of its wavefunction.", hi: "तरंग-फलन के वर्ग |ψ|² से कण मिलने की प्रायिकता बताने वाला नियम।" } }
        ],
        mananaCheck: {
          q: { en: "Why is sustaining long-lived quantum superpositions inside a warm human brain considered very difficult?", hi: "गर्म मानव मस्तिष्क के भीतर लंबे समय तक क्वांटम सुपरपोज़िशन बनाए रखना कठिन क्यों माना जाता है?" },
          options: [
            { en: "Thermal vibrations and water-ion collisions cause rapid environmental decoherence.", hi: "ऊष्मीय कंपन और आयनों की निरंतर टक्कर से तीव्र डिकोहेरेंस हो जाता है।" },
            { en: "Because the brain contains zero electrons.", hi: "क्योंकि मस्तिष्क में कोई इलेक्ट्रॉन नहीं होते।" }
          ],
          answer: 0,
          rationale: { en: "Max Tegmark calculated decoherence times of 10^-13 to 10^-20 seconds for typical neural ions at 310 K.", hi: "मैक्स टेगमार्क की गणना के अनुसार 310 K तापमान पर डिकोहेरेंस अत्यंत तीव्र होता है।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + linear algebra / complex wavefunctions & competing interpretations of QM.",
          hi: "पूर्व-अपेक्षा: स्तर २ + तरंग समीकरण एवं क्वांटम व्याख्याओं (Copenhagen, Many-Worlds) की समझ।"
        },
        storyAnalogy: {
          en: "Physicists agree 100% on the equations—yet fiercely disagree on what they MEAN! Copenhagen treats the wavefunction as a knowledge tool; Everett's Many-Worlds says the universe branches; Bohm suggests a hidden pilot-wave; and Penrose-Hameroff argue gravity-linked collapse in neuronal microtubules triggers moments of consciousness.",
          hi: "भौतिकविद क्वांटम गणित पर १००% सहमत हैं, पर उसके अर्थ पर बंटे हैं! कोपेनहेगन इसे ज्ञान-साधन मानता है; एवरेट कहते हैं ब्रह्मांड शाखाओं में बँटता है; बोहम 'इम्प्लिसिट ऑर्डर' की बात करते हैं; और पेनरोज़-हैमरॉफ न्यूरॉनों की सूक्ष्म-नलिकाओं में 'Orch-OR' का प्रस्ताव रखते हैं।"
        },
        coreConcept: {
          en: "At Master depth, the Measurement Problem arises because Schrödinger's equation evolves deterministically and linearly, yet observations yield single definite outcomes. In Penrose & Hameroff's Orch-OR hypothesis, aromatic π-electron rings inside hydrophobic pockets of neuronal tubulin microtubules supposedly maintain shielded quantum coherence until gravitational self-energy triggers Objective Reduction (τ ≈ ħ / E_G). Most neuroscientists remain skeptical due to decoherence, though recent experimental studies on anesthesia dampening optical superradiance in microtubules keep the debate scientifically testable.",
          hi: "मास्टर स्तर पर 'मापन समस्या' यह है कि श्रोडिंगर समीकरण सतत और रेखीय है, फिर भी मापन में केवल एक परिणाम मिलता है। पेनरोज़-हैमरॉफ की Orch-OR परिकल्पना मानती है कि ट्यूबुलिन सूक्ष्म-नलिकाओं के हाइड्रोफोबिक पॉकेट्स में क्वांटम सुसंगतता गुरुत्वाकर्षण-संकुचन (τ ≈ ħ / E_G) से चेतन क्षण रचती है। अधिकांश वैज्ञानिक डिकोहेरेंस के कारण संशय में हैं, फिर भी एनेस्थीसिया व सुपररेडिएंस प्रयोग इसे परख रहे हैं।"
        },
        formulaOrSutra: {
          expr: "iħ ∂ψ/∂t = Ĥψ   (Unitary)   vs.   τ ≈ ħ / E_G   (Penrose Objective Reduction)",
          note: { en: "Unitary quantum evolution versus proposed gravitational collapse threshold.", hi: "श्रोडिंगर का एकात्मक विकास बनाम पेनरोज़ का गुरुत्वीय संकुचन समय-मान।" }
        },
        pillars: [
          {
            title: { en: "Orch-OR vs. Tegmark Critique", hi: "Orch-OR बनाम टेगमार्क की आलोचना" },
            body: { en: "Tegmark argued microtubule superpositions decohere in ~10^-13 s (far shorter than 25 ms gamma cycles); Hameroff countered that ordered actin-gel water & aromatic shielding may extend coherence.", hi: "टेगमार्क ने ~10^-13 सेकंड में डिकोहेरेंस बताया; हैमरॉफ ने क्रिस्टलीय जल-कवच से बचाव का तर्क दिया।" }
          },
          {
            title: { en: "Posner Molecules (Matthew Fisher's Spin Proposal)", hi: "पॉज़्नर अणु (मैथ्यू फिशर का न्यूक्लियर-स्पिन प्रस्ताव)" },
            body: { en: "Instead of fragile electron states, phosphorus-31 nuclear spins inside calcium-phosphate Posner clusters could remain coherent for seconds—explaining lithium isotope effects on mood.", hi: "इलेक्ट्रॉन के बजाय फॉस्फोरस-३१ के नाभिकीय स्पिन सेकंडों तक सुरक्षित रह सकते हैं।" }
          }
        ],
        glossary: [
          { term: "Orch-OR", def: { en: "Orchestrated Objective Reduction—Penrose & Hameroff's controversial microtubule quantum consciousness theory.", hi: "पेनरोज़ व हैमरॉफ का सूक्ष्म-नलिका आधारित क्वांटम चेतना सिद्धांत।" } },
          { term: "Measurement Problem", def: { en: "Puzzle of how/why deterministic quantum superpositions yield single definite classical outcomes.", hi: "यह पहेली कि बहु-संभावित क्वांटम तरंग मापन पर एक निश्चित परिणाम कैसे बनती है।" } }
        ],
        mananaCheck: {
          q: { en: "Why did Matthew Fisher propose 31P nuclear spins in Posner clusters as a more plausible neural qubit than electron superposition?", hi: "मैथ्यू फिशर ने इलेक्ट्रॉन के बजाय 31P नाभिकीय स्पिन को मस्तिष्क में अधिक टिकाऊ क्यूबिट क्यों बताया?" },
          options: [
            { en: "Nuclear spins couple far more weakly to electric thermal noise, yielding dramatically longer coherence times.", hi: "क्योंकि नाभिकीय स्पिन विद्युत ऊष्मीय शोर से बहुत कम प्रभावित होते हैं, जिससे उनकी सुसंगतता अधिक समय टिकती है।" },
            { en: "Because phosphorus glows in the dark inside skulls.", hi: "क्योंकि फॉस्फोरस खोपड़ी के अंदर अंधेरे में चमकता है।" }
          ],
          answer: 0,
          rationale: { en: "Spin-1/2 nuclei have no electric quadrupole moment and weak magnetic coupling, shielding quantum states from water dipoles.", hi: "स्पिन-1/2 नाभिक पानी के विद्युत द्विध्रुवों के शोर से सुरक्षित रहते हैं।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + Von Neumann Chain, Wigner's Friend paradox, QBism, & Vedantic Witness parallels.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + वॉन न्यूमैन श्रृंखला, विग्नर फ्रेंड विरोधाभास और वेदांत-क्वांटम संवाद।"
        },
        storyAnalogy: {
          en: "Erwin Schrödinger—creator of the quantum wave equation itself—was deeply immersed in the Upanishads! In his book 'What Is Life?' & 'My View of the World', he wrote that consciousness is a singular field ('in truth there is only one mind')—echoing 'Tat Tvam Asi', while carefully never claiming mysticism substitutes for mathematical physics.",
          hi: "क्वांटम तरंग समीकरण के जनक एर्विन श्रोडिंगर स्वयं उपनिषदों के गहन अध्येता थे! उन्होंने लिखा कि 'चेतना बहुवचन में नहीं, सदा एकवचन (Singular) है'—जो 'तत्त्वमसि' की गूँज है—यद्यपि वे भौतिक गणित और दर्शन की सीमाओं को स्पष्ट अलग रखते थे।"
        },
        coreConcept: {
          en: "At the PhD frontier, the 'Extended Wigner's Friend' theorems (Frauchiger–Renner 2018; Bong et al. 2020 Local Friendliness inequality) prove that quantum theory cannot simultaneously preserve (1) absoluteness of observed events, (2) locality, and (3) no-superdeterminism. Meanwhile, QBism (Quantum Bayesianism) treats |ψ⟩ not as a physical wave out there, but as an agent's personal betting probability updating on experience—bringing participatory epistemology ('It from Bit', Wheeler; 'observer-participancy') into sharp mathematical focus alongside non-dual Witness ontology without conflating quantum mechanics with pseudoscientific 'quantum healing'.",
          hi: "PhD स्तर पर 'विग्नर के मित्र' (Frauchiger–Renner, Local Friendliness 2020) प्रमेय सिद्ध करते हैं कि क्वांटम सिद्धांत में घटनाओं की निरपेक्षता, स्थानिकता और स्वतंत्र चयन—ये तीनों एक साथ सत्य नहीं हो सकते। वहीं QBism तरंग-फलन को भौतिक वस्तु नहीं बल्कि अनुभव करने वाले कर्ता के ज्ञान-अद्यतन के रूप में देखता है। यहाँ वैज्ञानिक सटीकता के साथ उपनिषदीय 'साक्षी-चेतना' का दार्शनिक संवाद होता है, बिना किसी सस्ते 'क्वांटम मिस्टिसिज़्म' में फँसे।"
        },
        formulaOrSutra: {
          expr: "Local Friendliness: P(a,b|x,y) = ∑_λ P(λ) P(a|x,λ) P(b|y,λ)   (Violated in QM)   |   सर्वं खल्विदं ब्रह्म",
          note: { en: "Bong et al. (Nature Physics 2020) no-go theorem on observer-independent facts vs. non-dual unity.", hi: "बॉन्ग आदि (2020) का प्रेक्षक-निरपेक्ष तथ्यों पर नो-गो प्रमेय एवं अद्वैत एकता।" }
        },
        pillars: [
          {
            title: { en: "Von Neumann's Heisenberg Cut & Infinite Regress", hi: "वॉन न्यूमैन का हाइज़ेनबर्ग कट" },
            body: { en: "Where does quantum superposition end and definite classical fact begin? Shifting the cut outward across ruler, retina, and cortex always leaves the observing subject outside.", hi: "मापन-यंत्र से रेटिना और कॉर्टेक्स तक कट को आगे बढ़ाते जाने पर भी अंततः अनुभव करने वाला 'द्रष्टा' बाहर ही खड़ा रहता है।" }
          },
          {
            title: { en: "Bohm's Implicate Order & Relational QM", hi: "बोहम का इम्प्लिसिट ऑर्डर और रिलेशनल QM" },
            body: { en: "Carlo Rovelli's Relational QM holds that properties exist only in interactions between systems—strikingly resonant with Buddhist Pratītyasamutpāda (dependent origination).", hi: "रोवेली के रिलेशनल QM में गुण केवल परस्पर संबंध में प्रकट होते हैं—जो बौद्ध 'प्रतीत्यसमुत्पाद' से गहरा साम्य रखता है।" }
          }
        ],
        glossary: [
          { term: "QBism (Quantum Bayesianism)", def: { en: "Interpretation where quantum states encode an agent's subjective degrees of belief about future measurement experiences.", hi: "वह व्याख्या जहाँ क्वांटम अवस्था किसी अनुभवी कर्ता की व्यक्तिगत प्रायिकता-अपेक्षा को दर्शाती है।" } },
          { term: "Wigner's Friend Paradox", def: { en: "Thought experiment exposing contradictions when an outer super-observer treats an inner observer + lab as a coherent quantum system.", hi: "दो स्तरों के प्रेक्षकों के बीच क्वांटम तथ्य की सापेक्षता उजागर करने वाला प्रयोग।" } }
        ],
        mananaCheck: {
          q: { en: "What is the key scientific discipline when relating Quantum Physics to Consciousness?", hi: "क्वांटम भौतिकी और चेतना को जोड़ते समय सबसे ज़रूरी वैज्ञानिक अनुशासन क्या है?" },
          options: [
            { en: "Distinguishing rigorous open questions (measurement problem, decoherence, Local Friendliness) from unsupported claims that 'quantum = anything magical'.", hi: "कठोर वैज्ञानिक प्रश्नों (मापन समस्या, डिकोहेरेंस) को बिना प्रमाण वाले 'जादुई क्वांटम' दावों से स्पष्ट अलग रखना।" },
            { en: "Claiming thoughts immediately move planets via telekinesis.", hi: "यह दावा करना कि विचार तुरंत ग्रहों को हिला देते हैं।" }
          ],
          answer: 0,
          rationale: { en: "True PhD & Rishi rigor honors both empirical decoherence bounds and deep epistemic paradoxes without pseudoscience.", hi: "सच्चा वैज्ञानिक व ऋषि विवेक छद्म-विज्ञान से बचते हुए वास्तविक रहस्यों का अन्वेषण करता है।" }
        }
      }
    }
  }
];
