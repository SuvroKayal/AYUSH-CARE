export type PatientLanguage = "English" | "Hindi" | "Bengali" | "Tamil" | "Telugu";

type PatientCopyKey =
  | "kioskTitle"
  | "kioskSubtitle"
  | "chooseLanguage"
  | "answerMode"
  | "consentTitle"
  | "consentBody"
  | "consentAgree"
  | "largeText"
  | "bookAppointment"
  | "resumePreConsultation"
  | "question"
  | "autosaved"
  | "savedLocally"
  | "answerHint"
  | "typeAnswer"
  | "speak"
  | "dontKnow"
  | "notSure"
  | "preferNot"
  | "skip"
  | "repeat"
  | "help"
  | "pause"
  | "paused"
  | "back"
  | "resumeIntake"
  | "reviewAnswers"
  | "nextQuestion"
  | "consentActive"
  | "consentGranted"
  | "consentRevoked"
  | "consentNotRecorded"
  | "lastAction"
  | "granted"
  | "noCapture"
  | "revokeConsent"
  | "backHome"
  | "continueDemoLogin"
  | "helpMessage";

const copy: Record<PatientLanguage, Record<PatientCopyKey, string>> = {
  English: {
    kioskTitle: "Start with a better beginning.",
    kioskSubtitle: "We will collect the health information you choose to share so your healthcare team can prepare for your consultation. This is not a diagnosis.",
    chooseLanguage: "CHOOSE YOUR LANGUAGE",
    answerMode: "HOW WILL YOU ANSWER?",
    consentTitle: "Before we begin",
    consentBody: "We will collect your answers and any previous documents you choose to add. They are for this demonstration and are shown to the clinician workspace for review.",
    consentAgree: "I understand and agree to continue",
    largeText: "Large text",
    bookAppointment: "Book an appointment",
    resumePreConsultation: "Resume pre-consultation",
    question: "QUESTION",
    autosaved: "Autosaved",
    savedLocally: "Saved locally",
    answerHint: "You can speak or choose an option.",
    typeAnswer: "Or type your answer…",
    speak: "Speak",
    dontKnow: "I don't know",
    notSure: "Not sure",
    preferNot: "Prefer not to answer",
    skip: "Skip for now",
    repeat: "Repeat question",
    help: "Help",
    pause: "Pause",
    paused: "Paused",
    back: "Back",
    resumeIntake: "Resume intake",
    reviewAnswers: "Review answers",
    nextQuestion: "Next question",
    consentActive: "Consent active",
    consentGranted: "Consent granted",
    consentRevoked: "Consent revoked",
    consentNotRecorded: "Consent not recorded",
    lastAction: "Last action",
    granted: "Granted",
    noCapture: "No patient data is captured until you agree.",
    revokeConsent: "Revoke consent",
    backHome: "Back to AYUSH CARE home",
    continueDemoLogin: "Continue to demo login",
    helpMessage: "Ask a nearby staff member for help. You can pause or switch to caregiver mode at any time.",
  },
  Hindi: {
    kioskTitle: "बेहतर शुरुआत से शुरू करें।",
    kioskSubtitle: "हम आपकी सहमति से दी गई स्वास्थ्य जानकारी लेंगे ताकि आपकी स्वास्थ्य टीम आपकी मुलाकात के लिए तैयार हो सके। यह निदान नहीं है।",
    chooseLanguage: "अपनी भाषा चुनें",
    answerMode: "आप कैसे जवाब देंगे?",
    consentTitle: "शुरू करने से पहले",
    consentBody: "हम आपके उत्तर और आपके द्वारा जोड़े गए पुराने दस्तावेज़ लेंगे। यह जानकारी इस प्रदर्शन के लिए है और चिकित्सक की समीक्षा के लिए दिखाई जाएगी।",
    consentAgree: "मैं समझता/समझती हूँ और आगे बढ़ने के लिए सहमत हूँ",
    largeText: "बड़ा अक्षर",
    bookAppointment: "अपॉइंटमेंट बुक करें",
    resumePreConsultation: "प्री-कंसल्टेशन जारी रखें",
    question: "सवाल",
    autosaved: "अपने आप सेव हुआ",
    savedLocally: "स्थानीय रूप से सेव हुआ",
    answerHint: "आप बोल सकते हैं या कोई विकल्प चुन सकते हैं।",
    typeAnswer: "या अपना उत्तर लिखें…",
    speak: "बोलें",
    dontKnow: "मुझे नहीं पता",
    notSure: "पक्का नहीं",
    preferNot: "उत्तर नहीं देना चाहता/चाहती",
    skip: "अभी छोड़ें",
    repeat: "सवाल दोहराएँ",
    help: "मदद",
    pause: "रोकें",
    paused: "रुका हुआ",
    back: "पीछे",
    resumeIntake: "जारी रखें",
    reviewAnswers: "उत्तर देखें",
    nextQuestion: "अगला सवाल",
    consentActive: "सहमति सक्रिय है",
    consentGranted: "सहमति दी गई",
    consentRevoked: "सहमति वापस ली गई",
    consentNotRecorded: "सहमति दर्ज नहीं है",
    lastAction: "अंतिम कार्रवाई",
    granted: "दी गई",
    noCapture: "सहमति देने तक आपकी जानकारी नहीं ली जाएगी।",
    revokeConsent: "सहमति वापस लें",
    backHome: "AYUSH CARE के मुख्य पृष्ठ पर जाएँ",
    continueDemoLogin: "डेमो लॉगिन पर जाएँ",
    helpMessage: "पास के स्टाफ सदस्य से मदद माँगें। आप रुक सकते हैं या परिवार की मदद वाला मोड चुन सकते हैं।",
  },
  Bengali: {
    kioskTitle: "আরও ভালোভাবে শুরু করুন।",
    kioskSubtitle: "আপনার সম্মতিতে দেওয়া স্বাস্থ্য তথ্য আমরা নেব, যাতে আপনার স্বাস্থ্যকর্মী আপনার পরামর্শের জন্য প্রস্তুত হতে পারেন। এটি কোনো রোগ নির্ণয় নয়।",
    chooseLanguage: "আপনার ভাষা বেছে নিন",
    answerMode: "আপনি কীভাবে উত্তর দেবেন?",
    consentTitle: "শুরু করার আগে",
    consentBody: "আপনার উত্তর এবং আপনি যে পুরনো নথি যোগ করবেন, আমরা তা নেব। এই প্রদর্শনের জন্য তথ্যটি নেওয়া হচ্ছে এবং চিকিৎসকের পর্যালোচনার জন্য দেখানো হবে।",
    consentAgree: "আমি বুঝেছি এবং এগিয়ে যেতে সম্মত",
    largeText: "বড় লেখা",
    bookAppointment: "অ্যাপয়েন্টমেন্ট নিন",
    resumePreConsultation: "প্রি-কনসালটেশন চালিয়ে যান",
    question: "প্রশ্ন",
    autosaved: "নিজে থেকে সেভ হয়েছে",
    savedLocally: "স্থানীয়ভাবে সেভ হয়েছে",
    answerHint: "আপনি বলতে পারেন অথবা একটি বিকল্প বেছে নিতে পারেন।",
    typeAnswer: "অথবা আপনার উত্তর লিখুন…",
    speak: "বলুন",
    dontKnow: "আমি জানি না",
    notSure: "নিশ্চিত নই",
    preferNot: "উত্তর দিতে চাই না",
    skip: "এখন বাদ দিন",
    repeat: "প্রশ্নটি আবার শুনুন",
    help: "সাহায্য",
    pause: "বিরতি",
    paused: "বিরতিতে",
    back: "পেছনে",
    resumeIntake: "চালিয়ে যান",
    reviewAnswers: "উত্তর পর্যালোচনা করুন",
    nextQuestion: "পরের প্রশ্ন",
    consentActive: "সম্মতি সক্রিয়",
    consentGranted: "সম্মতি দেওয়া হয়েছে",
    consentRevoked: "সম্মতি প্রত্যাহার করা হয়েছে",
    consentNotRecorded: "সম্মতি নথিভুক্ত হয়নি",
    lastAction: "শেষ কাজ",
    granted: "দেওয়া হয়েছে",
    noCapture: "আপনি সম্মতি না দেওয়া পর্যন্ত রোগীর তথ্য নেওয়া হবে না।",
    revokeConsent: "সম্মতি প্রত্যাহার করুন",
    backHome: "AYUSH CARE-এর মূল পাতায় ফিরুন",
    continueDemoLogin: "ডেমো লগইনে যান",
    helpMessage: "কাছের স্টাফ সদস্যের কাছে সাহায্য চান। আপনি বিরতি নিতে বা পরিচর্যাকারী মোড বেছে নিতে পারেন।",
  },
  Tamil: {
    kioskTitle: "சிறந்த தொடக்கத்துடன் தொடங்குங்கள்.",
    kioskSubtitle: "நீங்கள் பகிர விரும்பும் சுகாதாரத் தகவலைப் பெற்று, உங்கள் ஆலோசனைக்கு சுகாதாரக் குழு தயாராக உதவுவோம். இது நோயறிதல் அல்ல.",
    chooseLanguage: "உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்",
    answerMode: "நீங்கள் எப்படி பதிலளிப்பீர்கள்?",
    consentTitle: "தொடங்குவதற்கு முன்",
    consentBody: "உங்கள் பதில்களையும் நீங்கள் சேர்க்கும் முந்தைய ஆவணங்களையும் பெறுவோம். இந்த விளக்கத்திற்காக மட்டுமே தகவல் பயன்படுத்தப்பட்டு, மருத்துவர் பரிசீலனைக்குக் காட்டப்படும்.",
    consentAgree: "நான் புரிந்துகொண்டேன், தொடர ஒப்புக்கொள்கிறேன்",
    largeText: "பெரிய எழுத்து",
    bookAppointment: "சந்திப்பை முன்பதிவு செய்யவும்",
    resumePreConsultation: "முன் ஆலோசனையைத் தொடரவும்",
    question: "கேள்வி",
    autosaved: "தானாகச் சேமிக்கப்பட்டது",
    savedLocally: "உள்ளூரில் சேமிக்கப்பட்டது",
    answerHint: "நீங்கள் பேசலாம் அல்லது ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கலாம்.",
    typeAnswer: "அல்லது உங்கள் பதிலை எழுதுங்கள்…",
    speak: "பேசவும்",
    dontKnow: "எனக்குத் தெரியாது",
    notSure: "உறுதியாகத் தெரியவில்லை",
    preferNot: "பதிலளிக்க விரும்பவில்லை",
    skip: "இப்போது தவிர்க்கவும்",
    repeat: "கேள்வியை மீண்டும் கேட்கவும்",
    help: "உதவி",
    pause: "இடைநிறுத்து",
    paused: "இடைநிறுத்தப்பட்டது",
    back: "பின்",
    resumeIntake: "தொடரவும்",
    reviewAnswers: "பதில்களைப் பார்க்கவும்",
    nextQuestion: "அடுத்த கேள்வி",
    consentActive: "ஒப்புதல் செயலில் உள்ளது",
    consentGranted: "ஒப்புதல் வழங்கப்பட்டது",
    consentRevoked: "ஒப்புதல் திரும்பப் பெறப்பட்டது",
    consentNotRecorded: "ஒப்புதல் பதிவு செய்யப்படவில்லை",
    lastAction: "கடைசி செயல்",
    granted: "வழங்கப்பட்டது",
    noCapture: "நீங்கள் ஒப்புக்கொள்ளும் வரை நோயாளி தகவல் சேகரிக்கப்படாது.",
    revokeConsent: "ஒப்புதலைத் திரும்பப் பெறவும்",
    backHome: "AYUSH CARE முகப்புக்குத் திரும்பவும்",
    continueDemoLogin: "டெமோ உள்நுழைவுக்குச் செல்லவும்",
    helpMessage: "அருகிலுள்ள பணியாளரிடம் உதவி கேளுங்கள். இடைநிறுத்தலாம் அல்லது பராமரிப்பாளர் பயன்முறையைத் தேர்ந்தெடுக்கலாம்.",
  },
  Telugu: {
    kioskTitle: "మంచి ప్రారంభంతో మొదలుపెట్టండి.",
    kioskSubtitle: "మీరు పంచుకోవాలనుకునే ఆరోగ్య సమాచారాన్ని సేకరించి, మీ సంప్రదింపుకు ఆరోగ్య బృందం సిద్ధం కావడానికి సహాయపడతాం. ఇది నిర్ధారణ కాదు.",
    chooseLanguage: "మీ భాషను ఎంచుకోండి",
    answerMode: "మీరు ఎలా సమాధానం ఇస్తారు?",
    consentTitle: "ప్రారంభించే ముందు",
    consentBody: "మీ సమాధానాలు మరియు మీరు జోడించే పాత పత్రాలను సేకరిస్తాం. ఈ ప్రదర్శన కోసం మాత్రమే ఈ సమాచారం ఉపయోగించబడుతుంది మరియు వైద్యుడి సమీక్ష కోసం చూపబడుతుంది.",
    consentAgree: "నేను అర్థం చేసుకున్నాను, కొనసాగడానికి అంగీకరిస్తున్నాను",
    largeText: "పెద్ద అక్షరాలు",
    bookAppointment: "అపాయింట్‌మెంట్ బుక్ చేయండి",
    resumePreConsultation: "ప్రీ-కన్సల్టేషన్ కొనసాగించండి",
    question: "ప్రశ్న",
    autosaved: "ఆటోసేవ్ అయింది",
    savedLocally: "స్థానికంగా సేవ్ అయింది",
    answerHint: "మీరు మాట్లాడవచ్చు లేదా ఒక ఎంపికను ఎంచుకోవచ్చు.",
    typeAnswer: "లేదా మీ సమాధానం టైప్ చేయండి…",
    speak: "మాట్లాడండి",
    dontKnow: "నాకు తెలియదు",
    notSure: "ఖచ్చితంగా తెలియదు",
    preferNot: "సమాధానం ఇవ్వకూడదనుకుంటున్నాను",
    skip: "ఇప్పటికి దాటవేయండి",
    repeat: "ప్రశ్నను మళ్లీ వినండి",
    help: "సహాయం",
    pause: "ఆపండి",
    paused: "ఆపబడింది",
    back: "వెనుకకు",
    resumeIntake: "కొనసాగించండి",
    reviewAnswers: "సమాధానాలను సమీక్షించండి",
    nextQuestion: "తదుపరి ప్రశ్న",
    consentActive: "సమ్మతి చురుకుగా ఉంది",
    consentGranted: "సమ్మతి ఇవ్వబడింది",
    consentRevoked: "సమ్మతి ఉపసంహరించబడింది",
    consentNotRecorded: "సమ్మతి నమోదు కాలేదు",
    lastAction: "చివరి చర్య",
    granted: "ఇవ్వబడింది",
    noCapture: "మీరు అంగీకరించే వరకు రోగి సమాచారం సేకరించబడదు.",
    revokeConsent: "సమ్మతిని ఉపసంహరించండి",
    backHome: "AYUSH CARE హోమ్‌కు తిరిగి వెళ్లండి",
    continueDemoLogin: "డెమో లాగిన్‌కు వెళ్లండి",
    helpMessage: "దగ్గరలోని సిబ్బందిని సహాయం అడగండి. మీరు ఆపవచ్చు లేదా సంరక్షక మోడ్ ఎంచుకోవచ్చు.",
  },
};

