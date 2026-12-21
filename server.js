
import express from "express";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json({ limit: "20kb" }));
app.use(express.static("public"));

const apiKey = process.env.GEMINI_API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

app.post("/api/chat", async (req, res) => {
  try {
    if (!ai) {
      return res.status(503).json({
        error: "Yapay zeka bağlantısı henüz kurulmadı."
      });
    }

    const message = req.body.message;

    if (typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Lütfen bir mesaj yaz."
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: message.trim()
    });

    res.json({
      reply: response.text || "Yanıt oluşturulamadı."
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      error: "Bir hata oluştu. Tekrar dene."
    });
  }
});

app.listen(PORT, () => {
  console.log(`ATOMX AI çalışıyor: ${PORT}`);
});
