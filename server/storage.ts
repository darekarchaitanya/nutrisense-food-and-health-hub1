import { 
  meals, 
  foodItems, 
  chatMessages, 
  nutritionGoals,
  userProfiles,
  type Meal, 
  type FoodItem, 
  type ChatMessage, 
  type NutritionGoals,
  type UserProfile,
  type InsertMeal, 
  type InsertFoodItem, 
  type InsertChatMessage, 
  type InsertNutritionGoals,
  type InsertUserProfile,
  type DailyNutritionSummary,
  type WeeklyNutritionSummary,
  type MonthlyNutritionSummary
} from "@shared/schema";

export interface IStorage {
  // Meals
  getMeal(id: number): Promise<Meal | undefined>;
  getMealsByUserId(userId: string, limit?: number): Promise<Meal[]>;
  getMealsByDateRange(userId: string, startDate: string, endDate: string): Promise<Meal[]>;
  createMeal(meal: InsertMeal): Promise<Meal>;
  
  // Food Items
  getFoodItemsByMealId(mealId: number): Promise<FoodItem[]>;
  createFoodItem(foodItem: InsertFoodItem): Promise<FoodItem>;
  
  // Chat Messages
  getChatMessagesByUserId(userId: string, limit?: number): Promise<ChatMessage[]>;
  createChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  
  // Nutrition Goals
  getNutritionGoalsByUserId(userId: string): Promise<NutritionGoals | undefined>;
  createOrUpdateNutritionGoals(goals: InsertNutritionGoals): Promise<NutritionGoals>;
  
  // User Profile
  getUserProfile(userId: string): Promise<UserProfile | undefined>;
  createOrUpdateUserProfile(profile: InsertUserProfile): Promise<UserProfile>;
  
  // Daily Summary
  getDailyNutritionSummary(userId: string, date: string): Promise<DailyNutritionSummary>;
  getWeeklyNutritionSummary(userId: string, startDate: string): Promise<WeeklyNutritionSummary>;
  getMonthlyNutritionSummary(userId: string, year: number, month: number): Promise<MonthlyNutritionSummary>;
}

export class MemStorage implements IStorage {
  private meals: Map<number, Meal>;
  private foodItems: Map<number, FoodItem>;
  private chatMessages: Map<number, ChatMessage>;
  private nutritionGoals: Map<string, NutritionGoals>;
  private userProfiles: Map<string, UserProfile>;
  private currentMealId: number;
  private currentFoodItemId: number;
  private currentChatMessageId: number;
  private currentNutritionGoalsId: number;
  private currentUserProfileId: number;

  constructor() {
    this.meals = new Map();
    this.foodItems = new Map();
    this.chatMessages = new Map();
    this.nutritionGoals = new Map();
    this.userProfiles = new Map();
    this.currentMealId = 1;
    this.currentFoodItemId = 1;
    this.currentChatMessageId = 1;
    this.currentNutritionGoalsId = 1;
    this.currentUserProfileId = 1;
    
    // Initialize default nutrition goals
    this.createOrUpdateNutritionGoals({
      userId: "default_user",
      dailyCalories: 2000,
      dailyProtein: 120,
      dailyCarbs: 250,
      dailyFat: 67
    });
    
    // Initialize default user profile
    this.createOrUpdateUserProfile({
      userId: "default_user",
      name: "Sahil",
      age: 21,
      weight: 55,
      height: 180,
      activityLevel: "moderate"
    });
  }

  async getMeal(id: number): Promise<Meal | undefined> {
    return this.meals.get(id);
  }

  async getMealsByUserId(userId: string, limit = 10): Promise<Meal[]> {
    const userMeals = Array.from(this.meals.values())
      .filter(meal => meal.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
    return userMeals;
  }

  async getMealsByDateRange(userId: string, startDate: string, endDate: string): Promise<Meal[]> {
    const start = new Date(startDate);
    const end = new Date(endDate);
    end.setHours(23, 59, 59, 999); // End of day
    
    return Array.from(this.meals.values())
      .filter(meal => {
        const mealDate = new Date(meal.createdAt);
        return meal.userId === userId && mealDate >= start && mealDate <= end;
      })
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }

  async createMeal(insertMeal: InsertMeal): Promise<Meal> {
    const id = this.currentMealId++;
    const meal: Meal = {
      id,
      userId: insertMeal.userId || "default_user",
      imagePath: insertMeal.imagePath || null,
      analysisResult: insertMeal.analysisResult || null,
      totalCalories: insertMeal.totalCalories,
      totalProtein: insertMeal.totalProtein,
      totalCarbs: insertMeal.totalCarbs,
      totalFat: insertMeal.totalFat,
      confidence: insertMeal.confidence || null,
      createdAt: new Date(),
    };
    this.meals.set(id, meal);
    return meal;
  }

  async getFoodItemsByMealId(mealId: number): Promise<FoodItem[]> {
    return Array.from(this.foodItems.values())
      .filter(item => item.mealId === mealId);
  }

  async createFoodItem(insertFoodItem: InsertFoodItem): Promise<FoodItem> {
    const id = this.currentFoodItemId++;
    const foodItem: FoodItem = {
      ...insertFoodItem,
      id,
    };
    this.foodItems.set(id, foodItem);
    return foodItem;
  }

  async getChatMessagesByUserId(userId: string, limit = 20): Promise<ChatMessage[]> {
    return Array.from(this.chatMessages.values())
      .filter(msg => msg.userId === userId)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, limit);
  }

