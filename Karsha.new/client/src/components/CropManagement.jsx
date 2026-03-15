import React, { useState, useEffect } from 'react';
import {
    FaSeedling, FaCalendarAlt, FaCheckCircle, FaExclamationTriangle, FaPlus,
    FaInfoCircle, FaClock, FaWater, FaVial, FaChartLine, FaArrowRight,
    FaTractor, FaTrash, FaForward, FaHistory, FaLeaf
} from 'react-icons/fa';

const CROP_PROFILES = {
    rice: {
        id: 'rice',
        name: { en: 'Paddy (Rice)', hi: 'धान (चावल)', te: 'వరి', tn: 'நெல்' },
        stages: [
            {
                id: 'preparation', duration: 15, tasks: [
                    { id: 't1', text: { en: 'Plow field twice', hi: 'खेत की दो बार जुताई करें', te: 'పొలాన్ని రెండుసార్లు దున్నండి', tn: 'வயலை இரண்டு முறை உழவும்' } },
                    { id: 't2', text: { en: 'Apply 10-15 tons/ha of FYM', hi: '10-15 टन/हेक्टेयर एफवाईएम डालें', te: 'హెక్టారుకు 10-15 టన్నుల పశువుల ఎరువు వేయండి', tn: 'ஹெக்டேருக்கு 10-15 டன் தொழுவுரம் இடவும்' } },
                    { id: 't3', text: { en: 'Level the field for uniform water', hi: 'समान पानी के लिए खेत को समतल करें', te: 'నీటి పారుదల కోసం పొలాన్ని చదును చేయండి', tn: 'சீரான தண்ணீருக்கு வயலை சமன் செய்யவும்' } }
                ]
            },
            {
                id: 'sowing', duration: 10, tasks: [
                    { id: 't4', text: { en: 'Treat seeds with bio-pesticide', hi: 'जैव कीटनाशक से बीजों का उपचार करें', te: 'విత్తనాలను జీవ కీటకనాశినితో శుద్ధి చేయండి', tn: 'உயிர் பூச்சிக்கொல்லி மூலம் விதைகளை நேர்த்தி செய்யவும்' } },
                    { id: 't5', text: { en: 'Maintain 20x15 cm spacing', hi: '20x15 सेमी की दूरी बनाए रखें', te: '20x15 సెంటీమీటర్ల దూరం పాటించండి', tn: '20x15 செமீ இடைவெளியைப் பராமரிக்கவும்' } }
                ]
            },
            {
                id: 'growth', duration: 60, tasks: [
                    { id: 't6', text: { en: 'First top dressing of Urea (20 DAT)', hi: 'यूरिया का पहला छिड़काव (20 दिन)', te: 'యూరియా మొదటి దఫా వేయండి (20 రోజులు)', tn: 'யூரியாவின் முதல் மேல் உரம் (20 நாட்கள்)' } },
                    { id: 't7', text: { en: 'Maintain 5cm water level', hi: '5 सेमी पानी का स्तर बनाए रखें', te: '5 సెంటీమీటర్ల నీటి మట్టాన్ని నిర్వహించండి', tn: '5 செமீ நீர்மட்டத்தைப் பராமரிக்கவும்' } },
                    { id: 't8', text: { en: 'Second top dressing of Potash', hi: 'पोटाश का दूसरा छिड़काव', te: 'పొటాష్ రెండో దఫా వేయండి', tn: 'பொட்டாஷின் இரண்டாவது மேல் உரம்' } }
                ]
            },
            {
                id: 'protection', duration: 30, tasks: [
                    { id: 't9', text: { en: 'Monitor for Stem Borer', hi: 'तना छेदक की निगरानी करें', te: 'కాండం తొలిచే పురుగును గమనించండి', tn: 'தண்டு துளைப்பான் இருக்கிறதா என்று கண்காணிக்கவும்' } },
                    { id: 't10', text: { en: 'Spray Neem oil if pests visible', hi: 'कीट दिखने पर नीम के तेल का छिड़काव करें', te: 'పురుగులు కనిపిస్తే వేప నూనె పిచికారీ చేయండి', tn: 'பூச்சிகள் தெரிந்தால் வேப்ப எண்ணெய் தெளிக்கவும்' } }
                ]
            },
            {
                id: 'harvest', duration: 15, tasks: [
                    { id: 't11', text: { en: 'Drain field 10 days before harvest', hi: 'कटाई से 10 दिन पहले खेत का पानी निकाल दें', te: 'కోతకు 10 రోజుల ముందు పొలం నుండి నీటిని తీసివేయండి', tn: 'அறுவடைக்கு 10 நாட்களுக்கு முன்பு வயலை வடிக்கவும்' } },
                    { id: 't12', text: { en: 'Cut at 15-20% moisture level', hi: '15-20% नमी के स्तर पर काटें', te: '15-20% తేమ ఉన్నప్పుడు కోయండి', tn: '15-20% ஈரப்பதம் இருக்கும்போது அறுவடை செய்யவும்' } }
                ]
            }
        ]
    },
    wheat: {
        id: 'wheat',
        name: { en: 'Wheat', hi: 'गेहूं', te: 'గోధుమ', tn: 'கோதுமை' },
        stages: [
            {
                id: 'preparation', duration: 20, tasks: [
                    { id: 'w1', text: { en: 'Tillage for fine seedbed', hi: 'महीन बीजों के लिए जुताई', te: 'మెత్తటి విత్తన బెడ్ కోసం దున్నడం', tn: 'மென்மையான விதைத் தளத்திற்கு உழுதல்' } },
                    { id: 'w2', text: { en: 'Pre-sowing irrigation', hi: 'बुवाई से पहले सिंचाई', te: 'విత్తడానికి ముందు నీటి పారుదల', tn: 'விதைப்பதற்கு முந்தைய பாசனம்' } }
                ]
            },
            {
                id: 'sowing', duration: 7, tasks: [
                    { id: 'w3', text: { en: 'Drill sowing at 5-6 cm depth', hi: '5-6 सेमी गहराई पर ड्रिल बुवाई', te: '5-6 సెంటీమీటర్ల లోతులో విత్తనాలు విత్తండి', tn: '5-6 செமீ ஆழத்தில் துளை விதைப்பு' } },
                    { id: 'w4', text: { en: 'Seed treatment for Smut control', hi: 'स्मट नियंत्रण के लिए बीज उपचार', te: 'స్మట్ నియంత్రణ కోసం విత్తన శుద్ధి', tn: 'கரிப்பூட்டை நோயைக் கட்டுப்படுத்த விதை நேர்த்தி' } }
                ]
            },
            {
                id: 'growth', duration: 90, tasks: [
                    { id: 'w5', text: { en: 'Irrigation at CRI stage (21 days)', hi: 'CRI चरण में सिंचाई (21 दिन)', te: 'CRI దశలో నీటి పారుదల (21 రోజులు)', tn: 'CRI நிலையில் பாசனம் (21 நாட்கள்)' } },
                    { id: 'w6', text: { en: 'Apply first dose of Nitrogen', hi: 'नाइट्रोजन की पहली खुराक डालें', te: 'నత్రజని మొదటి దఫా వేయండి', tn: 'நைட்ரஜனின் முதல் அளவைப் பயன்படுத்தவும்' } },
                    { id: 'w7', text: { en: 'Weed control (manual or herbicide)', hi: 'खरपतवार नियंत्रण (मैन्युअल या शाकनाशी)', te: 'కలుపు నియంత్రణ (మాన్యువల్ లేదా హెర్బిసైడ్)', tn: 'களை கட்டுப்பாடு (கைமுறை அல்லது களைக்கொல்லி)' } }
                ]
            },
            {
                id: 'protection', duration: 20, tasks: [
                    { id: 'w8', text: { en: 'Monitor for Rust diseases', hi: 'रस्ट रोगों की निगरानी करें', te: 'తుప్పు తెగుళ్ల కోసం గమనించండి', tn: 'துரு நோய்களைக் கண்காணிக்கவும்' } }
                ]
            },
            {
                id: 'harvest', duration: 15, tasks: [
                    { id: 'w9', text: { en: 'Harvest when grains are hard', hi: 'दाना सख्त होने पर काटें', te: 'గింజ గట్టిపడినప్పుడు కోయండి', tn: 'தானியங்கள் கடினமாக இருக்கும்போது அறுவடை செய்யவும்' } }
                ]
            }
        ]
    },
    cotton: {
        id: 'cotton',
        name: { en: 'Cotton', hi: 'कपास', te: 'పత్తి', tn: 'பருத்தி' },
        stages: [
            {
                id: 'preparation', duration: 25, tasks: [
                    { id: 'c1', text: { en: 'Deep summer plowing', hi: 'गहरी गर्मी की जुताई', te: 'వేసవిలో లోతుగా దున్నడం', tn: 'கோடைகால ஆழமான உழவு' } },
                    { id: 'c2', text: { en: 'Soil testing for nutrient map', hi: 'पोषक तत्वों के लिए मिट्टी परीक्षण', te: 'పోషక విలువల కోసం నేల పరీక్ష', tn: 'ஊட்டச்சத்து வரைபடத்திற்கான மண் பரிசோதனை' } }
                ]
            },
            {
                id: 'sowing', duration: 15, tasks: [
                    { id: 'c3', text: { en: 'Dibbling seeds at proper depth', hi: 'उचित गहराई पर बीजों की डिबलिंग', te: 'సరియైన లోతులో విత్తనాలు విత్తండి', tn: 'சரியான ஆழத்தில் விதைகளை நடுதல்' } },
                    { id: 'c4', text: { en: 'Gap filling after 10 days', hi: '10 दिनों के बाद अंतराल भरना', te: '10 రోజుల తర్వాత ఖాళీలను పూరించండి', tn: '10 நாட்களுக்குப் பிறகு இடைவெளியை நிரப்புதல்' } }
                ]
            },
            {
                id: 'growth', duration: 100, tasks: [
                    { id: 'c5', text: { en: 'Thinning to maintain population', hi: 'जनसंख्या बनाए रखने के लिए छंटाई', te: 'మొక్కల సంఖ్యను నిర్వహించడానికి పలుచన చేయండి', tn: 'மக்கள்தொகையைப் பராமரிக்க மெலித்தல்' } },
                    { id: 'c6', text: { en: 'Square formation stage monitoring', hi: 'स्क्वायर गठन चरण की निगरानी', te: 'మొగ్గలు వేసే దశను గమనించండి', tn: 'சதுர உருவாக்கம் நிலையைக் கண்காணித்தல்' } },
                    { id: 'c7', text: { en: 'Apply MOP fertilizer', hi: 'एमओपी उर्वरक डालें', te: 'MOP ఎరువు వేయండి', tn: 'MOP உரத்தைப் பயன்படுத்தவும்' } }
                ]
            },
            {
                id: 'protection', duration: 40, tasks: [
                    { id: 'c8', text: { en: 'Monitor for Bollworms', hi: 'बोलवर्म की निगरानी करें', te: 'కాయ తొలిచే పురుగును గమనించండి', tn: 'காய்ப்புழுக்களைக் கண்காணிக்கவும்' } },
                    { id: 'c9', text: { en: 'Pheromone trap installation', hi: 'फेरोमोन ट्रैप स्थापना', te: 'లింగాకర్షక బుట్టలను ఏర్పాటు చేయండి', tn: 'பெரோமோன் பொறி நிறுவுதல்' } }
                ]
            },
            {
                id: 'harvest', duration: 30, tasks: [
                    { id: 'c10', text: { en: 'Picking from bottom to top', hi: 'नीचे से ऊपर तक तोड़ना', te: 'క్రింద నుండి పైకి కోయండి', tn: 'கீழிருந்து மேலாகப் பறித்தல்' } },
                    { id: 'c11', text: { en: 'Grade and store in dry place', hi: 'ग्रेड करें और सूखी जगह पर स्टोर करें', te: 'గ్రేడింగ్ చేసి పొడి ప్రదేశంలో నిల్వ చేయండి', tn: 'தரம் பிரித்து உலர்ந்த இடத்தில் சேமிக்கவும்' } }
                ]
            }
        ]
    },
    sugarcane: {
        id: 'sugarcane',
        name: { en: 'Sugarcane', hi: 'गन्ना', te: 'చెరకు', tn: 'கரும்பு' },
        stages: [
            {
                id: 'preparation', duration: 30, tasks: [
                    { id: 'sg1', text: { en: 'Deep plowing and harrowing', hi: 'गहरी जुताई और हैरोइंग', te: 'లోతైన దున్నడం మరియు హారోయింగ్', tn: 'ஆழமான உழவு மற்றும் ஹாரோயிங்' } },
                    { id: 'sg2', text: { en: 'Form furrows for planting', hi: 'बुवाई के लिए कुंड बनाएं', te: 'నాటడానికి గాడులు చేయండి', tn: 'நடவு செய்ய உழவு சால்களை உருவாக்குதல்' } }
                ]
            },
            {
                id: 'sowing', duration: 15, tasks: [
                    { id: 'sg3', text: { en: 'Plant setts in furrows', hi: 'कुंडों में गन्ने के टुकड़े लगाएं', te: 'గాడులలో చెరకు ముక్కలను నాటండి', tn: 'உழவு சால்களில் கரும்புத் துண்டுகளை நடவும்' } },
                    { id: 'sg4', text: { en: 'Apply basal dose of fertilizer', hi: 'उर्वरक की प्रारंभिक खुराक डालें', te: 'ఎరువుల ప్రాథమిక మోతాదును వేయండి', tn: 'உரத்தின் அடிப்படை அளவைப் பயன்படுத்தவும்' } }
                ]
            },
            {
                id: 'growth', duration: 180, tasks: [
                    { id: 'sg5', text: { en: 'First earthing up (45-60 DAP)', hi: 'पहली मिट्टी चढ़ाना (45-60 दिन)', te: 'మొదటి మట్టిని ఎత్తడం (45-60 రోజులు)', tn: 'முதல் மண் அணைத்தல் (45-60 நாட்கள்)' } },
                    { id: 'sg6', text: { en: 'Second earthing up (90-120 DAP)', hi: 'दूसरी मिट्टी चढ़ाना (90-120 दिन)', te: 'రెండవ మట్టిని ఎత్తడం (90-120 రోజులు)', tn: 'இரண்டாம் மண் அணைத்தல் (90-120 நாட்கள்)' } },
                    { id: 'sg7', text: { en: 'Irrigate regularly', hi: 'नियमित रूप से सिंचाई करें', te: 'క్రమం తప్పకుండా నీటిపారుదల చేయండి', tn: 'தொடர்ந்து நீர்ப்பாசனம் செய்யவும்' } }
                ]
            },
            {
                id: 'protection', duration: 60, tasks: [
                    { id: 'sg8', text: { en: 'Monitor for shoot borer', hi: 'शूट बोरर की निगरानी करें', te: 'చిగురు తొలిచే పురుగును గమనించండి', tn: 'தண்டு துளைப்பானைக் கண்காணிக்கவும்' } },
                    { id: 'sg9', text: { en: 'Control weeds manually', hi: 'खरपतवारों को हाथ से नियंत्रित करें', te: 'కలుపు మొక్కలను చేతితో నియంత్రించండి', tn: 'களைகளை கைமுறையாகக் கட்டுப்படுத்தவும்' } }
                ]
            },
            {
                id: 'harvest', duration: 30, tasks: [
                    { id: 'sg10', text: { en: 'Harvest at optimum maturity', hi: 'इष्टतम परिपक्वता पर कटाई करें', te: 'సరైన పరిపక్వత వద్ద కోయండి', tn: 'உகந்த முதிர்ச்சியில் அறுவடை செய்யவும்' } },
                    { id: 'sg11', text: { en: 'Transport quickly to mill', hi: 'जल्दी से मिल तक पहुंचाएं', te: 'త్వరగా మిల్లుకు రవాణా చేయండి', tn: 'விரைவாக ஆலைக்கு கொண்டு செல்லவும்' } }
                ]
            }
        ]
    },
    soybean: {
        id: 'soybean',
        name: { en: 'Soybean', hi: 'सोयाबीन', te: 'సోయాబీన్', tn: 'சோயாபீன்' },
        stages: [
            {
                id: 'preparation', duration: 10, tasks: [
                    { id: 'sb1', text: { en: 'Prepare fine seedbed', hi: 'महीन बीज बिस्तर तैयार करें', te: 'మెత్తటి విత్తన బెడ్ సిద్ధం చేయండి', tn: 'மென்மையான விதைத் தளத்தைத் தயாரிக்கவும்' } },
                    { id: 'sb2', text: { en: 'Apply phosphorus and potassium', hi: 'फास्फोरस और पोटेशियम डालें', te: 'ఫాస్పరస్ మరియు పొటాషియం వేయండి', tn: 'பாஸ்பரஸ் மற்றும் பொட்டாசியம் பயன்படுத்தவும்' } }
                ]
            },
            {
                id: 'sowing', duration: 7, tasks: [
                    { id: 'sb3', text: { en: 'Sow seeds at 3-5 cm depth', hi: '3-5 सेमी गहराई पर बीज बोएं', te: '3-5 సెంటీమీటర్ల లోతులో విత్తనాలు విత్తండి', tn: '3-5 செமீ ஆழத்தில் விதைகளை விதைக்கவும்' } },
                    { id: 'sb4', text: { en: 'Maintain row spacing of 45 cm', hi: '45 सेमी की पंक्ति दूरी बनाए रखें', te: '45 సెంటీమీటర్ల వరుస దూరం పాటించండి', tn: '45 செமீ வரிசை இடைவெளியைப் பராமரிக்கவும்' } }
                ]
            },
            {
                id: 'growth', duration: 70, tasks: [
                    { id: 'sb5', text: { en: 'First irrigation at flowering', hi: 'फूल आने पर पहली सिंचाई', te: 'పూత దశలో మొదటి నీటిపారుదల', tn: 'பூக்கும் போது முதல் நீர்ப்பாசனம்' } },
                    { id: 'sb6', text: { en: 'Weed control during early growth', hi: 'प्रारंभिक वृद्धि के दौरान खरपतवार नियंत्रण', te: 'ప్రారంభ పెరుగుదల సమయంలో కలుపు నియంత్రణ', tn: 'ஆரம்ப வளர்ச்சியின் போது களை கட்டுப்பாடு' } },
                    { id: 'sb7', text: { en: 'Monitor for nutrient deficiencies', hi: 'पोषक तत्वों की कमी की निगरानी करें', te: 'పోషక లోపాలను గమనించండి', tn: 'ஊட்டச்சத்து குறைபாடுகளைக் கண்காணிக்கவும்' } }
                ]
            },
            {
                id: 'protection', duration: 40, tasks: [
                    { id: 'sb8', text: { en: 'Monitor for pod borer', hi: 'फली छेदक की निगरानी करें', te: 'కాయ తొలిచే పురుగును గమనించండి', tn: 'காய்ப்புழுவைக் கண்காணிக்கவும்' } },
                    { id: 'sb9', text: { en: 'Apply fungicides if needed', hi: 'आवश्यकता पड़ने पर फफूंदनाशक डालें', te: 'అవసరమైతే శిలీంద్రనాశకాలు వేయండి', tn: 'தேவைப்பட்டால் பூஞ்சாண கொல்லிகளைப் பயன்படுத்தவும்' } }
                ]
            },
            {
                id: 'harvest', duration: 15, tasks: [
                    { id: 'sb10', text: { en: 'Harvest when pods are dry', hi: 'फली सूखने पर कटाई करें', te: 'కాయలు ఎండినప్పుడు కోయండి', tn: 'காய்கள் காய்ந்ததும் அறுவடை செய்யவும்' } },
                    { id: 'sb11', text: { en: 'Thresh and clean seeds', hi: 'बीजों को थ्रेश करें और साफ करें', te: 'విత్తనాలను నూర్పిడి చేసి శుభ్రం చేయండి', tn: 'விதைகளை உழவு செய்து சுத்தம் செய்யவும்' } }
                ]
            }
        ]
    }
};

