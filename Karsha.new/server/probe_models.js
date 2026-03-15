const { GoogleGenerativeAI } = require('@google/generative-ai');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function findWorkingModel() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const modelsToTry = [
        "gemini-1.5-flash",
        "gemini-1.5-pro",
        "gemini-pro",
        "gemini-1.0-pro",
        "gemini-1.5-flash-latest",
        "gemini-2.5-flash" // Saw this in the list earlier
    ];

    console.log("--- STARTING MODEL PROBE ---");
    for (const modelName of modelsToTry) {
        try {
            console.log(`Testing ${modelName}...`);
            const model = genAI.getGenerativeModel({ model: modelName });
            const result = await model.generateContent("hi");
            const response = await result.response;
            console.log(`✅ SUCCESS with ${modelName}:`, response.text().substring(0, 30));
            process.exit(0); // Found one!
        } catch (e) {
            console.log(`❌ FAIL with ${modelName}:`, e.message);
        }
    }
}

findWorkingModel();
