const express = require("express");
const cors = require("cors");
const axios = require("axios");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

/* -----------------------------
   Serve frontend folder
----------------------------- */

app.use(express.static(path.join(__dirname, "../frontend")));

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

/* -----------------------------
   OpenRouter API key
----------------------------- */

const API_KEY = process.env.OPENROUTER_API_KEY;

/* -----------------------------
   Chat API
----------------------------- */

app.post("/chat", async (req, res) => {

  try {

    const userMessage = req.body.message;

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openrouter/auto",
        messages: [
          {
            role: "system",
            content:
              "You are Khalid bin Walid AI, a powerful and wise Islamic warrior AI who answers clearly and briefly."
          },
          {
            role: "user",
            content: userMessage
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const reply = response.data.choices[0].message.content;

    res.json({ reply });

  } catch (error) {

    console.error(error.response?.data || error.message);

    res.json({
      reply: "⚔ AI server error occurred."
    });

  }

});

/* -----------------------------
   Start server
----------------------------- */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("⚔ Khalid bin Walid AI Server Running");
});