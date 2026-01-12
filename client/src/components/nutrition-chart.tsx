import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { format } from 'date-fns';

interface NutritionChartProps {
  data: Array<{
    date: string;
    calories: number;
    protein: number;
    carbs: number;
    fat: number;
    mealsCount: number;
  }>;
  type: 'line' | 'bar';
  title: string;
  period: 'daily' | 'weekly' | 'monthly';
}

export default function NutritionChart({ data, type, title, period }: NutritionChartProps) {
  const formatXAxisLabel = (dateStr: string) => {
    if (period === 'daily') {
      return format(new Date(dateStr), 'MM/dd');
    } else if (period === 'weekly') {
      return format(new Date(dateStr), 'MMM dd');
    } else {
      return format(new Date(dateStr), 'MMM dd');
    }
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-gray-200 rounded-lg shadow-lg">
          <p className="font-medium mb-2">{formatXAxisLabel(label)}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} className="text-sm" style={{ color: entry.color }}>
              {entry.name}: {Math.round(entry.value)}{entry.name === 'Calories' ? '' : 'g'}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  const ChartComponent = type === 'line' ? LineChart : BarChart;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <ChartComponent data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis 
                dataKey="date" 
                tickFormatter={formatXAxisLabel}
                fontSize={12}
              />
              <YAxis fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              
              {type === 'line' ? (
                <>
                  <Line 
                    type="monotone" 
                    dataKey="calories" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                    name="Calories"
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="protein" 
                    stroke="#10b981" 
                    strokeWidth={2}
                    name="Protein"
                    dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="carbs" 
                    stroke="#f59e0b" 
                    strokeWidth={2}
                    name="Carbs"
                    dot={{ fill: '#f59e0b', strokeWidth: 2, r: 4 }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="fat" 
                    stroke="#8b5cf6" 
                    strokeWidth={2}
                    name="Fat"
                    dot={{ fill: '#8b5cf6', strokeWidth: 2, r: 4 }}
                  />
                </>
              ) : (
                <>
                  <Bar dataKey="calories" fill="#3b82f6" name="Calories" />
                  <Bar dataKey="protein" fill="#10b981" name="Protein" />
                  <Bar dataKey="carbs" fill="#f59e0b" name="Carbs" />
                  <Bar dataKey="fat" fill="#8b5cf6" name="Fat" />
                </>
              )}
            </ChartComponent>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  );
}