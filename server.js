const express = require('express');
const path = require('path');

const app = express();

// Serve static files
app.use(express.static('.'));

// Simple API endpoints for game state
app.get('/api/game-state', (req, res) => {
  // This would normally come from a database
  // For now, return empty state
  res.json({
    status: 'waiting',
    players: [],
    countdown: 0
  });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`ArenaBattle Online ready!`);
});

