const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function testModel(modelName) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        console.log(`\nTesting ${modelName}...`);
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{ parts: [{ text: "Say 'Online' if functional." }] }]
            })
        });

        const data = await response.json();
        if (data.candidates && data.candidates[0]?.content) {
            console.log(`✅ ${modelName} WORKS!`);
            console.log(`Response: ${data.candidates[0].content.parts[0].text}`);
            return true;
        } else {
            console.log(`❌ ${modelName} failed:`, data.error?.message || 'No candidates');
            return false;
        }
    } catch (error) {
        console.log(`❌ ${modelName} error:`, error.message);
        return false;
    }
}

async function findWorkingModel() {
    const modelsToTest = [
        'gemini-2.0-flash-exp',
        'gemini-2.5-flash',
        'gemini-1.5-flash',
        'gemini-1.5-pro',
        'gemini-pro'
    ];

    for (const model of modelsToTest) {
        const works = await testModel(model);
        if (works) {
            console.log(`\n🎯 RECOMMENDED MODEL: ${model}`);
            break;
        }
    }
}

findWorkingModel();
