const cors = require('cors');
const express = require('express');
const helmet = require('helmet');
const multer = require('multer');
const adminRoutes = require('./routes/admin');
const contactMessageRoutes = require('./routes/contactMessages');
const productRoutes = require('./routes/products');

const app = express();
const defaultAllowedOrigins = [
  'http://localhost:5173',
  'http://127.0.0.1:5173',
  'https://mangalam-xi.vercel.app',
];
const configuredOrigins = (process.env.CLIENT_URL || '')
  .split(',')
  .map((origin) => origin.trim());
const allowedOrigins = [...new Set([...defaultAllowedOrigins, ...configuredOrigins])];

app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(express.json({ limit: '1mb' }));

app.get('/api/health', (_request, response) => {
  response.json({ status: 'ok' });
});
app.use('/api/products', productRoutes);
app.use('/api/messages', contactMessageRoutes);
app.use('/api/admin', adminRoutes);

app.use((error, _request, response, _next) => {
  if (error instanceof multer.MulterError) {
    response.status(400).json({ message: 'The image upload could not be processed.' });
    return;
  }

  if (error.name === 'ValidationError') {
    response.status(400).json({ message: error.message });
    return;
  }

  const status = Number.isInteger(error.statusCode) ? error.statusCode : 500;
  if (status >= 500) {
    console.error('API request failed:', error);
  }
  response.status(status).json({
    message: status >= 500 ? 'The server could not complete the request.' : error.message,
  });
});

module.exports = app;
