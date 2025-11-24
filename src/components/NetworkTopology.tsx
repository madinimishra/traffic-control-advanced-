import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { motion, AnimatePresence } from 'motion/react';
import { Badge } from './ui/badge';
import { Radio, Zap, TrendingUp, Network as NetworkIcon } from 'lucide-react';

interface NetworkTopologyProps {
  isRunning: boolean;
}

interface Node {
  id: number;
  x: number;
  y: number;
  status: 'optimal' | 'good' | 'warning' | 'critical';
  connections: number[];
  load: number;
  latency: number;
}

interface Message {
  id: string;
  from: number;
  to: number;
  progress: number;
}

export function NetworkTopology({ isRunning }: NetworkTopologyProps) {
  const [nodes] = useState<Node[]>([
    { id: 1, x: 200, y: 150, status: 'optimal', connections: [2, 4], load: 75, latency: 12 },
    { id: 2, x: 400, y: 150, status: 'good', connections: [1, 3, 5], load: 82, latency: 18 },
    { id: 3, x: 600, y: 150, status: 'optimal', connections: [2, 6], load: 68, latency: 10 },
    { id: 4, x: 200, y: 350, status: 'warning', connections: [1, 5], load: 91, latency: 25 },
    { id: 5, x: 400, y: 350, status: 'good', connections: [2, 4, 6], load: 78, latency: 15 },
    { id: 6, x: 600, y: 350, status: 'good', connections: [3, 5], load: 85, latency: 20 },
  ]);

  const [messages, setMessages] = useState<Message[]>([]);
  const [activeNode, setActiveNode] = useState<number | null>(null);

  useEffect(() => {
    if (!isRunning) return;

    const messageInterval = setInterval(() => {
      // Add new message
      if (Math.random() < 0.7) {
        const fromNode = nodes[Math.floor(Math.random() * nodes.length)];
        const toNodeId = fromNode.connections[Math.floor(Math.random() * fromNode.connections.length)];
        
        setMessages(prev => [
          ...prev,
          {
            id: `msg-${Date.now()}-${Math.random()}`,
            from: fromNode.id,
            to: toNodeId,
            progress: 0,
          }
        ]);
      }

      // Update message progress
      setMessages(prev => 
        prev
          .map(msg => ({ ...msg, progress: msg.progress + 0.05 }))
          .filter(msg => msg.progress < 1)
      );
    }, 300);

    return () => clearInterval(messageInterval);
  }, [isRunning, nodes]);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'optimal': return '#22c55e';
      case 'good': return '#3b82f6';
      case 'warning': return '#f59e0b';
      case 'critical': return '#ef4444';
      default: return '#64748b';
    }
  };

  const getStatusGlow = (status: string) => {
    const color = getStatusColor(status);
    return `0 0 20px ${color}80`;
  };

  const getMessagePath = (from: number, to: number, progress: number) => {
    const fromNode = nodes.find(n => n.id === from);
    const toNode = nodes.find(n => n.id === to);
    
    if (!fromNode || !toNode) return { x: 0, y: 0 };

    return {
      x: fromNode.x + (toNode.x - fromNode.x) * progress,
      y: fromNode.y + (toNode.y - fromNode.y) * progress,
    };
  };

  return (
    <Card className="shadow-lg border-slate-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <NetworkIcon className="w-6 h-6 text-indigo-600" />
          Multi-Agent Network Topology
        </CardTitle>
        <CardDescription>
          Real-time visualization of agent communication and coordination
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          {/* Network Visualization */}
          <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-xl p-6" style={{ height: '500px' }}>
            {/* Background grid */}
            <div className="absolute inset-0 opacity-10">
              <svg className="w-full h-full">
                <defs>
                  <pattern id="topology-grid" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" fill="none" stroke="white" strokeWidth="0.5"/>
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#topology-grid)" />
              </svg>
            </div>

            {/* Connections SVG */}
            <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
              <defs>
                {nodes.map(node => (
                  <linearGradient key={`grad-${node.id}`} id={`connection-grad-${node.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" style={{ stopColor: getStatusColor(node.status), stopOpacity: 0.6 }} />
                    <stop offset="100%" style={{ stopColor: getStatusColor(node.status), stopOpacity: 0.2 }} />
                  </linearGradient>
                ))}
                
                <filter id="connection-glow">
                  <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>

              {/* Draw connections */}
              {nodes.map(node => 
                node.connections.map(targetId => {
                  const target = nodes.find(n => n.id === targetId);
                  if (!target || target.id < node.id) return null; // Draw each connection only once
                  
                  return (
                    <g key={`conn-${node.id}-${targetId}`}>
                      <line
                        x1={node.x}
                        y1={node.y}
                        x2={target.x}
                        y2={target.y}
                        stroke={`url(#connection-grad-${node.id})`}
                        strokeWidth="3"
                        filter="url(#connection-glow)"
                        opacity="0.6"
                      />
                      {/* Data flow animation */}
                      <motion.circle
                        cx={node.x}
                        cy={node.y}
                        r="3"
                        fill="#60a5fa"
                        animate={{
                          cx: [node.x, target.x, node.x],
                          cy: [node.y, target.y, node.y],
                        }}
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                      />
                    </g>
                  );
                })
              )}
            </svg>

            {/* Messages */}
            <AnimatePresence>
              {messages.map(msg => {
                const pos = getMessagePath(msg.from, msg.to, msg.progress);
                return (
                  <motion.div
                    key={msg.id}
                    className="absolute"
                    style={{
                      left: `${pos.x}px`,
                      top: `${pos.y}px`,
                      zIndex: 2,
                    }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0 }}
                  >
                    <div className="w-2 h-2 bg-yellow-400 rounded-full shadow-lg" 
                      style={{ boxShadow: '0 0 10px #fbbf24' }}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {/* Nodes */}
            {nodes.map(node => (
              <div
                key={node.id}
                className="absolute"
                style={{
                  left: `${node.x}px`,
                  top: `${node.y}px`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 3,
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  onHoverStart={() => setActiveNode(node.id)}
                  onHoverEnd={() => setActiveNode(null)}
                  className="relative cursor-pointer"
                >
                  {/* Node outer ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full"
                    style={{
                      width: '80px',
                      height: '80px',
                      left: '-40px',
                      top: '-40px',
                      border: `2px solid ${getStatusColor(node.status)}`,
                      boxShadow: getStatusGlow(node.status),
                    }}
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.5, 0.8, 0.5],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />

                  {/* Node center */}
                  <div
                    className="relative w-16 h-16 rounded-full flex items-center justify-center"
                    style={{
                      background: `radial-gradient(circle, ${getStatusColor(node.status)}40, ${getStatusColor(node.status)}20)`,
                      border: `3px solid ${getStatusColor(node.status)}`,
                      boxShadow: getStatusGlow(node.status),
                    }}
                  >
                    <div className="text-center">
                      <div className="text-white text-lg">{node.id}</div>
                    </div>
                  </div>

                  {/* Status indicator */}
                  <motion.div
                    className="absolute -top-1 -right-1 w-4 h-4 rounded-full"
                    style={{ backgroundColor: getStatusColor(node.status) }}
                    animate={{
                      scale: [1, 1.2, 1],
                    }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                    }}
                  />

                  {/* Info card on hover */}
                  <AnimatePresence>
                    {activeNode === node.id && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute top-full mt-4 left-1/2 transform -translate-x-1/2 whitespace-nowrap z-50"
                      >
                        <div className="bg-white/95 backdrop-blur-md rounded-lg px-4 py-3 shadow-2xl border-2 border-slate-200">
                          <div className="space-y-2">
                            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
                              <Radio className="w-4 h-4 text-indigo-600" />
                              <span className="text-slate-900">Agent {node.id}</span>
                              <Badge 
                                variant="outline"
                                style={{ 
                                  backgroundColor: `${getStatusColor(node.status)}20`,
                                  borderColor: getStatusColor(node.status),
                                  color: getStatusColor(node.status),
                                }}
                              >
                                {node.status}
                              </Badge>
                            </div>
                            <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                              <div className="text-slate-600">Load:</div>
                              <div className="text-slate-900">{node.load}%</div>
                              <div className="text-slate-600">Latency:</div>
                              <div className="text-slate-900">{node.latency}ms</div>
                              <div className="text-slate-600">Connections:</div>
                              <div className="text-slate-900">{node.connections.length}</div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </div>
            ))}

            {/* Legend overlay */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between bg-slate-900/80 backdrop-blur-md rounded-lg p-3 border border-slate-700 z-10">
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-500" />
                  <span className="text-xs text-white">Optimal</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500" />
                  <span className="text-xs text-white">Good</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="text-xs text-white">Warning</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500" />
                  <span className="text-xs text-white">Critical</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-xs text-white">
                  {messages.length} messages in transit
                </span>
              </div>
            </div>
          </div>

          {/* Network Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 border border-blue-200">
              <div className="text-blue-600 text-sm mb-1">Active Agents</div>
              <div className="text-blue-900 text-2xl">{nodes.length}</div>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
              <div className="text-green-600 text-sm mb-1">Avg Load</div>
              <div className="text-green-900 text-2xl">
                {(nodes.reduce((sum, n) => sum + n.load, 0) / nodes.length).toFixed(0)}%
              </div>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-lg p-4 border border-purple-200">
              <div className="text-purple-600 text-sm mb-1">Avg Latency</div>
              <div className="text-purple-900 text-2xl">
                {(nodes.reduce((sum, n) => sum + n.latency, 0) / nodes.length).toFixed(0)}ms
              </div>
            </div>
            <div className="bg-gradient-to-br from-orange-50 to-orange-100 rounded-lg p-4 border border-orange-200">
              <div className="text-orange-600 text-sm mb-1">Connections</div>
              <div className="text-orange-900 text-2xl">
                {nodes.reduce((sum, n) => sum + n.connections.length, 0) / 2}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
