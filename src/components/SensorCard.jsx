import React from 'react';
import { motion } from 'framer-motion';
import './SensorCard.css';

const SensorCard = ({ 
  type, 
  value, 
  icon, 
  unit, 
  color, 
  gradient, 
  min = 0, 
  max = 100, 
  step = 1,
  onSliderChange,
  isDemoMode = false
}) => {
  // Ensure value is a valid number
  const numValue = typeof value === 'number' && !isNaN(value) ? value : 0;

  const getStatusText = () => {
    switch (type) {
      case 'temperature':
        if (numValue < 15) return 'Cold';
        if (numValue < 25) return 'Optimal';
        if (numValue < 35) return 'Warm';
        return 'Hot';
      
      case 'humidity':
        if (numValue < 30) return 'Dry';
        if (numValue < 60) return 'Optimal';
        if (numValue < 80) return 'Humid';
        return 'Very Humid';
      
      case 'light':
        if (numValue < 200) return 'Dark';
        if (numValue < 500) return 'Dim';
        if (numValue < 800) return 'Bright';
        return 'Very Bright';
      
      case 'moisture':
        if (numValue < 20) return 'Dry';
        if (numValue < 40) return 'Low';
        if (numValue < 70) return 'Optimal';
        return 'Wet';
      
      default:
        return 'Normal';
    }
  };

  const getPercentage = () => {
    // Calculate percentage based on min/max range
    const range = max - min;
    const adjustedValue = numValue - min;
    return Math.min(Math.max((adjustedValue / range) * 100, 0), 100);
  };

  const handleSliderChange = (e) => {
    if (isDemoMode && onSliderChange) {
      onSliderChange(type, e.target.value);
    }
  };

  const percentage = getPercentage();
  const statusText = getStatusText();

  return (
    <motion.div
      className="sensor-card"
      style={{ 
        background: gradient,
        border: `2px solid ${color}40`
      }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="card-header">
        <motion.div 
          className="icon-container"
          style={{ color }}
          animate={{ rotate: [0, 5, -5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        >
          {icon}
        </motion.div>
        <h3 className="sensor-title">{type.charAt(0).toUpperCase() + type.slice(1)}</h3>
      </div>

      <div className="value-container">
        <motion.div 
          className="sensor-value"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
        >
          {type === 'light' ? numValue.toFixed(0) : numValue.toFixed(1)}
          <span className="unit">{unit}</span>
        </motion.div>
        <div className="status-badge" style={{ backgroundColor: `${color}30`, color }}>
          {statusText}
        </div>
      </div>

      {/* REAL Interactive Slider - Controls the value */}
      <div className="slider-container">
        <input 
          type="range" 
          className="sensor-slider"
          min={min}
          max={max}
          step={step}
          value={numValue}
          onChange={handleSliderChange}
          disabled={!isDemoMode}
          style={{
            '--slider-color': color,
            '--slider-value': `${percentage}%`,
            cursor: isDemoMode ? 'pointer' : 'default'
          }}
        />
      </div>
    </motion.div>
  );
};

export default SensorCard;
