
const dotenv = require('dotenv');
dotenv.config();

module.exports = {
  port: process.env.PORT || 3000,
  accessToken: process.env.ACCESS_TOKEN || '',
  graphApiVersion: process.env.GRAPH_API_VERSION || 'v17.0',
  cacheTtlSeconds: Number(process.env.CACHE_TTL_SECONDS) || 300,
  rateLimitWindowMs: Number(process.env.RATE_LIMIT_WINDOW_MS) || 60 * 1000,
  rateLimitMax: Number(process.env.RATE_LIMIT_MAX) || 60,
  corsOrigin: process.env.CORS_ORIGIN
    ? (process.env.CORS_ORIGIN.includes(',') ? process.env.CORS_ORIGIN.split(',') : process.env.CORS_ORIGIN)
    : '*'
};
