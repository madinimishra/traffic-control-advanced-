import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import { TrendingDown, TrendingUp, Navigation, Activity, AlertTriangle } from 'lucide-react';
import { motion } from 'motion/react';

interface TrafficFlowProps {
  isRunning: boolean;
  simulationSpeed: number;
}

export function TrafficFlow({ isRunning, simulationSpeed }: TrafficFlowProps) {
  const [flowData, setFlowData] = useState([
    { time: '00:00', north: 45, south: 52, east: 38, west: 41 },
    { time: '00:10', north: 48, south: 55, east: 42, west: 44 },
    { time: '00:20', north: 52, south: 58, east: 45, west: 47 },
    { time: '00:30', north: 55, south: 62, east: 48, west: 50 },
  ]);

  const [vehicleTypes] = useState([
    { name: 'Cars', value: 68, color: '#3b82f6' },
    { name: 'Buses', value: 12, color: '#f59e0b' },
    { name: 'Motorcycles', value: 15, color: '#22c55e' },
    { name: 'Trucks', value: 5, color: '#ef4444' },
  ]);

  const [congestionData, setCongestionData] = useState([
    { time: '00:00', level: 35, baseline: 65 },
    { time: '00:05', level: 38, baseline: 67 },
    { time: '00:10', level: 42, baseline: 69 },
    { time: '00:15', level: 40, baseline: 68 },
  ]);

  const [peakHourData, setPeakHourData] = useState([
    { hour: '6 AM', traditional: 75, aiOptimized: 45 },
    { hour: '9 AM', traditional: 85, aiOptimized: 52 },
    { hour: '12 PM', traditional: 68, aiOptimized: 42 },
    { hour: '3 PM', traditional: 72, aiOptimized: 46 },
    { hour: '6 PM', traditional: 90, aiOptimized: 55 },
    { hour: '9 PM', traditional: 55, aiOptimized: 35 },
  ]);

  const [directionalStats, setDirectionalStats] = useState({
    north: { current: 48, peak: 65, avg: 45 },
    south: { current: 55, peak: 72, avg: 52 },
    east: { current: 42, peak: 58, avg: 40 },
    west: { current: 47, peak: 61, avg: 44 },
  });

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setFlowData(prev => {
        const last = prev[prev.length - 1];
        const timeNum = parseInt(last.time.split(':')[1]) + 10;
        const newTime = `00:${timeNum.toString().padStart(2, '0')}`;
        
        const newData = {
          time: newTime,
          north: Math.max(20, Math.min(80, last.north + (Math.random() - 0.5) * 10)),
          south: Math.max(20, Math.min(80, last.south + (Math.random() - 0.5) * 10)),
          east: Math.max(20, Math.min(80, last.east + (Math.random() - 0.5) * 10)),
          west: Math.max(20, Math.min(80, last.west + (Math.random() - 0.5) * 10)),
        };
        
        const updated = [...prev, newData];
        return updated.slice(-15);
      });

      setCongestionData(prev => {
        const last = prev[prev.length - 1];
        const timeNum = parseInt(last.time.split(':')[1]) + 5;
        const newTime = `00:${timeNum.toString().padStart(2, '0')}`;
        
        const newData = {
          time: newTime,
          level: Math.max(10, Math.min(90, last.level + (Math.random() - 0.6) * 8)),
          baseline: Math.max(60, Math.min(95, last.baseline + (Math.random() - 0.5) * 3)),
        };
        
        const updated = [...prev, newData];
        return updated.slice(-20);
      });

      setDirectionalStats(prev => ({
        north: { ...prev.north, current: Math.max(20, Math.min(80, prev.north.current + (Math.random() - 0.5) * 5)) },
        south: { ...prev.south, current: Math.max(20, Math.min(80, prev.south.current + (Math.random() - 0.5) * 5)) },
        east: { ...prev.east, current: Math.max(20, Math.min(80, prev.east.current + (Math.random() - 0.5) * 5)) },
        west: { ...prev.west, current: Math.max(20, Math.min(80, prev.west.current + (Math.random() - 0.5) * 5)) },
      }));
    }, 2000 / simulationSpeed);

    return () => clearInterval(interval);
  }, [isRunning, simulationSpeed]);

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white/95 backdrop-blur-sm p-3 rounded-lg shadow-lg border border-slate-200">
          <p className="text-slate-900 mb-2">{label}</p>
          {payload.map((entry: any, index: number) => (
            <p key={index} style={{ color: entry.color }} className="text-sm">
              {entry.name}: {entry.value.toFixed(0)}
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-6">
      {/* Directional Flow Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(directionalStats).map(([direction, stats]) => (
          <motion.div
            key={direction}
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Card className={`border-2 ${
              stats.current > stats.peak * 0.8 ? 'border-red-300 bg-red-50' :
              stats.current > stats.avg * 1.2 ? 'border-yellow-300 bg-yellow-50' :
              'border-green-300 bg-green-50'
            }`}>
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Navigation className={`w-5 h-5 ${
                      direction === 'north' ? 'rotate-0' :
                      direction === 'south' ? 'rotate-180' :
                      direction === 'east' ? 'rotate-90' :
                      'rotate-270'
                    } ${
                      stats.current > stats.peak * 0.8 ? 'text-red-600' :
                      stats.current > stats.avg * 1.2 ? 'text-yellow-600' :
                      'text-green-600'
                    }`} />
                    <span className="text-slate-900 capitalize">{direction}</span>
                  </div>
                  {stats.current > stats.peak * 0.8 && (
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                  )}
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="text-3xl text-slate-900">{stats.current.toFixed(0)}</div>
                  <div className="text-xs text-slate-600">vehicles/min</div>
                  <div className="flex justify-between text-xs text-slate-500">
                    <span>Avg: {stats.avg}</span>
                    <span>Peak: {stats.peak}</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                    <motion.div
                      className={`h-full rounded-full ${
                        stats.current > stats.peak * 0.8 ? 'bg-red-600' :
                        stats.current > stats.avg * 1.2 ? 'bg-yellow-600' :
                        'bg-green-600'
                      }`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(stats.current / stats.peak) * 100}%` }}
                      transition={{ duration: 0.5 }}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Directional Traffic Flow */}
      <Card className="shadow-lg border-slate-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-blue-600" />
            Directional Traffic Flow Over Time
          </CardTitle>
          <CardDescription>
            Real-time vehicle count per direction across all intersections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={flowData}>
              <defs>
                <linearGradient id="northGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="southGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="eastGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                </linearGradient>
                <linearGradient id="westGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a855f7" stopOpacity={0.8}/>
                  <stop offset="95%" stopColor="#a855f7" stopOpacity={0.1}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="time" 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area 
                type="monotone" 
                dataKey="north" 
                stackId="1" 
                stroke="#3b82f6" 
                fill="url(#northGradient)"
                strokeWidth={2}
                name="North" 
              />
              <Area 
                type="monotone" 
                dataKey="south" 
                stackId="1" 
                stroke="#f59e0b" 
                fill="url(#southGradient)"
                strokeWidth={2}
                name="South" 
              />
              <Area 
                type="monotone" 
                dataKey="east" 
                stackId="1" 
                stroke="#22c55e" 
                fill="url(#eastGradient)"
                strokeWidth={2}
                name="East" 
              />
              <Area 
                type="monotone" 
                dataKey="west" 
                stackId="1" 
                stroke="#a855f7" 
                fill="url(#westGradient)"
                strokeWidth={2}
                name="West" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Congestion Level Comparison */}
        <Card className="shadow-lg border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingDown className="w-5 h-5 text-green-600" />
              AI vs Traditional Congestion
            </CardTitle>
            <CardDescription>
              Real-time comparison of AI-optimized vs traditional fixed-timing signals
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={congestionData}>
                <defs>
                  <linearGradient id="aiGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22c55e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#22c55e" stopOpacity={0.1}/>
                  </linearGradient>
                  <linearGradient id="baselineGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0.1}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis 
                  dataKey="time" 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <YAxis 
                  domain={[0, 100]} 
                  stroke="#64748b"
                  style={{ fontSize: '12px' }}
                />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="level"
                  stroke="#22c55e"
                  fill="url(#aiGradient)"
                  strokeWidth={3}
                  name="AI Optimized %"
                  dot={{ fill: '#22c55e', r: 5 }}
                  activeDot={{ r: 7 }}
                />
                <Line
                  type="monotone"
                  dataKey="baseline"
                  stroke="#ef4444"
                  fill="url(#baselineGradient)"
                  strokeWidth={3}
                  strokeDasharray="5 5"
                  name="Traditional %"
                  dot={{ fill: '#ef4444', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
              <div className="flex items-center gap-2 text-green-700">
                <TrendingDown className="w-5 h-5" />
                <span>
                  Average reduction: {
                    ((congestionData[congestionData.length - 1].baseline - 
                      congestionData[congestionData.length - 1].level) / 
                      congestionData[congestionData.length - 1].baseline * 100).toFixed(1)
                  }%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vehicle Type Distribution */}
        <Card className="shadow-lg border-slate-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-purple-600" />
              Vehicle Type Distribution
            </CardTitle>
            <CardDescription>
              Heterogeneous vehicle mix in the network
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={vehicleTypes}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value, cx, cy, midAngle, innerRadius, outerRadius }) => {
                    const RADIAN = Math.PI / 180;
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * RADIAN);
                    const y = cy + radius * Math.sin(-midAngle * RADIAN);
                    return (
                      <text 
                        x={x} 
                        y={y} 
                        fill="white" 
                        textAnchor={x > cx ? 'start' : 'end'} 
                        dominantBaseline="central"
                        style={{ fontSize: '14px', fontWeight: 'bold' }}
                      >
                        {`${value}%`}
                      </text>
                    );
                  }}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {vehicleTypes.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-2 gap-3">
              {vehicleTypes.map((type) => (
                <div key={type.name} className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-full" 
                    style={{ backgroundColor: type.color }}
                  />
                  <span className="text-sm text-slate-700">{type.name}: {type.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Peak Hour Analysis */}
      <Card className="shadow-lg border-slate-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-indigo-600" />
            Peak Hour Performance Analysis
          </CardTitle>
          <CardDescription>
            Comparison of traditional vs AI-optimized traffic management throughout the day
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={peakHourData}>
              <defs>
                <linearGradient id="traditionalBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0.7}/>
                </linearGradient>
                <linearGradient id="aiBar" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#22c55e" stopOpacity={0.9}/>
                  <stop offset="95%" stopColor="#22c55e" stopOpacity={0.7}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis 
                dataKey="hour" 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
              />
              <YAxis 
                stroke="#64748b"
                style={{ fontSize: '12px' }}
                label={{ value: 'Congestion %', angle: -90, position: 'insideLeft' }}
              />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar 
                dataKey="traditional" 
                fill="url(#traditionalBar)" 
                name="Traditional Fixed-Timing"
                radius={[8, 8, 0, 0]}
              />
              <Bar 
                dataKey="aiOptimized" 
                fill="url(#aiBar)" 
                name="AI-Optimized Adaptive"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Intersection-Specific Metrics */}
      <Card className="shadow-lg border-slate-200">
        <CardHeader>
          <CardTitle>Real-Time Intersection Performance</CardTitle>
          <CardDescription>
            Current throughput and efficiency across all 6 intersections
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[1, 2, 3, 4, 5, 6].map(id => {
              const throughput = Math.floor(Math.random() * 100 + 150);
              const efficiency = Math.floor(Math.random() * 20 + 75);
              const queueLength = Math.floor(Math.random() * 10 + 2);
              
              return (
                <motion.div 
                  key={id}
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className={`p-5 rounded-xl border-2 shadow-sm ${
                    efficiency > 85 ? 'bg-gradient-to-br from-green-50 to-green-100 border-green-300' : 
                    efficiency > 75 ? 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-300' :
                    'bg-gradient-to-br from-red-50 to-red-100 border-red-300'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                          {id}
                        </div>
                        <span className="text-slate-900">Intersection {id}</span>
                      </div>
                      <div className={`text-sm px-3 py-1 rounded-full ${
                        efficiency > 85 ? 'bg-green-500 text-white' : 
                        efficiency > 75 ? 'bg-yellow-500 text-white' :
                        'bg-red-500 text-white'
                      }`}>
                        {efficiency}%
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>
                        <div className="text-slate-600">Throughput</div>
                        <div className="text-slate-900">{throughput} veh/hr</div>
                      </div>
                      <div>
                        <div className="text-slate-600">Queue</div>
                        <div className="text-slate-900">{queueLength} vehicles</div>
                      </div>
                    </div>
                    <div className="w-full bg-white/70 rounded-full h-2.5 overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full ${
                          efficiency > 85 ? 'bg-green-600' : 
                          efficiency > 75 ? 'bg-yellow-600' :
                          'bg-red-600'
                        }`}
                        initial={{ width: 0 }}
                        animate={{ width: `${efficiency}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
