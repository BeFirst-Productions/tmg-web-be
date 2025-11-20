
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');

const config = require('./config');
const instagramRoutes = require('./routes/instagramRoutes');
const errorHandler = require('./middlewares/errorHandler');
const rateLimiter = require('./middlewares/rateLimiter');

const app = express();

// security + basic middleware
app.use(helmet());
app.use(
  cors({
    origin: config.corsOrigin
  })
);
app.use(express.json());
app.use(morgan('tiny'));

// rate limiter
app.use(rateLimiter);

// root health
app.get('/', (req, res) => res.json({ ok: true, service: 'instagram-media-api' }));

// routes
app.use('/api/instagram', instagramRoutes);

// error handler
app.use(errorHandler);

module.exports = app;
