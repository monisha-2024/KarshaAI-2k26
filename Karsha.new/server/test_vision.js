const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function testVision() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const model = "gemini-2.5-flash";
        console.log(`Testing Vision with ${model}...`);

        // Create a simple 1x1 transparent pixel PNG for testing
        const imageBuffer = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=', 'base64');
        const mimeType = "image/png";

        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        const payload = {
            contents: [{
                parts: [
                    {
                        text: `You are an expert plant pathologist and farming advisor. 
        Analyze this image and provide a structured "Agricultural Health Report" in English.
        1. Identification: Name of the plant/crop.
        2. Diagnosis: Health state, diseases, or pests found.
        3. Action Plan: Clear steps for treatment (organic/chemical).
        4. Prevention: Tips for future health.
        User Question: What is this?` },
                    {
                        inlineData: {
                            mimeType: mimeType,
                            data: imageBuffer.toString("base64")
                        }
                    }
                ]
            }]
        };

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        const data = await response.json();

        if (data.candidates) {
            console.log("✅ Vision Success!");
            console.log("Response:", data.candidates[0].content.parts[0].text);
        } else {
            console.log("❌ Vision Failed:", JSON.stringify(data, null, 2));
        }

    } catch (error) {
        console.error("Vision Error:", error.message);
    }
}

testVision();
