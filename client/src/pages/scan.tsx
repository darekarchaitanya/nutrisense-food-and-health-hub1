import { useState } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, Camera, Image, Upload, Zap, Search, History } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import CameraUpload from "@/components/camera-upload";
import BottomNavigation from "@/components/bottom-navigation";

export default function ScanPage() {
  const [, setLocation] = useLocation();
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const quickActions = [
    {
      icon: Search,
      label: "Search Foods",
      description: "Find nutrition info for any food",
      action: () => setLocation('/search')
    },
    {
      icon: History,
      label: "View History",
      description: "See your past meals and progress",
      action: () => setLocation('/history')
    },
    {
      icon: Zap,
      label: "Quick Add",
      description: "Manually add common foods",
      action: () => setLocation('/search')
    }
  ];

  const scanningTips = [
    "Hold your phone steady for clearer photos",
    "Ensure good lighting for best results",
    "Include the entire meal in the frame",
    "Multiple angles can improve accuracy"
  ];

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
        <h1 className="text-xl font-bold">Scan Food</h1>
        <div className="w-10" /> {/* Spacer */}
      </header>

      {/* Main Content */}
      <main className="pb-20">
        {/* Camera Section */}
        <section className="nutri-gradient text-white p-6 text-center">
          <div className="mb-6">
            <Camera className="h-16 w-16 mx-auto mb-4 text-white" />
            <h2 className="text-2xl font-bold mb-2">AI Food Analysis</h2>
            <p className="text-green-100">
              Take a photo and get instant nutrition information powered by AI
            </p>
          </div>
          
          <CameraUpload />
        </section>

        {/* Features Section */}
        <section className="p-6 bg-white">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Why Use Food Scanning?
          </h2>
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Zap className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-medium mb-1">Instant Analysis</h3>
                <p className="text-sm text-gray-600">
                  Get nutrition facts in seconds with AI-powered food recognition
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <Camera className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-medium mb-1">Accurate Results</h3>
                <p className="text-sm text-gray-600">
                  Advanced AI identifies foods and provides detailed nutritional breakdowns
                </p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 text-center">
                <History className="h-8 w-8 text-primary mx-auto mb-2" />
                <h3 className="font-medium mb-1">Track Progress</h3>
                <p className="text-sm text-gray-600">
                  Build a history of your meals and monitor your nutrition goals
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Quick Actions */}
        <section className="p-6 bg-gray-50">
          <h2 className="text-lg font-semibold mb-4">Quick Actions</h2>
          <div className="space-y-3">
            {quickActions.map((action, index) => (
              <Card key={index} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <Button
                    variant="ghost"
                    className="w-full justify-start h-auto p-0"
                    onClick={action.action}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <action.icon className="h-5 w-5 text-primary" />
                      </div>
                      <div className="text-left">
                        <h3 className="font-medium">{action.label}</h3>
                        <p className="text-sm text-gray-500">{action.description}</p>
                      </div>
                    </div>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Scanning Tips */}
        <section className="p-6 bg-white">
          <h2 className="text-lg font-semibold mb-4">Scanning Tips</h2>
          <div className="space-y-3">
            {scanningTips.map((tip, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <p className="text-sm text-gray-600">{tip}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Bottom Navigation */}
      <BottomNavigation currentPage="scan" />
    </div>
  );
}