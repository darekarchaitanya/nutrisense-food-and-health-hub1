import { useQuery } from "@tanstack/react-query";
import { Camera, TrendingUp, History, MessageSquare, User, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CameraUpload from "@/components/camera-upload";
import ProgressCard from "@/components/progress-card";
import BottomNavigation from "@/components/bottom-navigation";
import { useLocation } from "wouter";
import type { Meal, DailyNutritionSummary } from "@shared/schema";

export default function Home() {
  const [, setLocation] = useLocation();
  const today = new Date().toISOString().split('T')[0];

  const { data: dailyNutrition } = useQuery<DailyNutritionSummary>({
    queryKey: ['/api/nutrition/daily', 'default_user', today],
    queryFn: async () => {
      const response = await fetch(`/api/nutrition/daily?userId=default_user&date=${today}`);
      return response.json();
    },
  });

  const { data: recentMeals } = useQuery<Meal[]>({
    queryKey: ['/api/meals', 'default_user', 3],
    queryFn: async () => {
      const response = await fetch(`/api/meals?userId=default_user&limit=3`);
      return response.json();
    },
  });

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const getTimeAgo = (date: string) => {
    const now = new Date();
    const mealDate = new Date(date);
    const hours = Math.floor((now.getTime() - mealDate.getTime()) / (1000 * 60 * 60));
    
    if (hours === 0) return 'Just now';
    if (hours === 1) return '1 hour ago';
    if (hours < 24) return `${hours} hours ago`;
    if (hours < 48) return 'Yesterday';
    return `${Math.floor(hours / 24)} days ago`;
  };

  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen relative">
      {/* Header */}
      <header className="nutri-gradient text-white p-4 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Camera className="h-6 w-6" />
          <h1 className="text-xl font-bold">Nutrisense</h1>
        </div>
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-white hover:bg-opacity-10 text-white"
          onClick={() => setLocation('/profile')}
        >
          <User className="h-5 w-5" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* Camera Section */}
        <section className="nutri-gradient text-white p-6 text-center">
          <div className="mb-4">
            <Camera className="h-10 w-10 mx-auto mb-2" />
            <h2 className="text-2xl font-bold mb-2">Scan Your Food</h2>
            <p className="text-green-100">Take a photo to get instant nutrition analysis</p>
          </div>
          
          <CameraUpload />
        </section>

        {/* Today's Progress */}
        <section className="p-6 bg-white">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <TrendingUp className="h-5 w-5 text-primary mr-2" />
            Today's Progress
          </h3>
          
          {dailyNutrition && (
            <div className="grid grid-cols-2 gap-4">
              <ProgressCard 
                value={Math.round(dailyNutrition.totalCalories)}
                goal={dailyNutrition.goals.dailyCalories}
                label="Calories"
                unit=""
                color="blue"
              />
              <ProgressCard 
                value={Math.round(dailyNutrition.totalProtein)}
                goal={dailyNutrition.goals.dailyProtein}
                label="Protein"
                unit="g"
                color="green"
              />
              <ProgressCard 
                value={Math.round(dailyNutrition.totalCarbs)}
                goal={dailyNutrition.goals.dailyCarbs}
                label="Carbs"
                unit="g"
                color="amber"
              />
              <ProgressCard 
                value={Math.round(dailyNutrition.totalFat)}
                goal={dailyNutrition.goals.dailyFat}
                label="Fat"
                unit="g"
                color="purple"
              />
            </div>
          )}
        </section>

        {/* Recent Scans */}
        <section className="p-6 bg-gray-50">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <History className="h-5 w-5 text-primary mr-2" />
            Recent Scans
          </h3>
          
          <div className="space-y-4">
            {recentMeals?.map((meal) => (
              <Card key={meal.id} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center">
                      <Camera className="h-6 w-6 text-gray-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">
                        {meal.analysisResult?.foods?.[0]?.name || 'Food Analysis'}
                      </h4>
                      <p className="text-sm text-gray-500">
                        {getTimeAgo(meal.createdAt.toString())}
                      </p>
                      <div className="flex items-center space-x-4 mt-2">
                        <span className="text-sm text-blue-600 font-medium">
                          {Math.round(meal.totalCalories)} cal
                        </span>
                        <span className="text-sm text-green-600">
                          {Math.round(meal.totalProtein)}g protein
                        </span>
                      </div>
                    </div>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      onClick={() => setLocation(`/analysis/${meal.id}`)}
                    >
                      <Plus className="h-4 w-4 rotate-45" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {(!recentMeals || recentMeals.length === 0) && (
              <Card>
                <CardContent className="p-8 text-center">
                  <Camera className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No scans yet. Take your first photo!</p>
                </CardContent>
              </Card>
            )}
          </div>
        </section>

        {/* AI Assistant */}
        <section className="p-6 bg-white">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <MessageSquare className="h-5 w-5 text-primary mr-2" />
            AI Nutrition Assistant
          </h3>
          
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 mb-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center">
                <MessageSquare className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-700">
                  "Ready to help you with nutrition questions and meal planning!"
                </p>
              </div>
            </div>
          </div>
          
          <div className="space-y-2">
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => setLocation('/chat')}
            >
              <MessageSquare className="h-4 w-4 mr-2 text-primary" />
              "Is this meal good for weight loss?"
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => setLocation('/chat')}
            >
              <MessageSquare className="h-4 w-4 mr-2 text-primary" />
              "Suggest a high-protein breakfast"
            </Button>
            <Button 
              variant="outline" 
              className="w-full justify-start"
              onClick={() => setLocation('/chat')}
            >
              <MessageSquare className="h-4 w-4 mr-2 text-primary" />
              "What nutrients am I missing?"
            </Button>
          </div>
        </section>
      </main>

      <BottomNavigation currentPage="home" />
    </div>
  );
}
