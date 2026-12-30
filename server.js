require("dotenv").config();

const express = require("express");
const path = require("path");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.post("/api/chat", async (request, response) => {
  const message = typeof request.body.message === "string" ? request.body.message.trim() : "";
  if (!message) return response.status(400).json({ error: "Please enter a message." });

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return response.status(500).json({ error: "The server is missing GEMINI_API_KEY. Add it to your .env file." });

  try {
    const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const apiResponse = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You are a helpful, concise assistant." }] },
        contents: [{ role: "user", parts: [{ text: message }] }]
      })
    });
    const data = await apiResponse.json();
    if (!apiResponse.ok) return response.status(apiResponse.status).json({ error: data?.error?.message || "The language model request failed." });
    const reply = data?.candidates?.[0]?.content?.parts?.map(part => part.text || "").join("").trim();
    if (!reply) return response.status(502).json({ error: "The language model returned an empty response." });
    return response.json({ reply });
  } catch (error) {
    console.error("Chat request failed:", error);
    return response.status(502).json({ error: "Could not reach Gemini. Check the server logs." });
  }
});

app.listen(port, () => console.log(`Chat app running at http://localhost:${port}`));
