const express = require('express');
const router = express.Router();
const multer = require('multer');
const { getChatResponse, getVisionResponse, analyzeSoilReport } = require('../services/gemini');
const memoryStorage = multer.memoryStorage();
const memoryUpload = multer({ storage: memoryStorage });

// Multer setup for file uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/')
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname)
    }
})
const upload = multer({ storage: storage });

// Health check
router.get('/health', (req, res) => res.json({ status: 'ok', server: 'Karsha AI' }));

// Chatbot route
router.post('/chat', async (req, res) => {
    try {
        const { message, language, history, userApiKey } = req.body;
        const response = await getChatResponse(message, history, language, userApiKey);
        res.json({ response });
    } catch (error) {
        console.error('Chat error:', error);
        res.status(500).json({ error: 'Failed to get chat response' });
    }
});

// Soil test upload route
router.post('/upload', memoryUpload.single('report'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        const { language, userApiKey } = req.body;
        const analysis = await analyzeSoilReport(req.file.buffer, req.file.mimetype, language, userApiKey);
        res.json({ message: 'Analysis complete', analysis });
    } catch (error) {
        console.error('Soil analysis error:', error);
        res.status(500).json({ error: 'Failed to analyze soil report' });
    }
});

// Plant diagnosis route
router.post('/diagnose', memoryUpload.single('image'), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No image uploaded' });
        }
        const { message, language, userApiKey } = req.body;
        const diagnosis = await getVisionResponse(req.file.buffer, req.file.mimetype, message, language, userApiKey);
        res.json({ diagnosis });
    } catch (error) {
        console.error('Diagnosis error:', error);
        res.status(500).json({ error: 'Failed to analyze image' });
    }
});

// Government schemes route
router.get('/schemes', (req, res) => {
    const schemes = [
        {
            id: 1,
            title: "PM-KISAN (Pradhan Mantri Kisan Samman Nidhi)",
            description: "Direct income support of ₹6,000 per year to all landholding farmer families in three equal installments.",
            eligibility: "All landholding farmer families.",
            deadline: "Ongoing",
            link: "https://pmkisan.gov.in/",
            isNew: true
        },
        {
            id: 2,
            title: "Pradhan Mantri Fasal Bima Yojana (PMFBY)",
            description: "Crop insurance scheme that provides financial support to farmers suffering from crop loss due to natural calamities.",
            eligibility: "All farmers (Sharecroppers/Tenant farmers included).",
            deadline: "July 31 (Kharif) / Dec 31 (Rabi)",
            link: "https://pmfby.gov.in/",
            isNew: false
        },
        {
            id: 3,
            title: "Soil Health Card Scheme",
            description: "Provides soil health cards to farmers with nutrient status and fertilizer recommendations.",
            eligibility: "All farmers.",
            deadline: "Every 2 years",
            link: "https://soilhealth.dac.gov.in/",
            isNew: false
        },
        {
            id: 4,
            title: "Kisan Credit Card (KCC)",
            description: "Provides adequate and timely credit support to farmers for their cultivation and other needs.",
            eligibility: "Farmers, Tenant Farmers, Sharecroppers.",
            deadline: "Ongoing",
            link: "https://www.myscheme.gov.in/schemes/kcc",
            isNew: false
        },
        {
            id: 5,
            title: "e-NAM (National Agriculture Market)",
            description: "Pan-India electronic trading portal which networks the existing APMC mandis to create a unified national market for agricultural commodities.",
            eligibility: "Farmers with produce to sell.",
            deadline: "Real-time trading",
            link: "https://www.enam.gov.in/",
            isNew: true
        },
        {
            id: 6,
            title: "Paramparagat Krishi Vikas Yojana (PKVY)",
            description: "Promotes organic farming through cluster approach and provides financial assistance for organic inputs.",
            eligibility: "Groups of farmers (Clusters).",
            deadline: "Project based",
            link: "https://pgsindia-ncof.gov.in/pkvy/index.aspx",
            isNew: false
        },
        {
            id: 7,
            title: "Pradhan Mantri Krishi Sinchayee Yojana (PMKSY)",
            description: "Focuses on extending the coverage of irrigation 'Har Khet ko Pani' and improving water use efficiency 'More crop per drop'.",
            eligibility: "Farmers with cultivable land.",
            deadline: "Ongoing projects",
            link: "https://pmksy.gov.in/",
            isNew: false
        }
    ];
    res.json(schemes);
});

module.exports = router;
