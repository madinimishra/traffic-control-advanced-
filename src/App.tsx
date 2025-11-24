import { useState, useRef } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Separator } from './components/ui/separator';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './components/ui/dialog';
import { ScrollArea } from './components/ui/scroll-area';
import { TrafficIntersection } from './components/TrafficIntersection';
import { MetricsDashboard } from './components/MetricsDashboard';
import { DatasetComparison } from './components/DatasetComparison';
import { DatasetUploader } from './components/DatasetUploader';
import { DatasetVisualization } from './components/DatasetVisualization';
import { DatasetInstructions } from './components/DatasetInstructions';
import { SimulationControls } from './components/SimulationControls';
import { TrafficFlow } from './components/TrafficFlow';
import { NetworkTopology } from './components/NetworkTopology';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { StatsOverview } from './components/StatsOverview';
import { TechnologyStack } from './components/TechnologyStack';
import { UseCases } from './components/UseCases';
import { Footer } from './components/Footer';
import { SimulationExplainer } from './components/SimulationExplainer';
import { QuickGuide } from './components/QuickGuide';
import { Activity, Brain, Database, Network, ChevronDown, HelpCircle, Share2, Upload } from 'lucide-react';
import { Button } from './components/ui/button';
import { TrafficDataPoint } from './utils/dataLoader';
import { RealDataSimulation } from './components/RealDataSimulation';

