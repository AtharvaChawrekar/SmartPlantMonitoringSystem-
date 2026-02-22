# 🌿 Smart Plant IoT Dashboard

A stunning, modern IoT dashboard for monitoring plant environmental sensors with real-time 3D visualizations powered by Three.js and React.

## 🎮 Two Modes of Operation

### Demo Mode 🎨
- Interactive sliders to simulate sensor values
- No backend or ESP32 required
- Perfect for testing and demonstrations
- Real-time visualization updates as you adjust sliders
- All frontend features available

### Live Mode 📡
- Real-time data from ESP32 via Express backend
- Automatic data refresh every 5 seconds
- Backend server receives data from ESP32 sensors
- Historical data tracking
- Production-ready monitoring

## ✨ Features

- **3D Interactive Visualization**: Beautiful Three.js particle system that responds to sensor data
- **Dual Mode Support**: 
  - **Demo Mode**: Interactive sliders to simulate sensor data (no backend required)
  - **Live Mode**: Real-time data from ESP32 via backend server
- **Real-time Monitoring**: Live sensor data updates every 5 seconds (in Live Mode)
- **Animated UI**: Smooth animations using Framer Motion
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern Tech Stack**: React, Three.js, Express, and more

## 🎨 What's New

This redesigned dashboard includes:

- ✅ **3D Scene** with interactive particles and orbiting sensor indicators
- ✅ **Animated Sensor Cards** with gradient backgrounds and status indicators
- ✅ **Real-time Data Visualization** with interactive charts
- ✅ **Glassmorphism UI** with modern backdrop blur effects
- ✅ **Animated Background** with floating gradient orbs
- ✅ **Connection Status** indicator with pulse animation
- ✅ **Smooth Page Transitions** and loading states

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- ESP32 with sensors (temperature, humidity, light, moisture)

### Installation

1. Install dependencies:
```bash
npm install
```

### Running the Application

#### Demo Mode (No Backend Required)

To test the dashboard without connecting to an ESP32:

```bash
npm run dev
```

Then navigate to `http://localhost:5173` and select **Demo Mode**. You can use the sliders to simulate different sensor values.

#### Live Mode (Backend Required)

To run with real ESP32 data:

**Option 1: Run both backend and frontend together (Recommended)**
```bash
npm start
```

This will start:
- Backend server on `http://localhost:3000`
- Frontend dev server on `http://localhost:5173`

**Option 2: Run separately**

Terminal 1 (Backend):
```bash
npm run backend
```

Terminal 2 (Frontend):
```bash
npm run dev
```

Then navigate to `http://localhost:5173` and select **Live Mode**. The dashboard will automatically fetch data from the backend every 5 seconds.

### Accessing the Dashboard

Open your browser and navigate to:
```
http://localhost:5173
```

You'll see a landing page with two options:
- **Demo Mode**: Test the dashboard with interactive sliders
- **Live Mode**: Connect to real ESP32 sensor data

## 📡 ESP32 Configuration (Live Mode Only)

Configure your ESP32 to send POST requests to:
```
http://localhost:3000/data
```

Expected JSON format:
```json
{
  "temperature": 22.5,
  "humidity": 65.0,
  "light": 500,
  "moisture": 45.0
}
```

Reference the Arduino code in `src/backend/SmartPlantv1.ino` for ESP32 implementation.

## 🎯 Sensor Ranges

- **Temperature**: 0°C - 50°C
- **Humidity**: 0% - 100%
- **Light**: 0% - 100%
- **Moisture**: 0% - 100%

## 🛠️ Technology Stack

### Frontend
- **React 19** - UI framework
- **Three.js** - 3D graphics
- **React Three Fiber** - React renderer for Three.js
- **@react-three/drei** - Useful helpers for R3F
- **Framer Motion** - Animation library
- **Axios** - HTTP client
- **Vite** - Build tool

### Backend
- **Express.js** - Web server
- **CORS** - Cross-origin resource sharing

## 📁 Project Structure

```
iot-plant-monitoring/
├── src/
│   ├── components/
│   │   ├── LandingPage.jsx       # Landing page with mode selection
│   │   ├── LandingPage.css
│   │   ├── Dashboard.jsx         # Main dashboard component
│   │   ├── Scene3D.jsx           # 3D visualization component
│   │   ├── SensorCard.jsx        # Animated sensor card
│   │   ├── SensorCard.css
│   │   ├── DataVisualization.jsx # Chart component
│   │   └── DataVisualization.css
│   ├── data/
│   │   └── dummyData.js          # Demo mode data generators
│   ├── backend/
│   │   ├── server.js             # Backend server (reference)
│   │   ├── package.json
│   │   └── SmartPlantv1.ino      # ESP32 Arduino code
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Main app styles
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Entry point
├── server.js                     # Express backend server
├── package.json
├── vite.config.js
└── README.md
```

## 🎨 Customization

### Change Color Scheme

Edit the color values in component files:
- Temperature: `#ef4444` (red)
- Humidity: `#3b82f6` (blue)
- Light: `#f59e0b` (amber)
- Moisture: `#8b5cf6` (purple)
- Primary: `#4ade80` (green)

### Adjust Update Frequency (Live Mode Only)

In `src/components/Dashboard.jsx`, change the interval (default is 5000ms = 5 seconds):
```javascript
const interval = setInterval(fetchData, 5000);
```

### Customize Demo Mode Values

In `src/data/dummyData.js`, adjust the optimal ranges and sensor info to match your plant requirements.

## 🐛 Troubleshooting

**Frontend can't connect to backend (Live Mode):**
- Ensure backend is running on port 3000
- Check CORS configuration in `server.js`
- Verify proxy settings in `vite.config.js`
- Try running `npm start` to start both servers together

**Demo Mode not responding to sliders:**
- Make sure you selected "Demo Mode" from the landing page
- Check browser console for errors
- Try refreshing the page

**3D scene not rendering:**
- Check browser WebGL support
- Update graphics drivers
- Try a different browser (Chrome recommended)

**Sensor data not updating (Live Mode):**
- Verify ESP32 is sending data to correct endpoint (`http://localhost:3000/data`)
- Check network connectivity
- Review backend console logs
- Test the backend endpoint directly: `curl http://localhost:3000/data`

**Mode selection issues:**
- Clear browser cache
- Check that `LandingPage.jsx` and `App.jsx` are properly connected
- Verify no console errors on landing page

## 📝 License

MIT License - feel free to use this project for your own IoT applications!

---

Made with 💚 for the IoT community

