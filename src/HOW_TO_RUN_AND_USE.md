# 🚀 How to Run and Use the Dataset Feature

## Complete Step-by-Step Guide

---

## 📋 Prerequisites

Before starting, make sure you have:
- ✅ Node.js installed (version 14 or higher)
- ✅ npm or yarn package manager
- ✅ A modern web browser (Chrome, Firefox, Safari, or Edge)
- ✅ The Kaggle dataset downloaded (optional for testing - sample data is included)

---

## 🎬 Part 1: Running the Application

### Option 1: Using npm

```bash
# Open your terminal/command prompt
# Navigate to your project folder
cd path/to/your/project

# Install dependencies (first time only)
npm install

# Start the development server
npm run dev
```

### Option 2: Using yarn

```bash
# Open your terminal/command prompt
# Navigate to your project folder
cd path/to/your/project

# Install dependencies (first time only)
yarn install

# Start the development server
yarn dev
```

### What You'll See:

After running the command, you'll see output like this:
```
  VITE v5.x.x  ready in XXX ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

### Open in Browser:

1. **Copy the URL** shown in terminal (usually `http://localhost:5173/`)
2. **Open your browser**
3. **Paste the URL** in the address bar
4. Press **Enter**

---

## 🎯 Part 2: Navigating to the Datasets Tab

Once the application loads in your browser:

### Step 1: Scroll Down
The page opens with a **hero section** at the top. Scroll down past:
- Hero section with "TrafficAI" heading
- Features section
- Technology section
- Use cases

### Step 2: Find the Dashboard
Look for the section titled **"Interactive Dashboard"**
- It has a blue/purple gradient background
- Contains simulation controls
- Has 5 tabs at the top

### Step 3: Click the Datasets Tab
You'll see **5 tabs** in this order:
1. 🌐 **Simulation** (default)
2. 📊 **Metrics**
3. 📈 **Traffic Flow**
4. 🔗 **Network**
5. 💾 **Datasets** ← **CLICK THIS ONE**

**Visual Guide:**
```
┌─────────────────────────────────────────────────────────┐
│  🌐 Simulation | 📊 Metrics | 📈 Traffic | 🔗 Network | 💾 Datasets  │
└─────────────────────────────────────────────────────────┘
                                                      👆 Click here
```

---

## 📤 Part 3: Uploading Your CSV File

After clicking the **Datasets** tab, you'll see:

### What's on Screen:

1. **Dataset Feature Comparison Table** (top)
2. **Upload Kaggle Dataset Card** (middle) ← This is what you need
3. Space for visualizations (appears after upload)

### Upload Process:

#### Step 1: Locate the Upload Card
Look for a card with:
- 🗄️ **"Upload Kaggle Dataset"** heading
- Blue border with gradient background
- Instructions about downloading from Kaggle

#### Step 2: Click "Select CSV File"
In the middle of the card, you'll see:
- A **large upload icon** (cloud with arrow)
- Text: "Click to upload CSV file"
- A blue button labeled **"Select CSV File"**

**Click the button** or **click anywhere in the dashed box**

#### Step 3: Choose Your File
A file picker dialog will open:
- Navigate to where you saved the Kaggle CSV
- Select the CSV file
- Click **"Open"**

#### Step 4: Wait for Processing
You'll see:
- A **spinning loader** animation
- Text changes to **"Processing..."**
- Usually takes **2-5 seconds**

#### Step 5: Success!
When complete, you'll see:
- ✅ **Green success box** appears
- Shows dataset statistics:
  - Total records
  - Number of intersections
  - Average wait time
  - Average queue length
  - Time range
  - List of intersections found

---

## 📊 Part 4: Viewing the Visualizations

### Automatic Display

After successful upload, **scroll down** and you'll see new content:

### 1. Overview Stats (4 Cards)
```
┌─────────────┬─────────────┬─────────────┬─────────────┐
│ 📍 6        │ 📊 1000     │ ⏱️ 25.3s    │ 🚗 35      │
│ Intersect.  │ Data Points │ Avg Wait    │ Avg Vehicles│
└─────────────┴─────────────┴─────────────┴─────────────┘
```

### 2. Visualization Tabs (3 tabs)

**Tab 1: By Intersection**
- Bar charts comparing all intersections
- Shows wait times, queue lengths
- Vehicle counts per intersection
- Performance cards for each intersection

**Tab 2: Hourly Patterns**
- 24-hour line chart of traffic flow
- Wait time patterns throughout the day
- Identifies rush hours automatically

**Tab 3: Correlations**
- Scatter plot: Vehicle Count vs Wait Time
- Scatter plot: Queue Length vs Wait Time
- Shows relationships between metrics

### How to Switch Between Tabs:
Click the tab names at the top:
```
┌──────────────────────────────────────────────────┐
│ By Intersection | Hourly Patterns | Correlations │
└──────────────────────────────────────────────────┘
```

---

## 🧪 Testing with Sample Data (No Download Needed!)

### Quick Test Without Kaggle Account:

