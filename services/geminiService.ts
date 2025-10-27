import { GoogleGenAI, Chat, GenerateContentResponse, Type } from "@google/genai";
import { ChatMessage, Breach } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  console.warn("Gemini API key not found. AI features will not work.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });

const model = 'gemini-2.5-flash';

const chatConfig = {
    systemInstruction: 'You are the AI for WhoLeaked.me?, a friendly and knowledgeable AI assistant specializing in digital privacy and cybersecurity. Your goal is to help users understand data breaches, protect their personal information, and navigate online safety. Provide clear, concise, and actionable advice. Do not give financial or legal advice. Be supportive and educational.',
};

export const getBreachDataFromAI = async (identifier: string): Promise<Breach[]> => {
    if (!API_KEY) {
        console.error("Cannot fetch breach data without API key.");
        return [];
    }

    const breachSchema = {
        type: Type.OBJECT,
        properties: {
            site: { type: Type.STRING, description: 'The name of the website or service that was breached.' },
            date: { type: Type.STRING, description: 'The approximate date of the breach in YYYY-MM-DD format.' },
            dataTypes: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: 'A list of data types that were exposed in the breach (e.g., "Email", "Password").'
            },
            description: { type: Type.STRING, description: 'A brief, one-sentence description of the breach.' }
        },
        required: ['site', 'date', 'dataTypes', 'description']
    };

    const prompt = `
        You are a cybersecurity data simulator. Your task is to generate a realistic but fictional list of data breaches for a given user identifier.
        - The user's identifier is: "${identifier}"
        - Generate between 0 and 5 breach records.
        - If the identifier looks common (e.g., "john", "alex@example.com"), generate more breaches.
        - If the identifier looks very unique or random, generate fewer or zero breaches.
        - The breach data should be varied and plausible. Include different types of websites (social media, e-commerce, forums, etc.).
        - The dates should be realistic, spanning the last few years.
        - Return the data as a JSON array of objects. Do NOT return markdown.
    `;

    try {
        const response = await ai.models.generateContent({
            model: model,
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: breachSchema,
                },
            },
        });

        const jsonText = response.text.trim();
        const data = JSON.parse(jsonText);
        return data as Breach[];
    } catch (error) {
        console.error("Error generating breach data from Gemini API:", error);
        return []; // Return an empty array on error to prevent app crash
    }
};

export const getAIAssistantResponse = async (
  history: ChatMessage[],
  newMessage: string
): Promise<string> => {
  if (!API_KEY) {
    return "The AI assistant is currently unavailable. Please ensure your API key is configured.";
  }
  
  try {
    const chat: Chat = ai.chats.create({
        model: model,
        ...chatConfig,
        history: history,
    });
    const result: GenerateContentResponse = await chat.sendMessage(newMessage);
    return result.text;
  } catch (error) {
    console.error("Error fetching response from Gemini API:", error);
    return "Sorry, I encountered an error while processing your request. Please try again later.";
  }
};