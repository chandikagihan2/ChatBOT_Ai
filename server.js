
const express = require("express");
const dotenv = require("dotenv");
const Groq = require("groq-sdk");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.static(__dirname));

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

app.post("/api/chat", async (req, res) => {

    try {

        const messages = req.body.messages;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                error: "Message is required"
            });
        }

        const response = await groq.chat.completions.create({
            model: "openai/gpt-oss-20b",
            messages: [
                {
                    role: "system",
                    content: "You are a helpful AI assistant. Give clear, well-organized answers using headings, paragraphs, bullet points and Markdown code blocks when appropriate."
                },
                ...messages
            ]
        });

        const answer = response.choices[0].message.content;

        res.json({
            answer: answer
        });

    } catch (error) {

        console.error("Groq API Error:", error.message);

        res.status(500).json({
            error: "Unable to get AI response. Please try again."
        });

    }

});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