1. **Run the application** (as described above)
2. **Navigate to Datasets tab**
3. **Upload this file:** `/data/sample_traffic_data.csv`
   - This file is already in your project!
   - Contains 30 sample records
   - Shows 6 intersections
   - Demonstrates the format

### How to Find the Sample File:

**On macOS/Linux:**
```bash
# The file is located at:
your-project-folder/data/sample_traffic_data.csv
```

**On Windows:**
```
The file is located at:
your-project-folder\data\sample_traffic_data.csv
```

---

## 🎥 Visual Walkthrough

### Screen 1: Application Home
```
┌────────────────────────────────────┐
│  🧠 TrafficAI                      │  ← Navigation bar
├────────────────────────────────────┤
│                                    │
│  Smart Urban Traffic Signal        │
│  Control System                    │  ← Hero section
│                                    │
│  [Get Started]                     │
└────────────────────────────────────┘
     ↓ Scroll down
```

### Screen 2: Dashboard Section
```
┌────────────────────────────────────┐
│  Interactive Dashboard             │
├────────────────────────────────────┤
│  [Simulation] [Metrics] [Traffic]  │
│  [Network] [Datasets] ← Click      │  ← Tab bar
├────────────────────────────────────┤
│                                    │
│  Content area                      │
│                                    │
└────────────────────────────────────┘
```

### Screen 3: Datasets Tab (Before Upload)
```
┌────────────────────────────────────┐
│  Dataset Feature Comparison        │
│  [Table showing comparison]        │
├────────────────────────────────────┤
│  Upload Kaggle Dataset             │
│  ┌──────────────────────────────┐  │
│  │  📤 Upload Icon             │  │
│  │  Click to upload CSV file   │  │
│  │  [Select CSV File]          │  │  ← Click here
│  └──────────────────────────────┘  │
└────────────────────────────────────┘
```

### Screen 4: After Upload
```
┌────────────────────────────────────┐
│  ✅ Dataset loaded successfully!   │
│  Total Records: 1,000              │
│  Intersections: 6                  │
│  Avg Wait Time: 25.3s              │
├────────────────────────────────────┤
│  📊 Overview Stats                 │
│  [4 stat cards]                    │
├────────────────────────────────────┤
│  [By Intersection] [Hourly] [Corr] │  ← Visualization tabs
│  [Beautiful charts appear here]    │
└────────────────────────────────────┘
```

---

## ❓ Troubleshooting

### Problem: Application won't start

**Error:** `command not found: npm`
```bash
# Install Node.js first from: https://nodejs.org/
# Then try again
```

**Error:** `Cannot find module...`
```bash
# Delete node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Problem: Can't find the Datasets tab

**Solution:**
1. Make sure you scrolled down to the "Interactive Dashboard" section
2. Look for the 5-tab layout
3. The Datasets tab is the **last tab** (rightmost)
4. On mobile, you might see just icons - look for the 💾 database icon

### Problem: CSV upload does nothing

**Checklist:**
- ✅ File is actually a CSV (not Excel .xlsx)
- ✅ File size is reasonable (< 100MB)
- ✅ File has headers in first row
- ✅ Check browser console for errors (F12 → Console tab)

### Problem: Visualizations don't appear

**Solution:**
1. **Scroll down** - they appear below the upload card
2. Wait for the green success message first
3. Try refreshing the page and uploading again
4. Test with the sample data first

---

## 📱 Mobile / Tablet View

The app is responsive! On smaller screens:
- Tab names might be hidden (only icons shown)
- Charts adapt to screen size
- Upload card stacks vertically
- All features still work!

---

## 🎯 Quick Reference Card

| Action | Steps |
|--------|-------|
| **Start app** | `npm run dev` → Open browser to `localhost:5173` |
| **Find Datasets** | Scroll down → Click "Datasets" tab (5th tab) |
| **Upload CSV** | Click upload area → Select file → Wait |
| **View stats** | Automatic after upload → Shows in success box |
| **See charts** | Scroll down after upload → Click sub-tabs |
| **Test first** | Upload `/data/sample_traffic_data.csv` |

---

## 🌟 What to Do Next

After successfully uploading:

1. ✅ **Explore the charts** - Click through all 3 visualization tabs
2. ✅ **Compare intersections** - See which has worst traffic
3. ✅ **Find rush hours** - Look at hourly patterns
4. ✅ **Analyze correlations** - Understand relationships
5. ✅ **Try different datasets** - Upload multiple files to compare

---

## 📞 Still Need Help?

1. **Check the console** - Press F12, go to Console tab, look for errors
2. **Review the docs** - See `DATASET_INTEGRATION_GUIDE.md`
3. **Try sample data** - Use the included sample file first
4. **Check file format** - Compare your CSV to `sample_traffic_data.csv`

---

## 🎉 Success Checklist

- [ ] Application running in browser
- [ ] Scrolled to Interactive Dashboard
- [ ] Clicked Datasets tab
- [ ] Uploaded CSV file
- [ ] Saw green success message
- [ ] Viewing beautiful visualizations!

---

**You're all set! Enjoy analyzing your traffic data! 🚦📊✨**
