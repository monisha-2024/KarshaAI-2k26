import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaWind, FaCalendarAlt, FaChevronLeft, FaChevronRight, FaSearch, FaMapMarkerAlt } from 'react-icons/fa';

const Weather = ({ language }) => {
    const [weather, setWeather] = useState(null);
    const [forecast, setForecast] = useState([]);
    const [locationName, setLocationName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [view, setView] = useState('current'); // 'current' or 'forecast'
    const [lastPosition, setLastPosition] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [isManual, setIsManual] = useState(false);

    const translations = {
        en: { live: 'Live Now', trend: '7-Day Trend', wind: 'Wind', today: 'Today', tomorrow: 'Tomorrow', past: 'Past', present: 'Present', future: 'Future', monitoring: 'Monitoring Atmosphere...', yourLoc: 'Your Location', searchLoc: 'Find location...' },
        hi: { live: 'अभी', trend: '7-दिवसीय रुझान', wind: 'पवन', today: 'आज', tomorrow: 'कल', past: 'पिचला', present: 'वर्तमान', future: 'भविष्य', monitoring: 'वातावरण की निगरानी...', yourLoc: 'आपका स्थान', searchLoc: 'स्थान खोजें...' },
        te: { live: 'ఇప్పుడు', trend: '7-రోజుల ధోరణి', wind: 'గాలి', today: 'ఈ రోజు', tomorrow: 'రేపు', past: 'గతం', present: 'వర్తమానం', future: 'భవిష్యత్తు', monitoring: 'వాతావరణాన్ని పర్యవేక్షిస్తోంది...', yourLoc: 'మీ స్థానం', searchLoc: 'స్థానాన్ని కనుగొనండి...' },
        tn: { live: 'இப்போது', trend: '7-நாள் போக்கு', wind: 'காற்று', today: 'இன்று', tomorrow: 'நாளை', past: 'கடந்த', present: 'நிகழ்', future: 'எதிர்காலம்', monitoring: 'வளிமண்டலத்தைக் கண்காணிக்கிறது...', yourLoc: 'உங்கள் இருப்பிடம்', searchLoc: 'இடத்தை தேடு...' }
    };

    const t = translations[language] || translations['en'];

    const fetchWeather = async (latitude, longitude, customName = null) => {
        try {
            // Fetch weather data including past and future
            const response = await axios.get(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&past_days=3&forecast_days=4`
            );

            setWeather(response.data.current_weather);

            // Format daily data for past 3, today, and next 3
            const daily = response.data.daily;
            const locales = { en: 'en-US', hi: 'hi-IN', te: 'te-IN', tn: 'ta-IN' };
            const formattedForecast = daily.time.map((time, i) => ({
                date: new Date(time).toLocaleDateString(locales[language] || 'en-US', { weekday: 'short', day: 'numeric' }),
                max: daily.temperature_2m_max[i],
                min: daily.temperature_2m_min[i],
                code: daily.weathercode[i],
                isToday: i === 3
            }));
            setForecast(formattedForecast);

            // Fetch location name
            if (customName) {
                setLocationName(customName);
            } else {
                try {
                    const geoRes = await axios.get(
                        `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&accept-language=${language}`
                    );
                    let areaName = 'Local Area';
                    if (geoRes.data && geoRes.data.address) {
                        const a = geoRes.data.address;
                        const local = a.residential || a.neighbourhood || a.suburb || a.village || a.hamlet || a.town || a.city_district || a.city || a.municipality || a.road;
                        const district = a.county || a.state_district;
                        
                        if (local && district && local !== district) {
                            areaName = `${local}, ${district}`;
                        } else if (local) {
                            areaName = local;
                        } else if (district) {
                            areaName = district;
                        } else if (geoRes.data.display_name) {
                            areaName = geoRes.data.display_name.split(',').slice(0, 2).join(',').trim();
                        }
                    } else if (geoRes.data && geoRes.data.display_name) {
                        areaName = geoRes.data.display_name.split(',')[0].trim();
                    }
                    setLocationName(areaName);
                } catch (geoErr) {
                    setLocationName(t.yourLoc);
                }
            }

            setLoading(false);
            setLastPosition({ lat: latitude, lon: longitude });
        } catch (err) {
            setError('Failed to fetch data');
            setLoading(false);
        }
    };

    const handleSearch = async (e) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        setLoading(true);
        setError(null);
        try {
            const response = await axios.get(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(searchQuery)}&format=json&accept-language=${language}&limit=1`);
            if (response.data && response.data.length > 0) {
                const bestResult = response.data[0];
                const lat = parseFloat(bestResult.lat);
                const lon = parseFloat(bestResult.lon);
                // Extract best name, avoid overly long full addresses
                const nameParts = bestResult.display_name.split(',');
                const name = nameParts.length > 0 ? nameParts[0].trim() : 'Searched Area';
                
                setIsManual(true);
                await fetchWeather(lat, lon, name);
                setSearchQuery('');
            } else {
                setError(language === 'en' ? 'Location not found' : 'स्थान नहीं मिला');
                setLoading(false);
            }
        } catch (err) {
            setError(language === 'en' ? 'Search failed' : 'खोज विफल');
            setLoading(false);
        }
    };

    useEffect(() => {
        if (!navigator.geolocation) {
            setError('Geolocation not supported');
            setLoading(false);
            return;
        }

        const handlePosition = (position) => {
            if (isManual) return;
            const { latitude, longitude } = position.coords;

            // Auto-refresh if moved more than ~500m (roughly 0.005 degrees)
            if (!lastPosition ||
                Math.abs(latitude - lastPosition.lat) > 0.005 ||
                Math.abs(longitude - lastPosition.lon) > 0.005) {
                fetchWeather(latitude, longitude);
            }
        };

        // Initial fetch
        if (!isManual) {
            navigator.geolocation.getCurrentPosition(handlePosition, () => {
                // If location access is denied, maybe we don't treat it as error immediately if they searched manual?
                if (!isManual) {
                    setError('Location access denied');
                    setLoading(false);
                }
            });
        }

        // Background tracking for refresh
        const watchId = navigator.geolocation.watchPosition(handlePosition, null, { enableHighAccuracy: false });

        // Time-based refresh (every 15 mins)
        const interval = setInterval(() => {
            if (!isManual) navigator.geolocation.getCurrentPosition(handlePosition);
        }, 15 * 60 * 1000);

        return () => {
            navigator.geolocation.clearWatch(watchId);
            clearInterval(interval);
        };
    }, [language, lastPosition, isManual]);

    if (loading) return <div className="text-center p-4 text-emerald-900 animate-pulse font-medium">{t.monitoring}</div>;
    if (error) return <div className="nature-card p-6 text-center text-red-500 font-medium">{error}</div>;

    return (
        <div className="flex flex-col h-full bg-transparent">
            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-4 flex items-center gap-2">
                <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchLoc || 'Find location...'}
                    className="flex-1 px-3 py-2 text-sm bg-white/70 border border-emerald-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 text-emerald-900 placeholder-emerald-600/50"
                />
                <button type="submit" className="p-2 bg-emerald-600 text-white rounded-xl hover:bg-emerald-700 transition-colors shadow-sm" title="Search Area">
                    <FaSearch />
                </button>
            </form>

            <div className="flex justify-between items-start mb-4">
                <div className="text-left flex items-center gap-2">
                    <div className="text-left">
                        <h2 className="text-2xl font-bold text-emerald-900 tracking-tight flex items-center gap-2">
                            {isManual && (
                                <FaMapMarkerAlt 
                                    className="text-emerald-600 text-lg cursor-pointer hover:text-emerald-800 transition-colors" 
                                    onClick={() => { setIsManual(false); setLastPosition(null); }} 
                                    title="Reset to GPS location" 
                                />
                            )}
                            {locationName}
                        </h2>
                        <p className="text-xs font-black text-emerald-700 uppercase tracking-widest">
                            {view === 'current' ? t.live : t.trend}
                        </p>
                    </div>
                </div>
                <button
                    onClick={() => setView(view === 'current' ? 'forecast' : 'current')}
                    className="p-2 bg-emerald-100 rounded-xl text-emerald-700 hover:bg-emerald-200 transition-colors shadow-sm"
                    title="Toggle View"
                >
                    {view === 'current' ? <FaCalendarAlt /> : <FaChevronLeft />}
                </button>
            </div>

            {view === 'current' ? (
                <div className="flex-1 flex flex-col items-center justify-around py-4">
                    <div className="my-4 text-center relative">
                        <div className="text-7xl font-black text-emerald-900 drop-shadow-sm">
                            {weather ? Math.round(weather.temperature) : '--'}°C
                        </div>
                        <div className="absolute -top-4 -right-8 w-16 h-16 bg-yellow-200/50 rounded-full blur-2xl animate-pulse"></div>
                    </div>

                    <div className="w-full space-y-3">
                        <div className="flex items-center justify-between p-3 bg-emerald-50/50 rounded-xl border border-emerald-100">
                            <span className="text-xs font-bold text-emerald-900 flex items-center gap-2">
                                <FaWind className="text-emerald-700" /> {t.wind}
                            </span>
                            <span className="text-xs font-bold text-emerald-700">{weather.windspeed} km/h</span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                            {forecast.slice(3, 5).map((day, i) => (
                                <div key={i} className="p-2 bg-white/40 rounded-lg text-center border border-emerald-50">
                                    <p className="text-[10px] font-bold text-emerald-700 uppercase">{i === 0 ? t.today : t.tomorrow}</p>
                                    <p className="text-sm font-black text-emerald-900">{Math.round(day.max)}°</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            ) : (
                <div className="flex-1 overflow-y-auto space-y-2 pr-1 custom-scrollbar">
                    {forecast.map((day, i) => (
                        <div key={i} className={`flex items-center justify-between p-3 rounded-xl border ${day.isToday ? 'bg-emerald-600 text-white border-emerald-700 shadow-md' : 'bg-white/50 border-emerald-50 text-emerald-900 shadow-sm'}`}>
                            <div className="flex flex-col">
                                <span className={`text-[10px] font-black uppercase tracking-tighter ${day.isToday ? 'text-emerald-100' : 'text-emerald-700'}`}>
                                    {i < 3 ? t.past : (i === 3 ? t.present : t.future)}
                                </span>
                                <span className="text-xs font-bold">{day.date}</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right">
                                    <p className="text-sm font-black leading-none">{Math.round(day.max)}°</p>
                                    <p className={`text-[10px] font-bold ${day.isToday ? 'text-emerald-200' : 'text-emerald-400'}`}>{Math.round(day.min)}°</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Weather;
