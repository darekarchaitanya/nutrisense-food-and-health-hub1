import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface NutritionCardProps {
  value: number;
  label: string;
  unit?: string;
  color: 'green' | 'blue' | 'amber' | 'purple';
}

export default function NutritionCard({ value, label, unit = '', color }: NutritionCardProps) {
  const colorClasses = {
    green: 'nutri-stat-green',
    blue: 'nutri-stat-blue',
    amber: 'nutri-stat-amber',
    purple: 'nutri-stat-purple',
  };

  return (
    <Card className={cn('nutri-stat-card', colorClasses[color])}>
      <CardContent className="p-4 text-center">
        <div className="text-2xl font-bold">
          {value}{unit}
        </div>
        <div className="text-sm opacity-80">
          {label}
        </div>
      </CardContent>
    </Card>
  );
}
