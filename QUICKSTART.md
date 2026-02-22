# Quick Start Guide 🚀

## Demo Mode (No Backend Required)
```bash
npm install
npm run dev
```
→ Open http://localhost:5173
→ Click "Demo Mode"
→ Use sliders to simulate sensor data

## Live Mode (Backend Required)
```bash
npm install
npm start
```
→ Open http://localhost:5173
→ Click "Live Mode"
→ Backend auto-fetches ESP32 data every 5 seconds

## Test Backend
```bash
# Terminal 1: Start backend
npm run backend

# Terminal 2: Run test
node test-backend.js
```

## Modes Explained

### Demo Mode
- ✅ No backend needed
- ✅ Interactive sliders
- ✅ Instant visualization
- ✅ Perfect for presentations

### Live Mode
- ✅ Real ESP32 data
- ✅ Auto-refresh every 5s
- ✅ Production monitoring
- ⚠️ Requires backend server

## Architecture

```
Frontend (React + Vite)
Port: 5173
├── Demo Mode → Uses sliders + dummyData.js
└── Live Mode → Fetches from Backend API

Backend (Express)
Port: 3000
├── GET /data → Returns latest sensor data
└── POST /data → Receives data from ESP32

ESP32 (Hardware)
└── POST to http://localhost:3000/data
```

## Files Changed
- `src/components/Dashboard.jsx` - Fixed useEffect dependencies
- `README.md` - Added comprehensive documentation
- `INTEGRATION_SUMMARY.md` - Detailed integration guide (NEW)
- `test-backend.js` - Backend testing script (NEW)
- `QUICKSTART.md` - This file (NEW)

## No Changes Made To:
- Demo mode functionality (preserved completely)
- 3D visualization components
- Sensor cards and sliders
- Data calculation logic
- UI/UX and styling

## Backend Already Integrated! ✅
The backend was already integrated in your project. I only:
1. Fixed a potential infinite loop bug in the Dashboard
2. Added comprehensive documentation
3. Created testing utilities

Your project is ready to use in both modes! 🎉
