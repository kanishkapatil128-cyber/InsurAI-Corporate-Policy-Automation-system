import { GoogleGenAI, GenerateContentResponse, Chat } from "@google/genai";

const apiKey = process.env.API_KEY || '';
// Note: In a real production app, ensure the key is present. 
// We initialize the client lazily or inside the function calls to handle potential missing keys gracefully in UI.

let aiClient: GoogleGenAI | null = null;

const getAiClient = () => {
  if (!aiClient) {
    aiClient = new GoogleGenAI({ apiKey });
  }
  return aiClient;
};

export const generateChatResponse = async (
  history: { role: 'user' | 'model'; text: string }[],
  currentMessage: string
): Promise<string> => {
  try {
    const ai = getAiClient();
    const chat: Chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      config: {
        systemInstruction: "You are MediSure's helpful, professional, and empathetic AI insurance assistant. Help users understand health insurance terms, compare plans, and navigate the claim process. Keep answers concise and easy to understand. Do not provide medical advice.",
      },
      history: history.map(h => ({ role: h.role, parts: [{ text: h.text }] })),
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message: currentMessage });
    return result.text || "I'm sorry, I couldn't generate a response at this moment.";
  } catch (error) {
    console.error("Gemini Chat Error:", error);
    return "I'm having trouble connecting to the server. Please try again later.";
  }
};

export const analyzeMedicalDocument = async (base64Image: string, prompt: string): Promise<string> => {
  try {
    const ai = getAiClient();
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'image/jpeg', // Assuming JPEG for simplicity, can be dynamic
              data: base64Image
            }
          },
          { text: prompt }
        ]
      }
    });
    return response.text || "Could not analyze the document.";
  } catch (error) {
    console.error("Gemini Vision Error:", error);
    throw new Error("Failed to analyze the image.");
  }
};