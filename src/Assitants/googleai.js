import { GoogleGenerativeAI } from "@google/generative-ai";

export class Assistant {
  constructor(model = "gemini-1.5-flash") {
    const key = import.meta.env.VITE_GEMINI_AI_API_KEY;
    if (!key) throw new Error("Missing Gemini API key in .env");
    this.model = new GoogleGenerativeAI(key).getGenerativeModel({ model });
  }

  async chat(content, history = []) {
    try {
      const chat = this.model.startChat({
        history: history.map(m => ({
          role: m.role === "user" ? "user" : "model",
          parts: [{ text: m.content }]
        }))
      });
      return (await chat.sendMessage(content)).response.text();
    } catch (e) {
      console.error("Gemini API Error:", e);
      return "Error: Failed to get a response.";
    }
  }
}