export default function App() {
  const [isRunning, setIsRunning] = useState(false);
  const [simulationSpeed, setSimulationSpeed] = useState(1);
  const [learningRate, setLearningRate] = useState(0.001);
  const [realDataset, setRealDataset] = useState<TrafficDataPoint[] | null>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);

  const scrollToDashboard = () => {
    dashboardRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleDatasetLoaded = (data: TrafficDataPoint[]) => {
    setRealDataset(data);
  };

  return (
    <div className="min-h-screen bg-[#0a1628]">
      {/* Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0f1d35]/95 backdrop-blur-sm border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-xl text-white">TrafficIQ</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-slate-300 hover:text-white transition-colors text-sm">Features</a>
              <a href="#technology" className="text-slate-300 hover:text-white transition-colors text-sm">Technology</a>
              <a href="#use-cases" className="text-slate-300 hover:text-white transition-colors text-sm">Demo</a>
              <Button onClick={scrollToDashboard} className="bg-emerald-500 hover:bg-emerald-600 text-white">
                Try Demo
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="pt-20">
        {/* Hero Section */}
        <section className="relative py-24 px-6 overflow-hidden">
          {/* Gradient Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-purple-600/10" />
          
          <div className="max-w-6xl mx-auto text-center relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 mb-8">
              <Activity className="w-4 h-4 text-blue-400" />
              <span className="text-sm text-blue-300">Next-Generation Traffic Management</span>
            </div>
            
            <h1 className="text-5xl md:text-7xl mb-6">
              <span className="text-white">Revolutionize Urban </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">Traffic</span>
              <br />
              <span className="text-white">with </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-300">AI-Powered Signals</span>
            </h1>
            
            <p className="text-slate-300 text-xl mb-12 max-w-3xl mx-auto">
              Reduce congestion by up to 40% with our adaptive reinforcement learning algorithms
              that optimize traffic flow in real-time, improving urban mobility and reducing emissions.
            </p>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-8 rounded-2xl border border-white/5">
                <div className="text-emerald-400 text-5xl mb-3">40%</div>
                <div className="text-slate-400 text-sm">Average Wait Time Reduction</div>
              </div>
              <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-8 rounded-2xl border border-white/5">
                <div className="text-blue-400 text-5xl mb-3">25%</div>
                <div className="text-slate-400 text-sm">Increase in Throughput</div>
              </div>
              <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-8 rounded-2xl border border-white/5">
                <div className="text-purple-400 text-5xl mb-3">Real-time</div>
                <div className="text-slate-400 text-sm">Adaptive Signal Timing</div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                onClick={scrollToDashboard}
                className="bg-blue-600 hover:bg-blue-700 text-white px-8"
              >
                Try Interactive Demo →
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-slate-600 text-slate-300 hover:bg-slate-800 hover:text-white px-8"
              >
                Learn More
              </Button>
            </div>
          </div>
        </section>

        {/* Quick Stats Overview */}
        <section>
          <StatsOverview />
        </section>

        {/* Features Section */}
        <section id="features">
          <FeaturesSection />
        </section>

        {/* Dashboard Section */}
        <section ref={dashboardRef} className="scroll-mt-24 px-6 py-16">
          <div className="max-w-7xl mx-auto space-y-8">
            {/* Dashboard Header */}
            <div className="text-center space-y-4 max-w-3xl mx-auto">
              <h2 className="text-4xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
                Interactive Dashboard
              </h2>
              <p className="text-slate-400 text-lg">
                Experience our multi-agent reinforcement learning system in action
              </p>
            </div>

            {/* Quick Guide */}
            <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-8 rounded-2xl border border-white/5">
              <QuickGuide />
            </div>

            {/* Simulation Controls */}
            <SimulationControls
              isRunning={isRunning}
              setIsRunning={setIsRunning}
              simulationSpeed={simulationSpeed}
              setSimulationSpeed={setSimulationSpeed}
              learningRate={learningRate}
              setLearningRate={setLearningRate}
            />

            {/* Main Dashboard Tabs */}
            <Tabs defaultValue="simulation" className="space-y-6">
              <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] rounded-2xl p-2 border border-white/5">
                <TabsList className="grid w-full grid-cols-5 bg-transparent">
                  <TabsTrigger value="simulation" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                    <Network className="w-4 h-4" />
                    <span className="hidden sm:inline">Simulation</span>
                  </TabsTrigger>
                  <TabsTrigger value="metrics" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                    <Activity className="w-4 h-4" />
                    <span className="hidden sm:inline">Metrics</span>
                  </TabsTrigger>
                  <TabsTrigger value="traffic" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                    <Activity className="w-4 h-4" />
                    <span className="hidden sm:inline">Traffic Flow</span>
                  </TabsTrigger>
                  <TabsTrigger value="network" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                    <Share2 className="w-4 h-4" />
                    <span className="hidden sm:inline">Network</span>
                  </TabsTrigger>
                  <TabsTrigger value="datasets" className="gap-2 data-[state=active]:bg-blue-600 data-[state=active]:text-white text-slate-400">
                    <Database className="w-4 h-4" />
                    <span className="hidden sm:inline">Datasets</span>
                  </TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="simulation" className="space-y-6">
                <Card className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] border border-white/5 shadow-2xl">
                  <CardHeader>
                    <CardTitle className="text-white">Multi-Intersection Traffic Network</CardTitle>
                    <CardDescription className="text-slate-400">
                      Real-time visualization of RL agents controlling traffic signals
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <TrafficIntersection isRunning={isRunning} simulationSpeed={simulationSpeed} />
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="metrics" className="space-y-6">
                <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-6 rounded-2xl border border-white/5">
                  <MetricsDashboard isRunning={isRunning} />
                </div>
              </TabsContent>

              <TabsContent value="traffic" className="space-y-6">
                <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-6 rounded-2xl border border-white/5">
                  <TrafficFlow isRunning={isRunning} simulationSpeed={simulationSpeed} />
                </div>
              </TabsContent>

              <TabsContent value="network" className="space-y-6">
                <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] p-6 rounded-2xl border border-white/5">
                  <NetworkTopology isRunning={isRunning} />
                </div>
              </TabsContent>

              <TabsContent value="datasets" className="space-y-6">
                <DatasetInstructions />
                <DatasetComparison />
                <DatasetUploader onDatasetLoaded={handleDatasetLoaded} />
                {realDataset && (
                  <>
                    <DatasetVisualization data={realDataset} />
                    <Card className="border-0 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 p-[2px] shadow-xl">
                      <div className="bg-gradient-to-br from-[#1a2847] to-[#0f1d35] rounded-lg p-6">
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center shadow-lg">
                            <Activity className="w-6 h-6 text-white" />
                          </div>
                          <div>
                            <h3 className="text-white">Live Data Simulation</h3>
                            <p className="text-sm text-slate-400">Watch your data replay in real-time</p>
                          </div>
                        </div>
                      </div>
                    </Card>
                    <RealDataSimulation 
                      data={realDataset} 
                      isRunning={isRunning}
                      simulationSpeed={simulationSpeed}
                    />
                  </>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </section>

        {/* Technology Stack Section */}
        <section id="technology" className="px-6 py-16">
          <TechnologyStack />
        </section>

        {/* Use Cases Section */}
        <section id="use-cases" className="px-6 py-16">
          <UseCases />
        </section>

        {/* CTA Section */}
        <section className="px-6 py-16">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-blue-600 to-purple-600 p-12 rounded-3xl text-center space-y-6 shadow-2xl">
              <h2 className="text-white text-3xl md:text-4xl">Ready to Transform Your City's Traffic?</h2>
              <p className="text-blue-100 text-lg max-w-2xl mx-auto">
                Join leading cities in implementing AI-powered traffic management
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button size="lg" className="bg-white text-blue-600 hover:bg-slate-100 px-8">
                  Schedule Demo
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10 px-8">
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}