const CropManagement = ({ language }) => {
    const translations = {
        en: {
            title: "Smart Crop Management",
            subtitle: "Advanced tracking for personalized farming cycles.",
            addCrop: "Start Tracking",
            activeCrops: "Your Fields",
            stages: {
                preparation: "Preparation",
                sowing: "Sowing",
                growth: "Vegetative",
                protection: "Protection",
                harvest: "Harvesting"
            },
            overview: {
                current: "Current Stage",
                daysLeft: "Days Remaining",
                progress: "Progress",
                tasks: "Tasks Pending"
            },
            labels: {
                crop: "Select Crop",
                date: "Sowing Date",
                area: "Acreage",
                actions: "Actions"
            },
            modal: {
                title: "New Crop Cycle",
                btn: "Add to Dashboard"
            },
            empty: "You aren't tracking any crops yet.",
            tasks: "Stage Goal Checklist",
            alerts: "Milestone Alerts",
            manual: "Advance Stage",
            delete: "Delete Tracker"
        },
        hi: {
            title: "स्मार्ट फसल प्रबंधन",
            subtitle: "व्यक्तिगत खेती चक्र के लिए उन्नत ट्रैकिंग।",
            addCrop: "ट्रैकिंग शुरू करें",
            activeCrops: "आपके खेत",
            stages: {
                preparation: "तैयारी",
                sowing: "बुवाई",
                growth: "विकास",
                protection: "संरक्षण",
                harvest: "कटाई"
            },
            overview: {
                current: "वर्तमान चरण",
                daysLeft: "शेष दिन",
                progress: "प्रगति",
                tasks: "लंबित कार्य"
            },
            labels: {
                crop: "फसल चुनें",
                date: "बुवाई की तारीख",
                area: "रकबा",
                actions: "कार्रवाई"
            },
            modal: {
                title: "नया फसल चक्र",
                btn: "डैशबोर्ड में जोड़ें"
            },
            empty: "आप अभी तक किसी भी फसल को ट्रैक नहीं कर रहे हैं।",
            tasks: "चरण लक्ष्य चेकलिस्ट",
            alerts: "महत्वपूर्ण अलर्ट",
            manual: "अगला चरण",
            delete: "ट्रैकर हटाएं"
        },
        te: {
            title: "స్మార్ట్ పంట నిర్వహణ",
            subtitle: "వ్యక్తిగత వ్యవసాయ చక్రాల కోసం అధునాతన ట్రాకింగ్.",
            addCrop: "ట్రాకింగ్ ప్రారంభించండి",
            activeCrops: "మీ పొలాలు",
            stages: {
                preparation: "తయారీ",
                sowing: "విత్తడం",
                growth: "పెరుగుదల",
                protection: "రక్షణ",
                harvest: "కోత"
            },
            overview: {
                current: "ప్రస్తుత దశ",
                daysLeft: "మిగిలి ఉన్న రోజులు",
                progress: "పురోగతి",
                tasks: "పెండింగ్‌లో ఉన్న పనులు"
            },
            labels: {
                crop: "పంటను ఎంచుకోండి",
                date: "విత్తిన తేదీ",
                area: "వైశాల్యం",
                actions: "చర్యలు"
            },
            modal: {
                title: "కొత్త పంట చక్రం",
                btn: "డ్యాష్‌బోర్డ్‌కు జోడించు"
            },
            empty: "మీరు ఇంకా ఏ పంటలను ట్రాక్ చేయడం లేదు.",
            tasks: "దశ వారీ పనుల జాబితా",
            alerts: "ముఖ్యమైన హెచ్చరికలు",
            manual: "తదుపరి దశ",
            delete: "ట్రాకర్‌ను తొలగించు"
        },
        tn: {
            title: "ஸ்மார்ட் பயிர் மேலாண்மை",
            subtitle: "தனிப்பயனாக்கப்பட்ட விவசாய சுழற்சிகளுக்கான மேம்பட்ட கண்காணிப்பு.",
            addCrop: "கண்காணிக்கத் தொடங்கு",
            activeCrops: "உங்கள் வயல்கள்",
            stages: {
                preparation: "தயாரிப்பு",
                sowing: "விதைப்பு",
                growth: "வளர்ச்சி",
                protection: "பாதுகாப்பு",
                harvest: "அறுவடை"
            },
            overview: {
                current: "தற்போதைய நிலை",
                daysLeft: "மீதமுள்ள நாட்கள்",
                progress: "முன்னேற்றம்",
                tasks: "நிலுவையில் உள்ள பணிகள்"
            },
            labels: {
                crop: "பயிரைத் தேர்ந்தெடுக்கவும்",
                date: "விதைப்பு தேதி",
                area: "பரப்பளவு",
                actions: "செயல்கள்"
            },
            modal: {
                title: "புதிய பயிர் சுழற்சி",
                btn: "முகப்பில் சேர்"
            },
            empty: "நீங்கள் இன்னும் எந்த பயிரையும் கண்காணிக்கவில்லை.",
            tasks: "நிலை இலக்கு சரிபார்ப்புப் பட்டியல்",
            alerts: "முக்கிய விழிப்பூட்டல்கள்",
            manual: "அடுத்த நிலை",
            delete: "கண்காணிப்பை நீக்கு"
        }
    };

    const t = translations[language] || translations['en'];

    const [crops, setCrops] = useState(() => {
        try {
            const saved = localStorage.getItem('karsha_advanced_crops');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error("Crop data parse error:", e);
            return [];
        }
    });

    const [isAdding, setIsAdding] = useState(false);
    const [formData, setFormData] = useState({ type: 'rice', date: '', area: '' });

    useEffect(() => {
        localStorage.setItem('karsha_advanced_crops', JSON.stringify(crops));
    }, [crops]);

    const calculateCurrentStage = (cropType, sowingDate) => {
        const sowing = new Date(sowingDate);
        const now = new Date();
        const diffInDays = Math.floor((now - sowing) / (1000 * 60 * 60 * 24));

        if (diffInDays < 0) return { stageIndex: 0, daysIn: 0 };

        const profile = CROP_PROFILES[cropType];
        let accumulatedDays = 0;

        for (let i = 0; i < profile.stages.length; i++) {
            accumulatedDays += profile.stages[i].duration;
            if (diffInDays <= accumulatedDays) {
                return {
                    stageIndex: i,
                    daysIn: diffInDays - (accumulatedDays - profile.stages[i].duration),
                    daysLeft: accumulatedDays - diffInDays,
                    progress: Math.round((diffInDays / accumulatedDays) * 100)
                };
            }
        }

        return { stageIndex: profile.stages.length - 1, daysIn: 0, daysLeft: 0, progress: 100, completed: true };
    };

    const handleAdd = (e) => {
        e.preventDefault();
        const profile = CROP_PROFILES[formData.type];
        const newEntry = {
            id: Date.now(),
            type: formData.type,
            name: profile.name[language] || profile.name.en,
            sowingDate: formData.date,
            area: formData.area,
            completedTasks: [],
            manualStageIndex: null // For manual override
        };
        setCrops([newEntry, ...crops]);
        setIsAdding(false);
    };

    const toggleTask = (cropId, taskId) => {
        setCrops(prev => prev.map(c => {
            if (c.id === cropId) {
                const completed = c.completedTasks.includes(taskId)
                    ? c.completedTasks.filter(id => id !== taskId)
                    : [...c.completedTasks, taskId];
                return { ...c, completedTasks: completed };
            }
            return c;
        }));
    };

    const advanceStage = (cropId) => {
        setCrops(prev => prev.map(c => {
            if (c.id === cropId) {
                const current = calculateCurrentStage(c.type, c.sowingDate);
                const nextIdx = (c.manualStageIndex ?? current.stageIndex) + 1;
                if (nextIdx < CROP_PROFILES[c.type].stages.length) {
                    return { ...c, manualStageIndex: nextIdx };
                }
            }
            return c;
        }));
    };

    const deleteCrop = (cropId) => {
        if (window.confirm("Remove this field tracker?")) {
            setCrops(prev => prev.filter(c => c.id !== cropId));
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-4xl font-black text-emerald-950 tracking-tight">{t.title}</h1>
                    <p className="text-emerald-700 text-lg font-medium opacity-90">{t.subtitle}</p>
                </div>
                <button
                    onClick={() => setIsAdding(true)}
                    className="flex items-center justify-center gap-3 bg-emerald-600 text-white px-8 py-4 rounded-[2rem] font-black text-sm uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-2xl hover:scale-105 active:scale-95"
                >
                    <FaPlus className="text-lg" /> {t.addCrop}
                </button>
            </header>

            {isAdding && (
                <div className="nature-card p-10 bg-white/90 backdrop-blur-2xl border-2 border-emerald-100 shadow-3xl animate-in zoom-in-95">
                    <h2 className="text-2xl font-black text-emerald-900 mb-8 flex items-center gap-3">
                        <FaTractor className="text-emerald-500" /> {t.modal.title}
                    </h2>
                    <form onSubmit={handleAdd} className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-3">
                            <label className="text-xs font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.labels.crop}</label>
                            <select
                                value={formData.type}
                                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                                className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-2xl py-4 px-6 font-bold text-emerald-900 appearance-none focus:border-emerald-500 transition-all"
                            >
                                {Object.values(CROP_PROFILES).map(p => (
                                    <option key={p.id} value={p.id}>{p.name[language] || p.name.en}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-3">
                            <label className="text-xs font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.labels.date}</label>
                            <input
                                type="date" required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-2xl py-4 px-6 font-bold text-emerald-900 focus:border-emerald-500 transition-all"
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-xs font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.labels.area}</label>
                            <input
                                type="number" required placeholder="e.g. 5"
                                value={formData.area}
                                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                                className="w-full bg-emerald-50 border-2 border-emerald-100 rounded-2xl py-4 px-6 font-bold text-emerald-900 focus:border-emerald-500 transition-all"
                            />
                        </div>
                        <div className="md:col-span-3 flex justify-end gap-4 pt-6">
                            <button type="button" onClick={() => setIsAdding(false)} className="px-8 py-4 font-black text-xs uppercase tracking-widest text-emerald-800/40 hover:text-emerald-800">Cancel</button>
                            <button type="submit" className="bg-emerald-950 text-white px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-black transition-all shadow-xl">{t.modal.btn}</button>
                        </div>
                    </form>
                </div>
            )}

            <div className="grid grid-cols-1 gap-10">
                {crops.length === 0 ? (
                    <div className="nature-card py-20 text-center bg-white/40 border-dashed border-4 border-emerald-100">
                        <FaLeaf className="text-6xl text-emerald-200 mx-auto mb-6 animate-bounce" />
                        <p className="text-xl font-bold text-emerald-900/60">{t.empty}</p>
                    </div>
                ) : (
                    crops.map(crop => {
                        const profile = CROP_PROFILES[crop.type];
                        const autoStats = calculateCurrentStage(crop.type, crop.sowingDate);
                        const sIdx = crop.manualStageIndex ?? autoStats.stageIndex;
                        const currentStage = profile.stages[sIdx];
                        const progress = crop.manualStageIndex != null ? Math.round(((sIdx + 1) / profile.stages.length) * 100) : autoStats.progress;

                        return (
                            <div key={crop.id} className="nature-card p-0 overflow-hidden border-2 border-emerald-100 hover:border-emerald-300 transition-all group shadow-2xl">
                                {/* Header */}
                                <div className="bg-gradient-to-r from-emerald-900 to-emerald-800 p-8 text-white flex flex-col md:flex-row md:items-center justify-between gap-6">
                                    <div className="flex items-center gap-6">
                                        <div className="w-20 h-20 bg-white/10 backdrop-blur-md rounded-3xl flex items-center justify-center text-4xl shadow-inner border border-white/20">
                                            <FaSeedling className={`${progress > 70 ? 'text-emerald-600' : 'text-emerald-100'} transition-colors duration-1000`} />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-3">
                                                <h3 className="text-3xl font-black tracking-tight">{crop.name}</h3>
                                                <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">{crop.area} Acres</span>
                                            </div>
                                            <p className="text-emerald-200 mt-1 font-black text-xs uppercase tracking-widest opacity-80 flex items-center gap-2">
                                                <FaCalendarAlt /> {t.labels.date}: {crop.sowingDate}
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-8">
                                        <div className="text-center">
                                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-700 mb-1">{t.overview.progress}</p>
                                            <div className="flex items-center gap-3">
                                                <div className="w-32 h-2.5 bg-white/10 rounded-full overflow-hidden border border-white/10">
                                                    <div className="h-full bg-emerald-400 shadow-[0_0_15px_rgba(52,211,153,0.5)] transition-all duration-1000" style={{ width: `${progress}%` }}></div>
                                                </div>
                                                <span className="text-lg font-black">{progress}%</span>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => deleteCrop(crop.id)}
                                            className="p-4 bg-red-500/20 text-red-100 rounded-2xl hover:bg-red-500 transition-all group-hover:opacity-100 md:opacity-0"
                                            title={t.delete}
                                        >
                                            <FaTrash />
                                        </button>
                                    </div>
                                </div>

                                {/* Body */}
                                <div className="p-10 grid grid-cols-1 lg:grid-cols-12 gap-12">
                                    {/* Stages Navigation */}
                                    <div className="lg:col-span-12">
                                        <div className="relative pt-10 pb-6">
                                            <div className="absolute top-1/2 left-0 w-full h-1 bg-emerald-50 -translate-y-[150%] rounded-full shadow-inner"></div>
                                            <div className="relative flex justify-between">
                                                {profile.stages.map((st, idx) => {
                                                    const isCurrent = idx === sIdx;
                                                    const isPast = idx < sIdx;
                                                    return (
                                                        <div key={st.id} className="flex flex-col items-center gap-3 relative z-10 w-32">
                                                            <div className={`w-14 h-14 rounded-[1.25rem] flex items-center justify-center text-xl transition-all duration-500 shadow-xl ${isCurrent ? 'bg-emerald-600 text-white ring-8 ring-emerald-50 scale-125' :
                                                                isPast ? 'bg-emerald-100 text-emerald-600' : 'bg-white text-emerald-100 border-2 border-emerald-50'
                                                                }`}>
                                                                {isPast ? <FaCheckCircle /> : idx + 1}
                                                            </div>
                                                            <span className={`text-[11px] font-black uppercase tracking-tighter leading-tight text-center ${isCurrent ? 'text-emerald-900 border-b-2 border-emerald-500' : 'text-emerald-900/40'}`}>
                                                                {t.stages[st.id] || st.id}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Task Panel */}
                                    <div className="lg:col-span-7 space-y-6">
                                        <div className="flex items-center justify-between mb-2">
                                            <h4 className="text-lg font-black text-emerald-900 uppercase tracking-tight flex items-center gap-3">
                                                <FaInfoCircle className="text-emerald-500" /> {t.tasks}
                                            </h4>
                                            <button
                                                onClick={() => advanceStage(crop.id)}
                                                className="flex items-center gap-2 text-xs font-black text-emerald-600 uppercase tracking-widest hover:text-emerald-800 transition-colors"
                                            >
                                                {t.manual} <FaForward />
                                            </button>
                                        </div>
                                        <div className="grid gap-3">
                                            {currentStage.tasks.map(task => {
                                                const isDone = crop.completedTasks.includes(task.id);
                                                return (
                                                    <div
                                                        key={task.id}
                                                        onClick={() => toggleTask(crop.id, task.id)}
                                                        className={`p-5 rounded-3xl border-2 transition-all cursor-pointer flex items-center gap-5 ${isDone ? 'bg-emerald-50 border-emerald-200' : 'bg-white border-emerald-50 hover:border-emerald-200'
                                                            }`}
                                                    >
                                                        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all ${isDone ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-emerald-100 bg-white'
                                                            }`}>
                                                            {isDone && <FaCheckCircle className="text-sm" />}
                                                        </div>
                                                        <span className={`font-bold flex-1 ${isDone ? 'text-emerald-900/50 line-through' : 'text-emerald-900'}`}>
                                                            {task.text[language] || task.text.en}
                                                        </span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Stats Panel */}
                                    <div className="lg:col-span-5 space-y-8">
                                        <div className="bg-emerald-50/50 backdrop-blur-sm p-8 rounded-[2.5rem] border border-emerald-100 shadow-inner">
                                            <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600/60 mb-6">{t.overview.current}</h4>
                                            <div className="space-y-6">
                                                <div>
                                                    <p className="text-3xl font-black text-emerald-950 uppercase">{t.stages[currentStage.id] || currentStage.id}</p>
                                                    <p className="text-xs font-bold text-emerald-600 mt-1">Duration: {currentStage.duration} days</p>
                                                </div>

                                                {crop.manualStageIndex == null && (
                                                    <div className="flex items-center justify-between pt-6 border-t border-emerald-100">
                                                        <div className="flex items-center gap-4">
                                                            <div className="w-12 h-12 bg-emerald-600 text-white rounded-2xl flex items-center justify-center text-xl shadow-lg">
                                                                <FaClock />
                                                            </div>
                                                            <div>
                                                                <p className="text-[10px] font-black uppercase tracking-widest text-emerald-800/40">{t.overview.daysLeft}</p>
                                                                <p className="text-2xl font-black text-emerald-900">{autoStats.daysLeft} Days</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div className="bg-white p-6 rounded-3xl border border-emerald-50 shadow-sm flex items-center gap-4">
                                                <div className="w-10 h-10 bg-blue-50 text-blue-500 rounded-xl flex items-center justify-center"><FaWater /></div>
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-tighter text-gray-400">Moisture</p>
                                                    <p className="text-sm font-bold text-emerald-900">Optimal</p>
                                                </div>
                                            </div>
                                            <div className="bg-white p-6 rounded-3xl border border-emerald-50 shadow-sm flex items-center gap-4">
                                                <div className="w-10 h-10 bg-amber-50 text-amber-500 rounded-xl flex items-center justify-center"><FaVial /></div>
                                                <div>
                                                    <p className="text-[10px] font-black uppercase tracking-tighter text-gray-400">Nutrients</p>
                                                    <p className="text-sm font-bold text-emerald-900">Ready</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default CropManagement;