const questionTitles: Record<string, Partial<Record<PatientLanguage, string>>> = {
  complaint: { Hindi: "आज आपको किस परेशानी के लिए देखभाल चाहिए?", Bengali: "আজ আপনি কোন সমস্যার জন্য এসেছেন?", Tamil: "இன்று உங்களை இங்கு வரச் செய்த பிரச்சனை என்ன?", Telugu: "ఈ రోజు మిమ్మల్ని ఇక్కడికి తీసుకువచ్చిన సమస్య ఏమిటి?" },
  location: { Hindi: "आपको तकलीफ़ कहाँ महसूस होती है?", Bengali: "আপনার অস্বস্তি কোথায় হয়?", Tamil: "எங்கு அசௌகரியம் உணர்கிறீர்கள்?", Telugu: "మీకు అసౌకర్యం ఎక్కడ అనిపిస్తుంది?" },
  duration: { Hindi: "यह परेशानी कब से है?", Bengali: "এই সমস্যা কতদিন ধরে হচ্ছে?", Tamil: "இந்த பிரச்சனை எவ்வளவு காலமாக உள்ளது?", Telugu: "ఈ సమస్య ఎంతకాలంగా ఉంది?" },
  food: { Hindi: "खाना खाने के बाद इसमें क्या बदलाव होता है?", Bengali: "খাওয়ার পরে এতে কী পরিবর্তন হয়?", Tamil: "சாப்பிட்ட பிறகு இதில் என்ன மாற்றம் ஏற்படுகிறது?", Telugu: "తిన్న తర్వాత ఇందులో ఏమి మార్పు ఉంటుంది?" },
  vomiting: { Hindi: "क्या आपको उल्टी हुई है?", Bengali: "আপনার কি বমি হয়েছে?", Tamil: "உங்களுக்கு வாந்தி ஏற்பட்டதா?", Telugu: "మీకు వాంతులు అయ్యాయా?" },
  temperature: { Hindi: "क्या आपने तापमान नापा है?", Bengali: "আপনি কি তাপমাত্রা মেপেছেন?", Tamil: "வெப்பநிலையை அளந்தீர்களா?", Telugu: "మీరు ఉష్ణోగ్రత కొలిచారా?" },
  breathlessness: { Hindi: "क्या आपको साँस लेने में परेशानी हो रही है?", Bengali: "আপনার কি শ্বাস নিতে অসুবিধা হচ্ছে?", Tamil: "உங்களுக்கு சுவாசிக்க சிரமமாக உள்ளதா?", Telugu: "మీకు శ్వాస తీసుకోవడంలో ఇబ్బంది ఉందా?" },
  phlegm: { Hindi: "खाँसी के साथ बलगम आता है?", Bengali: "কাশির সঙ্গে কফ হয়?", Tamil: "இருமலுடன் சளி வருகிறதா?", Telugu: "దగ్గుతో కఫం వస్తుందా?" },
  allergy: { Hindi: "क्या आपको किसी दवा से एलर्जी है?", Bengali: "আপনার কি কোনো ওষুধে অ্যালার্জি আছে?", Tamil: "எந்த மருந்துக்கும் உங்களுக்கு ஒவ்வாமை உள்ளதா?", Telugu: "మీకు ఏదైనా మందుకు అలెర్జీ ఉందా?" },
  past: { Hindi: "क्या इसका पहले इलाज हुआ है?", Bengali: "এর আগে কি এর চিকিৎসা হয়েছে?", Tamil: "இதற்கு முன்பு சிகிச்சை எடுத்தீர்களா?", Telugu: "దీనికి ఇంతకుముందు చికిత్స తీసుకున్నారా?" },
  ayush: { Hindi: "अधिकतर दिनों में आपकी भूख कैसी रहती है?", Bengali: "বেশিরভাগ দিনে আপনার ক্ষুধা কেমন থাকে?", Tamil: "பெரும்பாலான நாட்களில் உங்கள் பசி எப்படி இருக்கும்?", Telugu: "చాలా రోజుల్లో మీ ఆకలి ఎలా ఉంటుంది?" },
  digestion: { Hindi: "आपका पाचन आम तौर पर कैसा रहता है?", Bengali: "আপনার হজম সাধারণত কেমন থাকে?", Tamil: "உங்கள் செரிமானம் பொதுவாக எப்படி இருக்கும்?", Telugu: "మీ జీర్ణక్రియ సాధారణంగా ఎలా ఉంటుంది?" },
  bowel: { Hindi: "आपकी शौच की आदत आम तौर पर कैसी रहती है?", Bengali: "আপনার পায়খানা সাধারণত কেমন হয়?", Tamil: "உங்கள் மலச்சிக்கல்/மல இயக்கம் பொதுவாக எப்படி இருக்கும்?", Telugu: "మీ మల విసర్జన సాధారణంగా ఎలా ఉంటుంది?" },
  sleep: { Hindi: "हाल में आपकी नींद कैसी रही है?", Bengali: "সম্প্রতি আপনার ঘুম কেমন হয়েছে?", Tamil: "சமீபத்தில் உங்கள் தூக்கம் எப்படி உள்ளது?", Telugu: "ఇటీవల మీ నిద్ర ఎలా ఉంది?" },
  stress: { Hindi: "हाल के तनाव को आप कैसे बताएँगे?", Bengali: "সাম্প্রতিক চাপকে আপনি কীভাবে বলবেন?", Tamil: "சமீபத்திய மன அழுத்தத்தை எப்படி விவரிப்பீர்கள்?", Telugu: "ఇటీవలి ఒత్తిడిని మీరు ఎలా వివరిస్తారు?" },
  trigger: { Hindi: "क्या कोई ऐसी चीज़ है जिससे परेशानी बेहतर या खराब होती है?", Bengali: "কোনও খাবার, কাজ বা অভ্যাসে সমস্যা ভালো বা খারাপ হয়?", Tamil: "ஏதேனும் உணவு, செயல் அல்லது பழக்கத்தால் பிரச்சனை நன்றாகவோ மோசமாகவோ ஆகிறதா?", Telugu: "ఏదైనా ఆహారం, పని లేదా అలవాటుతో సమస్య మెరుగవుతుందా లేదా పెరుగుతుందా?" },
};

