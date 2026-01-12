import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, User, Target, Bell, Info, Settings, Award, TrendingUp, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import BottomNavigation from "@/components/bottom-navigation";

export default function ProfilePage() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [userInfo, setUserInfo] = useState({
    name: "Sahil",
    age: 21,
    weight: 55,
    height: 180,
    activityLevel: "moderate"
  });

  const [goals, setGoals] = useState({
    calories: 2000,
    protein: 150,
    carbs: 250,
    fat: 65
  });

  const [notifications, setNotifications] = useState({
    mealReminders: true,
    goalAlerts: true,
    weeklyReports: false
  });

  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [isSavingGoals, setIsSavingGoals] = useState(false);

  const achievements = [
    { icon: Award, title: "First Scan", description: "Completed your first food scan" },
    { icon: TrendingUp, title: "Week Streak", description: "Tracked meals for 7 days" },
    { icon: Target, title: "Goal Achiever", description: "Met your daily protein goal" },
    { icon: Calendar, title: "Consistent Tracker", description: "Logged meals for 30 days" }
  ];

  const stats = [
    { label: "Meals Scanned", value: "45", change: "+5 this week" },
    { label: "Days Tracked", value: "28", change: "4 week streak" },
    { label: "Avg Daily Calories", value: "1,985", change: "Within goal" },
    { label: "Favorite Food", value: "Rice & Dal", change: "Scanned 8 times" }
  ];

  // Load existing profile data
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const response = await fetch('/api/profile?userId=default_user');
        if (response.ok) {
          const profile = await response.json();
          setUserInfo({
            name: profile.name,
            age: profile.age,
            weight: profile.weight,
            height: profile.height,
            activityLevel: profile.activityLevel
          });
        }
      } catch (error) {
        console.error('Failed to load profile:', error);
      }
    };

    const loadGoals = async () => {
      try {
        const response = await fetch('/api/nutrition/daily?userId=default_user');
        if (response.ok) {
          const nutrition = await response.json();
          // Load goals from nutrition summary or use defaults
          setGoals({
            calories: nutrition.goals?.dailyCalories || 2000,
            protein: nutrition.goals?.dailyProtein || 150,
            carbs: nutrition.goals?.dailyCarbs || 250,
            fat: nutrition.goals?.dailyFat || 65
          });
        }
      } catch (error) {
        console.error('Failed to load goals:', error);
      }
    };

    loadProfile();
    loadGoals();
  }, []);

  const handleSaveProfile = async () => {
    setIsSavingProfile(true);
    try {
      const response = await fetch('/api/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'default_user',
          name: userInfo.name,
          age: userInfo.age,
          weight: userInfo.weight,
          height: userInfo.height,
          activityLevel: userInfo.activityLevel
        }),
      });

      if (response.ok) {
        toast({
          title: "Profile Updated",
          description: "Your profile has been saved successfully!",
        });
        console.log("Saving profile:", userInfo);
      } else {
        throw new Error('Failed to save profile');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      toast({
        title: "Error",
        description: "Failed to save profile. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSavingProfile(false);
    }
  };

  const handleSaveGoals = async () => {
    setIsSavingGoals(true);
    try {
      const response = await fetch('/api/nutrition/goals', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: 'default_user',
          dailyCalories: goals.calories,
          dailyProtein: goals.protein,
          dailyCarbs: goals.carbs,
          dailyFat: goals.fat
        }),
      });

      if (response.ok) {
        toast({
          title: "Goals Updated",
          description: "Your nutrition goals have been saved successfully!",
        });
        console.log("Saving goals:", goals);
      } else {
        throw new Error('Failed to save goals');
      }
    } catch (error) {
      console.error('Error saving goals:', error);
      toast({
        title: "Error",
        description: "Failed to save goals. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsSavingGoals(false);
    }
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
        <h1 className="text-xl font-bold">Profile</h1>
        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* Profile Info */}
        <section className="p-6 bg-white">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5" />
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    value={userInfo.name}
                    onChange={(e) => setUserInfo({...userInfo, name: e.target.value})}
                  />
                </div>
                <div>
                  <Label htmlFor="age">Age</Label>
                  <Input
                    id="age"
                    type="number"
                    value={userInfo.age || ''}
                    onChange={(e) => setUserInfo({...userInfo, age: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="weight">Weight (kg)</Label>
                  <Input
                    id="weight"
                    type="number"
                    value={userInfo.weight || ''}
                    onChange={(e) => setUserInfo({...userInfo, weight: parseFloat(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="height">Height (cm)</Label>
                  <Input
                    id="height"
                    type="number"
                    value={userInfo.height || ''}
                    onChange={(e) => setUserInfo({...userInfo, height: parseFloat(e.target.value) || 0})}
                  />
                </div>
              </div>
              <Button onClick={handleSaveProfile} className="w-full" disabled={isSavingProfile}>
                {isSavingProfile ? "Saving..." : "Save Profile"}
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Nutrition Goals */}
        <section className="p-6 bg-gray-50">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="h-5 w-5" />
                <span>Daily Nutrition Goals</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="calories">Calories</Label>
                  <Input
                    id="calories"
                    type="number"
                    value={goals.calories || ''}
                    onChange={(e) => setGoals({...goals, calories: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="protein">Protein (g)</Label>
                  <Input
                    id="protein"
                    type="number"
                    value={goals.protein || ''}
                    onChange={(e) => setGoals({...goals, protein: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="carbs">Carbs (g)</Label>
                  <Input
                    id="carbs"
                    type="number"
                    value={goals.carbs || ''}
                    onChange={(e) => setGoals({...goals, carbs: parseInt(e.target.value) || 0})}
                  />
                </div>
                <div>
                  <Label htmlFor="fat">Fat (g)</Label>
                  <Input
                    id="fat"
                    type="number"
                    value={goals.fat || ''}
                    onChange={(e) => setGoals({...goals, fat: parseInt(e.target.value) || 0})}
                  />
                </div>
              </div>
              <Button onClick={handleSaveGoals} className="w-full" disabled={isSavingGoals}>
                {isSavingGoals ? "Saving..." : "Save Goals"}
              </Button>
            </CardContent>
          </Card>
        </section>

        {/* Statistics */}
        <section className="p-6 bg-white">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5" />
                <span>Your Statistics</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm font-medium">{stat.label}</div>
                    <div className="text-xs text-gray-500">{stat.change}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Achievements */}
        <section className="p-6 bg-gray-50">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5" />
                <span>Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                      <achievement.icon className="h-5 w-5 text-yellow-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-medium text-sm">{achievement.title}</h3>
                      <p className="text-xs text-gray-500">{achievement.description}</p>
                    </div>
                    <Badge variant="secondary">Earned</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Notifications */}
        <section className="p-6 bg-white">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <span>Notifications</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Meal Reminders</Label>
                  <p className="text-xs text-gray-500">Get reminded to log your meals</p>
                </div>
                <Switch
                  checked={notifications.mealReminders}
                  onCheckedChange={(checked) => setNotifications({...notifications, mealReminders: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Goal Alerts</Label>
                  <p className="text-xs text-gray-500">Notifications when you reach goals</p>
                </div>
                <Switch
                  checked={notifications.goalAlerts}
                  onCheckedChange={(checked) => setNotifications({...notifications, goalAlerts: checked})}
                />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <Label className="text-sm font-medium">Weekly Reports</Label>
                  <p className="text-xs text-gray-500">Summary of your weekly progress</p>
                </div>
                <Switch
                  checked={notifications.weeklyReports}
                  onCheckedChange={(checked) => setNotifications({...notifications, weeklyReports: checked})}
                />
              </div>
            </CardContent>
          </Card>
        </section>

        {/* App Info */}
        <section className="p-6 bg-gray-50">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Info className="h-5 w-5" />
                <span>App Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Version</span>
                <span className="text-sm text-gray-500">1.0.0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Build</span>
                <span className="text-sm text-gray-500">2024.01.17</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">AI Model</span>
                <span className="text-sm text-gray-500">Gemini 2.5 Flash</span>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="profile" />
    </div>
  );
}