  async createChatMessage(insertMessage: InsertChatMessage): Promise<ChatMessage> {
    const id = this.currentChatMessageId++;
    const chatMessage: ChatMessage = {
      id,
      userId: insertMessage.userId || "default_user",
      message: insertMessage.message,
      response: insertMessage.response,
      createdAt: new Date(),
    };
    this.chatMessages.set(id, chatMessage);
    return chatMessage;
  }

  async getNutritionGoalsByUserId(userId: string): Promise<NutritionGoals | undefined> {
    return this.nutritionGoals.get(userId);
  }

  async createOrUpdateNutritionGoals(insertGoals: InsertNutritionGoals): Promise<NutritionGoals> {
    const userId = insertGoals.userId || "default_user";
    const existing = this.nutritionGoals.get(userId);
    let goals: NutritionGoals;
    
    if (existing) {
      goals = {
        ...existing,
        userId,
        dailyCalories: insertGoals.dailyCalories || existing.dailyCalories,
        dailyProtein: insertGoals.dailyProtein || existing.dailyProtein,
        dailyCarbs: insertGoals.dailyCarbs || existing.dailyCarbs,
        dailyFat: insertGoals.dailyFat || existing.dailyFat,
        updatedAt: new Date(),
      };
    } else {
      const id = this.currentNutritionGoalsId++;
      goals = {
        id,
        userId,
        dailyCalories: insertGoals.dailyCalories || 2000,
        dailyProtein: insertGoals.dailyProtein || 120,
        dailyCarbs: insertGoals.dailyCarbs || 250,
        dailyFat: insertGoals.dailyFat || 67,
        updatedAt: new Date(),
      };
    }
    
    this.nutritionGoals.set(userId, goals);
    return goals;
  }

  async getUserProfile(userId: string): Promise<UserProfile | undefined> {
    return this.userProfiles.get(userId);
  }

  async createOrUpdateUserProfile(insertProfile: InsertUserProfile): Promise<UserProfile> {
    const userId = insertProfile.userId || "default_user";
    const existing = this.userProfiles.get(userId);
    let profile: UserProfile;
    
    if (existing) {
      profile = {
        ...existing,
        userId,
        name: insertProfile.name || existing.name,
        age: insertProfile.age || existing.age,
        weight: insertProfile.weight || existing.weight,
        height: insertProfile.height || existing.height,
        activityLevel: insertProfile.activityLevel || existing.activityLevel,
        updatedAt: new Date(),
      };
    } else {
      const id = this.currentUserProfileId++;
      profile = {
        id,
        userId,
        name: insertProfile.name || "User",
        age: insertProfile.age || 25,
        weight: insertProfile.weight || 70,
        height: insertProfile.height || 170,
        activityLevel: insertProfile.activityLevel || "moderate",
        updatedAt: new Date(),
      };
    }
    
    this.userProfiles.set(userId, profile);
    return profile;
  }

  async getDailyNutritionSummary(userId: string, date: string): Promise<DailyNutritionSummary> {
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const dailyMeals = Array.from(this.meals.values())
      .filter(meal => 
        meal.userId === userId &&
        new Date(meal.createdAt) >= startOfDay &&
        new Date(meal.createdAt) <= endOfDay
      );

    const totalCalories = dailyMeals.reduce((sum, meal) => sum + meal.totalCalories, 0);
    const totalProtein = dailyMeals.reduce((sum, meal) => sum + meal.totalProtein, 0);
    const totalCarbs = dailyMeals.reduce((sum, meal) => sum + meal.totalCarbs, 0);
    const totalFat = dailyMeals.reduce((sum, meal) => sum + meal.totalFat, 0);

    const goals = await this.getNutritionGoalsByUserId(userId) || {
      id: 1,
      userId,
      dailyCalories: 2000,
      dailyProtein: 120,
      dailyCarbs: 250,
      dailyFat: 67,
      updatedAt: new Date(),
    };

    return {
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
      mealsCount: dailyMeals.length,
      goals,
    };
  }

