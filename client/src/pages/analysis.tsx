import { useQuery } from "@tanstack/react-query";
import { useParams, useLocation } from "wouter";
import { ArrowLeft, Camera, MessageSquare, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import NutritionCard from "@/components/nutrition-card";
import type { Meal, FoodItem } from "@shared/schema";

export default function Analysis() {
  const { id } = useParams();
  const [, setLocation] = useLocation();
  const mealId = parseInt(id || '0');

  const { data, isLoading, error } = useQuery<{meal: Meal, foodItems: FoodItem[]}>({
    queryKey: ['/api/meals', mealId],
    enabled: !!mealId,
  });

  if (isLoading) {
    return (
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analysis...</p>
        </div>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Camera className="h-12 w-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Analysis not found</p>
          <Button onClick={() => setLocation('/')} className="mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  const { meal, foodItems } = data;
  const analysisResult = meal.analysisResult as any;

  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen">
      {/* Header */}
      <header className="nutri-gradient text-white p-4 flex items-center justify-between">
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-white hover:bg-opacity-10 text-white"
          onClick={() => setLocation('/')}
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bold">Food Analysis</h1>
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-white hover:bg-opacity-10 text-white"
          onClick={() => setLocation('/chat')}
        >
          <MessageSquare className="h-5 w-5" />
        </Button>
      </header>

      <main className="p-6 space-y-6">
        {/* Food Image */}
        <div className="w-full h-48 bg-gray-200 rounded-xl overflow-hidden">
          {meal.imagePath ? (
            <img 
              src={`/api/images/${meal.imagePath.split('/').pop()}`}
              alt="Analyzed food"
              className="w-full h-full object-cover"
              onError={(e) => {
                console.log('Image failed to load:', `/api/images/${meal.imagePath}`);
                // Fallback to placeholder if image fails to load
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                const parent = target.parentElement;
                if (parent) {
                  parent.innerHTML = `
                    <div class="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center">
                      <div class="text-center">
                        <div class="w-12 h-12 mx-auto mb-2 bg-gray-300 rounded-full flex items-center justify-center">
                          <svg class="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"></path>
                            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z"></path>
                          </svg>
                        </div>
                        <p class="text-sm text-gray-500">Food Image</p>
                      </div>
                    </div>
                  `;
                }
              }}
            />
          ) : (
            <div className="w-full h-48 bg-gray-200 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <Camera className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500">Food Image</p>
              </div>
            </div>
          )}
        </div>

        {/* Identified Foods */}
        <Card>
          <CardContent className="p-4">
            <h3 className="font-semibold text-blue-900 mb-3">Identified Foods</h3>
            <div className="space-y-2">
              {foodItems.map((item) => (
                <div key={item.id} className="flex items-center justify-between">
                  <span className="text-sm text-blue-800">
                    • {item.name} ({item.quantity} {item.unit})
                  </span>
                  <Badge variant="secondary" className="text-xs">
                    {Math.round(item.calories)} cal
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Nutrition Summary */}
        <div className="grid grid-cols-2 gap-4">
          <NutritionCard 
            value={Math.round(meal.totalCalories)}
            label="Calories"
            color="green"
          />
          <NutritionCard 
            value={Math.round(meal.totalProtein)}
            label="Protein"
            unit="g"
            color="blue"
          />
          <NutritionCard 
            value={Math.round(meal.totalCarbs)}
            label="Carbs"
            unit="g"
            color="amber"
          />
          <NutritionCard 
            value={Math.round(meal.totalFat)}
            label="Fat"
            unit="g"
            color="purple"
          />
        </div>

        {/* Nutrition Highlights */}
        {analysisResult?.highlights && (
          <Card>
            <CardContent className="p-4">
              <h3 className="font-semibold text-gray-900 mb-3">Nutrition Highlights</h3>
              <div className="space-y-2">
                {analysisResult.highlights.map((highlight: string, index: number) => (
                  <div key={index} className="flex items-start space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-sm text-gray-700">{highlight}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Confidence Score */}
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600">Analysis Confidence</span>
              <Badge variant="outline" className="text-primary">
                {Math.round((meal.confidence || 0.8) * 100)}%
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex space-x-3">
          <Button className="flex-1" onClick={() => setLocation('/')}>
            <Save className="h-4 w-4 mr-2" />
            Saved to Diary
          </Button>
          <Button 
            variant="outline" 
            className="flex-1"
            onClick={() => setLocation('/chat')}
          >
            <MessageSquare className="h-4 w-4 mr-2" />
            Ask AI
          </Button>
        </div>
      </main>
    </div>
  );
}
