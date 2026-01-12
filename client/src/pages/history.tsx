import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { useState } from "react";
import { ArrowLeft, Camera, TrendingUp, Calendar, Filter, BarChart3, LineChart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import BottomNavigation from "@/components/bottom-navigation";
import SummaryCard from "@/components/summary-card";
import NutritionChart from "@/components/nutrition-chart";
import type { Meal, DailyNutritionSummary, WeeklyNutritionSummary, MonthlyNutritionSummary } from "@shared/schema";
import { format, startOfWeek, endOfWeek, startOfMonth, endOfMonth, subDays, subWeeks, subMonths } from 'date-fns';

export default function History() {
  const [, setLocation] = useLocation();
  const [selectedView, setSelectedView] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [selectedWeek, setSelectedWeek] = useState(0); // 0 = current week, 1 = last week, etc.
  const [selectedMonth, setSelectedMonth] = useState(0); // 0 = current month, 1 = last month, etc.
  const [chartType, setChartType] = useState<'line' | 'bar'>('line');
  
  const today = new Date();
  const currentWeekStart = startOfWeek(subWeeks(today, selectedWeek));
  const currentMonth = subMonths(today, selectedMonth);

  // Daily nutrition data
  const { data: todayNutrition } = useQuery<DailyNutritionSummary>({
    queryKey: ['/api/nutrition/daily', 'default_user', today.toISOString().split('T')[0]],
    queryFn: async () => {
      const response = await fetch(`/api/nutrition/daily?userId=default_user&date=${today.toISOString().split('T')[0]}`);
      return response.json();
    },
  });

  // Weekly nutrition data
  const { data: weeklyNutrition } = useQuery<WeeklyNutritionSummary>({
    queryKey: ['/api/nutrition/weekly', 'default_user', currentWeekStart.toISOString().split('T')[0]],
    queryFn: async () => {
      try {
        const response = await fetch(`/api/nutrition/weekly?userId=default_user&startDate=${currentWeekStart.toISOString().split('T')[0]}`);
        if (!response.ok) {
          console.error('Failed to fetch weekly nutrition:', response.status, response.statusText);
          return null;
        }
        return await response.json();
      } catch (error) {
        console.error('Error fetching weekly nutrition:', error);
        return null;
      }
    },
    enabled: selectedView === 'weekly',
  });

  // Monthly nutrition data
  const { data: monthlyNutrition } = useQuery<MonthlyNutritionSummary>({
    queryKey: ['/api/nutrition/monthly', 'default_user', currentMonth.getFullYear(), currentMonth.getMonth() + 1],
    queryFn: async () => {
      try {
        const response = await fetch(`/api/nutrition/monthly?userId=default_user&year=${currentMonth.getFullYear()}&month=${currentMonth.getMonth() + 1}`);
        if (!response.ok) {
          console.error('Failed to fetch monthly nutrition:', response.status, response.statusText);
          return null;
        }
        return await response.json();
      } catch (error) {
        console.error('Error fetching monthly nutrition:', error);
        return null;
      }
    },
    enabled: selectedView === 'monthly',
  });

  // Recent meals for daily view
  const { data: meals } = useQuery<Meal[]>({
    queryKey: ['/api/meals', 'default_user', 20],
    queryFn: async () => {
      const response = await fetch(`/api/meals?userId=default_user&limit=20`);
      return response.json();
    },
    enabled: selectedView === 'daily',
  });

  // Get date range for detailed meals view
  const getDateRange = () => {
    if (selectedView === 'weekly') {
      return {
        start: currentWeekStart.toISOString().split('T')[0],
        end: endOfWeek(currentWeekStart).toISOString().split('T')[0],
      };
    } else if (selectedView === 'monthly') {
      return {
        start: startOfMonth(currentMonth).toISOString().split('T')[0],
        end: endOfMonth(currentMonth).toISOString().split('T')[0],
      };
    }
    return null;
  };

  const dateRange = getDateRange();
  const { data: periodMeals } = useQuery<Meal[]>({
    queryKey: ['/api/meals/range', 'default_user', dateRange?.start, dateRange?.end],
    queryFn: async () => {
      if (!dateRange) return [];
      try {
        const response = await fetch(`/api/meals/range?userId=default_user&startDate=${dateRange.start}&endDate=${dateRange.end}`);
        if (!response.ok) {
          console.error('Failed to fetch meals by date range:', response.status, response.statusText);
          return [];
        }
        const data = await response.json();
        return Array.isArray(data) ? data : [];
      } catch (error) {
        console.error('Error fetching meals by date range:', error);
        return [];
      }
    },
    enabled: selectedView !== 'daily' && !!dateRange,
  });

  const formatDate = (date: string) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (date: string) => {
    return new Date(date).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  const groupMealsByDate = (meals: Meal[] | undefined) => {
    const groups: { [key: string]: Meal[] } = {};
    if (!meals || !Array.isArray(meals)) {
      return groups;
    }
    meals.forEach(meal => {
      const date = new Date(meal.createdAt).toISOString().split('T')[0];
      if (!groups[date]) {
        groups[date] = [];
      }
      groups[date].push(meal);
    });
    return groups;
  };

  const getMealGroups = () => {
    const mealsToGroup = selectedView === 'daily' ? meals : periodMeals;
    return groupMealsByDate(mealsToGroup);
  };

  const getWeekOptions = () => {
    const options = [];
    for (let i = 0; i < 8; i++) {
      const weekStart = startOfWeek(subWeeks(today, i));
      const weekEnd = endOfWeek(weekStart);
      options.push({
        value: i,
        label: i === 0 ? 'This Week' : i === 1 ? 'Last Week' : `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d')}`,
      });
    }
    return options;
  };

  const getMonthOptions = () => {
    const options = [];
    for (let i = 0; i < 12; i++) {
      const month = subMonths(today, i);
      options.push({
        value: i,
        label: i === 0 ? 'This Month' : i === 1 ? 'Last Month' : format(month, 'MMMM yyyy'),
      });
    }
    return options;
  };

  const mealGroups = getMealGroups();

  return (
    <div className="max-w-md mx-auto bg-white shadow-2xl min-h-screen relative">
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
        <h1 className="text-xl font-bold">Nutrition History</h1>
        <div className="w-10" />
      </header>

      <main className="pb-20">
        {/* View Selection Tabs */}
        <section className="p-4 border-b">
          <Tabs value={selectedView} onValueChange={(value) => setSelectedView(value as 'daily' | 'weekly' | 'monthly')}>
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="daily">Daily</TabsTrigger>
              <TabsTrigger value="weekly">Weekly</TabsTrigger>
              <TabsTrigger value="monthly">Monthly</TabsTrigger>
            </TabsList>
          </Tabs>
        </section>

        {/* Filters and Controls */}
        <section className="p-4 border-b">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-gray-500" />
              <span className="text-sm font-medium">Filters</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                variant={chartType === 'line' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('line')}
              >
                <LineChart className="h-4 w-4" />
              </Button>
              <Button
                variant={chartType === 'bar' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartType('bar')}
              >
                <BarChart3 className="h-4 w-4" />
              </Button>
            </div>
          </div>
          
          {selectedView === 'weekly' && (
            <Select value={selectedWeek.toString()} onValueChange={(value) => setSelectedWeek(parseInt(value))}>
              <SelectTrigger>
                <SelectValue placeholder="Select week" />
              </SelectTrigger>
              <SelectContent>
                {getWeekOptions().map((option) => (
                  <SelectItem key={option.value} value={option.value.toString()}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
          
          {selectedView === 'monthly' && (
            <Select value={selectedMonth.toString()} onValueChange={(value) => setSelectedMonth(parseInt(value))}>
              <SelectTrigger>
                <SelectValue placeholder="Select month" />
              </SelectTrigger>
              <SelectContent>
                {getMonthOptions().map((option) => (
                  <SelectItem key={option.value} value={option.value.toString()}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </section>

        {/* Summary Cards */}
        <section className="p-4">
          {selectedView === 'daily' && todayNutrition && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-4 flex items-center">
                <TrendingUp className="h-5 w-5 text-primary mr-2" />
                Today's Summary
              </h3>
              <div className="grid grid-cols-4 gap-3">
                <div className="text-center">
                  <div className="text-lg font-bold text-blue-600">
                    {Math.round(todayNutrition.totalCalories)}
                  </div>
                  <div className="text-xs text-gray-500">Calories</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-green-600">
                    {Math.round(todayNutrition.totalProtein)}g
                  </div>
                  <div className="text-xs text-gray-500">Protein</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-amber-600">
                    {Math.round(todayNutrition.totalCarbs)}g
                  </div>
                  <div className="text-xs text-gray-500">Carbs</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-600">
                    {Math.round(todayNutrition.totalFat)}g
                  </div>
                  <div className="text-xs text-gray-500">Fat</div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <Badge variant="outline" className="text-primary">
                  {todayNutrition.mealsCount} meals tracked today
                </Badge>
              </div>
            </div>
          )}
          
          {selectedView === 'weekly' && weeklyNutrition && (
            <div className="mb-6">
              <SummaryCard
                title="Weekly Summary"
                averages={weeklyNutrition.dailyAverages}
                totals={{
                  calories: weeklyNutrition.totalCalories,
                  protein: weeklyNutrition.totalProtein,
                  carbs: weeklyNutrition.totalCarbs,
                  fat: weeklyNutrition.totalFat,
                }}
                mealsCount={weeklyNutrition.mealsCount}
                goals={weeklyNutrition.goals}
                period="week"
              />
            </div>
          )}
          
          {selectedView === 'monthly' && monthlyNutrition && (
            <div className="mb-6">
              <SummaryCard
                title="Monthly Summary"
                averages={monthlyNutrition.dailyAverages}
                totals={{
                  calories: monthlyNutrition.totalCalories,
                  protein: monthlyNutrition.totalProtein,
                  carbs: monthlyNutrition.totalCarbs,
                  fat: monthlyNutrition.totalFat,
                }}
                mealsCount={monthlyNutrition.mealsCount}
                goals={monthlyNutrition.goals}
                period="month"
              />
            </div>
          )}
        </section>

        {/* Charts Section */}
        {selectedView === 'weekly' && weeklyNutrition && (
          <section className="p-4">
            <NutritionChart
              data={weeklyNutrition.dailyData}
              type={chartType}
              title="Weekly Nutrition Trends"
              period="daily"
            />
          </section>
        )}

        {selectedView === 'monthly' && monthlyNutrition && (
          <section className="p-4">
            <NutritionChart
              data={monthlyNutrition.weeklyData.map(week => ({
                date: week.weekStart,
                calories: week.calories,
                protein: week.protein,
                carbs: week.carbs,
                fat: week.fat,
                mealsCount: week.mealsCount,
              }))}
              type={chartType}
              title="Monthly Nutrition Trends"
              period="weekly"
            />
          </section>
        )}

        {/* Meal History */}
        <section className="p-4">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <Calendar className="h-5 w-5 text-primary mr-2" />
            {selectedView === 'daily' ? 'Recent Meals' : 'Period Meals'}
          </h3>

          {Object.keys(mealGroups).length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center">
                <Camera className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">No meals tracked yet</p>
                <p className="text-sm text-gray-400 mt-1">
                  Start by taking a photo of your food
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {Object.entries(mealGroups)
                .sort(([a], [b]) => b.localeCompare(a))
                .map(([date, dateMeals]) => (
                  <div key={date}>
                    <h4 className="font-semibold text-gray-700 mb-3">
                      {formatDate(date)}
                    </h4>
                    <div className="space-y-3">
                      {dateMeals.map((meal) => (
                        <Card 
                          key={meal.id} 
                          className="cursor-pointer hover:shadow-md transition-shadow"
                          onClick={() => setLocation(`/analysis/${meal.id}`)}
                        >
                          <CardContent className="p-4">
                            <div className="flex items-start space-x-3">
                              <div className="w-12 h-12 bg-gray-200 rounded-lg flex items-center justify-center">
                                <Camera className="h-5 w-5 text-gray-400" />
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center justify-between">
                                  <h5 className="font-medium text-gray-900">
                                    {meal.analysisResult?.foods?.[0]?.name || 'Food Analysis'}
                                  </h5>
                                  <span className="text-xs text-gray-500">
                                    {formatTime(meal.createdAt.toString())}
                                  </span>
                                </div>
                                <div className="flex items-center space-x-3 mt-2">
                                  <Badge variant="secondary" className="text-xs">
                                    {Math.round(meal.totalCalories)} cal
                                  </Badge>
                                  <span className="text-xs text-green-600">
                                    {Math.round(meal.totalProtein)}g protein
                                  </span>
                                  <span className="text-xs text-amber-600">
                                    {Math.round(meal.totalCarbs)}g carbs
                                  </span>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          )}
        </section>
      </main>

      <BottomNavigation currentPage="history" />
    </div>
  );
}