const optionTranslations: Record<string, Partial<Record<PatientLanguage, string>>> = {
  "Stomach pain": { Bengali: "পেট ব্যথা", Hindi: "पेट में दर्द", Tamil: "வயிற்று வலி", Telugu: "కడుపు నొప్పి" },
  "Joint pain": { Bengali: "জয়েন্টে ব্যথা", Hindi: "जोड़ों में दर्द", Tamil: "மூட்டு வலி", Telugu: "కీళ్ల నొప్పి" },
  "Cough & fever": { Bengali: "কাশি ও জ্বর", Hindi: "खाँसी और बुखार", Tamil: "இருமல் மற்றும் காய்ச்சல்", Telugu: "దగ్గు మరియు జ్వరం" },
  "Upper abdomen": { Bengali: "পেটের ওপরের অংশ", Hindi: "पेट का ऊपरी हिस्सा", Tamil: "மேல் வயிறு", Telugu: "పై కడుపు" },
  "Lower abdomen": { Bengali: "পেটের নিচের অংশ", Hindi: "पेट का निचला हिस्सा", Tamil: "கீழ் வயிறு", Telugu: "కింది కడుపు" },
  "All over": { Bengali: "সব জায়গায়", Hindi: "हर जगह", Tamil: "எல்லா இடங்களிலும்", Telugu: "అంతటా" },
  "Knee": { Bengali: "হাঁটু", Hindi: "घुटना", Tamil: "முழங்கால்", Telugu: "మోకాలు" },
  "Shoulder": { Bengali: "কাঁধ", Hindi: "कंधा", Tamil: "தோள்பட்டை", Telugu: "భుజం" },
  "Other": { Bengali: "অন্য কিছু", Hindi: "कोई और", Tamil: "வேறு", Telugu: "ఇతర" },
  "1–3 days": { Bengali: "কয়েক দিন", Hindi: "१–३ दिन", Tamil: "1–3 நாட்கள்", Telugu: "1–3 రోజులు" },
  "About 1 week": { Bengali: "প্রায় ১ সপ্তাহ", Hindi: "लगभग १ सप्ताह", Tamil: "சுமார் 1 வாரம்", Telugu: "సుమారు 1 వారం" },
  "More than 2 weeks": { Bengali: "২ সপ্তাহের বেশি", Hindi: "२ सप्ताह से अधिक", Tamil: "2 வாரங்களுக்கு மேல்", Telugu: "2 వారాలకు పైగా" },
  "Worse after food": { Bengali: "খাওয়ার পরে বেশি হয়", Hindi: "खाने के बाद बढ़ता है", Tamil: "சாப்பிட்ட பிறகு அதிகமாகும்", Telugu: "తిన్న తర్వాత పెరుగుతుంది" },
  "Better after food": { Bengali: "খাওয়ার পরে কমে", Hindi: "खाने के बाद कम होता है", Tamil: "சாப்பிட்ட பிறகு குறையும்", Telugu: "తిన్న తర్వాత తగ్గుతుంది" },
  "No clear change": { Bengali: "স্পষ্ট পরিবর্তন নেই", Hindi: "कोई स्पष्ट बदलाव नहीं", Tamil: "தெளிவான மாற்றம் இல்லை", Telugu: "స్పష్టమైన మార్పు లేదు" },
  "No": { Bengali: "না", Hindi: "नहीं", Tamil: "இல்லை", Telugu: "లేదు" },
  "Once or twice": { Bengali: "এক বা দুইবার", Hindi: "एक या दो बार", Tamil: "ஒருமுறை அல்லது இருமுறை", Telugu: "ఒకసారి లేదా రెండుసార్లు" },
  "Repeatedly": { Bengali: "বারবার", Hindi: "बार-बार", Tamil: "மீண்டும் மீண்டும்", Telugu: "పదేపదే" },
  "No measurement": { Bengali: "মাপা হয়নি", Hindi: "नहीं नापा", Tamil: "அளக்கவில்லை", Telugu: "కొలవలేదు" },
  "Below 100°F": { Bengali: "১০০°F-এর নিচে", Hindi: "१००°F से कम", Tamil: "100°F-க்கு கீழ்", Telugu: "100°F కంటే తక్కువ" },
  "100°F or above": { Bengali: "১০০°F বা বেশি", Hindi: "१००°F या अधिक", Tamil: "100°F அல்லது அதற்கு மேல்", Telugu: "100°F లేదా అంతకంటే ఎక్కువ" },
  "A little": { Bengali: "একটু", Hindi: "थोड़ा", Tamil: "சிறிது", Telugu: "కొంచెం" },
  "Significant": { Bengali: "অনেক বেশি", Hindi: "काफी", Tamil: "கணிசமாக", Telugu: "గణనీయంగా" },
  "Sometimes": { Bengali: "মাঝে মাঝে", Hindi: "कभी-कभी", Tamil: "சில நேரங்களில்", Telugu: "కొన్నిసార్లు" },
  "Frequently": { Bengali: "প্রায়ই", Hindi: "अक्सर", Tamil: "அடிக்கடி", Telugu: "తరచుగా" },
  "None known": { Bengali: "কোনও জানা অ্যালার্জি নেই", Hindi: "कोई ज्ञात एलर्जी नहीं", Tamil: "தெரிந்த ஒவ்வாமை இல்லை", Telugu: "తెలిసిన అలెర్జీ లేదు" },
  "Yes, recently": { Bengali: "হ্যাঁ, সম্প্রতি", Hindi: "हाँ, हाल में", Tamil: "ஆம், சமீபத்தில்", Telugu: "అవును, ఇటీవల" },
  "Yes, earlier": { Bengali: "হ্যাঁ, আগে", Hindi: "हाँ, पहले", Tamil: "ஆம், முன்பு", Telugu: "అవును, ఇంతకుముందు" },
  "Regular": { Bengali: "নিয়মিত", Hindi: "नियमित", Tamil: "வழக்கமானது", Telugu: "సాధారణం" },
  "I get hungry quickly": { Bengali: "তাড়াতাড়ি খিদে পায়", Hindi: "जल्दी भूख लगती है", Tamil: "விரைவாக பசி எடுக்கும்", Telugu: "త్వరగా ఆకలి వేస్తుంది" },
  "Often low": { Bengali: "প্রায়ই কম", Hindi: "अक्सर कम", Tamil: "பெரும்பாலும் குறைவு", Telugu: "తరచూ తక్కువ" },
  "Changes frequently": { Bengali: "ঘন ঘন বদলায়", Hindi: "बार-बार बदलती है", Tamil: "அடிக்கடி மாறும்", Telugu: "తరచూ మారుతుంది" },
  "Comfortable": { Bengali: "স্বস্তিদায়ক", Hindi: "आरामदायक", Tamil: "சௌகரியமாக", Telugu: "సౌకర్యంగా" },
  "Heavy or slow": { Bengali: "ভারী বা ধীর", Hindi: "भारी या धीमी", Tamil: "கனமாக அல்லது மெதுவாக", Telugu: "భారంగా లేదా నెమ్మదిగా" },
  "Irregular": { Bengali: "অনিয়মিত", Hindi: "अनियमित", Tamil: "ஒழுங்கற்றது", Telugu: "అసమానంగా" },
  "Not sure": { Bengali: "নিশ্চিত নই", Hindi: "पक्का नहीं", Tamil: "உறுதியாகத் தெரியவில்லை", Telugu: "ఖచ్చితంగా తెలియదు" },
  "Regular and easy": { Bengali: "নিয়মিত ও সহজ", Hindi: "नियमित और आसान", Tamil: "வழக்கமான மற்றும் எளிதானது", Telugu: "క్రమంగా మరియు సులభంగా" },
  "Hard or difficult": { Bengali: "কঠিন", Hindi: "कठिन", Tamil: "கடினமாக", Telugu: "కష్టంగా" },
  Loose: { Bengali: "পাতলা", Hindi: "ढीला", Tamil: "தளர்வாக", Telugu: "విరేచనంగా" },
  Restful: { Bengali: "আরামদায়ক", Hindi: "आरामदायक", Tamil: "ஓய்வாக", Telugu: "విశ్రాంతిగా" },
  Short: { Bengali: "কম সময়", Hindi: "कम", Tamil: "குறைவாக", Telugu: "తక్కువ" },
  Interrupted: { Bengali: "বারবার ভাঙে", Hindi: "बार-बार टूटती है", Tamil: "இடையூறுடன்", Telugu: "మధ్యలో మేల్కొంటాను" },
  Low: { Bengali: "কম", Hindi: "कम", Tamil: "குறைவு", Telugu: "తక్కువ" },
  "Some stress": { Bengali: "কিছুটা চাপ", Hindi: "कुछ तनाव", Tamil: "சில மன அழுத்தம்", Telugu: "కొంత ఒత్తిడి" },
  High: { Bengali: "বেশি", Hindi: "अधिक", Tamil: "அதிகம்", Telugu: "ఎక్కువ" },
  "Prefer not to answer": { Bengali: "উত্তর দিতে চাই না", Hindi: "उत्तर नहीं देना चाहता/चाहती", Tamil: "பதிலளிக்க விரும்பவில்லை", Telugu: "సమాధానం ఇవ్వదలచుకోలేదు" },
  "Irregular meals": { Bengali: "অনিয়মিত খাবার", Hindi: "अनियमित भोजन", Tamil: "ஒழுங்கற்ற உணவு", Telugu: "అసమయ భోజనం" },
  "Poor sleep": { Bengali: "কম ঘুম", Hindi: "कम नींद", Tamil: "குறைந்த தூக்கம்", Telugu: "తక్కువ నిద్ర" },
  Stress: { Bengali: "চাপ", Hindi: "तनाव", Tamil: "மன அழுத்தம்", Telugu: "ఒత్తిడి" },
  "No clear trigger": { Bengali: "স্পষ্ট কারণ নেই", Hindi: "कोई स्पष्ट कारण नहीं", Tamil: "தெளிவான காரணம் இல்லை", Telugu: "స్పష్టమైన కారణం లేదు" },
};

export function patientText(language: PatientLanguage, key: PatientCopyKey) {
  return copy[language][key];
}

export function patientQuestionTitle(questionId: string, language: PatientLanguage, fallback: string) {
  return questionTitles[questionId]?.[language] || fallback;
}

export function localizePatientOption(option: string, language: PatientLanguage) {
  return optionTranslations[option]?.[language] || option;
}

type PatientMode = "self-service" | "caregiver" | "staff-assisted";
const modeCopy: Record<PatientLanguage, Record<PatientMode, { label: string; detail: string }>> = {
  English: {
    "self-service": { label: "I will answer", detail: "Self-service kiosk mode" },
    caregiver: { label: "I am helping someone", detail: "Family or caregiver mode" },
    "staff-assisted": { label: "Staff is helping me", detail: "Assisted mode with handover" },
  },
  Hindi: {
    "self-service": { label: "मैं जवाब दूँगा/दूँगी", detail: "स्वयं सेवा कियोस्क मोड" },
    caregiver: { label: "मैं किसी की मदद कर रहा/रही हूँ", detail: "परिवार या देखभालकर्ता मोड" },
    "staff-assisted": { label: "स्टाफ मेरी मदद कर रहा है", detail: "स्टाफ की सहायता वाला मोड" },
  },
  Bengali: {
    "self-service": { label: "আমি উত্তর দেব", detail: "নিজে উত্তর দেওয়ার কিয়স্ক মোড" },
    caregiver: { label: "আমি কাউকে সাহায্য করছি", detail: "পরিবার বা পরিচর্যাকারী মোড" },
    "staff-assisted": { label: "স্টাফ আমাকে সাহায্য করছেন", detail: "স্টাফের সহায়তায় হস্তান্তর মোড" },
  },
  Tamil: {
    "self-service": { label: "நான் பதிலளிப்பேன்", detail: "சுய சேவை கியோஸ்க் பயன்முறை" },
    caregiver: { label: "நான் ஒருவருக்கு உதவுகிறேன்", detail: "குடும்பம் அல்லது பராமரிப்பாளர் பயன்முறை" },
    "staff-assisted": { label: "பணியாளர் எனக்கு உதவுகிறார்", detail: "பணியாளர் உதவி மற்றும் ஒப்படைப்பு பயன்முறை" },
  },
  Telugu: {
    "self-service": { label: "నేను సమాధానం ఇస్తాను", detail: "స్వయం సేవ కియోస్క్ మోడ్" },
    caregiver: { label: "నేను ఎవరికో సహాయం చేస్తున్నాను", detail: "కుటుంబం లేదా సంరక్షక మోడ్" },
    "staff-assisted": { label: "సిబ్బంది నాకు సహాయం చేస్తున్నారు", detail: "సిబ్బంది సహాయంతో హ్యాండోవర్ మోడ్" },
  },
};

export function patientModeText(language: PatientLanguage, mode: PatientMode, part: "label" | "detail") {
  return modeCopy[language][mode][part];
}

export function languageLocale(language: PatientLanguage) {
  return ({ English: "en-IN", Hindi: "hi-IN", Bengali: "bn-IN", Tamil: "ta-IN", Telugu: "te-IN" } as const)[language];
}

export const supportedPatientLanguages: PatientLanguage[] = ["English", "Hindi", "Bengali", "Tamil", "Telugu"];

export type { PatientCopyKey };


export type LocalizedLabel = Record<PatientLanguage, string>;

const label = (English: string, Hindi: string, Bengali: string, Tamil: string, Telugu: string): LocalizedLabel => ({ English, Hindi, Bengali, Tamil, Telugu });

