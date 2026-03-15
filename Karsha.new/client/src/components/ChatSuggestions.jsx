import React from 'react';

const ChatSuggestions = ({ onSelect, language }) => {
    const translations = {
        en: ["How to improve soil pH?", "Best organic pest control for tomatoes", "Explain crop rotation benefits", "Current trends in sustainable farming"],
        hi: ["मिट्टी का पीएच कैसे सुधारें?", "टमाटर के लिए सर्वोत्तम जैविक कीट नियंत्रण", "फसल चक्र के लाभ बताएं", "सतत खेती में वर्तमान रुझान"],
        te: ["మట్టి pHని ఎలా మెరుగుపరచాలి?", "టమోటాల కోసం ఉత్తమ సేంద్రీయ తెగులు నివారణ", "పంట మార్పిడి ప్రయోజనాలను వివరించండి", "స్థిరమైన వ్యవసాయంలో ప్రస్తుత పోకడలు"],
        tn: ["மண் pH ஐ எவ்வாறு மேம்படுத்துவது?", "தக்காளிக்கான சிறந்த இயற்கை பூச்சி கட்டுப்பாடு", "பயிர் சுழற்சி நன்மைகளை விளக்குங்கள்", "நிலையான விவசாயத்தில் தற்போதைய போக்குகள்"]
    };

    const suggestions = translations[language] || translations['en'];

    return (
        <div className="flex flex-wrap gap-2 mb-4 px-2">
            {suggestions.map((suggestion, index) => (
                <button
                    key={index}
                    onClick={() => onSelect(suggestion)}
                    className="text-[10px] font-bold uppercase tracking-wider bg-emerald-50 text-emerald-700 px-3 py-1.5 rounded-full border border-emerald-100 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-all duration-300"
                >
                    {suggestion}
                </button>
            ))}
        </div>
    );
};

export default ChatSuggestions;