  async getWeeklyNutritionSummary(userId: string, startDate: string): Promise<WeeklyNutritionSummary> {
    const start = new Date(startDate);
    const end = new Date(startDate);
    end.setDate(start.getDate() + 6); // 7 days total
    end.setHours(23, 59, 59, 999);

    const weeklyMeals = await this.getMealsByDateRange(userId, start.toISOString().split('T')[0], end.toISOString().split('T')[0]);
    
    const totalCalories = weeklyMeals.reduce((sum, meal) => sum + meal.totalCalories, 0);
    const totalProtein = weeklyMeals.reduce((sum, meal) => sum + meal.totalProtein, 0);
    const totalCarbs = weeklyMeals.reduce((sum, meal) => sum + meal.totalCarbs, 0);
    const totalFat = weeklyMeals.reduce((sum, meal) => sum + meal.totalFat, 0);

    // Create daily data for the week
    const dailyData = [];
    for (let i = 0; i < 7; i++) {
      const currentDate = new Date(start);
      currentDate.setDate(start.getDate() + i);
      const dateStr = currentDate.toISOString().split('T')[0];
      
      const dailyMeals = weeklyMeals.filter(meal => 
        new Date(meal.createdAt).toISOString().split('T')[0] === dateStr
      );
      
      dailyData.push({
        date: dateStr,
        calories: dailyMeals.reduce((sum, meal) => sum + meal.totalCalories, 0),
        protein: dailyMeals.reduce((sum, meal) => sum + meal.totalProtein, 0),
        carbs: dailyMeals.reduce((sum, meal) => sum + meal.totalCarbs, 0),
        fat: dailyMeals.reduce((sum, meal) => sum + meal.totalFat, 0),
        mealsCount: dailyMeals.length,
      });
    }

    const goals = await this.getNutritionGoalsByUserId(userId) || {
      id: 1,
      userId,
      dailyCalories: 2000,
      dailyProtein: 120,
      dailyCarbs: 250,
      dailyFat: 67,
      updatedAt: new Date(),
    };

    return {
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
      mealsCount: weeklyMeals.length,
      dailyAverages: {
        calories: totalCalories / 7,
        protein: totalProtein / 7,
        carbs: totalCarbs / 7,
        fat: totalFat / 7,
      },
      dailyData,
      goals,
    };
  }

  async getMonthlyNutritionSummary(userId: string, year: number, month: number): Promise<MonthlyNutritionSummary> {
    const startOfMonth = new Date(year, month - 1, 1);
    const endOfMonth = new Date(year, month, 0);
    endOfMonth.setHours(23, 59, 59, 999);

    const monthlyMeals = await this.getMealsByDateRange(
      userId, 
      startOfMonth.toISOString().split('T')[0], 
      endOfMonth.toISOString().split('T')[0]
    );
    
    const totalCalories = monthlyMeals.reduce((sum, meal) => sum + meal.totalCalories, 0);
    const totalProtein = monthlyMeals.reduce((sum, meal) => sum + meal.totalProtein, 0);
    const totalCarbs = monthlyMeals.reduce((sum, meal) => sum + meal.totalCarbs, 0);
    const totalFat = monthlyMeals.reduce((sum, meal) => sum + meal.totalFat, 0);

    // Create weekly data for the month
    const weeklyData = [];
    const daysInMonth = endOfMonth.getDate();
    
    for (let weekStart = 1; weekStart <= daysInMonth; weekStart += 7) {
      const weekEnd = Math.min(weekStart + 6, daysInMonth);
      const weekStartDate = new Date(year, month - 1, weekStart);
      const weekEndDate = new Date(year, month - 1, weekEnd);
      
      const weekMeals = monthlyMeals.filter(meal => {
        const mealDate = new Date(meal.createdAt);
        return mealDate >= weekStartDate && mealDate <= weekEndDate;
      });
      
      weeklyData.push({
        weekStart: weekStartDate.toISOString().split('T')[0],
        weekEnd: weekEndDate.toISOString().split('T')[0],
        calories: weekMeals.reduce((sum, meal) => sum + meal.totalCalories, 0),
        protein: weekMeals.reduce((sum, meal) => sum + meal.totalProtein, 0),
        carbs: weekMeals.reduce((sum, meal) => sum + meal.totalCarbs, 0),
        fat: weekMeals.reduce((sum, meal) => sum + meal.totalFat, 0),
        mealsCount: weekMeals.length,
      });
    }

    const goals = await this.getNutritionGoalsByUserId(userId) || {
      id: 1,
      userId,
      dailyCalories: 2000,
      dailyProtein: 120,
      dailyCarbs: 250,
      dailyFat: 67,
      updatedAt: new Date(),
    };

    return {
      totalCalories,
      totalProtein,
      totalCarbs,
      totalFat,
      mealsCount: monthlyMeals.length,
      dailyAverages: {
        calories: totalCalories / daysInMonth,
        protein: totalProtein / daysInMonth,
        carbs: totalCarbs / daysInMonth,
        fat: totalFat / daysInMonth,
      },
      weeklyData,
      goals,
    };
  }
}

export const storage = new MemStorage();
