# 📁 Dataset Structure & Organization

## Folder Organization

```
/data
├── README.md                    # Dataset integration instructions
├── DATASET_STRUCTURE.md         # This file
├── sample_traffic_data.csv      # Sample dataset for testing
└── [Your Kaggle CSV files]      # Place downloaded files here
```

---

## 📊 Sample Dataset Structure

### Sample File: `sample_traffic_data.csv`

This is a sample dataset showing the expected format:

**Columns:**
- `timestamp` - ISO 8601 datetime (e.g., 2024-01-01T06:00:00)
- `intersection_id` - Integer (1-6)
- `vehicle_count` - Number of vehicles observed
- `wait_time` - Average wait time in seconds
- `queue_length` - Number of vehicles in queue
- `signal_state` - Traffic light state (red/yellow/green)
- `traffic_density` - Decimal 0.0-1.0

**Example Row:**
```csv
2024-01-01T07:00:00,1,45,32.5,10,red,0.65
```

This represents:
- Time: 7:00 AM on Jan 1, 2024
- Intersection: #1
- Vehicles: 45
- Wait Time: 32.5 seconds
- Queue: 10 vehicles
- Signal: Red
- Density: 65% (high traffic)

---

## 🎯 Kaggle Dataset

### Where to Download
**URL:** https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset

### Expected Contents
The Kaggle dataset should contain:
- One or more CSV files with traffic data
- Metadata/description files (optional)
- Documentation (optional)

### File Placement
After downloading and extracting:
1. Keep the original ZIP as backup
2. Place CSV file(s) in this `/data` folder
3. Use the web interface to upload and analyze

---

## 🔍 Data Quality Checklist

Before uploading, verify:

✅ **File Format**
- [ ] File is CSV (not Excel/XLSX)
- [ ] Uses comma separators
- [ ] First row contains headers

✅ **Required Columns**
- [ ] Has timestamp or time column
- [ ] Has intersection/location identifier
- [ ] Has at least one metric (wait_time, queue_length, etc.)

✅ **Data Validity**
- [ ] No empty/missing required fields
- [ ] Timestamps are properly formatted
- [ ] Numbers are numeric (not text)
- [ ] Signal states use valid values

---

## 📈 Data Statistics

### Sample Data Stats:
- **Total Records:** 30
- **Intersections:** 6
- **Time Range:** 6 AM - 7 AM
- **Traffic Periods:** Normal (6 AM) + Rush Hour (7 AM)

### Expected Kaggle Dataset Stats:
- **Total Records:** Typically 1,000 - 100,000+
- **Intersections:** Variable (2-20+)
- **Time Range:** Days to months
- **Sampling Rate:** 1 minute to 1 hour intervals

---

## 🛠️ Supported Column Name Variations

The system automatically recognizes these variations:

| Standard | Variations Accepted |
|----------|-------------------|
| timestamp | time, Time, Timestamp |
| intersection_id | intersectionId, location, Location |
| vehicle_count | vehicleCount, VehicleCount, count |
| wait_time | waitTime, WaitTime, waiting_time |
| queue_length | queueLength, QueueLength, queue |
| signal_state | signalState, SignalState, signal |
| traffic_density | trafficDensity, TrafficDensity, density |

---

## 💾 Storage Recommendations

### Browser-Based (Current)
- Files are processed in browser memory
- No server-side storage required
- Upload each time you want to analyze

### Future Enhancements
- Local storage for recent datasets
- IndexedDB for large datasets
- Server-side database integration

---

## 🔄 Data Processing Pipeline

```
1. User uploads CSV file
   ↓
2. FileReader API reads file
   ↓
3. CSV Parser splits into rows/columns
   ↓
4. Data Normalizer standardizes format
   ↓
5. Validator checks data quality
   ↓
6. Statistics Calculator computes metrics
   ↓
7. Visualizer creates charts
   ↓
8. Display results to user
```

---

## 📊 Generated Insights

After uploading, you'll see:

### Overview Stats
- Total records
- Number of intersections
- Date range
- Average metrics

### Visualizations
- **By Intersection:** Bar charts comparing performance
- **Hourly Patterns:** Line charts showing daily trends
- **Correlations:** Scatter plots of relationships
- **Details:** Per-intersection performance cards

---

## 🎓 Understanding the Data

### Normal Traffic (Example: 6 AM)
- Vehicle Count: 10-30
- Wait Time: 8-25 seconds
- Queue Length: 1-8 vehicles
- Density: 0.15-0.50

### Rush Hour (Example: 7-9 AM, 5-7 PM)
- Vehicle Count: 40-60+
- Wait Time: 25-45+ seconds
- Queue Length: 8-16+ vehicles
- Density: 0.60-0.85+

### Signal States
- **Green:** Vehicles flowing through
- **Yellow:** Transition state
- **Red:** Vehicles stopped/queuing

---

## 🚀 Next Steps

1. **Download** Kaggle dataset
2. **Extract** CSV files
3. **Place** in this folder (optional)
4. **Upload** via web interface
5. **Analyze** and explore!

---

**Questions?** Check the main README.md or DATASET_INTEGRATION_GUIDE.md
