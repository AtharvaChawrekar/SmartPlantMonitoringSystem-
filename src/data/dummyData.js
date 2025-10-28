// Dummy sensor data for testing the IoT dashboard
// This simulates real-time sensor readings

export const generateDummyData = () => {
  const timestamp = new Date().toISOString();
  
  return {
    temperature: (20 + Math.random() * 10).toFixed(1), // 20-30°C
    humidity: (40 + Math.random() * 30).toFixed(1),    // 40-70%
    light: Math.floor(300 + Math.random() * 700),       // 300-1000 lux
    moisture: (30 + Math.random() * 40).toFixed(1),    // 30-70%
    timestamp: timestamp
  };
};

// Historical data for charts
export const generateHistoricalData = (hours = 24) => {
  const data = [];
  const now = Date.now();
  
  for (let i = hours; i >= 0; i--) {
    const time = new Date(now - i * 60 * 60 * 1000);
    data.push({
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temperature: (20 + Math.random() * 10).toFixed(1),
      humidity: (40 + Math.random() * 30).toFixed(1),
      light: Math.floor(300 + Math.random() * 700),
      moisture: (30 + Math.random() * 40).toFixed(1),
      timestamp: time.toISOString()
    });
  }
  
  return data;
};

// Sensor status and info
export const sensorInfo = {
  temperature: {
    name: 'Temperature',
    unit: '°C',
    icon: '🌡️',
    color: '#ff6b6b',
    gradient: 'linear-gradient(135deg, #ff6b6b 0%, #ff8787 100%)',
    min: 15,
    max: 35,
    optimal: { min: 20, max: 28 }
  },
  humidity: {
    name: 'Humidity',
    unit: '%',
    icon: '💧',
    color: '#4ecdc4',
    gradient: 'linear-gradient(135deg, #4ecdc4 0%, #44a39b 100%)',
    min: 0,
    max: 100,
    optimal: { min: 40, max: 70 }
  },
  light: {
    name: 'Light',
    unit: 'lux',
    icon: '☀️',
    color: '#ffe66d',
    gradient: 'linear-gradient(135deg, #ffe66d 0%, #ffd93d 100%)',
    min: 0,
    max: 1000,
    optimal: { min: 400, max: 800 }
  },
  moisture: {
    name: 'Soil Moisture',
    unit: '%',
    icon: '🌱',
    color: '#95e1d3',
    gradient: 'linear-gradient(135deg, #95e1d3 0%, #6dd5c3 100%)',
    min: 0,
    max: 100,
    optimal: { min: 40, max: 70 }
  }
};

// Plant health status based on sensor readings
export const getPlantHealth = (data) => {
  const { temperature, humidity, light, moisture } = data;
  const sensors = sensorInfo;
  
  let healthScore = 100;
  let issues = [];
  
  // Check temperature
  if (temperature < sensors.temperature.optimal.min) {
    healthScore -= 15;
    issues.push('Temperature too low');
  } else if (temperature > sensors.temperature.optimal.max) {
    healthScore -= 15;
    issues.push('Temperature too high');
  }
  
  // Check humidity
  if (humidity < sensors.humidity.optimal.min) {
    healthScore -= 15;
    issues.push('Humidity too low');
  } else if (humidity > sensors.humidity.optimal.max) {
    healthScore -= 10;
    issues.push('Humidity too high');
  }
  
  // Check light
  if (light < sensors.light.optimal.min) {
    healthScore -= 20;
    issues.push('Insufficient light');
  } else if (light > sensors.light.optimal.max) {
    healthScore -= 10;
    issues.push('Too much light');
  }
  
  // Check moisture
  if (moisture < sensors.moisture.optimal.min) {
    healthScore -= 25;
    issues.push('Soil too dry - Water needed!');
  } else if (moisture > sensors.moisture.optimal.max) {
    healthScore -= 15;
    issues.push('Soil too wet');
  }
  
  let status = 'Excellent';
  let statusColor = '#4ade80';
  
  if (healthScore < 50) {
    status = 'Critical';
    statusColor = '#ef4444';
  } else if (healthScore < 70) {
    status = 'Poor';
    statusColor = '#f59e0b';
  } else if (healthScore < 85) {
    status = 'Good';
    statusColor = '#3b82f6';
  }
  
  return {
    score: Math.max(0, healthScore),
    status,
    statusColor,
    issues
  };
};

// Recommendations based on sensor data
export const getRecommendations = (data) => {
  const health = getPlantHealth(data);
  const recommendations = [];
  
  if (health.issues.length === 0) {
    recommendations.push({
      icon: '✅',
      text: 'All conditions are optimal!',
      priority: 'low'
    });
  } else {
    health.issues.forEach(issue => {
      if (issue.includes('Water needed')) {
        recommendations.push({
          icon: '💧',
          text: 'Water your plant immediately',
          priority: 'high'
        });
      } else if (issue.includes('too dry')) {
        recommendations.push({
          icon: '💨',
          text: 'Increase humidity with a humidifier or misting',
          priority: 'medium'
        });
      } else if (issue.includes('light')) {
        recommendations.push({
          icon: '💡',
          text: issue.includes('Insufficient') ? 'Move to a brighter location' : 'Reduce direct sunlight exposure',
          priority: 'medium'
        });
      } else if (issue.includes('Temperature')) {
        recommendations.push({
          icon: '🌡️',
          text: issue.includes('low') ? 'Increase room temperature' : 'Cool down the environment',
          priority: 'medium'
        });
      }
    });
  }
  
  return recommendations;
};
