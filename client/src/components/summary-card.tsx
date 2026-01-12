import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface SummaryCardProps {
  title: string;
  averages: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  totals: {
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
  };
  mealsCount: number;
  goals: {
    dailyCalories: number;
    dailyProtein: number;
    dailyCarbs: number;
    dailyFat: number;
  };
  period: 'week' | 'month';
}

export default function SummaryCard({ 
  title, 
  averages, 
  totals, 
  mealsCount, 
  goals, 
  period 
}: SummaryCardProps) {
  const getTrendIcon = (average: number, goal: number) => {
    const percentage = (average / goal) * 100;
    if (percentage > 110) return <TrendingUp className="h-4 w-4 text-orange-500" />;
    if (percentage < 90) return <TrendingDown className="h-4 w-4 text-blue-500" />;
    return <Minus className="h-4 w-4 text-green-500" />;
  };

  const getPercentageColor = (average: number, goal: number) => {
    const percentage = (average / goal) * 100;
    if (percentage > 110) return "text-orange-600 bg-orange-50";
    if (percentage < 90) return "text-blue-600 bg-blue-50";
    return "text-green-600 bg-green-50";
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="text-lg flex items-center justify-between">
          {title}
          <Badge variant="outline">{mealsCount} meals</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          {/* Calories */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getTrendIcon(averages.calories, goals.dailyCalories)}
              <span className="text-sm font-medium">Calories</span>
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {Math.round(averages.calories)}
            </div>
            <div className="text-xs text-gray-500">
              avg/day of {goals.dailyCalories} goal
            </div>
            <Badge 
              variant="outline" 
              className={`text-xs ${getPercentageColor(averages.calories, goals.dailyCalories)}`}
            >
              {Math.round((averages.calories / goals.dailyCalories) * 100)}%
            </Badge>
            <div className="text-xs text-gray-400">
              Total: {Math.round(totals.calories)}
            </div>
          </div>

          {/* Protein */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getTrendIcon(averages.protein, goals.dailyProtein)}
              <span className="text-sm font-medium">Protein</span>
            </div>
            <div className="text-2xl font-bold text-green-600">
              {Math.round(averages.protein)}g
            </div>
            <div className="text-xs text-gray-500">
              avg/day of {goals.dailyProtein}g goal
            </div>
            <Badge 
              variant="outline" 
              className={`text-xs ${getPercentageColor(averages.protein, goals.dailyProtein)}`}
            >
              {Math.round((averages.protein / goals.dailyProtein) * 100)}%
            </Badge>
            <div className="text-xs text-gray-400">
              Total: {Math.round(totals.protein)}g
            </div>
          </div>

          {/* Carbs */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getTrendIcon(averages.carbs, goals.dailyCarbs)}
              <span className="text-sm font-medium">Carbs</span>
            </div>
            <div className="text-2xl font-bold text-amber-600">
              {Math.round(averages.carbs)}g
            </div>
            <div className="text-xs text-gray-500">
              avg/day of {goals.dailyCarbs}g goal
            </div>
            <Badge 
              variant="outline" 
              className={`text-xs ${getPercentageColor(averages.carbs, goals.dailyCarbs)}`}
            >
              {Math.round((averages.carbs / goals.dailyCarbs) * 100)}%
            </Badge>
            <div className="text-xs text-gray-400">
              Total: {Math.round(totals.carbs)}g
            </div>
          </div>

          {/* Fat */}
          <div className="space-y-2">
            <div className="flex items-center space-x-2">
              {getTrendIcon(averages.fat, goals.dailyFat)}
              <span className="text-sm font-medium">Fat</span>
            </div>
            <div className="text-2xl font-bold text-purple-600">
              {Math.round(averages.fat)}g
            </div>
            <div className="text-xs text-gray-500">
              avg/day of {goals.dailyFat}g goal
            </div>
            <Badge 
              variant="outline" 
              className={`text-xs ${getPercentageColor(averages.fat, goals.dailyFat)}`}
            >
              {Math.round((averages.fat / goals.dailyFat) * 100)}%
            </Badge>
            <div className="text-xs text-gray-400">
              Total: {Math.round(totals.fat)}g
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}