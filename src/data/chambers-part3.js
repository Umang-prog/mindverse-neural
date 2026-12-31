/**
 * Chambers 7–9:
 * 7. Philosophy of Mind & Metaphysics (East + West)
 * 8. Brainwaves, Meditation & Altered States
 * 9. Chetna (Pure Consciousness), Witness & Turiya
 */

export const CHAMBERS_PART_3 = [
  {
    id: "philosophy",
    order: 7,
    regionName: { en: "Philosophical Prism (DLPFC)", hi: "दार्शनिक प्रिज्म (तत्वमीमांसा)" },
    title: { en: "Philosophy of Mind & Reality", hi: "मन और अस्तित्व का दर्शनशास्त्र" },
    shortPin: { en: "Philosophy", hi: "दर्शनशास्त्र" },
    themeColor: "#67e8f9",
    badgeIcon: "💎",
    essence: {
      en: "The Hard Problem of Qualia: Physicalism, Dualism, Panpsychism, Nyaya & Advaita.",
      hi: "अनुभूति (Qualia) की कठिन समस्या: भौतिकवाद, द्वैतवाद, सर्वचेतनवाद, न्याय और अद्वैत।"
    },
    objectTitle: {
      en: "3D Epistemic Prism & Möbius Loop",
      hi: "३D ज्ञान-प्रिज्म और मोबियस चक्र"
    },
    labControls: [
      { type: "range", param: "prismAngle", min: 0, max: 6.28, step: 0.1, default: 0, label: { en: "Rotate Philosophical Lens", hi: "दार्शनिक दृष्टि घुमाएँ" } }
    ],
    connections: [
      { targetId: "neuroscience", reason: { en: "Can 86B firing neurons explain the redness of red?", hi: "क्या न्यूरॉन संकेतों से 'लाल रंग की अनुभूति' समझाई जा सकती है?" } },
      { targetId: "upanishads", reason: { en: "Upanishads & Samkhya forged South Asia's deep mind philosophies", hi: "उपनिषद और सांख्य भारतीय मन-दर्शन की आधारशिला हैं" } },
      { targetId: "chetna", reason: { en: "All mind-body debates converge on the nature of Chetna", hi: "समस्त दार्शनिक प्रश्न अंततः चेतना के स्वरूप पर मिलते हैं" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior philosophy — just taste an orange or look at the blue sky and ask 'what is feeling?'",
          hi: "पूर्व-ज्ञान: कुछ नहीं — बस संतरा चखें या नीला आकाश देखें और पूछें 'यह अनुभव क्या है?'"
        },
        storyAnalogy: {
          en: "Suppose a brilliant blind scientist learns EVERY chemical formula and wavelength of a sunset—450 nm blue, 650 nm red, every neuron firing. Yet if she suddenly sees for the first time, she learns something brand new: what red actually FEELS like! Philosophers call that raw inner feeling 'Qualia'.",
          hi: "मान लें एक वैज्ञानिक जन्म से दृष्टिहीन है, पर उसने सूर्यास्त के हर रंग की तरंग-दैर्ध्य और मस्तिष्क के सारे रसायन रट लिए हैं। फिर भी यदि उसकी आँखें पहली बार खुलें, तो वह कुछ बिल्कुल नया जानेगी—लाल रंग असल में 'महसूस' कैसा होता है! इसी आंतरिक अनुभूति को दर्शनशास्त्र में 'क्वालिया' (Qualia) कहते हैं।"
        },
        coreConcept: {
          en: "Philosophy asks the biggest human questions that lab microscopes alone can't measure: How does wet gray brain meat produce the taste of mango, music, love, and pain? Is mind made of matter, or is consciousness equally fundamental?",
          hi: "दर्शनशास्त्र वह बड़ा प्रश्न पूछता है जिसे केवल माइक्रोस्कोप से नहीं मापा जा सकता: मस्तिष्क की कोशिकाओं से आम का स्वाद, संगीत, प्रेम और पीड़ा का अनुभव कैसे पैदा होता है?"
        },
        formulaOrSutra: {
          expr: "Objective Brain Scan (3rd Person)   ≠?   Subjective Experience / Qualia (1st Person)",
          note: { en: "Frank Jackson's 'Mary's Room' & Thomas Nagel's 'What Is It Like to Be a Bat?'", hi: "फ्रैंक जैक्सन का 'मेरीज़ रूम' प्रयोग — जानकारी बनाम प्रत्यक्ष अनुभूति।" }
        },
        pillars: [
          {
            title: { en: "Physicalism vs. Dualism", hi: "भौतिकवाद बनाम द्वैतवाद" },
            body: { en: "Physicalism says mind = brain activity; Dualism (Descartes & Samkhya) says matter and awareness are fundamentally distinct.", hi: "भौतिकवाद कहता है मन केवल मस्तिष्क है; द्वैतवाद कहता है जड़ पदार्थ और चेतना दो भिन्न तत्व हैं।" }
          },
          {
            title: { en: "Six Indian Darśanas (Ṣaḍ-Darśana)", hi: "भारतीय षड्दर्शन परंपरा" },
            body: { en: "Nyaya (logic), Vaisheshika (atoms), Samkhya (25 realities), Yoga (mind training), Mimamsa (action/language), Vedanta (non-dual unity).", hi: "न्याय, वैशेषिक, सांख्य, योग, मीमांसा और वेदांत—सत्य को परखने की ६ महान भारतीय दृष्टियाँ।" }
          }
        ],
        glossary: [
          { term: "Qualia (अनुभूति-गुण)", def: { en: "The raw subjective quality of an experience (the hurt of pain, the sweetness of sugar).", hi: "किसी अनुभव का निजी, आंतरिक अहसास (जैसे मिठास या पीड़ा का स्वाद)।" } },
          { term: "Epistemology (प्रमाण-शास्त्र)", def: { en: "The branch of philosophy studying how we know what is true (perception, logic, testimony).", hi: "ज्ञान के प्रामाणिक साधनों (प्रत्यक्ष, अनुमान, शब्द) का अध्ययन करने वाला शास्त्र।" } }
        ],
        mananaCheck: {
          q: { en: "In the 'Mary's Room' thought experiment, what does Mary's surprise upon seeing red illustrate?", hi: "'मेरी के कमरे' वाले प्रयोग में पहली बार लाल रंग देखने पर मेरी का आश्चर्य क्या दर्शाता है?" },
          options: [
            { en: "Knowing every physical fact about color wavelengths is not the same as experiencing subjective Qualia.", hi: "रंग के सारे भौतिक नियम जानना और स्वयं रंग को महसूस करना (Qualia) दो अलग बातें हैं।" },
            { en: "Color blindness cannot be studied scientifically.", hi: "रंगों का वैज्ञानिक अध्ययन असंभव है।" }
          ],
          answer: 0,
          rationale: { en: "Mary possessed complete third-person physical knowledge yet lacked first-person phenomenal acquaintance.", hi: "भौतिक जानकारी पूर्ण होने पर भी प्रथम-व्यक्ति अनुभूति शेष रह जाती है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic logic (cause-effect, correlation vs. identity).",
          hi: "पूर्व-अपेक्षा: स्तर १ + कार्य-कारण और सह-संबंध बनाम एकात्मता का तर्क।"
        },
        storyAnalogy: {
          en: "David Chalmers divided consciousness questions into 'Easy Problems' (how does the brain focus, sleep, or speak?—hard engineering, solvable by neuroscience) and 'The Hard Problem': WHY does all that electrical wiring feel like anything from the inside instead of running in the dark?",
          hi: "डेविड चाल्मर्स ने चेतना के प्रश्नों को दो भागों में बाँटा: 'आसान समस्याएँ' (मस्तिष्क कैसे ध्यान लगाता या बोलता है—जो विज्ञान हल कर लेगा) और 'कठिन समस्या': इतनी सारी बिजली और रसायनों के भीतर से 'मैं हूँ और महसूस कर रहा हूँ' का अनुभव क्यों उठता है?"
        },
        coreConcept: {
          en: "Compare the four great philosophical maps of mind: (1) Emergent Physicalism (consciousness emerges from complex neural information), (2) Illusionism (Daniel Dennett/Keith Frankish: phenomenal 'qualia' are user-illusion representations), (3) Panpsychism (proto-experience is woven into fundamental matter), and (4) Samkhya/Advaita (Purusha/Brahman is primary; Prakriti/mind is its objective expression).",
          hi: "चार प्रमुख दार्शनिक दृष्टिकोण: (१) भौतिकवाद (जटिल न्यूरॉन से चेतना का उदय), (२) इल्यूज़निज़्म (क्वालिया एक संज्ञानात्मक उपयोगकर्ता-भ्रम है), (३) सर्वचेतनवाद / पैनसाइकिज़्म (सूक्ष्म अनुभव प्रकृति के मूल कणों में निहित है), और (४) सांख्य/अद्वैत (चेतना मूल है, पदार्थ उसकी अभिव्यक्ति)।"
        },
        formulaOrSutra: {
          expr: "Easy Problems = Neural Functions   |   Hard Problem = Why Experience Exists At All?",
          note: { en: "David Chalmers (1995) Explanatory Gap & Indian Nyaya-Buddhist Pramāṇa debates.", hi: "चाल्मर्स की 'व्याख्यात्मक खाई' और भारतीय दर्शन का प्रमाण-विमर्श।" }
        },
        pillars: [
          {
            title: { en: "Functionalism & Silicon Minds", hi: "फंक्शनलिज़्म और कृत्रिम बुद्धिमत्ता (AI)" },
            body: { en: "If consciousness depends only on functional information patterns, could an AI feel? Searle's Chinese Room argues syntax ≠ understanding.", hi: "क्या सटीक पैटर्न दोहराने वाला AI महसूस कर सकता है? जॉन सर्ल का 'चाइनीज़ रूम' कहता है नियम जानना ≠ अर्थ समझना।" }
          },
          {
            title: { en: "Nyaya Pramāṇa Rigor", hi: "न्याय दर्शन का प्रमाण-विज्ञान" },
            body: { en: "Indian philosophy insisted every claim pass 4 epistemic tests: Pratyaksha (perception), Anumana (inference), Upamana (analogy), Shabda (reliable testimony).", hi: "भारतीय चिंतन हर सिद्धांत को प्रत्यक्ष, अनुमान, उपमान और शब्द की कसौटी पर कसता है।" }
          }
        ],
        glossary: [
          { term: "Hard Problem", def: { en: "Challenge of explaining why and how physical brain processes give rise to subjective inner experience.", hi: "यह प्रश्न कि भौतिक मस्तिष्क क्रियाओं से आंतरिक आत्मनिष्ठ अनुभव कैसे जन्म लेता है।" } },
          { term: "Panpsychism", def: { en: "View that mentality or proto-experience is a fundamental, ubiquitous feature of physical reality.", hi: "वह सिद्धांत कि चेतना या अनुभव का सूक्ष्म अंश समूचे ब्रह्मांड के मूल में व्याप्त है।" } }
        ],
        mananaCheck: {
          q: { en: "What does John Searle's 'Chinese Room' thought experiment challenge?", hi: "जॉन सर्ल का 'चाइनीज़ रूम' प्रयोग किस मान्यता को चुनौती देता है?" },
          options: [
            { en: "The claim that merely shuffling symbols by rules (syntax) automatically creates genuine conscious understanding (semantics).", hi: "इस दावे को कि केवल नियमों से शब्द जोड़ देने (Syntax) से सच्ची समझ और चेतना (Semantics) आ जाती है।" },
            { en: "The existence of human language.", hi: "मानव भाषा के अस्तित्व को।" }
          ],
          answer: 0,
          rationale: { en: "Searle showed rule-following computation alone may lack intrinsic intentionality and conscious meaning.", hi: "नियमबद्ध गणना मात्र से आंतरिक अर्थ-बोध स्वतः सिद्ध नहीं होता।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + Phenomenology (Husserl, Merleau-Ponty) & Buddhist-Vedantic dialectics.",
          hi: "पूर्व-अपेक्षा: स्तर २ + फेनोमेनोलॉजी और बौद्ध-वेदांत शास्त्रार्थ की समझ।"
        },
        storyAnalogy: {
          en: "Nagarjuna (2nd CE) dropped a philosophical bombshell called Śūnyatā (Emptiness): nothing exists with isolated, independent self-essence (Svabhāva)—everything arises in mutual interdependence (Pratītyasamutpāda), including the brain, the world, and the ego!",
          hi: "आचार्य नागार्जुन ने द्वितीय शताब्दी में 'शून्यता' का क्रांतिकारी तर्क दिया: कोई भी वस्तु स्वतंत्र 'स्वभाव' से नहीं टिकती—मस्तिष्क, जगत और अहं सभी 'प्रतीत्यसमुत्पाद' (परस्पर निर्भरता) से उत्पन्न होते हैं।"
        },
        coreConcept: {
          en: "At Master depth, we examine the Combination Problem of Panpsychism (how do billions of micro-conscious quarks fuse into one unified human experience?), Nagarjuna's Madhyamaka Catuṣkoṭi (tetralemma rejecting extremes of eternalism and nihilism), and Francisco Varela's Neurophenomenology—building reciprocal constraints between disciplined first-person observation and third-person dynamical neuroscience.",
          hi: "मास्टर स्तर पर पैनसाइकिज़्म की 'संयोजन समस्या' (करोड़ों सूक्ष्म कणों की चेतना मिलकर एक 'मैं' कैसे बनती है?), नागार्जुन की चतुष्कोटि (न शाश्वतवाद न उच्छेदवाद) और फ्रांसिस्को वारेला की 'न्यूरोफेनोमेनोलॉजी' (प्रथम-व्यक्ति ध्यान अनुभव और तृतीय-व्यक्ति न्यूरोसाइंस का सेतु) का अध्ययन होता है।"
        },
        formulaOrSutra: {
          expr: "Pratītyasamutpāda: If X, then Y; no independent Svabhāva   |   Neurophenomenology: 1stP ⇄ 3rdP",
          note: { en: "Nagarjuna's Mūlamadhyamakakārikā & Varela's reciprocal epistemic bridge.", hi: "नागार्जुन का प्रतीत्यसमुत्पाद और वारेला का न्यूरोफेनोमेनोलॉजी सेतु।" }
        },
        pillars: [
          {
            title: { en: "Enactivism & Embodied Cognition", hi: "एनएक्टिविज़्म और शरीरबद्ध संज्ञान" },
            body: { en: "Mind is not trapped inside the skull like software in hardware; cognition is enacted dynamically across brain–body–world coupling.", hi: "मन खोपड़ी में बंद सॉफ्टवेयर नहीं—वह मस्तिष्क, शरीर और पर्यावरण के जीवंत संवाद में घटित होता है।" }
          },
          {
            title: { en: "Cārvāka vs. Vedānta Debate", hi: "चार्वाक बनाम वेदांत शास्त्रार्थ" },
            body: { en: "Ancient Indian materialism (Charvaka) argued consciousness emerges from bodily elements like fermentation in wine—sparking brilliant rebuttals by Shankara & Dharmakirti.", hi: "प्राचीन चार्वाक दर्शन ने चेतना को शरीर-तत्वों का सह-उत्पाद माना, जिसका शंकराचार्य व धर्मकीर्ति ने सूक्ष्म खंडन किया।" }
          }
        ],
        glossary: [
          { term: "Śūnyatā (शून्यता)", def: { en: "Absence of isolated, self-sufficient essence; things exist only relationally.", hi: "स्वतंत्र एकाकी स्वभाव का अभाव—सब कुछ परस्पर संबंध में अस्तित्वमान है।" } },
          { term: "Combination Problem", def: { en: "Challenge for panpsychism: how micro-subjects combine into one macro-subject.", hi: "सूक्ष्म कणों के अनुभव मिलकर एक समग्र मानवीय अनुभव कैसे बनते हैं।" } }
        ],
        mananaCheck: {
          q: { en: "What is the core innovation of Varela's Neurophenomenology?", hi: "वारेला की 'न्यूरोफेनोमेनोलॉजी' का मुख्य नवाचार क्या है?" },
          options: [
            { en: "Training subjects in rigorous first-person attention so subtle lived reports guide and constrain third-person brain-wave analysis.", hi: "प्रथम-व्यक्ति सूक्ष्म अनुभव-रिपोर्ट और तृतीय-व्यक्ति मस्तिष्क विश्लेषण को परस्पर मार्गदर्शक बनाना।" },
            { en: "Replacing EEG machines with astrology.", hi: "EEG मशीनों को ज्योतिष से बदल देना।" }
          ],
          answer: 0,
          rationale: { en: "Neither pure brain scans nor untrained introspection alone bridges the explanatory gap.", hi: "दोनों दृष्टियों का अनुशासित संवाद ही व्याख्यात्मक खाई को पाटता है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + Analytic Metaphysics (Russellian Monism, Analytic Idealism) & Vedanta/Madhyamaka.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + रसेलियन मोनिज़्म, एनालिटिक आइडियलिज़्म एवं वेदांत-माध्यमिक संवाद।"
        },
        storyAnalogy: {
          en: "Bertrand Russell noticed physics only tells us what matter DOES (mass, charge, spin—extrinsic relations), never what matter IS intrinsically in itself. Russellian Monism & Bernardo Kastrup's Analytic Idealism suggest that intrinsic nature IS phenomenal experience—physics describes what consciousness looks like from the outside!",
          hi: "बर्ट्रेंड रसेल ने देखा कि भौतिकी केवल यह बताती है कि पदार्थ क्या 'करता' है (द्रव्यमान, आवेश), पर वह भीतर से स्वयं में क्या 'है' यह नहीं बताती। रसेलियन मोनिज़्म और एनालिटिक आइडियलिज़्म के अनुसार पदार्थ का आंतरिक स्वरूप ही चेतना है—भौतिकी चेतना का बाहरी रूप है!"
        },
        coreConcept: {
          en: "At the PhD & Rishi frontier, Analytic Idealism, Cosmopsychism (decombination from a universal conscious field rather than bottom-up combination), and Advaita Vedanta's Vivartavāda converge on a parsimonious ontology: instead of multiplying two irreconcilable substances (matter + mind), reality's sole primitive is conscious subjectivity, with brains acting as localized dissociation boundaries (analogue to Hoffman's Conscious Realism & Markov-blanket interfaces). Yet rigorous philosophy demands testing each model against neural lesion dissociations (how localized damage selectively removes color, faces, or agency).",
          hi: "PhD व ऋषि सीमा पर 'कॉस्मोसाइकिज़्म' (ब्रह्मांडीय चेतना के विभेदन से व्यक्तिगत मन), एनालिटिक आइडियलिज़्म और अद्वैत वेदांत का 'विवर्तवाद' एक सरल सिद्धांत पर मिलते हैं: जड़ और चेतन दो अलग सत्ता मानने के बजाय चेतना ही मूल आधार है, और मस्तिष्क उसका स्थानीयकृत इंटरफ़ेस (डोनल्ड हॉफमैन / मार्कोव सीमा) है। साथ ही, एक सच्चा दार्शनिक इसे मस्तिष्क चोट (Lesion) के आँकड़ों से निरंतर परखता है।"
        },
        formulaOrSutra: {
          expr: "Cosmopsychism (Top-Down Decombination) ⇄ Vivartavāda (एकमेवाद्वितीयम्)   vs.   Emergentism",
          note: { en: "Top-down universal field grounding vs. bottom-up physical emergence.", hi: "शीर्ष-से-तल ब्रह्मांडीय चेतना बनाम तल-से-शीर्ष भौतिक उद्भव।" }
        },
        pillars: [
          {
            title: { en: "Interface Theory of Perception (Donald Hoffman)", hi: "प्रत्यक्ष का इंटरफ़ेस सिद्धांत (हॉफमैन)" },
            body: { en: "Evolutionary game theory simulations ('Fitness Beats Truth') show perception evolved as a survival desktop UI—not a literal mirror of ultimate ontology.", hi: "विकासवादी सिमुलेशन दिखाते हैं कि इंद्रियाँ सत्य का दर्पण नहीं, बल्कि जीवन-रक्षा का डेस्कटॉप इंटरफ़ेस हैं।" }
          },
          {
            title: { en: "The Lesion Constraint Test", hi: "मस्तिष्क क्षति (Lesion) की कसौटी" },
            body: { en: "Any non-materialist theory must explain why damaging fusiform gyrus erases face recognition while preserving everything else—via filter/dissociation localization.", hi: "हर चेतना-सिद्धांत को यह समझाना होगा कि मस्तिष्क के खास भाग की क्षति से विशिष्ट अनुभव क्यों लुप्त होता है।" }
          }
        ],
        glossary: [
          { term: "Cosmopsychism", def: { en: "View that universal consciousness is fundamental and individual minds arise via top-down individuation/dissociation.", hi: "वह मत कि समग्र ब्रह्मांडीय चेतना मूल है और व्यक्तिगत मन उसी के स्थानीयकरण से बनते हैं।" } },
          { term: "Vivartavāda (विवर्तवाद)", def: { en: "Advaita principle that unchanging absolute reality appears as diverse forms without undergoing real transformation.", hi: "अपरिवर्तनीय ब्रह्म का बिना विकृत हुए जगत रूप में प्रतीत होना (जैसे रस्सी में सर्प प्रतीति)।" } }
        ],
        mananaCheck: {
          q: { en: "How does Cosmopsychism avoid the classic 'Combination Problem' of bottom-up panpsychism?", hi: "कॉस्मोसाइकिज़्म पारंपरिक पैनसाइकिज़्म की 'संयोजन समस्या' से कैसे बचता है?" },
          options: [
            { en: "By starting with one unified fundamental conscious field and asking how local boundaries individuate it, rather than gluing tiny dust-minds together.", hi: "छोटे कणों को जोड़ने के बजाय एक अखंड मूल चेतना-क्षेत्र के स्थानीय विभेदन से शुरुआत करके।" },
            { en: "By claiming quarks are smarter than PhDs.", hi: "यह कहकर कि क्वार्क PhD विद्वानों से अधिक बुद्धिमान हैं।" }
          ],
          answer: 0,
          rationale: { en: "Top-down decombination mirrors how a single dreaming mind splits into multiple dream characters—no impossible mental glue required.", hi: "एक ही स्वप्न देखने वाला मन जैसे अनेक पात्र रच लेता है, उसी तरह अखंड चेतना स्थानीय रूप धरती है।" }
        }
      }
    }
  },

  {
    id: "brainwaves",
    order: 8,
    regionName: { en: "Brainwave Observatory", hi: "मस्तिष्क तरंग वेधशाला" },
    title: { en: "Brainwaves, Dhyana & Consciousness States", hi: "मस्तिष्क तरंगें, ध्यान और समाधि विज्ञान" },
    shortPin: { en: "Brainwaves", hi: "तरंगें व ध्यान" },
    themeColor: "#34d399",
    badgeIcon: "〰",
    essence: {
      en: "From Delta deep sleep & Alpha calm to 40 Hz Gamma insight and meditative stillness.",
      hi: "डेल्टा गहन निद्रा और अल्फा शांति से लेकर ४० Hz गामा अंतर्दृष्टि और ध्यान की स्थिरता तक।"
    },
    objectTitle: {
      en: "3D 5-Channel EEG Oscilloscope Ribbons",
      hi: "३D ५-चैनल EEG तरंग क्षेत्र"
    },
    labControls: [
      {
        type: "pills",
        param: "waveBand",
        default: "alpha",
        options: [
          { value: "delta", label: { en: "Delta (2 Hz)", hi: "डेल्टा" } },
          { value: "theta", label: { en: "Theta (6 Hz)", hi: "थीटा" } },
          { value: "alpha", label: { en: "Alpha (10 Hz)", hi: "अल्फा" } },
          { value: "beta", label: { en: "Beta (20 Hz)", hi: "बीटा" } },
          { value: "gamma", label: { en: "Gamma (40 Hz)", hi: "गामा" } },
          { value: "samadhi", label: { en: "Dhyana Stillness", hi: "समाधि शांत" } }
        ]
      }
    ],
    connections: [
      { targetId: "neuroscience", reason: { en: "Thalamocortical loops orchestrate synchronized rhythmic firing", hi: "थैलेमोकॉर्टिकल लूप मस्तिष्क तरंगों की लय बनाते हैं" } },
      { targetId: "subconscious", reason: { en: "Theta & Delta open gates to subconscious consolidation", hi: "थीटा और डेल्टा तरंगें अवचेतन व गहन निद्रा के द्वार हैं" } },
      { targetId: "chetna", reason: { en: "40 Hz Gamma synchrony accompanies deep non-dual compassion & Samadhi", hi: "४० Hz गामा समकालिकता करुणा और गहन ध्यान में देखी गई है" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior science — think of ocean waves or musical rhythm speeds.",
          hi: "पूर्व-ज्ञान: कुछ नहीं — बस समुद्र की धीमी-तेज़ लहरों और संगीत की ताल की कल्पना करें।"
        },
        storyAnalogy: {
          en: "Just like a crowd clapping in unison creates a loud rhythm you can hear from outside a stadium, millions of neurons firing together create gentle electrical music called Brainwaves! Slow rolling waves happen in deep sleep (Delta); calm relaxing waves flow when you close your eyes and breathe (Alpha); fast sparkling waves flash during 'Aha!' moments (Gamma).",
          hi: "जैसे स्टेडियम में हजारों लोग एक साथ ताली बजाएँ तो बाहर तक गूँज सुनाई देती है, वैसे ही लाखों न्यूरॉनों के एक साथ चमकने से विद्युत संगीत बनता है—जिसे 'मस्तिष्क तरंगें' कहते हैं! गहरी नींद में धीमी डेल्टा लहरें, आँख बंद कर शांत होने पर अल्फा लहरें, और अचानक 'आहा!' समझ आने पर तेज़ गामा चमक उठती है।"
        },
        coreConcept: {
          en: "Doctors measure these rhythms painlessly from outside the scalp using an EEG cap (electroencephalogram). Learning to notice your breath shifts noisy scattered Beta stress into smooth Alpha-Theta clarity.",
          hi: "डॉक्टर सिर के बाहर EEG सेंसर लगाकर बिना किसी दर्द के इन तरंगों को मापते हैं। श्वास पर ध्यान देने से बिखरी हुई तनावपूर्ण बीटा तरंगें शांत अल्फा-थीटा लय में बदल जाती हैं।"
        },
        formulaOrSutra: {
          expr: "δ Delta (0.5–4 Hz)  <  θ Theta (4–8 Hz)  <  α Alpha (8–13 Hz)  <  β Beta (13–30 Hz)  <  γ Gamma (30–100 Hz)",
          note: { en: "1 Hz = 1 synchronized neural wave cycle per second.", hi: "1 Hz = प्रति सेकंड एक समकालिक तंत्रिका तरंग चक्र।" }
        },
        pillars: [
          {
            title: { en: "Alpha: The Gateway Bridge", hi: "अल्फा: चेतना का शांति-सेतु" },
            body: { en: "Closing your eyes immediately boosts occipital Alpha (10 Hz), silencing visual clutter and refreshing attention.", hi: "आँखें बंद करते ही अल्फा (10 Hz) तरंग बढ़ती है, जिससे मानसिक थकान और दृश्य शोर कम होता है।" }
          },
          {
            title: { en: "Gamma: The 'Aha!' Spark", hi: "गामा: 'आहा!' अंतर्दृष्टि की चमक" },
            body: { en: "Right before solving a riddle or feeling deep compassion, distant brain zones lock into ~40 Hz Gamma harmony.", hi: "पहेली सुलझाने या गहरी करुणा के क्षण से ठीक पहले मस्तिष्क ४० Hz गामा लय में जुड़ जाता है।" }
          }
        ],
        glossary: [
          { term: "EEG (इलेक्ट्रोएन्सेफलोग्राम)", def: { en: "Non-invasive scalp recording of collective postsynaptic electrical oscillations.", hi: "सिर की त्वचा से मस्तिष्क की सामूहिक विद्युत तरंगों को मापने की तकनीक।" } },
          { term: "Dhyāna (ध्यान)", def: { en: "Sustained, effortless single-pointed flow of awareness without struggle.", hi: "बिना तनाव के सहज, निरंतर जागरूक प्रवाह।" } }
        ],
        mananaCheck: {
          q: { en: "Which brainwave band rises naturally when you close your eyes and relax calmly?", hi: "जब आप आँखें बंद करके शांत विश्राम करते हैं तो कौन-सी तरंग स्वाभाविक रूप से बढ़ती है?" },
          options: [
            { en: "Alpha waves (8–13 Hz).", hi: "अल्फा तरंगें (8–13 Hz)।" },
            { en: "Ultrasonic 50,000 Hz waves.", hi: "५०,००० Hz की पराश्रव्य तरंगें।" }
          ],
          answer: 0,
          rationale: { en: "Hans Berger discovered Alpha rhythms in 1924 as the unmistakable signature of calm relaxed wakefulness.", hi: "१९२४ में हंस बर्गर ने शांत जाग्रत अवस्था में अल्फा तरंगों की खोज की।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic wave frequency/phase & meditation/sleep familiarity.",
          hi: "पूर्व-अपेक्षा: स्तर १ + तरंग आवृत्ति/फेज़ और ध्यान अभ्यास की सामान्य समझ।"
        },
        storyAnalogy: {
          en: "Think of brainwaves like radio FM channels connecting cities: if two distant regions (say Visual Cortex and Prefrontal Cortex) oscillate in the same rhythmic phase window, messages arrive when the gate is open—a mechanism neuroscientist Pascal Fries calls 'Communication Through Coherence'.",
          hi: "मस्तिष्क तरंगें रेडियो चैनलों जैसी हैं: जब दो दूरस्थ क्षेत्र (जैसे दृश्य केंद्र और प्रीफ्रंटल केंद्र) एक ही लय-चरण (Phase) में दोलन करते हैं, तभी संदेश सटीक पहुँचता है—इसे 'कम्युनिकेशन थ्रू कोहेरेंस' कहते हैं।"
        },
        coreConcept: {
          en: "EEG measures summed Local Field Potentials (mostly dendritic postsynaptic currents in aligned cortical pyramidal neurons, not individual axon spikes). Patanjali's Ashtanga ladder—Pratyahara (sensory withdrawal), Dharana (focused concentration), Dhyana (effortless flow), Samadhi (subject-object absorption)—shows distinct EEG transitions from frontal midline Theta to global Alpha/Gamma synchrony.",
          hi: "EEG मुख्यतः लाखों समानांतर पिरामिडल न्यूरॉनों के डेंड्रिटिक विभवों का योग मापता है। पतंजलि के प्रत्याहार, धारणा, ध्यान और समाधि के चरणों में मस्तिष्क में फ्रंटल-मिडलाइन थीटा से लेकर वैश्विक अल्फा और गामा समकालिकता का स्पष्ट परिवर्तन दिखता है।"
        },
        formulaOrSutra: {
          expr: "Focused Attention (Dhāraṇā) → Frontal Theta (4–8 Hz)  |  Open Awareness (Dhyāna) → Global Alpha + 40 Hz γ",
          note: { en: "Neurophysiological signatures across contemplative styles (Lutz, Davidson, Brewer).", hi: "ध्यान की विभिन्न शैलियों में मस्तिष्क तरंगों के प्रमाणित संकेत।" }
        },
        pillars: [
          {
            title: { en: "Thalamocortical Pacemaker", hi: "थैलेमोकॉर्टिकल लय-निर्माता" },
            body: { en: "The thalamus acts as the cortex's conductor, gating sensory flow during sleep (spindles) and waking Alpha.", hi: "थैलेमस मस्तिष्क के संगीत संचालक की तरह नींद और जागृति की तरंगों को नियंत्रित करता है।" }
          },
          {
            title: { en: "Heart-Brain Vagal Resonance (0.1 Hz)", hi: "हृदय-मस्तिष्क वेगस अनुनाद (0.1 Hz)" },
            body: { en: "Slow 6-breaths/minute Pranayama locks heart-rate variability and cortical rhythms into soothing coherence.", hi: "प्रति मिनट ६ गहरी श्वासें हृदय-गति और मस्तिष्क तरंगों को एक लय में ले आती हैं।" }
          }
        ],
        glossary: [
          { term: "Communication Through Coherence", def: { en: "Principle that neural groups exchange information efficiently when their oscillatory phases align.", hi: "जब दो मस्तिष्क क्षेत्र एक ही तरंग-चरण में हों तो सूचना-विनिमय अत्यंत कुशल हो जाता है।" } },
          { term: "Frontal Midline Theta", def: { en: "4–8 Hz rhythm over anterior cingulate cortex associated with deep focused meditation & working memory.", hi: "एकाग्र ध्यान और आंतरिक एकाग्रता से जुड़ी फ्रंटल थीटा तरंग।" } }
        ],
        mananaCheck: {
          q: { en: "What does a scalp EEG electrode primarily detect?", hi: "सिर पर लगा EEG सेंसर मुख्यतः किस गतिविधि को पकड़ता है?" },
          options: [
            { en: "Synchronized postsynaptic dendritic currents across thousands of parallel cortical pyramidal neurons.", hi: "हजारों समानांतर कॉर्टिकल पिरामिडल न्यूरॉनों की सामूहिक डेंड्रिटिक धाराएँ।" },
            { en: "A single neuron's DNA sequence.", hi: "किसी एक न्यूरॉन का DNA क्रम।" }
          ],
          answer: 0,
          rationale: { en: "Aligned apical dendrites act like tiny dipoles whose summed fields penetrate skull & scalp.", hi: "समानांतर डेंड्राइट्स के सामूहिक विद्युत द्विध्रुव खोपड़ी के बाहर मापे जाते हैं।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + Fourier spectral analysis, cross-frequency coupling & meditation trials.",
          hi: "पूर्व-अपेक्षा: स्तर २ + स्पेक्ट्रल विश्लेषण (1/f, PAC) और ध्यान-न्यूरोसाइंस शोध।"
        },
        storyAnalogy: {
          en: "In landmark 2004 PNAS studies by Richard Davidson & Antoine Lutz, Tibetan Buddhist monastics with 10,000+ hours of compassion meditation generated sustained high-amplitude 25–42 Hz Gamma synchrony across hemispheres—30 times stronger than novices, even persisting during baseline rest!",
          hi: "२००४ के ऐतिहासिक PNAS शोध में रिचर्ड डेविडसन ने पाया कि १०,०००+ घंटे अभ्यास करने वाले ध्यानियों में २५–४२ Hz गामा समकालिकता शुरुआती लोगों से ३० गुना अधिक प्रबल थी—और विश्राम की अवस्था में भी बनी रही!"
        },
        coreConcept: {
          en: "At Master depth, brain rhythms interact via Cross-Frequency Coupling (especially Theta–Gamma Phase-Amplitude Coupling, where each ~6 Hz hippocampal theta cycle nests ~5–7 ~40 Hz gamma packets—matching Miller's 7±2 working memory capacity!). Furthermore, neural power spectra follow a 1/f^χ aperiodic slope reflecting excitation/inhibition balance, while long-term meditation induces structural thickening in insula & anterior cingulate and rapid DMN (PCC) deactivation.",
          hi: "मास्टर स्तर पर मस्तिष्क तरंगें 'क्रॉस-फ्रीक्वेंसी कपलिंग' से संवाद करती हैं: ६ Hz थीटा चक्र के भीतर ५–७ गामा पैकेट समाते हैं—यही ७±२ कार्यकारी स्मृति सीमा का जैविक कारण है! दीर्घकालिक ध्यान से इंसुला और ACC की मोटाई बढ़ती है और अहं-केंद्रित DMN तेजी से शांत होता है।"
        },
        formulaOrSutra: {
          expr: "θ (6 Hz) ⊃ 5–7 × γ (40 Hz) Packets   |   PSD(f) ∝ 1 / f^χ  (Aperiodic E/I Slope)",
          note: { en: "Lisman-Jensen Theta-Gamma neural code for sequential working memory & spectral slope.", hi: "लिस्मान-जेन्सेन थीटा-गामा कोड — स्मृति क्षमता की तरंग-ज्यामिति।" }
        },
        pillars: [
          {
            title: { en: "Phase-Amplitude Coupling (PAC)", hi: "फेज़-एम्प्लिट्यूड कपलिंग (PAC)" },
            body: { en: "Slow Theta/Alpha phase acts as a temporal organizer coordinating bursts of fast local Gamma processing.", hi: "धीमी थीटा/अल्फा तरंग स्थानीय तेज़ गामा विस्फोटों को समयबद्ध क्रम में पिरोती है।" }
          },
          {
            title: { en: "Savikalpa vs. Nirvikalpa Samādhi", hi: "सविकल्प बनाम निर्विकल्प समाधि" },
            body: { en: "Savikalpa retains a subtle meditation object (breath, mantra); Nirvikalpa suspends subject-object conceptual scaffolding entirely.", hi: "सविकल्प समाधि में सूक्ष्म आलंबन शेष रहता है; निर्विकल्प में ज्ञाता-ज्ञेय का भेद पूर्णतः विलीन हो जाता है।" }
          }
        ],
        glossary: [
          { term: "Theta–Gamma Coupling", def: { en: "Nesting fast gamma bursts inside slow theta phases to organize multi-item memory.", hi: "धीमी थीटा तरंग के भीतर तेज़ गामा तरंगों का गुँथना—जो स्मृति-क्रम बनाता है।" } },
          { term: "1/f Aperiodic Slope", def: { en: "Broadband spectral steepness indexing cortical excitation-inhibition ratio.", hi: "मस्तिष्क में उत्तेजना और संयम के संतुलन को दर्शाने वाला स्पेक्ट्रल ढलान।" } }
        ],
        mananaCheck: {
          q: { en: "How does Lisman-Jensen Theta-Gamma coupling explain why human working memory holds ~5–7 items?", hi: "लिस्मान-जेन्सेन का थीटा-गामा युग्मन ५–७ वस्तुओं की स्मृति-सीमा को कैसे समझाता है?" },
          options: [
            { en: "Roughly 5 to 7 fast ~40 Hz gamma cycles fit cleanly inside a single ~6 Hz theta wave cycle.", hi: "एक ~6 Hz थीटा चक्र के भीतर लगभग ५ से ७ तेज़ ~40 Hz गामा चक्र ही समा सकते हैं।" },
            { en: "Humans only have 7 neurons in the frontal lobe.", hi: "मानव के अग्र भाग में केवल ७ न्यूरॉन होते हैं।" }
          ],
          answer: 0,
          rationale: { en: "40 Hz / 6 Hz ≈ 6.7 discrete item slots per theta cycle—a remarkably tight bridge between wave physics and cognitive capacity.", hi: "40 / 6 ≈ 6.7 स्लॉट प्रति चक्र — यह तरंग भौतिकी और मनोविज्ञान का अद्भुत मिलन है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + non-linear traveling waves, psychedelics/cessation research, & Samadhi phenomenology.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + ट्रैवलिंग वेव्स, निरोध-समापत्ति और अद्वैत समाधि शोध।"
        },
        storyAnalogy: {
          en: "Recent high-density recording reveals brain oscillations aren't static standing drums—they are sweeping 'Traveling Waves' gliding across cortical geometry like auroras, alongside rare 2023–2025 EEG/fMRI studies of Cessation (Nirodha) where meditators voluntarily drop all sensory content while waking right back up with crystal-clear reset.",
          hi: "नवीनतम शोध दिखाते हैं कि मस्तिष्क तरंगें स्थिर ढोल नहीं, बल्कि कॉर्टेक्स पर बहती 'ट्रैवलिंग वेव्स' (ध्रुवीय ज्योति जैसी लहरें) हैं। २०२३–२५ के 'निरोध-समापत्ति' अध्ययनों में साधकों ने सचेत रूप से समस्त संवेदी प्रतीति को क्षण भर विराम देकर पूर्ण स्पष्टता के साथ पुनर्जागरण प्रदर्शित किया।"
        },
        coreConcept: {
          en: "At the PhD & Rishi frontier, neural field theory (Robinson, Pang et al. Nature 2023) demonstrates that macroscale cortical dynamics are constrained by geometric eigenmodes of the folded cortex itself—analogous to Chladni patterns on a vibrating skull-drum. In advanced cessation/non-dual awareness, high-frequency beta/alpha power temporarily reorganizes into ultra-low-entropy global synchrony or quieted hierarchical predictive loops, illuminating how phenomenal time and ego-space are actively generated rhythms that can also be gently suspended.",
          hi: "PhD व ऋषि सीमा पर 'न्यूरल फील्ड थ्योरी' (Pang et al., Nature 2023) दर्शाती है कि मस्तिष्क की गतिविधि स्वयं कॉर्टेक्स के ज्यामितीय 'आइगेनमोड्स' (कंपन-विन्यास) से संचालित होती है। गहन निरोध और अद्वैत समाधि में देश-काल और अहं का निर्माण करने वाली लयें शांत होकर दिखाती हैं कि समय और 'मैं' सक्रिय रूप से बुने गए दोलन हैं।"
        },
        formulaOrSutra: {
          expr: "∇²φ(r,t) - (1/v²)∂²φ/∂t² = -Q(r,t)   (Cortical Eigenmodes)   |   निर्विकल्प समाधि (Subject=Object=0)",
          note: { en: "Damped wave equation of cortical geometry & non-dual cessation state.", hi: "कॉर्टिकल तरंग-ज्यामिति समीकरण एवं विषय-विषय-शून्य समाधि।" }
        },
        pillars: [
          {
            title: { en: "Cortical Geometric Eigenmodes", hi: "कॉर्टिकल ज्यामितीय आइगेनमोड्स" },
            body: { en: "Brain shape naturally supports standing harmonic waves whose low-frequency modes explain resting-state networks.", hi: "मस्तिष्क की मुड़ी हुई आकृति स्वतः ही विशिष्ट संनादी तरंगें (Harmonics) उत्पन्न करती है।" }
          },
          {
            title: { en: "Nirodha-Samapatti Empirical Markers", hi: "निरोध-समापत्ति के प्रायोगिक संकेत" },
            body: { en: "Laukkonen, Sacchet & colleagues documented distinct pre-cessation alpha drops followed by profound post-cessation equanimity and clarity.", hi: "साधकों के निरोध क्षण से पहले अल्फा तरंगों में विशिष्ट परिवर्तन और उसके बाद गहन समभाव दर्ज हुआ है।" }
          }
        ],
        glossary: [
          { term: "Cortical Eigenmodes", def: { en: "Natural resonant spatial wave patterns determined by the 3D folded geometry of the cortex.", hi: "मस्तिष्क की ३D मुड़ी हुई संरचना से स्वतः निकलने वाले प्राकृतिक अनुनाद पैटर्न।" } },
          { term: "Nirodha-Samāpatti", def: { en: "Temporary meditative cessation of perception and feeling followed by refreshed clarity.", hi: "संज्ञा और वेदना का कुछ क्षणों के लिए पूर्ण ध्यानमय निरोध, जिसके बाद निर्मल स्पष्टता आती है।" } }
        ],
        mananaCheck: {
          q: { en: "What did Pang et al. (Nature 2023) reveal about whole-brain fMRI resting networks?", hi: "पैंग आदि (Nature 2023) के शोध ने संपूर्ण मस्तिष्क के रेस्टिंग नेटवर्क्स के बारे में क्या बताया?" },
          options: [
            { en: "Geometric resonant wave eigenmodes of the brain's physical shape explain resting activity surprisingly well—even better than point-to-point wiring alone.", hi: "मस्तिष्क के भौतिक आकार की प्राकृतिक तरंग-ज्यामिति (Eigenmodes) रेस्टिंग गतिविधि को अत्यंत सटीकता से समझाती है।" },
            { en: "Brain waves are caused by Wi-Fi routers.", hi: "मस्तिष्क तरंगें वाई-फाई राउटर से बनती हैं।" }
          ],
          answer: 0,
          rationale: { en: "Just as a violin's curved wood shapes its overtones, cortical geometry naturally organizes global brainwave harmonics.", hi: "जैसे वायलिन का आकार उसकी स्वर-तरंगें तय करता है, वैसे ही कॉर्टेक्स की ज्यामिति मस्तिष्क तरंगें रचती है।" }
        }
      }
    }
  },

  {
    id: "chetna",
    order: 9,
    regionName: { en: "The Crown Bindu (Sahasrara)", hi: "शीर्ष बिंदु (शुद्ध चेतना एवं तुरीय)" },
    title: { en: "Chetna: Pure Witness & Turiya", hi: "चेतना: साक्षी भाव और तुरीय तत्व" },
    shortPin: { en: "Chetna · चेतना", hi: "चेतना (Chetna)" },
    themeColor: "#fff0b3",
    badgeIcon: "✦",
    essence: {
      en: "The unifying center of the Brainverse: Global Workspace, IIT 4.0 Φ & Non-Dual Chetna.",
      hi: "संपूर्ण मस्तिष्क-लोक का केंद्र: ग्लोबल वर्कस्पेस, समेकित सूचना Φ और अद्वैत साक्षी चेतना।"
    },
    objectTitle: {
      en: "3D Sahasrara Bindu & Global Coherence",
      hi: "३D सहस्रार बिंदु और अखंड चेतना क्षेत्र"
    },
    labControls: [
      { type: "range", param: "witnessRadius", min: 0.25, max: 1.0, step: 0.05, default: 0.65, label: { en: "Expand Witness Field (Sakshi)", hi: "साक्षी चेतना क्षेत्र विस्तार" } }
    ],
    connections: [
      { targetId: "neuroscience", reason: { en: "Global Neuronal Workspace ignites frontoparietal broadcast", hi: "ग्लोबल वर्कस्पेस में फ्रंटोपैरिएटल 'प्रज्वलन' से सचेत बोध होता है" } },
      { targetId: "upanishads", reason: { en: "Mandukya's Turiya is the silent 4th ground of waking, dream & sleep", hi: "माण्डूक्य का तुरीय जाग्रत, स्वप्न व सुषुप्ति का आधार है" } },
      { targetId: "quantum", reason: { en: "Ultimate convergence of Observer physics & Witness philosophy", hi: "प्रेक्षक भौतिकी और साक्षी दर्शन का अंतिम संगम" } }
    ],
    levels: {
      school: {
        assumes: {
          en: "Zero prior knowledge — just notice the silent 'You' that knows your thoughts are happening.",
          hi: "पूर्व-ज्ञान: कुछ नहीं — बस उस शांत 'आप' को देखें जो जानता है कि मन में विचार चल रहे हैं।"
        },
        storyAnalogy: {
          en: "Imagine a cinema screen. Action movies, rainstorms, superheroes, and quiet scenes flash across it all day—yet the white screen itself never gets wet in the rain or burned by fire! Your thoughts, moods, and dreams are the movie; Chetna (Pure Awareness) is the silent glowing screen holding every scene.",
          hi: "सिनेमा के पर्दे की कल्पना करें। दिन भर उस पर बाढ़, आग और कहानियाँ चलती हैं—पर पर्दा न कभी गीला होता है न जलता है! आपके विचार, भावनाएँ और सपने वह फिल्म हैं; और 'चेतना' वह शांत प्रकाशमान पर्दा है जिस पर सारा अनुभव दिखाई देता है।"
        },
        coreConcept: {
          en: "Chetna means living awareness—the simple, unmistakable fact that 'the lights are on inside'. Without Chetna, a brain would just be a silent dark calculator. Every chamber in MindVerse—neurons, psychology, subconscious, Mann, Upanishads, quantum, philosophy—meets right here in the wonder of awareness.",
          hi: "'चेतना' का अर्थ है जीवंत बोध—यह निर्विवाद अनुभव कि 'भीतर प्रकाश जल रहा है'। चेतना के बिना मस्तिष्क केवल एक अंधेरा कंप्यूटर होता। माइंडवर्स के सभी कक्ष—न्यूरॉन, मनोविज्ञान, अवचेतन, मन, उपनिषद, क्वांटम और दर्शन—अंततः इसी चेतना के चमत्कार पर मिलते हैं।"
        },
        formulaOrSutra: {
          expr: "Thoughts Come & Go (Movies)   ⊂   Chetna Remains (The Screen)",
          note: { en: "You are not every passing storm in your mind; you are the sky witnessing the weather.", hi: "आप मन में आते-जाते बादल नहीं, बल्कि उन बादलों को देखने वाला शांत आकाश हैं।" }
        },
        pillars: [
          {
            title: { en: "Sākṣī (The Calm Witness)", hi: "साक्षी भाव (शांत द्रष्टा)" },
            body: { en: "Try noticing 'Anger is appearing' instead of 'I am angry'. That 1-second gap is the birth of inner freedom.", hi: "'मैं क्रोधित हूँ' के बजाय 'क्रोध उठ रहा है'—यह देखना ही आंतरिक स्वतंत्रता का पहला कदम है।" }
          },
          {
            title: { en: "Why Awareness Matters Every Day", hi: "दैनिक जीवन में चेतना का महत्व" },
            body: { en: "Greater clarity brings deeper empathy, calmer exams & decisions, better sleep, and fearless curiosity.", hi: "स्पष्ट बोध से करुणा, शांत निर्णय, बेहतर नींद और निर्भय जिज्ञासा जन्म लेती है।" }
          }
        ],
        glossary: [
          { term: "Chetna (चेतना)", def: { en: "Conscious awareness itself—the capacity to experience, know, and witness.", hi: "स्वयं-प्रकाश बोध-शक्ति जिसके द्वारा हम समस्त अनुभव जानते हैं।" } },
          { term: "Sākṣī (साक्षी)", def: { en: "The impartial, unshaken observer noticing thoughts and sensations without getting swept away.", hi: "विचारों और भावनाओं में बहे बिना उन्हें शांत भाव से देखने वाला द्रष्टा।" } }
        ],
        mananaCheck: {
          q: { en: "In the Cinema Screen analogy for Chetna, what happens to the screen when a terrifying storm scene plays?", hi: "चेतना के सिनेमा-पर्दे वाले उदाहरण में डरावने तूफ़ान का दृश्य चलने पर पर्दे को क्या होता है?" },
          options: [
            { en: "The screen stays untouched and whole, simply illuminating the scene.", hi: "पर्दा पूरी तरह अछूता और शांत रहता है, वह केवल दृश्य को प्रकाशित करता है।" },
            { en: "The screen physically floods with water.", hi: "पर्दा सचमुच पानी से भीग जाता है।" }
          ],
          answer: 0,
          rationale: { en: "Awareness witnesses joy, fear, and calm equally without breaking.", hi: "चेतना सुख, भय और शांति तीनों को अखंड रहकर प्रकाशित करती है।" }
        }
      },
      college: {
        assumes: {
          en: "Assumes Level 1 + basic brain network awareness & Mandukya 4 states.",
          hi: "पूर्व-अपेक्षा: स्तर १ + मस्तिष्क नेटवर्क और माण्डूक्य की ४ अवस्थाओं का परिचय।"
        },
        storyAnalogy: {
          en: "Scientists test consciousness directly on patients! Using TMS (magnetic pulses) + EEG ('Zap and Zip'), Marcello Massimini measures how complexly the brain echoes a pulse: in wakefulness/REM the echo ripples richly (high complexity); in dreamless anesthesia it fades quickly like a dull thud.",
          hi: "वैज्ञानिक अब चेतना को सीधे मापते हैं! मार्सेलो मासिमिनी के 'ज़ैप एंड ज़िप' (TMS+EEG) प्रयोग में जागृत मस्तिष्क एक चुंबकीय स्पंदन पर जटिल समृद्ध प्रतिध्वनि देता है, जबकि बेहोशी में आवाज़ तुरंत बुझ जाती है।"
        },
        coreConcept: {
          en: "Modern consciousness science compares two heavyweight theories: (1) Global Neuronal Workspace Theory (GNWT—Stanislas Dehaene: consciousness occurs when prefrontal-parietal hubs 'ignite' and broadcast information globally), and (2) Integrated Information Theory (IIT—Giulio Tononi: consciousness IS unified cause-effect power Φ, strongest in posterior cortical hot-zones). Meanwhile, Advaita calls waking/dreaming/sleep three changing states illuminated by a single 4th principle: Turiya.",
          hi: "आधुनिक चेतना विज्ञान में दो मुख्य सिद्धांत हैं: (१) ग्लोबल वर्कस्पेस सिद्धांत (GNWT—जब प्रीफ्रंटल-पैरिएटल नेटवर्क सूचना का 'वैश्विक प्रसारण' करता है), और (२) समेकित सूचना सिद्धांत (IIT—चेतना मस्तिष्क के पश्च-भाग में एकीकृत कारण-प्रभाव शक्ति Φ है)। वहीं अद्वैत दर्शन जाग्रत-स्वप्न-सुषुप्ति के आधार रूप चौथे तत्व को 'तुरीय' कहता है।"
        },
        formulaOrSutra: {
          expr: "PCI (Perturbational Complexity Index) > 0.31 ≈ Conscious   |   जाग्रत् · स्वप्न · सुषुप्ति ⊂ तुरीय",
          note: { en: "Clinical consciousness meter (Casali et al.) alongside Mandukya Upanishad's 4th.", hi: "नैदानिक PCI सूचकांक और माण्डूक्य का चतुर्थ 'तुरीय'।" }
        },
        pillars: [
          {
            title: { en: "Posterior Hot Zone vs. Prefrontal Ignition", hi: "पश्च हॉट-ज़ोन बनाम प्रीफ्रंटल प्रज्वलन" },
            body: { en: "The 2023–2025 Cogitate adversarial collaboration tested IIT vs. GNWT head-to-head—finding sustained posterior representation AND transient frontal ignition!", hi: "२०२३–२५ के ऐतिहासिक कोजिटेट प्रयोग में दोनों सिद्धांतों के आंशिक सत्य सामने आए।" }
          },
          {
            title: { en: "Content vs. Context of Consciousness", hi: "चेतना की विषय-वस्तु बनाम आधार" },
            body: { en: "Neuroscience excels at mapping CONTENTS (what you see); Upanishads specialize in CONTEXT (the sheer fact of awareness itself).", hi: "विज्ञान अनुभव की सामग्री (क्या दिखता है) खोजता है; उपनिषद स्वयं देखने की ज्योति (चेतना) को।" }
          }
        ],
        glossary: [
          { term: "GNWT", def: { en: "Global Neuronal Workspace Theory—consciousness as frontoparietal nonlinear ignition & broadcast.", hi: "ग्लोबल न्यूरोनल वर्कस्पेस सिद्धांत — सूचना के वैश्विक प्रसारण से चेतन अनुभव।" } },
          { term: "PCI (Complexity Index)", def: { en: "Lempel-Ziv compressibility of TMS-evoked EEG waves, clinically distinguishing conscious vs. vegetative states.", hi: "TMS के बाद मस्तिष्क तरंगों की जटिलता मापकर चेतना जाँचने वाला सूचकांक।" } }
        ],
        mananaCheck: {
          q: { en: "What does a high Perturbational Complexity Index (PCI > 0.31) tell doctors?", hi: "उच्च PCI (> 0.31) मान चिकित्सकों को क्या बताता है?" },
          options: [
            { en: "The brain retains both integrated connectivity and differentiated information—strong evidence of conscious capacity.", hi: "मस्तिष्क में उच्च एकीकरण और विविधता बनी हुई है—जो चेतना की उपस्थिति का प्रबल प्रमाण है।" },
            { en: "The patient has a broken arm bone.", hi: "रोगी के हाथ की हड्डी टूटी है।" }
          ],
          answer: 0,
          rationale: { en: "Consciousness requires neither chaotic noise (zero integration) nor rigid seizures (zero differentiation)—it needs both!", hi: "चेतना के लिए न अराजक शोर चाहिए न जड़ एकरूपता—दोनों का संतुलित संगम अनिवार्य है।" }
        }
      },
      master: {
        assumes: {
          en: "Assumes Level 2 + information theory (entropy, mutual information) & Mandukya/Shankara.",
          hi: "पूर्व-अपेक्षा: स्तर २ + सूचना सिद्धांत और माण्डूक्य/शंकर भाष्य की समझ।"
        },
        storyAnalogy: {
          en: "Why does your cerebellum hold ~69 billion neurons—FOUR TIMES more than the cerebral cortex—yet you feel almost zero conscious awareness inside it? IIT gives a mathematical answer: the cerebellum is built like parallel feed-forward cables with low cross-integration (low Φ), whereas the cortex is a densely interconnected feedback web!",
          hi: "आपके सेरिबेलम में ~६९ अरब न्यूरॉन (कॉर्टेक्स से भी ४ गुना अधिक!) हैं, फिर भी वहाँ चेतन अनुभूति क्यों नहीं होती? IIT इसका गणितीय उत्तर देता है: सेरिबेलम समानांतर केबलों जैसा है (कम एकीकरण Φ), जबकि कॉर्टेक्स अत्यंत गहन परस्पर-जुड़ा जाल है!"
        },
        coreConcept: {
          en: "At Master depth, IIT 4.0 defines five phenomenal axioms—Intrinsicality, Composition, Information, Integration, Exclusion—translating them into physical postulates via system integrated information (φ_s) and maximal cause-effect structures (Φ). Simultaneously, Higher-Order Thought (HOT) theories argue a mental state becomes conscious only when represented by a prefrontal meta-state, while Predictive Processing / Active Inference views phenomenal presence as counterfactually rich precision-weighted self-evidencing.",
          hi: "मास्टर स्तर पर IIT 4.0 चेतना के ५ अनुभवात्मक सूत्र (अंतर्निहितता, संरचना, सूचना, एकीकरण, अनन्यता) परिभाषित कर उन्हें φ_s व Φ से मापता है। वहीं HOT सिद्धांत कहता है कि चेतना तब बनती है जब उच्च-स्तरीय विचार किसी संवेदन को देखता है। भारतीय 'अद्वैत' इसे साक्षी और वृत्ति-ज्ञान के भेद से समझाता है।"
        },
        formulaOrSutra: {
          expr: "Φ(S) = ∑ φ_d(m)  over maximal irreducible complex   |   नान्तःप्रज्ञं न बहिःप्रज्ञं ... चतुर्थं मन्यन्ते (Māṇḍūkya 7)",
          note: { en: "IIT 4.0 cause-effect structure alongside Mandukya Mantra 7's apophatic definition of Turiya.", hi: "IIT 4.0 की कारण-प्रभाव संरचना एवं माण्डूक्य मंत्र ७ का तुरीय वर्णन।" }
        },
        pillars: [
          {
            title: { en: "The Five Axioms of IIT 4.0", hi: "IIT 4.0 के पाँच मूल स्वयंसिद्ध" },
            body: { en: "Every experience exists for itself (intrinsic), is structured (composition), specific (information), unified (integration), and definite (exclusion).", hi: "हर अनुभव स्वयं के लिए है, संरचित है, विशिष्ट है, एकीकृत है और निश्चित सीमा वाला है।" }
          },
          {
            title: { en: "Mandukya Mantra 7: Beyond Polarities", hi: "माण्डूक्य मंत्र ७: द्वंद्वों के परे" },
            body: { en: "'Not inward-turned (dream), not outward-turned (waking), not massed cognition (deep sleep), unseen, peaceful, auspicious, non-dual—that is Atman.'", hi: "न अंतःप्रज्ञ, न बहिःप्रज्ञ, न प्रज्ञानघन—अदृष्ट, शांत, शिव, अद्वैत, वही तुरीय आत्मा है।" }
          }
        ],
        glossary: [
          { term: "IIT 4.0 (Φ)", def: { en: "Integrated Information Theory quantifying consciousness as maximal irreducible cause-effect power.", hi: "समेकित सूचना सिद्धांत जो चेतना को अपरिवर्तनीय कारण-प्रभाव शक्ति Φ से मापता है।" } },
          { term: "Turīya (तुरीय)", def: { en: "Literally 'The Fourth'—unchanging non-dual awareness grounding waking, dreaming, and deep sleep.", hi: "चौथा साक्षी अधिष्ठान जिसमें जाग्रत, स्वप्न और सुषुप्ति तीनों अवस्थाएँ उदित-विलीन होती हैं।" } }
        ],
        mananaCheck: {
          q: { en: "Why does IIT explain the cerebellum's lack of conscious experience despite containing ~80% of all brain neurons?", hi: "८०% न्यूरॉन होने के बावजूद सेरिबेलम में सचेत अनुभव न होने की व्याख्या IIT कैसे करता है?" },
          options: [
            { en: "Its modular parallel feed-forward architecture yields low global cross-integration (low Φ).", hi: "उसकी समानांतर मॉड्यूलर संरचना में परस्पर वैश्विक एकीकरण (Φ) अत्यंत कम होता है।" },
            { en: "Because the cerebellum has no blood vessels.", hi: "क्योंकि सेरिबेलम में रक्त वाहिकाएँ नहीं होतीं।" }
          ],
          answer: 0,
          rationale: { en: "Neuron count alone doesn't generate unified experience—irreducible bidirectional integration across modules is essential.", hi: "केवल न्यूरॉनों की संख्या नहीं, बल्कि उनका अविभाज्य परस्पर-एकीकरण आवश्यक है।" }
        }
      },
      phd: {
        assumes: {
          en: "Assumes Level 3 + formal mathematical consciousness theories, adversarial testing, & Advaita/Shaiva realization.",
          hi: "पूर्व-अपेक्षा: स्तर ३ + गणितीय चेतना सिद्धांत, एडवर्सरियल टेस्टिंग एवं ऋषि अद्वैत बोध।"
        },
        storyAnalogy: {
          en: "What happens when the ultimate Scientist meets the ultimate Rishi? Neither denies the other: the Scientist rigorously tests how local neural complexes (GNWT, IIT, Active Inference) modulate and bind experience in space-time; the Rishi directly investigates the invariant Awareness ('Tat Tvam Asi' / 'Aham Brahmasmi') within which all space-time models appear!",
          hi: "जब परम वैज्ञानिक और परम ऋषि मिलते हैं तो क्या होता है? दोनों एक-दूसरे को नकारते नहीं: वैज्ञानिक कठोर प्रयोगों से देखता है कि मस्तिष्क अनुभव को देश-काल में कैसे गढ़ता है; और ऋषि स्वयं उस अपरिवर्तनीय साक्षी-चेतना ('तत्त्वमसि' / 'अहं ब्रह्मास्मि') में उतरता है जिसके भीतर सारे देश-काल और सिद्धांत उदित होते हैं!"
        },
        coreConcept: {
          en: "At the PhD & Rishi summit, open frontier problems include: (1) Resolving the Cogitate / IIT–GNWT–Active Inference empirical synthesis (distinguishing phenomenal experience from cognitive reportability/access); (2) Scott Aaronson's critique that simple expander grids could yield enormous Φ without seeming conscious, prompting refinements in causal-emergence & intrinsic-existence math; and (3) Non-dual contemplative epistemology (Sahaja Samadhi / Turiya-tita): realizing that consciousness is not a frail byproduct locked inside cranial bone, nor a passive spectator—rather, Subject (Drashta) and World (Drishya) are co-arising polarities inside undivided Chetna.",
          hi: "PhD व ऋषि शिखर के जीवंत प्रश्न: (१) IIT, GNWT और एक्टिव इन्फ़रेंस का समन्वय—'अनुभव होने' (Phenomenal) बनाम 'उसे बता पाने' (Access) का अंतर; (२) स्कॉट आरोनसन की आलोचना (सरल ग्रिड में भी उच्च Φ?) से उपजा नया गणितीय शोध; और (३) 'सहज समाधि / तुरीयातीत': यह प्रत्यक्ष बोध कि चेतना हड्डी की खोपड़ी में बंद कोई तुच्छ उप-उत्पाद नहीं, बल्कि द्रष्टा और दृश्य दोनों अखंड चेतना की ही द्वि-ध्रुवीय अभिव्यक्ति हैं।"
        },
        formulaOrSutra: {
          expr: "प्रज्ञानं ब्रह्म (Aitareya)  ·  अहं ब्रह्मास्मि (Bṛhadāraṇyaka)  ·  तत्त्वमसि (Chāndogya)  ·  अयमात्मा ब्रह्म (Māṇḍūkya)",
          note: { en: "The Four Mahāvākyas—the Rishi summit unifying individual mind, cosmos, and pure Chetna.", hi: "चार महावाक्य — व्यष्टि मन, समष्टि ब्रह्मांड और शुद्ध चेतना के पूर्ण अद्वैत का ऋषि-शिखर।" }
        },
        pillars: [
          {
            title: { en: "Phenomenal vs. Access Consciousness (Ned Block)", hi: "फेनोमेनल बनाम एक्सेस चेतना (नेड ब्लॉक)" },
            body: { en: "Do we experience far richer perceptual detail than prefrontal working memory can report—or is unreportable consciousness illusory?", hi: "क्या हमारा आंतरिक अनुभव उससे कहीं अधिक समृद्ध है जितना हमारा प्रीफ्रंटल मन शब्दों में बता पाता है?" }
          },
          {
            title: { en: "Sahaja Samādhi (Effortless Non-Duality in Action)", hi: "सहज समाधि (कर्म के बीच अखंड बोध)" },
            body: { en: "Not retreating to a cave forever—acting playfully in the world with full neuroscience & compassion while resting effortlessly as Chetna.", hi: "संसार से भागना नहीं, बल्कि विज्ञान, करुणा और कर्म के बीच रहते हुए सहज अद्वैत चेतना में स्थित रहना।" }
          }
        ],
        glossary: [
          { term: "Mahāvākya (महावाक्य)", def: { en: "Four supreme Upanishadic declarations equating deepest individual awareness (Atman) with ultimate reality (Brahman).", hi: "व्यक्तिगत आत्म-चेतना और परम ब्रह्म की एकता घोषित करने वाले चार वेद-वाक्य।" } },
          { term: "Access vs. Phenomenal", def: { en: "Distinction between information broadcast for report/reasoning (Access) and raw felt quality (Phenomenal).", hi: "तर्क/रिपोर्ट के लिए उपलब्ध सूचना (Access) और शुद्ध अनुभूति (Phenomenal) का भेद।" } }
        ],
        mananaCheck: {
          q: { en: "How do the Scientist and the Rishi complement each other at the highest level of MindVerse?", hi: "माइंडवर्स के सर्वोच्च शिखर पर वैज्ञानिक और ऋषि एक-दूसरे के पूरक कैसे बनते हैं?" },
          options: [
            { en: "Science maps how brains structure, bind, and modulate experience; Rishi inquiry directly investigates the invariant Awareness witnessing all experience.", hi: "विज्ञान मस्तिष्क द्वारा अनुभव की संरचना को मापता है, और ऋषि-चिंतन उस अनुभव को जानने वाली मूल साक्षी चेतना की खोज करता है।" },
            { en: "They reject each other completely and refuse to learn.", hi: "वे एक-दूसरे को पूरी तरह नकारते हैं।" }
          ],
          answer: 0,
          rationale: { en: "Outer empirical rigor + inner contemplative clarity form a complete human science of mind.", hi: "बाह्य वैज्ञानिक सूक्ष्मता और आंतरिक ऋषि-दृष्टि मिलकर मन का पूर्ण विज्ञान बनाती हैं।" }
        }
      }
    }
  }
];
