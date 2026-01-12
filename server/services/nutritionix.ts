import type { FoodAnalysisResult } from "@shared/schema";

const NUTRITIONIX_APP_ID = process.env.NUTRITIONIX_APP_ID || "";
const NUTRITIONIX_API_KEY = process.env.NUTRITIONIX_API_KEY || "";
const NUTRITIONIX_BASE_URL = "https://trackapi.nutritionix.com/v2";

interface NutritionixFood {
  food_name: string;
  brand_name?: string;
  serving_qty: number;
  serving_unit: string;
  nf_calories: number;
  nf_protein: number;
  nf_total_carbohydrate: number;
  nf_total_fat: number;
  full_nutrients: Array<{
    attr_id: number;
    value: number;
  }>;
}

interface NutritionixResponse {
  foods: NutritionixFood[];
}

export async function getNutritionDataFromText(query: string): Promise<FoodAnalysisResult> {
  try {
    const response = await fetch(`${NUTRITIONIX_BASE_URL}/natural/nutrients`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-app-id": NUTRITIONIX_APP_ID,
        "x-app-key": NUTRITIONIX_API_KEY,
      },
      body: JSON.stringify({
        query: query,
        timezone: "US/Eastern",
      }),
    });

    if (!response.ok) {
      throw new Error(`Nutritionix API error: ${response.status} ${response.statusText}`);
    }

    const data: NutritionixResponse = await response.json();
    
    if (!data.foods || data.foods.length === 0) {
      throw new Error("No nutrition data found for the query");
    }

    const foods = data.foods.map(food => ({
      name: food.food_name,
      quantity: food.serving_qty,
      unit: food.serving_unit,
      calories: Math.round(food.nf_calories),
      protein: Math.round(food.nf_protein * 10) / 10,
      carbs: Math.round(food.nf_total_carbohydrate * 10) / 10,
      fat: Math.round(food.nf_total_fat * 10) / 10,
      confidence: 0.9, // Nutritionix data is highly accurate
    }));

    const totalCalories = foods.reduce((sum, food) => sum + food.calories, 0);
    const totalProtein = foods.reduce((sum, food) => sum + food.protein, 0);
    const totalCarbs = foods.reduce((sum, food) => sum + food.carbs, 0);
    const totalFat = foods.reduce((sum, food) => sum + food.fat, 0);

    // Generate highlights based on nutritional content
    const highlights = generateNutritionHighlights(foods, totalCalories, totalProtein, totalCarbs, totalFat);

    return {
      foods,
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
      highlights,
    };
  } catch (error) {
    console.error("Error getting nutrition data:", error);
    throw new Error(`Failed to get nutrition data: ${error instanceof Error ? error.message : 'Unknown error'}`);
  }
}

export async function searchFoodItems(query: string, limit = 10): Promise<Array<{ name: string; brand?: string }>> {
  try {
    const response = await fetch(`${NUTRITIONIX_BASE_URL}/search/instant`, {
      method: "GET",
      headers: {
        "x-app-id": NUTRITIONIX_APP_ID,
        "x-app-key": NUTRITIONIX_API_KEY,
      },
    });

    if (!response.ok) {
      throw new Error(`Nutritionix search error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    const results = [];

    // Add common foods
    if (data.common) {
      results.push(...data.common.slice(0, Math.floor(limit / 2)).map((item: any) => ({
        name: item.food_name,
      })));
    }

    // Add branded foods
    if (data.branded) {
      results.push(...data.branded.slice(0, Math.floor(limit / 2)).map((item: any) => ({
        name: item.food_name,
        brand: item.brand_name,
      })));
    }

    return results.slice(0, limit);
  } catch (error) {
    console.error("Error searching food items:", error);
    return [];
  }
}

function generateNutritionHighlights(
  foods: Array<{ name: string; calories: number; protein: number; carbs: number; fat: number }>,
  totalCalories: number,
  totalProtein: number,
  totalCarbs: number,
  totalFat: number
): string[] {
  const highlights = [];

  // Protein analysis
  if (totalProtein > 25) {
    highlights.push("High in protein - great for muscle building");
  } else if (totalProtein > 15) {
    highlights.push("Good protein content");
  }

  // Calorie analysis
  if (totalCalories < 300) {
    highlights.push("Low calorie meal option");
  } else if (totalCalories > 600) {
    highlights.push("High calorie meal - great for active individuals");
  }

  // Carb analysis
  if (totalCarbs < 20) {
    highlights.push("Low carb meal");
  } else if (totalCarbs > 50) {
    highlights.push("High in carbohydrates - good for energy");
  }

  // Fat analysis
  if (totalFat < 10) {
    highlights.push("Low fat content");
  } else if (totalFat > 25) {
    highlights.push("High in healthy fats");
  }

  // Specific food highlights
  const hasVegetables = foods.some(food => 
    food.name.toLowerCase().includes('vegetable') || 
    food.name.toLowerCase().includes('salad') ||
    food.name.toLowerCase().includes('broccoli') ||
    food.name.toLowerCase().includes('spinach')
  );

  if (hasVegetables) {
    highlights.push("Rich in vitamins and minerals from vegetables");
  }

  return highlights.slice(0, 4);
}
