import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Search, ArrowLeft, Camera, Clock, TrendingUp, Plus, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import BottomNavigation from "@/components/bottom-navigation";
import type { Meal, FoodAnalysisResult } from "@shared/schema";

export default function SearchPage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<FoodAnalysisResult | null>(null);
  const [isSearching, setIsSearching] = useState(false);

  // Get recent meals for suggestions
  const { data: recentMeals } = useQuery<Meal[]>({
    queryKey: ['/api/meals', 'default_user', 10],
    queryFn: async () => {
      const response = await fetch(`/api/meals?userId=default_user&limit=10`);
      return response.json();
    },
  });

  // Popular searches
  const popularSearches = [
    "Apple", "Banana", "Chicken breast", "Rice", "Broccoli", 
    "Salmon", "Eggs", "Oats", "Almonds", "Greek yogurt"
  ];

  const handleSearch = async (query: string) => {
    if (!query.trim()) return;
    
    setIsSearching(true);
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error('Search failed');
      }
      
      const data: FoodAnalysisResult = await response.json();
      setSearchResults(data);
    } catch (error) {
      console.error("Search error:", error);
      toast({
        title: "Search Error",
        description: "Failed to search for food items. Please try again.",
        variant: "destructive",
      });
      setSearchResults(null);
    } finally {
      setIsSearching(false);
    }
  };

  const handleAddFood = async (food: any) => {
    try {
      const response = await fetch('/api/meals/add-food', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          food: food,
          userId: 'default_user'
        }),
      });

      if (response.ok) {
        toast({
          title: "Food Added",
          description: `${food.name} (${food.quantity} ${food.unit}) has been added to your nutrition log!`,
        });
        // Clear search results after adding
        setSearchResults(null);
        setSearchQuery("");
      } else {
        throw new Error('Failed to add food');
      }
    } catch (error) {
      console.error("Add food error:", error);
      toast({
        title: "Error",
        description: "Failed to add food to your log. Please try again.",
        variant: "destructive",
      });
    }
  };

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
        <h1 className="text-xl font-bold">Search Foods</h1>
        <Button 
          variant="ghost" 
          size="icon"
          className="hover:bg-white hover:bg-opacity-10 text-white"
          onClick={() => setLocation('/scan')}
        >
          <Camera className="h-5 w-5" />
        </Button>
      </header>

      {/* Search Section */}
      <div className="p-4 bg-gray-50">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
          <Input
            placeholder="Search for foods..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSearch(searchQuery)}
            className="pl-10 pr-4 py-2 w-full"
          />
          {searchQuery && (
            <Button
              onClick={() => handleSearch(searchQuery)}
              disabled={isSearching}
              className="absolute right-2 top-1 h-8 px-3 text-sm"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </Button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <main className="pb-20">
        {/* Search Results */}
        {searchResults && searchResults.foods && searchResults.foods.length > 0 && (
          <section className="p-4">
            <h2 className="text-lg font-semibold mb-3">Search Results</h2>
            
            {/* Overall Summary */}
            <Card className="mb-4">
              <CardHeader>
                <CardTitle className="text-lg">Nutrition Summary</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4 mb-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{searchResults.totalCalories}</div>
                    <div className="text-sm text-gray-600">Calories</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{searchResults.totalProtein}g</div>
                    <div className="text-sm text-gray-600">Protein</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{searchResults.totalCarbs}g</div>
                    <div className="text-sm text-gray-600">Carbs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{searchResults.totalFat}g</div>
                    <div className="text-sm text-gray-600">Fat</div>
                  </div>
                </div>
                
                {/* Highlights */}
                {searchResults.highlights && searchResults.highlights.length > 0 && (
                  <div className="mt-4">
                    <h4 className="font-medium mb-2 flex items-center">
                      <Info className="h-4 w-4 mr-2" />
                      Key Insights
                    </h4>
                    <ul className="text-sm text-gray-600 space-y-1">
                      {searchResults.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-primary mr-2">•</span>
                          {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Individual Food Items */}
            <div className="space-y-3">
              {searchResults.foods.map((food, index) => (
                <Card key={index} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <h3 className="font-medium">{food.name}</h3>
                        <p className="text-sm text-gray-500">{food.quantity} {food.unit}</p>
                        <div className="flex space-x-4 mt-2 text-sm">
                          <span>{food.calories} cal</span>
                          <span>{food.protein}g protein</span>
                          <span>{food.carbs}g carbs</span>
                          <span>{food.fat}g fat</span>
                        </div>
                      </div>
                      <Button size="sm" className="ml-2" onClick={() => handleAddFood(food)}>
                        <Plus className="h-4 w-4 mr-1" />
                        Add
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}

        {/* Popular Searches */}
        <section className="p-4">
          <h2 className="text-lg font-semibold mb-3 flex items-center">
            <TrendingUp className="h-5 w-5 mr-2" />
            Popular Searches
          </h2>
          <div className="flex flex-wrap gap-2">
            {popularSearches.map((search, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="cursor-pointer hover:bg-primary hover:text-white transition-colors"
                onClick={() => {
                  setSearchQuery(search);
                  handleSearch(search);
                }}
              >
                {search}
              </Badge>
            ))}
          </div>
        </section>

        {/* Recent Foods */}
        {recentMeals && recentMeals.length > 0 && (
          <section className="p-4">
            <h2 className="text-lg font-semibold mb-3 flex items-center">
              <Clock className="h-5 w-5 mr-2" />
              Recent Foods
            </h2>
            <div className="space-y-3">
              {recentMeals.slice(0, 5).map((meal) => (
                <Card 
                  key={meal.id} 
                  className="hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => setLocation(`/analysis/${meal.id}`)}
                >
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2">
                          <h3 className="font-medium">
                            {meal.analysisResult && typeof meal.analysisResult === 'object' && 'foods' in meal.analysisResult
                              ? (meal.analysisResult as any).foods.map((f: any) => f.name).join(', ')
                              : 'Food Analysis'}
                          </h3>
                        </div>
                        <p className="text-sm text-gray-500 mt-1">
                          {getTimeAgo(meal.createdAt)}
                        </p>
                        <div className="flex space-x-4 mt-2 text-sm">
                          <span>{meal.totalCalories} cal</span>
                          <span>{meal.totalProtein}g protein</span>
                          <span>{meal.totalCarbs}g carbs</span>
                          <span>{meal.totalFat}g fat</span>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="search" />
    </div>
  );
}