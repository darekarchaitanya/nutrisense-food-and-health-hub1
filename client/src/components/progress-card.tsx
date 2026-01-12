import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProgressCardProps {
  value: number;
  goal: number;
  label: string;
  unit?: string;
  color: 'green' | 'blue' | 'amber' | 'purple';
}

export default function ProgressCard({ value, goal, label, unit = '', color }: ProgressCardProps) {
  const percentage = Math.min((value / goal) * 100, 100);
  
  const colorClasses = {
    green: 'nutri-stat-green',
    blue: 'nutri-stat-blue',
    amber: 'nutri-stat-amber',
    purple: 'nutri-stat-purple',
  };

  const progressColors = {
    green: 'bg-green-500',
    blue: 'bg-blue-500',
    amber: 'bg-amber-500',
    purple: 'bg-purple-500',
  };

  return (
    <Card className={cn('nutri-stat-card', colorClasses[color])}>
      <CardContent className="p-4">
        <div className="text-2xl font-bold mb-1">
          {value}{unit}
        </div>
        <div className="text-sm opacity-80 mb-2">
          {label}
        </div>
        <div className="text-xs opacity-60 mb-2">
          Goal: {goal}{unit}
        </div>
        <div className="w-full bg-white/20 rounded-full h-1.5">
          <div 
            className={cn('h-1.5 rounded-full transition-all duration-300', progressColors[color])}
            style={{ width: `${percentage}%` }}
          />
        </div>
        <div className="text-xs opacity-60 mt-1">
          {Math.round(percentage)}% of goal
        </div>
      </CardContent>
    </Card>
  );
}
