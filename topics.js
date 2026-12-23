const categoryIcons = ["🛵", "⚖️", "🔧", "🌿", "🚑", "🚦"],
  topicIcons = {
    "Road priority and pedestrians": "🚶",
    "Number plates and registration": "🔢",
    "Transport offices and authorities": "🏛️",
    "Important dates and years": "📅",
    "Fees, penalties and insurance": "💰",
    "Overtaking and lanes": "🛣️",
    "Lights, signals and visibility": "🚦",
    "Brakes and vehicle control": "🛑",
    "Engine, oil and cooling": "⚙️",
    "Electric vehicles and batteries": "🔋",
    "Tyres and maintenance": "🛞",
    "Pollution and emissions": "🌿",
    "Accidents and first aid": "🚑",
    "Licences and examination": "🪪",
    "Parking and stopping": "🅿️",
    "Information signs and markings": "ℹ️",
    "Regulatory and mandatory signs": "⛔",
    "Warning signs": "⚠️",
    "Other essential questions": "📚",
  };
const visualTopics = {
    "Road priority and pedestrians": [
      [
        "Zebra crossing",
        "जेब्रा क्रसिङ",
        "Slow down and watch for people crossing.",
        "cross",
        "गति घटाएर सडक पार गर्न लागेका मानिसलाई ध्यान दिनुहोस्।",
      ],
      [
        "Vulnerable pedestrians",
        "असहाय तथा जोखिममा रहेका पैदलयात्री",
        "Allow extra time and space for children, older people and people with disabilities.",
        "people",
        "बालबालिका, ज्येष्ठ नागरिक र अपाङ्गता भएका व्यक्तिलाई पर्याप्त समय र ठाउँ दिनुहोस्।",
      ],
      [
        "Emergency vehicles",
        "आपत्कालीन सवारी",
        "Make space safely for emergency responders.",
        "ambulance",
        "आकस्मिक सेवाका सवारीलाई सुरक्षित रूपमा बाटो छोड्नुहोस्।",
      ],
      [
        "Narrow and sloping roads",
        "साँघुरा तथा उकालो ओरालो सडक",
        "Assess visibility, available space and safe passing points.",
        "hill",
        "कति टाढासम्म देखिन्छ र कहाँ सुरक्षित रूपमा सवारी पार गर्न सकिन्छ भनेर हेर्नुहोस्।",
      ],
    ],
    "Number plates and registration": [
      [
        "Plate identification",
        "नम्बर प्लेटको पहिचान",
        "Compare registration markings, background and lettering.",
        "plate",
        "प्लेटको पृष्ठभूमि, अक्षर र दर्ता सङ्केत तुलना गर्नुहोस्।",
      ],
      [
        "Registration documents",
        "दर्ता प्रमाणपत्र",
        "Distinguish registration, renewal and ownership transfer.",
        "doc",
        "दर्ता, नवीकरण र नामसारीबीचको फरक बुझ्नुहोस्।",
      ],
    ],
    "Transport offices and authorities": [
      [
        "Transport administration",
        "यातायात प्रशासन",
        "Distinguish department, provincial offices and traffic police responsibilities.",
        "office",
        "विभाग, प्रदेशका कार्यालय र ट्राफिक प्रहरीका जिम्मेवारी छुट्याउनुहोस्।",
      ],
      [
        "Applications and approvals",
        "निवेदन र स्वीकृति",
        "Identify the responsible authority for each procedure.",
        "doc",
        "प्रत्येक कामको अधिकार कसलाई छ भनेर पहिचान गर्नुहोस्।",
      ],
    ],
    "Important dates and years": [
      [
        "Historical dates",
        "ऐतिहासिक मिति",
        "Separate establishment dates from legislation and amendments.",
        "calendar",
        "स्थापना, ऐन जारी भएको र संशोधन भएको मिति छुट्याउनुहोस्।",
      ],
      [
        "Validity and deadlines",
        "म्याद र समयसीमा",
        "Distinguish years, months and days in each rule.",
        "calendar",
        "नियममा म्याद वर्ष, महिना वा दिनमा तोकिएको छ कि हेर्नुहोस्।",
      ],
    ],
    "Fees, penalties and insurance": [
      [
        "Fees and fines",
        "शुल्क र जरिवाना",
        "Distinguish application fees, renewal fees and penalties.",
        "doc",
        "आवेदन दस्तुर, नवीकरण शुल्क र जरिवाना छुट्याउनुहोस्।",
      ],
      [
        "Insurance",
        "बीमा",
        "Identify the covered person and type of compensation.",
        "people",
        "बीमाले कसलाई कस्तो क्षतिपूर्ति दिन्छ भनेर बुझ्नुहोस्।",
      ],
    ],
    "Overtaking and lanes": [
      [
        "Lane discipline",
        "लेन अनुशासन",
        "Keep a predictable path and check mirrors before changing lanes.",
        "lane",
        "अचानक दिशा नफेर्नुहोस्। लेन बदल्नुअघि ऐना हेर्नुहोस्।",
      ],
      [
        "Passing safely",
        "सुरक्षित ओभरटेक",
        "Check visibility, oncoming traffic and available space.",
        "lane",
        "अगाडिको दृश्य, विपरीत दिशाबाट आउने सवारी र खाली ठाउँ हेर्नुहोस्।",
      ],
    ],
    "Lights, signals and visibility": [
      [
        "Traffic lights",
        "ट्राफिक बत्ती",
        "Recognize the three signal colours and their purpose.",
        "lights",
        "ट्राफिक बत्तीका तीन रङ र तिनको अर्थ बुझ्नुहोस्।",
      ],
      [
        "Vehicle signals",
        "सवारीका सङ्केत",
        "Distinguish indicators, brake lights and headlights.",
        "wheel",
        "साइड लाइट, ब्रेक लाइट र हेडलाइटको काम छुट्याउनुहोस्।",
      ],
    ],
    "Brakes and vehicle control": [
      [
        "Braking",
        "ब्रेक",
        "Understand stopping distance and vehicle control.",
        "wheel",
        "सवारी रोक्न लाग्ने दूरी र नियन्त्रण गर्ने तरिका बुझ्नुहोस्।",
      ],
      [
        "Handlebar controls",
        "ह्यान्डलका नियन्त्रण उपकरण",
        "Identify the controls and their separate functions.",
        "wheel",
        "नियन्त्रण उपकरण चिन्नुहोस् र तिनको काम छुट्याउनुहोस्।",
      ],
    ],
    "Engine, oil and cooling": [
      [
        "Engine systems",
        "इन्जिन प्रणाली",
        "Distinguish lubrication, fuel supply and cooling.",
        "engine",
        "तेलले घर्षण घटाउने, इन्धन आपूर्ति गर्ने र चिस्याउने प्रक्रिया छुट्याउनुहोस्।",
      ],
      [
        "Maintenance",
        "मर्मत",
        "Recognize warning signs and check fluid levels.",
        "engine",
        "चेतावनी सङ्केत चिन्नुहोस् र तरल पदार्थको मात्रा जाँच्नुहोस्।",
      ],
    ],
    "Electric vehicles and batteries": [
      [
        "Battery and motor",
        "ब्याट्री र मोटर",
        "Distinguish stored electrical energy from motor output.",
        "battery",
        "ब्याट्रीमा सञ्चित ऊर्जा र मोटरले दिने शक्ति छुट्याउनुहोस्।",
      ],
      [
        "Charging and safety",
        "चार्जिङ र सुरक्षा",
        "Recognize high-voltage hazards and charging equipment.",
        "battery",
        "उच्च भोल्टेजको जोखिम बुझ्नुहोस् र चार्ज गर्ने उपकरण चिन्नुहोस्।",
      ],
    ],
    "Tyres and maintenance": [
      [
        "Tyre condition",
        "टायरको अवस्था",
        "Check tread, pressure and wear.",
        "wheel",
        "टायरको बुट्टा, हावाको चाप र खिइएको भाग जाँच्नुहोस्।",
      ],
      [
        "Inspection",
        "निरीक्षण",
        "Inspect the vehicle before travel.",
        "wheel",
        "यात्राअघि सवारीको अवस्था जाँच्नुहोस्।",
      ],
    ],
    "Pollution and emissions": [
      [
        "Exhaust and noise",
        "धुवाँ र ध्वनि",
        "Distinguish air pollution from noise pollution.",
        "engine",
        "वायु प्रदूषण र ध्वनि प्रदूषण छुट्याउनुहोस्।",
      ],
      [
        "Testing and standards",
        "परीक्षण र मापदण्ड",
        "Learn the relevant testing rules and units.",
        "doc",
        "परीक्षणका नियम र मापनका एकाइ सिक्नुहोस्।",
      ],
    ],
    "Accidents and first aid": [
      [
        "Prevent accidents",
        "दुर्घटना रोकथाम",
        "Manage speed, visibility and following distance.",
        "lane",
        "गति, दृश्यता र अगाडिको सवारीसँगको दूरीमा ध्यान दिनुहोस्।",
      ],
      [
        "Emergency response",
        "आपत्कालीन सहायता",
        "Protect the scene and contact emergency services.",
        "ambulance",
        "दुर्घटनास्थल सुरक्षित राख्नुहोस् र आकस्मिक सेवामा सम्पर्क गर्नुहोस्।",
      ],
    ],
    "Licences and examination": [
      [
        "Licence process",
        "अनुमतिपत्र प्रक्रिया",
        "Distinguish application, written test, trial and renewal.",
        "doc",
        "आवेदन, लिखित परीक्षा, प्रयोगात्मक परीक्षा र नवीकरणका चरण बुझ्नुहोस्।",
      ],
      [
        "Eligibility and deadlines",
        "योग्यता र म्याद",
        "Study age requirements and time limits separately.",
        "calendar",
        "उमेरको हद र तोकिएको म्याद छुट्टाछुट्टै पढ्नुहोस्।",
      ],
    ],
    "Parking and stopping": [
      [
        "Safe stopping",
        "सुरक्षित रोकाइ",
        "Consider visibility, road markings and other road users.",
        "wheel",
        "दृश्यता, सडक चिह्न र अन्य सडक प्रयोगकर्तामा ध्यान दिनुहोस्।",
      ],
      [
        "Parking restrictions",
        "पार्किङ निषेध",
        "Recognize designated and prohibited parking areas.",
        "plate",
        "पार्किङ गर्न मिल्ने र निषेधित क्षेत्र चिन्नुहोस्।",
      ],
    ],
    "Information signs and markings": [
      [
        "Information signs",
        "सूचनामूलक सङ्केत",
        "Recognize service and direction symbols.",
        "plate",
        "सेवा र दिशा जनाउने चिह्न चिन्नुहोस्।",
      ],
      [
        "Road markings",
        "सडक चिह्न",
        "Distinguish lane and crossing markings.",
        "cross",
        "लेन र सडक पार गर्ने ठाउँका चिह्न छुट्याउनुहोस्।",
      ],
    ],
    "Regulatory and mandatory signs": [
      [
        "Restrictions",
        "प्रतिबन्धात्मक सङ्केत",
        "Recognize prohibitions and limits.",
        "circle",
        "निषेध र सीमा जनाउने सङ्केत चिन्नुहोस्।",
      ],
      [
        "Mandatory directions",
        "अनिवार्य दिशा",
        "Recognize required movements.",
        "lane",
        "कुन दिशामा जान अनिवार्य छ भनेर बुझ्नुहोस्।",
      ],
    ],
    "Warning signs": [
      [
        "Hazards ahead",
        "अगाडिको खतरा",
        "Recognize warning shapes and prepare for hazards.",
        "triangle",
        "चेतावनी चिह्नको आकार चिन्नुहोस् र सम्भावित खतराका लागि तयार रहनुहोस्।",
      ],
      [
        "Junctions and bends",
        "चोक र मोड",
        "Assess road layout before proceeding.",
        "hill",
        "अगाडि बढ्नुअघि सडकको बनावट हेर्नुहोस्।",
      ],
    ],
    "Other essential questions": [
      [
        "Read the situation",
        "अवस्था बुझ्नुहोस्",
        "Identify the subject and conditions in each question.",
        "doc",
        "प्रश्नको विषय र त्यसमा दिइएका सर्त पहिचान गर्नुहोस्।",
      ],
      [
        "Compare choices",
        "विकल्प तुलना गर्नुहोस्",
        "Distinguish similar terms before selecting an option.",
        "people",
        "उत्तर छान्नुअघि उस्तै देखिने शब्दको अर्थ छुट्याउनुहोस्।",
      ],
    ],
  },
  visualArt = {
    cross:
      '<rect x="65" width="170" height="110" fill="#475569"/><path d="M75 48h150" stroke="white" stroke-width="32" stroke-dasharray="12 9"/><circle cx="150" cy="28" r="8" fill="#176b60"/><path d="M150 38v25m-15-14 15-10 15 10m-15 14-12 18m12-18 12 18" stroke="#176b60" stroke-width="5" fill="none"/>',
    people:
      '<g fill="#176b60"><circle cx="90" cy="30" r="12"/><circle cx="150" cy="40" r="9"/><circle cx="210" cy="30" r="12"/></g><path d="M90 44v35m-18-20h36m-18 20-15 22m15-22 15 22M150 51v26m-12-15h24m-12 15-10 20m10-20 10 20M210 44v35m-18-20h36m-18 20-15 22m15-22 15 22" stroke="#176b60" stroke-width="5" fill="none"/>',
    ambulance:
      '<rect x="50" y="25" width="150" height="65" rx="9" fill="white" stroke="#64748b"/><path d="M200 42h30l25 25v23h-55" fill="white" stroke="#64748b"/><path d="M115 39v37m-18-18h36" stroke="#dc2626" stroke-width="10"/><circle cx="85" cy="91" r="12" fill="#334155"/><circle cx="225" cy="91" r="12" fill="#334155"/>',
    hill: '<path d="M10 100L290 15" stroke="#475569" stroke-width="25"/><path d="M40 85L250 22" stroke="white" stroke-dasharray="10 10" stroke-width="2"/><g transform="translate(120 40) rotate(-17)"><rect width="65" height="27" rx="6" fill="#176b60"/><circle cx="12" cy="28" r="7" fill="#334155"/><circle cx="52" cy="28" r="7" fill="#334155"/></g>',
    plate:
      '<rect x="45" y="25" width="210" height="65" rx="8" fill="white" stroke="#334155" stroke-width="3"/><text x="150" y="65" text-anchor="middle" font-size="23" fill="#334155">XX 1234</text>',
    doc: '<rect x="105" y="8" width="90" height="95" rx="6" fill="white" stroke="#176b60" stroke-width="3"/><path d="M120 30h60m-60 18h60m-60 18h45m-45 18h50" stroke="#176b60" stroke-width="4"/>',
    office:
      '<path d="M60 35L150 8 240 35Z" fill="#176b60"/><path d="M80 42v48m45-48v48m50-48v48m45-48v48M60 95h180" stroke="#176b60" stroke-width="10"/>',
    calendar:
      '<rect x="85" y="12" width="130" height="90" rx="8" fill="white" stroke="#176b60" stroke-width="3"/><path d="M85 35h130M110 5v20m80-20v20" stroke="#176b60" stroke-width="6"/><path d="M105 50h90m-90 20h90m-90 20h90" stroke="#94a3b8" stroke-dasharray="12 8" stroke-width="5"/>',
    lane: '<rect x="65" width="170" height="110" fill="#475569"/><path d="M150 0v110" stroke="white" stroke-dasharray="10 8"/><path d="M105 95V15l-10 15m10-15 10 15M195 15v80l-10-15m10 15 10-15" stroke="white" stroke-width="4" fill="none"/>',
    lights:
      '<rect x="125" y="3" width="50" height="104" rx="8" fill="#334155"/><circle cx="150" cy="23" r="13" fill="#ef4444"/><circle cx="150" cy="55" r="13" fill="#fbbf24"/><circle cx="150" cy="87" r="13" fill="#22c55e"/>',
    car: '<rect x="80" y="12" width="140" height="85" rx="18" fill="#64748b"/><rect x="100" y="20" width="100" height="30" rx="8" fill="#bae6fd"/><rect x="90" y="70" width="30" height="15" rx="4" fill="#ef4444"/><rect x="180" y="70" width="30" height="15" rx="4" fill="#ef4444"/>',
    pedals:
      '<g fill="#64748b"><rect x="75" y="25" width="35" height="65" rx="5"/><rect x="132" y="25" width="35" height="65" rx="5"/><rect x="190" y="15" width="25" height="80" rx="5"/></g>',
    engine:
      '<path d="M75 35h35V15h80v20h35v55H75Z" fill="#64748b"/><path d="M95 48h110m-110 15h110m-110 15h110" stroke="#e2e8f0" stroke-width="5"/>',
    battery:
      '<rect x="65" y="30" width="170" height="65" rx="8" fill="#176b60"/><path d="M90 20h25m70 0h25" stroke="#334155" stroke-width="12"/><path d="M95 62h30m-15-15v30m65-15h30" stroke="white" stroke-width="5"/>',
    wheel:
      '<circle cx="150" cy="55" r="48" fill="#334155"/><circle cx="150" cy="55" r="29" fill="#cbd5e1"/><circle cx="150" cy="55" r="10" fill="#64748b"/>',
    circle:
      '<circle cx="150" cy="55" r="45" fill="white" stroke="#dc2626" stroke-width="8"/><path d="M118 23l64 64" stroke="#dc2626" stroke-width="8"/>',
    triangle:
      '<path d="M150 10L205 100H95Z" fill="white" stroke="#dc2626" stroke-width="7"/><text x="150" y="83" font-size="52" text-anchor="middle" fill="#334155">!</text>',
  };

