import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { LineChart, Line, BarChart, Bar, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';
import { TrendingDown, TrendingUp, Clock, Activity, Zap, Target, Award } from 'lucide-react';
import { motion } from 'motion/react';

interface MetricsDashboardProps {
  isRunning: boolean;
}

export function MetricsDashboard({ isRunning }: MetricsDashboardProps) {
  const [performanceData, setPerformanceData] = useState([
    { episode: 0, avgWaitTime: 45, queueLength: 8.5, throughput: 120, reward: 0 },
  ]);

  const [currentMetrics, setCurrentMetrics] = useState({
    avgWaitTime: 18.5,
    totalVehicles: 1247,
    avgQueueLength: 4.2,
    throughput: 285,
    rewardScore: 234,
  });

  const [agentMetrics, setAgentMetrics] = useState([
    { agent: 'Agent 1', reward: 245, efficiency: 92, waitTime: 15, queueLength: 3 },
    { agent: 'Agent 2', reward: 198, efficiency: 78, waitTime: 22, queueLength: 5 },
    { agent: 'Agent 3', reward: 267, efficiency: 95, waitTime: 12, queueLength: 2 },
    { agent: 'Agent 4', reward: 178, efficiency: 71, waitTime: 28, queueLength: 7 },
    { agent: 'Agent 5', reward: 234, efficiency: 88, waitTime: 16, queueLength: 4 },
    { agent: 'Agent 6', reward: 212, efficiency: 84, waitTime: 19, queueLength: 4 },
  ]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setPerformanceData(prev => {
        const lastEpisode = prev[prev.length - 1];
        const newEpisode = {
          episode: lastEpisode.episode + 1,
          avgWaitTime: Math.max(10, lastEpisode.avgWaitTime - Math.random() * 2),
          queueLength: Math.max(2, lastEpisode.queueLength - Math.random() * 0.3),
          throughput: Math.min(350, lastEpisode.throughput + Math.random() * 5),
          reward: Math.min(300, lastEpisode.reward + Math.random() * 15),
        };
        
        const updated = [...prev, newEpisode];
        return updated.slice(-20);
      });

      setCurrentMetrics(prev => ({
        avgWaitTime: Math.max(10, prev.avgWaitTime - Math.random() * 0.5 + Math.random() * 0.3),
        totalVehicles: prev.totalVehicles + Math.floor(Math.random() * 10),
        avgQueueLength: Math.max(2, prev.avgQueueLength - Math.random() * 0.2 + Math.random() * 0.15),
        throughput: Math.min(350, prev.throughput + Math.random() * 2 - Math.random() * 1),
        rewardScore: Math.min(300, prev.rewardScore + Math.random() * 5),
      }));

      setAgentMetrics(prev => prev.map(agent => ({
        ...agent,
        reward: Math.min(300, agent.reward + Math.random() * 3),
        efficiency: Math.max(60, Math.min(98, agent.efficiency + (Math.random() - 0.4) * 2)),
        waitTime: Math.max(8, agent.waitTime - Math.random() * 0.5 + Math.random() * 0.3),
        queueLength: Math.max(1, Math.min(10, agent.queueLength + (Math.random() - 0.6) * 0.5)),
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 90) return 'text-green-600';
    if (efficiency >= 75) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getEfficiencyBg = (efficiency: number) => {
    if (efficiency >= 90) return 'bg-green-100';
    if (efficiency >= 75) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* Enhanced Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-blue-600">Avg Wait Time</CardDescription>
              <CardTitle className="flex items-center gap-2 text-blue-900">
                <Clock className="w-6 h-6 text-blue-600" />
                <span className="text-3xl">{currentMetrics.avgWaitTime.toFixed(1)}</span>
                <span className="text-lg">s</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm">58.9% improvement</span>
              </div>
              <div className="mt-3 h-1 bg-blue-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-blue-600"
                  initial={{ width: 0 }}
                  animate={{ width: '59%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-purple-600">Total Vehicles</CardDescription>
              <CardTitle className="flex items-center gap-2 text-purple-900">
                <Activity className="w-6 h-6 text-purple-600" />
                <span className="text-3xl">{currentMetrics.totalVehicles.toLocaleString()}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-blue-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">Processing continuously</span>
              </div>
              <div className="mt-3 flex gap-1">
                {[...Array(10)].map((_, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 h-1 bg-purple-600 rounded-full"
                    initial={{ scaleY: 0 }}
                    animate={{ scaleY: 1 }}
                    transition={{ delay: i * 0.1 }}
                  />
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Card className="border-orange-200 bg-gradient-to-br from-orange-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-orange-600">Avg Queue Length</CardDescription>
              <CardTitle className="flex items-center gap-2 text-orange-900">
                <Target className="w-6 h-6 text-orange-600" />
                <span className="text-3xl">{currentMetrics.avgQueueLength.toFixed(1)}</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-green-600">
                <TrendingDown className="w-4 h-4" />
                <span className="text-sm">50.6% reduction</span>
              </div>
              <div className="mt-3 h-1 bg-orange-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-orange-600"
                  initial={{ width: 0 }}
                  animate={{ width: '51%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.02 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
            <CardHeader className="pb-3">
              <CardDescription className="text-green-600">Throughput</CardDescription>
              <CardTitle className="flex items-center gap-2 text-green-900">
                <Zap className="w-6 h-6 text-green-600" />
                <span className="text-3xl">{currentMetrics.throughput.toFixed(0)}</span>
                <span className="text-sm">veh/hr</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-green-600">
                <TrendingUp className="w-4 h-4" />
                <span className="text-sm">137.5% increase</span>
              </div>
              <div className="mt-3 h-1 bg-green-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-green-600"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1, ease: "easeOut" }}
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Performance Over Time - Enhanced */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="shadow-lg border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-blue-600" />
              Learning Progress - Wait Time & Queue
            </CardTitle>
            <CardDescription>
              Average wait time and queue length reduction over training episodes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <defs>
                  <linearGradient id="waitTimeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="queueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="episode" 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  yAxisId="left" 
                  stroke="#3b82f6"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right" 
                  stroke="#f59e0b"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Line
                  yAxisId="left"
                  type="monotone"
                  dataKey="avgWaitTime"
                  stroke="#3b82f6"
                  fill="url(#waitTimeGradient)"
                  name="Avg Wait Time (s)"
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="queueLength"
                  stroke="#f59e0b"
                  fill="url(#queueGradient)"
                  name="Avg Queue Length"
                  strokeWidth={3}
                  dot={{ fill: '#f59e0b', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="w-5 h-5 text-purple-600" />
              Reward & Throughput Growth
            </CardTitle>
            <CardDescription>
              Cumulative reward and throughput improvement over time
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="rewardGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="throughputGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="episode"
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="#8b5cf6"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  yAxisId="right" 
                  orientation="right"
                  stroke="#22c55e"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="reward"
                  stroke="#8b5cf6"
                  strokeWidth={3}
                  fill="url(#rewardGradient)"
                  name="Cumulative Reward"
                />
                <Area
                  yAxisId="right"
                  type="monotone"
                  dataKey="throughput"
                  stroke="#22c55e"
                  strokeWidth={3}
                  fill="url(#throughputGradient)"
                  name="Throughput (veh/hr)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Multi-Agent Performance - Enhanced */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 shadow-lg border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-indigo-600" />
              Multi-Agent Performance Comparison
            </CardTitle>
            <CardDescription>
              Individual RL agent cumulative rewards and efficiency scores
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <BarChart data={agentMetrics}>
                <defs>
                  <linearGradient id="rewardBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.6}/>
                  </linearGradient>
                  <linearGradient id="efficiencyBarGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.9}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.6}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="agent"
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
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
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="reward" 
                  fill="url(#rewardBarGradient)" 
                  name="Cumulative Reward"
                  radius={[8, 8, 0, 0]}
                />
                <Bar 
                  dataKey="efficiency" 
                  fill="url(#efficiencyBarGradient)" 
                  name="Efficiency %"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="shadow-lg border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-600" />
              Agent Radar Analysis
            </CardTitle>
            <CardDescription>
              Multi-dimensional performance view
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={350}>
              <RadarChart data={agentMetrics}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis 
                  dataKey="agent" 
                  stroke="#64748b"
                  style={{ fontSize: '11px' }}
                />
                <PolarRadiusAxis 
                  stroke="#64748b"
                  style={{ fontSize: '10px' }}
                />
                <Radar 
                  name="Efficiency" 
                  dataKey="efficiency" 
                  stroke="#22c55e" 
                  fill="#22c55e" 
                  fillOpacity={0.6}
                  strokeWidth={2}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.95)',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }}
                />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Agent Details Grid */}
      <Card className="shadow-lg border-slate-200">
        <CardHeader>
          <CardTitle>Detailed Agent Statistics</CardTitle>
          <CardDescription>
            Real-time performance metrics for each autonomous agent
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {agentMetrics.map((agent, idx) => (
              <motion.div
                key={agent.agent}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className={`p-5 rounded-xl border-2 ${getEfficiencyBg(agent.efficiency)} ${
                  agent.efficiency >= 90 ? 'border-green-300' : 
                  agent.efficiency >= 75 ? 'border-yellow-300' : 
                  'border-red-300'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                      {idx + 1}
                    </div>
                    <span className="text-slate-900">{agent.agent}</span>
                  </div>
                  <div className={`px-3 py-1 rounded-full text-sm ${
                    agent.efficiency >= 90 ? 'bg-green-500 text-white' : 
                    agent.efficiency >= 75 ? 'bg-yellow-500 text-white' : 
                    'bg-red-500 text-white'
                  }`}>
                    {agent.efficiency.toFixed(0)}%
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Reward:</span>
                    <span className="text-slate-900">{agent.reward.toFixed(0)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Wait Time:</span>
                    <span className="text-slate-900">{agent.waitTime.toFixed(1)}s</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-600">Queue:</span>
                    <span className="text-slate-900">{agent.queueLength.toFixed(0)} vehicles</span>
                  </div>
                  <div className="mt-3 h-2 bg-white/50 rounded-full overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        agent.efficiency >= 90 ? 'bg-green-600' : 
                        agent.efficiency >= 75 ? 'bg-yellow-600' : 
                        'bg-red-600'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${agent.efficiency}%` }}
                      transition={{ duration: 1, ease: "easeOut" }}
                    />
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
