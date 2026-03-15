import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, LayersControl, CircleMarker, Polygon, Tooltip } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Navigation, Map as MapIcon, Layers, Target } from 'lucide-react';

// Fix Leaflet marker icon issue
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom component to handle map centering
function ChangeView({ center }) {
    const map = useMap();
    if (center) {
        map.setView(center, 15);
    }
    return null;
}

const FieldMap = ({ language }) => {
    const [position, setPosition] = useState([20.5937, 78.9629]); // Default to India center
    const [coords, setCoords] = useState({ lat: 20.5937, lon: 78.9629, head: 0, alt: 0, speed: 0 });
    const [loading, setLoading] = useState(true);
    const [activeLayer, setActiveLayer] = useState("Satellite");
    const [showLayerMenu, setShowLayerMenu] = useState(false);

    const translations = {
        en: { title: "Field Intelligence", feed: "Live Satellite Feed", calibrating: "Calibrating Sensors...", zone: "Active Zone", location: "Your Field Location", satellite: "Satellite", street: "Street", terrain: "Terrain", switch: "Switch Layers", locate: "Locate Me", lat: "Lat", lon: "Lon", alt: "Alt" },
        hi: { title: "खेत खुफिया", feed: "लाइव उपग्रह फ़ीड", calibrating: "सेंसर अंशांकन...", zone: "सक्रिय क्षेत्र", location: "आपका खेत स्थान", satellite: "उपग्रह", street: "सड़क", terrain: "इलाक़ा", switch: "परत बदलें", locate: "मुझे ढूंढें", lat: "अक्षांश", lon: "देशांतर", alt: "ऊंचाई" },
        te: { title: "క్షేత్ర నిఘా", feed: "లైవ్ శాటిలైట్ ఫీడ్", calibrating: "సెన్సార్ల క్రమాంకనం...", zone: "యాక్టివ్ జోన్", location: "మీ పొలం స్థానం", satellite: "ఉపగ్రహం", street: "వీధి", terrain: "భూభాగం", switch: "లేయర్‌లను మార్చండి", locate: "నన్ను గుర్తించు", lat: "అక్షాంశం", lon: "రేఖాంశం", alt: "ఎత్తు" },
        tn: { title: "கள நுண்ணறிவு", feed: "நேரடி செயற்கைக்கோள் ஊட்டம்", calibrating: "சென்சார்கள் அளவீடு...", zone: "செயலில் உள்ள மண்டலம்", location: "உங்கள் கள இருப்பிடம்", satellite: "செயற்கைக்கோள்", street: "தெரு", terrain: "நிலப்பரப்பு", switch: "அடுக்குகளை மாற்றவும்", locate: "என்னை கண்டுபிடி", lat: "அட்சரேகை", lon: "தீர்க்கரேகை", alt: "உயரம்" }
    };

    const t = translations[language] || translations['en'];

    useEffect(() => {
        let watchId = null;
        if (navigator.geolocation) {
            watchId = navigator.geolocation.watchPosition(
                (pos) => {
                    const { latitude, longitude, heading, altitude, speed } = pos.coords;
                    setPosition([latitude, longitude]);
                    setCoords({
                        lat: latitude.toFixed(6),
                        lon: longitude.toFixed(6),
                        head: heading || 0,
                        alt: altitude ? altitude.toFixed(1) : 0,
                        speed: speed ? (speed * 3.6).toFixed(1) : 0
                    });
                    setLoading(false);
                },
                (err) => {
                    console.error("Location Error:", err);
                    setLoading(false);
                },
                { enableHighAccuracy: true, maximumAge: 1000, timeout: 5000 }
            );
        } else {
            setLoading(false);
        }
        return () => { if (watchId) navigator.geolocation.clearWatch(watchId); };
    }, [language]);

    const layers = {
        "Satellite": "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
        "Street": "https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}",
        "Terrain": "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}"
    };

    return (
        <div className="p-6 h-[calc(100vh-120px)] animate-fade-in relative z-0">
            <div className="bg-white/10 backdrop-blur-md rounded-3xl border border-white/20 h-full shadow-2xl relative overflow-hidden group">

                {/* Header Overlay */}
                <div className="absolute top-6 left-6 z-[400] bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 flex flex-col gap-1 pointer-events-none">
                    <h2 className="text-xl font-bold text-emerald-900 tracking-tight flex items-center gap-2">
                        <MapIcon className="text-emerald-500" size={20} />
                        {t.title}
                    </h2>
                    <p className="text-emerald-700/60 text-xs font-bold uppercase tracking-widest pl-7">
                        {t.feed}
                    </p>
                </div>

                {/* Coordinate Overlay */}
                <div className="absolute bottom-6 left-6 z-[400] bg-emerald-950/90 backdrop-blur-md px-6 py-4 rounded-3xl shadow-2xl border border-white/10 flex items-center gap-8 text-white transition-all hover:bg-black">
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700 mb-1">{t.lat}</span>
                        <span className="text-sm font-mono font-bold tracking-wider">{coords.lat}</span>
                    </div>
                    <div className="w-px h-8 bg-white/10"></div>
                    <div className="flex flex-col">
                        <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700 mb-1">{t.lon}</span>
                        <span className="text-sm font-mono font-bold tracking-wider">{coords.lon}</span>
                    </div>
                    {coords.alt > 0 && (
                        <>
                            <div className="w-px h-8 bg-white/10"></div>
                            <div className="flex flex-col">
                                <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700 mb-1">{t.alt}</span>
                                <span className="text-sm font-mono font-bold tracking-wider">{coords.alt}m</span>
                            </div>
                        </>
                    )}
                    <div className="w-px h-8 bg-white/10"></div>
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]"></div>
                        <span className="text-[10px] font-black uppercase tracking-tighter">Live Signal</span>
                    </div>
                </div>

                {/* Loading State */}
                {loading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-[1000]">
                        <div className="flex flex-col items-center gap-4">
                            <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin" />
                            <p className="text-emerald-800 font-medium animate-pulse">{t.calibrating}</p>
                        </div>
                    </div>
                )}

                <MapContainer
                    center={position}
                    zoom={15}
                    className="h-full w-full z-0"
                    style={{ height: '100%', width: '100%', borderRadius: '1.5rem' }}
                    zoomControl={false}
                >
                    <ChangeView center={position} />

                    <TileLayer
                        url={layers[activeLayer]}
                        attribution='&copy; Esri'
                    />

                    <Marker position={position}>
                        <Popup className="custom-popup">
                            <div className="p-2 font-sans">
                                <h4 className="font-bold text-emerald-800 uppercase tracking-wider text-xs mb-1">{t.zone}</h4>
                                <p className="text-sm text-gray-600 font-medium">{t.location}</p>
                            </div>
                        </Popup>
                    </Marker>
                </MapContainer>

                {/* Custom Controls */}
                <div className="absolute top-6 right-6 z-[400] flex flex-col gap-3">
                    {/* Layer Switcher */}
                    <div className="relative">
                        <button
                            onClick={() => setShowLayerMenu(!showLayerMenu)}
                            className="p-3 bg-white/90 hover:bg-white text-emerald-700 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 border border-white/50"
                            title={t.switch}
                        >
                            <Layers size={20} />
                        </button>

                        {showLayerMenu && (
                            <div className="absolute top-0 right-14 bg-white/90 backdrop-blur-md p-2 rounded-2xl shadow-xl border border-white/50 w-32 flex flex-col gap-1 animate-in slide-in-from-right-2">
                                {Object.keys(layers).map((layer) => (
                                    <button
                                        key={layer}
                                        onClick={() => { setActiveLayer(layer); setShowLayerMenu(false); }}
                                        className={`px-3 py-2 text-xs font-bold uppercase tracking-wider rounded-lg text-left transition-colors ${activeLayer === layer
                                            ? 'bg-emerald-500 text-white shadow-md'
                                            : 'text-emerald-800 hover:bg-emerald-50'
                                            }`}
                                    >
                                        {layer === "Satellite" ? t.satellite : layer === "Street" ? t.street : t.terrain}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Re-center Button */}
                    <button
                        onClick={() => {
                            setLoading(true);
                            navigator.geolocation.getCurrentPosition((pos) => {
                                setPosition([pos.coords.latitude, pos.coords.longitude]);
                                setLoading(false);
                            }, () => setLoading(false), { enableHighAccuracy: true });
                        }}
                        className="p-3 bg-white/90 hover:bg-white text-emerald-700 rounded-xl shadow-lg transition-all hover:scale-105 active:scale-95 border border-white/50"
                        title={t.locate}
                    >
                        <Target size={20} />
                    </button>
                </div>
            </div>

            <style jsx global>{`
                .leaflet-container {
                    background: transparent !important;
                }
                .leaflet-popup-content-wrapper {
                    background: rgba(255, 255, 255, 0.9);
                    backdrop-filter: blur(10px);
                    border-radius: 16px;
                    box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
                    border: 1px solid rgba(255, 255, 255, 0.3);
                }
                .leaflet-popup-tip {
                    background: rgba(255, 255, 255, 0.9);
                }
            `}</style>
        </div>
    );
};

export default FieldMap;
