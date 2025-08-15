import { GoogleGenAI, Type } from "@google/genai";
import type { PromptElement } from '../types';
import { PromptCategory } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const groupElementsByCategory = (elements: PromptElement[]) => {
  return elements.reduce((acc, element) => {
    if (!acc[element.category]) {
      acc[element.category] = [];
    }
    acc[element.category].push(element.name);
    return acc;
  }, {} as Record<PromptCategory, string[]>);
};

export const refinePromptWithAI = async (elements: PromptElement[]): Promise<string[]> => {
  const groupedElements = groupElementsByCategory(elements);
  const concepts = Object.entries(groupedElements)
    .map(([category, names]) => `- ${category}: ${names.join(', ')}`)
    .join('\n');

  const systemInstruction = `You are an expert prompt engineer for advanced text-to-image AI models like Stable Diffusion, with a focus on ComfyUI workflows. Your output must be structured, detailed, and creative.`;

  const prompt = `
    Based on the following user-selected concepts, generate two distinct, detailed, and evocative image generation prompts.
    The prompts should be different interpretations or styles based on the same core ideas.
    
    Core Concepts:
    ${concepts}
    
    Ensure your prompts are comma-separated phrases, emphasizing important keywords. Include details about camera angles, lens types, and artistic influences where appropriate.
    Do not use markdown or any other formatting in the output strings.
  `;
  
  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              prompts: {
                type: Type.ARRAY,
                items: {
                  type: Type.STRING
                }
              }
            }
          }
        }
    });

    const responseText = response.text.trim();
    const result = JSON.parse(responseText);

    if (result && Array.isArray(result.prompts) && result.prompts.length > 0) {
      return result.prompts;
    } else {
      throw new Error("AI returned an invalid or empty prompt structure.");
    }
  } catch (error) {
    console.error("Error refining prompt with AI:", error);
    throw new Error("Failed to generate prompts. The AI service may be unavailable or returned an unexpected response.");
  }
};


export const generateImageWithAI = async (prompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateImages({
        model: 'imagen-3.0-generate-002',
        prompt: prompt,
        config: {
          numberOfImages: 1,
          outputMimeType: 'image/jpeg',
          aspectRatio: '1:1',
        },
    });

    if (response.generatedImages && response.generatedImages.length > 0) {
        return response.generatedImages[0].image.imageBytes;
    } else {
        throw new Error("No image was generated.");
    }
  } catch(error) {
     console.error("Error generating image with AI:", error);
     throw new Error("Failed to generate image. The AI service may have encountered an issue or the prompt was rejected.");
  }
};
