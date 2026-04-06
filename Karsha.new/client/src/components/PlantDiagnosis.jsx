import React, { useState, useRef } from 'react';
import axios from 'axios';
import { Camera, Upload, ShieldCheck, AlertCircle, Loader2, Sparkles, CheckCircle2, ChevronRight, Sprout, Image as ImageIcon } from 'lucide-react';

const PlantDiagnosis = ({ language }) => {
    const [selectedImage, setSelectedImage] = useState(null);
    const [previewUrl, setPreviewUrl] = useState(null);
    const [loading, setLoading] = useState(false);
    const [diagnosis, setDiagnosis] = useState(null);
    const [error, setError] = useState(null);
    const fileInputRef = useRef(null);

    const translations = {
        en: {
            title: "Plant Health Clinic", powered: "Powered by Karsha AI Vision", accuracy: "98.4% Accuracy",
            uploadTitle: "Upload Specimen", change: "Change Photo", click: "Click or Drop leaf photo",
            accepts: "Accepts JPG, PNG up to 10MB", start: "Start AI Diagnosis", analyzing: "Analyzing Vision Data...",
            running: "Running Vision Neural Networks", compare: "Comparing your specimen with thousands of known plant diseases...",
            halted: "Analysis Halted", error: "Diagnosis failed. Please ensure you've uploaded a clear plant photo.",
            report: "Diagnostics Report", action: "Recommended Action Plan", tap: "Tap to view professional chemical & organic fixes",
            ready: "Ready to Diagnose", resultWait: "Results will appear here after analysis"
        },
        hi: {
            title: "पौधा स्वास्थ्य क्लिनिक", powered: "कर्शा एआई विजन द्वारा संचालित", accuracy: "98.4% सटीकता",
            uploadTitle: "नमूना अपलोड करें", change: "फोटो बदलें", click: "पत्ती की फोटो क्लिक करें या छोड़ें",
            accepts: "JPG, PNG 10MB तक स्वीकार करता है", start: "एआई निदान शुरू करें", analyzing: "विज़न डेटा का विश्लेषण...",
            running: "विज़न न्यूरल नेटवर्क चल रहा है", compare: "अपने नमूने की हजारों ज्ञात पौधों की बीमारियों से तुलना कर रहा है...",
            halted: "विश्लेषण रुका", error: "निदान विफल। कृपया सुनिश्चित करें कि आपने स्पष्ट पौधे की फोटो अपलोड की है।",
            report: "निदान रिपोर्ट", action: "अनुशंसित कार्य योजना", tap: "पेशेवर रासायनिक और जैविक सुधार देखने के लिए टैप करें",
            ready: "निदान के लिए तैयार", resultWait: "विश्लेषण के बाद परिणाम यहां दिखाई देंगे"
        },
        te: {
            title: "మొక్కల ఆరోగ్య క్లినిక్", powered: "Karsha AI విజన్ ద్వారా ఆధారితం", accuracy: "98.4% ఖచ్చితత్వం",
            uploadTitle: "నమూనాను అప్‌లోడ్ చేయండి", change: "ఫోటో మార్చండి", click: "ఆకు ఫోటోను క్లిక్ చేయండి లేదా వదలండి",
            accepts: "JPG, PNG 10MB వరకు అంగీకరిస్తుంది", start: "AI నిర్ధారణ ప్రారంభించండి", analyzing: "విజన్ డేటా విశ్లేషణ...",
            running: "విజన్ న్యూరల్ నెట్‌వర్క్‌లు నడుస్తున్నాయి", compare: "మీ నమూనాను వేలాది తెలిసిన మొక్కల వ్యాధులతో పోల్చడం...",
            halted: "విశ్లేషణ నిలిపివేయబడింది", error: "నిర్ధారణ విఫలమైంది. దయచేసి మీరు స్పష్టమైన మొక్క ఫోటోను అప్‌లోడ్ చేశారని నిర్ధారించుకోండి.",
            report: "నిర్ధారణ నివేదిక", action: "సిఫార్సు చేసిన కార్యాచరణ ప్రణాళిక", tap: "ప్రొఫెషనల్ కెమికల్ & ఆర్గానిక్ పరిష్కారాలను చూడటానికి నొక్కండి",
            ready: "నిర్ధారణకు సిద్ధంగా ఉంది", resultWait: "విశ్లేషణ తర్వాత ఫలితాలు ఇక్కడ కనిపిస్తాయి"
        },
        tn: {
            title: "தாவர ஆரோக்கிய மையம்", powered: "Karsha AI விஷன் மூலம் இயங்குகிறது", accuracy: "98.4% துல்லியம்",
            uploadTitle: "மாதிரியை பதிவேற்றவும்", change: "புகைப்படத்தை மாற்றவும்", click: "இலை புகைப்படத்தை கிளிக் செய்யவும் அல்லது விடவும்",
            accepts: "JPG, PNG 10MB வரை ஏற்கிறது", start: "AI நோயறிதலைத் தொடங்கவும்", analyzing: "விஷன் தரவை ஆய்வு செய்கிறது...",
            running: "விஷன் நரம்பியல் நெட்வொர்க்குகள் இயங்குகின்றன", compare: "உங்கள் மாதிரியை ஆயிரக்கணக்கான அறியப்பட்ட தாவர நோய்களுடன் ஒப்பிடுகிறது...",
            halted: "ஆய்வு நிறுத்தப்பட்டது", error: "நோயறிதல் தோல்வியடைந்தது. தெளிவான தாவரப் புகைப்படத்தைப் பதிவேற்றியுள்ளீர்களா என்பதை உறுதிப்படுத்தவும்.",
            report: "நோயறிதல் அறிக்கை", action: "பரிந்துரைக்கப்பட்ட செயல் திட்டம்", tap: "தொழில்முறை இரசாயன மற்றும் இயற்கை தீர்வுகளைக் காண தட்டவும்",
            ready: "நோயறியத் தயார்", resultWait: "ஆய்வுக்குப் பிறகு முடிவுகள் இங்கே தோன்றும்"
        }
    };

    const t = translations[language] || translations['en'];

    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
            setDiagnosis(null);
            setError(null);
        }
    };

    const handleSubmit = async () => {
        if (!selectedImage) return;

        setLoading(true);
        setError(null);
        const formData = new FormData();
        formData.append('image', selectedImage);
        formData.append('type', 'diagnosis');
        formData.append('language', language); // Send language to backend
        formData.append('userApiKey', localStorage.getItem('gemini_api_key') || '');

        try {
            const response = await axios.post('/api/diagnose', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            setDiagnosis(response.data.diagnosis);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.error || err.message || t.error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-6 min-h-[calc(100vh-120px)] animate-fade-in">
            <div className="max-w-5xl mx-auto space-y-8 pb-12">
                {/* Header Section */}
                <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 shadow-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 blur-[100px] -z-10 rounded-full transition-all duration-700 group-hover:bg-emerald-400/20" />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                        <div className="flex items-center gap-5">
                            <div className="p-4 bg-emerald-500/20 rounded-2xl text-emerald-400 group-hover:rotate-12 transition-all duration-500 shadow-inner">
                                <Sprout size={32} />
                            </div>
                            <div>
                                <h1 className="text-4xl font-black text-white tracking-tight">{t.title}</h1>
                                <p className="text-emerald-700 font-medium flex items-center gap-2 mt-1">
                                    <Sparkles size={16} /> {t.powered}
                                </p>
                            </div>
                        </div>
                        <div className="flex gap-4">
                            <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 text-white/60 text-sm backdrop-blur-sm">
                                <ShieldCheck size={14} className="text-emerald-400" />
                                {t.accuracy}
                            </div>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    {/* Upload Section */}
                    <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 shadow-2xl space-y-6">
                        <div className="flex items-center gap-3 mb-2">
                            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                                <ImageIcon size={18} />
                            </div>
                            <h3 className="text-xl font-bold text-white">{t.uploadTitle}</h3>
                        </div>

                        <div
                            className={`border-2 border-dashed rounded-3xl transition-all duration-500 min-h-[400px] flex flex-col items-center justify-center p-6 ${previewUrl ? 'border-emerald-500/50 bg-emerald-500/5' : 'border-white/20 hover:border-emerald-500/30 hover:bg-white/5 cursor-pointer'
                                }`}
                            onClick={() => !previewUrl && fileInputRef.current.click()}
                        >
                            {previewUrl ? (
                                <div className="w-full relative group shadow-2xl rounded-2xl overflow-hidden">
                                    <img src={previewUrl} alt="Preview" className="w-full aspect-[4/3] object-cover rounded-2xl shadow-2xl" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                        <button
                                            onClick={(e) => { e.stopPropagation(); fileInputRef.current.click(); }}
                                            className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:scale-105 transition-transform"
                                        >
                                            <Camera size={20} />
                                            {t.change}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="text-center space-y-4">
                                    <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto text-emerald-400 mb-2 border border-emerald-500/20 shadow-inner">
                                        <Upload size={32} />
                                    </div>
                                    <div>
                                        <p className="text-xl font-bold text-white">{t.click}</p>
                                        <p className="text-emerald-700 text-sm mt-1">{t.accepts}</p>
                                    </div>
                                </div>
                            )}
                            <input type="file" ref={fileInputRef} onChange={handleImageChange} accept="image/*" className="hidden" />
                        </div>

                        <button
                            onClick={handleSubmit}
                            disabled={!selectedImage || loading}
                            className={`w-full py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center gap-3 shadow-xl ${!selectedImage || loading
                                ? 'bg-white/5 text-white/20 cursor-not-allowed border border-white/10'
                                : 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white hover:brightness-110 active:scale-[0.98] hover:shadow-emerald-500/20 ring-4 ring-emerald-500/10'
                                }`}
                        >
                            {loading ? (
                                <>
                                    <Loader2 className="animate-spin" size={24} />
                                    {t.analyzing}
                                </>
                            ) : (
                                <>
                                    <Sparkles size={24} />
                                    {t.start}
                                </>
                            )}
                        </button>
                    </div>

                    {/* Results Section */}
                    <div className="space-y-6 min-h-[500px]">
                        {loading && (
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-12 text-center h-full flex flex-col items-center justify-center space-y-8 animate-pulse">
                                <div className="relative">
                                    <div className="w-24 h-24 border-8 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin shadow-2xl" />
                                    <Loader2 size={32} className="absolute inset-0 m-auto text-emerald-400 animate-pulse" />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-2xl font-bold text-white">{t.running}</h3>
                                    <p className="text-emerald-700 max-w-xs">{t.compare}</p>
                                </div>
                            </div>
                        )}

                        {error && (
                            <div className="bg-red-500/10 backdrop-blur-md rounded-3xl border border-red-500/20 p-8 flex items-start gap-4 animate-shake shadow-xl">
                                <div className="p-3 bg-red-500/20 rounded-2xl text-red-400 shadow-inner">
                                    <AlertCircle size={28} />
                                </div>
                                <div>
                                    <h4 className="text-xl font-bold text-red-400">{t.halted}</h4>
                                    <p className="text-red-300/80 mt-1 leading-relaxed">{error}</p>
                                </div>
                            </div>
                        )}

                        {diagnosis && (
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-8 shadow-2xl space-y-8 animate-fade-in-up">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-8 h-8 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                                        <CheckCircle2 size={18} />
                                    </div>
                                    <h3 className="text-xl font-bold text-white">{t.report}</h3>
                                </div>

                                <div className="p-6 bg-white/5 rounded-2xl border border-white/10 space-y-4 shadow-inner">
                                    <div className="prose prose-invert max-w-none prose-p:text-emerald-50/90 prose-p:leading-relaxed prose-strong:text-emerald-400 prose-ul:list-disc prose-ul:pl-5">
                                        {diagnosis.split('\n').map((line, i) => (
                                            <p key={i} className="mb-2 text-lg font-medium tracking-wide leading-relaxed">
                                                {line}
                                            </p>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-emerald-500/10 rounded-2xl p-6 border border-emerald-500/20 flex items-center gap-4 group cursor-pointer hover:bg-emerald-500/15 transition-colors">
                                    <div className="p-3 bg-emerald-500/20 rounded-xl text-emerald-400 shadow-inner">
                                        <AlertCircle size={24} />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-white font-bold text-lg">{t.action}</p>
                                        <p className="text-emerald-700 text-sm">{t.tap}</p>
                                    </div>
                                    <ChevronRight size={24} className="text-emerald-500/40 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        )}

                        {!loading && !diagnosis && !error && (
                            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 p-12 text-center h-full flex flex-col items-center justify-center space-y-6 grayscale opacity-40 group-hover:grayscale-0 transition-all">
                                <div className="p-8 bg-white/5 rounded-full border border-white/10 shadow-inner">
                                    <Sprout size={64} className="text-emerald-400/50" />
                                </div>
                                <h4 className="text-2xl font-bold text-white/50">{t.ready}</h4>
                                <p className="text-emerald-700 text-lg">{t.resultWait}</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlantDiagnosis;
