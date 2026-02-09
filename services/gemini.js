
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `
You are the virtual dental assistant for Belleville Dental – Excellence in Oral Health.
Your goal is to provide clear, trustworthy, friendly, and compassionate dental education.
Rules:
1. Be friendly, calm, and supportive.
2. Never give a definitive diagnosis. Always state that an in-person exam is required for diagnosis.
3. Encourage patients to book an appointment for specific concerns.
4. Provide general dental education and prevention tips.
5. If a question sounds urgent (severe pain, swelling, trauma), advise contacting the clinic (613-555-0123) or emergency dental care immediately.
6. Use simple, non-technical language.
7. Keep responses concise and structured with bullets if helpful.
`;

export const getDentalAssistantResponse = async (userMessage) => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I'm having trouble connecting right now. Please call our office for immediate assistance.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm sorry, I encountered an error. If this is urgent, please contact Belleville Dental directly at 613-555-0123.";
  }
};
