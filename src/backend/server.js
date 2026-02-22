const express = require('express');
const app = express();
const port = 3000;


// --- NEW: Store the latest data in a variable ---
let latestSensorData = {
  temperature: 0,
  humidity: 0,
  light: 0,
  moisture: 0,
};

// Use middleware to parse JSON and serve static files from a 'public' folder
app.use(express.json());
app.use(express.static('public')); // This will serve our HTML, CSS, and JS files

// POST route for the ESP32 to send data
app.post('/data', (req, res) => {
  const sensorData = req.body;
  console.log("✅ Data received from ESP32:", sensorData);
  
  // --- NEW: Update the stored data ---
  latestSensorData = sensorData;

  res.status(200).send({ message: "Data received successfully!" });
});

// --- NEW: GET route for the frontend to fetch the latest data ---
app.get('/data', (req, res) => {
  res.json(latestSensorData);
});

app.listen(port, "0.0.0.0", () => {
  console.log(`🌿 Server is running. View your dashboard at http://localhost:${port}`);
  console.log("Waiting for data from the ESP32...");
});