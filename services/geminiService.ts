
import { GoogleGenAI } from "@google/genai";

export async function generateValentineMessage(husbandName: string, wifeName: string, theme: string): Promise<string> {
  // Always use process.env.API_KEY directly as a required parameter
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  const prompt = `Write a beautiful, heart-touching Valentine's Day message in Bengali (বাংলা ভাষা) for a wife named ${wifeName} from her husband ${husbandName}. 
  The theme should be ${theme}. The message should be warm, deeply emotional, and sound sincere. 
  Include references to their everlasting bond. Keep it between 100-150 words. Format with paragraphs.
  Ensure the tone is romantic and respectful.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        temperature: 0.8,
        topP: 0.95,
      }
    });
    
    // Access the .text property directly to get the response content
    return response.text || "আমার প্রিয়তমা স্ত্রী, তুমি আমার জীবনের আলো। তোমাকে জানাই ভালোবাসা দিবসের অনেক অনেক শুভেচ্ছা।";
  } catch (error) {
    console.error("Error generating message:", error);
    return "আমার প্রিয়তমা, তোমার সাথে কাটানো প্রতিটি মুহূর্ত আমার কাছে বিশেষ। আমি তোমাকে অনেক ভালোবাসি।";
  }
}
