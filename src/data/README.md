# Dataset Integration Guide

## 📥 How to Add the Kaggle Dataset

### Step 1: Download the Dataset
1. Go to: https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset
2. Click "Download" button (you may need to sign in to Kaggle)
3. Extract the downloaded ZIP file

### Step 2: Add Dataset Files
Place the CSV files in this `/data` folder:
```
/data
  ├── traffic_data.csv          (main traffic data)
  ├── sensor_data.csv           (if available)
  ├── vehicle_counts.csv        (if available)
  └── README.md                 (this file)
```

### Step 3: File Format Expected
The dataset should contain columns like:
- `timestamp` or `time` - Time of observation
- `intersection_id` or `location` - Intersection identifier
- `vehicle_count` - Number of vehicles
- `wait_time` - Average wait time
- `queue_length` - Queue length
- `signal_state` - Traffic signal state
- `traffic_density` - Traffic density measure

### Step 4: Using the Dataset
Once you place the CSV files here, the application will automatically detect and load them. You'll see a "Real Data" toggle in the dashboard.

## 📊 Dataset Information

**Source:** Kaggle - Smart Traffic Management Dataset
**Link:** https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset

This dataset contains real-world traffic data that can be used to train and validate the RL agents.

## 🔧 Troubleshooting

If the dataset doesn't load:
1. Check file names match expected names
2. Ensure CSV format is valid
3. Check console for error messages
4. Verify column names match expected schema
