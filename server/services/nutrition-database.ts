import type { FoodAnalysisResult } from "@shared/schema";

// Basic nutrition database for common foods
const nutritionDatabase: Record<string, any> = {
  "apple": {
    name: "Apple",
    quantity: 1,
    unit: "medium",
    calories: 95,
    protein: 0.5,
    carbs: 25,
    fat: 0.3,
    fiber: 4,
    sugar: 19,
    sodium: 2,
    confidence: 0.95
  },
  "banana": {
    name: "Banana",
    quantity: 1,
    unit: "medium",
    calories: 105,
    protein: 1.3,
    carbs: 27,
    fat: 0.4,
    fiber: 3,
    sugar: 14,
    sodium: 1,
    confidence: 0.95
  },
  "chicken breast": {
    name: "Chicken Breast",
    quantity: 100,
    unit: "g",
    calories: 165,
    protein: 31,
    carbs: 0,
    fat: 3.6,
    fiber: 0,
    sugar: 0,
    sodium: 74,
    confidence: 0.95
  },
  "rice": {
    name: "White Rice",
    quantity: 1,
    unit: "cup cooked",
    calories: 205,
    protein: 4.3,
    carbs: 45,
    fat: 0.4,
    fiber: 0.6,
    sugar: 0.1,
    sodium: 2,
    confidence: 0.95
  },
  "broccoli": {
    name: "Broccoli",
    quantity: 1,
    unit: "cup",
    calories: 25,
    protein: 3,
    carbs: 5,
    fat: 0.3,
    fiber: 2.3,
    sugar: 1.5,
    sodium: 33,
    confidence: 0.95
  },
  "salmon": {
    name: "Salmon",
    quantity: 100,
    unit: "g",
    calories: 208,
    protein: 22,
    carbs: 0,
    fat: 12,
    fiber: 0,
    sugar: 0,
    sodium: 73,
    confidence: 0.95
  },
  "eggs": {
    name: "Eggs",
    quantity: 1,
    unit: "large",
    calories: 70,
    protein: 6,
    carbs: 0.6,
    fat: 5,
    fiber: 0,
    sugar: 0.6,
    sodium: 70,
    confidence: 0.95
  },
  "oats": {
    name: "Oats",
    quantity: 1,
    unit: "cup cooked",
    calories: 147,
    protein: 5,
    carbs: 28,
    fat: 2.5,
    fiber: 4,
    sugar: 0.6,
    sodium: 9,
    confidence: 0.95
  },
  "almonds": {
    name: "Almonds",
    quantity: 28,
    unit: "g (1 oz)",
    calories: 164,
    protein: 6,
    carbs: 6,
    fat: 14,
    fiber: 3.5,
    sugar: 1,
    sodium: 1,
    confidence: 0.95
  },
  "greek yogurt": {
    name: "Greek Yogurt",
    quantity: 170,
    unit: "g (1 container)",
    calories: 100,
    protein: 17,
    carbs: 6,
    fat: 0,
    fiber: 0,
    sugar: 4,
    sodium: 65,
    confidence: 0.95
  },
  "avocado": {
    name: "Avocado",
    quantity: 1,
    unit: "medium",
    calories: 234,
    protein: 3,
    carbs: 12,
    fat: 21,
    fiber: 10,
    sugar: 1,
    sodium: 11,
    confidence: 0.95
  },
  "sweet potato": {
    name: "Sweet Potato",
    quantity: 1,
    unit: "medium baked",
    calories: 112,
    protein: 2,
    carbs: 26,
    fat: 0.1,
    fiber: 3.9,
    sugar: 5.4,
    sodium: 7,
    confidence: 0.95
  },
  "spinach": {
    name: "Spinach",
    quantity: 1,
    unit: "cup",
    calories: 7,
    protein: 0.9,
    carbs: 1.1,
    fat: 0.1,
    fiber: 0.7,
    sugar: 0.1,
    sodium: 24,
    confidence: 0.95
  },
  "quinoa": {
    name: "Quinoa",
    quantity: 1,
    unit: "cup cooked",
    calories: 222,
    protein: 8,
    carbs: 39,
    fat: 3.6,
    fiber: 5,
    sugar: 1.6,
    sodium: 13,
    confidence: 0.95
  },
  "tuna": {
    name: "Tuna",
    quantity: 100,
    unit: "g",
    calories: 144,
    protein: 30,
    carbs: 0,
    fat: 1,
    fiber: 0,
    sugar: 0,
    sodium: 47,
    confidence: 0.95
  }
};

// Food highlights database
const foodHighlights: Record<string, string[]> = {
  "apple": [
    "High in fiber and vitamin C for immune support",
    "Contains antioxidants that may reduce chronic disease risk",
    "Low in calories and naturally fat-free"
  ],
  "banana": [
    "Rich in potassium for heart health and muscle function",
    "High in vitamin B6 for brain development",
    "Good source of natural energy from carbohydrates"
  ],
  "chicken breast": [
    "Excellent source of lean protein for muscle building",
    "Low in saturated fat and carbohydrates",
    "Rich in B vitamins for energy metabolism"
  ],
  "rice": [
    "Good source of energy from complex carbohydrates",
    "Gluten-free grain suitable for most diets",
    "Low in fat and sodium"
  ],
  "broccoli": [
    "High in vitamin C and vitamin K",
    "Contains folate and fiber for digestive health",
    "Rich in antioxidants and anti-inflammatory compounds"
  ],
  "salmon": [
    "Excellent source of omega-3 fatty acids for heart health",
    "High-quality protein with all essential amino acids",
    "Rich in vitamin D and B vitamins"
  ],
  "eggs": [
    "Complete protein source with all essential amino acids",
    "Rich in choline for brain health",
    "Contains healthy fats and vitamin D"
  ],
  "oats": [
    "High in soluble fiber for heart health",
    "Provides sustained energy from complex carbs",
    "Contains beta-glucan which may help lower cholesterol"
  ],
  "almonds": [
    "Rich in healthy monounsaturated fats",
    "High in vitamin E and magnesium",
    "Good source of plant-based protein"
  ],
  "greek yogurt": [
    "High in protein and probiotics for digestive health",
    "Rich in calcium for bone health",
    "Lower in sugar than regular yogurt"
  ]
};

export function searchNutritionDatabase(query: string): FoodAnalysisResult {
  const searchTerm = query.toLowerCase().trim();
  
  // Look for exact matches first
  let food = nutritionDatabase[searchTerm];
  
  // If no exact match, look for partial matches
  if (!food) {
    const partialMatch = Object.keys(nutritionDatabase).find(key => 
      key.includes(searchTerm) || searchTerm.includes(key)
    );
    if (partialMatch) {
      food = nutritionDatabase[partialMatch];
    }
  }
  
  // If still no match, provide generic estimates
  if (!food) {
    food = {
      name: query,
      quantity: 1,
      unit: "serving",
      calories: 150,
      protein: 5,
      carbs: 20,
      fat: 3,
      fiber: 2,
      sugar: 5,
      sodium: 100,
      confidence: 0.6
    };
  }
  
  // Get highlights
  const highlights = foodHighlights[searchTerm] || [
    "Nutritional values are estimated based on general food composition",
    "Consider consulting nutrition labels for accurate information",
    "Part of a balanced diet when consumed in appropriate portions"
  ];
  
  return {
    foods: [food],
    totalCalories: food.calories,
    totalProtein: food.protein,
    totalCarbs: food.carbs,
    totalFat: food.fat,
    highlights: highlights
  };
}