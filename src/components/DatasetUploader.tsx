import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { Upload, FileText, CheckCircle2, AlertCircle, Database, Download } from 'lucide-react';
import { loadDatasetFromFile, getDatasetSummary, TrafficDataPoint, DatasetSummary } from '../utils/dataLoader';

interface DatasetUploaderProps {
  onDatasetLoaded: (data: TrafficDataPoint[]) => void;
}

export function DatasetUploader({ onDatasetLoaded }: DatasetUploaderProps) {
  const [uploading, setUploading] = useState(false);
  const [summary, setSummary] = useState<DatasetSummary | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>('');

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);
    setFileName(file.name);

    try {
      const data = await loadDatasetFromFile(file);
      
      if (data.length === 0) {
        throw new Error('No valid data found in file');
      }

      const dataSummary = getDatasetSummary(data);
      setSummary(dataSummary);
      onDatasetLoaded(data);
      
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load dataset');
      setSummary(null);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Card */}
      <Card className="border-0 shadow-xl overflow-hidden">
        <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 p-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-lg bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Upload className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-white">Upload Dataset</h3>
          </div>
          <p className="text-blue-100 text-sm mb-6">
            Drag and drop your traffic CSV file or click to browse
          </p>

          {/* Upload Area */}
          <div className="relative">
            <input
              type="file"
              accept=".csv"
              onChange={handleFileUpload}
              className="hidden"
              id="dataset-upload"
              disabled={uploading}
            />
            <label 
              htmlFor="dataset-upload" 
              className="block cursor-pointer"
            >
              <div className="p-8 border-2 border-dashed border-white/30 rounded-xl bg-white/5 backdrop-blur-sm hover:bg-white/10 hover:border-white/50 transition-all">
                <div className="flex flex-col items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-sm">
                    {uploading ? (
                      <div className="w-8 h-8 border-4 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      <Upload className="w-8 h-8 text-white" />
                    )}
                  </div>
                  <div className="text-center">
                    <p className="text-white mb-1">
                      {uploading ? 'Processing your data...' : 'Drop CSV here or click to browse'}
                    </p>
                    <p className="text-sm text-blue-200">
                      Supports Kaggle traffic dataset format
                    </p>
                  </div>
                  {!uploading && (
                    <Button type="button" variant="secondary" className="mt-2">
                      <FileText className="w-4 h-4 mr-2" />
                      Choose File
                    </Button>
                  )}
                </div>
              </div>
            </label>
          </div>
        </div>

        {/* Messages Area */}
        <CardContent className="space-y-4">
          {/* Error Message */}
          {error && (
            <Alert variant="destructive" className="border-red-200">
              <AlertCircle className="w-4 h-4" />
              <AlertDescription>
                <strong>Upload failed:</strong> {error}
              </AlertDescription>
            </Alert>
          )}

          {/* Success Message */}
          {summary && (
            <div className="space-y-4">
              <Alert className="border-green-200 bg-gradient-to-r from-green-50 to-emerald-50">
                <CheckCircle2 className="w-4 h-4 text-green-600" />
                <AlertDescription>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <p className="text-green-900">
                        <strong>Success!</strong> {fileName}
                      </p>
                      <Badge className="bg-green-600">Ready</Badge>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="text-2xl text-green-900 mb-1">{summary.totalRecords.toLocaleString()}</div>
                        <div className="text-xs text-slate-600">Records</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="text-2xl text-blue-900 mb-1">{summary.intersections.length}</div>
                        <div className="text-xs text-slate-600">Intersections</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="text-2xl text-orange-900 mb-1">{summary.averages.waitTime.toFixed(1)}s</div>
                        <div className="text-xs text-slate-600">Avg Wait</div>
                      </div>
                      <div className="bg-white rounded-lg p-3 shadow-sm">
                        <div className="text-2xl text-purple-900 mb-1">{summary.averages.queueLength.toFixed(1)}</div>
                        <div className="text-xs text-slate-600">Avg Queue</div>
                      </div>
                    </div>
                  </div>
                </AlertDescription>
              </Alert>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Dataset Info */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">About the Dataset</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3 text-sm text-slate-600">
            <p>
              <strong className="text-slate-900">Source:</strong> Kaggle - Smart Traffic Management Dataset
            </p>
            <p>
              <strong className="text-slate-900">Purpose:</strong> Real-world traffic data for training and validating RL agents
            </p>
            <p>
              <strong className="text-slate-900">Expected Columns:</strong> timestamp, intersection_id, vehicle_count, wait_time, queue_length, signal_state, traffic_density
            </p>
            <p className="text-xs text-slate-500 mt-4">
              💡 Tip: The system will automatically detect column names even if they vary slightly from the expected format.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}