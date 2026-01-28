const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { initializeDatabase } = require('./database');

// Import routes
const booksRouter = require('./routes/books');
const chaptersRouter = require('./routes/chapters');
const favoritesRouter = require('./routes/favorites');
const progressRouter = require('./routes/progress');
const utilityRouter = require('./routes/utility');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' }));
app.use(bodyParser.urlencoded({ extended: true, limit: '50mb' }));

// Initialize database
initializeDatabase();

// API Routes
app.use('/api/books', booksRouter);
app.use('/api/chapters', chaptersRouter);
app.use('/api/favorites', favoritesRouter);
app.use('/api/progress', progressRouter);
app.use('/api', utilityRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Blinkist Clone API is running' });
});

// Root endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: 'Blinkist Clone API',
    version: '1.0.0',
    endpoints: {
      books: '/api/books',
      chapters: '/api/chapters',
      favorites: '/api/favorites',
      progress: '/api/progress',
      categories: '/api/categories',
      search: '/api/search'
    }
  });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Blinkist Clone API running on port ${PORT}`);
  console.log(`📚 API Documentation: http://localhost:${PORT}`);
  console.log(`💚 Health Check: http://localhost:${PORT}/health`);
});

module.exports = app;
