async function testFetch() {
    try {
        console.log("Testing generic fetch to google.com...");
        const response = await fetch("https://www.google.com");
        console.log("Fetch Success! Status:", response.status);
    } catch (error) {
        console.error("Generic Fetch Error:");
        console.error("Message:", error.message);
        console.error("Name:", error.name);
        if (error.stack) console.error("Stack:", error.stack);
    }
}

testFetch();
