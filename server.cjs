const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Enable CORS for frontend and ESP32
app.use(cors({
  origin: '*', // Allow all origins (ESP32 and frontend)
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

// Store the latest data in a variable
let latestSensorData = {
  temperature: 22.5,
  humidity: 65.0,
  light: 75.0,
  moisture: 45.0,
};

// Use middleware to parse JSON
app.use(express.json());

// Log all incoming requests for debugging
app.use((req, res, next) => {
  console.log(`📥 ${req.method} ${req.path} from ${req.ip}`);
  next();
});

// POST route for the ESP32 to send data
app.post('/data', (req, res) => {
  const sensorData = req.body;
  console.log("✅ Data received from ESP32 (raw):", sensorData);
  
  // Transform the data to match frontend expectations
  // ESP32 sends light as percentage (0-100), frontend expects (0-1000)
  const transformedData = {
    temperature: Number(sensorData.temperature) || 0,
    humidity: Number(sensorData.humidity) || 0,
    light: Number(sensorData.light) * 10 || 0, // Convert 0-100 to 0-1000
    moisture: Number(sensorData.moisture) || 0
  };
  
  console.log("✅ Transformed data:", transformedData);
  
  // Update the stored data
  latestSensorData = transformedData;

  res.status(200).send({ message: "Data received successfully!" });
});

// GET route for the frontend to fetch the latest data
app.get('/data', (req, res) => {
  res.json(latestSensorData);
});

// Test endpoint to verify server is accessible
app.get('/test', (req, res) => {
  res.send('🌿 Server is working! ESP32 can reach this endpoint.');
});

// Root endpoint
app.get('/', (req, res) => {
  res.send(`
    <html>
      <body style="font-family: Arial; padding: 20px; background: #1a1a1a; color: white;">
        <h1>🌿 Plant Monitoring Server</h1>
        <p>Server is running and accessible!</p>
        <p>Latest sensor data: <pre>${JSON.stringify(latestSensorData, null, 2)}</pre></p>
        <p>Endpoints:</p>
        <ul>
          <li>GET /data - Fetch sensor data</li>
          <li>POST /data - Send sensor data (ESP32)</li>
          <li>GET /test - Test endpoint</li>
        </ul>
      </body>
    </html>
  `);
});

app.listen(port, '0.0.0.0', () => {
  console.log(`🌿 Backend server is running on http://localhost:${port}`);
  console.log(`📡 Also accessible on your network at http://10.21.244.34:${port}`);
  console.log("Waiting for data from the ESP32...");
});
