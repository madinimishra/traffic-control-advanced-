import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Brain, Activity, BarChart3, Network, Zap, Shield } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Intelligence',
      description: 'Advanced reinforcement learning algorithms that continuously learn and adapt to traffic patterns.',
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-900/20 to-cyan-900/20',
    },
    {
      icon: Activity,
      title: 'Real-time Optimization',
      description: 'Monitor and adjust traffic signals dynamically based on current queue lengths and wait times.',
      gradient: 'from-purple-500 to-pink-500',
      bgGradient: 'from-purple-900/20 to-pink-900/20',
    },
    {
      icon: BarChart3,
      title: 'Performance Analytics',
      description: 'Comprehensive metrics tracking including throughput, wait times, and queue analysis.',
      gradient: 'from-emerald-500 to-teal-500',
      bgGradient: 'from-emerald-900/20 to-teal-900/20',
    },
    {
      icon: Network,
      title: 'Multi-Intersection Support',
      description: 'Scale from single intersections to entire city networks with coordinated signal timing.',
      gradient: 'from-orange-500 to-red-500',
      bgGradient: 'from-orange-900/20 to-red-900/20',
    },
    {
      icon: Zap,
      title: 'Adaptive Learning',
      description: 'Continuously improves performance by learning from historical traffic data and patterns.',
      gradient: 'from-blue-500 to-purple-500',
      bgGradient: 'from-blue-900/20 to-purple-900/20',
    },
    {
      icon: Shield,
      title: 'Safety First',
      description: 'Maintains minimum green times and safe transition periods while optimizing traffic flow.',
      gradient: 'from-red-500 to-pink-500',
      bgGradient: 'from-red-900/20 to-pink-900/20',
    },
  ];

  return (
    <div className="space-y-12 px-6 py-16">
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
          Powerful Features for Smart Cities
        </h2>
        <p className="text-slate-400 text-lg">
          Built with cutting-edge AI technology to transform urban traffic management
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <div 
              key={feature.title} 
              className={`group relative bg-gradient-to-br ${feature.bgGradient} p-8 rounded-2xl border border-white/5 hover:border-white/10 transition-all hover:scale-105`}
            >
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-6`}>
                <Icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-white text-xl mb-3">{feature.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}