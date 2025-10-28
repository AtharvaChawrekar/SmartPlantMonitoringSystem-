import React from 'react';
import { motion } from 'framer-motion';
import './LandingPage.css';

const LandingPage = ({ onModeSelect }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <div className="landing-page">
      {/* Animated background */}
      <div className="landing-background">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
      </div>

      <motion.div 
        className="landing-container"
        initial="hidden"
        animate="visible"
        variants={containerVariants}
      >
        {/* Logo and Title */}
        <motion.div className="landing-header" variants={itemVariants}>
          <motion.div 
            className="landing-logo"
            animate={{ 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 5, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            🌿
          </motion.div>
          <h1 className="landing-title">
            Plantya
          </h1>
          <p className="landing-subtitle">
            Monitor your plant's health with real-time environmental data
          </p>
        </motion.div>

        {/* Features */}
        <motion.div className="landing-features" variants={itemVariants}>
          <div className="feature-card">
            <span className="feature-icon">📊</span>
            <h3>Real-time Monitoring</h3>
            <p>Track temperature, humidity, light, and soil moisture</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎨</span>
            <h3>3D Visualization</h3>
            <p>Interactive Three.js graphics that respond to data</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">💡</span>
            <h3>Smart Recommendations</h3>
            <p>Get AI-powered suggestions for optimal plant care</p>
          </div>
        </motion.div>

        {/* Mode Selection */}
        <motion.div className="landing-modes" variants={itemVariants}>
          <motion.button
            className="mode-button demo-mode"
            onClick={() => onModeSelect('demo')}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 20px 60px rgba(74, 222, 128, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="button-icon">🎭</span>
            <div className="button-content">
              <h3>Demo Mode</h3>
              <p>Explore with simulated sensor data</p>
            </div>
          </motion.button>

          <motion.button
            className="mode-button live-mode"
            onClick={() => onModeSelect('live')}
            whileHover={{ 
              scale: 1.05,
              boxShadow: '0 20px 60px rgba(59, 130, 246, 0.4)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="button-icon">🔴</span>
            <div className="button-content">
              <h3>Live Mode</h3>
              <p>Connect to real ESP32 sensors</p>
            </div>
          </motion.button>
        </motion.div>

        {/* Info */}
        <motion.div className="landing-info" variants={itemVariants}>
          <p className="info-text">
            Choose Demo Mode to see the dashboard in action, or Live Mode to connect to your ESP32 device
          </p>
        </motion.div>
      </motion.div>

      {/* Floating particles */}
      <div className="particles">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="particle"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          >
            🌱
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default LandingPage;
