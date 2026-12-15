import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StatCardProps {
  title: string;
  value: string | number;
  trend?: string;
  trendUp?: boolean;
  icon: React.ReactNode;
}

export function StatCard({ title, value, trend, trendUp, icon }: StatCardProps) {
  return (
    <Card className="bg-white border border-gray-200 rounded-xl shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between p-4 pb-2">
        <CardTitle className="text-sm font-medium text-gray-500">{title}</CardTitle>
        <div className="text-gray-400">{icon}</div>
      </CardHeader>
      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {trend && (
          <div className={`text-xs mt-1 flex items-center gap-1 ${
            trendUp ? 'text-green-600' : 'text-red-600'
          }`}>
            {trendUp ? '▲' : '▼'} {trend}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
