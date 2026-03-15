import React, { useState } from 'react';
import axios from 'axios';
import { FaRobot, FaPaperPlane, FaLeaf, FaCamera, FaTimes, FaImage, FaMicrophone, FaVolumeUp, FaVolumeMute } from 'react-icons/fa';
import ChatSuggestions from './ChatSuggestions';
import ReactMarkdown from 'react-markdown';

const Chatbot = ({ language, initialPrompt, onPromptProcessed }) => {
    const translations = {
        en: {
            hello: "Hello! I am Karsha AI. How can I assist with your farm today?",
            title: "Karsha Expert", active: "Direct Link Active", inactive: "AI Farming Neural Link",
            clear: "Clear History", settings: "API Settings",
            keyTitle: "Gemini API Key", keyDesc: "Personal AI connection",
            placeholder: "Paste your API key here...", save: "Save Key", cancel: "Cancel",
            trouble: "I am having trouble connecting to the neural link. Check your API key in settings.",
            ask: "Ask or upload plant photo..."
        },
        hi: {
            hello: "नमस्ते! मैं कर्शा एआई हूं। आज मैं आपके खेत में कैसे सहायता कर सकता हूं?",
            title: "कर्शा विशेषज्ञ", active: "डायरेक्ट लिंक सक्रिय", inactive: "AI खेती न्यूरल लिंक",
            clear: "इतिहास मिटाएं", settings: "API सेटिंग्स",
            keyTitle: "Gemini API कुंजी", keyDesc: "व्यक्तिगत AI कनेक्शन",
            placeholder: "अपनी API कुंजी यहाँ पेस्ट करें...", save: "कुंजी सहेजें", cancel: "रद्द करें",
            trouble: "मुझे न्यूरल लिंक से कनेक्ट करने में समस्या हो रही है। अपनी सेटिंग्स में API कुंजी की जाँच करें।",
            ask: "पूछें या पौधे का फोटो अपलोड करें..."
        },
        te: {
            hello: "హలో! నేను కర్షా AI. ఈ రోజు నేను మీ పొలానికి ఎలా సహాయం చేయగలను?",
            title: "కర్షా నిపుణుడు", active: "డైరెక్ట్ లింక్ యాక్టివ్", inactive: "AI ఫార్మింగ్ న్యూరల్ లింక్",
            clear: "చరిత్రను క్లియర్ చేయండి", settings: "API సెట్టింగ్‌లు",
            keyTitle: "Gemini API కీ", keyDesc: "వ్యక్తిగత AI కనెక్షన్",
            placeholder: "మీ API కీని ఇక్కడ పేస్ట్ చేయండి...", save: "కీని సేవ్ చేయండి", cancel: "రద్దు చేయండి",
            trouble: "నేను న్యూరల్ లింక్‌కి కనెక్ట్ చేయడంలో సమస్యను ఎదుర్కొంటున్నాను. సెట్టింగ్‌లలో మీ API కీని తనిఖీ చేయండి.",
            ask: "మొక్కల ఫోటోను అడగండి లేదా అప్‌లోడ్ చేయండి..."
        },
        tn: {
            hello: "வணக்கம்! நான் கர்ஷா AI. இன்று உங்கள் பண்ணைக்கு நான் எவ்வாறு உதவ முடியும்?",
            title: "கர்ஷா நிபுணர்", active: "நேரடி இணைப்பு செயலில் உள்ளது", inactive: "AI விவசாய நரம்பியல் இணைப்பு",
            clear: "வரலாற்றை அழி", settings: "API அமைப்புகள்",
            keyTitle: "Gemini API விசை", keyDesc: "தனிப்பட்ட AI இணைப்பு",
            placeholder: "உங்கள் API விசையை இங்கே ஒட்டவும்...", save: "விசையைச் சேமி", cancel: "ரத்து செய்",
            trouble: "நரம்பியல் இணைப்பில் இணைப்பதில் எனக்குச் சிக்கல் உள்ளது. அமைப்புகளில் உங்கள் API விசையைச் சரிபார்க்கவும்.",
            ask: "கேளுங்கள் அல்லது தாவரப் புகைப்படத்தைப் பதிவேற்றவும்..."
        }
    };

    const t = translations[language] || translations['en'];

    const [messages, setMessages] = useState([
        { text: t.hello, user: false }
    ]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const [apiKey, setApiKey] = useState(localStorage.getItem('gemini_api_key') || '');
    const [selectedFile, setSelectedFile] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [isListening, setIsListening] = useState(false);
    const [isSpeaking, setIsSpeaking] = useState(false);
    const [coords, setCoords] = useState(null);

    const voiceMap = {
        en: 'en-IN',
        hi: 'hi-IN',
        te: 'te-IN',
        tn: 'ta-IN'
    };

    // Track live location for context
    React.useEffect(() => {
        let watchId = null;
        if (navigator.geolocation) {
            watchId = navigator.geolocation.watchPosition(
                (pos) => setCoords({ lat: pos.coords.latitude, lon: pos.coords.longitude }),
                (err) => console.log("Chatbot Location Error:", err),
                { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
            );
        }
        return () => { if (watchId !== null) navigator.geolocation.clearWatch(watchId); };
    }, []);

    // Handle auto-triggered prompt from other sections (e.g., Schemes)
    React.useEffect(() => {
        if (initialPrompt && initialPrompt.trim()) {
            // Give a small delay for UI to settle
            const timer = setTimeout(() => {
                sendMessage(initialPrompt);
                if (onPromptProcessed) onPromptProcessed();
            }, 500);
            return () => clearTimeout(timer);
        }
    }, [initialPrompt]);

    // Update initial greeting and speak when language changes
    React.useEffect(() => {
        const newGreeting = translations[language]?.hello || translations.en.hello;

        setMessages(prev => {
            // If the last message (or first) is the greeting, update it
            if (prev.length === 1 && !prev[0].user) {
                return [{ text: newGreeting, user: false }];
            }
            return prev;
        });

        // Auto-greet with voice
        const timer = setTimeout(() => {
            speakMessage(newGreeting);
        }, 1000);

        return () => clearTimeout(timer);
    }, [language]);

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedFile(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const removeFile = () => {
        setSelectedFile(null);
        setPreviewUrl(null);
    };

    // Voice Input (STT)
    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support speech recognition.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = voiceMap[language] || 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setInput(transcript);
            // Optionally auto-send
            // sendMessage(transcript);
        };

        recognition.start();
    };

    // Voice Response (TTS)
    const speakMessage = (text) => {
        if (!window.speechSynthesis) return;

        // Cancel any ongoing speech
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.lang = voiceMap[language] || 'en-IN';

        utterance.onstart = () => setIsSpeaking(true);
        utterance.onend = () => setIsSpeaking(false);
        utterance.onerror = () => setIsSpeaking(false);

        window.speechSynthesis.speak(utterance);
    };

    const stopSpeaking = () => {
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    const clearChat = () => {
        setMessages([
            { text: t.hello, user: false }
        ]);
        setInput('');
        removeFile();
    };

    const sendMessage = async (userText) => {
        const textToSend = typeof userText === 'string' ? userText : input;
        if (!textToSend.trim()) return;

        const userMessage = {
            text: textToSend,
            user: true,
            image: previewUrl
        };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        removeFile();
        setLoading(true);

        try {
            let response;
            // Include location context if available
            const locationContext = coords ? ` [Location: ${coords.lat}, ${coords.lon}]` : "";

            if (selectedFile) {
                const formData = new FormData();
                formData.append('image', selectedFile);
                formData.append('message', textToSend + locationContext);
                formData.append('language', language);
                formData.append('userApiKey', apiKey);

                response = await axios.post('/api/diagnose', formData, {
                    headers: { 'Content-Type': 'multipart/form-data' }
                });
                // Adapt vision response to chat format
                response.data = { response: response.data.diagnosis };
            } else {
                response = await axios.post('/api/chat', {
                    message: textToSend + locationContext,
                    language,
                    history: messages.slice(-6),
                    userApiKey: apiKey
                });
            }
            const botMessage = { text: response.data.response, user: false };
            setMessages((prev) => [...prev, botMessage]);
            // Auto-speak bot response
            speakMessage(response.data.response);
        } catch (error) {
            console.error('Error sending message:', error);
            const errorMessage = { text: t.trouble, user: false };
            setMessages((prev) => [...prev, errorMessage]);
        } finally {
            setLoading(false);
        }
    };


    return (
        <div className="flex flex-col h-full bg-transparent p-4 relative">
            <div className="flex items-center justify-between mb-8 bg-white/40 backdrop-blur-xl p-4 rounded-3xl border border-white/60 shadow-lg">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-emerald-600 rounded-2xl text-white shadow-xl shadow-emerald-200 animate-pulse">
                        <FaRobot className="text-2xl" />
                    </div>
                    <div>
                        <h3 className="text-xl font-black text-emerald-900 tracking-tight leading-none">{t.title}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className={`w-2 h-2 ${coords ? 'bg-emerald-500' : 'bg-amber-400'} rounded-full animate-pulse shadow-[0_0_8px_inset]`}></span>
                            <span className="text-[10px] text-emerald-600 font-black uppercase tracking-widest">
                                {coords ? 'Location Linked' : 'Calibrating GPS...'}
                            </span>
                        </div>
                    </div>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={clearChat}
                        className="p-3 bg-red-100 text-red-700 rounded-xl hover:bg-red-200 transition-all"
                        title={t.clear}
                    >
                        <FaTimes />
                    </button>
                </div>
            </div>


            <div className="flex-1 overflow-y-auto px-4 space-y-6 mb-6 scrollbar-hide">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex ${msg.user ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-500`}
                    >
                        <div
                            className={`max-w-[85%] px-5 py-4 rounded-3xl text-sm font-semibold transition-all duration-300 leading-relaxed ${msg.user
                                ? 'bg-emerald-600 text-white rounded-br-none shadow-xl shadow-emerald-500/10'
                                : 'bg-white/60 backdrop-blur-md text-emerald-900 border border-white/80 rounded-bl-none shadow-xl'
                                }`}
                        >
                            {msg.image && (
                                <img src={msg.image} alt="Uploaded" className="max-w-full rounded-xl mb-3 border-2 border-white/20" />
                            )}
                            <ReactMarkdown>{msg.text}</ReactMarkdown>
                            {!msg.user && (
                                <button
                                    onClick={() => speakMessage(msg.text)}
                                    className="mt-2 text-emerald-700 hover:text-emerald-900 transition-colors"
                                >
                                    <FaVolumeUp />
                                </button>
                            )}
                        </div>
                    </div>
                ))}
                {loading && (
                    <div className="flex justify-start px-2">
                        <div className="bg-white/60 backdrop-blur-md px-6 py-3 rounded-full text-emerald-400 flex gap-2">
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                        </div>
                    </div>
                )}
            </div>

            <ChatSuggestions onSelect={(text) => sendMessage(text)} language={language} />

            <form onSubmit={(e) => { e.preventDefault(); sendMessage(); }} className="relative bg-white/60 backdrop-blur-2xl p-2 rounded-[2rem] border border-white/80 shadow-2xl">
                {previewUrl && (
                    <div className="absolute -top-24 left-4 p-2 bg-white/80 backdrop-blur-lg rounded-2xl border border-white shadow-xl animate-in slide-in-from-bottom-4">
                        <div className="relative group">
                            <img src={previewUrl} alt="Preview" className="w-16 h-16 object-cover rounded-xl" />
                            <button
                                onClick={removeFile}
                                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                            >
                                <FaTimes className="text-[10px]" />
                            </button>
                        </div>
                    </div>
                )}

                <div className="flex items-center">
                    <label className="p-4 text-emerald-600 hover:text-emerald-700 cursor-pointer transition-colors">
                        <FaCamera />
                        <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                    </label>
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder={t.ask}
                        className="flex-1 bg-transparent px-2 py-4 text-sm font-bold text-emerald-900 placeholder:text-emerald-700 focus:outline-none"
                    />
                    <button
                        type="button"
                        onClick={isListening ? () => { } : startListening}
                        className={`p-4 transition-all ${isListening ? 'text-red-500 animate-pulse' : 'text-emerald-600'}`}
                    >
                        <FaMicrophone />
                    </button>
                    {isSpeaking && (
                        <button
                            type="button"
                            onClick={stopSpeaking}
                            className="p-4 text-emerald-600 animate-bounce"
                        >
                            <FaVolumeMute />
                        </button>
                    )}
                    <button
                        type="submit"
                        className="p-4 bg-emerald-600 text-white rounded-full hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-500/30 hover:scale-110 active:scale-95 disabled:grayscale"
                        disabled={loading}
                    >
                        <FaPaperPlane className="text-sm" />
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Chatbot;
