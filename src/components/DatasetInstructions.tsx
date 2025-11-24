import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Download, Upload, BarChart3, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Database } from 'lucide-react';

export function DatasetInstructions() {
  return (
    <Card className="border-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 p-[2px] shadow-xl">
      <div className="bg-white rounded-lg p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center shadow-lg">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-slate-900">Real Traffic Data Analysis</h3>
              <p className="text-sm text-slate-600">Upload, analyze, and simulate your traffic data</p>
            </div>
          </div>
          <a 
            href="https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset" 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Get Dataset
            </Button>
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="group p-6 rounded-xl bg-gradient-to-br from-blue-50 to-white border border-blue-100 hover:border-blue-300 transition-all hover:shadow-md">
            <div className="w-10 h-10 rounded-lg bg-blue-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Download className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-slate-900 mb-2">Download</h4>
            <p className="text-sm text-slate-600">Get the dataset from Kaggle</p>
          </div>

          <div className="group p-6 rounded-xl bg-gradient-to-br from-purple-50 to-white border border-purple-100 hover:border-purple-300 transition-all hover:shadow-md">
            <div className="w-10 h-10 rounded-lg bg-purple-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Upload className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-slate-900 mb-2">Upload</h4>
            <p className="text-sm text-slate-600">Upload your CSV file below</p>
          </div>

          <div className="group p-6 rounded-xl bg-gradient-to-br from-pink-50 to-white border border-pink-100 hover:border-pink-300 transition-all hover:shadow-md">
            <div className="w-10 h-10 rounded-lg bg-pink-500 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <h4 className="text-slate-900 mb-2">Analyze</h4>
            <p className="text-sm text-slate-600">Visualize and simulate patterns</p>
          </div>
        </div>
      </div>
    </Card>
  );
}