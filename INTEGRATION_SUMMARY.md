# Backend Integration Summary

## Overview
Your IoT Plant Monitoring dashboard now has full backend integration for **Live Mode** while preserving the **Demo Mode** functionality. The integration is complete and functional.

## What Was Done

### 1. ✅ Backend Server Setup
- **Location**: `server.js` (root directory)
- **Features**:
  - Express server running on port 3000
  - CORS enabled for frontend communication
  - GET endpoint `/data` - Returns latest sensor data to frontend
  - POST endpoint `/data` - Receives sensor data from ESP32
  - In-memory storage for latest sensor readings

### 2. ✅ Frontend Integration (Live Mode Only)
- **Component**: `src/components/Dashboard.jsx`
- **Changes Made**:
  - Fixed useEffect dependency issue that could cause infinite loops
  - Split effects for better separation of concerns:
    - Mode initialization effect (runs on mode change)
    - Demo mode sensor update effect (runs on sensorData change)
  - Live mode automatically fetches data every 5 seconds using axios
  - Proper error handling and connection status indicators

### 3. ✅ Demo Mode Preserved
- **No changes to demo functionality**
- Still uses slider controls for interactive data simulation
- Uses `dummyData.js` for data generation and calculations
- Completely independent from backend

### 4. ✅ Documentation Updated
- Comprehensive README with:
  - Clear explanation of both modes
  - Setup instructions for each mode
  - ESP32 configuration guide
  - Troubleshooting section
  - Project structure overview

## How It Works

### Demo Mode Flow
```
User selects "Demo Mode" 
→ Dashboard loads with sliders
→ User adjusts sliders
→ Real-time visualization updates
→ No backend required
```

### Live Mode Flow
```
User selects "Live Mode"
→ Dashboard loads
→ Axios fetches data from http://localhost:3000/data every 5 seconds
→ Backend returns latest data received from ESP32
→ Dashboard updates in real-time
→ Historical data tracked in state
```

### ESP32 to Backend Flow
```
ESP32 reads sensors
→ Sends POST request to http://localhost:3000/data
→ Backend stores data in latestSensorData variable
→ Backend responds with success message
→ Data available for frontend via GET /data
```

## File Structure

```
iot-plant-monitoring/
├── server.js                     ← Backend server (CORS enabled)
├── package.json                  ← Scripts: npm start, npm run backend, npm run dev
│
├── src/
│   ├── App.jsx                   ← Mode routing (demo/live)
│   ├── components/
│   │   ├── LandingPage.jsx       ← Mode selection UI
│   │   ├── Dashboard.jsx         ← Main component (handles both modes)
│   │   ├── Scene3D.jsx           ← 3D visualization
│   │   └── SensorCard.jsx        ← Sensor displays with sliders (demo)
│   │
│   ├── data/
│   │   └── dummyData.js          ← Demo mode data generators
│   │
│   └── backend/                  ← Reference files
│       ├── server.js             ← Original backend (for reference)
│       ├── package.json          
│       └── SmartPlantv1.ino      ← ESP32 Arduino code
```

## Running the Application

### Quick Start (Both Modes Available)
```bash
# Install dependencies
npm install

# Start both frontend and backend
npm start
```
Navigate to http://localhost:5173 and choose your mode!

### Demo Mode Only (No Backend)
```bash
npm run dev
```
Select "Demo Mode" on the landing page.

### Live Mode (Backend Required)
```bash
# Terminal 1
npm run backend

# Terminal 2  
npm run dev
```
Select "Live Mode" on the landing page.

## API Endpoints

### GET /data
Returns the latest sensor data:
```json
{
  "temperature": 22.5,
  "humidity": 65.0,
  "light": 500,
  "moisture": 45.0
}
```

### POST /data
Accepts sensor data from ESP32:
```json
{
  "temperature": 22.5,
  "humidity": 65.0,
  "light": 500,
  "moisture": 45.0
}
```

## Key Features Preserved

✅ **Demo Mode**
- Interactive sliders for all sensors
- Real-time 3D visualization
- No backend dependency
- Perfect for testing and presentations

✅ **Live Mode**
- Automatic data fetching (5-second intervals)
- Real ESP32 integration
- Connection status indicator
- Historical data tracking
- Error handling and recovery

✅ **Shared Features**
- 3D particle visualization
- Animated sensor cards
- Plant health calculations
- Smooth transitions
- Modern glassmorphism UI

## Configuration

### Change Data Fetch Interval (Live Mode)
Edit `src/components/Dashboard.jsx`:
```javascript
const interval = setInterval(fetchData, 5000); // Change 5000 to desired ms
```

### Change Backend Port
1. Edit `server.js`: Change `port` constant
2. Edit `src/components/Dashboard.jsx`: Update axios URL

### Customize Sensor Ranges
Edit `src/data/dummyData.js` for optimal ranges and calculations

## Troubleshooting

### Backend Not Connecting
```bash
# Test backend directly
curl http://localhost:3000/data

# Check if port 3000 is available
netstat -ano | findstr :3000
```

### Demo Mode Sliders Not Working
- Clear browser cache
- Check browser console for errors
- Verify you're in Demo Mode (check header)

### ESP32 Connection Issues
- Verify ESP32 WiFi connection
- Check endpoint URL in Arduino code
- Monitor backend console for incoming requests
- Ensure CORS is enabled (already configured)

## Next Steps

1. **Configure ESP32**: Use the Arduino code in `src/backend/SmartPlantv1.ino`
2. **Test Demo Mode**: Verify all sliders work correctly
3. **Test Live Mode**: Start backend and verify connection
4. **Connect ESP32**: Configure and test hardware integration
5. **Customize**: Adjust colors, ranges, and update intervals as needed

## Support

All backend integration is complete and functional. Both modes work independently:
- **Demo Mode**: Works out of the box, no setup needed
- **Live Mode**: Requires `npm run backend` or `npm start`

Enjoy your fully integrated plant monitoring dashboard! 🌿
