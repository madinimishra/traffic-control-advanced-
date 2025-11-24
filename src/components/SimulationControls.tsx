import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Slider } from './ui/slider';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface SimulationControlsProps {
  isRunning: boolean;
  setIsRunning: (value: boolean) => void;
  simulationSpeed: number;
  setSimulationSpeed: (value: number) => void;
  learningRate: number;
  setLearningRate: (value: number) => void;
}

export function SimulationControls({
  isRunning,
  setIsRunning,
  simulationSpeed,
  setSimulationSpeed,
  learningRate,
  setLearningRate,
}: SimulationControlsProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Play Controls */}
          <div className="space-y-3">
            <Label>Simulation Control</Label>
            <div className="flex gap-2">
              <Button
                onClick={() => setIsRunning(!isRunning)}
                className="flex-1"
                variant={isRunning ? "destructive" : "default"}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start
                  </>
                )}
              </Button>
              <Button
                onClick={() => setIsRunning(false)}
                variant="outline"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
            <Badge variant={isRunning ? "default" : "secondary"}>
              {isRunning ? "Running" : "Paused"}
            </Badge>
          </div>

          {/* Simulation Speed */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label>Simulation Speed</Label>
              <span className="text-slate-600">{simulationSpeed.toFixed(1)}x</span>
            </div>
            <Slider
              value={[simulationSpeed]}
              onValueChange={(value) => setSimulationSpeed(value[0])}
              min={0.5}
              max={3}
              step={0.1}
            />
          </div>

          {/* Learning Rate */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <Label>Learning Rate</Label>
              <span className="text-slate-600">{learningRate.toFixed(4)}</span>
            </div>
            <Slider
              value={[learningRate * 1000]}
              onValueChange={(value) => setLearningRate(value[0] / 1000)}
              min={0.1}
              max={10}
              step={0.1}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
