import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { 
  Brain, 
  Network, 
  TrendingDown, 
  Activity, 
  Zap, 
  Camera,
  Radio,
  Target,
  ArrowRight,
  CheckCircle2,
  BarChart3,
  Lightbulb,
  Car,
  Clock,
  Users
} from 'lucide-react';

export function SimulationExplainer() {
  return (
    <div className="space-y-8">
      {/* Simple Overview */}
      <Card className="border-blue-200 bg-gradient-to-br from-blue-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Lightbulb className="w-6 h-6 text-blue-600" />
            What Is This? (In Simple Terms)
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-4 text-lg leading-relaxed">
            <p className="text-slate-700">
              Imagine you're at a traffic light. Sometimes you wait forever, even when there's no traffic coming from the other direction. Frustrating, right?
            </p>
            <p className="text-slate-700">
              <strong className="text-blue-700">This system solves that problem!</strong> It uses AI to make traffic lights "smart" - they learn when to change based on actual traffic, not just a fixed timer.
            </p>
            <p className="text-slate-700">
              Think of it like having 6 smart assistants (we call them AI agents), each controlling one intersection. They watch the traffic, learn from patterns, and coordinate with each other to keep cars moving smoothly.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* The Problem */}
      <Card className="border-red-200 bg-gradient-to-br from-red-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Clock className="w-6 h-6 text-red-600" />
            The Problem with Traditional Traffic Lights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-red-200">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <span className="text-red-600">1</span>
              </div>
              <div>
                <div className="text-slate-900 mb-1">Fixed Timers</div>
                <p className="text-sm text-slate-600">
                  Traditional lights change every 60 seconds regardless of traffic - even at 3 AM when roads are empty!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-red-200">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <span className="text-red-600">2</span>
              </div>
              <div>
                <div className="text-slate-900 mb-1">Can't Adapt</div>
                <p className="text-sm text-slate-600">
                  They can't adjust to rush hour, accidents, or special events
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white rounded-lg border border-red-200">
              <div className="w-8 h-8 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                <span className="text-red-600">3</span>
              </div>
              <div>
                <div className="text-slate-900 mb-1">Work Alone</div>
                <p className="text-sm text-slate-600">
                  Each light doesn't know what neighboring lights are doing, creating traffic waves
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* How Our Solution Works */}
      <div className="space-y-4">
        <h3 className="text-slate-900 text-center">How Our AI Solution Works (Step by Step)</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Step 1: Watch */}
          <Card className="border-green-200">
            <CardHeader>
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-3 mx-auto">
                <Camera className="w-8 h-8 text-green-600" />
              </div>
              <CardTitle className="text-lg text-center">Step 1: Watch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 text-center">
                Cameras and sensors constantly monitor:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <Car className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>How many cars are waiting</span>
                </li>
                <li className="flex items-start gap-2">
                  <Clock className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>How long they've been waiting</span>
                </li>
                <li className="flex items-start gap-2">
                  <Activity className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <span>Which direction has more traffic</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Step 2: Think */}
          <Card className="border-blue-200">
            <CardHeader>
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-3 mx-auto">
                <Brain className="w-8 h-8 text-blue-600" />
              </div>
              <CardTitle className="text-lg text-center">Step 2: Think</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 text-center">
                Each AI agent decides:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>"Should I change the light now?"</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>"Which direction needs green more?"</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <span>"What are nearby lights doing?"</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Step 3: Learn */}
          <Card className="border-purple-200">
            <CardHeader>
              <div className="w-16 h-16 rounded-full bg-purple-100 flex items-center justify-center mb-3 mx-auto">
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <CardTitle className="text-lg text-center">Step 3: Learn</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-slate-600 text-center">
                The system gets better over time:
              </p>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-start gap-2">
                  <TrendingDown className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span>Good decisions = reward points</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingDown className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span>Learns from thousands of scenarios</span>
                </li>
                <li className="flex items-start gap-2">
                  <TrendingDown className="w-4 h-4 text-purple-600 mt-0.5 flex-shrink-0" />
                  <span>Gets smarter every day</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* What You See in the Dashboard */}
      <Card className="border-slate-200 bg-gradient-to-br from-slate-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-6 h-6 text-indigo-600" />
            Understanding What You See in the Dashboard
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Simulation Tab */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-blue-600">Simulation Tab</Badge>
                <span className="text-slate-900">The Main View</span>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-3">
                <p className="text-slate-700">
                  This is like a bird's eye view of a city with 6 intersections. Watch as:
                </p>
                <ul className="space-y-2 text-sm text-slate-600 ml-4">
                  <li>• <strong>Colored dots</strong> (blue, orange, red) = different types of vehicles moving around</li>
                  <li>• <strong>Traffic lights</strong> at each intersection show red, yellow, or green</li>
                  <li>• <strong>Numbers below lights</strong> show how many cars are waiting (Queue) and for how long (Wait)</li>
                  <li>• <strong>Efficiency %</strong> shows how well that intersection is doing (higher is better!)</li>
                </ul>
              </div>
            </div>

            {/* Metrics Tab */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-green-600">Metrics Tab</Badge>
                <span className="text-slate-900">The Report Card</span>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-3">
                <p className="text-slate-700">
                  See how well the AI is performing:
                </p>
                <ul className="space-y-2 text-sm text-slate-600 ml-4">
                  <li>• <strong>Avg Wait Time:</strong> How long cars wait (we want this low!)</li>
                  <li>• <strong>Throughput:</strong> How many vehicles pass through per hour (we want this high!)</li>
                  <li>• <strong>Learning Progress:</strong> Charts show the AI getting better over time</li>
                  <li>• <strong>Agent Performance:</strong> See which of the 6 AI agents is doing best</li>
                </ul>
              </div>
            </div>

            {/* Traffic Flow Tab */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-orange-600">Traffic Flow Tab</Badge>
                <span className="text-slate-900">Traffic Patterns</span>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-3">
                <p className="text-slate-700">
                  See where traffic is flowing:
                </p>
                <ul className="space-y-2 text-sm text-slate-600 ml-4">
                  <li>• <strong>Directional Flow:</strong> Shows traffic going North, South, East, West</li>
                  <li>• <strong>AI vs Traditional:</strong> Compare our smart system to old fixed-timer lights (spoiler: we're way better!)</li>
                  <li>• <strong>Vehicle Types:</strong> See the mix of cars, buses, trucks, motorcycles</li>
                </ul>
              </div>
            </div>

            {/* Network Tab */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Badge className="bg-purple-600">Network Tab</Badge>
                <span className="text-slate-900">AI Teamwork</span>
              </div>
              <div className="bg-white rounded-lg p-4 border border-slate-200 space-y-3">
                <p className="text-slate-700">
                  Watch the 6 AI agents communicate:
                </p>
                <ul className="space-y-2 text-sm text-slate-600 ml-4">
                  <li>• <strong>Connected circles:</strong> Each circle is one AI agent controlling an intersection</li>
                  <li>• <strong>Lines between them:</strong> Shows they're sharing information</li>
                  <li>• <strong>Yellow dots moving:</strong> Messages being sent between agents</li>
                  <li>• <strong>Colors:</strong> Green = doing great, Yellow = okay, Red = needs help</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* The Learning Process (Simplified) */}
      <Card className="border-indigo-200 bg-gradient-to-br from-indigo-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-6 h-6 text-indigo-600" />
            How Does the AI Actually Learn? (The Simple Version)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-slate-700 text-lg">
              Think of it like training a puppy:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="bg-white rounded-lg p-4 border-2 border-indigo-200 text-center">
                <div className="text-3xl mb-2">👀</div>
                <div className="text-sm text-slate-900 mb-1">1. Observe</div>
                <p className="text-xs text-slate-600">AI sees current traffic situation</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-indigo-200 text-center">
                <div className="text-3xl mb-2">🤔</div>
                <div className="text-sm text-slate-900 mb-1">2. Try Something</div>
                <p className="text-xs text-slate-600">Change light or keep it the same</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-indigo-200 text-center">
                <div className="text-3xl mb-2">📊</div>
                <div className="text-sm text-slate-900 mb-1">3. See Results</div>
                <p className="text-xs text-slate-600">Did traffic improve or get worse?</p>
              </div>
              
              <div className="bg-white rounded-lg p-4 border-2 border-indigo-200 text-center">
                <div className="text-3xl mb-2">⭐</div>
                <div className="text-sm text-slate-900 mb-1">4. Get Reward</div>
                <p className="text-xs text-slate-600">Good decision = points! Learn and repeat</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-lg p-6 border border-green-200 mt-6">
              <div className="flex items-start gap-3">
                <TrendingDown className="w-6 h-6 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <div className="text-slate-900 mb-2">What Makes a "Good Decision"?</div>
                  <p className="text-sm text-slate-700 mb-3">
                    The AI gets rewarded when it:
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-white rounded p-3 border border-green-200">
                      <div className="text-green-600 mb-1">✓ Reduces Wait Time</div>
                      <div className="text-xs text-slate-600">Cars spend less time stopped</div>
                    </div>
                    <div className="bg-white rounded p-3 border border-green-200">
                      <div className="text-green-600 mb-1">✓ Clears Queues</div>
                      <div className="text-xs text-slate-600">Fewer cars waiting at lights</div>
                    </div>
                    <div className="bg-white rounded p-3 border border-green-200">
                      <div className="text-green-600 mb-1">✓ Smooth Flow</div>
                      <div className="text-xs text-slate-600">Traffic keeps moving nicely</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Why Multiple Agents? */}
      <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-600" />
            Why 6 Different AI Agents? (Not Just One Big Brain)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-slate-700">
              Imagine trying to control all 6 intersections from one central computer. It would be:
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-red-50 rounded-lg p-4 border border-red-200">
                <div className="text-red-900 mb-2 flex items-center gap-2">
                  <span className="text-xl">❌</span>
                  <strong>Problems with One Central Brain:</strong>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• Too slow - too much to process at once</li>
                  <li>• If it fails, entire system crashes</li>
                  <li>• Can't specialize for local conditions</li>
                  <li>• Expensive and complex</li>
                </ul>
              </div>
              
              <div className="bg-green-50 rounded-lg p-4 border border-green-200">
                <div className="text-green-900 mb-2 flex items-center gap-2">
                  <span className="text-xl">✅</span>
                  <strong>Benefits of Multiple Agents:</strong>
                </div>
                <ul className="space-y-2 text-sm text-slate-700">
                  <li>• Each focuses on its own intersection</li>
                  <li>• Faster decisions (less to think about)</li>
                  <li>• If one fails, others keep working</li>
                  <li>• They share tips with neighbors</li>
                </ul>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-100 to-blue-100 rounded-lg p-5 border border-purple-200 mt-4">
              <p className="text-slate-900 text-center">
                <strong>It's like having a team of specialists</strong> instead of one person doing everything. 
                Each agent becomes an expert at their intersection while collaborating with teammates!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Real World Impact */}
      <Card className="border-green-200 bg-gradient-to-br from-green-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-6 h-6 text-green-600" />
            Real-World Impact (Why This Matters)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-5 bg-white rounded-lg border border-green-200">
              <div className="text-4xl mb-2">⏰</div>
              <div className="text-2xl text-green-600 mb-1">-59%</div>
              <div className="text-sm text-slate-900 mb-1">Wait Time</div>
              <p className="text-xs text-slate-600">15 minutes saved per commute</p>
            </div>
            
            <div className="text-center p-5 bg-white rounded-lg border border-green-200">
              <div className="text-4xl mb-2">🌱</div>
              <div className="text-2xl text-green-600 mb-1">-40%</div>
              <div className="text-sm text-slate-900 mb-1">Emissions</div>
              <p className="text-xs text-slate-600">Less idling = cleaner air</p>
            </div>
            
            <div className="text-center p-5 bg-white rounded-lg border border-green-200">
              <div className="text-4xl mb-2">⛽</div>
              <div className="text-2xl text-green-600 mb-1">-30%</div>
              <div className="text-sm text-slate-900 mb-1">Fuel Waste</div>
              <p className="text-xs text-slate-600">Save money and resources</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Try It Yourself */}
      <Card className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white border-0">
        <CardHeader>
          <CardTitle className="text-white flex items-center gap-2">
            <Zap className="w-6 h-6" />
            Try It Yourself!
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <p className="text-blue-50">
              Use the controls above the dashboard to:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
                <div className="text-white mb-2">▶️ Play/Pause</div>
                <p className="text-sm text-blue-100">
                  Start or stop the simulation
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
                <div className="text-white mb-2">⚡ Speed</div>
                <p className="text-sm text-blue-100">
                  Make it run faster or slower
                </p>
              </div>
              <div className="bg-white/10 backdrop-blur rounded-lg p-4 border border-white/20">
                <div className="text-white mb-2">🎓 Learning Rate</div>
                <p className="text-sm text-blue-100">
                  How quickly the AI learns
                </p>
              </div>
            </div>
            <p className="text-blue-50 text-center pt-2">
              Watch the metrics improve in real-time as the AI learns! 📈
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
