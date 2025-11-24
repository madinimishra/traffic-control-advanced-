// Data Loader Utility for Traffic Dataset
// This utility helps load and parse CSV data from the Kaggle dataset

export interface TrafficDataPoint {
  timestamp: string;
  intersectionId: number;
  vehicleCount: number;
  waitTime: number;
  queueLength: number;
  signalState: string;
  trafficDensity: number;
  throughput?: number;
  efficiency?: number;
}

export interface DatasetSummary {
  totalRecords: number;
  intersections: number[];
  timeRange: {
    start: string;
    end: string;
  };
  averages: {
    vehicleCount: number;
    waitTime: number;
    queueLength: number;
  };
}

/**
 * Parse CSV text to array of objects
 */
export function parseCSV(csvText: string): any[] {
  const lines = csvText.trim().split('\n');
  if (lines.length < 2) return [];

  const headers = lines[0].split(',').map(h => h.trim());
  const data: any[] = [];

  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim());
    const row: any = {};
    
    headers.forEach((header, index) => {
      const value = values[index];
      // Try to parse as number, otherwise keep as string
      row[header] = isNaN(Number(value)) ? value : Number(value);
    });
    
    data.push(row);
  }

  return data;
}

/**
 * Load dataset from a file (simulated - in real app would use File API)
 */
export async function loadDatasetFromFile(file: File): Promise<TrafficDataPoint[]> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const csvText = e.target?.result as string;
        const rawData = parseCSV(csvText);
        const trafficData = normalizeData(rawData);
        resolve(trafficData);
      } catch (error) {
        reject(error);
      }
    };
    
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}

/**
 * Normalize raw CSV data to our TrafficDataPoint format
 */
function normalizeData(rawData: any[]): TrafficDataPoint[] {
  return rawData.map(row => {
    // Handle different possible column name variations
    const timestamp = row.timestamp || row.time || row.Time || row.Timestamp || new Date().toISOString();
    const intersectionId = row.intersection_id || row.intersectionId || row.location || row.Location || 1;
    const vehicleCount = row.vehicle_count || row.vehicleCount || row.VehicleCount || row.count || 0;
    const waitTime = row.wait_time || row.waitTime || row.WaitTime || row.waiting_time || 0;
    const queueLength = row.queue_length || row.queueLength || row.QueueLength || row.queue || 0;
    const signalState = row.signal_state || row.signalState || row.SignalState || row.signal || 'red';
    const trafficDensity = row.traffic_density || row.trafficDensity || row.TrafficDensity || row.density || 0;
    const throughput = row.throughput || row.Throughput || undefined;
    const efficiency = row.efficiency || row.Efficiency || undefined;

    return {
      timestamp: String(timestamp),
      intersectionId: Number(intersectionId),
      vehicleCount: Number(vehicleCount),
      waitTime: Number(waitTime),
      queueLength: Number(queueLength),
      signalState: String(signalState).toLowerCase(),
      trafficDensity: Number(trafficDensity),
      throughput: throughput ? Number(throughput) : undefined,
      efficiency: efficiency ? Number(efficiency) : undefined,
    };
  });
}

/**
 * Get summary statistics from dataset
 */
export function getDatasetSummary(data: TrafficDataPoint[]): DatasetSummary {
  if (data.length === 0) {
    return {
      totalRecords: 0,
      intersections: [],
      timeRange: { start: '', end: '' },
      averages: { vehicleCount: 0, waitTime: 0, queueLength: 0 },
    };
  }

  const intersections = Array.from(new Set(data.map(d => d.intersectionId))).sort();
  const timestamps = data.map(d => d.timestamp).sort();
  
  const totalVehicles = data.reduce((sum, d) => sum + d.vehicleCount, 0);
  const totalWaitTime = data.reduce((sum, d) => sum + d.waitTime, 0);
  const totalQueueLength = data.reduce((sum, d) => sum + d.queueLength, 0);

  return {
    totalRecords: data.length,
    intersections,
    timeRange: {
      start: timestamps[0],
      end: timestamps[timestamps.length - 1],
    },
    averages: {
      vehicleCount: totalVehicles / data.length,
      waitTime: totalWaitTime / data.length,
      queueLength: totalQueueLength / data.length,
    },
  };
}

/**
 * Filter data by intersection
 */
export function filterByIntersection(data: TrafficDataPoint[], intersectionId: number): TrafficDataPoint[] {
  return data.filter(d => d.intersectionId === intersectionId);
}

/**
 * Filter data by time range
 */
export function filterByTimeRange(data: TrafficDataPoint[], startTime: string, endTime: string): TrafficDataPoint[] {
  return data.filter(d => d.timestamp >= startTime && d.timestamp <= endTime);
}

/**
 * Get data for a specific hour of day (0-23)
 */
export function filterByHour(data: TrafficDataPoint[], hour: number): TrafficDataPoint[] {
  return data.filter(d => {
    const date = new Date(d.timestamp);
    return date.getHours() === hour;
  });
}

/**
 * Calculate average metrics per intersection
 */
export function getIntersectionMetrics(data: TrafficDataPoint[]): Map<number, any> {
  const metricsMap = new Map();
  
  const intersections = Array.from(new Set(data.map(d => d.intersectionId)));
  
  intersections.forEach(id => {
    const intersectionData = filterByIntersection(data, id);
    const total = intersectionData.length;
    
    if (total > 0) {
      metricsMap.set(id, {
        avgVehicleCount: intersectionData.reduce((sum, d) => sum + d.vehicleCount, 0) / total,
        avgWaitTime: intersectionData.reduce((sum, d) => sum + d.waitTime, 0) / total,
        avgQueueLength: intersectionData.reduce((sum, d) => sum + d.queueLength, 0) / total,
        avgTrafficDensity: intersectionData.reduce((sum, d) => sum + d.trafficDensity, 0) / total,
        recordCount: total,
      });
    }
  });
  
  return metricsMap;
}

/**
 * Generate sample data (for when real dataset is not available)
 */
export function generateSampleData(numRecords: number = 1000): TrafficDataPoint[] {
  const data: TrafficDataPoint[] = [];
  const intersections = [1, 2, 3, 4, 5, 6];
  const signals = ['red', 'yellow', 'green'];
  
  const startTime = new Date('2024-01-01T00:00:00');
  
  for (let i = 0; i < numRecords; i++) {
    const timestamp = new Date(startTime.getTime() + i * 60000); // 1 minute intervals
    const hour = timestamp.getHours();
    
    // Simulate rush hour traffic (7-9 AM, 5-7 PM)
    const isRushHour = (hour >= 7 && hour <= 9) || (hour >= 17 && hour <= 19);
    const baseTraffic = isRushHour ? 50 : 20;
    
    data.push({
      timestamp: timestamp.toISOString(),
      intersectionId: intersections[Math.floor(Math.random() * intersections.length)],
      vehicleCount: baseTraffic + Math.floor(Math.random() * 30),
      waitTime: isRushHour ? 20 + Math.random() * 40 : 10 + Math.random() * 20,
      queueLength: isRushHour ? 5 + Math.floor(Math.random() * 15) : Math.floor(Math.random() * 8),
      signalState: signals[Math.floor(Math.random() * signals.length)],
      trafficDensity: isRushHour ? 0.6 + Math.random() * 0.3 : 0.2 + Math.random() * 0.4,
      throughput: 100 + Math.floor(Math.random() * 200),
      efficiency: 60 + Math.random() * 35,
    });
  }
  
  return data;
}
