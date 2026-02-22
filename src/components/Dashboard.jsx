import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import Scene3D from './Scene3D';
import SensorCard from './SensorCard';
import DataVisualization from './DataVisualization';
import { generateDummyData, generateHistoricalData, getPlantHealth, getRecommendations } from '../data/dummyData';

// Icons
const TempIcon = () => <span style={{ fontSize: '3rem' }}>🌡️</span>;
const HumidityIcon = () => <span style={{ fontSize: '3rem' }}>💧</span>;
const LightIcon = () => <span style={{ fontSize: '3rem' }}>☀️</span>;
const MoistureIcon = () => <span style={{ fontSize: '3rem' }}>🌱</span>;

function Dashboard({ mode, onBack }) {
  // Initial slider-controlled values for demo mode
  const [sensorData, setSensorData] = useState(mode === 'demo' ? {
    temperature: 22.0,
    humidity: 65.0,
    light: 500,
    moisture: 55.0
  } : null);
  const [dataHistory, setDataHistory] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState(null);
  const [plantHealth, setPlantHealth] = useState(null);
  const [recommendations, setRecommendations] = useState([]);

  // Handler for slider changes - updates data in real-time
  const handleSliderChange = (type, value) => {
    setSensorData(prev => ({
      ...prev,
      [type]: parseFloat(value)
    }));
    setLastUpdate(new Date());
  };

  // Effect for initial setup based on mode
  useEffect(() => {
    if (mode === 'demo') {
      // Demo mode: slider-controlled, no random updates
      setIsConnected(true);
      setLastUpdate(new Date());
      
      // Initialize history with current data
      const initialHistory = Array.from({ length: 24 }, (_, i) => ({
        ...sensorData,
        timestamp: Date.now() - (23 - i) * 3600000
      }));
      setDataHistory(initialHistory);
      
      // NO AUTOMATIC UPDATES - only manual slider changes
    } else {
      // Live mode: fetch from backend
      const fetchData = async () => {
        try {
          const response = await axios.get('http://localhost:3000/data');
          setSensorData(response.data);
          setIsConnected(true);
          setLastUpdate(new Date());
          setPlantHealth(getPlantHealth(response.data));
          setRecommendations(getRecommendations(response.data));
          
          // Store historical data
          setDataHistory(prev => [...prev.slice(-23), {
            ...response.data,
            timestamp: Date.now()
          }]);
        } catch (error) {
          console.error("Error fetching sensor data:", error);
          setIsConnected(false);
        }
      };

      fetchData(); // Initial fetch
      const interval = setInterval(fetchData, 5000); // Fetch every 5 seconds

      return () => clearInterval(interval);
    }
  }, [mode]);

  // Update plant health and recommendations when sensor data changes in demo mode
  useEffect(() => {
    if (mode === 'demo') {
      setPlantHealth(getPlantHealth(sensorData));
      setRecommendations(getRecommendations(sensorData));
    }
  }, [sensorData, mode]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 }
    }
  };

  return (
    <div className="app">
      {/* Animated background */}
      <div className="background-animation">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.div 
        className="container"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Header */}
        <motion.header className="header" variants={itemVariants}>
          <div className="header-content">
            <motion.div 
              className="logo-container"
              animate={{ 
                rotate: [0, 5, -5, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <span className="logo-icon">🌿</span>
            </motion.div>
            <div>
              <h1 className="title">Plantya</h1>
              <p className="subtitle">
                {mode === 'demo' ? 'Demo Mode - Simulated Data' : 'Live Mode - Real-time Data'}
              </p>
            </div>
          </div>
          
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <motion.div 
              className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}
              animate={{ 
                boxShadow: isConnected 
                  ? ['0 0 10px #4ade80', '0 0 20px #4ade80', '0 0 10px #4ade80']
                  : ['0 0 10px #ef4444', '0 0 20px #ef4444', '0 0 10px #ef4444']
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="status-dot"></span>
              {isConnected ? 'Connected' : 'Disconnected'}
            </motion.div>
            
            <motion.button
              className="back-button"
              onClick={onBack}
              whileTap={{ scale: 0.98 }}
            >
              ← Back
            </motion.button>
          </div>
        </motion.header>

        {/* Show content only if we have data (demo mode always has data, live mode waits for ESP32) */}
        {sensorData ? (
          <>
            {/* 3D Visualization */}
            <motion.div variants={itemVariants}>
              <Scene3D sensorData={sensorData} />
            </motion.div>

            {/* Last Update Info */}
            {lastUpdate && (
              <motion.div 
                className="last-update"
                variants={itemVariants}
              >
                Last updated: {lastUpdate.toLocaleTimeString()}
              </motion.div>
            )}

            {/* Sensor Cards Grid */}
            <motion.div 
              className="sensor-grid"
              variants={containerVariants}
            >
              <SensorCard
                type="temperature"
                value={sensorData.temperature}
                icon={<TempIcon />}
                unit="°C"
                color="#ef4444"
                gradient="linear-gradient(135deg, rgba(239, 68, 68, 0.2), rgba(239, 68, 68, 0.05))"
                min={0}
                max={50}
                step={0.1}
                onSliderChange={handleSliderChange}
                isDemoMode={mode === 'demo'}
              />
              <SensorCard
                type="humidity"
                value={sensorData.humidity}
                icon={<HumidityIcon />}
                unit="%"
                color="#3b82f6"
                gradient="linear-gradient(135deg, rgba(59, 130, 246, 0.2), rgba(59, 130, 246, 0.05))"
                min={0}
                max={100}
                step={0.1}
                onSliderChange={handleSliderChange}
                isDemoMode={mode === 'demo'}
              />
              <SensorCard
                type="light"
                value={sensorData.light}
                icon={<LightIcon />}
                unit=""
                color="#f59e0b"
                gradient="linear-gradient(135deg, rgba(245, 158, 11, 0.2), rgba(245, 158, 11, 0.05))"
                min={0}
                max={1000}
                step={1}
                onSliderChange={handleSliderChange}
                isDemoMode={mode === 'demo'}
              />
              <SensorCard
                type="moisture"
                value={sensorData.moisture}
                icon={<MoistureIcon />}
                unit="%"
                color="#8b5cf6"
                gradient="linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(139, 92, 246, 0.05))"
                min={0}
                max={100}
                step={0.1}
                onSliderChange={handleSliderChange}
                isDemoMode={mode === 'demo'}
              />
            </motion.div>
          </>
        ) : (
          // Waiting for ESP32 connection in Live Mode
          <motion.div 
            className="loading-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ minHeight: '60vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}
          >
            <motion.div 
              className="loading-spinner"
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              style={{ fontSize: '5rem', marginBottom: '2rem' }}
            >
              🌿
            </motion.div>
            <h2 style={{ fontSize: '2rem', marginBottom: '1rem', color: '#fff' }}>
              Waiting for ESP32 Board
            </h2>
            <p className="loading-text" style={{ fontSize: '1.2rem', color: 'rgba(255, 255, 255, 0.7)' }}>
              Make sure your ESP32 is connected and sending data to http://localhost:3000/data
            </p>
            <motion.div
              style={{ 
                marginTop: '2rem',
                padding: '1rem 2rem',
                background: 'rgba(239, 68, 68, 0.1)',
                borderRadius: '12px',
                border: '1px solid rgba(239, 68, 68, 0.3)'
              }}
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p style={{ color: '#ef4444', margin: 0 }}>⚡ Attempting to connect...</p>
            </motion.div>
          </motion.div>
        )}

        {/* Data Visualization Chart - HIDDEN TO REMOVE PHANTOM SPACE */}
        {/* {sensorData && (
          <motion.div variants={itemVariants}>
            <DataVisualization 
              sensorData={sensorData} 
              history={dataHistory}
            />
          </motion.div>
        )} */}

        {/* Plant Health Status - HIDDEN TO REMOVE PHANTOM SPACE */}
        {/* {plantHealth && (
          <motion.div 
            className="health-container"
            variants={itemVariants}
          >
            <div className="health-card">
              <h2 className="health-title">Plant Health Status</h2>
              <div className="health-score-container">
                <motion.div 
                  className="health-score-circle"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  style={{ borderColor: plantHealth.statusColor }}
                >
                  <motion.div 
                    className="health-score-value"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    {Math.round(plantHealth.score)}
                  </motion.div>
                  <div className="health-score-label">Health Score</div>
                </motion.div>
                <div className="health-details">
                  <div 
                    className="health-status"
                    style={{ color: plantHealth.statusColor }}
                  >
                    {plantHealth.status}
                  </div>
                  {plantHealth.issues.length > 0 && (
                    <div className="health-issues">
                      <h3>Issues Detected:</h3>
                      <ul>
                        {plantHealth.issues.map((issue, index) => (
                          <motion.li 
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                          >
                            ⚠️ {issue}
                          </motion.li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        )} */}

        {/* Recommendations - HIDDEN TO REMOVE PHANTOM SPACE */}
        {/* {recommendations.length > 0 && (
          <motion.div 
            className="recommendations-container"
            variants={itemVariants}
          >
            <h2 className="recommendations-title">💡 Recommendations</h2>
            <div className="recommendations-grid">
              {recommendations.map((rec, index) => (
                <motion.div
                  key={index}
                  className={`recommendation-card priority-${rec.priority}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <span className="rec-icon">{rec.icon}</span>
                  <p className="rec-text">{rec.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )} */}

        {/* Footer - HIDDEN TO REMOVE PHANTOM SPACE */}
        {/* <motion.footer 
          className="footer"
          variants={itemVariants}
        >
          <p>Powered by ESP32 & React Three Fiber</p>
          <p className="footer-emoji">🌱 Keep your plants happy! 🌱</p>
        </motion.footer> */}
      </motion.div>
    </div>
  );
}

export default Dashboard;
