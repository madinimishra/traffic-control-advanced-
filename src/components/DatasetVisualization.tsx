import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ScatterChart, Scatter } from 'recharts';
import { TrafficDataPoint, getIntersectionMetrics, filterByIntersection } from '../utils/dataLoader';
import { TrendingUp, BarChart3, Clock, Car, MapPin } from 'lucide-react';

interface DatasetVisualizationProps {
  data: TrafficDataPoint[];
}

export function DatasetVisualization({ data }: DatasetVisualizationProps) {
  // Get metrics per intersection
  const intersectionMetrics = getIntersectionMetrics(data);
  const intersectionIds = Array.from(intersectionMetrics.keys()).sort();

  // Prepare data for charts
  const metricsData = intersectionIds.map(id => ({
    intersection: `Int ${id}`,
    ...intersectionMetrics.get(id),
  }));

  // Get hourly patterns (aggregate by hour)
  const hourlyData = Array.from({ length: 24 }, (_, hour) => {
    const hourData = data.filter(d => {
      const date = new Date(d.timestamp);
      return date.getHours() === hour;
    });

    if (hourData.length === 0) return null;

    return {
      hour: `${hour}:00`,
      avgVehicles: hourData.reduce((sum, d) => sum + d.vehicleCount, 0) / hourData.length,
      avgWaitTime: hourData.reduce((sum, d) => sum + d.waitTime, 0) / hourData.length,
      avgQueue: hourData.reduce((sum, d) => sum + d.queueLength, 0) / hourData.length,
    };
  }).filter(Boolean);

  // Sample data for scatter plot (take every 10th point to avoid overcrowding)
  const scatterData = data.filter((_, i) => i % 10 === 0).map(d => ({
    vehicleCount: d.vehicleCount,
    waitTime: d.waitTime,
    queueLength: d.queueLength,
  }));

  return (
    <div className="space-y-6">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl text-blue-900">{intersectionIds.length}</div>
                <div className="text-xs text-slate-600">Intersections</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl text-green-900">{data.length.toLocaleString()}</div>
                <div className="text-xs text-slate-600">Data Points</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                <Clock className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl text-orange-900">
                  {(data.reduce((sum, d) => sum + d.waitTime, 0) / data.length).toFixed(1)}s
                </div>
                <div className="text-xs text-slate-600">Avg Wait Time</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <Car className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl text-purple-900">
                  {(data.reduce((sum, d) => sum + d.vehicleCount, 0) / data.length).toFixed(0)}
                </div>
                <div className="text-xs text-slate-600">Avg Vehicles</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Visualization Tabs */}
      <Tabs defaultValue="intersections" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="intersections">By Intersection</TabsTrigger>
          <TabsTrigger value="hourly">Hourly Patterns</TabsTrigger>
          <TabsTrigger value="correlation">Correlations</TabsTrigger>
        </TabsList>

        {/* By Intersection */}
        <TabsContent value="intersections" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Average Metrics by Intersection</CardTitle>
              <CardDescription>
                Performance comparison across all intersections in the dataset
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <BarChart data={metricsData}>
                  <defs>
                    <linearGradient id="waitTimeBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0.6}/>
                    </linearGradient>
                    <linearGradient id="queueBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="intersection" 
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
                    dataKey="avgWaitTime" 
                    fill="url(#waitTimeBar)" 
                    name="Avg Wait Time (s)"
                    radius={[8, 8, 0, 0]}
                  />
                  <Bar 
                    dataKey="avgQueueLength" 
                    fill="url(#queueBar)" 
                    name="Avg Queue Length"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Traffic Density by Intersection</CardTitle>
              <CardDescription>
                Average vehicle count and traffic density across intersections
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={metricsData}>
                  <defs>
                    <linearGradient id="vehicleBar" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.9}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.6}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="intersection" 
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
                    }}
                  />
                  <Legend />
                  <Bar 
                    dataKey="avgVehicleCount" 
                    fill="url(#vehicleBar)" 
                    name="Avg Vehicle Count"
                    radius={[8, 8, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Hourly Patterns */}
        <TabsContent value="hourly" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>24-Hour Traffic Patterns</CardTitle>
              <CardDescription>
                Traffic flow patterns throughout the day
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <LineChart data={hourlyData}>
                  <defs>
                    <linearGradient id="vehicleGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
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
                  />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="avgVehicles"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: '#3b82f6', r: 4 }}
                    name="Avg Vehicles"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Wait Time & Queue Patterns</CardTitle>
              <CardDescription>
                How wait times and queues vary by hour
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={hourlyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="hour" 
                    stroke="#64748b"
                    style={{ fontSize: '11px' }}
                  />
                  <YAxis 
                    yAxisId="left"
                    stroke="#ef4444"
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
                    }}
                  />
                  <Legend />
                  <Line
                    yAxisId="left"
                    type="monotone"
                    dataKey="avgWaitTime"
                    stroke="#ef4444"
                    strokeWidth={3}
                    dot={{ fill: '#ef4444', r: 4 }}
                    name="Avg Wait Time (s)"
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="avgQueue"
                    stroke="#f59e0b"
                    strokeWidth={3}
                    dot={{ fill: '#f59e0b', r: 4 }}
                    name="Avg Queue"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Correlations */}
        <TabsContent value="correlation" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Vehicle Count vs Wait Time</CardTitle>
              <CardDescription>
                Correlation between number of vehicles and waiting time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={400}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="vehicleCount" 
                    name="Vehicle Count"
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    dataKey="waitTime" 
                    name="Wait Time (s)"
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Scatter 
                    name="Data Points" 
                    data={scatterData} 
                    fill="#3b82f6"
                    fillOpacity={0.6}
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Queue Length vs Wait Time</CardTitle>
              <CardDescription>
                Relationship between queue size and average wait time
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <ScatterChart>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis 
                    dataKey="queueLength" 
                    name="Queue Length"
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                  />
                  <YAxis 
                    dataKey="waitTime" 
                    name="Wait Time (s)"
                    stroke="#64748b"
                    style={{ fontSize: '12px' }}
                  />
                  <Tooltip 
                    cursor={{ strokeDasharray: '3 3' }}
                    contentStyle={{ 
                      backgroundColor: 'rgba(255, 255, 255, 0.95)',
                      border: '1px solid #e2e8f0',
                      borderRadius: '8px',
                    }}
                  />
                  <Scatter 
                    name="Data Points" 
                    data={scatterData} 
                    fill="#f59e0b"
                    fillOpacity={0.6}
                  />
                </ScatterChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Intersection Details */}
      <Card>
        <CardHeader>
          <CardTitle>Intersection Performance Summary</CardTitle>
          <CardDescription>
            Detailed metrics for each intersection in the dataset
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {intersectionIds.map(id => {
              const metrics = intersectionMetrics.get(id);
              if (!metrics) return null;

              return (
                <div
                  key={id}
                  className="p-4 rounded-lg border-2 border-slate-200 bg-gradient-to-br from-slate-50 to-white hover:shadow-lg transition-shadow"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                        {id}
                      </div>
                      <span className="text-slate-900">Intersection {id}</span>
                    </div>
                    <Badge variant="outline">{metrics.recordCount} records</Badge>
                  </div>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Vehicles:</span>
                      <span className="text-slate-900">{metrics.avgVehicleCount.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Wait Time:</span>
                      <span className="text-slate-900">{metrics.avgWaitTime.toFixed(1)}s</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Queue:</span>
                      <span className="text-slate-900">{metrics.avgQueueLength.toFixed(1)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600">Avg Density:</span>
                      <span className="text-slate-900">{metrics.avgTrafficDensity.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
