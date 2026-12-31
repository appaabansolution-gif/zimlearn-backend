import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { env } from './config/env';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler';

export const app = express();

app.use(helmet());
app.use(cors({ origin: env.corsOrigin }));
app.use(morgan(env.nodeEnv === 'production' ? 'combined' : 'dev'));
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

app.get('/api/v1/health', (_req, res) => {
  res.status(200).json({
    success: true,
    message: 'ZimLearn Phase 1 API is running',
    data: {
      service: 'zimlearn-backend',
      version: '0.1.0',
      timestamp: new Date().toISOString(),
    },
  });
});

// Phase 1 route namespaces (to be mounted per module):
// /api/v1/auth
// /api/v1/student/*
// /api/v1/admin/*

app.use(notFoundHandler);
app.use(errorHandler);
