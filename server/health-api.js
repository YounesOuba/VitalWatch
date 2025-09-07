// Simple Node.js/Express backend API for receiving health data
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// In-memory store for demo
let healthData = {
  heartRate: 72,
  temperature: 36.5,
  location: 'Position actuelle',
  timestamp: new Date().toISOString()
};

// Endpoint to receive health data (POST from mobile app)
app.post('/api/health', (req, res) => {
  const { heartRate, temperature, location } = req.body;
  if (heartRate && temperature && location) {
    healthData = {
      heartRate,
      temperature,
      location,
      timestamp: new Date().toISOString()
    };
    return res.status(200).json({ message: 'Health data updated.' });
  }
  res.status(400).json({ error: 'Missing fields.' });
});

// Endpoint to fetch latest health data (GET from web app)
app.get('/api/health', (req, res) => {
  res.json(healthData);
});

app.listen(PORT, () => {
  console.log(`Health API server running on port ${PORT}`);
});
