const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function testManualFetch() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const model = "gemini-1.5-flash"; // Confirmed working via curl
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        console.log(`Testing manual fetch to ${model}...`);
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Hello, are you functional?" }] }]
            })
        });

        const data = await response.json();
        if (data.candidates && data.candidates[0].content) {
            console.log("Manual Fetch Success!");
            console.log("AI Response:", data.candidates[0].content.parts[0].text);
        } else {
            console.log("Manual Fetch Response (no candidates):", JSON.stringify(data, null, 2));
        }
    } catch (error) {
        console.error("Manual Fetch Error:");
        console.error("Message:", error.message);
    }
}

testManualFetch();
