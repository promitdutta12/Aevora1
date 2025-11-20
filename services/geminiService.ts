import { GoogleGenAI, Modality } from "@google/genai";
import { UploadedImage } from "../types";

export const generateTimeTravelEmbrace = async (
  childPhoto: UploadedImage,
  adultPhoto: UploadedImage
): Promise<string> => {
  // API Key injection (Environment variable assumed)
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please check your environment configuration.");
  }

  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
    You are a world-class expert in photorealistic digital compositing and portrait photography.
    
    INPUTS:
    - Image 1 (Child): A photo of a specific person as a child.
    - Image 2 (Adult): A photo of the same specific person as an adult.
    
    TASK: 
    Generate a single, cohesive, hyper-realistic photograph where the Adult (from Image 2) is hugging the Child (from Image 1).
    
    CRITICAL IDENTITY RULES (HIGHEST PRIORITY):
    1. EXACT LIKENESS: The face of the child in the generated image MUST be identical to the child in Image 1. The face of the adult in the generated image MUST be identical to the adult in Image 2.
    2. FACIAL FEATURES: Strictly preserve the eye shape, nose, mouth, and unique facial structure of both individuals. Do not genericize them or make them look like "average" people. They must look exactly like the provided subjects.
    3. CONSISTENCY: It must be obvious that these are the exact same individuals provided in the uploads.
    
    VISUAL STYLE GUIDELINES:
    1. PHOTOREALISM IS MANDATORY: The output must be distinguishable from a real 4K photograph. Focus on realistic skin texture, pores, hair strands, and natural lighting. ABSOLUTELY NO cartoon, 3D render, or painting styles.
    2. BACKGROUND: The background must be a smooth, pure white studio backdrop (Infinity curve). It should feel clean, ethereal, and high-end.
    3. LIGHTING: Use soft, high-key studio lighting. Shadows must be consistent on both subjects to ground them in the same physical space.
    4. POSE: The hug should be tender, emotional, and physically plausible. The adult should be interacting with the child naturally (e.g., kneeling, stooping, or holding them up).
    
    The final image should be a seamless, emotional reunion that looks completely real.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: prompt,
          },
          {
            inlineData: {
              data: childPhoto.base64Data,
              mimeType: childPhoto.mimeType,
            },
          },
          {
            inlineData: {
              data: adultPhoto.base64Data,
              mimeType: adultPhoto.mimeType,
            },
          },
        ],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    const candidates = response.candidates;
    if (!candidates || candidates.length === 0) {
      throw new Error("No image generated.");
    }

    const parts = candidates[0].content.parts;
    let base64Image = "";

    for (const part of parts) {
      if (part.inlineData && part.inlineData.data) {
        base64Image = part.inlineData.data;
        break;
      }
    }

    if (!base64Image) {
      throw new Error("Model response did not contain image data.");
    }

    return `data:image/png;base64,${base64Image}`;
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    throw new Error(error.message || "Failed to generate image.");
  }
};