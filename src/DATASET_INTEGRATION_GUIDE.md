# 📊 Kaggle Dataset Integration Guide

## Overview
This guide will help you integrate the **Smart Traffic Management Dataset** from Kaggle into your Traffic Signal Control System.

---

## 🔗 Dataset Link
**Kaggle Dataset:** https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset

---

## 📥 Step-by-Step Integration

### Step 1: Download the Dataset

1. **Visit Kaggle:**
   - Go to: https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset
   - Sign in to your Kaggle account (or create one if needed)

2. **Download:**
   - Click the **"Download"** button on the dataset page
   - The dataset will download as a ZIP file

3. **Extract:**
   - Extract the ZIP file to access the CSV files inside

### Step 2: Upload to the Application

1. **Run Your Application:**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

2. **Navigate to Datasets Tab:**
   - Open the application in your browser
   - Scroll down to the "Interactive Dashboard" section
   - Click on the **"Datasets"** tab

3. **Upload CSV:**
   - Click the **"Upload Kaggle Dataset"** card
   - Click **"Select CSV File"** button
   - Choose the main traffic data CSV file from the extracted folder
   - Wait for processing (a few seconds)

4. **View Results:**
   - Once uploaded, you'll see a success message with dataset statistics
   - The dataset visualization will automatically appear below

### Step 3: Explore the Data

After uploading, you can:
- ✅ View **summary statistics** (total records, intersections, averages)
- ✅ Explore **hourly traffic patterns** (rush hour analysis)
- ✅ Analyze **performance by intersection**
- ✅ See **correlations** between metrics (vehicle count vs wait time)
- ✅ Compare **real data** to the simulated data

---

## 📋 Expected Dataset Format

The application expects CSV files with these columns (column names can vary slightly):

| Column Name | Alternative Names | Description | Example |
|-------------|------------------|-------------|---------|
| `timestamp` | time, Time, Timestamp | Date/time of observation | 2024-01-01T06:00:00 |
| `intersection_id` | intersectionId, location, Location | Intersection identifier | 1, 2, 3, etc. |
| `vehicle_count` | vehicleCount, VehicleCount, count | Number of vehicles | 25 |
| `wait_time` | waitTime, WaitTime, waiting_time | Average wait time (seconds) | 18.5 |
| `queue_length` | queueLength, QueueLength, queue | Queue length | 5 |
| `signal_state` | signalState, SignalState, signal | Traffic light state | red, yellow, green |
| `traffic_density` | trafficDensity, TrafficDensity, density | Traffic density (0-1) | 0.65 |

**Note:** The system is flexible and will try to match column names even if they don't exactly match.

---

## 🎯 What You Can Do With the Dataset

### 1. **Visualize Real Traffic Patterns**
- See actual hourly traffic variations
- Identify rush hours and peak times
- Understand traffic flow by intersection

### 2. **Compare Intersections**
- Which intersections have the longest wait times?
- Which have the highest traffic density?
- Performance comparison across locations

### 3. **Analyze Correlations**
- How does vehicle count affect wait time?
- Relationship between queue length and delays
- Traffic density patterns

### 4. **Train RL Agents** (Future Enhancement)
- Use real data to train AI agents
- Test learned policies on actual patterns
- Validate simulation against reality

---

## 🧪 Testing with Sample Data

A sample CSV file is provided at `/data/sample_traffic_data.csv` for testing purposes. This file:
- Contains 30 sample records
- Covers 6 intersections
- Includes rush hour (7 AM) and normal traffic (6 AM)
- Demonstrates the expected format

**To test:** Upload this sample file to see how the system works before using the real Kaggle dataset.

---

## 🔧 Troubleshooting

### Problem: "No valid data found in file"
**Solutions:**
- Ensure the CSV file is properly formatted
- Check that column headers are in the first row
- Verify the file isn't empty or corrupted

### Problem: Column names not recognized
**Solutions:**
- The system tries to match common variations
- If needed, rename columns to match expected names
- Check the console for detailed error messages

### Problem: Upload button not working
**Solutions:**
- Ensure the file is a CSV (not Excel or other format)
- Try a smaller file first (< 100MB)
- Check browser console for JavaScript errors

### Problem: Visualization not appearing
**Solutions:**
- Scroll down after upload - it appears below the uploader
- Try switching tabs (away and back to Datasets tab)
- Refresh the page and upload again

---

## 📊 Data Processing Details

When you upload a CSV file, the system:

1. **Parses CSV** - Reads and splits the CSV into rows and columns
2. **Normalizes Data** - Converts column names to standard format
3. **Validates** - Checks for required fields and data types
4. **Calculates Statistics** - Computes averages, ranges, and summaries
5. **Groups Data** - Organizes by intersection and time
6. **Generates Visualizations** - Creates charts and graphs

All processing happens in your browser - no data is sent to external servers.

---

## 🚀 Advanced Usage

### Filter by Hour
The system automatically groups data by hour (0-23) to show daily patterns.

### Filter by Intersection
Each intersection's performance is calculated separately for detailed analysis.

### Export Analysis
Future versions will allow exporting analysis results and trained models.

---

## 💡 Tips for Best Results

1. **Use Complete Data:** Datasets with more records (1000+) provide better insights
2. **Multiple Intersections:** Data covering 4-6+ intersections is ideal
3. **Time Coverage:** Include multiple hours/days for pattern analysis
4. **Data Quality:** Ensure timestamps are properly formatted
5. **Consistent Units:** Keep units consistent (seconds, meters, etc.)

---

## 📚 Additional Resources

- **Kaggle Dataset Page:** Full description and download
- **Application Documentation:** See `SIMULATION_GUIDE.md`
- **Data Format Reference:** See `sample_traffic_data.csv`

---

## ✨ What's Next?

After integrating the dataset, you can:
- 📈 Compare real vs simulated performance
- 🧠 Use real patterns to improve RL agent training
- 📊 Generate reports and insights
- 🎯 Validate your traffic control strategies

---

**Need Help?** Check the console for detailed error messages or create an issue in the repository.

Happy analyzing! 🚦📊
