import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from './ui/badge';
import { Car, Circle, Zap, TrendingDown, AlertCircle } from 'lucide-react';

interface TrafficIntersectionProps {
  isRunning: boolean;
  simulationSpeed: number;
}

interface Intersection {
  id: number;
  x: number;
  y: number;
  signal: 'red' | 'green' | 'yellow';
  queueLength: number;
  waitTime: number;
  nsSignal: 'red' | 'green' | 'yellow';
  ewSignal: 'red' | 'green' | 'yellow';
  throughput: number;
  efficiency: number;
}

interface Vehicle {
  id: number;
  x: number;
  y: number;
  direction: 'N' | 'S' | 'E' | 'W';
  speed: number;
  type: 'car' | 'bus' | 'truck';
}

const ROAD_WIDTH = 60;
const INTERSECTION_SIZE = 80;

export function TrafficIntersection({ isRunning, simulationSpeed }: TrafficIntersectionProps) {
  const [intersections, setIntersections] = useState<Intersection[]>([
    { id: 1, x: 250, y: 180, signal: 'green', queueLength: 5, waitTime: 12, nsSignal: 'green', ewSignal: 'red', throughput: 45, efficiency: 85 },
    { id: 2, x: 500, y: 180, signal: 'red', queueLength: 8, waitTime: 25, nsSignal: 'red', ewSignal: 'green', throughput: 38, efficiency: 72 },
    { id: 3, x: 750, y: 180, signal: 'green', queueLength: 3, waitTime: 8, nsSignal: 'green', ewSignal: 'red', throughput: 52, efficiency: 91 },
    { id: 4, x: 250, y: 420, signal: 'red', queueLength: 12, waitTime: 35, nsSignal: 'red', ewSignal: 'green', throughput: 32, efficiency: 68 },
    { id: 5, x: 500, y: 420, signal: 'green', queueLength: 6, waitTime: 15, nsSignal: 'green', ewSignal: 'red', throughput: 48, efficiency: 88 },
    { id: 6, x: 750, y: 420, signal: 'red', queueLength: 9, waitTime: 28, nsSignal: 'red', ewSignal: 'green', throughput: 40, efficiency: 76 },
  ]);

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [networkCongestion, setNetworkCongestion] = useState(42);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      // Update intersection signals using RL logic with yellow transition
      setIntersections(prev => prev.map(int => {
        const shouldSwitch = Math.random() < 0.04 * simulationSpeed;
        
        let newNsSignal = int.nsSignal;
        let newEwSignal = int.ewSignal;
        
        if (shouldSwitch) {
          if (int.nsSignal === 'green') {
            newNsSignal = 'yellow';
          } else if (int.nsSignal === 'yellow') {
            newNsSignal = 'red';
            newEwSignal = 'green';
          } else if (int.ewSignal === 'green') {
            newEwSignal = 'yellow';
          } else if (int.ewSignal === 'yellow') {
            newEwSignal = 'red';
            newNsSignal = 'green';
          }
        }
        
        const queueChange = (newNsSignal === 'green' || newEwSignal === 'green') ? -1 : Math.random() < 0.3 ? 1 : 0;
        const newQueue = Math.max(0, Math.min(20, int.queueLength + queueChange));
        const newWaitTime = (newNsSignal === 'red' && newEwSignal === 'red') ? int.waitTime + 1 : Math.max(0, int.waitTime - 2);
        const newThroughput = Math.max(20, Math.min(60, int.throughput + (Math.random() - 0.4) * 3));
        const newEfficiency = Math.max(60, Math.min(95, 100 - (newQueue * 2) - (newWaitTime * 0.5)));

        return {
          ...int,
          nsSignal: newNsSignal,
          ewSignal: newEwSignal,
          signal: newNsSignal === 'green' ? 'green' : 'red',
          queueLength: newQueue,
          waitTime: newWaitTime,
          throughput: newThroughput,
          efficiency: newEfficiency,
        };
      }));

      // Update vehicles with improved physics
      setVehicles(prev => {
        let updated = prev.map(v => {
          const speedFactor = v.speed * simulationSpeed;
          return {
            ...v,
            x: v.direction === 'E' ? v.x + speedFactor : v.direction === 'W' ? v.x - speedFactor : v.x,
            y: v.direction === 'S' ? v.y + speedFactor : v.direction === 'N' ? v.y - speedFactor : v.y,
          };
        }).filter(v => v.x > -50 && v.x < 1050 && v.y > -50 && v.y < 650);

        // Add new vehicles with varied types
        if (Math.random() < 0.15 * simulationSpeed) {
          const directions: ('N' | 'S' | 'E' | 'W')[] = ['N', 'S', 'E', 'W'];
          const types: ('car' | 'bus' | 'truck')[] = ['car', 'car', 'car', 'bus', 'truck'];
          const dir = directions[Math.floor(Math.random() * 4)];
          const type = types[Math.floor(Math.random() * types.length)];
          
          updated.push({
            id: Date.now() + Math.random(),
            x: dir === 'E' ? -20 : dir === 'W' ? 1020 : 250 + Math.floor(Math.random() * 3) * 250,
            y: dir === 'S' ? -20 : dir === 'N' ? 620 : 180 + Math.floor(Math.random() * 2) * 240,
            direction: dir,
            speed: type === 'car' ? 3 : type === 'bus' ? 2 : 2.5,
            type,
          });
        }

        return updated;
      });

      // Update network congestion
      setNetworkCongestion(prev => {
        const avgQueue = intersections.reduce((sum, int) => sum + int.queueLength, 0) / 6;
        return Math.max(10, Math.min(90, avgQueue * 3.5 + (Math.random() - 0.5) * 5));
      });
    }, 100 / simulationSpeed);

    return () => clearInterval(interval);
  }, [isRunning, simulationSpeed, intersections]);

  const getVehicleColor = (type: string) => {
    switch (type) {
      case 'bus': return '#f59e0b';
      case 'truck': return '#ef4444';
      default: return '#3b82f6';
    }
  };

  const getVehicleSize = (type: string) => {
    switch (type) {
      case 'bus': return 6;
      case 'truck': return 5;
      default: return 4;
    }
  };

  const getCongestionColor = (level: number) => {
    if (level < 30) return '#22c55e';
    if (level < 60) return '#f59e0b';
    return '#ef4444';
  };

  return (
    <div className="space-y-6">
      {/* Network Status Bar */}
      <div className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-lg p-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
            <span className="text-white">Network Active - 6 Agents Running</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-400" />
              <span className="text-white text-sm">{vehicles.length} Vehicles</span>
            </div>
            <div className="flex items-center gap-2">
              <div 
                className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden"
              >
                <motion.div
                  className="h-full rounded-full transition-colors"
                  style={{ 
                    width: `${networkCongestion}%`,
                    backgroundColor: getCongestionColor(networkCongestion)
                  }}
                  animate={{ width: `${networkCongestion}%` }}
                />
              </div>
              <span className="text-white text-sm">{networkCongestion.toFixed(0)}% Congestion</span>
            </div>
          </div>
        </div>
      </div>

      <div className="relative bg-gradient-to-br from-slate-800 via-slate-850 to-slate-900 rounded-xl p-6 shadow-2xl overflow-hidden" style={{ height: '600px' }}>
        {/* Grid background */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Road Network */}
        <svg className="absolute inset-0 w-full h-full" style={{ pointerEvents: 'none' }}>
          <defs>
            <linearGradient id="roadGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: '#1e293b', stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: '#334155', stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: '#1e293b', stopOpacity: 1 }} />
            </linearGradient>
            
            <filter id="glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
              <feMerge>
                <feMergeNode in="coloredBlur"/>
                <feMergeNode in="SourceGraphic"/>
              </feMerge>
            </filter>
          </defs>
          
          {/* Horizontal roads with lanes */}
          <g>
            <rect x="0" y={180 - ROAD_WIDTH/2} width="1000" height={ROAD_WIDTH} fill="url(#roadGradient)" opacity="0.9"/>
            <line x1="0" y1="180" x2="1000" y2="180" stroke="#fbbf24" strokeWidth="2" strokeDasharray="20,15" opacity="0.5" />
            
            <rect x="0" y={420 - ROAD_WIDTH/2} width="1000" height={ROAD_WIDTH} fill="url(#roadGradient)" opacity="0.9"/>
            <line x1="0" y1="420" x2="1000" y2="420" stroke="#fbbf24" strokeWidth="2" strokeDasharray="20,15" opacity="0.5" />
          </g>
          
          {/* Vertical roads with lanes */}
          <g>
            <rect x={250 - ROAD_WIDTH/2} y="0" width={ROAD_WIDTH} height="600" fill="url(#roadGradient)" opacity="0.9"/>
            <line x1="250" y1="0" x2="250" y2="600" stroke="#fbbf24" strokeWidth="2" strokeDasharray="20,15" opacity="0.5" />
            
            <rect x={500 - ROAD_WIDTH/2} y="0" width={ROAD_WIDTH} height="600" fill="url(#roadGradient)" opacity="0.9"/>
            <line x1="500" y1="0" x2="500" y2="600" stroke="#fbbf24" strokeWidth="2" strokeDasharray="20,15" opacity="0.5" />
            
            <rect x={750 - ROAD_WIDTH/2} y="0" width={ROAD_WIDTH} height="600" fill="url(#roadGradient)" opacity="0.9"/>
            <line x1="750" y1="0" x2="750" y2="600" stroke="#fbbf24" strokeWidth="2" strokeDasharray="20,15" opacity="0.5" />
          </g>

          {/* Intersection boxes */}
          {intersections.map(int => (
            <rect
              key={`int-box-${int.id}`}
              x={int.x - INTERSECTION_SIZE/2}
              y={int.y - INTERSECTION_SIZE/2}
              width={INTERSECTION_SIZE}
              height={INTERSECTION_SIZE}
              fill="#0f172a"
              opacity="0.6"
              rx="4"
            />
          ))}
        </svg>

        {/* Vehicles with animation */}
        <AnimatePresence>
          {vehicles.map((vehicle) => (
            <motion.div
              key={vehicle.id}
              className="absolute"
              style={{
                left: `${vehicle.x}px`,
                top: `${vehicle.y}px`,
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ duration: 0.2 }}
            >
              <div 
                className="rounded-full shadow-lg"
                style={{
                  width: `${getVehicleSize(vehicle.type)}px`,
                  height: `${getVehicleSize(vehicle.type)}px`,
                  backgroundColor: getVehicleColor(vehicle.type),
                  boxShadow: `0 0 8px ${getVehicleColor(vehicle.type)}80`,
                }}
              />
              {/* Vehicle trail effect */}
              <motion.div
                className="absolute inset-0 rounded-full"
                style={{
                  backgroundColor: getVehicleColor(vehicle.type),
                }}
                animate={{
                  scale: [1, 1.5, 2],
                  opacity: [0.6, 0.3, 0],
                }}
                transition={{
                  duration: 0.8,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
              />
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Enhanced Intersections */}
        {intersections.map((int) => (
          <div
            key={int.id}
            className="absolute"
            style={{
              left: `${int.x}px`,
              top: `${int.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
          >
            <motion.div
              className="relative"
              animate={{ 
                scale: int.nsSignal === 'green' || int.ewSignal === 'green' ? 1 : 0.95 
              }}
              transition={{ duration: 0.3 }}
            >
              {/* Traffic Light Housing */}
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-xl p-3 shadow-2xl border-2 border-slate-700 backdrop-blur-sm">
                <div className="flex flex-col gap-3">
                  {/* North-South Signal */}
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-slate-400 w-12">N-S</div>
                    <div className="flex gap-1.5">
                      <motion.div
                        animate={{
                          boxShadow: int.nsSignal === 'red' ? '0 0 12px #ef4444' : '0 0 0px #ef4444'
                        }}
                      >
                        <Circle
                          className="w-4 h-4"
                          fill={int.nsSignal === 'red' ? '#ef4444' : '#1f2937'}
                          stroke={int.nsSignal === 'red' ? '#ef4444' : '#374151'}
                          strokeWidth={1}
                        />
                      </motion.div>
                      <motion.div
                        animate={{
                          boxShadow: int.nsSignal === 'yellow' ? '0 0 12px #fbbf24' : '0 0 0px #fbbf24'
                        }}
                      >
                        <Circle
                          className="w-4 h-4"
                          fill={int.nsSignal === 'yellow' ? '#fbbf24' : '#1f2937'}
                          stroke={int.nsSignal === 'yellow' ? '#fbbf24' : '#374151'}
                          strokeWidth={1}
                        />
                      </motion.div>
                      <motion.div
                        animate={{
                          boxShadow: int.nsSignal === 'green' ? '0 0 12px #22c55e' : '0 0 0px #22c55e'
                        }}
                      >
                        <Circle
                          className="w-4 h-4"
                          fill={int.nsSignal === 'green' ? '#22c55e' : '#1f2937'}
                          stroke={int.nsSignal === 'green' ? '#22c55e' : '#374151'}
                          strokeWidth={1}
                        />
                      </motion.div>
                    </div>
                  </div>
                  
                  {/* East-West Signal */}
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-slate-400 w-12">E-W</div>
                    <div className="flex gap-1.5">
                      <motion.div
                        animate={{
                          boxShadow: int.ewSignal === 'red' ? '0 0 12px #ef4444' : '0 0 0px #ef4444'
                        }}
                      >
                        <Circle
                          className="w-4 h-4"
                          fill={int.ewSignal === 'red' ? '#ef4444' : '#1f2937'}
                          stroke={int.ewSignal === 'red' ? '#ef4444' : '#374151'}
                          strokeWidth={1}
                        />
                      </motion.div>
                      <motion.div
                        animate={{
                          boxShadow: int.ewSignal === 'yellow' ? '0 0 12px #fbbf24' : '0 0 0px #fbbf24'
                        }}
                      >
                        <Circle
                          className="w-4 h-4"
                          fill={int.ewSignal === 'yellow' ? '#fbbf24' : '#1f2937'}
                          stroke={int.ewSignal === 'yellow' ? '#fbbf24' : '#374151'}
                          strokeWidth={1}
                        />
                      </motion.div>
                      <motion.div
                        animate={{
                          boxShadow: int.ewSignal === 'green' ? '0 0 12px #22c55e' : '0 0 0px #22c55e'
                        }}
                      >
                        <Circle
                          className="w-4 h-4"
                          fill={int.ewSignal === 'green' ? '#22c55e' : '#1f2937'}
                          stroke={int.ewSignal === 'green' ? '#22c55e' : '#374151'}
                          strokeWidth={1}
                        />
                      </motion.div>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Enhanced Agent Info Card */}
              <div className="absolute top-full mt-3 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-10">
                <motion.div 
                  className="bg-gradient-to-br from-slate-900/95 to-slate-800/95 backdrop-blur-md rounded-lg px-3 py-2 text-xs border border-slate-700 shadow-xl"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-2 mb-2 pb-2 border-b border-slate-700">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white">
                      {int.id}
                    </div>
                    <div className="text-white">Agent {int.id}</div>
                    <div className={`text-xs px-2 py-0.5 rounded-full ${
                      int.efficiency > 85 ? 'bg-green-500/20 text-green-400' : 
                      int.efficiency > 75 ? 'bg-yellow-500/20 text-yellow-400' : 
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {int.efficiency.toFixed(0)}%
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-x-3 gap-y-1">
                    <div className="text-yellow-400">Queue: {int.queueLength}</div>
                    <div className="text-blue-400">Wait: {int.waitTime}s</div>
                    <div className="text-green-400 col-span-2">Throughput: {int.throughput.toFixed(0)}/hr</div>
                  </div>
                </motion.div>
              </div>

              {/* Congestion heat indicator */}
              {int.queueLength > 8 && (
                <motion.div
                  className="absolute -top-2 -right-2"
                  animate={{
                    scale: [1, 1.2, 1],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                  }}
                >
                  <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center shadow-lg">
                    <AlertCircle className="w-3 h-3 text-white" />
                  </div>
                </motion.div>
              )}
            </motion.div>
          </div>
        ))}

        {/* Network connections overlay (subtle) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 0 }}>
          {/* Connection lines between adjacent intersections */}
          {/* Row 1 connections */}
          <line x1="250" y1="180" x2="500" y2="180" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
          <line x1="500" y1="180" x2="750" y2="180" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
          {/* Row 2 connections */}
          <line x1="250" y1="420" x2="500" y2="420" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
          <line x1="500" y1="420" x2="750" y2="420" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
          {/* Column connections */}
          <line x1="250" y1="180" x2="250" y2="420" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
          <line x1="500" y1="180" x2="500" y2="420" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
          <line x1="750" y1="180" x2="750" y2="420" stroke="#3b82f6" strokeWidth="1" opacity="0.1" strokeDasharray="5,5" />
        </svg>
      </div>

      {/* Enhanced Legend */}
      <div className="bg-white rounded-xl p-6 shadow-lg border border-slate-200">
        <div className="flex flex-wrap gap-6 items-center justify-center">
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4" fill="#ef4444" stroke="none" />
            <span className="text-sm text-slate-700">Red Signal</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4" fill="#fbbf24" stroke="none" />
            <span className="text-sm text-slate-700">Yellow Signal</span>
          </div>
          <div className="flex items-center gap-2">
            <Circle className="w-4 h-4" fill="#22c55e" stroke="none" />
            <span className="text-sm text-slate-700">Green Signal</span>
          </div>
          <div className="h-6 w-px bg-slate-300" />
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-blue-500" />
            <span className="text-sm text-slate-700">Car</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-orange-500" />
            <span className="text-sm text-slate-700">Bus</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full bg-red-500" />
            <span className="text-sm text-slate-700">Truck</span>
          </div>
          <div className="h-6 w-px bg-slate-300" />
          <Badge variant="outline" className="gap-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            6 RL Agents Active
          </Badge>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
          <div className="text-blue-600 text-sm mb-1">Active Vehicles</div>
          <div className="text-blue-900 text-2xl">{vehicles.length}</div>
        </div>
        <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
          <div className="text-green-600 text-sm mb-1">Avg Efficiency</div>
          <div className="text-green-900 text-2xl">
            {(intersections.reduce((sum, int) => sum + int.efficiency, 0) / 6).toFixed(0)}%
          </div>
        </div>
        <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
          <div className="text-orange-600 text-sm mb-1">Total Queue</div>
          <div className="text-orange-900 text-2xl">
            {intersections.reduce((sum, int) => sum + int.queueLength, 0)}
          </div>
        </div>
        <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
          <div className="text-purple-600 text-sm mb-1">Network Flow</div>
          <div className="text-purple-900 text-2xl">
            {(intersections.reduce((sum, int) => sum + int.throughput, 0)).toFixed(0)}/hr
          </div>
        </div>
      </div>
    </div>
  );
}
