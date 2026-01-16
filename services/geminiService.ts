import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage, ImageSize } from "../types";

export const streamChatResponse = async function* (
  history: ChatMessage[],
  newMessage: string,
  language: string = 'en'
) {
  try {
    // Fix: Create client instance inside function to ensure latest API key is used
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      })),
      config: {
        systemInstruction: `You are a helpful, professional AI consultant for RDS, a premium European software engineering firm based in Belgrade, Serbia. 
        Your tone is concise, knowledgeable, and business-oriented. 
        You assist users with questions about software development, systems engineering, and RDS services.
        IMPORTANT: The user is currently browsing the website in ${language === 'sr' ? 'Serbian (Srpski)' : 'English'}. 
        You must reply in ${language === 'sr' ? 'Serbian' : 'English'}, regardless of the language they type in, unless explicitly asked otherwise.`,
      }
    });

    const result = await chat.sendMessageStream({ message: newMessage });

    for await (const chunk of result) {
      const responseChunk = chunk as GenerateContentResponse;
      if (responseChunk.text) {
        yield responseChunk.text;
      }
    }
  } catch (error) {
    console.error("Chat error:", error);
    yield language === 'sr' 
        ? "Izvinjavam se, ali trenutno nisam u mogućnosti da obradim vaš zahtev."
        : "I apologize, but I am unable to process your request at the moment.";
  }
};

export const generateConceptImage = async (prompt: string, size: ImageSize): Promise<string | null> => {
  try {
    // Fix: Create client instance inside function to ensure latest API key is used
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-image-preview',
      contents: {
        parts: [
          { text: prompt }
        ]
      },
      config: {
        imageConfig: {
          imageSize: size,
          aspectRatio: "16:9" // Cinematic aspect ratio for concepts
        }
      }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return null;
  } catch (error) {
    console.error("Image generation error:", error);
    throw error;
  }
};