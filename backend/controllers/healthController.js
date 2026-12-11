import { getDatabaseTime } from '../models/healthModel.js';

export async function getHealth(req, res) {
  try {
    const dbTime = await getDatabaseTime();
    res.status(200).json({
      status: 'ok',
      database: 'connected',
      dbTime,
      environment: process.env.NODE_ENV,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({
      status: 'error',
      database: 'disconnected',
      error: err.message,
      environment: process.env.NODE_ENV,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
    });
  }
}
