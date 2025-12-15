import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { PERSONAL_DETAILS, PROJECTS, SKILLS, EDUCATION, ACHIEVEMENTS } from '../constants';

const apiKey = process.env.API_KEY || ''; // In a real app, ensure this is set securely
const ai = new GoogleGenAI({ apiKey });

const SYSTEM_INSTRUCTION = `
You are an AI assistant for the portfolio website of Matheesha Talagune.
Your role is to answer questions about Matheesha based STRICTLY on the following data.
Be professional, concise, and friendly. Speak in the first person representing Matheesha or as a helpful assistant.

Data:
Name: ${PERSONAL_DETAILS.name}
Role: ${PERSONAL_DETAILS.role}
Summary: ${PERSONAL_DETAILS.summary}
Contact: ${PERSONAL_DETAILS.email}, ${PERSONAL_DETAILS.phone}
Skills: ${JSON.stringify(SKILLS)}
Education: ${JSON.stringify(EDUCATION)}
Projects: ${JSON.stringify(PROJECTS)}
Achievements: ${JSON.stringify(ACHIEVEMENTS)}

If asked about something not in this data, politely say you don't have that information.
Keep answers under 50 words unless asked for details.
`;

export const sendMessageToGemini = async (message: string): Promise<string> => {
  if (!apiKey) {
    return "I'm sorry, my AI brain is missing an API Key. Please configure it to chat with me!";
  }

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: message,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      }
    });
    
    return response.text || "I didn't catch that. Could you rephrase?";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting to the server right now. Please try again later.";
  }
};