const topicNe = {
  "Road priority and pedestrians": "सडकमा प्राथमिकता र पैदलयात्री",
  "Number plates and registration": "नम्बर प्लेट र दर्ता",
  "Transport offices and authorities": "यातायात कार्यालय र अधिकार",
  "Important dates and years": "महत्त्वपूर्ण मिति र वर्ष",
  "Fees, penalties and insurance": "शुल्क, जरिवाना र बीमा",
  "Overtaking and lanes": "ओभरटेक र लेन",
  "Lights, signals and visibility": "बत्ती, सङ्केत र दृश्यता",
  "Brakes and vehicle control": "ब्रेक र सवारी नियन्त्रण",
  "Engine, oil and cooling": "इन्जिन, तेल र शीतलन",
  "Electric vehicles and batteries": "विद्युतीय सवारी र ब्याट्री",
  "Tyres and maintenance": "टायर र मर्मतसम्भार",
  "Pollution and emissions": "प्रदूषण र उत्सर्जन",
  "Accidents and first aid": "दुर्घटना र प्राथमिक उपचार",
  "Licences and examination": "अनुमतिपत्र र परीक्षा",
  "Parking and stopping": "पार्किङ र सवारी रोक्ने तरिका",
  "Information signs and markings": "सूचनामूलक सङ्केत र सडक चिह्न",
  "Regulatory and mandatory signs": "नियामक र अनिवार्य सङ्केत",
  "Warning signs": "चेतावनीमूलक सङ्केत",
  "Other essential questions": "अन्य आवश्यक प्रश्न",
};