export const departmentCatalog = [
  { id: "generalMedicine", labels: label("General Medicine", "सामान्य चिकित्सा", "সাধারণ চিকিৎসা", "பொது மருத்துவம்", "సాధారణ వైద్యం") },
  { id: "generalSurgery", labels: label("General Surgery", "सामान्य शल्य चिकित्सा", "সাধারণ শল্য চিকিৎসা", "பொது அறுவை சிகிச்சை", "సాధారణ శస్త్రచికిత్స") },
  { id: "orthopaedics", labels: label("Orthopaedics", "अस्थि रोग विभाग", "অস্থি রোগ বিভাগ", "எலும்பியல்", "ఆర్థోపెడిక్స్") },
  { id: "paediatrics", labels: label("Paediatrics", "बाल रोग विभाग", "শিশুরোগ বিভাগ", "குழந்தை மருத்துவம்", "శిశు వైద్యం") },
  { id: "cardiology", labels: label("Cardiology", "हृदय रोग विभाग", "হৃদরোগ বিভাগ", "இதய மருத்துவம்", "కార్డియాలజీ") },
  { id: "dermatology", labels: label("Dermatology", "त्वचा रोग विभाग", "চর্মরোগ বিভাগ", "தோல் மருத்துவம்", "చర్మవ్యాధులు") },
  { id: "ent", labels: label("ENT", "कान, नाक और गला", "কান, নাক ও গলা", "காது, மூக்கு, தொண்டை", "చెవి, ముక్కు, గొంతు") },
  { id: "ophthalmology", labels: label("Ophthalmology", "नेत्र रोग विभाग", "চক্ষু বিভাগ", "கண் மருத்துவம்", "నేత్ర వైద్యం") },
  { id: "obstetricsGynaecology", labels: label("Obstetrics & Gynaecology", "प्रसूति एवं स्त्री रोग", "প্রসূতি ও স্ত্রীরোগ", "மகப்பேறு மற்றும் மகளிர் மருத்துவம்", "ప్రసూతి మరియు స్త్రీ వైద్యం") },
  { id: "psychiatry", labels: label("Psychiatry", "मनोरोग विभाग", "মনোরোগ বিভাগ", "மனநல மருத்துவம்", "మానసిక వైద్యం") },
  { id: "pulmonology", labels: label("Pulmonology", "फेफड़ों का रोग विभाग", "ফুসফুসের রোগ বিভাগ", "நுரையீரல் மருத்துவம்", "ఊపిరితిత్తుల వైద్యం") },
  { id: "neurology", labels: label("Neurology", "तंत्रिका रोग विभाग", "স্নায়ুরোগ বিভাগ", "நரம்பியல்", "నరాల వైద్యం") },
  { id: "nephrology", labels: label("Nephrology", "गुर्दा रोग विभाग", "কিডনি রোগ বিভাগ", "சிறுநீரக மருத்துவம்", "మూత్రపిండ వైద్యం") },
  { id: "urology", labels: label("Urology", "मूत्र एवं मूत्रमार्ग रोग विभाग", "মূত্ররোগ বিভাগ", "சிறுநீரகவியல்", "యూరాలజీ") },
  { id: "gastroenterology", labels: label("Gastroenterology", "पाचन तंत्र रोग विभाग", "পরিপাকতন্ত্র রোগ বিভাগ", "இரைப்பை குடல் மருத்துவம்", "జీర్ణవ్యవస్థ వైద్యం") },
  { id: "endocrinology", labels: label("Endocrinology", "हार्मोन रोग विभाग", "হরমোন বিভাগ", "நாளமில்லா சுரப்பி மருத்துவம்", "హార్మోన్ వైద్యం") },
  { id: "oncology", labels: label("Oncology", "कैंसर रोग विभाग", "ক্যান্সার বিভাগ", "புற்றுநோய் மருத்துவம்", "క్యాన్సర్ వైద్యం") },
  { id: "dentistry", labels: label("Dentistry", "दंत चिकित्सा", "দন্ত চিকিৎসা", "பல் மருத்துவம்", "దంత వైద్యం") },
  { id: "emergencyMedicine", labels: label("Emergency Medicine", "आपातकालीन चिकित्सा", "জরুরি চিকিৎসা", "அவசர மருத்துவம்", "అత్యవసర వైద్యం") },
  { id: "physiotherapy", labels: label("Physiotherapy", "फिजियोथेरेपी", "ফিজিওথেরাপি", "உடற்பயிற்சி சிகிச்சை", "ఫిజియోథెరపీ") },
  { id: "nutritionDietetics", labels: label("Nutrition & Dietetics", "पोषण एवं आहार", "পুষ্টি ও খাদ্য", "ஊட்டச்சத்து மற்றும் உணவியல்", "పోషకాహారం మరియు ఆహార సలహా") },
  { id: "ayurveda", labels: label("Ayurveda", "आयुर्वेद", "আয়ুর্বেদ", "ஆயுர்வேதம்", "ఆయుర్వేదం") },
  { id: "panchakarma", labels: label("Panchakarma", "पंचकर्म", "পঞ্চকর্ম", "பஞ்சகர்மா", "పంచకర్మ") },
  { id: "yogaNaturopathy", labels: label("Yoga & Naturopathy", "योग एवं प्राकृतिक चिकित्सा", "যোগ ও প্রাকৃতিক চিকিৎসা", "யோகா மற்றும் இயற்கை மருத்துவம்", "యోగా మరియు ప్రకృతి వైద్యం") },
  { id: "unani", labels: label("Unani", "यूनानी चिकित्सा", "ইউনানি চিকিৎসা", "யுனானி மருத்துவம்", "యునాని వైద్యం") },
  { id: "siddha", labels: label("Siddha", "सिद्ध चिकित्सा", "সিদ্ধ চিকিৎসা", "சித்த மருத்துவம்", "సిద్ధ వైద్యం") },
  { id: "homoeopathy", labels: label("Homoeopathy", "होम्योपैथी", "হোমিওপ্যাথি", "ஹோமியோபதி", "హోమియోపతి") },
  { id: "kayachikitsa", labels: label("Kayachikitsa", "कायचिकित्सा", "কায়চিকিৎসা", "காயசிகிச்சை", "కాయచికిత్స") },
  { id: "shalyaTantra", labels: label("Shalya Tantra", "शल्य तंत्र", "শল্য তন্ত্র", "சல்ய தந்திரம்", "శల్య తంత్ర") },
  { id: "prasutiStriRoga", labels: label("Prasuti & Stri Roga", "प्रसूति एवं स्त्री रोग", "প্রসূতি ও স্ত্রী রোগ", "பிரசூதி மற்றும் ஸ்த்ரீ ரோகா", "ప్రసూతి మరియు స్త్రీ రోగ") },
] as const;

export const testCatalog = {
  cbc: label("Complete Blood Count", "पूर्ण रक्त गणना", "সম্পূর্ণ রক্ত গণনা", "முழுமையான இரத்தப் பரிசோதனை", "పూర్తి రక్త పరీక్ష"),
  hemoglobin: label("Hemoglobin", "हीमोग्लोबिन", "হিমোগ্লোবিন", "ஹீமோகுளோபின்", "హీమోగ్లోబిన్"),
  wbc: label("White Blood Cell Count", "श्वेत रक्त कोशिका गणना", "শ্বেত রক্তকণিকা গণনা", "வெள்ளை இரத்த அணுக்கள் எண்ணிக்கை", "తెల్ల రక్త కణాల సంఖ్య"),
  platelets: label("Platelet Count", "प्लेटलेट गणना", "প্লেটলেট গণনা", "பிளேட்லெட் எண்ணிக்கை", "ప్లేట్‌లెట్ సంఖ్య"),
} as const;

export const specialtyCatalog = {
  kayachikitsa: label("Kayachikitsa clinician", "कायचिकित्सा चिकित्सक", "কায়চিকিৎসা চিকিৎসক", "காயசிகிச்சை மருத்துவர்", "కాయచికిత్స వైద్యుడు"),
  cardiology: label("Cardiologist", "हृदय रोग विशेषज्ञ", "হৃদরোগ বিশেষজ্ঞ", "இதய நோய் நிபுணர்", "హృదయ వైద్య నిపుణుడు"),
  ayurveda: label("Ayurveda clinician", "आयुर्वेद चिकित्सक", "আয়ুর্বেদ চিকিৎসক", "ஆயுர்வேத மருத்துவர்", "ఆయుర్వేద వైద్యుడు"),
} as const;

export type AppointmentCopyKey = "book" | "chooseDepartment" | "chooseDoctor" | "chooseDate" | "chooseTime" | "availableSlots" | "demoAvailability" | "appointmentDetails" | "syntheticAvailability" | "confirm" | "confirmed" | "cancel" | "reschedule" | "upcoming" | "previous" | "testAppointment" | "preparation" | "appointmentId" | "confirmationMessage" | "loading" | "empty" | "help" | "yourVisit" | "clinician" | "afterConfirmation" | "notAvailable";

const appointmentCopy: Record<PatientLanguage, Record<AppointmentCopyKey, string>> = {
  English: { book: "Book an appointment", chooseDepartment: "Choose department", chooseDoctor: "Choose doctor", chooseDate: "Choose date", chooseTime: "Choose time", availableSlots: "Available slots", demoAvailability: "Demo availability", appointmentDetails: "Appointment details", syntheticAvailability: "Synthetic demo availability", confirm: "Confirm appointment", confirmed: "Appointment confirmed", cancel: "Cancel appointment", reschedule: "Reschedule", upcoming: "Upcoming appointments", previous: "Previous appointments", testAppointment: "Test appointment", preparation: "Preparation instructions", appointmentId: "Appointment ID", confirmationMessage: "Your appointment is confirmed. Your pre-consultation is ready.", loading: "Loading appointment options…", empty: "No appointments available for this selection.", help: "Choose a department and time that works for you.", yourVisit: "YOUR VISIT", clinician: "AYUSH clinician · synthetic profile", afterConfirmation: "After confirmation, you can start the AI pre-consultation now or return to it later from your dashboard.", notAvailable: "Unavailable" },
  Hindi: { book: "अपॉइंटमेंट बुक करें", chooseDepartment: "विभाग चुनें", chooseDoctor: "चिकित्सक चुनें", chooseDate: "तारीख चुनें", chooseTime: "समय चुनें", availableSlots: "उपलब्ध समय", demoAvailability: "डेमो उपलब्धता", appointmentDetails: "अपॉइंटमेंट विवरण", syntheticAvailability: "सिंथेटिक डेमो उपलब्धता", confirm: "अपॉइंटमेंट की पुष्टि करें", confirmed: "अपॉइंटमेंट की पुष्टि हो गई", cancel: "अपॉइंटमेंट रद्द करें", reschedule: "समय बदलें", upcoming: "आगामी अपॉइंटमेंट", previous: "पिछली अपॉइंटमेंट", testAppointment: "परीक्षण अपॉइंटमेंट", preparation: "तैयारी के निर्देश", appointmentId: "अपॉइंटमेंट आईडी", confirmationMessage: "आपकी अपॉइंटमेंट की पुष्टि हो गई है। आपका प्री-कंसल्टेशन तैयार है।", loading: "अपॉइंटमेंट विकल्प लोड हो रहे हैं…", empty: "इस चयन के लिए कोई अपॉइंटमेंट उपलब्ध नहीं है।", help: "अपने लिए उपयुक्त विभाग और समय चुनें।", yourVisit: "आपकी मुलाकात", clinician: "आयुष चिकित्सक · सिंथेटिक प्रोफ़ाइल", afterConfirmation: "पुष्टि के बाद आप अभी एआई प्री-कंसल्टेशन शुरू कर सकते हैं या डैशबोर्ड से बाद में लौट सकते हैं।", notAvailable: "उपलब्ध नहीं" },
  Bengali: { book: "অ্যাপয়েন্টমেন্ট নিন", chooseDepartment: "বিভাগ বেছে নিন", chooseDoctor: "চিকিৎসক বেছে নিন", chooseDate: "তারিখ বেছে নিন", chooseTime: "সময় বেছে নিন", availableSlots: "উপলব্ধ সময়", demoAvailability: "ডেমো উপলব্ধতা", appointmentDetails: "অ্যাপয়েন্টমেন্টের বিবরণ", syntheticAvailability: "সিন্থেটিক ডেমো উপলব্ধতা", confirm: "অ্যাপয়েন্টমেন্ট নিশ্চিত করুন", confirmed: "অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে", cancel: "অ্যাপয়েন্টমেন্ট বাতিল করুন", reschedule: "সময় পরিবর্তন করুন", upcoming: "আসন্ন অ্যাপয়েন্টমেন্ট", previous: "আগের অ্যাপয়েন্টমেন্ট", testAppointment: "পরীক্ষামূলক অ্যাপয়েন্টমেন্ট", preparation: "প্রস্তুতির নির্দেশনা", appointmentId: "অ্যাপয়েন্টমেন্ট আইডি", confirmationMessage: "আপনার অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে। আপনার প্রি-কনসালটেশন প্রস্তুত।", loading: "অ্যাপয়েন্টমেন্টের বিকল্প লোড হচ্ছে…", empty: "এই নির্বাচনের জন্য কোনও অ্যাপয়েন্টমেন্ট উপলব্ধ নেই।", help: "আপনার জন্য সুবিধাজনক বিভাগ ও সময় বেছে নিন।", yourVisit: "আপনার ভিজিট", clinician: "আয়ুষ চিকিৎসক · সিন্থেটিক প্রোফাইল", afterConfirmation: "নিশ্চিত করার পর এখনই এআই প্রি-কনসালটেশন শুরু করুন অথবা পরে ড্যাশবোর্ড থেকে ফিরে আসুন।", notAvailable: "উপলব্ধ নয়" },
  Tamil: { book: "சந்திப்பை முன்பதிவு செய்யவும்", chooseDepartment: "துறையைத் தேர்ந்தெடுக்கவும்", chooseDoctor: "மருத்துவரைத் தேர்ந்தெடுக்கவும்", chooseDate: "தேதியைத் தேர்ந்தெடுக்கவும்", chooseTime: "நேரத்தைத் தேர்ந்தெடுக்கவும்", availableSlots: "கிடைக்கும் நேரங்கள்", demoAvailability: "டெமோ கிடைக்கும் நேரங்கள்", appointmentDetails: "சந்திப்பு விவரங்கள்", syntheticAvailability: "செயற்கை டெமோ கிடைக்கும் நேரங்கள்", confirm: "சந்திப்பை உறுதிப்படுத்தவும்", confirmed: "சந்திப்பு உறுதிப்படுத்தப்பட்டது", cancel: "சந்திப்பை ரத்து செய்யவும்", reschedule: "மறுதிட்டமிடவும்", upcoming: "வரவிருக்கும் சந்திப்புகள்", previous: "முந்தைய சந்திப்புகள்", testAppointment: "சோதனை சந்திப்பு", preparation: "தயாரிப்பு வழிமுறைகள்", appointmentId: "சந்திப்பு அடையாளம்", confirmationMessage: "உங்கள் சந்திப்பு உறுதிப்படுத்தப்பட்டது. உங்கள் முன் ஆலோசனை தயாராக உள்ளது.", loading: "சந்திப்பு விருப்பங்கள் ஏற்றப்படுகின்றன…", empty: "இந்தத் தேர்வுக்கு சந்திப்புகள் எதுவும் கிடைக்கவில்லை.", help: "உங்களுக்கு ஏற்ற துறையையும் நேரத்தையும் தேர்ந்தெடுக்கவும்.", yourVisit: "உங்கள் வருகை", clinician: "ஆயுஷ் மருத்துவர் · செயற்கை சுயவிவரம்", afterConfirmation: "உறுதிப்படுத்திய பிறகு முன் ஆலோசனையை இப்போது தொடங்கலாம் அல்லது டாஷ்போர்டிலிருந்து பின்னர் திரும்பலாம்.", notAvailable: "கிடைக்கவில்லை" },
  Telugu: { book: "అపాయింట్‌మెంట్ బుక్ చేయండి", chooseDepartment: "విభాగాన్ని ఎంచుకోండి", chooseDoctor: "వైద్యుడిని ఎంచుకోండి", chooseDate: "తేదీని ఎంచుకోండి", chooseTime: "సమయాన్ని ఎంచుకోండి", availableSlots: "అందుబాటులో ఉన్న సమయాలు", demoAvailability: "డెమో అందుబాటు", appointmentDetails: "అపాయింట్‌మెంట్ వివరాలు", syntheticAvailability: "సింథటిక్ డెమో అందుబాటు", confirm: "అపాయింట్‌మెంట్‌ను నిర్ధారించండి", confirmed: "అపాయింట్‌మెంట్ నిర్ధారించబడింది", cancel: "అపాయింట్‌మెంట్ రద్దు చేయండి", reschedule: "సమయాన్ని మార్చండి", upcoming: "రాబోయే అపాయింట్‌మెంట్‌లు", previous: "గత అపాయింట్‌మెంట్‌లు", testAppointment: "పరీక్ష అపాయింట్‌మెంట్", preparation: "తయారీ సూచనలు", appointmentId: "అపాయింట్‌మెంట్ ఐడి", confirmationMessage: "మీ అపాయింట్‌మెంట్ నిర్ధారించబడింది. మీ ప్రీ-కన్సల్టేషన్ సిద్ధంగా ఉంది.", loading: "అపాయింట్‌మెంట్ ఎంపికలు లోడ్ అవుతున్నాయి…", empty: "ఈ ఎంపికకు అపాయింట్‌మెంట్‌లు అందుబాటులో లేవు.", help: "మీకు సరిపోయే విభాగం మరియు సమయాన్ని ఎంచుకోండి.", yourVisit: "మీ సందర్శన", clinician: "ఆయుష్ వైద్యుడు · సింథటిక్ ప్రొఫైల్", afterConfirmation: "నిర్ధారణ తర్వాత ఇప్పుడు ఏఐ ప్రీ-కన్సల్టేషన్ ప్రారంభించవచ్చు లేదా డ్యాష్‌బోర్డ్ నుండి తర్వాత తిరిగి రావచ్చు.", notAvailable: "అందుబాటులో లేదు" },
};

