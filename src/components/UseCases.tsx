import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Building2, Briefcase, Construction, Calendar } from 'lucide-react';

export function UseCases() {
  const useCases = [
    {
      icon: Building2,
      title: 'Urban Centers',
      description: 'Optimize traffic flow in dense city centers during peak hours',
      benefits: ['Reduce commute times', 'Lower emissions', 'Improve quality of life'],
      stat: '45% reduction in congestion',
    },
    {
      icon: Briefcase,
      title: 'Business Districts',
      description: 'Handle high-volume traffic during business hours efficiently',
      benefits: ['Faster deliveries', 'Better parking access', 'Economic growth'],
      stat: '60% faster average speeds',
    },
    {
      icon: Construction,
      title: 'Construction Zones',
      description: 'Dynamically adapt to temporary road closures and detours',
      benefits: ['Minimize disruption', 'Safety improvement', 'Adaptive routing'],
      stat: '35% less delay time',
    },
    {
      icon: Calendar,
      title: 'Special Events',
      description: 'Manage traffic surges during concerts, sports, and festivals',
      benefits: ['Crowd management', 'Emergency access', 'Smooth dispersal'],
      stat: '70% faster exit times',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <h2 className="text-slate-900">Real-World Applications</h2>
        <p className="text-slate-600 text-lg">
          From everyday congestion to special events, our system adapts to any urban traffic scenario.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {useCases.map((useCase) => {
          const Icon = useCase.icon;
          return (
            <Card key={useCase.title} className="border-slate-200 hover:shadow-lg transition-all">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mb-3">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-sm font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
                    {useCase.stat}
                  </span>
                </div>
                <CardTitle>{useCase.title}</CardTitle>
                <CardDescription className="text-base">
                  {useCase.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {useCase.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-center gap-2 text-sm text-slate-600">
                      <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
