import { GoogleGenAI } from "@google/genai";

// This service is used within the components directly, but keeping a reference implementation here for clarity.

export const initializeGemini = () => {
  if (!process.env.API_KEY) {
    console.error("API Key is missing");
    return null;
  }
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateHelpResponse = async (experimentTitle: string, userQuery: string) => {
    const ai = initializeGemini();
    if (!ai) return "Error: API Key missing.";

    try {
        const model = ai.models.getGenerativeModel({ model: 'gemini-2.5-flash' });
        const prompt = `The user is asking about the experiment "${experimentTitle}". Query: "${userQuery}". Provide a short, educational answer.`;
        const result = await model.generateContent({ contents: [{ role: 'user', parts: [{ text: prompt }] }] });
        return result.response.text();
    } catch (e) {
        console.error(e);
        return "Error communicating with AI service.";
    }
};