
import React, { useState, useRef } from 'react';
import { FaUser, FaBuilding, FaMoneyBillWave, FaSave, FaCheckCircle, FaExclamationCircle, FaEdit, FaCamera, FaPhone, FaMapMarkerAlt, FaSeedling, FaVectorSquare } from 'react-icons/fa';

const UserProfile = ({ user, updateUser, language }) => {
    const [activeTab, setActiveTab] = useState('profile');
    const [bankDetails, setBankDetails] = useState(user.bankDetails || {
        accountName: '',
        accountNumber: '',
        ifsc: '',
        bankName: '',
        branch: ''
    });
    const [loans, setLoans] = useState(user.loans || []);
    const [loanForm, setLoanForm] = useState({
        type: 'Crop Loan',
        amount: '',
        purpose: ''
    });
    const [message, setMessage] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || '',
        landSize: user.landSize || '',
        crops: user.crops || '',
        district: user.district || '',
        photo: user.photo || null
    });
    const fileInputRef = useRef(null);

    const translations = {
        en: {
            profile: "Profile", bank: "Bank Details", loans: "Farmer Loans",
            save: "Save Details", apply: "Apply for Loan",
            name: "Full Name", email: "Email Address",
            accName: "Account Holder Name", accNum: "Account Number",
            ifsc: "IFSC Code", bankName: "Bank Name", branch: "Branch",
            loanType: "Loan Type", amount: "Amount (₹)", purpose: "Purpose",
            submit: "Submit Application", history: "Loan History",
            status: "Status", date: "Date",
            success: "Details saved successfully!",
            loanSubmitted: "Loan application submitted successfully!",
            tabs: { profile: "My Profile", bank: "Bank Settings", loans: "Loan Services" },
            officialPortals: "Official Bank Portals",
            visitPortal: "Visit Portal",
            partnerBanks: "Partner Banks & Government Portals",
            kcc: "Kisan Credit Card (KCC)",
            tractorLoan: "Tractor/Equipment Loan",
            agriAgri: "General Agriculture Loan",
            janSamarth: "JanSamarth (Govt. Loans)",
            edit: "Edit Profile",
            cancel: "Cancel",
            phone: "Phone Number",
            address: "Home Address",
            landSize: "Land Size (Acres)",
            crops: "Primary Crops",
            district: "District/Village",
            completeness: "Profile Completeness",
            farmInfo: "Farm Information",
            contactInfo: "Contact Information"
        },
        hi: {
            profile: "प्रोफाइल", bank: "बैंक विवरण", loans: "किसान ऋण",
            save: "विवरण सहेजें", apply: "ऋण के लिए आवेदन करें",
            name: "पूरा नाम", email: "ईमेल पता",
            accName: "खाता धारक का नाम", accNum: "खाता संख्या",
            ifsc: "IFSC कोड", bankName: "बैंक का नाम", branch: "शाखा",
            loanType: "ऋण प्रकार", amount: "राशि (₹)", purpose: "उद्देश्य",
            submit: "आवेदन जमा करें", history: "ऋण इतिहास",
            status: "स्थिति", date: "दिनांक",
            success: "विवरण सफलतापूर्वक सहेजा गया!",
            loanSubmitted: "ऋण आवेदन सफलतापूर्वक जमा किया गया!",
            tabs: { profile: "मेरी प्रोफाइल", bank: "बैंक सेटिंग्स", loans: "ऋण सेवाएं" },
            officialPortals: "आधिकारिक बैंक पोर्टल",
            visitPortal: "पोर्टल देखें",
            partnerBanks: "साझेदार बैंक और सरकारी पोर्टल",
            kcc: "किसान क्रेडिट कार्ड (KCC)",
            tractorLoan: "ट्रैक्टर/उपकरण ऋण",
            agriAgri: "सामान्य कृषि ऋण",
            janSamarth: "जनसमर्थ (सरकारी ऋण)",
            edit: "प्रोफाइल संपादित करें",
            cancel: "रद्द करें",
            phone: "फ़ोन नंबर",
            address: "घर का पता",
            landSize: "भूमि का आकार (एकड़)",
            crops: "मुख्य फसलें",
            district: "जिला/गांव",
            completeness: "प्रोफाइल पूर्णता",
            farmInfo: "खेत की जानकारी",
            contactInfo: "संपर्क जानकारी"
        },
        te: {
            profile: "ప్రొఫైల్", bank: "బ్యాంకు వివరాలు", loans: "రైతు రుణాలు",
            save: "వివరాలను సేవ్ చేయండి", apply: "రుణం కోసం దరఖాస్తు చేయండి",
            name: "పూర్తి పేరు", email: "ఇమెయిల్ చిరునామా",
            accName: "ఖాతాదారుని పేరు", accNum: "ఖాతా సంఖ్య",
            ifsc: "IFSC కోడ్", bankName: "బ్యాంకు పేరు", branch: "బ్రాంచ్",
            loanType: "రుణం రకం", amount: "మొత్తం (₹)", purpose: "ప్రయోజనం",
            submit: "దరఖాస్తు సమర్పించండి", history: "రుణ చరిత్ర",
            status: "స్థితి", date: "తేదీ",
            success: "వివరాలు విజయవంతంగా సేవ్ చేయబడ్డాయి!",
            loanSubmitted: "రుణ దరఖాస్తు విజయవంతంగా సమర్పించబడింది!",
            tabs: { profile: "నా ప్రొఫైల్", bank: "బ్యాంకు సెట్టింగ్‌లు", loans: "రుణ సేవలు" },
            officialPortals: "అధికారిక బ్యాంక్ పోర్టల్స్",
            visitPortal: "పోర్టల్‌ను సందర్శించండి",
            partnerBanks: "పార్టనర్ బ్యాంకులు & ప్రభుత్వ పోర్టల్స్",
            kcc: "కిసాన్ క్రెడిట్ కార్డ్ (KCC)",
            tractorLoan: "ట్రాక్టర్/పరికరాల రుణం",
            agriAgri: "సాధారణ వ్యవసాయ రుణం",
            janSamarth: "జన్ సమర్థ్ (ప్రభుత్వ రుణాలు)",
            edit: "ప్రొఫైల్‌ను సవరించండి",
            cancel: "రద్దు చేయండి",
            phone: "ఫోన్ నంబర్",
            address: "చిరునామా",
            landSize: "భూమి పరిమాణం (ఎకరాలు)",
            crops: "ప్రధాన పంటలు",
            district: "జిల్లా/గ్రామం",
            completeness: "ప్రొఫైల్ పూర్తి",
            farmInfo: "పొలం సమాచారం",
            contactInfo: "సంప్రదింపు సమాచారం"
        },
        tn: {
            profile: "சுயவிவரம்", bank: "வங்கி விவரங்கள்", loans: "விவசாயக் கடன்கள்",
            save: "விவரங்களைச் சேமி", apply: "கடனுக்கு விண்ணப்பிக்கவும்",
            name: "முழு பெயர்", email: "மின்னஞ்சல் முகவரி",
            accName: "கணக்கு வைத்திருப்பவர் பெயர்", accNum: "கணக்கு எண்",
            ifsc: "IFSC குறியீடு", bankName: "வங்கி பெயர்", branch: "கிளை",
            loanType: "கடன் வகை", amount: "தொகை (₹)", purpose: "நோக்கம்",
            submit: "விண்ணப்பத்தைச் சமர்ப்பிக்கவும்", history: "கடன் வரலாறு",
            status: "நிலை", date: "தேதி",
            success: "விவரங்கள் வெற்றிகரமாக சேமிக்கப்பட்டன!",
            loanSubmitted: "கடன் விண்ணப்பம் வெற்றிகரமாக சமர்ப்பிக்கப்பட்டது!",
            tabs: { profile: "என் விவரம்", bank: "வங்கி அமைப்புகள்", loans: "கடன் சேவைகள்" },
            officialPortals: "அதிகாரப்பூர்வ வங்கி இணையதளங்கள்",
            visitPortal: "இணையதளத்தைப் பார்வையிடவும்",
            partnerBanks: "கூட்டு வங்கிகள் & அரசு இணையதளங்கள்",
            kcc: "கிசான் கிரெடிட் கார்டு (KCC)",
            tractorLoan: "டிராக்டர்/கருவி கடன்",
            agriAgri: "பொது விவசாயக் கடன்",
            janSamarth: "ஜன் சமர்த் (அரசு கடன்கள்)",
            edit: "சுயவிவரத்தைத் திருத்து",
            cancel: "ரத்து செய்",
            phone: "தொலைபேசி எண்",
            address: "வீட்டு முகவரி",
            landSize: "நிலத்தின் அளவு (ஏக்கர்)",
            crops: "முக்கிய பயிர்கள்",
            district: "மாவட்டம்/கிராமம்",
            completeness: "சுயவிவர முழுமை",
            farmInfo: "பண்ணை தகவல்",
            contactInfo: "தொடர்பு தகவல்"
        }
    };

    const t = translations[language] || translations['en'];

    const handleProfileSave = (e) => {
        e.preventDefault();
        const updatedUser = { ...user, ...profileData };
        updateUser(updatedUser);
        setIsEditing(false);
        setMessage({ type: 'success', text: t.success });
        setTimeout(() => setMessage(null), 3000);
    };

    const handlePhotoUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setProfileData({ ...profileData, photo: reader.result });
                // Auto-save photo change
                const updatedUser = { ...user, photo: reader.result };
                updateUser(updatedUser);
            };
            reader.readAsDataURL(file);
        }
    };

    const calculateCompleteness = () => {
        const fields = ['name', 'email', 'phone', 'address', 'landSize', 'crops', 'district', 'photo'];
        const filled = fields.filter(f => profileData[f] && profileData[f] !== '');
        return Math.round((filled.length / fields.length) * 100);
    };

    const completeness = calculateCompleteness();

    const handleBankSave = (e) => {
        e.preventDefault();
        const updatedUser = { ...user, bankDetails };
        updateUser(updatedUser);
        setMessage({ type: 'success', text: t.success });
        setTimeout(() => setMessage(null), 3000);
    };

    const handleLoanSubmit = (e) => {
        e.preventDefault();
        const newLoan = {
            id: Date.now(),
            ...loanForm,
            status: 'Pending',
            date: new Date().toLocaleDateString()
        };
        const updatedLoans = [...loans, newLoan];
        setLoans(updatedLoans);
        const updatedUser = { ...user, loans: updatedLoans };
        updateUser(updatedUser);
        setLoanForm({ type: 'Crop Loan', amount: '', purpose: '' });
        setMessage({ type: 'success', text: t.loanSubmitted });
        setTimeout(() => setMessage(null), 3000);
    };

    const bankPortals = [
        {
            name: "SBI Agri Banking",
            description: t.partnerBanks,
            links: [
                { label: t.kcc, url: "https://sbi.co.in/web/agri-rural/agriculture-banking/kisan-credit-card" },
                { label: t.tractorLoan, url: "https://sbi.co.in/web/agri-rural/agriculture-banking/tractor-loans" }
            ],
            color: "bg-blue-600"
        },
        {
            name: "PNB Kisan",
            description: t.partnerBanks,
            links: [
                { label: t.kcc, url: "https://www.pnbindia.in/kisan-credit-card.html" },
                { label: t.agriAgri, url: "https://www.pnbindia.in/agriculture-banking.html" }
            ],
            color: "bg-red-700"
        },
        {
            name: "HDFC Agri",
            description: t.partnerBanks,
            links: [
                { label: t.kcc, url: "https://www.hdfcbank.com/personal/save/accounts/kisan-credit-card" },
                { label: t.tractorLoan, url: "https://www.hdfcbank.com/personal/borrow/popular-loans/tractor-loan" }
            ],
            color: "bg-red-600"
        },
        {
            name: "JanSamarth",
            description: t.janSamarth,
            links: [
                { label: t.visitPortal, url: "https://www.jansamarth.in/home" }
            ],
            color: "bg-indigo-600"
        }
    ];

    return (
        <div className="max-w-4xl mx-auto py-8 px-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Header */}
            <div className="flex items-center gap-6 mb-8 bg-white/60 backdrop-blur-xl p-8 rounded-[2rem] border border-white/60 shadow-xl">
                <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                    <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-4xl text-emerald-600 border-4 border-white shadow-lg overflow-hidden relative">
                        {profileData.photo ? <img src={profileData.photo} alt="Profile" className="w-full h-full object-cover" /> : <FaUser />}
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-base">
                            <FaCamera />
                        </div>
                    </div>
                    <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handlePhotoUpload}
                        className="hidden"
                        accept="image/*"
                    />
                </div>
                <div className="flex-1">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-black text-emerald-900 tracking-tight">{profileData.name}</h1>
                            <p className="text-emerald-600 font-medium">{profileData.email}</p>
                        </div>
                        <div className="text-right hidden sm:block">
                            <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest mb-1">{t.completeness}</p>
                            <div className="w-32 h-2 bg-emerald-100 rounded-full overflow-hidden border border-emerald-200">
                                <div
                                    className="h-full bg-emerald-600 transition-all duration-1000"
                                    style={{ width: `${completeness}%` }}
                                />
                            </div>
                            <p className="text-[10px] font-bold text-emerald-600 mt-1">{completeness}% Complete</p>
                        </div>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-2">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-bold uppercase tracking-widest">
                            <FaCheckCircle /> Verified Farmer
                        </div>
                        {profileData.district && (
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold uppercase tracking-widest">
                                <FaMapMarkerAlt /> {profileData.district}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
                {['profile', 'bank', 'loans'].map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all ${activeTab === tab
                            ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 scale-105'
                            : 'bg-white/60 text-emerald-800 hover:bg-emerald-50'
                            }`}
                    >
                        {tab === 'profile' && <FaUser />}
                        {tab === 'bank' && <FaBuilding />}
                        {tab === 'loans' && <FaMoneyBillWave />}
                        {t.tabs[tab]}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="bg-white/60 backdrop-blur-xl p-8 rounded-[2rem] border border-white/60 shadow-xl relative min-h-[400px]">
                {message && (
                    <div className={`absolute top-4 right-4 px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 animate-in slide-in-from-right ${message.type === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                        {message.type === 'success' ? <FaCheckCircle /> : <FaExclamationCircle />}
                        {message.text}
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="space-y-8 animate-in fade-in duration-500">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-2xl font-bold text-emerald-900">{t.tabs.profile}</h2>
                            {!isEditing ? (
                                <button
                                    onClick={() => setIsEditing(true)}
                                    className="flex items-center gap-2 bg-emerald-100 text-emerald-700 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-200 transition-colors"
                                >
                                    <FaEdit /> {t.edit}
                                </button>
                            ) : (
                                <div className="flex gap-2">
                                    <button
                                        onClick={handleProfileSave}
                                        className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-colors shadow-lg"
                                    >
                                        <FaSave /> {t.save}
                                    </button>
                                    <button
                                        onClick={() => setIsEditing(false)}
                                        className="flex items-center gap-2 bg-gray-100 text-gray-600 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-gray-200 transition-colors"
                                    >
                                        {t.cancel}
                                    </button>
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-6">
                                <div className="flex items-center gap-3 pb-2 border-b border-emerald-50">
                                    <FaUser className="text-emerald-600" />
                                    <h3 className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.contactInfo}</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.name}</label>
                                        <input
                                            type="text"
                                            value={profileData.name}
                                            onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
                                            readOnly={!isEditing}
                                            className={`w-full ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all`}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.email}</label>
                                        <input
                                            type="email"
                                            value={profileData.email}
                                            onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
                                            readOnly={!isEditing}
                                            className={`w-full ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all`}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.phone}</label>
                                        <div className="relative">
                                            <FaPhone className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-sm" />
                                            <input
                                                type="tel"
                                                placeholder="e.g. +91 98765 43210"
                                                value={profileData.phone}
                                                onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
                                                readOnly={!isEditing}
                                                className={`w-full pl-10 ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all`}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.address}</label>
                                        <textarea
                                            value={profileData.address}
                                            onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
                                            readOnly={!isEditing}
                                            rows="2"
                                            className={`w-full ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all resize-none`}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-6">
                                <div className="flex items-center gap-3 pb-2 border-b border-emerald-50">
                                    <FaSeedling className="text-emerald-600" />
                                    <h3 className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.farmInfo}</h3>
                                </div>
                                <div className="grid grid-cols-1 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.landSize}</label>
                                        <div className="relative">
                                            <FaVectorSquare className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-sm" />
                                            <input
                                                type="number"
                                                value={profileData.landSize}
                                                onChange={(e) => setProfileData({ ...profileData, landSize: e.target.value })}
                                                readOnly={!isEditing}
                                                className={`w-full pl-10 ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all`}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.crops}</label>
                                        <div className="relative">
                                            <FaSeedling className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-sm" />
                                            <input
                                                type="text"
                                                placeholder="e.g. Rice, Wheat, Cotton"
                                                value={profileData.crops}
                                                onChange={(e) => setProfileData({ ...profileData, crops: e.target.value })}
                                                readOnly={!isEditing}
                                                className={`w-full pl-10 ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all`}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-emerald-800/60 uppercase tracking-widest ml-1">{t.district}</label>
                                        <div className="relative">
                                            <FaMapMarkerAlt className="absolute left-4 top-1/2 -translate-y-1/2 text-emerald-600 text-sm" />
                                            <input
                                                type="text"
                                                value={profileData.district}
                                                onChange={(e) => setProfileData({ ...profileData, district: e.target.value })}
                                                readOnly={!isEditing}
                                                className={`w-full pl-10 ${!isEditing ? 'bg-emerald-50/50' : 'bg-white border-emerald-200'} border rounded-xl px-4 py-3 font-medium text-emerald-900 outline-none transition-all`}
                                            />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'bank' && (
                    <form onSubmit={handleBankSave} className="space-y-6 max-w-lg">
                        <h2 className="text-2xl font-bold text-emerald-900 mb-6">{t.tabs.bank}</h2>
                        <div className="space-y-4">
                            <div>
                                <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.accName}</label>
                                <input
                                    type="text"
                                    value={bankDetails.accountName}
                                    onChange={e => setBankDetails({ ...bankDetails, accountName: e.target.value })}
                                    className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    required
                                />
                            </div>
                            <div>
                                <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.accNum}</label>
                                <input
                                    type="text"
                                    value={bankDetails.accountNumber}
                                    onChange={e => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                                    className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                    required
                                />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.ifsc}</label>
                                    <input
                                        type="text"
                                        value={bankDetails.ifsc}
                                        onChange={e => setBankDetails({ ...bankDetails, ifsc: e.target.value })}
                                        className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.bankName}</label>
                                    <input
                                        type="text"
                                        value={bankDetails.bankName}
                                        onChange={e => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                                        className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                        required
                                    />
                                </div>
                            </div>
                        </div>
                        <button type="submit" className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg flex items-center gap-2">
                            <FaSave /> {t.save}
                        </button>
                    </form>
                )}

                {activeTab === 'loans' && (
                    <div className="space-y-12">
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 mb-6">{t.apply}</h2>
                                <form onSubmit={handleLoanSubmit} className="space-y-4">
                                    <div>
                                        <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.loanType}</label>
                                        <select
                                            value={loanForm.type}
                                            onChange={e => setLoanForm({ ...loanForm, type: e.target.value })}
                                            className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                        >
                                            <option value="Crop Loan">Crop Loan (Kisan Credit Card)</option>
                                            <option value="Equipment Loan">Farm Equipment Loan</option>
                                            <option value="Land Development">Land Development Loan</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.amount}</label>
                                        <input
                                            type="number"
                                            value={loanForm.amount}
                                            onChange={e => setLoanForm({ ...loanForm, amount: e.target.value })}
                                            className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                            required
                                            min="1000"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-xs font-black text-emerald-800 uppercase tracking-widest">{t.purpose}</label>
                                        <textarea
                                            value={loanForm.purpose}
                                            onChange={e => setLoanForm({ ...loanForm, purpose: e.target.value })}
                                            className="w-full bg-white border border-emerald-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-emerald-500 outline-none"
                                            rows="3"
                                            required
                                        ></textarea>
                                    </div>
                                    <button type="submit" className="w-full bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg flex items-center justify-center gap-2">
                                        <FaMoneyBillWave /> {t.submit}
                                    </button>
                                </form>
                            </div>

                            <div>
                                <h2 className="text-2xl font-bold text-emerald-900 mb-6">{t.history}</h2>
                                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 scrollbar-thin">
                                    {loans.length === 0 ? (
                                        <div className="bg-emerald-50/50 rounded-2xl p-8 border border-emerald-100 flex flex-col items-center justify-center text-center">
                                            <FaMoneyBillWave className="text-4xl text-emerald-200 mb-4" />
                                            <p className="text-emerald-800/60 font-medium italic">No active loans found. Submit your first application or visit partner banks below.</p>
                                        </div>
                                    ) : (
                                        loans.map((loan) => (
                                            <div key={loan.id} className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm hover:shadow-md transition-shadow">
                                                <div className="flex justify-between items-start mb-2">
                                                    <h4 className="font-bold text-emerald-900">{loan.type}</h4>
                                                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-lg text-[10px] font-black uppercase tracking-wider border border-yellow-200">
                                                        {loan.status}
                                                    </span>
                                                </div>
                                                <p className="text-2xl font-black text-emerald-600 mb-2">₹{Number(loan.amount).toLocaleString()}</p>
                                                <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase tracking-wider">
                                                    <span>{t.date}: {loan.date}</span>
                                                </div>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Official Portals Section */}
                        <div className="pt-8 border-t border-emerald-100">
                            <h2 className="text-2xl font-bold text-emerald-900 mb-2">{t.officialPortals}</h2>
                            <p className="text-emerald-600 font-medium mb-8 italic">Apply directly through official bank portals for faster processing.</p>

                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
                                {bankPortals.map((bank, idx) => (
                                    <div key={idx} className="bg-white p-6 rounded-3xl border border-emerald-100 shadow-xl shadow-emerald-900/5 flex flex-col group hover:-translate-y-1 transition-all duration-300">
                                        <div className={`w-12 h-12 rounded-2xl ${bank.color} mb-6 flex items-center justify-center text-white shadow-lg`}>
                                            <FaBuilding className="text-xl" />
                                        </div>
                                        <h3 className="text-xl font-bold text-emerald-900 mb-1">{bank.name}</h3>
                                        <p className="text-[10px] text-emerald-700 font-black uppercase tracking-widest mb-6">{bank.description}</p>

                                        <div className="mt-auto space-y-3">
                                            {bank.links.map((link, lIdx) => (
                                                <a
                                                    key={lIdx}
                                                    href={link.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="block w-full text-center py-3 bg-emerald-50 text-emerald-700 rounded-xl font-black text-[10px] uppercase tracking-wider hover:bg-emerald-600 hover:text-white transition-all border border-emerald-100"
                                                >
                                                    {link.label}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserProfile;
