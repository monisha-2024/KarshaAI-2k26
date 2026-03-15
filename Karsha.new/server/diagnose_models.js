const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function listModels() {
    console.log("Using API Key:", process.env.GEMINI_API_KEY ? "Found" : "Not Found");
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

    const testModel = async (name) => {
        try {
            console.log(`Testing model: ${name}...`);
            const model = genAI.getGenerativeModel({ model: name });
            const result = await model.generateContent("hi");
            console.log(`✅ Success with ${name}:`, result.response.text().substring(0, 50));
            return true;
        } catch (error) {
            console.error(`❌ Error with ${name}:`, error.message);
            if (error.status) console.error(`   Status: ${error.status}`);
            return false;
        }
    };

    const models = ["gemini-1.5-flash", "gemini-1.5-pro", "gemini-pro", "gemini-1.0-pro"];
    for (const m of models) {
        if (await testModel(m)) break;
    }
}

listModels();
