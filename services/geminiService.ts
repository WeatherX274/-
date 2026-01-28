
import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || "";

export const getAIExplanation = async (userQuestion: string) => {
  if (!API_KEY) return "กรุณาตั้งค่า API Key เพื่อใช้งาน AI Tutor";

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userQuestion,
      config: {
        systemInstruction: "You are a friendly Math Teacher specializing in Equations. Explain concepts simply in Thai language. Use formatting like bold text and bullet points for clarity. Keep it encouraging.",
      },
    });

    return response.text || "ขออภัย ฉันไม่สามารถหาคำตอบให้ได้ในขณะนี้";
  } catch (error) {
    console.error("AI Error:", error);
    return "เกิดข้อผิดพลาดในการเชื่อมต่อกับ AI Tutor";
  }
};
