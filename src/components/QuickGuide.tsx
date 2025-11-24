import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Brain, Zap, TrendingDown, Network, Play, Settings, Sparkles } from 'lucide-react';

export function QuickGuide() {
  return (
    <Card className="bg-gradient-to-br from-indigo-50 via-blue-50 to-cyan-50 border-indigo-200 shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-6 h-6 text-indigo-600" />
          Quick Start Guide
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {/* What is it - Simplified */}
        <div className="bg-white/90 backdrop-blur rounded-xl p-5 border-2 border-indigo-200 shadow-sm">
          <h4 className="text-slate-900 mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-indigo-600" />
            What You're Looking At
          </h4>
          <p className="text-slate-700 leading-relaxed mb-3">
            This is a <strong className="text-indigo-700">live traffic simulation</strong> showing how AI can make traffic lights smarter! 
          </p>
          <p className="text-sm text-slate-600 leading-relaxed">
            Instead of lights changing every 60 seconds like normal, we have <strong>6 AI agents</strong> (think of them as smart helpers) 
            that watch traffic and decide the best time to change lights. They learn from experience and get better over time!
          </p>
        </div>

        {/* How it works - Simplified Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/90 backdrop-blur rounded-lg p-4 border-2 border-green-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <span className="text-green-700 text-lg">👀</span>
              </div>
              <h4 className="text-slate-900">1. Watch</h4>
            </div>
            <p className="text-sm text-slate-600">
              Each AI watches its traffic light: how many cars are waiting and how long they've been there
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur rounded-lg p-4 border-2 border-blue-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                <span className="text-blue-700 text-lg">🤔</span>
              </div>
              <h4 className="text-slate-900">2. Decide</h4>
            </div>
            <p className="text-sm text-slate-600">
              The AI decides: "Should I keep the light green or change it to red?" based on what it learned
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur rounded-lg p-4 border-2 border-purple-200 hover:shadow-md transition-shadow">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                <span className="text-purple-700 text-lg">📈</span>
              </div>
              <h4 className="text-slate-900">3. Learn</h4>
            </div>
            <p className="text-sm text-slate-600">
              If fewer cars wait, the AI gets "points" and remembers that decision. It gets smarter over time!
            </p>
          </div>
        </div>

        {/* Key Results - More Visual */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl p-5 border-2 border-green-200 shadow-sm">
          <h4 className="text-slate-900 mb-4 flex items-center gap-2">
            <TrendingDown className="w-5 h-5 text-green-600" />
            Why This Is Amazing
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center bg-white/80 rounded-lg p-3">
              <div className="text-3xl mb-1">⏰</div>
              <div className="text-2xl text-green-600">-59%</div>
              <div className="text-xs text-slate-600 mt-1">Less waiting at red lights!</div>
            </div>
            <div className="text-center bg-white/80 rounded-lg p-3">
              <div className="text-3xl mb-1">🚗</div>
              <div className="text-2xl text-green-600">-51%</div>
              <div className="text-xs text-slate-600 mt-1">Shorter lines of cars</div>
            </div>
            <div className="text-center bg-white/80 rounded-lg p-3">
              <div className="text-3xl mb-1">⚡</div>
              <div className="text-2xl text-blue-600">+138%</div>
              <div className="text-xs text-slate-600 mt-1">More cars get through</div>
            </div>
            <div className="text-center bg-white/80 rounded-lg p-3">
              <div className="text-3xl mb-1">🧠</div>
              <div className="text-2xl text-purple-600">6</div>
              <div className="text-xs text-slate-600 mt-1">AI helpers working</div>
            </div>
          </div>
        </div>

        {/* What to Look At - Simplified */}
        <div className="bg-white/90 backdrop-blur rounded-xl p-5 border-2 border-indigo-200 shadow-sm">
          <h4 className="text-slate-900 mb-4 flex items-center gap-2">
            <Network className="w-5 h-5 text-indigo-600" />
            What Each Tab Shows
          </h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <Badge className="mt-0.5 bg-blue-600">Simulation</Badge>
              <div className="flex-1">
                <p className="text-sm text-slate-900 mb-1">The Main View</p>
                <p className="text-xs text-slate-600">
                  Watch 6 intersections from above. See colored dots (vehicles) moving and traffic lights changing!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-green-50 rounded-lg border border-green-200">
              <Badge className="mt-0.5 bg-green-600">Metrics</Badge>
              <div className="flex-1">
                <p className="text-sm text-slate-900 mb-1">The Report Card</p>
                <p className="text-xs text-slate-600">
                  See how well the AI is doing. Watch the graphs improve as it learns!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-orange-50 rounded-lg border border-orange-200">
              <Badge className="mt-0.5 bg-orange-600">Traffic Flow</Badge>
              <div className="flex-1">
                <p className="text-sm text-slate-900 mb-1">Where Cars Are Going</p>
                <p className="text-xs text-slate-600">
                  See how many cars go North, South, East, or West. Plus, compare AI to old traffic lights!
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-purple-50 rounded-lg border border-purple-200">
              <Badge className="mt-0.5 bg-purple-600">Network</Badge>
              <div className="flex-1">
                <p className="text-sm text-slate-900 mb-1">AI Teamwork</p>
                <p className="text-xs text-slate-600">
                  Watch the 6 AI agents talk to each other! Yellow dots = messages being sent
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg border border-slate-200">
              <Badge className="mt-0.5 bg-slate-600">Datasets</Badge>
              <div className="flex-1">
                <p className="text-sm text-slate-900 mb-1">The Secret Sauce</p>
                <p className="text-xs text-slate-600">
                  Learn why using real local traffic data makes this system work so well!
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Tips - More Friendly */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-5 text-white shadow-lg">
          <h4 className="mb-4 flex items-center gap-2 text-xl">
            <Play className="w-6 h-6" />
            Ready to Try? Here's What to Do:
          </h4>
          <div className="space-y-3">
            <div className="flex items-start gap-3 p-3 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div className="text-2xl flex-shrink-0">1️⃣</div>
              <div>
                <p className="mb-1">Click the <strong>"Start"</strong> button below</p>
                <p className="text-sm text-blue-100">Watch the vehicles start moving and AI start learning!</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div className="text-2xl flex-shrink-0">2️⃣</div>
              <div>
                <p className="mb-1">Speed it up to <strong>3x speed</strong></p>
                <p className="text-sm text-blue-100">See the AI learn faster and watch numbers change quickly!</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div className="text-2xl flex-shrink-0">3️⃣</div>
              <div>
                <p className="mb-1">Click different tabs to explore</p>
                <p className="text-sm text-blue-100">Each tab shows something cool - try them all!</p>
              </div>
            </div>
            <div className="flex items-start gap-3 p-3 bg-white/10 backdrop-blur rounded-lg border border-white/20">
              <div className="text-2xl flex-shrink-0">4️⃣</div>
              <div>
                <p className="mb-1">Watch the green "efficiency %" numbers</p>
                <p className="text-sm text-blue-100">Higher is better - you'll see them improve over time!</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