export function appointmentText(language: PatientLanguage, key: AppointmentCopyKey) {
  return appointmentCopy[language][key];
}

export function localizeDepartment(id: string, language: PatientLanguage) {
  const item = departmentCatalog.find(department => department.id === id || department.labels.English === id);
  return item?.labels[language] || item?.labels.English || id;
}

export function departmentSearch(id: string, language: PatientLanguage) {
  const item = departmentCatalog.find(department => department.id === id || department.labels.English === id);
  if (!item) return id.toLocaleLowerCase();
  const aliases = departmentAliases[item.id]?.[language] || [];
  return [...Object.values(item.labels), ...aliases].join(" ").toLocaleLowerCase();
}

export function searchDepartments(query: string, language: PatientLanguage) {
  const normalized = query.trim().toLocaleLowerCase();
  if (!normalized) return departmentCatalog;
  return departmentCatalog.filter(department => departmentSearch(department.id, language).includes(normalized));
}

export function localizeSpecialty(id: keyof typeof specialtyCatalog, language: PatientLanguage) {
  return specialtyCatalog[id]?.[language] || specialtyCatalog[id]?.English || id;
}

export function localizeTest(id: keyof typeof testCatalog, language: PatientLanguage) {
  return testCatalog[id]?.[language] || testCatalog[id]?.English || id;
}

export function localizeDate(value: string, language: PatientLanguage) {
  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat(languageLocale(language), { day: "numeric", month: "short", year: "numeric" }).format(parsed);
}

export function localizeTime(value: string, language: PatientLanguage) {
  const parsed = new Date(`2026-01-01T${value.replace(" AM", ":00").replace(" PM", ":00")}`);
  if (Number.isNaN(parsed.getTime())) return value;
  return new Intl.DateTimeFormat(languageLocale(language), { hour: "numeric", minute: "2-digit" }).format(parsed);
}


export type PatientJourneyCopyKey = "tokenHandoff" | "visitReady" | "showToken" | "syntheticEncounter" | "opaqueToken" | "keepToken" | "clinicianLookup" | "copyToken" | "tokenCopied" | "copyUnavailable" | "locker" | "careTimeline" | "addDocument" | "view" | "reviewConsent" | "consent" | "recordsChoice" | "shareSummary" | "confirmConsent" | "appointmentConfirmed" | "draftReady" | "voiceUnavailable" | "voiceUnclear" | "voiceStopped";

const journeyCopy: Record<PatientLanguage, Record<PatientJourneyCopyKey, string>> = {
  English: { tokenHandoff: "Step 3 · token handoff", visitReady: "Your visit is ready.", showToken: "Show this private visit token to the AYUSH clinician. It contains no name, diagnosis, phone number, or identity number.", syntheticEncounter: "Synthetic encounter", opaqueToken: "YOUR OPAQUE ENCOUNTER TOKEN", keepToken: "Keep this code with you. The clinician must enter it to open the synthetic case.", clinicianLookup: "Continue to clinician lookup", copyToken: "Copy token", tokenCopied: "Token copied", copyUnavailable: "Copy is unavailable here — read the token to the clinician.", locker: "Step 6 · digital Health Locker", careTimeline: "Your care, in one timeline.", addDocument: "Add document", view: "View", reviewConsent: "Review consent & sharing", consent: "Step 7 · consent", recordsChoice: "Your records, your choice.", shareSummary: "Share verified summary with facility", confirmConsent: "Confirm consent & open facility view", appointmentConfirmed: "Appointment confirmed", draftReady: "Pre-consultation draft", voiceUnavailable: "Voice input is not supported here — tap or type instead", voiceUnclear: "We could not hear that clearly. Please repeat or choose an option.", voiceStopped: "Voice capture stopped — tap or type to continue" },
  Hindi: { tokenHandoff: "चरण 3 · टोकन हस्तांतरण", visitReady: "आपकी मुलाकात तैयार है।", showToken: "यह निजी विज़िट टोकन आयुष चिकित्सक को दिखाएँ। इसमें नाम, निदान, फोन नंबर या पहचान संख्या नहीं है।", syntheticEncounter: "सिंथेटिक मुलाकात", opaqueToken: "आपका निजी मुलाकात टोकन", keepToken: "यह कोड अपने पास रखें। चिकित्सक इसे दर्ज करके सिंथेटिक केस खोलेंगे।", clinicianLookup: "चिकित्सक खोज पर जाएँ", copyToken: "टोकन कॉपी करें", tokenCopied: "टोकन कॉपी हो गया", copyUnavailable: "यहाँ कॉपी उपलब्ध नहीं है — टोकन चिकित्सक को पढ़कर बताएँ।", locker: "चरण 6 · डिजिटल हेल्थ लॉकर", careTimeline: "आपकी देखभाल, एक समयरेखा में।", addDocument: "दस्तावेज़ जोड़ें", view: "देखें", reviewConsent: "सहमति और साझा करना देखें", consent: "चरण 7 · सहमति", recordsChoice: "आपके रिकॉर्ड, आपका निर्णय।", shareSummary: "पुष्टि किया गया सारांश सुविधा के साथ साझा करें", confirmConsent: "सहमति की पुष्टि करें और सुविधा दृश्य खोलें", appointmentConfirmed: "अपॉइंटमेंट की पुष्टि हो गई", draftReady: "प्री-कंसल्टेशन ड्राफ्ट", voiceUnavailable: "यहाँ आवाज़ से इनपुट उपलब्ध नहीं है — टैप करें या लिखें", voiceUnclear: "हम ठीक से सुन नहीं पाए। कृपया दोबारा बोलें या विकल्प चुनें।", voiceStopped: "आवाज़ से इनपुट रुक गया — टैप करें या लिखें" },
  Bengali: { tokenHandoff: "ধাপ ৩ · টোকেন হস্তান্তর", visitReady: "আপনার ভিজিট প্রস্তুত।", showToken: "এই ব্যক্তিগত ভিজিট টোকেনটি আয়ুষ চিকিৎসককে দেখান। এতে নাম, রোগ নির্ণয়, ফোন নম্বর বা পরিচয় নম্বর নেই।", syntheticEncounter: "সিন্থেটিক ভিজিট", opaqueToken: "আপনার ব্যক্তিগত ভিজিট টোকেন", keepToken: "এই কোডটি সঙ্গে রাখুন। চিকিৎসক এটি দিয়ে সিন্থেটিক কেস খুলবেন।", clinicianLookup: "চিকিৎসক খোঁজায় যান", copyToken: "টোকেন কপি করুন", tokenCopied: "টোকেন কপি হয়েছে", copyUnavailable: "এখানে কপি করা যাচ্ছে না — টোকেনটি চিকিৎসককে পড়ে বলুন।", locker: "ধাপ ৬ · ডিজিটাল হেলথ লকার", careTimeline: "আপনার পরিচর্যা, একটিমাত্র সময়রেখায়।", addDocument: "নথি যোগ করুন", view: "দেখুন", reviewConsent: "সম্মতি ও শেয়ারিং পর্যালোচনা করুন", consent: "ধাপ ৭ · সম্মতি", recordsChoice: "আপনার রেকর্ড, আপনার সিদ্ধান্ত।", shareSummary: "নিশ্চিত সারাংশ হাসপাতালের সঙ্গে শেয়ার করুন", confirmConsent: "সম্মতি নিশ্চিত করে হাসপাতাল ভিউ খুলুন", appointmentConfirmed: "অ্যাপয়েন্টমেন্ট নিশ্চিত হয়েছে", draftReady: "প্রি-কনসালটেশন ড্রাফট", voiceUnavailable: "এখানে ভয়েস ইনপুট সমর্থিত নয় — ট্যাপ করুন বা লিখুন", voiceUnclear: "ঠিকভাবে শোনা যায়নি। আবার বলুন বা একটি বিকল্প বেছে নিন।", voiceStopped: "ভয়েস ইনপুট থেমে গেছে — ট্যাপ করুন বা লিখুন" },
  Tamil: { tokenHandoff: "படி 3 · டோக்கன் ஒப்படைப்பு", visitReady: "உங்கள் வருகை தயாராக உள்ளது.", showToken: "இந்த தனிப்பட்ட வருகை டோக்கனை ஆயுஷ் மருத்துவரிடம் காட்டவும். இதில் பெயர், நோயறிதல், தொலைபேசி எண் அல்லது அடையாள எண் இல்லை.", syntheticEncounter: "செயற்கை சந்திப்பு", opaqueToken: "உங்கள் தனிப்பட்ட வருகை டோக்கன்", keepToken: "இந்தக் குறியீட்டை வைத்திருக்கவும். மருத்துவர் இதைப் பயன்படுத்தி செயற்கை வழக்கைத் திறப்பார்.", clinicianLookup: "மருத்துவர் தேடலுக்குச் செல்லவும்", copyToken: "டோக்கனை நகலெடுக்கவும்", tokenCopied: "டோக்கன் நகலெடுக்கப்பட்டது", copyUnavailable: "இங்கே நகலெடுக்க முடியவில்லை — டோக்கனை மருத்துவரிடம் வாசித்துக் கூறவும்.", locker: "படி 6 · டிஜிட்டல் ஹெல்த் லாக்கர்", careTimeline: "உங்கள் பராமரிப்பு, ஒரே காலவரிசையில்.", addDocument: "ஆவணத்தைச் சேர்க்கவும்", view: "பார்க்கவும்", reviewConsent: "ஒப்புதல் மற்றும் பகிர்வை மதிப்பாய்வு செய்யவும்", consent: "படி 7 · ஒப்புதல்", recordsChoice: "உங்கள் பதிவுகள், உங்கள் தேர்வு.", shareSummary: "சரிபார்க்கப்பட்ட சுருக்கத்தை நிலையத்துடன் பகிரவும்", confirmConsent: "ஒப்புதலை உறுதிப்படுத்தி நிலையக் காட்சியைத் திறக்கவும்", appointmentConfirmed: "சந்திப்பு உறுதிப்படுத்தப்பட்டது", draftReady: "முன் ஆலோசனை வரைவு", voiceUnavailable: "இங்கே குரல் உள்ளீடு ஆதரிக்கப்படவில்லை — தட்டவும் அல்லது தட்டச்சு செய்யவும்", voiceUnclear: "தெளிவாகக் கேட்கவில்லை. மீண்டும் பேசவும் அல்லது ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.", voiceStopped: "குரல் உள்ளீடு நிறுத்தப்பட்டது — தட்டவும் அல்லது தட்டச்சு செய்யவும்" },
  Telugu: { tokenHandoff: "దశ 3 · టోకెన్ హ్యాండోవర్", visitReady: "మీ సందర్శన సిద్ధంగా ఉంది.", showToken: "ఈ ప్రైవేట్ సందర్శన టోకెన్‌ను ఆయుష్ వైద్యుడికి చూపండి. ఇందులో పేరు, నిర్ధారణ, ఫోన్ నంబర్ లేదా గుర్తింపు సంఖ్య ఉండదు.", syntheticEncounter: "సింథటిక్ సందర్శన", opaqueToken: "మీ ప్రైవేట్ సందర్శన టోకెన్", keepToken: "ఈ కోడ్‌ను మీ వద్ద ఉంచుకోండి. వైద్యుడు దీనితో సింథటిక్ కేసును తెరుస్తారు.", clinicianLookup: "వైద్యుడి శోధనకు వెళ్లండి", copyToken: "టోకెన్ కాపీ చేయండి", tokenCopied: "టోకెన్ కాపీ అయింది", copyUnavailable: "ఇక్కడ కాపీ అందుబాటులో లేదు — టోకెన్‌ను వైద్యుడికి చదివి చెప్పండి.", locker: "దశ 6 · డిజిటల్ హెల్త్ లాకర్", careTimeline: "మీ సంరక్షణ, ఒకే టైమ్‌లైన్‌లో.", addDocument: "పత్రాన్ని జోడించండి", view: "చూడండి", reviewConsent: "సమ్మతి మరియు భాగస్వామ్యాన్ని సమీక్షించండి", consent: "దశ 7 · సమ్మతి", recordsChoice: "మీ రికార్డులు, మీ ఎంపిక.", shareSummary: "ధృవీకరించిన సారాంశాన్ని కేంద్రంతో పంచుకోండి", confirmConsent: "సమ్మతిని నిర్ధారించి కేంద్ర వీక్షణను తెరవండి", appointmentConfirmed: "అపాయింట్‌మెంట్ నిర్ధారించబడింది", draftReady: "ప్రీ-కన్సల్టేషన్ డ్రాఫ్ట్", voiceUnavailable: "ఇక్కడ వాయిస్ ఇన్‌పుట్‌కు మద్దతు లేదు — ట్యాప్ చేయండి లేదా టైప్ చేయండి", voiceUnclear: "స్పష్టంగా వినలేకపోయాం. మళ్లీ చెప్పండి లేదా ఒక ఎంపికను ఎంచుకోండి.", voiceStopped: "వాయిస్ ఇన్‌పుట్ ఆగిపోయింది — ట్యాప్ చేయండి లేదా టైప్ చేయండి" },
};

