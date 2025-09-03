const express = require('express');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Explicitly serve CSS and JS with correct MIME types
app.get('/style.css', (req, res) => {
  res.setHeader('Content-Type', 'text/css');
  res.sendFile(path.join(__dirname, 'public', 'style.css'));
});

app.get('/script.js', (req, res) => {
  res.setHeader('Content-Type', 'application/javascript');
  res.sendFile(path.join(__dirname, 'public', 'script.js'));
});

// Load quotes from JSON file
let quotes = [];
try {
  const quotesData = fs.readFileSync(path.join(__dirname, 'quotes.json'), 'utf8');
  quotes = JSON.parse(quotesData);
} catch (error) {
  console.error('Error loading quotes:', error);
}

// API Routes

// Get a random quote
app.get('/api/quotes/random', (req, res) => {
  if (quotes.length === 0) {
    return res.status(500).json({ error: 'No quotes available' });
  }
  
  const randomIndex = Math.floor(Math.random() * quotes.length);
  const randomQuote = quotes[randomIndex];
  
  res.json(randomQuote);
});

// Get all quotes
app.get('/api/quotes', (req, res) => {
  res.json(quotes);
});

// Get a specific quote by ID
app.get('/api/quotes/:id', (req, res) => {
  const quoteId = parseInt(req.params.id);
  const quote = quotes.find(q => q.id === quoteId);
  
  if (!quote) {
    return res.status(404).json({ error: 'Quote not found' });
  }
  
  res.json(quote);
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    quotesLoaded: quotes.length,
    timestamp: new Date().toISOString()
  });
});

// Serve the frontend
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Quote Generator server running on http://localhost:${PORT}`);
  console.log(`📚 Loaded ${quotes.length} quotes`);
});
