
import React, { useState } from 'react';
import { FaCog, FaKey, FaLanguage, FaSave, FaCheckCircle, FaExclamationCircle, FaUser } from 'react-icons/fa';

const Settings = ({ language, setLanguage, onProfileClick }) => {
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [message, setMessage] = useState(null);

    const translations = {
        en: {
            title: "Settings",
            integration: "AI Integration",
            apiKeyLabel: "Gemini API Key",
            apiKeyHelp: "Enter your Google Gemini API key to enable the AI Chatbot and Soil Analysis.",
            save: "Save Settings",
            langTitle: "Language Preferences",
            langHelp: "Choose your preferred language for the entire platform.",
            profileShort: "Back to Profile",
            success: "Settings updated successfully!",
            error: "Please enter a valid API key.",
            securityNote: "Your API key is stored locally in your browser and is never shared with us."
        },
        hi: {
            title: "सेटिंग्स",
            integration: "एआई एकीकरण",
            apiKeyLabel: "जेमिनी एपीआई कुंजी",
            apiKeyHelp: "एआई चैटबॉट और मृदा विश्लेषण को सक्रिय करने के लिए अपनी गूगल जेमिनी एपीआई कुंजी दर्ज करें।",
            save: "सेटिंग्स सहेजें",
            langTitle: "भाषा प्राथमिकताएं",
            langHelp: "पूरे प्लेटफॉर्म के लिए अपनी पसंदीदा भाषा चुनें।",
            profileShort: "प्रोफाइल पर वापस जाएं",
            success: "सेटिंग्स सफलतापूर्वक अपडेट की गईं!",
            error: "कृपया एक वैध एपीआई कुंजी दर्ज करें।",
            securityNote: "आपकी एपीआई कुंजी आपके ब्राउज़र में स्थानीय रूप से संग्रहीत है और हमारे साथ कभी साझा नहीं की जाती है।"
        },
        te: {
            title: "సెట్టింగ్‌లు",
            integration: "AI ఇంటిగ్రేషన్",
            apiKeyLabel: "జెమిని API కీ",
            apiKeyHelp: "AI చాట్‌బాట్ మరియు నేల విశ్లేషణను ప్రారంభించడానికి మీ Google జెమిని API కీని నమోదు చేయండి.",
            save: "సెట్టింగ్‌లను సేవ్ చేయండి",
            langTitle: "భాషా ప్రాధాన్యతలు",
            langHelp: "మొత్తం ప్లాట్‌ఫారమ్ కోసం మీకు నచ్చిన భాషను ఎంచుకోండి.",
            profileShort: "ప్రొఫైల్‌కు తిరిగి వెళ్ళండి",
            success: "సెట్టింగ్‌లు విజయవంతంగా నవీకరించబడ్డాయి!",
            error: "దయచేసి చెల్లుబాటు అయ్యే API కీని నమోదు చేయండి.",
            securityNote: "మీ API కీ మీ బ్రౌజర్‌లో స్థానికంగా నిల్వ చేయబడుతుంది మరియు మాతో ఎప్పుడూ భాగస్వామ్యం చేయబడదు."
        },
        tn: {
            title: "அமைப்புகள்",
            integration: "AI ஒருங்கிணைப்பு",
            apiKeyLabel: "ஜெமினி API விசை",
            apiKeyHelp: "AI சாட்போட் மற்றும் மண் பகுப்பாய்வை இயக்க உங்கள் கூகிள் ஜெமினி API விசையை உள்ளிடவும்.",
            save: "அமைப்புகளைச் சேமி",
            langTitle: "மொழி விருப்பங்கள்",
            langHelp: "முழு தளத்திற்கும் உங்களுக்கு விருப்பமான மொழியைத் தேர்ந்தெடுக்கவும்.",
            profileShort: "சுயவிவரத்திற்குத் திரும்பு",
            success: "அமைப்புகள் வெற்றிகரமாக புதுப்பிக்கப்பட்டன!",
            error: "தயவுசெய்து சரியான API விசையை உள்ளிடவும்.",
            securityNote: "உங்கள் API விசை உங்கள் உலாவியில் உள்ளூர சேமிக்கப்படுகிறது, எங்களோடு பகிரப்படாது."
        }
    };

    const t = translations[language] || translations.en;

    const handleSave = () => {
        if (apiKey.trim()) {
            localStorage.setItem('gemini_api_key', apiKey.trim());
            setMessage({ type: 'success', text: t.success });
            setTimeout(() => setMessage(null), 3000);
        } else {
            setMessage({ type: 'error', text: t.error });
            setTimeout(() => setMessage(null), 3000);
        }
    };

    const languages = [
        { id: 'en', label: 'English', flag: '🇺🇸' },
        { id: 'hi', label: 'हिन्दी', flag: '🇮🇳' },
        { id: 'te', label: 'తెలుగు', flag: '🇮🇳' },
        { id: 'tn', label: 'தமிழ்', flag: '🇮🇳' }
    ];

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <header className="mb-12">
                <div className="flex items-center gap-4 mb-2">
                    <div className="bg-emerald-100 p-3 rounded-2xl text-emerald-600 shadow-inner">
                        <FaCog className="text-2xl animate-spin-slow" />
                    </div>
                    <h1 className="text-4xl font-black text-emerald-900 tracking-tight">{t.title}</h1>
                </div>
                <p className="text-emerald-600 font-medium">Manage your AI intelligence and platform behavior.</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* AI Configuration */}
                <div className="nature-card p-8 space-y-6 flex flex-col">
                    <div className="flex items-center gap-3 pb-4 border-b border-emerald-50">
                        <FaKey className="text-emerald-700" />
                        <h2 className="text-xl font-bold text-emerald-900">{t.integration}</h2>
                    </div>

                    <div className="space-y-4 flex-1">
                        <div>
                            <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1 mb-2 block">
                                {t.apiKeyLabel}
                            </label>
                            <div className="relative group">
                                <input
                                    type="password"
                                    value={apiKey}
                                    onChange={(e) => setApiKey(e.target.value)}
                                    placeholder="Enter API Key"
                                    className="w-full bg-white border border-emerald-100 rounded-2xl px-4 py-4 pr-12 font-mono text-sm focus:ring-4 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all shadow-sm"
                                />
                                <FaKey className="absolute right-4 top-1/2 -translate-y-1/2 text-emerald-400 group-focus-within:text-emerald-700 transition-colors" />
                            </div>
                            <p className="text-xs text-emerald-700 mt-3 italic leading-relaxed">
                                {t.apiKeyHelp}
                            </p>
                        </div>

                        <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100/50">
                            <p className="text-[10px] text-emerald-700 font-bold leading-relaxed">
                                💡 {t.securityNote}
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={handleSave}
                        className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-4 rounded-2xl transition-all shadow-xl shadow-emerald-200 hover:-translate-y-0.5 flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                    >
                        <FaSave /> {t.save}
                    </button>
                </div>

                {/* Language Settings */}
                <div className="nature-card p-8 space-y-6 flex flex-col">
                    <div className="flex items-center gap-3 pb-4 border-b border-emerald-50">
                        <FaLanguage className="text-emerald-700" />
                        <h2 className="text-xl font-bold text-emerald-900">{t.langTitle}</h2>
                    </div>

                    <div className="space-y-3 flex-1">
                        <p className="text-xs text-emerald-700 italic mb-4">
                            {t.langHelp}
                        </p>
                        <div className="grid grid-cols-2 gap-3">
                            {languages.map((lang) => (
                                <button
                                    key={lang.id}
                                    onClick={() => setLanguage(lang.id)}
                                    className={`p-4 rounded-2xl flex items-center justify-between transition-all border-2 ${language === lang.id
                                        ? 'bg-emerald-100 border-emerald-500 text-emerald-900 shadow-lg'
                                        : 'bg-white border-white hover:border-emerald-200 text-emerald-600 hover:bg-emerald-50/30'
                                        }`}
                                >
                                    <span className="font-bold">{lang.label}</span>
                                    <span className="text-xl">{lang.flag}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        onClick={onProfileClick}
                        className="w-full bg-white border border-emerald-100 text-emerald-700 font-black py-4 rounded-2xl hover:bg-emerald-50 transition-all flex items-center justify-center gap-3 uppercase tracking-widest text-xs"
                    >
                        <FaUser /> {t.profileShort}
                    </button>
                </div>
            </div>

            {/* Notification Toast */}
            {message && (
                <div className={`fixed bottom-8 right-8 px-6 py-4 rounded-3xl shadow-2xl border flex items-center gap-3 animate-in fade-in slide-in-from-right-4 duration-500 z-[100] ${message.type === 'success' ? 'bg-emerald-900 text-white border-emerald-800' : 'bg-red-900 text-white border-red-800'
                    }`}>
                    {message.type === 'success' ? <FaCheckCircle className="text-emerald-400" /> : <FaExclamationCircle className="text-red-400" />}
                    <span className="font-bold tracking-tight">{message.text}</span>
                </div>
            )}
        </div>
    );
};

export default Settings;
