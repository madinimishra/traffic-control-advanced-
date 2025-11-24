import { Card, CardContent } from './ui/card';
import { TrendingDown, TrendingUp, Clock, Activity, MapPin, Users } from 'lucide-react';

export function StatsOverview() {
  const stats = [
    {
      icon: Clock,
      label: 'Average Wait Time',
      value: '18.5s',
      change: '-58.9%',
      trend: 'down',
      color: 'text-blue-600',
      bgColor: 'bg-blue-50',
    },
    {
      icon: Activity,
      label: 'Queue Length',
      value: '4.2',
      change: '-50.6%',
      trend: 'down',
      color: 'text-green-600',
      bgColor: 'bg-green-50',
    },
    {
      icon: TrendingUp,
      label: 'Throughput',
      value: '285 veh/hr',
      change: '+137.5%',
      trend: 'up',
      color: 'text-purple-600',
      bgColor: 'bg-purple-50',
    },
    {
      icon: MapPin,
      label: 'Active Intersections',
      value: '6',
      change: 'Multi-agent',
      trend: 'neutral',
      color: 'text-orange-600',
      bgColor: 'bg-orange-50',
    },
    {
      icon: Users,
      label: 'Vehicles Processed',
      value: '1,247',
      change: 'Real-time',
      trend: 'neutral',
      color: 'text-indigo-600',
      bgColor: 'bg-indigo-50',
    },
    {
      icon: Activity,
      label: 'System Efficiency',
      value: '92%',
      change: '+45%',
      trend: 'up',
      color: 'text-emerald-600',
      bgColor: 'bg-emerald-50',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        const TrendIcon = stat.trend === 'down' ? TrendingDown : stat.trend === 'up' ? TrendingUp : Activity;
        
        return (
          <Card key={stat.label} className="border-slate-200">
            <CardContent className="pt-6">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <p className="text-sm text-slate-600">{stat.label}</p>
                  <p className="text-3xl font-semibold text-slate-900">{stat.value}</p>
                  <div className={`flex items-center gap-1 text-sm ${
                    stat.trend === 'down' ? 'text-green-600' : 
                    stat.trend === 'up' ? 'text-blue-600' : 
                    'text-slate-600'
                  }`}>
                    <TrendIcon className="w-4 h-4" />
                    <span>{stat.change}</span>
                  </div>
                </div>
                <div className={`p-3 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
