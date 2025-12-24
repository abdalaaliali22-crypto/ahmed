
import { GoogleGenAI, Type } from "@google/genai";
import { SkinAnalysisResult, IngredientReport } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const analyzeSkin = async (base64Image: string): Promise<SkinAnalysisResult> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: [
      {
        parts: [
          { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
          { 
            text: `Act as a senior clinical dermatologist and biometric AI system. 
            Perform a TRUTHFUL, HONEST diagnostic scan of the provided skin image. 
            Do NOT provide generic or randomized results. 
            
            1. Analyze specific facial landmarks, texture patterns, and visible conditions (redness, pores, dehydration, acne, etc.).
            2. Determine the skin type (Oily, Dry, Combination, Sensitive) based on visual evidence.
            3. FOR RECOMMENDATIONS: You MUST suggest 3 ACTUAL, REAL-WORLD products available in the market (e.g., brands like CeraVe, The Ordinary, La Roche-Posay, SkinCeuticals). 
            4. Each product MUST have:
               - Brand name and Product name.
               - A realistic MSRP price.
               - A "Match Percentage" calculated based on how its active ingredients address the DETECTED skin condition.
               - A high-quality Unsplash image URL related to skincare or the specific product type.
            
            Return the analysis as a strict JSON object.`
          }
        ]
      }
    ],
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          skinType: { type: Type.STRING },
          concerns: { type: Type.ARRAY, items: { type: Type.STRING } },
          hydrationLevel: { type: Type.NUMBER },
          clarityScore: { type: Type.NUMBER },
          textureScore: { type: Type.NUMBER },
          summary: { type: Type.STRING },
          recommendations: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                category: { type: Type.STRING },
                action: { type: Type.STRING },
                product: {
                  type: Type.OBJECT,
                  properties: {
                    brand: { type: Type.STRING },
                    name: { type: Type.STRING },
                    imageUrl: { type: Type.STRING },
                    price: { type: Type.STRING },
                    matchPercentage: { type: Type.STRING }
                  },
                  required: ["brand", "name", "imageUrl", "price", "matchPercentage"]
                }
              },
              required: ["category", "action", "product"]
            }
          }
        },
        required: ["skinType", "concerns", "hydrationLevel", "clarityScore", "textureScore", "summary", "recommendations"]
      }
    }
  });

  return JSON.parse(response.text) as SkinAnalysisResult;
};

export const analyzeIngredients = async (ingredientsText: string): Promise<IngredientReport> => {
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Analyze these skincare ingredients: "${ingredientsText}". Identify safety hazards, efficacy for common skin goals, and specific irritants. Return the response strictly as JSON.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          safetyRating: { type: Type.NUMBER },
          efficacyRating: { type: Type.NUMBER },
          keyIngredients: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                benefit: { type: Type.STRING },
                hazardLevel: { type: Type.STRING, enum: ['low', 'medium', 'high'] }
              },
              required: ["name", "benefit", "hazardLevel"]
            }
          },
          irritants: { type: Type.ARRAY, items: { type: Type.STRING } },
          summary: { type: Type.STRING }
        },
        required: ["safetyRating", "efficacyRating", "keyIngredients", "irritants", "summary"]
      }
    }
  });

  return JSON.parse(response.text) as IngredientReport;
};
