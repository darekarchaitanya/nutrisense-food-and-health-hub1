import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { analyzeFoodImage, chatWithNutritionAI } from "./services/gemini";
import { getNutritionDataFromText, searchFoodItems } from "./services/nutritionix";
import { searchFoodWithGemini } from "./services/gemini-search";
import { searchNutritionDatabase } from "./services/nutrition-database";
import { insertMealSchema, insertChatMessageSchema, insertNutritionGoalsSchema, insertUserProfileSchema } from "@shared/schema";
import multer from "multer";
import path from "path";
import fs from "fs";

interface MulterRequest extends Request {
  file?: Express.Multer.File;
}

const upload = multer({ 
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      const uploadDir = path.join(process.cwd(), "uploads");
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
      const uniqueName = Date.now() + '-' + Math.round(Math.random() * 1E9);
      const ext = path.extname(file.originalname);
      cb(null, uniqueName + ext);
    }
  }),
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req: any, file: Express.Multer.File, cb: multer.FileFilterCallback) => {
    const allowedMimes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (allowedMimes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG and PNG are allowed.'));
    }
  }
});

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Upload and analyze food image
  app.post("/api/meals/analyze", upload.single("image"), async (req: MulterRequest, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No image file provided" });
      }

      const imagePath = req.file.path;
      const fileName = req.file.filename;
      const userId = req.body.userId || "default_user";

      console.log(`Image uploaded: ${fileName} at path: ${imagePath}`);

      try {
        // Analyze image with Gemini
        const analysisResult = await analyzeFoodImage(imagePath);
        
        // Create meal record
        const meal = await storage.createMeal({
          userId,
          imagePath: fileName, // Store filename instead of full path
          analysisResult,
          totalCalories: analysisResult.totalCalories,
          totalProtein: analysisResult.totalProtein,
          totalCarbs: analysisResult.totalCarbs,
          totalFat: analysisResult.totalFat,
          confidence: analysisResult.foods.reduce((sum, food) => sum + food.confidence, 0) / analysisResult.foods.length,
        });

        // Create individual food items
        for (const food of analysisResult.foods) {
          await storage.createFoodItem({
            mealId: meal.id,
            name: food.name,
            quantity: food.quantity,
            unit: food.unit,
            calories: food.calories,
            protein: food.protein,
            carbs: food.carbs,
            fat: food.fat,
          });
        }

        res.json({ meal, analysisResult });
      } catch (error) {
        console.error("Analysis error:", error);
        res.status(500).json({ message: "Failed to analyze image" });
      }
    } catch (error) {
      console.error("Upload error:", error);
      res.status(500).json({ message: "Failed to process image upload" });
    }
  });

  // Get user meals
  app.get("/api/meals", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const limit = parseInt(req.query.limit as string) || 10;
      
      const meals = await storage.getMealsByUserId(userId, limit);
      res.json(meals);
    } catch (error) {
      console.error("Error fetching meals:", error);
      res.status(500).json({ message: "Failed to fetch meals" });
    }
  });

  // Get meal details with food items
  app.get("/api/meals/:id", async (req, res) => {
    try {
      const mealId = parseInt(req.params.id);
      const meal = await storage.getMeal(mealId);
      
      if (!meal) {
        return res.status(404).json({ message: "Meal not found" });
      }

      const foodItems = await storage.getFoodItemsByMealId(mealId);
      res.json({ meal, foodItems });
    } catch (error) {
      console.error("Error fetching meal details:", error);
      res.status(500).json({ message: "Failed to fetch meal details" });
    }
  });

  // Get daily nutrition summary
  app.get("/api/nutrition/daily", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const date = req.query.date as string || new Date().toISOString().split('T')[0];
      
      const summary = await storage.getDailyNutritionSummary(userId, date);
      res.json(summary);
    } catch (error) {
      console.error("Error fetching daily nutrition:", error);
      res.status(500).json({ message: "Failed to fetch daily nutrition summary" });
    }
  });

  // Get weekly nutrition summary
  app.get("/api/nutrition/weekly", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const startDate = req.query.startDate as string;
      
      if (!startDate) {
        return res.status(400).json({ message: "Start date is required" });
      }
      
      const summary = await storage.getWeeklyNutritionSummary(userId, startDate);
      res.json(summary);
    } catch (error) {
      console.error("Error fetching weekly nutrition:", error);
      res.status(500).json({ message: "Failed to fetch weekly nutrition summary" });
    }
  });

  // Get monthly nutrition summary
  app.get("/api/nutrition/monthly", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const year = parseInt(req.query.year as string);
      const month = parseInt(req.query.month as string);
      
      if (!year || !month) {
        return res.status(400).json({ message: "Year and month are required" });
      }
      
      const summary = await storage.getMonthlyNutritionSummary(userId, year, month);
      res.json(summary);
    } catch (error) {
      console.error("Error fetching monthly nutrition:", error);
      res.status(500).json({ message: "Failed to fetch monthly nutrition summary" });
    }
  });

  // Get meals by date range
  app.get("/api/meals/range", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const startDate = req.query.startDate as string;
      const endDate = req.query.endDate as string;
      
      if (!startDate || !endDate) {
        return res.status(400).json({ message: "Start date and end date are required" });
      }
      
      const meals = await storage.getMealsByDateRange(userId, startDate, endDate);
      res.json(meals);
    } catch (error) {
      console.error("Error fetching meals by date range:", error);
      res.status(500).json({ message: "Failed to fetch meals by date range" });
    }
  });

  // Update nutrition goals
  app.put("/api/nutrition/goals", async (req, res) => {
    try {
      const validatedGoals = insertNutritionGoalsSchema.parse(req.body);
      const goals = await storage.createOrUpdateNutritionGoals(validatedGoals);
      res.json(goals);
    } catch (error) {
      console.error("Error updating nutrition goals:", error);
      res.status(500).json({ message: "Failed to update nutrition goals" });
    }
  });

  // Get user profile
  app.get("/api/profile", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const profile = await storage.getUserProfile(userId);
      
      if (!profile) {
        return res.status(404).json({ message: "Profile not found" });
      }
      
      res.json(profile);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  // Update user profile
  app.put("/api/profile", async (req, res) => {
    try {
      const validatedProfile = insertUserProfileSchema.parse(req.body);
      const profile = await storage.createOrUpdateUserProfile(validatedProfile);
      res.json(profile);
    } catch (error) {
      console.error("Error updating profile:", error);
      res.status(500).json({ message: "Failed to update profile" });
    }
  });

  // Search food items using Gemini AI
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      
      if (!query) {
        return res.status(400).json({ message: "Query parameter is required" });
      }

      // Use nutrition database for reliable food search
      const result = searchNutritionDatabase(query);
      res.json(result);
    } catch (error) {
      console.error("Error searching food:", error);
      res.status(500).json({ message: "Failed to search food items" });
    }
  });

  // Add food from search
  app.post("/api/meals/add-food", async (req, res) => {
    try {
      const { food, userId = "default_user" } = req.body;
      
      if (!food) {
        return res.status(400).json({ message: "Food data is required" });
      }

      // Create meal from searched food
      const mealData = {
        userId,
        imagePath: null,
        analysisResult: {
          foods: [food],
          totalCalories: food.calories,
          totalProtein: food.protein,
          totalCarbs: food.carbs,
          totalFat: food.fat,
          highlights: [`Added ${food.name} (${food.quantity} ${food.unit})`]
        },
        totalCalories: food.calories,
        totalProtein: food.protein,
        totalCarbs: food.carbs,
        totalFat: food.fat,
        confidence: food.confidence || 0.9
      };

      const validatedMeal = insertMealSchema.parse(mealData);
      const meal = await storage.createMeal(validatedMeal);

      // Create food item
      const foodItemData = {
        mealId: meal.id,
        name: food.name,
        quantity: food.quantity,
        unit: food.unit,
        calories: food.calories,
        protein: food.protein,
        carbs: food.carbs,
        fat: food.fat,
      };

      const validatedFoodItem = insertFoodItemSchema.parse(foodItemData);
      const foodItem = await storage.createFoodItem(validatedFoodItem);

      res.json({ meal, foodItem });
    } catch (error) {
      console.error("Error adding food:", error);
      res.status(500).json({ message: "Failed to add food to log" });
    }
  });

  // Chat with nutrition AI
  app.post("/api/chat", async (req, res) => {
    try {
      const { message, userId = "default_user" } = req.body;
      
      if (!message) {
        return res.status(400).json({ message: "Message is required" });
      }

      // Get recent meals for context
      const recentMeals = await storage.getMealsByUserId(userId, 5);
      const context = recentMeals.length > 0 
        ? `Recent meals: ${recentMeals.map(meal => 
            `${meal.totalCalories} calories, ${meal.totalProtein}g protein`
          ).join('; ')}`
        : undefined;

      const response = await chatWithNutritionAI(message, context);
      
      // Save chat message
      await storage.createChatMessage({
        userId,
        message,
        response,
      });

      res.json({ response });
    } catch (error) {
      console.error("Error in chat:", error);
      res.status(500).json({ message: "Failed to get AI response" });
    }
  });

  // Get chat history
  app.get("/api/chat", async (req, res) => {
    try {
      const userId = req.query.userId as string || "default_user";
      const limit = parseInt(req.query.limit as string) || 20;
      
      const messages = await storage.getChatMessagesByUserId(userId, limit);
      res.json(messages);
    } catch (error) {
      console.error("Error fetching chat history:", error);
      res.status(500).json({ message: "Failed to fetch chat history" });
    }
  });

  // Search food items (using Nutritionix)
  app.get("/api/foods/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      const limit = parseInt(req.query.limit as string) || 10;
      
      if (!query) {
        return res.status(400).json({ message: "Query parameter is required" });
      }

      const results = await searchFoodItems(query, limit);
      res.json(results);
    } catch (error) {
      console.error("Error searching foods:", error);
      res.status(500).json({ message: "Failed to search foods" });
    }
  });

  // Get nutrition data from text query
  app.post("/api/nutrition/text", async (req, res) => {
    try {
      const { query } = req.body;
      
      if (!query) {
        return res.status(400).json({ message: "Query is required" });
      }

      const nutritionData = await getNutritionDataFromText(query);
      res.json(nutritionData);
    } catch (error) {
      console.error("Error getting nutrition data:", error);
      res.status(500).json({ message: "Failed to get nutrition data" });
    }
  });

  // Serve uploaded images
  app.get("/api/images/:filename", (req, res) => {
    try {
      const filename = req.params.filename;
      const imagePath = path.join(process.cwd(), "uploads", filename);
      
      if (!fs.existsSync(imagePath)) {
        console.error(`Image not found: ${imagePath}`);
        return res.status(404).json({ message: "Image not found" });
      }

      // Determine content type based on file extension
      const ext = path.extname(filename).toLowerCase();
      let contentType = 'image/jpeg';
      if (ext === '.png') contentType = 'image/png';
      else if (ext === '.jpg' || ext === '.jpeg') contentType = 'image/jpeg';

      // Set appropriate headers
      res.setHeader('Content-Type', contentType);
      res.setHeader('Cache-Control', 'public, max-age=3600');
      
      // Stream the image
      const imageStream = fs.createReadStream(imagePath);
      imageStream.pipe(res);
    } catch (error) {
      console.error("Error serving image:", error);
      res.status(500).json({ message: "Failed to serve image" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
