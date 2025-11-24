import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Slider } from './ui/slider';
import { Play, Pause, RotateCcw, Zap, TrendingUp, Clock, Activity } from 'lucide-react';
import { TrafficDataPoint } from '../utils/dataLoader';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface RealDataSimulationProps {
  data: TrafficDataPoint[];
  isRunning: boolean;
  simulationSpeed: number;
}

interface SimulationState {
  currentIndex: number;
  currentData: TrafficDataPoint;
  history: Array<{
    timestamp: string;
    avgWaitTime: number;
    avgQueueLength: number;
    avgVehicleCount: number;
    totalDensity: number;
  }>;
}

export function RealDataSimulation({ data, isRunning, simulationSpeed }: RealDataSimulationProps) {
  const [simState, setSimState] = useState<SimulationState>({
    currentIndex: 0,
    currentData: data[0],
    history: [],
  });
  const [autoPlay, setAutoPlay] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const intervalRef = useRef<NodeJS.Timeout>();

  // Group data by intersection for current timestep
  const getCurrentIntersectionData = () => {
    const currentTime = simState.currentData.timestamp;
    return data.filter(d => d.timestamp === currentTime);
  };

  // Advance simulation
  const advanceSimulation = () => {
    setSimState(prev => {
      const nextIndex = (prev.currentIndex + 1) % data.length;
      const nextData = data[nextIndex];
      
      // Calculate aggregated metrics for this timestep
      const currentTimeData = data.filter(d => d.timestamp === nextData.timestamp);
      const avgWaitTime = currentTimeData.reduce((sum, d) => sum + d.waitTime, 0) / currentTimeData.length;
      const avgQueueLength = currentTimeData.reduce((sum, d) => sum + d.queueLength, 0) / currentTimeData.length;
      const avgVehicleCount = currentTimeData.reduce((sum, d) => sum + d.vehicleCount, 0) / currentTimeData.length;
      const totalDensity = currentTimeData.reduce((sum, d) => sum + d.trafficDensity, 0) / currentTimeData.length;

      return {
        currentIndex: nextIndex,
        currentData: nextData,
        history: [
          ...prev.history,
          {
            timestamp: nextData.timestamp,
            avgWaitTime,
            avgQueueLength,
            avgVehicleCount,
            totalDensity,
          },
        ].slice(-50), // Keep last 50 points
      };
    });
  };

  // Auto-play effect
  useEffect(() => {
    if (autoPlay && isRunning) {
      const interval = 1000 / (playbackSpeed * simulationSpeed);
      intervalRef.current = setInterval(advanceSimulation, interval);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [autoPlay, isRunning, playbackSpeed, simulationSpeed]);

  // Reset simulation
  const resetSimulation = () => {
    setSimState({
      currentIndex: 0,
      currentData: data[0],
      history: [],
    });
    setAutoPlay(false);
  };

  const currentIntersections = getCurrentIntersectionData();
  const progress = (simState.currentIndex / data.length) * 100;

  return (
    <div className="space-y-6">
      {/* Playback Controls */}
      <Card className="border-0 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white">Live Simulation</h3>
                <p className="text-sm text-emerald-100">
                  {new Date(simState.currentData.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
            <Badge variant="secondary" className="bg-white/20 text-white border-0">
              {simState.currentIndex + 1} / {data.length}
            </Badge>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3 mb-6">
            <Button
              size="lg"
              onClick={() => setAutoPlay(!autoPlay)}
              className={autoPlay ? 'bg-red-600 hover:bg-red-700' : 'bg-white text-slate-900 hover:bg-slate-100'}
            >
              {autoPlay ? (
                <>
                  <Pause className="w-5 h-5 mr-2" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 mr-2" />
                  Play
                </>
              )}
            </Button>

            <Button 
              size="lg" 
              variant="secondary" 
              onClick={advanceSimulation} 
              disabled={autoPlay}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              Step →
            </Button>

            <Button 
              size="lg" 
              variant="secondary" 
              onClick={resetSimulation}
              className="bg-white/20 hover:bg-white/30 text-white border-0"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </div>

          {/* Progress */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm text-white">
              <span>Progress</span>
              <span>{progress.toFixed(0)}%</span>
            </div>
            <div className="w-full h-2 bg-white/20 rounded-full overflow-hidden backdrop-blur-sm">
              <div
                className="h-full bg-white transition-all duration-300 shadow-lg"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Speed Control */}
          <div className="mt-6 space-y-2">
            <div className="flex items-center justify-between text-sm text-white">
              <span>Speed</span>
              <Badge variant="secondary" className="bg-white/20 text-white border-0">{playbackSpeed}x</Badge>
            </div>
            <Slider
              value={[playbackSpeed]}
              onValueChange={(value) => setPlaybackSpeed(value[0])}
              min={0.25}
              max={4}
              step={0.25}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Current State Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Current Traffic State</CardTitle>
          <CardDescription>
            Real-time view of all intersections at timestamp: {new Date(simState.currentData.timestamp).toLocaleString()}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {currentIntersections.map((intersection, idx) => {
              const signalColor = 
                intersection.signalState === 'green' ? 'bg-green-500' :
                intersection.signalState === 'yellow' ? 'bg-yellow-500' :
                'bg-red-500';
              
              const densityColor =
                intersection.trafficDensity > 0.7 ? 'text-red-600' :
                intersection.trafficDensity > 0.4 ? 'text-yellow-600' :
                'text-green-600';

              return (
                <Card key={idx} className="border-2 hover:shadow-lg transition-shadow">
                  <CardContent className="pt-6">
                    <div className="space-y-4">
                      {/* Header */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                            {intersection.intersectionId}
                          </div>
                          <span className="font-medium">Int {intersection.intersectionId}</span>
                        </div>
                        <div className={`w-6 h-6 rounded-full ${signalColor} animate-pulse shadow-lg`} />
                      </div>

                      {/* Metrics */}
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600">Vehicles:</span>
                          <span className="font-bold text-blue-900">{intersection.vehicleCount}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600">Wait Time:</span>
                          <span className="font-bold text-orange-900">{intersection.waitTime.toFixed(1)}s</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600">Queue:</span>
                          <span className="font-bold text-purple-900">{intersection.queueLength}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600">Density:</span>
                          <span className={`font-bold ${densityColor}`}>
                            {(intersection.trafficDensity * 100).toFixed(0)}%
                          </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-slate-600">Signal:</span>
                          <Badge variant="outline" className="capitalize">
                            {intersection.signalState}
                          </Badge>
                        </div>
                      </div>

                      {/* Density Bar */}
                      <div className="space-y-1">
                        <div className="text-xs text-slate-500">Traffic Density</div>
                        <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full transition-all duration-500 ${
                              intersection.trafficDensity > 0.7 ? 'bg-red-500' :
                              intersection.trafficDensity > 0.4 ? 'bg-yellow-500' :
                              'bg-green-500'
                            }`}
                            style={{ width: `${intersection.trafficDensity * 100}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Historical Charts */}
      {simState.history.length > 0 && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-green-600" />
                Average Wait Time Over Simulation
              </CardTitle>
              <CardDescription>
                How wait times evolved as the simulation progressed
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={simState.history}>
                  <defs>
                    <linearGradient id="waitGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="timestamp" 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
                    tickFormatter={(value) => new Date(value).toLocaleTimeString()}
                  />
                  <YAxis 
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                    label={{ value: 'Wait Time (s)', angle: -90, position: 'insideLeft' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                  />
                  <Area
                    type="monotone"
                    dataKey="avgWaitTime"
                    stroke="#ef4444"
                    strokeWidth={2}
                    fill="url(#waitGradient)"
                    name="Avg Wait Time (s)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-600" />
                Traffic Metrics Timeline
              </CardTitle>
              <CardDescription>
                Vehicle count and queue length progression
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={simState.history}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="timestamp" 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
                    tickFormatter={(value) => new Date(value).toLocaleTimeString()}
                  />
                  <YAxis 
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="avgVehicleCount"
                    stroke="#3b82f6"
                    strokeWidth={2}
                    dot={{ fill: '#3b82f6', r: 3 }}
                    name="Avg Vehicles"
                  />
                  <Line
                    type="monotone"
                    dataKey="avgQueueLength"
                    stroke="#f59e0b"
                    strokeWidth={2}
                    dot={{ fill: '#f59e0b', r: 3 }}
                    name="Avg Queue"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Traffic Density Heatmap</CardTitle>
              <CardDescription>
                Overall traffic density across all intersections
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <AreaChart data={simState.history}>
                  <defs>
                    <linearGradient id="densityGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="timestamp" 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
                    tickFormatter={(value) => new Date(value).toLocaleTimeString()}
                  />
                  <YAxis 
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                    domain={[0, 1]}
                    tickFormatter={(value) => `${(value * 100).toFixed(0)}%`}
                  />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                    labelFormatter={(value) => new Date(value).toLocaleString()}
                    formatter={(value: number) => `${(value * 100).toFixed(1)}%`}
                  />
                  <Area
                    type="monotone"
                    dataKey="totalDensity"
                    stroke="#8b5cf6"
                    strokeWidth={2}
                    fill="url(#densityGradient)"
                    name="Traffic Density"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}

      {/* Summary Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl text-blue-900 mb-1">
                {currentIntersections.reduce((sum, d) => sum + d.vehicleCount, 0)}
              </div>
              <div className="text-sm text-slate-600">Total Vehicles</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl text-orange-900 mb-1">
                {(currentIntersections.reduce((sum, d) => sum + d.waitTime, 0) / currentIntersections.length).toFixed(1)}s
              </div>
              <div className="text-sm text-slate-600">Avg Wait Time</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl text-purple-900 mb-1">
                {currentIntersections.reduce((sum, d) => sum + d.queueLength, 0)}
              </div>
              <div className="text-sm text-slate-600">Total Queue</div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center">
              <div className="text-3xl text-green-900 mb-1">
                {((currentIntersections.reduce((sum, d) => sum + d.trafficDensity, 0) / currentIntersections.length) * 100).toFixed(0)}%
              </div>
              <div className="text-sm text-slate-600">Avg Density</div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}