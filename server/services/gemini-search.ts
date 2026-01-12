import { GoogleGenAI } from "@google/genai";
import type { FoodAnalysisResult } from "@shared/schema";

function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API key not configured. Please add GEMINI_API_KEY to your .env file.");
  }
  return new GoogleGenAI(apiKey);
}

export async function searchFoodWithGemini(query: string): Promise<FoodAnalysisResult> {
  try {
    const ai = getGeminiClient();
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });
    
    const prompt = `
You are a nutrition expert. Analyze the food item "${query}" and provide detailed nutritional information.

Return the response in this exact JSON format:
{
  "foods": [
    {
      "name": "food name",
      "quantity": 1,
      "unit": "serving/cup/piece/etc",
      "calories": number,
      "protein": number,
      "carbs": number,
      "fat": number,
      "fiber": number,
      "sugar": number,
      "sodium": number,
      "confidence": 0.9
    }
  ],
  "totalCalories": number,
  "totalProtein": number,
  "totalCarbs": number,
  "totalFat": number,
  "highlights": [
    "Key nutritional benefits and facts about this food"
  ]
}

Rules:
- Use standard serving sizes (1 medium apple, 1 cup cooked rice, 100g chicken breast, etc.)
- Provide accurate nutritional values per serving
- Include 2-3 educational highlights about the food's nutritional benefits
- Set confidence to 0.9 for common foods, 0.7 for less common ones
- All numbers should be realistic and based on standard nutrition databases
- Return only valid JSON, no additional text

Example for "banana":
{
  "foods": [
    {
      "name": "Banana",
      "quantity": 1,
      "unit": "medium",
      "calories": 105,
      "protein": 1.3,
      "carbs": 27,
      "fat": 0.4,
      "fiber": 3.1,
      "sugar": 14,
      "sodium": 1,
      "confidence": 0.9
    }
  ],
  "totalCalories": 105,
  "totalProtein": 1.3,
  "totalCarbs": 27,
  "totalFat": 0.4,
  "highlights": [
    "Rich in potassium which supports heart health and muscle function",
    "High in vitamin B6 for brain development and immune function",
    "Good source of dietary fiber for digestive health"
  ]
}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    console.log("Raw Gemini response:", text);
    
    // Clean up the response to extract JSON
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    if (!jsonMatch) {
      console.error("No valid JSON found in Gemini response");
      throw new Error("No valid JSON found in response");
    }
    
    const jsonData = JSON.parse(jsonMatch[0]);
    
    // Validate the response structure
    if (!jsonData.foods || !Array.isArray(jsonData.foods) || jsonData.foods.length === 0) {
      console.error("Invalid response structure from Gemini:", jsonData);
      throw new Error("Invalid response structure");
    }
    
    return jsonData as FoodAnalysisResult;
    
  } catch (error) {
    console.error("Error searching food with Gemini:", error);
    console.error("Error details:", {
      message: error.message,
      name: error.name,
      stack: error.stack
    });
    
    // Fallback with basic nutritional data
    return {
      foods: [
        {
          name: query,
          quantity: 1,
          unit: "serving",
          calories: 100,
          protein: 2,
          carbs: 20,
          fat: 1,
          fiber: 2,
          sugar: 5,
          sodium: 10,
          confidence: 0.5
        }
      ],
      totalCalories: 100,
      totalProtein: 2,
      totalCarbs: 20,
      totalFat: 1,
      highlights: [
        "Nutritional information estimated - please verify with reliable sources",
        "Values may vary based on preparation method and serving size"
      ]
    };
  }
}