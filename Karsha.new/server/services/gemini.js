// Custom Gemini client using native fetch to bypass SDK issues
async function getChatResponse(message, history = [], language = 'en', userApiKey = null) {
    try {
        const apiKey = userApiKey || process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is not defined");
        }

        // Build conversation history in Gemini format
        let contents = [];

        // Add history messages
        for (const msg of history) {
            const role = msg.user ? "user" : "model";
            contents.push({
                role: role,
                parts: [{ text: msg.text }]
            });
        }

        // Add current message
        contents.push({
            role: "user",
            parts: [{ text: message }]
        });

        const langName = language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : language === 'tn' ? 'Tamil' : 'English';
        const systemInstruction = `You are Karsha Assistant, an expert farming advisor. Provide practical, accurate, and sustainable agricultural advice. 
        CRITICAL: You MUST respond ONLY in ${langName}. Do not use English if another language is requested.
        Respond in ${langName}. Use markdown for formatting. 
        IMPORTANT: Whenever you recommend a product (fertilizer, pesticide, seed) or a farming action, you MUST provide a detailed "Process / Implementation Steps" section explaining exactly HOW to use it or perform the action step-by-step.`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-001:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: contents,
                systemInstruction: { parts: [{ text: systemInstruction }] }
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            return data.candidates[0].content.parts[0].text;
        } else if (data.error) {
            throw new Error(data.error.message || 'API Error');
        } else {
            throw new Error('Unexpected response format');
        }
    } catch (error) {
        const fs = require('fs');
        fs.writeFileSync('error.log', JSON.stringify(error, Object.getOwnPropertyNames(error), 2) + '\nMessage: ' + error.message);
        console.error("Gemini API Error logged to error.log");
        if (error.message?.includes('API key') || error.message?.includes('API_KEY')) {
            return "I am having trouble connecting to the neural link. Please check your API key in the chat settings (Leaf Icon).";
        }
        return "I am currently adjusting my agricultural sensors. Please try again in 5 seconds.";
    }
}

async function getVisionResponse(imageBuffer, mimeType, userPrompt = "", language = 'en', userApiKey = null) {
    try {
        const apiKey = userApiKey || process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is not defined");
        }

        const langName = language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : language === 'tn' ? 'Tamil' : 'English';
        const systemPrompt = `You are an expert plant pathology and farming advisor. 
        CRITICAL: You MUST respond ONLY in ${langName}. Do not use English.
        Analyze this image and provide a structured "Agricultural Health Report" in ${langName}.
        1. Identification: Name of the plant/crop.
        2. Diagnosis: Health state, diseases, or pests found.
        3. Action Plan: Clear steps for treatment (organic/chemical).
        4. Implementation Process: A step-by-step guide on how to apply the recommended treatment.
        5. Prevention: Tips for future health.
        User Question: ${userPrompt || "Analyze this crop health."}`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-001:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: systemPrompt },
                        {
                            inlineData: {
                                mimeType: mimeType,
                                data: imageBuffer.toString("base64")
                            }
                        }
                    ]
                }]
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            return data.candidates[0].content.parts[0].text;
        } else if (data.error) {
            throw new Error(data.error.message || 'Vision API Error');
        } else {
            throw new Error('Unexpected vision response format');
        }
    } catch (error) {
        console.error("Gemini Vision Error:", error.message);
        if (error.cause) console.error("Cause:", error.cause);
        // Log deep details if available
        console.error("Full Trace:", error);
        if (error.message?.includes('API key') || error.message?.includes('API_KEY')) {
            return "Vision link failed. Please check your API key in settings.";
        }
        throw error;
    }
}

async function analyzeSoilReport(fileBuffer, mimeType, language = 'en', userApiKey = null) {
    try {
        const apiKey = userApiKey || process.env.GEMINI_API_KEY;
        if (!apiKey) {
            throw new Error("GEMINI_API_KEY is not defined");
        }

        const langName = language === 'hi' ? 'Hindi' : language === 'te' ? 'Telugu' : language === 'tn' ? 'Tamil' : 'English';
        const systemPrompt = `You are an expert soil scientist and agronomist.
        CRITICAL: You MUST respond ONLY in ${langName}. Do not use English.
        Analyze this soil lab report image/document and provide a structured "Soil Health & Recommendation Report" in ${langName}.
        
        Extract and present (if available):
        1. Soil Type & Texture
        2. pH Level and its implications
        3. Nutrient Levels: Nitrogen (N), Phosphorus (P), Potassium (K)
        4. Organic Carbon / Matter
        
        Provide:
        - Specific fertilizer recommendations (organic and inorganic).
        - Targeted crop suggestions based on the soil health.
        - Detailed Process: For every recommendation, explain the exact steps for application (e.g., when to apply, how much to use, method of application).
        - Quality Improvement: Steps to improve soil quality or correct imbalances.
        
        Use markdown for formatting. If the image is not a soil report, politely inform the user.`;

        const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-001:generateContent?key=${apiKey}`;

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [
                        { text: systemPrompt },
                        {
                            inlineData: {
                                mimeType: mimeType,
                                data: fileBuffer.toString("base64")
                            }
                        }
                    ]
                }]
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            return data.candidates[0].content.parts[0].text;
        } else if (data.error) {
            throw new Error(data.error.message || 'Soil Analysis API Error');
        } else {
            throw new Error('Unexpected response format during soil analysis');
        }
    } catch (error) {
        console.error("Soil Analysis Error:", error.message);
        throw error;
    }
}

module.exports = { getChatResponse, getVisionResponse, analyzeSoilReport };
