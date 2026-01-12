import { X, Save, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import NutritionCard from "./nutrition-card";
import type { FoodAnalysisResult } from "@shared/schema";

interface FoodAnalysisModalProps {
  isOpen: boolean;
  onClose: () => void;
  analysisResult: FoodAnalysisResult | null;
  onSave: () => void;
  onAskAI: () => void;
}

export default function FoodAnalysisModal({ 
  isOpen, 
  onClose, 
  analysisResult, 
  onSave, 
  onAskAI 
}: FoodAnalysisModalProps) {
  if (!isOpen || !analysisResult) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-end justify-center z-50">
      <div className="bg-white rounded-t-3xl w-full max-w-md mx-auto max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold">Food Analysis Results</h3>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-5 w-5" />
            </Button>
          </div>
          
          <div className="space-y-4">
            {/* Identified Foods */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold text-blue-900 mb-2">Identified Foods</h4>
                <ul className="space-y-1 text-sm text-blue-800">
                  {analysisResult.foods.map((food, index) => (
                    <li key={index}>
                      • {food.name} ({food.quantity} {food.unit})
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
            
            {/* Nutrition Summary */}
            <div className="grid grid-cols-2 gap-4">
              <NutritionCard 
                value={Math.round(analysisResult.totalCalories)}
                label="Calories"
                color="green"
              />
              <NutritionCard 
                value={Math.round(analysisResult.totalProtein)}
                label="Protein"
                unit="g"
                color="blue"
              />
              <NutritionCard 
                value={Math.round(analysisResult.totalCarbs)}
                label="Carbs"
                unit="g"
                color="amber"
              />
              <NutritionCard 
                value={Math.round(analysisResult.totalFat)}
                label="Fat"
                unit="g"
                color="purple"
              />
            </div>
            
            {/* Nutrition Highlights */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold text-gray-900 mb-2">Nutrition Highlights</h4>
                <div className="space-y-2 text-sm text-gray-700">
                  {analysisResult.highlights.map((highlight, index) => (
                    <div key={index} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-2 flex-shrink-0" />
                      {highlight}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
            
            {/* Action Buttons */}
            <div className="flex space-x-3">
              <Button onClick={onSave} className="flex-1">
                <Save className="h-4 w-4 mr-2" />
                Save to Diary
              </Button>
              <Button onClick={onAskAI} variant="outline" className="flex-1">
                <MessageSquare className="h-4 w-4 mr-2" />
                Ask AI
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
