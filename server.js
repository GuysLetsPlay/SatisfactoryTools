const express = require('express');
const path = require('path');
const app = express();
const port = 8003;

// Log all requests
app.use(function(req, res, next) {
  console.log('Request received:', req.method, req.url);
  next();
});

// Serve static files from www directory
app.use(express.static(path.join(__dirname, 'www')));

// Handle SPA routing - redirect all non-file requests to index.html
app.get('*', function(req, res) {
  console.log('Serving index.html for:', req.path);
  res.sendFile(path.join(__dirname, 'www', 'index.html'));
});

app.listen(port, '0.0.0.0', () => {
  console.log(`Server running at http://localhost:${port}`);
});