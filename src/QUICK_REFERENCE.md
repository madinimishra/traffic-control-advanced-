# ⚡ Quick Reference Card

## Ultra-Fast Command Reference

---

## 🚀 Start Application
```bash
npm install && npm run dev
```
Then open: `http://localhost:5173`

---

## 📍 Navigation
```
Home → Scroll down → Datasets tab (5th tab)
```

---

## 📤 Upload Dataset
```
1. Click upload area
2. Select CSV file
3. Wait 2-5 seconds
```

**Sample data:** `/data/sample_traffic_data.csv`

---

## 🎮 Run Simulation
```
1. Scroll to "Live Simulation"
2. Click Play ▶️
3. Watch traffic flow!
```

---

## ⌨️ Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `Space` | Play/Pause (when focused) |
| `→` | Step Forward |
| `R` | Reset (when focused) |
| `+` | Speed up |
| `-` | Speed down |

---

## 🎯 Playback Controls

| Control | Function |
|---------|----------|
| ▶️ Play | Auto-advance |
| ⏸️ Pause | Stop playback |
| → Step | Advance one record |
| 🔄 Reset | Return to start |
| Speed | 0.25x to 4x |

---

## 🚦 Signal Colors

| Color | Meaning |
|-------|---------|
| 🟢 Green | Flowing (vehicles pass) |
| 🟡 Yellow | Caution (transition) |
| 🔴 Red | Stopped (vehicles queue) |

---

## 📊 Density Colors

| Color | Range | Status |
|-------|-------|--------|
| 🟢 Green | 0-40% | Light traffic |
| 🟡 Yellow | 40-70% | Moderate |
| 🔴 Red | 70-100% | Congested |

---

## 📈 What Each Chart Shows

| Chart | Shows |
|-------|-------|
| **Wait Time** | Average wait time over time |
| **Metrics** | Vehicle count + queue length |
| **Density** | Overall traffic density |

---

## 📁 Important Files

| File | Location |
|------|----------|
| **Sample Data** | `/data/sample_traffic_data.csv` |
| **Setup Guide** | `/START_HERE.md` |
| **Sim Guide** | `/SIMULATION_GUIDE.md` |
| **Visual Guide** | `/VISUAL_GUIDE.md` |

---

## 🔗 Quick Links

**Kaggle Dataset:**
```
https://www.kaggle.com/datasets/smmmmmmmmmmmm/smart-traffic-management-dataset
```

---

## 🐛 Quick Fixes

| Problem | Solution |
|---------|----------|
| Won't start | `rm -rf node_modules && npm install` |
| Can't upload | Check file is CSV, not Excel |
| Won't play | Enable main simulation toggle (top) |
| Slow | Lower playback speed |

---

## 📋 CSV Format

Required columns:
```
timestamp, intersection_id, vehicle_count, 
wait_time, queue_length, signal_state, 
traffic_density
```

---

## ✅ Quick Checklist

Setup:
- [ ] `npm install`
- [ ] `npm run dev`
- [ ] Browser opened

Usage:
- [ ] Datasets tab clicked
- [ ] CSV uploaded
- [ ] Visualizations viewed
- [ ] Simulation started
- [ ] Charts studied

---

## 🎯 Common Commands

**Reset everything:**
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

**Quick test:**
```bash
npm run dev
# Upload: /data/sample_traffic_data.csv
# Click: Play button
```

---

## 📞 Help Index

| Need | Read |
|------|------|
| **Setup** | START_HERE.md |
| **Upload** | HOW_TO_RUN_AND_USE.md |
| **Simulation** | SIMULATION_GUIDE.md |
| **Visual** | VISUAL_GUIDE.md |
| **Everything** | README_MASTER.md |

---

## 💡 Pro Tips

1. ✅ Test with sample data first
2. ✅ Use 1x speed initially
3. ✅ Watch charts build up
4. ✅ Try Step Forward for details
5. ✅ Check all 3 viz tabs

---

## 🎓 Learning Sequence

```
1. START_HERE.md (5 min)
   ↓
2. Run app + upload sample (5 min)
   ↓
3. SIMULATION_GUIDE.md (15 min)
   ↓
4. Master the system!
```

---

## 🚀 One-Liner Setup

```bash
npm install && npm run dev && echo "Open http://localhost:5173"
```

---

## 📊 Metric Meanings

| Metric | What It Means |
|--------|---------------|
| **Vehicles** | Current vehicle count |
| **Wait Time** | Average wait (seconds) |
| **Queue** | Vehicles waiting |
| **Density** | Traffic level (%) |

---

## 🎮 Speed Guide

| Speed | When to Use |
|-------|-------------|
| **0.25x** | First time / learning |
| **1x** | Normal analysis |
| **2x** | Quick overview |
| **4x** | Fast preview |

---

## ✨ Success Indicators

You're doing it right when:
- ✅ Progress bar moves
- ✅ Signals change color
- ✅ Numbers update
- ✅ Charts grow
- ✅ Timestamp advances

---

**Save this for quick reference! 📋⚡**
