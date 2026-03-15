import React, { useState } from 'react';
import { FaBars, FaBell, FaUserCircle, FaExclamationTriangle, FaChartLine, FaCloudSun } from 'react-icons/fa';

const Header = ({ language, setLanguage, onProfileClick, setSidebarOpen, notifications = [], setActiveSection }) => {
    const [showNotifications, setShowNotifications] = useState(false);

    const translations = {
        en: {
            welcome: "Welcome Farmer 👋",
            notifTitle: "Alert History",
            empty: "No new notifications",
            close: "Close"
        },
        hi: {
            welcome: "स्वागत है किसान 👋",
            notifTitle: "अलर्ट इतिहास",
            empty: "कोई नई सूचना नहीं",
            close: "बंद करें"
        },
        te: {
            welcome: "స్వాగతం రైతు 👋",
            notifTitle: "హెచ్చరిక చరిత్ర",
            empty: "కొత్త నోటిఫికేషన్లు లేవు",
            close: "మూసివేయి"
        },
        tn: {
            welcome: "வரவேற்கிறோம் விவசாயி 👋",
            notifTitle: "எச்சரிக்கை வரலாறு",
            empty: "புதிய அறிவிப்புகள் இல்லை",
            close: "மூடு"
        }
    };

    const t = translations[language] || translations['en'];

    const getIcon = (type) => {
        switch (type) {
            case 'urgent': return <FaExclamationTriangle className="text-red-500" />;
            case 'market': return <FaChartLine className="text-amber-500" />;
            case 'weather': return <FaCloudSun className="text-blue-500" />;
            default: return <FaBell className="text-emerald-500" />;
        }
    };

    return (
        <header className="sticky top-0 right-0 glass border-b border-emerald-100 z-40 px-4 md:px-8 py-4 flex items-center justify-between ml-0 md:ml-64 transition-all duration-300">
            <div className="flex items-center gap-4">
                <button
                    onClick={() => setSidebarOpen(true)}
                    className="p-2 bg-emerald-100 text-emerald-700 rounded-xl md:hidden hover:bg-emerald-200 transition-colors"
                >
                    <FaBars size={20} />
                </button>
                <h2 className="text-sm font-semibold text-emerald-800 uppercase tracking-widest hidden sm:block">
                    {t.welcome}
                </h2>
            </div>

            <div className="flex items-center gap-6">
                <select
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="bg-emerald-50 text-emerald-800 px-4 py-1.5 rounded-full border border-emerald-200 focus:ring-2 focus:ring-emerald-500 outline-none text-sm font-medium transition-all"
                >
                    <option value="en">English</option>
                    <option value="hi">हिंदी</option>
                    <option value="te">తెలుగు</option>
                    <option value="tn">தமிழ்</option>
                </select>

                <div className="flex items-center gap-4 text-emerald-800 text-xl relative">
                    <button
                        onClick={() => setShowNotifications(!showNotifications)}
                        className={`relative hover:text-emerald-600 transition-colors ${showNotifications ? 'text-emerald-600' : ''}`}
                    >
                        <FaBell />
                        {notifications.length > 0 && (
                            <span className="absolute -top-1 -right-1 flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 text-[10px] items-center justify-center text-white font-bold">
                                    {notifications.length}
                                </span>
                            </span>
                        )}
                    </button>

                    {/* Notifications Drawer */}
                    {showNotifications && (
                        <>
                            <div
                                className="fixed inset-0 z-[-1]"
                                onClick={() => setShowNotifications(false)}
                            />
                            <div className="absolute top-12 right-0 w-80 bg-white rounded-3xl shadow-2xl border border-emerald-100 overflow-hidden animate-in zoom-in-95 slide-in-from-top-2 duration-200 z-50">
                                <div className="bg-emerald-900 p-4 text-white flex items-center justify-between">
                                    <h3 className="text-xs font-black uppercase tracking-widest">{t.notifTitle}</h3>
                                    <span className="text-[10px] bg-white/20 px-2 py-1 rounded-lg uppercase tracking-widest">{notifications.length} Total</span>
                                </div>
                                <div className="max-h-96 overflow-y-auto">
                                    {notifications.length > 0 ? (
                                        notifications.map((notif) => (
                                            <button
                                                key={notif.id}
                                                onClick={() => {
                                                    setActiveSection(notif.action);
                                                    setShowNotifications(false);
                                                }}
                                                className="w-full p-4 flex gap-4 text-left hover:bg-emerald-50 transition-colors border-b border-emerald-50 last:border-0 group"
                                            >
                                                <div className="bg-emerald-50 p-3 rounded-2xl group-hover:bg-white transition-colors">
                                                    {getIcon(notif.type)}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-[10px] font-black text-emerald-800/40 uppercase tracking-tighter mb-1">
                                                        {notif.type}
                                                    </p>
                                                    <p className="text-xs font-bold text-emerald-900 leading-tight">
                                                        {notif[language] || notif.en}
                                                    </p>
                                                </div>
                                            </button>
                                        ))
                                    ) : (
                                        <div className="p-8 text-center bg-emerald-50/30">
                                            <FaBell className="mx-auto text-emerald-200 text-3xl mb-3" />
                                            <p className="text-xs font-bold text-emerald-800/40 uppercase tracking-widest">{t.empty}</p>
                                        </div>
                                    )}
                                </div>
                                <div className="p-4 bg-emerald-50 border-t border-emerald-100">
                                    <button
                                        onClick={() => setShowNotifications(false)}
                                        className="w-full text-[10px] font-black uppercase tracking-widest text-emerald-600 hover:text-emerald-800 transition-colors py-2"
                                    >
                                        {t.close}
                                    </button>
                                </div>
                            </div>
                        </>
                    )}

                    <button
                        onClick={onProfileClick}
                        className="hover:text-emerald-600 transition-colors"
                    >
                        <FaUserCircle />
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