export function journeyText(language: PatientLanguage, key: PatientJourneyCopyKey) {
  return journeyCopy[language][key];
}


export const appointmentTypeCatalog = {
  firstVisit: label("First visit", "पहली मुलाकात", "প্রথম ভিজিট", "முதல் வருகை", "మొదటి సందర్శన"),
  followUp: label("Follow-up visit", "फॉलो-अप मुलाकात", "ফলো-আপ ভিজিট", "தொடர் வருகை", "ఫాలో-అప్ సందర్శన"),
  test: label("Test appointment", "जांच अपॉइंटमेंट", "পরীক্ষার অ্যাপয়েন্টমেন্ট", "சோதனை சந்திப்பு", "పరీక్ష అపాయింట్‌మెంట్"),
} as const;

export const hospitalServiceCatalog = {
  opd: label("Outpatient Department", "बाह्य रोगी विभाग", "বহির্বিভাগ", "வெளிநோயாளர் பிரிவு", "బయటి రోగుల విభాగం"),
  pharmacy: label("Pharmacy", "औषधालय", "ফার্মেসি", "மருந்தகம்", "ఫార్మసీ"),
  diagnostics: label("Diagnostics", "जांच सेवाएँ", "ডায়াগনস্টিক পরিষেবা", "பரிசோதனை சேவைகள்", "నిర్ధారణ సేవలు"),
  healthLocker: label("Health Locker", "हेल्थ लॉकर", "হেলথ লকার", "ஹெல்த் லாக்கர்", "హెల్త్ లాకర్"),
} as const;

export const instructionCatalog = {
  arriveEarly: label("Arrive 15 minutes early", "15 मिनट पहले पहुँचें", "১৫ মিনিট আগে আসুন", "15 நிமிடங்கள் முன்கூட்டியே வரவும்", "15 నిమిషాల ముందుగా రండి"),
  bringDocuments: label("Bring previous medical documents", "पिछले चिकित्सा दस्तावेज़ साथ लाएँ", "আগের চিকিৎসা নথি সঙ্গে আনুন", "முந்தைய மருத்துவ ஆவணங்களை கொண்டு வரவும்", "మునుపటి వైద్య పత్రాలను తీసుకురండి"),
  fasting: label("Fasting may be required for some tests", "कुछ जांचों के लिए खाली पेट रहना पड़ सकता है", "কিছু পরীক্ষার জন্য উপবাস প্রয়োজন হতে পারে", "சில பரிசோதனைகளுக்கு உண்ணாவிரதம் தேவைப்படலாம்", "కొన్ని పరీక్షలకు ఉపవాసం అవసరం కావచ్చు"),
} as const;

export type LocalizationDomain = "departments" | "tests" | "specialties" | "appointmentTypes" | "services" | "instructions";

export const departmentAliases: Record<string, Partial<Record<PatientLanguage, string[]>>> = {
  cardiology: { English: ["heart", "heart doctor"], Hindi: ["हृदय", "दिल"], Bengali: ["হৃদয়", "হার্ট"], Tamil: ["இதயம்", "ஹார்ட்"], Telugu: ["గుండె", "హార్ట్"] },
  generalMedicine: { English: ["medicine", "physician"], Hindi: ["दवा", "चिकित्सा"], Bengali: ["মেডিসিন", "চিকিৎসা"], Tamil: ["மருத்துவம்"], Telugu: ["వైద్యం"] },
  orthopaedics: { English: ["bones", "bone doctor"], Hindi: ["हड्डी", "अस्थि"], Bengali: ["হাড়"], Tamil: ["எலும்பு"], Telugu: ["ఎముక"] },
  ayurveda: { English: ["ayurvedic"], Hindi: ["आयुर्वेदिक"], Bengali: ["আয়ুর্বেদিক"], Tamil: ["ஆயுர்வேத"], Telugu: ["ఆయుర్వేద"] },
};


export const facilityCatalog = {
  bharatAyurvedaInstitute: label("Bharat Ayurveda Institute", "भारत आयुर्वेद संस्थान", "ভারত আয়ুর্বেদ ইনস্টিটিউট", "பாரத் ஆயுர்வேத நிறுவனம்", "భారత్ ఆయుర్వేద ఇన్‌స్టిట్యూట్"),
  districtWellnessCentre: label("District AYUSH Wellness Centre", "जिला आयुष वेलनेस सेंटर", "জেলা আয়ুষ ওয়েলনেস সেন্টার", "மாவட்ட ஆயுஷ் நல மையம்", "జిల్లా ఆయుష్ వెల్‌నెస్ సెంటర్"),
} as const;

const facilityUiCopy: Record<PatientLanguage, string> = { English: "Facility", Hindi: "सुविधा", Bengali: "হাসপাতাল", Tamil: "மருத்துவ நிலையம்", Telugu: "కేంద్రం" };
export function facilityText(language: PatientLanguage) { return facilityUiCopy[language]; }
export function localizeFacility(value: string, language: PatientLanguage) {
  const item = Object.values(facilityCatalog).find(candidate => candidate.English === value);
  return item?.[language] || item?.English || value;
}


