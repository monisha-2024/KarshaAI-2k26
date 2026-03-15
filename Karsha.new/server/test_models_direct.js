const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') });

/**
 * Direct test script for Gemini API models
 * Tests multiple models to find which ones work with the current API key
 */

async function testModel(modelName) {
    try {
        const apiKey = process.env.GEMINI_API_KEY;
        const url = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${apiKey}`;

        console.log(`\n🔍 Testing: ${modelName}`);

        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                contents: [{
                    parts: [{ text: "Say 'Online' if you can hear me." }]
                }]
            })
        });

        const data = await response.json();

        if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
            console.log(`✅ ${modelName} WORKS!`);
            console.log(`   Response: ${data.candidates[0].content.parts[0].text.substring(0, 50)}...`);
            return { model: modelName, status: 'success', response: data.candidates[0].content.parts[0].text };
        } else if (data.error) {
            console.log(`❌ ${modelName} FAILED`);
            console.log(`   Error: ${data.error.message}`);
            return { model: modelName, status: 'error', error: data.error.message };
        } else {
            console.log(`⚠️  ${modelName} UNEXPECTED RESPONSE`);
            return { model: modelName, status: 'unexpected', data };
        }
    } catch (error) {
        console.log(`💥 ${modelName} EXCEPTION`);
        console.log(`   ${error.message}`);
        return { model: modelName, status: 'exception', error: error.message };
    }
}

async function runTests() {
    console.log('═══════════════════════════════════════════════════');
    console.log('  GEMINI API MODEL COMPATIBILITY TEST');
    console.log('═══════════════════════════════════════════════════');
    console.log(`API Key: ${process.env.GEMINI_API_KEY ? '✓ Found' : '✗ Missing'}\n`);

    const modelsToTest = [
        'gemini-2.5-flash',
        'gemini-2.0-flash-exp',
        'gemini-1.5-flash',
        'gemini-1.5-pro',
        'gemini-1.0-pro',
        'gemini-pro'
    ];

    const results = [];

    for (const model of modelsToTest) {
        const result = await testModel(model);
        results.push(result);
        await new Promise(resolve => setTimeout(resolve, 500)); // Rate limiting
    }

    console.log('\n═══════════════════════════════════════════════════');
    console.log('  TEST SUMMARY');
    console.log('═══════════════════════════════════════════════════');

    const working = results.filter(r => r.status === 'success');
    const failed = results.filter(r => r.status !== 'success');

    console.log(`\n✅ Working Models (${working.length}):`);
    working.forEach(r => console.log(`   - ${r.model}`));

    console.log(`\n❌ Failed Models (${failed.length}):`);
    failed.forEach(r => console.log(`   - ${r.model} (${r.status})`));

    if (working.length > 0) {
        console.log(`\n🎯 RECOMMENDED MODEL: ${working[0].model}`);
    } else {
        console.log('\n⚠️  NO WORKING MODELS FOUND - Check your API key or quota');
    }

    console.log('\n═══════════════════════════════════════════════════\n');
}

// Run the tests
runTests().catch(console.error);
