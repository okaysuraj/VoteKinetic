// Configure the API server and mount each feature router.
import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import authRoutes from './routes/auth.routes';
import electionRoutes from './routes/election.routes';
import voteRoutes from './routes/vote.routes';
import adminRoutes from './routes/admin.routes';
import tallyRoutes from './routes/tally.routes';
import userRoutes from './routes/user.routes';
import organizationRoutes from './routes/organization.routes';
import platformSettingsRoutes from './routes/platformSettings.routes';
import notificationRoutes from './routes/notification.routes';
import systemRoutes from './routes/system.routes';
import broadcastRoutes from './routes/broadcast.routes';
import reminderRoutes from './routes/reminder.routes';
import { startReminderWorker } from './services/reminderWorker';

const app = express();
const port = process.env.PORT || 5000;

// Render forwards client IP addresses through one reverse proxy.
app.set('trust proxy', 1);
app.use(rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 1000,
  standardHeaders: true,
  legacyHeaders: false,
}));
app.use(helmet());

const allowedOrigins = [
  process.env.FRONTEND_URL,
  'https://votekinetic.netlify.app',
  'http://localhost:5173',
  'http://localhost:3000',
  'http://localhost:8081',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:3000',
].filter((origin): origin is string => Boolean(origin));

app.use(cors({
  origin(origin, callback) {
    // Native clients send no Origin header. Preserve local development access.
    const allowed = !origin || allowedOrigins.includes(origin)
      || process.env.NODE_ENV !== 'production'
      || origin.includes('localhost') || origin.includes('192.168.');
    callback(allowed ? null : new Error(`CORS blocked for origin: ${origin}`), allowed);
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json({ limit: '1mb' }));

import { prisma } from './db/prisma';

app.get('/health', async (_req, res) => {
  let db = 'DISCONNECTED';
  try {
    await prisma.$queryRawUnsafe('SELECT 1');
    db = 'CONNECTED';
  } catch { /* stays DISCONNECTED */ }
  res.json({
    status: db === 'CONNECTED' ? 'ok' : 'degraded',
    db,
    protocol: 'RSA-2048/AES-256-GCM',
    timestamp: new Date().toISOString(),
  });
});

app.use('/api/users', authRoutes);
app.use('/api/elections', electionRoutes);
app.use('/api/vote', voteRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/tally', tallyRoutes);
app.use('/api/user', userRoutes);
app.use('/api/organizations', organizationRoutes);
app.use('/api/platform-settings', platformSettingsRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/system', systemRoutes);
app.use('/api/broadcasts', broadcastRoutes);
app.use('/api/reminders', reminderRoutes);

app.use((req, res) => {
  res.status(404).json({ error: `Cannot ${req.method} ${req.originalUrl}` });
});

// Express recognizes an error handler by its four parameters.
app.use((err: Error & { status?: number }, _req: express.Request, res: express.Response, next: express.NextFunction) => {
  if (res.headersSent) return next(err);
  console.error('Unhandled API error:', err);
  res.status(err.status || 500).json({
    error: err.message || 'Internal Server Error',
    ...(process.env.NODE_ENV !== 'production' && { stack: err.stack }),
  });
});

app.listen(port, () => {
  console.info(`VoteKinetic API listening on port ${port}`);
  startReminderWorker();
});
