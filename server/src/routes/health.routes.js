import express from 'express';

const router = express.Router();

router.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

router.get('/ready', (req, res) => {
    res.status(200).json({ status: 'READY', timestamp: new Date().toISOString() });
});

router.get('/version', (req, res) => {
    res.status(200).json({ version: '1.0.0', timestamp: new Date().toISOString() });
});

router.get('/metrics', (req, res) => {
    // Placeholder for actual metrics
    res.status(200).json({ requests: 100, errors: 5, uptime: process.uptime() });
});

export default router;