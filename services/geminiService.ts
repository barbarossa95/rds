import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { ChatMessage, ImageSize } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const streamChatResponse = async function* (
  history: ChatMessage[],
  newMessage: string
) {
  try {
    const chat = ai.chats.create({
      model: 'gemini-3-pro-preview',
      history: history.map(msg => ({
        role: msg.role,
        parts: [{ text: msg.text }],
      })),
      config: {
        systemInstruction: "You are a helpful, professional AI consultant for RDS, a premium European software engineering firm. Your tone is concise, knowledgeable, and business-oriented. You assist users with questions about software development, systems engineering, and RDS services.",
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
    yield "I apologize, but I am unable to process your request at the moment.";
  }
};

export const generateConceptImage = async (prompt: string, size: ImageSize): Promise<string | null> => {
  try {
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