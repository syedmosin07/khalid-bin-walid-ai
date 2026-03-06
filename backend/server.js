const express = require("express");
const cors = require("cors");
const axios = require("axios");
const multer = require("multer");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const upload = multer({ dest: "uploads/" });

const API_KEY = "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";

app.get("/", (req, res) => {
  res.send("⚔ Khalid bin Walid AI Server Running");
});

app.post("/chat", async (req, res) => {

  const userMessage = req.body.message;

  try {

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openrouter/auto",
        messages: [
          {
            role: "system",
            content:
              "You are Khalid bin Walid AI, a disciplined and precise coding assistant. Always give short, clear answers. If the user asks for a specific number of lines (example: 3 lines), strictly follow that limit. Avoid long explanations unless the user asks for explanation. Prefer concise code or direct answers."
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

    console.log(error.response?.data || error.message);

    res.json({ reply: "AI error occurred." });

  }

});

app.post("/upload", upload.single("file"), async (req, res) => {

  const code = fs.readFileSync(req.file.path, "utf8");

  try {

    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openrouter/auto",
        messages: [
          {
            role: "system",
            content: "Analyze this code and explain it."
          },
          {
            role: "user",
            content: code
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

  } catch {

    res.json({ reply: "Error analyzing file." });

  }

});

app.post("/image", async (req, res) => {

  const prompt = req.body.prompt;

  try {

    const response = await axios.post(
      "https://openrouter.ai/api/v1/images/generations",
      {
        model: "stabilityai/sdxl",
        prompt: prompt,
        size: "1024x1024"
      },
      {
        headers: {
          Authorization: `Bearer ${API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const imageUrl = response.data.data[0].url;

    res.json({ image: imageUrl });

  } catch {

    res.json({ error: "Image generation failed" });

  }

});

app.listen(3000, () => {
  console.log("⚔ Khalid bin Walid AI server running on port 3000");
});