export type ContinuityCopyKey = "keepLocker" | "lockerStore" | "previewSynthetic" | "prescriptionIntegrity" | "verifiedRecord" | "prescriptionPending" | "clinicianNotSigned" | "consentGranted" | "consentRevoked" | "sharingRecorded" | "consentPending" | "recordsPrivate" | "consentChoice" | "summaryRouted" | "consentIntro";
const continuityCopy: Record<PatientLanguage, Record<ContinuityCopyKey, string>> = {
  English: { keepLocker: "Keep records in Health Locker", lockerStore: "Store your synthetic case sheet, report, and prescription timeline.", previewSynthetic: "Preview uses synthetic records", prescriptionIntegrity: "PRESCRIPTION INTEGRITY", verifiedRecord: "Verified record", prescriptionPending: "Prescription pending", clinicianNotSigned: "The clinician has not signed this record yet", consentGranted: "Intake consent granted", consentRevoked: "Intake consent revoked", sharingRecorded: "Sharing consent recorded", consentPending: "Consent pending", recordsPrivate: "Records kept private", consentChoice: "Choose separately whether to keep your locker and share a verified summary.", summaryRouted: "Only the physician-reviewed draft is routed to the demo facility dashboard.", consentIntro: "This prototype uses a clear, revocable consent moment before records are shared with the facility workspace." },
  Hindi: { keepLocker: "रिकॉर्ड हेल्थ लॉकर में रखें", lockerStore: "अपना सिंथेटिक केस शीट, रिपोर्ट और प्रिस्क्रिप्शन समयरेखा रखें।", previewSynthetic: "सिंथेटिक रिकॉर्ड का पूर्वावलोकन", prescriptionIntegrity: "प्रिस्क्रिप्शन की अखंडता", verifiedRecord: "पुष्टि किया गया रिकॉर्ड", prescriptionPending: "प्रिस्क्रिप्शन लंबित", clinicianNotSigned: "चिकित्सक ने अभी इस रिकॉर्ड पर हस्ताक्षर नहीं किए हैं", consentGranted: "इंटेक सहमति दी गई", consentRevoked: "इंटेक सहमति वापस ली गई", sharingRecorded: "साझा करने की सहमति दर्ज है", consentPending: "सहमति लंबित", recordsPrivate: "रिकॉर्ड निजी रखे गए", consentChoice: "अलग से चुनें कि लॉकर रखना है और सत्यापित सारांश साझा करना है।", summaryRouted: "केवल चिकित्सक द्वारा समीक्षा किया गया ड्राफ्ट डेमो सुविधा डैशबोर्ड पर भेजा जाता है।", consentIntro: "यह प्रोटोटाइप सुविधा कार्यक्षेत्र के साथ रिकॉर्ड साझा करने से पहले स्पष्ट, वापस ली जा सकने वाली सहमति लेता है।" },
  Bengali: { keepLocker: "রেকর্ড হেলথ লকারে রাখুন", lockerStore: "আপনার সিন্থেটিক কেস শিট, রিপোর্ট ও প্রেসক্রিপশনের সময়রেখা সংরক্ষণ করুন।", previewSynthetic: "সিন্থেটিক রেকর্ডের প্রিভিউ", prescriptionIntegrity: "প্রেসক্রিপশনের অখণ্ডতা", verifiedRecord: "নিশ্চিত রেকর্ড", prescriptionPending: "প্রেসক্রিপশন অপেক্ষমাণ", clinicianNotSigned: "চিকিৎসক এখনও এই রেকর্ডে স্বাক্ষর করেননি", consentGranted: "ইনটেক সম্মতি দেওয়া হয়েছে", consentRevoked: "ইনটেক সম্মতি প্রত্যাহার করা হয়েছে", sharingRecorded: "শেয়ার করার সম্মতি নথিভুক্ত", consentPending: "সম্মতি অপেক্ষমাণ", recordsPrivate: "রেকর্ড ব্যক্তিগত রাখা হয়েছে", consentChoice: "লকার রাখা ও নিশ্চিত সারাংশ শেয়ার করার সিদ্ধান্ত আলাদাভাবে নিন।", summaryRouted: "শুধু চিকিৎসকের পর্যালোচিত ড্রাফট ডেমো হাসপাতাল ড্যাশবোর্ডে পাঠানো হয়।", consentIntro: "এই প্রোটোটাইপ হাসপাতাল ওয়ার্কস্পেসে রেকর্ড শেয়ার করার আগে স্পষ্ট, প্রত্যাহারযোগ্য সম্মতি নেয়।" },
  Tamil: { keepLocker: "பதிவுகளை ஹெல்த் லாக்கரில் வைத்திருக்கவும்", lockerStore: "உங்கள் செயற்கை வழக்கு, அறிக்கை மற்றும் மருந்துச் சீட்டு காலவரிசையைச் சேமிக்கவும்.", previewSynthetic: "செயற்கை பதிவின் முன்னோட்டம்", prescriptionIntegrity: "மருந்துச் சீட்டு ஒருமைப்பாடு", verifiedRecord: "சரிபார்க்கப்பட்ட பதிவு", prescriptionPending: "மருந்துச் சீட்டு நிலுவையில்", clinicianNotSigned: "மருத்துவர் இன்னும் இந்தப் பதிவில் கையெழுத்திடவில்லை", consentGranted: "இன்டேக் ஒப்புதல் வழங்கப்பட்டது", consentRevoked: "இன்டேக் ஒப்புதல் திரும்பப் பெறப்பட்டது", sharingRecorded: "பகிர்வு ஒப்புதல் பதிவு செய்யப்பட்டது", consentPending: "ஒப்புதல் நிலுவையில்", recordsPrivate: "பதிவுகள் தனிப்பட்டதாக வைக்கப்பட்டன", consentChoice: "லாக்கரை வைத்திருக்கவும் சரிபார்க்கப்பட்ட சுருக்கத்தைப் பகிரவும் தனித்தனியாகத் தேர்வு செய்யவும்.", summaryRouted: "மருத்துவர் மதிப்பாய்வு செய்த வரைவு மட்டுமே டெமோ நிலையத்திற்குச் செல்லும்.", consentIntro: "இந்த முன்மாதிரி பதிவுகளை நிலையத்துடன் பகிர்வதற்கு முன் தெளிவான, திரும்பப் பெறக்கூடிய ஒப்புதலைப் பெறுகிறது." },
  Telugu: { keepLocker: "రికార్డులను హెల్త్ లాకర్‌లో ఉంచండి", lockerStore: "మీ సింథటిక్ కేస్ షీట్, రిపోర్ట్ మరియు ప్రిస్క్రిప్షన్ టైమ్‌లైన్‌ను భద్రపరచండి.", previewSynthetic: "సింథటిక్ రికార్డు ప్రివ్యూ", prescriptionIntegrity: "ప్రిస్క్రిప్షన్ సమగ్రత", verifiedRecord: "ధృవీకరించిన రికార్డు", prescriptionPending: "ప్రిస్క్రిప్షన్ పెండింగ్", clinicianNotSigned: "వైద్యుడు ఇంకా ఈ రికార్డుపై సంతకం చేయలేదు", consentGranted: "ఇంటేక్ సమ్మతి ఇచ్చారు", consentRevoked: "ఇంటేక్ సమ్మతి ఉపసంహరించారు", sharingRecorded: "పంచుకునే సమ్మతి నమోదు అయింది", consentPending: "సమ్మతి పెండింగ్", recordsPrivate: "రికార్డులు ప్రైవేట్‌గా ఉంచబడ్డాయి", consentChoice: "లాకర్‌ను ఉంచాలా, ధృవీకరించిన సారాంశాన్ని పంచాలా విడిగా ఎంచుకోండి.", summaryRouted: "వైద్యుడు సమీక్షించిన డ్రాఫ్ట్ మాత్రమే డెమో కేంద్ర డ్యాష్‌బోర్డ్‌కు పంపబడుతుంది.", consentIntro: "ఈ ప్రోటోటైప్ కేంద్ర వర్క్‌స్పేస్‌తో రికార్డులు పంచుకునే ముందు స్పష్టమైన, ఉపసంహరించగల సమ్మతిని తీసుకుంటుంది." },
};
export function continuityText(language: PatientLanguage, key: ContinuityCopyKey) { return continuityCopy[language][key]; }


export function localizeAppointmentType(id: keyof typeof appointmentTypeCatalog, language: PatientLanguage) { return appointmentTypeCatalog[id]?.[language] || appointmentTypeCatalog[id]?.English || id; }
export function localizeService(id: keyof typeof hospitalServiceCatalog, language: PatientLanguage) { return hospitalServiceCatalog[id]?.[language] || hospitalServiceCatalog[id]?.English || id; }
export function localizeInstruction(id: keyof typeof instructionCatalog, language: PatientLanguage) { return instructionCatalog[id]?.[language] || instructionCatalog[id]?.English || id; }


