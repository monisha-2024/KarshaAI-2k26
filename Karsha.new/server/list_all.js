const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: require('path').join(__dirname, '.env') });
const fs = require('fs');

async function check() {
    try {
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        // Using fetch to get the list directly as it's more verbose
        const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`;
        const resp = await fetch(url);
        const data = await resp.json();

        let output = "";
        if (data.models) {
            output = data.models.map(m => m.name).join('\n');
        } else {
            output = "MODELS NOT FOUND: " + JSON.stringify(data);
        }

        fs.writeFileSync('server/available_models.txt', output);
        console.log("Written available_models.txt");
    } catch (e) {
        console.error(e);
    }
}
check();
