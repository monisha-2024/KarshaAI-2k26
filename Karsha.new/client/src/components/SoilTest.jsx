import React, { useState } from 'react';
import axios from 'axios';
import { FaFileUpload, FaCheckCircle, FaMicroscope, FaInfoCircle, FaDownload } from 'react-icons/fa';
import ReactMarkdown from 'react-markdown';

const SoilTest = ({ language }) => {
    const [file, setFile] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [message, setMessage] = useState('');
    const [analysis, setAnalysis] = useState(null);

    const translations = {
        en: {
            title: 'Soil Health Analysis', subtitle: 'Upload your lab report for AI-powered insights.',
            tags: ['Nutrient Profile', 'pH Balance', 'Moisture Level', 'Crop Suggestions'],
            drag: 'Drag report here', supported: 'Supported: PDF, JPG, PNG', select: 'Select Report',
            analyzing: 'Analyzing...', start: 'Start AI Analysis',
            success: 'Analysis report received!', error: 'Transmission failed.', analysisSuccess: 'Report Analysis Complete'
        },
        hi: {
            title: 'मृदा स्वास्थ्य विश्लेषण', subtitle: 'AI-संचालित अंतर्दृष्टि के लिए अपनी लैब रिपोर्ट अपलोड करें।',
            tags: ['पोषक तत्व प्रोफ़ाइल', 'पीएच संतुलन', 'नमी स्तर', 'फसल सुझाव'],
            drag: 'रिपोर्ट यहाँ खींचें', supported: 'समर्थित: PDF, JPG, PNG', select: 'रिपोर्ट चुनें',
            analyzing: 'विश्लेषण हो रहा है...', start: 'AI विश्लेषण शुरू करें',
            success: 'विश्लेषण रिपोर्ट प्राप्त हुई!', error: 'ट्रांसमिशन विफल रहा।', analysisSuccess: 'रिपोर्ट विश्लेषण पूर्ण'
        },
        te: {
            title: 'మట్టి ఆరోగ్య విశ్లేషణ', subtitle: 'AI-ఆధారిత అంతర్దృష్టుల కోసం మీ ల్యాబ్ నివేదికను అప్‌లోడ్ చేయండి.',
            tags: ['పోషక ప్రొఫైల్', 'pH సంతులనం', 'తేమ స్థాయి', 'పంట సూచనలు'],
            drag: 'నివేదికను ఇక్కడ లాగండి', supported: 'మద్దతు ఉన్నవి: PDF, JPG, PNG', select: 'నివేదికను ఎంచుకోండి',
            analyzing: 'విశ్లేషిస్తోంది...', start: 'AI విశ్లేషణ ప్రారంభించండి',
            success: 'విశ్లేషణ నివేదిక అందింది!', error: 'ప్రసారం విఫలమైంది.', analysisSuccess: 'నివేదిక విశ్లేషణ పూర్తయింది'
        },
        tn: {
            title: 'மண் வள ஆய்வு', subtitle: 'AI-இயங்கும் நுண்ணறிவுகளுக்கு உங்கள் ஆய்வக அறிக்கையைப் பதிவேற்றவும்.',
            tags: ['ஊட்டச்சத்து விவரம்', 'pH சமநிலை', 'ஈரப்பதம்', 'பயிர் பரிந்துரைகள்'],
            drag: 'அறிக்கையை இங்கே இழுக்கவும்', supported: 'ஆதரிக்கப்படுபவை: PDF, JPG, PNG', select: 'அறிக்கையைத் தேர்ந்தெடுக்கவும்',
            analyzing: 'ஆய்வு செய்கிறது...', start: 'AI ஆய்வைத் தொடங்குங்கள்',
            success: 'ஆய்வு அறிக்கை பெறப்பட்டது!', error: 'பரிமாற்றம் தோல்வியடைந்தது.', analysisSuccess: 'அறிக்கை ஆய்வு முடிந்தது'
        }
    };

    const t = translations[language] || translations['en'];

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
        setMessage('');
    };

    const handleUpload = async () => {
        if (!file) return;

        setUploading(true);
        const formData = new FormData();
        formData.append('report', file);
        formData.append('language', language);
        formData.append('userApiKey', localStorage.getItem('gemini_api_key') || '');

        try {
            const res = await axios.post('/api/upload', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                }
            });
            // Note: with axios and FormData, we usually need to append other fields to formData
            // Let's fix that below.
            setMessage(t.success);
            setAnalysis(res.data.analysis);
            setFile(null);
        } catch (error) {
            console.error('Upload error:', error);
            setMessage(t.error);
        } finally {
            setUploading(false);
        }
    };

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-center bg-transparent">
            <div className="flex-1 space-y-4">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-emerald-100 rounded-2xl text-emerald-600">
                        <FaMicroscope className="text-3xl" />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold text-emerald-900 leading-tight">{t.title}</h2>
                        <p className="text-emerald-600 font-medium">{t.subtitle}</p>
                    </div>
                </div>

                <ul className="grid grid-cols-2 gap-4 pt-4">
                    {t.tags.map(tag => (
                        <li key={tag} className="flex items-center gap-2 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-2 rounded-lg">
                            <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full"></div>
                            {tag}
                        </li>
                    ))}
                </ul>
            </div>

            <div className="w-full lg:w-96">
                <div className="nature-card p-6 border-2 border-dashed border-emerald-200 hover:border-emerald-400 transition-all group relative overflow-hidden">
                    <input
                        type="file"
                        id="soil-upload"
                        onChange={handleFileChange}
                        className="hidden"
                        accept=".pdf,.jpg,.png"
                    />
                    <div className="text-center relative z-10">
                        <FaFileUpload className="mx-auto text-4xl text-emerald-600 mb-3 group-hover:text-emerald-700 transition-colors" />
                        <p className="text-sm font-bold text-emerald-800 truncate mb-1">
                            {file ? file.name : t.drag}
                        </p>
                        <p className="text-xs text-emerald-500 font-medium mb-4">{t.supported}</p>

                        <label
                            htmlFor="soil-upload"
                            className="cursor-pointer bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-700 transition inline-block shadow-lg shadow-emerald-100"
                        >
                            {t.select}
                        </label>
                    </div>

                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50/30 rounded-full blur-3xl -mr-16 -mt-16"></div>
                </div>

                {file && (
                    <button
                        onClick={handleUpload}
                        disabled={uploading}
                        className="w-full mt-4 bg-emerald-900 text-emerald-50 py-4 rounded-2xl font-bold hover:bg-black transition-all shadow-xl shadow-emerald-200 disabled:opacity-50 tracking-widest uppercase text-xs"
                    >
                        {uploading ? t.analyzing : t.start}
                    </button>
                )}

                {message && (
                    <div className={`mt-4 px-4 py-3 rounded-xl flex items-center justify-center font-bold text-sm ${message === t.error ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-600'}`}>
                        <FaCheckCircle className="mr-2" /> {message}
                    </div>
                )}
            </div>

            {/* Analysis Results */}
            {analysis && (
                <div className="w-full mt-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                    <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] border border-emerald-100 shadow-2xl overflow-hidden">
                        <div className="bg-emerald-900 p-8 text-white flex justify-between items-center">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-emerald-500/20 rounded-2xl flex items-center justify-center border border-emerald-400/30">
                                    <FaInfoCircle className="text-2xl" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold uppercase tracking-wider">{t.analysisSuccess}</h3>
                                    <p className="text-emerald-700 text-xs font-medium">Verified by Karsha AI Neural Link</p>
                                </div>
                            </div>
                            <button
                                onClick={() => window.print()}
                                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl transition-all border border-white/10 text-xs font-bold uppercase tracking-widest"
                            >
                                <FaDownload /> Export
                            </button>
                        </div>

                        <div className="p-8 md:p-12 prose prose-emerald max-w-none prose-sm md:prose-base prose-headings:text-emerald-900 prose-strong:text-emerald-800 prose-li:text-emerald-700">
                            <ReactMarkdown>{analysis}</ReactMarkdown>
                        </div>

                        <div className="bg-emerald-50/50 p-6 border-t border-emerald-100 flex items-center gap-4">
                            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
                                <FaCheckCircle />
                            </div>
                            <p className="text-sm font-medium text-emerald-800 italic">
                                Recommendations provided are for advisory purposes. Final decisions should be discussed with local agricultural officers.
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default SoilTest;
