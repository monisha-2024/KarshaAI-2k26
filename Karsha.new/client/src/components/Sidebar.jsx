import React from 'react';
import { FaHome, FaCloudSun, FaRobot, FaFlask, FaLeaf, FaCog, FaMicroscope, FaSignOutAlt, FaMapMarkedAlt, FaClipboardList, FaTimes } from 'react-icons/fa';

const Sidebar = ({ activeSection, setActiveSection, user, onLogout, language, sidebarOpen, setSidebarOpen }) => {
    const translations = {
        en: {
            dashboard: 'Dashboard', weather: 'Weather', map: 'Field Satellite', diagnosis: 'Plant Health',
            ai: 'AI Assistant', soil: 'Soil Health', schemes: 'Gov Schemes', crops: 'Crop Management', admin: 'Admin Insights',
            settings: 'Settings', logout: 'Logout', new: 'NEW'
        },
        hi: {
            dashboard: 'डैशबोर्ड', weather: 'मौसम', map: 'खेत उपग्रह', diagnosis: 'पौधों का स्वास्थ्य',
            ai: 'एआई सहायक', soil: 'मृदा स्वास्थ्य', schemes: 'सरकारी योजनाएं', crops: 'फसल प्रबंधन', admin: 'एडमिन इनसाइट्स',
            settings: 'सेटिंग्स', logout: 'लॉग आउट', new: 'नया'
        },
        te: {
            dashboard: 'డ్యాష్‌బోర్డ్', weather: 'వాతావరణం', map: 'ఫీల్డ్ శాటిలైట్', diagnosis: 'మొక్కల ఆరోగ్యం',
            ai: 'AI అసిస్టెంట్', soil: 'నేల ఆరోగ్యం', schemes: 'ప్రభుత్వ పథకాలు', crops: 'పంట నిర్వహణ', admin: 'అడ్మిన్ ఇన్సైట్స్',
            settings: 'సెట్టింగ్‌లు', logout: 'లాగ్ అవుట్', new: 'కొత్తది'
        },
        tn: {
            dashboard: 'முகப்பு', weather: 'வானிலை', map: 'வயல் செயற்கைக்கோள்', diagnosis: 'தாவர ஆரோக்கியம்',
            ai: 'AI உதவியாளர்', soil: 'மண் வளம்', schemes: 'அரசு திட்டங்கள்', crops: 'பயிர் மேலாண்மை', admin: 'நிர்வாக நுண்ணறிவு',
            settings: 'அமைப்புகள்', logout: 'வெளியேறு', new: 'புதியது'
        }
    };

    const t = translations[language] || translations['en'];

    const menuItems = [
        { id: 'dashboard', label: t.dashboard, icon: <FaHome /> },
        { id: 'weather', label: t.weather, icon: <FaCloudSun /> },
        { id: 'map', label: t.map, icon: <FaMapMarkedAlt /> },
        { id: 'diagnosis', label: t.diagnosis, icon: <FaLeaf /> },
        { id: 'ai-assistant', label: t.ai, icon: <FaRobot /> },
        { id: 'soil-test', label: t.soil, icon: <FaFlask /> },
        { id: 'crops', label: t.crops, icon: <FaClipboardList /> },
        { id: 'schemes', label: t.schemes, icon: <FaLeaf />, badge: t.new },
    ];

    if (user?.isAdmin) {
        menuItems.push({ id: 'admin-insights', label: t.admin, icon: <FaMicroscope /> });
    }

    const handleItemClick = (id) => {
        setActiveSection(id);
        if (window.innerWidth < 768) {
            setSidebarOpen(false);
        }
    };

    return (
        <aside className={`fixed left-0 top-0 h-screen w-64 bg-emerald-950/90 md:bg-emerald-950/40 backdrop-blur-2xl text-emerald-50 flex flex-col border-r border-white/5 shadow-2xl z-50 transition-transform duration-300 md:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="p-6 flex items-center justify-between border-b border-emerald-800">
                <div className="flex items-center gap-3">
                    <FaLeaf className="text-emerald-400 text-3xl animate-pulse" />
                    <h1 className="text-2xl font-bold tracking-tight">Karsha AI</h1>
                </div>
                <button
                    onClick={() => setSidebarOpen(false)}
                    className="p-2 text-emerald-400 md:hidden hover:text-white transition-colors"
                >
                    <FaTimes size={24} />
                </button>
            </div>

            <nav className="flex-1 py-8 px-4 space-y-2 overflow-y-auto custom-scrollbar">
                {menuItems.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => handleItemClick(item.id)}
                        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-200 ${activeSection === item.id
                            ? 'bg-emerald-700 text-white shadow-lg'
                            : 'hover:bg-emerald-800 text-emerald-100'
                            }`}
                    >
                        <span className="text-xl">{item.icon}</span>
                        <span className="flex-1 font-medium tracking-wide text-left">{item.label}</span>
                        {item.badge && (
                            <span className="bg-emerald-400 text-emerald-900 text-[9px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tighter shadow-sm">
                                {item.badge}
                            </span>
                        )}
                    </button>
                ))}
            </nav>

            <div className="p-6 border-t border-emerald-800 space-y-4">
                <button
                    onClick={() => handleItemClick('settings')}
                    className={`w-full flex items-center gap-4 px-4 py-2 transition-colors ${activeSection === 'settings' ? 'text-white' : 'text-emerald-200 hover:text-white'}`}
                >
                    <FaCog />
                    <span className="font-medium">{t.settings}</span>
                </button>
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-4 text-red-300 hover:text-red-100 transition-colors px-4 py-2"
                >
                    <FaSignOutAlt />
                    <span className="font-medium">{t.logout}</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
