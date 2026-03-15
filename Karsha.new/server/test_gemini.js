const { GoogleGenerativeAI } = require("@google/generative-ai");
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

async function test() {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        console.log("Testing with API Key: FOUND");

        const genAI = new GoogleGenerativeAI(apiKey);
        // Explicitly specifying apiVersion as 'v1beta'
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" }, { apiVersion: 'v1beta' });

        console.log("Generating content with gemini-1.5-flash (v1beta)...");
        const result = await model.generateContent("Say 'System Online' if you can hear me.");
        const response = await result.response;
        console.log("Response Success:", response.text());
    } catch (error) {
        console.log("--- ERROR DETECTED ---");
        console.log("Message:", error.message);
        if (error.stack) console.log("Stack:", error.stack);
    }
}

test();
