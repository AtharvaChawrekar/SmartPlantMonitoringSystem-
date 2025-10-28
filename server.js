const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

// Enable CORS for frontend
app.use(cors());

// Store the latest data in a variable
let latestSensorData = {
  temperature: 22.5,
  humidity: 65.0,
  light: 75.0,
  moisture: 45.0,
};

// Use middleware to parse JSON
app.use(express.json());

// POST route for the ESP32 to send data
app.post('/data', (req, res) => {
  const sensorData = req.body;
  console.log("✅ Data received from ESP32:", sensorData);
  
  // Update the stored data
  latestSensorData = sensorData;

  res.status(200).send({ message: "Data received successfully!" });
});

// GET route for the frontend to fetch the latest data
app.get('/data', (req, res) => {
  res.json(latestSensorData);
});

app.listen(port, () => {
  console.log(`🌿 Backend server is running on http://localhost:${port}`);
  console.log("Waiting for data from the ESP32...");
});
