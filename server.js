const express = require('express');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const app = express();
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || 'AQ.Ab8RN6KmVF_jT0LvO6stimupKeMbCggYieQaz4j5aRdzWdUiig');

app.get('/api/ai-pro', async (req, res) => {
    try {
        const text = req.query.text;
        if (!text) {
            return res.json({
                status: false,
                error: '⚠️ خاصك دير text= فـ الرابط',
                example: '/api/ai-pro?text=سلام',
                developer: '𝑁𝐼𝐾𝐴 𝐷𝐸𝑉 🌥️⃝⃕𝆺𝅥𝆹𝅥',
                country: '🇲🇦 المغرب'
            });
        }

        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
        const result = await model.generateContent(text);
        
        res.json({
            status: true,
            result: result.response.text(),
            developer: '𝑁𝐼𝐾𝐴 𝐷𝐸𝑉 🌥️⃝⃕𝆺𝅥𝆹𝅥',
            country: '🇲🇦 المغرب',
            api: '𝑁𝐼𝐾𝐴 AI'
        });
    } catch (e) {
        res.json({
            status: false,
            error: e.message,
            developer: '𝑁𝐼𝐾𝐴 𝐷𝐸𝑉 🌥️⃝⃕𝆺𝅥𝆹𝅥'
        });
    }
});

module.exports = app;