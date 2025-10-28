import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './DataVisualization.css';

const DataVisualization = ({ sensorData, history }) => {
  const [selectedMetric, setSelectedMetric] = useState('temperature');

  const metrics = [
    { key: 'temperature', label: 'Temperature', color: '#ef4444', unit: '°C' },
    { key: 'humidity', label: 'Humidity', color: '#3b82f6', unit: '%' },
    { key: 'light', label: 'Light', color: '#f59e0b', unit: '%' },
    { key: 'moisture', label: 'Moisture', color: '#8b5cf6', unit: '%' },
  ];

  const getHistoricalData = () => {
    if (!history || history.length === 0) {
      // Generate mock data points for visualization
      const currentValue = sensorData?.[selectedMetric] || 50;
      return Array.from({ length: 20 }, (_, i) => ({
        [selectedMetric]: currentValue + (Math.random() * 10 - 5),
        timestamp: Date.now() - (19 - i) * 5000
      }));
    }
    return history.slice(-20).map(item => ({
      ...item,
      value: item[selectedMetric] || 0
    }));
  };

  const data = getHistoricalData();
  const maxValue = Math.max(...data.map(d => d[selectedMetric] || d.value || 0), 1);
  const selectedColor = metrics.find(m => m.key === selectedMetric)?.color || '#3b82f6';

  return (
    <motion.div 
      className="data-visualization"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
    >
      <div className="viz-header">
        <h3>Real-time Monitoring</h3>
        <div className="metric-selector">
          {metrics.map((metric) => (
            <motion.button
              key={metric.key}
              className={`metric-btn ${selectedMetric === metric.key ? 'active' : ''}`}
              style={{
                backgroundColor: selectedMetric === metric.key ? metric.color : 'rgba(255,255,255,0.1)',
                borderColor: metric.color
              }}
              onClick={() => setSelectedMetric(metric.key)}
              whileTap={{ scale: 0.98 }}
            >
              {metric.label}
            </motion.button>
          ))}
        </div>
      </div>

      <div className="chart-container">
        <svg width="100%" height="200" className="line-chart">
          <defs>
            <linearGradient id={`gradient-${selectedMetric}`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={selectedColor} stopOpacity="0.8" />
              <stop offset="100%" stopColor={selectedColor} stopOpacity="0.1" />
            </linearGradient>
          </defs>

          {/* Grid lines */}
          {[0, 1, 2, 3, 4].map((i) => (
            <line
              key={i}
              x1="0"
              y1={40 * i}
              x2="100%"
              y2={40 * i}
              stroke="rgba(255,255,255,0.1)"
              strokeWidth="1"
            />
          ))}

          {/* Data line */}
          <motion.polyline
            points={data.map((point, i) => {
              const x = (i / (data.length - 1)) * 100;
              const value = point[selectedMetric] || point.value || 0;
              const y = 180 - ((value / maxValue) * 160);
              return `${x}%,${y}`;
            }).join(' ')}
            fill="none"
            stroke={selectedColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1, ease: "easeInOut" }}
          />

          {/* Area fill */}
          <motion.polygon
            points={`0,180 ${data.map((point, i) => {
              const x = (i / (data.length - 1)) * 100;
              const value = point[selectedMetric] || point.value || 0;
              const y = 180 - ((value / maxValue) * 160);
              return `${x}%,${y}`;
            }).join(' ')} 100%,180`}
            fill={`url(#gradient-${selectedMetric})`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          />

          {/* Data points */}
          {data.map((point, i) => {
            const x = (i / (data.length - 1)) * 100;
            const value = point[selectedMetric] || point.value || 0;
            const y = 180 - ((value / maxValue) * 160);
            return (
              <motion.circle
                key={i}
                cx={`${x}%`}
                cy={y}
                r="4"
                fill={selectedColor}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.05 }}
              />
            );
          })}
        </svg>

        <div className="current-reading">
          <div className="reading-label">Current Reading</div>
          <div className="reading-value" style={{ color: selectedColor }}>
            {sensorData && typeof sensorData[selectedMetric] === 'number' 
              ? sensorData[selectedMetric].toFixed(1) 
              : '--'}
            <span className="reading-unit">
              {metrics.find(m => m.key === selectedMetric)?.unit}
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DataVisualization;
