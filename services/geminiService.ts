import { GoogleGenAI, Modality } from "@google/genai";
import type { LogoRequest } from '../types';

const generateLogoPrompt = (request: LogoRequest): string => {
  return `
    Create a modern, professional **TYPOGRAPHIC game logo** for a game titled "${request.gameName}". The logo must be a "logotype" or "wordmark", meaning it should be composed entirely of creatively styled text.

    **Game Details for Font & Style Inspiration:**
    *   **Game Name:** ${request.gameName}
    *   **Genre:** ${request.genre}
    *   **Atmosphere:** ${request.atmosphere}
    *   **Dimension:** ${request.dimension}
    *   **Desired Stylization Level:** ${request.stylization}
    *   **Key Design Elements/Keywords:** ${request.designElements || 'None specified'}

    Use these details to heavily influence the font choice, text styling, and overall design. For example, a '3D' game might have a logo with more depth, while a 'Minimalist' stylization should have clean lines. An 'Ornate' style for a fantasy RPG could have intricate, flowing letterforms.

    **CRITICAL REQUIREMENTS:**
    1.  **TEXT-ONLY LOGO:** The logo must be purely typographic. DO NOT include any icons, symbols, characters, illustrations, or any pictorial elements. The creativity must be shown through the manipulation of the text itself.
    2.  **SOLID WHITE BACKGROUND:** The logo MUST be on a completely solid, plain white background (#FFFFFF). This is for easy background removal.
    3.  **VECTOR ART STYLE:** Use a clean style that looks like vector art. Avoid realistic or painterly styles.
    4.  **FOCUSED OUTPUT:** The entire image output should focus only on the logo. Do not add any extra text or decorations outside the logo.
    5.  **READABLE & ICONIC:** Despite the creative styling, the game name should be legible. The final logo should be iconic and easily recognizable.
    `;
};

export const generateLogos = async (request: LogoRequest): Promise<string[]> => {
  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
    const prompt = generateLogoPrompt(request);

    const generationPromises = Array(10).fill(0).map(() => 
      ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: {
          parts: [{ text: prompt }],
        },
        config: {
          responseModalities: [Modality.IMAGE],
        },
      })
    );

    const responses = await Promise.all(generationPromises);

    const imageUrls = responses.map(response => {
      for (const part of response.candidates?.[0]?.content?.parts ?? []) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          return `data:image/png;base64,${base64ImageBytes}`;
        }
      }
      return null;
    }).filter((url): url is string => url !== null);

    if (imageUrls.length === 0) {
      throw new Error("The AI did not return any images. Please try refining your inputs.");
    }

    return imageUrls;

  } catch (error) {
    console.error("Error generating logos:", error);
    if (error instanceof Error) {
        throw new Error(`Failed to generate logos: ${error.message}`);
    }
    throw new Error("An unknown error occurred while generating logos.");
  }
};