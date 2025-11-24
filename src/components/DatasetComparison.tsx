import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Badge } from './ui/badge';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';
import { CheckCircle2, XCircle, Database, MapPin, Download, ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

export function DatasetComparison() {
  const comparisonData = [
    {
      feature: 'Source',
      typical: 'Synthetic/Simulated',
      proposed: 'Local sensor/camera/IoT feeds',
      advantage: true,
    },
    {
      feature: 'Intersection Layouts',
      typical: '2-6 standard scenarios',
      proposed: 'Custom urban layouts',
      advantage: true,
    },
    {
      feature: 'Vehicle Heterogeneity',
      typical: 'Limited types',
      proposed: 'Real local vehicle mixes',
      advantage: true,
    },
    {
      feature: 'Pedestrian/Emergency Data',
      typical: 'Sometimes absent',
      proposed: 'Locally annotated, context-specific',
      advantage: true,
    },
    {
      feature: 'Temporal Patterns',
      typical: 'Generated patterns',
      proposed: 'True hourly/daily urban variations',
      advantage: true,
    },
    {
      feature: 'Real-World Adaptability',
      typical: 'Limited',
      proposed: 'Directly deployable',
      advantage: true,
    },
  ];

  const datasets = [
    {
      name: 'Urban Traffic Light Control Dataset',
      type: 'Standard',
      intersections: '2-6',
      features: ['Vehicle positions', 'Velocities', 'Queue lengths', 'Pedestrian counts'],
      usage: 'Benchmarking',
      source: 'Kaggle',
    },
    {
      name: 'SUMO/CityFlow Offline RL',
      type: 'Standard',
      intersections: 'Variable',
      features: ['Vehicle counts', 'Phase actions', 'Simulated traffic'],
      usage: 'Research',
      source: 'Academic',
    },
    {
      name: 'Local Urban Dataset (Proposed)',
      type: 'Custom',
      intersections: '6 (City-specific)',
      features: ['Real sensor data', 'Camera feeds', 'Emergency signals', 'Event-based surges', 'Local patterns'],
      usage: 'Production',
      source: 'Local IoT',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Dataset Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>Dataset Feature Comparison</CardTitle>
          <CardDescription>
            Key differences between typical datasets and the proposed local urban dataset
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                <TableHead>Typical Datasets</TableHead>
                <TableHead>Proposed Dataset</TableHead>
                <TableHead className="text-center">Advantage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisonData.map((row, idx) => (
                <TableRow key={idx}>
                  <TableCell>{row.feature}</TableCell>
                  <TableCell className="text-slate-600">{row.typical}</TableCell>
                  <TableCell className="text-blue-600">{row.proposed}</TableCell>
                  <TableCell className="text-center">
                    {row.advantage ? (
                      <CheckCircle2 className="w-5 h-5 text-green-600 mx-auto" />
                    ) : (
                      <XCircle className="w-5 h-5 text-slate-400 mx-auto" />
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Available Datasets */}
      <Card>
        <CardHeader>
          <CardTitle>Dataset Overview</CardTitle>
          <CardDescription>
            Comparison of available datasets for traffic signal control research
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {datasets.map((dataset, idx) => (
              <div
                key={idx}
                className={`p-4 rounded-lg border-2 ${
                  dataset.type === 'Custom'
                    ? 'border-blue-600 bg-blue-50'
                    : 'border-slate-200 bg-slate-50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        {dataset.type === 'Custom' ? (
                          <MapPin className="w-5 h-5 text-blue-600" />
                        ) : (
                          <Database className="w-5 h-5 text-slate-600" />
                        )}
                        <h3 className="text-slate-900">{dataset.name}</h3>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={dataset.type === 'Custom' ? 'default' : 'secondary'}>
                          {dataset.type}
                        </Badge>
                        <span className="text-sm text-slate-600">
                          Source: {dataset.source}
                        </span>
                      </div>
                    </div>
                    <Badge variant="outline">{dataset.usage}</Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <div className="text-sm text-slate-600 mb-1">Intersections</div>
                      <div className="text-slate-900">{dataset.intersections}</div>
                    </div>
                    <div>
                      <div className="text-sm text-slate-600 mb-1">Key Features</div>
                      <div className="flex flex-wrap gap-1">
                        {dataset.features.map((feature, fIdx) => (
                          <Badge key={fIdx} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Innovation Highlights */}
      <Card>
        <CardHeader>
          <CardTitle>Dataset Innovation Highlights</CardTitle>
          <CardDescription>
            What differentiates the proposed local urban dataset
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <h4 className="text-green-900 mb-2">Real-World Context</h4>
              <p className="text-sm text-green-700">
                Captures actual local traffic patterns including rush hours, events, and seasonal variations unique to the deployment area.
              </p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <h4 className="text-blue-900 mb-2">Heterogeneous Data</h4>
              <p className="text-sm text-blue-700">
                Includes diverse vehicle types, pedestrian flows, emergency vehicle priorities, and public transit integration.
              </p>
            </div>
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <h4 className="text-purple-900 mb-2">IoT Integration</h4>
              <p className="text-sm text-purple-700">
                Leverages modern sensor networks, traffic cameras, and connected vehicle data for comprehensive real-time insights.
              </p>
            </div>
            <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
              <h4 className="text-orange-900 mb-2">Direct Deployment</h4>
              <p className="text-sm text-orange-700">
                Trained on actual deployment conditions, enabling immediate production use without sim-to-real transfer challenges.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}