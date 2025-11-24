import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ArrowRight, Play, Zap } from 'lucide-react';

export function HeroSection({ onGetStarted }: { onGetStarted: () => void }) {
  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-12 md:p-16 lg:p-20 shadow-2xl">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-white/5 [mask-image:radial-gradient(ellipse_at_center,transparent_20%,black)]" />
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-br from-blue-400/20 to-transparent rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-indigo-400/20 to-transparent rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
        <Badge className="bg-white/10 text-white border-white/20 backdrop-blur-sm">
          <Zap className="w-3 h-3 mr-1" />
          AI-Powered Traffic Optimization
        </Badge>
        
        <h1 className="text-white text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          Intelligent Traffic Signal Control for Modern Cities
        </h1>
        
        <p className="text-blue-100 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Leverage multi-agent reinforcement learning to reduce congestion by up to 60%, 
          cut waiting times in half, and improve traffic flow across your entire urban network.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
          <Button
            size="lg"
            onClick={onGetStarted}
            className="bg-white text-blue-700 hover:bg-blue-50 shadow-lg hover:shadow-xl transition-all"
          >
            <Play className="w-5 h-5 mr-2" />
            Launch Live Demo
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="border-white/30 text-white hover:bg-white/10 backdrop-blur-sm"
          >
            Learn More
          </Button>
        </div>
        
        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 pt-12 border-t border-white/10">
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white">60%</div>
            <div className="text-blue-200 text-sm md:text-base mt-1">Congestion Reduction</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white">137%</div>
            <div className="text-blue-200 text-sm md:text-base mt-1">Throughput Increase</div>
          </div>
          <div>
            <div className="text-3xl md:text-4xl font-bold text-white">24/7</div>
            <div className="text-blue-200 text-sm md:text-base mt-1">Real-Time Learning</div>
          </div>
        </div>
      </div>
    </div>
  );
}
