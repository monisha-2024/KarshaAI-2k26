const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function testExactModel() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const model = "gemini-2.5-flash";
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

        console.log(`Testing ${model} with fetch...`);
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Say 'System Online'" }] }]
            })
        });

        const data = await response.json();
        console.log("Full Response:", JSON.stringify(data, null, 2));

        if (data.candidates) {
            console.log("\n✅ SUCCESS! Model works!");
            console.log("AI Response:", data.candidates[0].content.parts[0].text);
        }
    } catch (error) {
        console.error("Error:", error.message);
    }
}

testExactModel();
