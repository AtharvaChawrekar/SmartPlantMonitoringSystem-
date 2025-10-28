# 🌿 Smart Plant IoT Dashboard

A stunning, modern IoT dashboard for monitoring plant environmental sensors with real-time 3D visualizations powered by Three.js and React.

## ✨ Features

- **3D Interactive Visualization**: Beautiful Three.js particle system that responds to sensor data
- **Real-time Monitoring**: Live sensor data updates every 5 seconds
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

### Accessing the Dashboard

Open your browser and navigate to:
```
http://localhost:5173
```

## 📡 ESP32 Configuration

Configure your ESP32 to send POST requests to:
```
http://localhost:3000/data
```

Expected JSON format:
```json
{
  "temperature": 22.5,
  "humidity": 65.0,
  "light": 75.0,
  "moisture": 45.0
}
```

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
iot/
├── src/
│   ├── components/
│   │   ├── Scene3D.jsx           # 3D visualization component
│   │   ├── SensorCard.jsx        # Animated sensor card
│   │   ├── SensorCard.css
│   │   ├── DataVisualization.jsx # Chart component
│   │   └── DataVisualization.css
│   ├── App.jsx                   # Main app component
│   ├── App.css                   # Main app styles
│   ├── index.css                 # Global styles
│   └── main.jsx                  # Entry point
├── server.js                     # Backend server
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

### Adjust Update Frequency

In `src/App.jsx`, change the interval (default is 5000ms = 5 seconds):
```javascript
const interval = setInterval(fetchData, 5000);
```

## 🐛 Troubleshooting

**Frontend can't connect to backend:**
- Ensure backend is running on port 3000
- Check CORS configuration in `server.js`
- Verify proxy settings in `vite.config.js`

**3D scene not rendering:**
- Check browser WebGL support
- Update graphics drivers
- Try a different browser (Chrome recommended)

**Sensor data not updating:**
- Verify ESP32 is sending data to correct endpoint
- Check network connectivity
- Review backend console logs

## 📝 License

MIT License - feel free to use this project for your own IoT applications!

---

Made with 💚 for the IoT community

