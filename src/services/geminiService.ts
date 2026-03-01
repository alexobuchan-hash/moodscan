import { GoogleGenAI } from "@google/genai";
import { Mood } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function analyzeMoodFromImage(base64Image: string): Promise<Mood> {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: "image/jpeg",
              data: base64Image,
            },
          },
          {
            text: "Analyze the facial expression and overall vibe of the person in this image. Based on your analysis, categorize their mood into exactly one of these categories: 'Reflective', 'Happy', 'Calm', 'Cozy', 'Energetic'. Return only the category name.",
          },
        ],
      },
    });

    const mood = response.text?.trim() as Mood;
    const validMoods: Mood[] = ['Reflective', 'Happy', 'Calm', 'Cozy', 'Energetic'];
    
    if (validMoods.includes(mood)) {
      return mood;
    }
    
    return 'Reflective'; // Default fallback
  } catch (error) {
    console.error("Error analyzing mood:", error);
    return 'Reflective'; // Default fallback
  }
}
