import React from 'react';
import { FaExternalLinkAlt, FaRegCalendarAlt, FaUserCheck } from 'react-icons/fa';

const GovernmentSchemes = ({ language, onTalkToAi }) => {
    const schemesEn = [
        {
            id: 1,
            title: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
            description: "Direct income support of ₹6,000 per year to all landholding farmer families in three equal installments.",
            eligibility: "All landholding farmer families.",
            deadline: "Ongoing",
            link: "https://pmkisan.gov.in/",
            isNew: true
        },
        {
            id: 2,
            title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
            description: "Crop insurance scheme that provides financial support to farmers suffering from crop loss due to natural calamities.",
            eligibility: "All farmers including sharecroppers and tenant farmers.",
            deadline: "July 31 / Dec 31",
            link: "https://pmfby.gov.in/",
            isNew: false
        },
        {
            id: 3,
            title: "Soil Health Card Scheme",
            description: "Provides information to farmers on the nutrient status of their soil along with recommendations on appropriate dosage of nutrients.",
            eligibility: "All farmers.",
            deadline: "Every 2 years",
            link: "https://soilhealth.dac.gov.in/",
            isNew: false
        },
        {
            id: 4,
            title: "Kisan Credit Card (KCC)",
            description: "Provides adequate and timely credit support to farmers for their cultivation and agriculture needs.",
            eligibility: "Farmers, Tenant Farmers, Sharecroppers.",
            deadline: "Ongoing",
            link: "https://www.myscheme.gov.in/schemes/kcc",
            isNew: false
        },
        {
            id: 5,
            title: "e-NAM (National Agriculture Market)",
            description: "Pan-India electronic trading portal which networks existing APMC mandis to create a unified national market.",
            eligibility: "Farmers with produce to sell.",
            deadline: "Real-time trading",
            link: "https://www.enam.gov.in/",
            isNew: true
        },
        {
            id: 6,
            title: "Paramparagat Krishi Vikas Yojana (PKVY)",
            description: "Promotes organic farming through cluster approach and provides financial assistance for organic inputs.",
            eligibility: "Farmer Clusters (Groups).",
            deadline: "Project based",
            link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx",
            isNew: false
        },
        {
            id: 7,
            title: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
            description: "Focuses on extending the coverage of irrigation 'Har Khet ko Pani' and improving water use efficiency.",
            eligibility: "Farmers with cultivable land.",
            deadline: "Ongoing",
            link: "https://pmksy.gov.in/",
            isNew: false
        }
    ];

    const schemesHi = [
        {
            id: 1,
            title: "पीएम-किसान (प्रधानमंत्री किसान सम्मान निधि)",
            description: "सभी भूमिधारक किसान परिवारों को तीन समान किस्तों में ₹6,000 प्रति वर्ष की प्रत्यक्ष आय सहायता।",
            eligibility: "सभी भूमिधारक किसान परिवार।",
            deadline: "जारी है",
            link: "https://pmkisan.gov.in/",
            isNew: true
        },
        {
            id: 2,
            title: "प्रधानमंत्री फसल बीमा योजना (PMFBY)",
            description: "फसल बीमा योजना जो प्राकृतिक आपदाओं के कारण फसल हानि से पीड़ित किसानों को वित्तीय सहायता प्रदान करती है।",
            eligibility: "बटाईदार और काश्तकार किसानों सहित सभी किसान।",
            deadline: "31 जुलाई / 31 दिसंबर",
            link: "https://pmfby.gov.in/",
            isNew: false
        },
        {
            id: 3,
            title: "मृदा स्वास्थ्य कार्ड योजना",
            description: "किसानों को पोषक तत्वों की उचित खुराक पर सिफारिशों के साथ उनकी मिट्टी की पोषक स्थिति के बारे में जानकारी प्रदान करता है।",
            eligibility: "देश के सभी किसान।",
            deadline: "हर 2 साल में",
            link: "https://soilhealth.dac.gov.in/",
            isNew: false
        },
        {
            id: 4,
            title: "किसान क्रेडिट कार्ड (KCC)",
            description: "किसानों को उनकी खेती और अन्य जरूरतों के लिए पर्याप्त और समय पर ऋण सहायता प्रदान करता है।",
            eligibility: "किसान, काश्तकार किसान, बटाईदार।",
            deadline: "जारी है",
            link: "https://www.myscheme.gov.in/schemes/kcc",
            isNew: false
        },
        {
            id: 5,
            title: "ई-नाम (राष्ट्रीय कृषि बाजार)",
            description: "अखिल भारतीय इलेक्ट्रॉनिक ट्रेडिंग पोर्टल जो कृषि जिंसों के लिए एक एकीकृत राष्ट्रीय बाजार बनाने के लिए मौजूदा एपीएमसी मंडियों को जोड़ता है।",
            eligibility: "बेचने के लिए उपज वाले किसान।",
            deadline: "वास्तविक समय व्यापार",
            link: "https://www.enam.gov.in/",
            isNew: true
        },
        {
            id: 6,
            title: "परम्परागत कृषि विकास योजना (PKVY)",
            description: "क्लस्टर दृष्टिकोण के माध्यम से जैविक खेती को बढ़ावा देता है और जैविक आदानों के लिए वित्तीय सहायता प्रदान करता है।",
            eligibility: "किसान क्लस्टर (सहमह)।",
            deadline: "परियोजना आधारित",
            link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx",
            isNew: false
        },
        {
            id: 7,
            title: "प्रधानमंत्री कृषि सिंचाई योजना (PMKSY)",
            description: "'हर खेत को पानी' और जल उपयोग दक्षता 'प्रति बूंद अधिक फसल' में सुधार करने के लिए सिंचाई के कवरेज को बढ़ाने पर केंद्रित है।",
            eligibility: "खेती योग्य भूमि वाले किसान।",
            deadline: "जारी परियोजनाएं",
            link: "https://pmksy.gov.in/",
            isNew: false
        }
    ];

    const schemesTe = [
        {
            id: 1,
            title: "PM-KISAN (ప్రధాన మంత్రి కిసాన్ సమ్మాన్ నిధి)",
            description: "అన్ని భూమి కలిగిన రైతు కుటుంబాలకు మూడు సమ వాయిదాలలో సంవత్సరానికి ₹6,000 ప్రత్యక్ష ఆదాయ సహాయం.",
            eligibility: "అన్ని భూమి కలిగిన రైతు కుటుంబాలు.",
            deadline: "కొనసాగుతోంది",
            link: "https://pmkisan.gov.in/",
            isNew: true
        },
        {
            id: 2,
            title: "ప్రధాన మంత్రి ఫసల్ బీమా యోజన (PMFBY)",
            description: "ప్రకృతి వైపరీత్యాల కారణంగా పంట నష్టపోయిన రైతులకు ఆర్థిక సహాయం అందించే పంటల బీమా పథకం.",
            eligibility: "కౌలు రైతులు మరియు భాగస్వామ్య రైతులతో సహా అందరు రైతులు.",
            deadline: "జూలై 31 / డిసెంబర్ 31",
            link: "https://pmfby.gov.in/",
            isNew: false
        },
        {
            id: 3,
            title: "సాయిల్ హెల్త్ కార్డ్ పథకం",
            description: "రైతులకు వారి భూమి యొక్క పోషక స్థితి మరియు ఎరువుల మోతాదు సిఫార్సులతో కూడిన సమాచారాన్ని అందిస్తుంది.",
            eligibility: "దేశంలోని రైతులందరూ.",
            deadline: "ప్రతి 2 సంవత్సరాలకు",
            link: "https://soilhealth.dac.gov.in/",
            isNew: false
        },
        {
            id: 4,
            title: "కిసాన్ క్రెడిట్ కార్డ్ (KCC)",
            description: "రైతులకు వారి సాగు మరియు ఇతర అవసరాల కోసం తగినంత మరియు సమయానుకూల రుణ సహాయం అందిస్తుంది.",
            eligibility: "రైతులు, కౌలు రైతులు, భాగస్వామ్య రైతులు.",
            deadline: "కొనసాగుతోంది",
            link: "https://www.myscheme.gov.in/schemes/kcc",
            isNew: false
        },
        {
            id: 5,
            title: "e-NAM (జాతీయ వ్యవసాయ మార్కెట్)",
            description: "వ్యవసాయ వస్తువుల కోసం ఏకీకృత జాతీయ మార్కెట్‌ను రూపొందించడానికి ప్రస్తుత APMC మండీలను నెట్‌వర్క్ చేసే పాన్-ఇండియా ఎలక్ట్రానిక్ ట్రేడింగ్ పోర్టల్.",
            eligibility: "విక్రయించడానికి పంట ఉన్న రైతులు.",
            deadline: "నిజ సమయ వర్తకం",
            link: "https://www.enam.gov.in/",
            isNew: true
        },
        {
            id: 6,
            title: "పరంపరాగత్ కృషి వికాస్ యోజన (PKVY)",
            description: "క్లస్టర్ విధానం ద్వారా సేంద్రీయ వ్యవసాయాన్ని ప్రోత్సహిస్తుంది మరియు సేంద్రీయ ఇన్పుట్ల కోసం ఆర్థిక సహాయం అందిస్తుంది.",
            eligibility: "రైతు క్లస్టర్లు (గుంపులు).",
            deadline: "ప్రాజెక్ట్ ఆధారిత",
            link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx",
            isNew: false
        },
        {
            id: 7,
            title: "ప్రధాన మంత్రి కృషి సించాయి యోజన (PMKSY)",
            description: "నీటి పారుదల సౌకర్యాలను విస్తరించడం 'హర్ ఖేత్ కో పానీ' మరియు నీటి వినియోగ సామర్థ్యాన్ని మెరుగుపరచడం 'మోర్ క్రాప్ పర్ డ్రాప్' పై దృష్టి సారిస్తుంది.",
            eligibility: "సాగు భూమి ఉన్న రైతులు.",
            deadline: "కొనసాగుతున్న ప్రాజెక్టులు",
            link: "https://pmksy.gov.in/",
            isNew: false
        }
    ];

    const schemesTn = [
        {
            id: 1,
            title: "PM-KISAN (பிரதான் மந்திரி கிசான் சம்மான் நிதி)",
            description: "அனைத்து நிலம் வைத்திருக்கும் விவசாயக் குடும்பங்களுக்கும் ஆண்டுக்கு ₹6,000 மூன்று சம தவணைகளில் நேரடி வருமான ஆதரவு.",
            eligibility: "நிலம் வைத்திருக்கும் அனைத்து விவசாயக் குடும்பங்கள்.",
            deadline: "தொடர்கிறது",
            link: "https://pmkisan.gov.in/",
            isNew: true
        },
        {
            id: 2,
            title: "பிரதான் மந்திரி பயிர் காப்பீட்டுத் திட்டம் (PMFBY)",
            description: "இயற்கை சீற்றங்களால் பயிர் இழப்பைச் சந்திக்கும் விவசாயிகளுக்கு நிதி உதவி வழங்கும் பயிர் காப்பீட்டுத் திட்டம்.",
            eligibility: "குத்தகை விவசாயிகள் மற்றும் பங்கு விவசாயிகள் உட்பட அனைத்து விவசாயிகள்.",
            deadline: "ஜூலை 31 / டிசம்பர் 31",
            link: "https://pmfby.gov.in/",
            isNew: false
        },
        {
            id: 3,
            title: "மண் சுகாதார அட்டை திட்டம்",
            description: "விவசாயிகளுக்கு அவர்களின் மண்ணின் ஊட்டச்சத்து நிலை மற்றும் உரங்களின் பரிந்துரைக்கப்பட்ட அளவு குறித்த தகவல்களை வழங்குகிறது.",
            eligibility: "நாட்டின் அனைத்து விவசாயிகள்.",
            deadline: "ஒவ்வொரு 2 ஆண்டுகளுக்கும்",
            link: "https://soilhealth.dac.gov.in/",
            isNew: false
        },
        {
            id: 4,
            title: "கிசான் கிரெடிட் கார்டு (KCC)",
            description: "விவசாயிகளுக்கு அவர்களின் சாகுபடி மற்றும் பிறத் தேவைகளுக்கு போதுமான மற்றும் சரியான நேரத்தில் கடன் உதவி வழங்குகிறது.",
            eligibility: "விவசாயிகள், குத்தகை விவசாயிகள், பங்கு விவசாயிகள்.",
            deadline: "தொடர்கிறது",
            link: "https://www.myscheme.gov.in/schemes/kcc",
            isNew: false
        },
        {
            id: 5,
            title: "e-NAM (தேசிய வேளாண் சந்தை)",
            description: "விவசாயப் பொருட்களுக்கான ஒருங்கிணைந்த தேசிய சந்தையை உருவாக்க இருக்கும் APMC மண்டிகளை இணைக்கும் அகில இந்திய மின்னணு வர்த்தக தளம்.",
            eligibility: "விற்க விளைபொருள் வைத்திருக்கும் விவசாயிகள்.",
            deadline: "நிகழ்நேர வர்த்தகம்",
            link: "https://www.enam.gov.in/",
            isNew: true
        },
        {
            id: 6,
            title: "பரம்பராகத் கிரிஷி விகாஸ் யோஜனா (PKVY)",
            description: "குழு அணுகுமுறை மூலம் இயற்கை விவசாயத்தை ஊக்குவிக்கிறது மற்றும் இயற்கை உள்ளீடுகளுக்கு நிதி உதவி வழங்குகிறது.",
            eligibility: "விவசாயி குழுக்கள்.",
            deadline: "திட்டம் சார்ந்தது",
            link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx",
            isNew: false
        },
        {
            id: 7,
            title: "பிரதான் மந்திரி கிரிஷி சின்சாயி யோஜனா (PMKSY)",
            description: "பாசன வசதிகளை விரிவுபடுத்துதல் 'ஒவ்வொரு வயலுக்கும் நீர்' மற்றும் நீர் பயன்பாட்டுத் திறனை மேம்படுத்துதல் 'ஒவ்வொரு துளிக்கும் அதிக பயிர்' ஆகியவற்றில் கவனம் செலுத்துகிறது.",
            eligibility: "சாகுபடி நிலம் உள்ள விவசாயிகள்.",
            deadline: "தொடரும் திட்டங்கள்",
            link: "https://pmksy.gov.in/",
            isNew: false
        }
    ];

    const getContent = () => {
        switch (language) {
            case 'hi': return { schemes: schemesHi, header: "सरकारी योजनाएं", sub: "नवीनतम कृषि नीतियों और वित्तीय सहायता के साथ अद्यतित रहें।", new: "नया", elig: "पात्रता", dead: "अंतिम तिथि", apply: "अभी आवेदन करें", helpTitle: "आवेदन में सहायता चाहिए?", helpDesc: "इन योजनाओं के बारे में विशेष रूप से हमारे एआई सहायक से पूछें ताकि व्यक्तिगत पात्रता सलाह मिल सके।", talk: "कर्शा AI से बात करें" };
            case 'te': return { schemes: schemesTe, header: "ప్రభుత్వ పథకాలు", sub: "తాజా వ్యవసాయ విధానాలు మరియు ఆర్థిక సహాయాలతో అప్‌డేట్‌గా ఉండండి.", new: "కొత్తది", elig: "అర్హత", dead: "గడువు", apply: "దరఖాస్తు చేయండి", helpTitle: "సహాయం కావాలా?", helpDesc: "వ్యక్తిగత అర్హత సలహా పొందడానికి ఈ పథకాల గురించి మా AI అసిస్టెంట్‌ని అడగండి.", talk: "Karsha AIని అడగండి" };
            case 'tn': return { schemes: schemesTn, header: "அரசுத் திட்டங்கள்", sub: "சமீபத்திய விவசாயக் கொள்கைகள் மற்றும் நிதி உதவிகளுடன் புதுப்பித்த நிலையில்ிருங்கள்.", new: "புதியது", elig: "தகுதி", dead: "கடைசி தேதி", apply: "விண்ணப்பிக்கவும்", helpTitle: "உதவி தேவையா?", helpDesc: "தனிப்பயனாக்கப்பட்ட தகுதி ஆலோசனையைப் பெற இந்தத் திட்டங்களைப் பற்றி எங்கள் AI உதவியாளரிடம் கேளுங்கள்.", talk: "Karsha AIயிடம் பேசுங்கள்" };
            default: return { schemes: schemesEn, header: "Government Schemes", sub: "Stay updated with the latest agricultural policies and financial aids.", new: "New", elig: "Eligibility", dead: "Deadline", apply: "Apply Now", helpTitle: "Need help with applications?", helpDesc: "Ask our AI Assistant specifically about these schemes to get personalized eligibility advice.", talk: "Talk to Karsha AI" };
        }
    };

    const content = getContent();

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header>
                <h1 className="text-3xl font-bold text-emerald-900">{content.header}</h1>
                <p className="text-emerald-600 mt-2 font-medium">
                    {content.sub}
                </p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {content.schemes.map((scheme) => (
                    <div key={scheme.id} className="nature-card p-6 flex flex-col relative group overflow-hidden">
                        {scheme.isNew && (
                            <div className="absolute top-4 right-4 bg-red-500 text-white text-[10px] font-black px-2 py-1 rounded-full uppercase tracking-widest animate-pulse z-10">
                                {content.new}
                            </div>
                        )}

                        <div className="flex-1">
                            <h3 className="text-xl font-bold text-emerald-900 mb-3 group-hover:text-emerald-600 transition-colors">
                                {scheme.title}
                            </h3>
                            <p className="text-emerald-700/80 text-sm leading-relaxed mb-6 font-medium">
                                {scheme.description}
                            </p>

                            <div className="space-y-3 mb-8">
                                <div className="flex items-center gap-3 text-emerald-700 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                                    <FaUserCheck className="text-lg text-emerald-500" />
                                    <div>
                                        <p className="text-[10px] uppercase font-black tracking-widest text-emerald-700">{content.elig}</p>
                                        <p className="text-xs font-bold">{scheme.eligibility}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 text-emerald-700 bg-emerald-50/50 p-3 rounded-xl border border-emerald-100">
                                    <FaRegCalendarAlt className="text-lg text-emerald-500" />
                                    <div>
                                        <p className="text-[10px] uppercase font-black tracking-widest text-emerald-700">{content.dead}</p>
                                        <p className="text-xs font-bold">{scheme.deadline}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <a
                            href={scheme.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200"
                        >
                            <span>{content.apply}</span>
                            <FaExternalLinkAlt className="text-xs" />
                        </a>
                    </div>
                ))}
            </div>

            <div className="nature-card p-8 bg-emerald-900 text-emerald-50 border-none relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
                <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4">{content.helpTitle}</h3>
                    <p className="text-emerald-200 font-medium mb-6">
                        {content.helpDesc}
                    </p>
                    <button
                        onClick={() => onTalkToAi(content.helpDesc)}
                        className="bg-white text-emerald-900 px-6 py-3 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-emerald-100 transition-all font-sans"
                    >
                        {content.talk}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GovernmentSchemes;
