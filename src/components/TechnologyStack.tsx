import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Code2, Database, Cpu, Layers } from 'lucide-react';

export function TechnologyStack() {
  const techCategories = [
    {
      icon: Cpu,
      title: 'AI & Machine Learning',
      description: 'Advanced reinforcement learning algorithms for optimal decision making',
      technologies: ['Deep Q-Network (DQN)', 'Multi-Agent RL', 'Experience Replay', 'Epsilon-Greedy Policy'],
      color: 'text-blue-600 bg-blue-50',
    },
    {
      icon: Database,
      title: 'Data Processing',
      description: 'Real-time processing of sensor data and traffic patterns',
      technologies: ['Real-time Analytics', 'Time-Series Data', 'Local Dataset Training', 'Custom Data Pipeline'],
      color: 'text-green-600 bg-green-50',
    },
    {
      icon: Layers,
      title: 'System Architecture',
      description: 'Distributed and scalable infrastructure for reliability',
      technologies: ['Microservices', 'Event-driven', 'Cloud-native', 'Edge Computing'],
      color: 'text-purple-600 bg-purple-50',
    },
    {
      icon: Code2,
      title: 'Integration',
      description: 'Seamless integration with existing traffic infrastructure',
      technologies: ['REST APIs', 'MQTT Protocol', 'Traffic Controllers', 'Camera Systems'],
      color: 'text-orange-600 bg-orange-50',
    },
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-3 max-w-3xl mx-auto">
        <h2 className="text-slate-900">Technology Stack</h2>
        <p className="text-slate-600 text-lg">
          Built on proven technologies and cutting-edge AI research for reliable, 
          scalable traffic management.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {techCategories.map((category) => {
          const Icon = category.icon;
          return (
            <Card key={category.title} className="border-slate-200">
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center mb-3`}>
                  <Icon className="w-6 h-6" />
                </div>
                <CardTitle>{category.title}</CardTitle>
                <CardDescription className="text-base">
                  {category.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.technologies.map((tech) => (
                    <Badge key={tech} variant="secondary" className="text-xs">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
