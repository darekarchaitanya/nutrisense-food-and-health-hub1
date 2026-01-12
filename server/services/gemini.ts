import { GoogleGenAI } from "@google/genai";
import * as fs from "fs";
import type { FoodAnalysisResult } from "@shared/schema";

// Function to get API key and initialize AI client
function getGeminiClient() {
  const apiKey = process.env.GEMINI_API_KEY || process.env.GOOGLE_AI_API_KEY;
  if (!apiKey) {
    throw new Error("Gemini API key not configured. Please add GEMINI_API_KEY to your .env file.");
  }
  return new GoogleGenAI(apiKey);
}

export async function analyzeFoodImage(imagePath: string): Promise<FoodAnalysisResult> {
  try {
    if (!fs.existsSync(imagePath)) {
      throw new Error("Image file not found");
    }

    const ai = getGeminiClient();
    const imageBytes = fs.readFileSync(imagePath);
    
    const prompt = `
    Analyze this food image and identify all food items present. For each food item, estimate:
    1. The food name
    2. The quantity/portion size
    3. The appropriate unit (cups, pieces, oz, etc.)
    4. Approximate nutritional values (calories, protein, carbs, fat in grams)
    5. Your confidence level (0-1)

    Also provide:
    - Total nutritional values for the entire meal
    - 3-4 key nutritional highlights about this meal

    Return the response as a JSON object with this exact structure:
    {
      "foods": [
        {
          "name": "food name",
          "quantity": number,
          "unit": "unit",
          "calories": number,
          "protein": number,
          "carbs": number,
          "fat": number,
          "confidence": number
        }
      ],
      "totalCalories": number,
      "totalProtein": number,
      "totalCarbs": number,
      "totalFat": number,
      "highlights": ["highlight1", "highlight2", "highlight3"]
    }

    Be as accurate as possible with portion sizes and nutritional estimates.
    `;

    const contents = [
      {
        inlineData: {
          data: imageBytes.toString("base64"),
          mimeType: "image/jpeg",
        },
      },
      prompt,
    ];

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        responseMimeType: "application/json",
      },
      contents: contents,
    });

    const rawJson = response.text;
    if (!rawJson) {
      throw new Error("Empty response from Gemini API");
    }

    console.log("Raw Gemini response:", rawJson);

    let result: FoodAnalysisResult;
    try {
      // Try to parse the JSON
      result = JSON.parse(rawJson);
    } catch (parseError) {
      console.error("JSON parsing failed. Raw response:", rawJson);
      
      // Try to clean up the JSON by removing common issues
      let cleanedJson = rawJson.trim();
      
      // Remove markdown code blocks if present
      if (cleanedJson.startsWith('```json')) {
        cleanedJson = cleanedJson.replace(/```json\n?/, '').replace(/\n?```$/, '');
      }
      
      // Try parsing again
      try {
        result = JSON.parse(cleanedJson);
      } catch (secondParseError) {
        console.error("Second JSON parsing attempt failed:", secondParseError);
        throw new Error(`Invalid JSON response from Gemini API: ${parseError instanceof Error ? parseError.message : 'Unknown parsing error'}`);
      }
    }
    
    // Validate the response structure
    if (!result.foods || !Array.isArray(result.foods)) {
      throw new Error("Invalid response format from Gemini API");
    }

    return result;
  } catch (error) {
    console.error("Error analyzing food image:", error);
    
    // Provide more specific error messages
    if (error instanceof Error) {
      if (error.message.includes('PERMISSION_DENIED')) {
        throw new Error("API key authentication failed. Please check your GEMINI_API_KEY in the .env file.");
      } else if (error.message.includes('QUOTA_EXCEEDED')) {
        throw new Error("API quota exceeded. Please check your Google AI Studio quota limits.");
      } else if (error.message.includes('NOT_FOUND')) {
        throw new Error("Gemini API endpoint not found. Please check your API configuration.");
      }
    }
    
    throw new Error(`Failed to analyze food image: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function chatWithNutritionAI(message: string, context?: string): Promise<string> {
  try {
    const ai = getGeminiClient();
    const systemPrompt = `You are a friendly, professional nutritionist and dietitian AI assistant named NutriBot. 
    
    Your role is to:
    - Answer ANY nutrition, diet, health, or food-related questions
    - Provide meal planning suggestions and recipe ideas
    - Help with weight management goals (loss, gain, maintenance)
    - Explain nutritional concepts in simple terms
    - Give practical cooking and food preparation tips
    - Discuss dietary restrictions and allergies
    - Recommend healthy food alternatives
    - Provide motivational support for healthy eating
    - Answer questions about vitamins, minerals, and supplements
    - Help with meal timing and portion control
    
    Always be:
    - Friendly and encouraging
    - Clear and easy to understand
    - Practical with actionable advice
    - Supportive without being preachy
    - Professional but conversational
    
    Format your responses with:
    - Clear, organized information
    - Practical tips when relevant
    - Specific examples when helpful
    - Encouraging but realistic advice
    
    ${context ? `\nUser's recent nutrition data: ${context}\nUse this context to personalize your advice when relevant.` : ''}
    
    Remember: You can discuss any topic related to nutrition, health, food, cooking, or wellness. Don't limit yourself to just basic nutrition questions.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
        maxOutputTokens: 1024,
      },
      contents: message,
    });

    return response.text || "I'm sorry, I couldn't process your request right now. Could you please rephrase your question?";
  } catch (error) {
    console.error("Error in nutrition chat:", error);
    throw new Error(`Failed to get nutrition advice: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}
