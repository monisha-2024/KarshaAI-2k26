const { GoogleGenerativeAI } = require('@google/generative-ai');
require('dotenv').config({ path: 'server/.env' });

async function findModel() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const models = ["gemini-1.5-flash", "gemini-pro", "gemini-flash-latest", "gemini-pro-latest", "gemini-2.0-flash"];

    for (const m of models) {
        try {
            console.log(`Testing ${m}...`);
            const model = genAI.getGenerativeModel({ model: m });
            const res = await model.generateContent("hi");
            console.log(`✅ ${m} WORKS:`, res.response.text());
        } catch (e) {
            console.log(`❌ ${m} FAILS:`, e.message);
        }
    }
}
findModel();
