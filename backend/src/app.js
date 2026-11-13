import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';

import { env } from './config/env.js';
import { generalLimiter } from './middleware/rateLimiter.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

import authRoutes from './routes/authRoutes.js';
import farmRoutes from './routes/farmRoutes.js';
import fieldRoutes from './routes/fieldRoutes.js';

const app = express();

// Security Headers (NFR-03 Security)
app.use(helmet());

// CORS Configuration
const corsOptions = {
  origin: (origin, callback) => {
    // Allow requests with no origin (e.g. mobile apps, curl, Postman) in non-production
    if (!origin || env.NODE_ENV !== 'production' || env.CLIENT_ORIGIN.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Cross-Origin Request Blocked by CORS policy'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
};
app.use(cors(corsOptions));

// HTTP Request Logger
if (env.NODE_ENV !== 'test') {
  app.use(morgan(env.NODE_ENV === 'production' ? 'combined' : 'dev'));
}

// Body parsers with size limit (protecting against payload flooding)
app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

// Apply general rate limiting
app.use(generalLimiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    service: 'Agrove Backend API',
    role: 'Role 1 - Auth & Core Data',
  });
});

app.get(`${env.API_PREFIX}/health`, (req, res) => {
  res.status(200).json({
    status: 'healthy',
    version: 'v1',
    timestamp: new Date().toISOString(),
  });
});

// API Routes
app.use(`${env.API_PREFIX}/auth`, authRoutes);
app.use(`${env.API_PREFIX}/farms`, farmRoutes);
app.use(`${env.API_PREFIX}/fields`, fieldRoutes);

// Root route
app.get('/', (req, res) => {
  res.status(200).json({
    message: 'Welcome to Agrove Digital Farm Management Portal API',
    docs: `${env.API_PREFIX}/docs`,
    endpoints: {
      auth: `${env.API_PREFIX}/auth`,
      farms: `${env.API_PREFIX}/farms`,
      fields: `${env.API_PREFIX}/fields`,
    },
  });
});

// 404 Handler
app.use(notFound);

// Centralized Error Handler (NFR-03)
app.use(errorHandler);

export default app;

