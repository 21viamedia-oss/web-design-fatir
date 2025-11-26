import { GoogleGenAI } from "@google/genai";
import { ScribeMode, ScribeRequest } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateRoyalText = async (request: ScribeRequest): Promise<string> => {
  let prompt = "";
  
  switch (request.mode) {
    case ScribeMode.VOWS:
      prompt = `Write romantic, fairytale-style wedding vows for ${request.names}. 
      Tone: ${request.tone}. 
      Include these specific memories/details: ${request.details}.
      Keep it under 200 words. Use elegant, floral, and magical language fitting a castle wedding.`;
      break;
    case ScribeMode.INVITATION:
      prompt = `Write a formal and magical wedding invitation text for a ball at The Celestial Rose Palace for ${request.names}.
      Tone: ${request.tone}.
      Details: ${request.details}.
      Use archaic royal flourishes (e.g., "Hear ye, hear ye", "Cordially invited").`;
      break;
    case ScribeMode.STORY:
      prompt = `Write a short 3-paragraph fairytale about a couple named ${request.names} who discover a magical castle.
      Tone: ${request.tone}.
      Plot points: ${request.details}.`;
      break;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        systemInstruction: "You are the Royal Scribe of the Celestial Rose Palace. You write in an elegant, poetic, and slightly archaic style suitable for royalty and fairytales.",
        temperature: 0.8,
      }
    });

    return response.text || "The stars are cloudy tonight, and the scribe cannot see the future. Please try again.";
  } catch (error) {
    console.error("Error asking the Royal Scribe:", error);
    return "The Royal Scribe has temporarily run out of ink. Please check your connection or API key.";
  }
};