export const bookingDateOptions = ["2026-08-30", "2026-08-31"] as const;
export type BookingDateId = (typeof bookingDateOptions)[number];
export function localizeBookingDate(id: string, language: PatientLanguage) {
  const date = new Date(`${id}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return id;
  return new Intl.DateTimeFormat(languageLocale(language), { weekday: "short", day: "numeric", month: "short", timeZone: "UTC" }).format(date);
}

const statusCopy: Record<PatientLanguage, { lastAction: string; granted: string; today: string; pending: string; patientResponses: string; caseVerified: string; caseDraft: string }> = {
  English: { lastAction: "Last action", granted: "Granted", today: "Today", pending: "Pending signature", patientResponses: "Patient responses", caseVerified: "Pre-consultation verified", caseDraft: "Pre-consultation draft" },
  Hindi: { lastAction: "अंतिम कार्रवाई", granted: "दिया गया", today: "आज", pending: "हस्ताक्षर लंबित", patientResponses: "रोगी के उत्तर", caseVerified: "प्री-कंसल्टेशन सत्यापित", caseDraft: "प्री-कंसल्टेशन ड्राफ्ट" },
  Bengali: { lastAction: "শেষ কার্যক্রম", granted: "দেওয়া হয়েছে", today: "আজ", pending: "স্বাক্ষর অপেক্ষমাণ", patientResponses: "রোগীর উত্তর", caseVerified: "প্রি-কনসালটেশন যাচাই হয়েছে", caseDraft: "প্রি-কনসালটেশন ড্রাফট" },
  Tamil: { lastAction: "கடைசி செயல்", granted: "வழங்கப்பட்டது", today: "இன்று", pending: "கையொப்பம் நிலுவையில்", patientResponses: "நோயாளியின் பதில்கள்", caseVerified: "முன் ஆலோசனை சரிபார்க்கப்பட்டது", caseDraft: "முன் ஆலோசனை வரைவு" },
  Telugu: { lastAction: "చివరి చర్య", granted: "ఇచ్చారు", today: "ఈరోజు", pending: "సంతకం పెండింగ్", patientResponses: "రోగి సమాధానాలు", caseVerified: "ప్రీ-కన్సల్టేషన్ ధృవీకరించబడింది", caseDraft: "ప్రీ-కన్సల్టేషన్ డ్రాఫ్ట్" },
};
export function statusText(language: PatientLanguage, key: keyof typeof statusCopy.English) { return statusCopy[language][key]; }


export function normalizeBookingDate(value: string): BookingDateId | string {
  if (value === "30 Aug 2026") return "2026-08-30";
  if (value === "31 Aug 2026") return "2026-08-31";
  return value;
}


const downstreamCopy: Record<PatientLanguage, { generating: string; integrityHelp: string; uploadError: string; invalidToken: string; unavailable: string }> = {
  English: { generating: "Generating a private token…", integrityHelp: "A tamper-evident marker is attached to the clinician-approved prescription.", uploadError: "This document could not be added. Please check the file and try again.", invalidToken: "This token is not available. Ask the clinician to issue a new one.", unavailable: "This option is currently unavailable." },
  Hindi: { generating: "निजी टोकन तैयार हो रहा है…", integrityHelp: "चिकित्सक द्वारा स्वीकृत प्रिस्क्रिप्शन के साथ छेड़छाड़-सूचक चिन्ह जुड़ा है।", uploadError: "यह दस्तावेज़ नहीं जोड़ा जा सका। फ़ाइल जाँचकर फिर कोशिश करें।", invalidToken: "यह टोकन उपलब्ध नहीं है। चिकित्सक से नया टोकन जारी करने को कहें।", unavailable: "यह विकल्प अभी उपलब्ध नहीं है।" },
  Bengali: { generating: "ব্যক্তিগত টোকেন তৈরি হচ্ছে…", integrityHelp: "চিকিৎসকের অনুমোদিত প্রেসক্রিপশনের সঙ্গে পরিবর্তন শনাক্তকারী চিহ্ন যুক্ত আছে।", uploadError: "নথিটি যোগ করা যায়নি। ফাইলটি দেখে আবার চেষ্টা করুন।", invalidToken: "এই টোকেনটি পাওয়া যাচ্ছে না। চিকিৎসককে নতুন টোকেন দিতে বলুন।", unavailable: "এই বিকল্পটি এখন পাওয়া যাচ্ছে না।" },
  Tamil: { generating: "தனிப்பட்ட டோக்கன் உருவாக்கப்படுகிறது…", integrityHelp: "மருத்துவர் அங்கீகரித்த மருந்துச் சீட்டுடன் மாற்றம் கண்டறியும் குறியீடு இணைக்கப்பட்டுள்ளது.", uploadError: "இந்த ஆவணத்தைச் சேர்க்க முடியவில்லை. கோப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.", invalidToken: "இந்த டோக்கன் கிடைக்கவில்லை. மருத்துவரிடம் புதிய டோக்கனைப் பெறவும்.", unavailable: "இந்த விருப்பம் தற்போது கிடைக்கவில்லை." },
  Telugu: { generating: "ప్రైవేట్ టోకెన్ రూపొందుతోంది…", integrityHelp: "వైద్యుడు ఆమోదించిన ప్రిస్క్రిప్షన్‌కు మార్పులను గుర్తించే గుర్తు జతచేయబడింది.", uploadError: "ఈ పత్రాన్ని జోడించలేకపోయాం. ఫైల్‌ను తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.", invalidToken: "ఈ టోకెన్ అందుబాటులో లేదు. వైద్యుడిని కొత్త టోకెన్ ఇవ్వమని అడగండి.", unavailable: "ఈ ఎంపిక ప్రస్తుతం అందుబాటులో లేదు." },
};
export function downstreamText(language: PatientLanguage, key: keyof typeof downstreamCopy.English) { return downstreamCopy[language][key]; }


const handoffCopy: Record<PatientLanguage, string> = {
  English: "Draft case sheet created — private token issued",
  Hindi: "केस शीट का ड्राफ्ट तैयार है — निजी टोकन जारी किया गया",
  Bengali: "কেস শিটের ড্রাফট তৈরি হয়েছে — ব্যক্তিগত টোকেন দেওয়া হয়েছে",
  Tamil: "வழக்கு தாள் வரைவு உருவாக்கப்பட்டது — தனிப்பட்ட டோக்கன் வழங்கப்பட்டது",
  Telugu: "కేస్ షీట్ డ్రాఫ్ట్ రూపొందించబడింది — ప్రైవేట్ టోకెన్ జారీ చేయబడింది",
};
export function handoffText(language: PatientLanguage) { return handoffCopy[language]; }


const patientNotificationCopy: Record<PatientLanguage, { voiceUnavailable: string; voiceUnclear: string; voiceStopped: string; listening: string; draftSaved: string; filesTooLarge: string; invalidFile: string; documentAdded: string; prescriptionSigned: string; reportVerified: string; caseVerified: string }> = {
  English: { voiceUnavailable: "Voice input is not supported here — tap or type instead", voiceUnclear: "We could not hear that clearly. Please repeat or choose an option.", voiceStopped: "Voice capture stopped — tap or type to continue", listening: "Listening for your answer…", draftSaved: "Draft saved for later review", filesTooLarge: "Files must be 10 MB or smaller.", invalidFile: "Use a PDF or image file for this synthetic review.", documentAdded: "Document added for synthetic review; OCR is not connected in this demo.", prescriptionSigned: "Prescription signed and added to Health Locker", reportVerified: "Report marked verified for this demo", caseVerified: "Case sheet verified" },
  Hindi: { voiceUnavailable: "यहाँ वॉइस इनपुट उपलब्ध नहीं है — टैप करें या लिखें", voiceUnclear: "आवाज़ स्पष्ट नहीं सुनाई दी। फिर बोलें या कोई विकल्प चुनें।", voiceStopped: "वॉइस कैप्चर रुक गया — जारी रखने के लिए टैप करें या लिखें", listening: "आपका उत्तर सुना जा रहा है…", draftSaved: "ड्राफ्ट बाद की समीक्षा के लिए सहेजा गया", filesTooLarge: "फ़ाइल 10 MB या उससे छोटी होनी चाहिए।", invalidFile: "इस सिंथेटिक समीक्षा के लिए PDF या इमेज फ़ाइल चुनें।", documentAdded: "दस्तावेज़ सिंथेटिक समीक्षा के लिए जोड़ा गया; इस डेमो में OCR जुड़ा नहीं है।", prescriptionSigned: "प्रिस्क्रिप्शन पर हस्ताक्षर होकर हेल्थ लॉकर में जोड़ा गया", reportVerified: "रिपोर्ट को इस डेमो के लिए सत्यापित किया गया", caseVerified: "केस शीट सत्यापित हुई" },
  Bengali: { voiceUnavailable: "এখানে ভয়েস ইনপুট সমর্থিত নয় — ট্যাপ করুন বা লিখুন", voiceUnclear: "ঠিকভাবে শোনা যায়নি। আবার বলুন বা একটি বিকল্প বেছে নিন।", voiceStopped: "ভয়েস ইনপুট থেমে গেছে — ট্যাপ করুন বা লিখুন", listening: "আপনার উত্তর শোনা হচ্ছে…", draftSaved: "ড্রাফট পরে পর্যালোচনার জন্য সংরক্ষিত হয়েছে", filesTooLarge: "ফাইল ১০ MB বা তার কম হতে হবে।", invalidFile: "এই সিন্থেটিক পর্যালোচনার জন্য PDF বা ছবি ব্যবহার করুন।", documentAdded: "সিন্থেটিক পর্যালোচনার জন্য নথি যোগ হয়েছে; এই ডেমোতে OCR যুক্ত নেই।", prescriptionSigned: "প্রেসক্রিপশনে স্বাক্ষর হয়েছে এবং হেলথ লকারে যোগ হয়েছে", reportVerified: "এই ডেমোর জন্য রিপোর্ট যাচাই করা হয়েছে", caseVerified: "কেস শিট যাচাই হয়েছে" },
  Tamil: { voiceUnavailable: "இங்கே குரல் உள்ளீடு ஆதரிக்கப்படவில்லை — தட்டவும் அல்லது தட்டச்சு செய்யவும்", voiceUnclear: "தெளிவாகக் கேட்கவில்லை. மீண்டும் பேசவும் அல்லது ஒரு விருப்பத்தைத் தேர்ந்தெடுக்கவும்.", voiceStopped: "குரல் உள்ளீடு நிறுத்தப்பட்டது — தட்டவும் அல்லது தட்டச்சு செய்யவும்", listening: "உங்கள் பதில் கேட்கப்படுகிறது…", draftSaved: "வரைவு பின்னர் மதிப்பாய்வுக்காகச் சேமிக்கப்பட்டது", filesTooLarge: "கோப்பு 10 MB அல்லது அதற்கு குறைவாக இருக்க வேண்டும்.", invalidFile: "இந்த செயற்கை மதிப்பாய்வுக்கு PDF அல்லது படக் கோப்பைப் பயன்படுத்தவும்.", documentAdded: "செயற்கை மதிப்பாய்வுக்கு ஆவணம் சேர்க்கப்பட்டது; இந்த டெமோவில் OCR இணைக்கப்படவில்லை.", prescriptionSigned: "மருந்துச் சீட்டு கையொப்பமிடப்பட்டு ஹெல்த் லாக்கரில் சேர்க்கப்பட்டது", reportVerified: "இந்த டெமோவுக்காக அறிக்கை சரிபார்க்கப்பட்டது", caseVerified: "வழக்கு தாள் சரிபார்க்கப்பட்டது" },
  Telugu: { voiceUnavailable: "ఇక్కడ వాయిస్ ఇన్‌పుట్‌కు మద్దతు లేదు — ట్యాప్ చేయండి లేదా టైప్ చేయండి", voiceUnclear: "స్పష్టంగా వినిపించలేదు. మళ్లీ చెప్పండి లేదా ఒక ఎంపికను ఎంచుకోండి.", voiceStopped: "వాయిస్ క్యాప్చర్ ఆగిపోయింది — కొనసాగించడానికి ట్యాప్ చేయండి లేదా టైప్ చేయండి", listening: "మీ సమాధానం వింటున్నాం…", draftSaved: "డ్రాఫ్ట్‌ను తర్వాత సమీక్ష కోసం సేవ్ చేశాం", filesTooLarge: "ఫైల్ 10 MB లేదా అంతకంటే చిన్నదిగా ఉండాలి.", invalidFile: "ఈ సింథటిక్ సమీక్ష కోసం PDF లేదా చిత్ర ఫైల్‌ను ఉపయోగించండి.", documentAdded: "సింథటిక్ సమీక్ష కోసం పత్రం జోడించబడింది; ఈ డెమోలో OCR అనుసంధానం లేదు.", prescriptionSigned: "ప్రిస్క్రిప్షన్‌పై సంతకం చేసి హెల్త్ లాకర్‌లో జోడించాం", reportVerified: "ఈ డెమో కోసం రిపోర్ట్ ధృవీకరించబడింది", caseVerified: "కేస్ షీట్ ధృవీకరించబడింది" },
};
export function patientNotificationText(language: PatientLanguage, key: keyof typeof patientNotificationCopy.English) { return patientNotificationCopy[language][key]; }


const globalPatientNotificationCopy: Record<PatientLanguage, { kioskExpired: string; resetComplete: string }> = {
  English: { kioskExpired: "This kiosk session expired for privacy. The next patient can start safely.", resetComplete: "Synthetic patient session reset" },
  Hindi: { kioskExpired: "गोपनीयता के लिए यह कियोस्क सत्र समाप्त हो गया। अगला मरीज सुरक्षित रूप से शुरू कर सकता है।", resetComplete: "सिंथेटिक मरीज सत्र रीसेट किया गया" },
  Bengali: { kioskExpired: "গোপনীয়তার জন্য এই কিয়স্ক সেশন শেষ হয়েছে। পরের রোগী নিরাপদে শুরু করতে পারবেন।", resetComplete: "সিন্থেটিক রোগী সেশন রিসেট হয়েছে" },
  Tamil: { kioskExpired: "தனியுரிமைக்காக இந்த கியோஸ்க் அமர்வு முடிந்தது. அடுத்த நோயாளர் பாதுகாப்பாகத் தொடங்கலாம்.", resetComplete: "செயற்கை நோயாளர் அமர்வு மீட்டமைக்கப்பட்டது" },
  Telugu: { kioskExpired: "గోప్యత కోసం ఈ కియోస్క్ సెషన్ ముగిసింది. తదుపరి రోగి సురక్షితంగా ప్రారంభించవచ్చు.", resetComplete: "సింథటిక్ రోగి సెషన్ రీసెట్ చేయబడింది" },
};
export function globalPatientNotificationText(language: PatientLanguage, key: keyof typeof globalPatientNotificationCopy.English) { return globalPatientNotificationCopy[language][key]; }


const offlineCopy: Record<PatientLanguage, { explanation: string; pending: string; synced: string; reconnect: string; tryOffline: string }> = {
  English: { explanation: "Offline mode stores synthetic drafts locally and retries safely when you reconnect.", pending: "Pending sync · idempotent retry", synced: "Draft synced", reconnect: "Reconnect", tryOffline: "Try offline mode" },
  Hindi: { explanation: "ऑफ़लाइन मोड सिंथेटिक ड्राफ्ट स्थानीय रूप से सहेजता है और कनेक्शन लौटने पर सुरक्षित रूप से पुनः प्रयास करता है।", pending: "सिंक लंबित · सुरक्षित पुनः प्रयास", synced: "ड्राफ्ट सिंक हुआ", reconnect: "कनेक्ट करें", tryOffline: "ऑफ़लाइन मोड आज़माएँ" },
  Bengali: { explanation: "অফলাইন মোড সিন্থেটিক ড্রাফট স্থানীয়ভাবে রাখে এবং সংযোগ ফিরলে নিরাপদে আবার চেষ্টা করে।", pending: "সিঙ্ক বাকি · নিরাপদে আবার চেষ্টা হবে", synced: "ড্রাফট সিঙ্ক হয়েছে", reconnect: "আবার সংযোগ করুন", tryOffline: "অফলাইন মোড চেষ্টা করুন" },
  Tamil: { explanation: "ஆஃப்லைன் பயன்முறை செயற்கை வரைவுகளை உள்ளூரில் சேமித்து, இணைப்பு திரும்பியதும் பாதுகாப்பாக மீண்டும் முயற்சிக்கும்.", pending: "ஒத்திசைவு நிலுவையில் · பாதுகாப்பான மறுமுயற்சி", synced: "வரைவு ஒத்திசைக்கப்பட்டது", reconnect: "மீண்டும் இணைக்கவும்", tryOffline: "ஆஃப்லைன் பயன்முறையை முயற்சிக்கவும்" },
  Telugu: { explanation: "ఆఫ్‌లైన్ మోడ్ సింథటిక్ డ్రాఫ్ట్‌లను స్థానికంగా ఉంచి, కనెక్షన్ వచ్చినప్పుడు సురక్షితంగా మళ్లీ ప్రయత్నిస్తుంది.", pending: "సింక్ పెండింగ్ · సురక్షిత రీట్రై", synced: "డ్రాఫ్ట్ సింక్ అయింది", reconnect: "మళ్లీ కనెక్ట్ చేయండి", tryOffline: "ఆఫ్‌లైన్ మోడ్ ప్రయత్నించండి" },
};
export function offlineText(language: PatientLanguage, key: keyof typeof offlineCopy.English) { return offlineCopy[language][key]; }
