import express from 'express';

export const healthRoute = express.Router();

healthRoute.get('/', (req, res) => {
  res.json({ test: 'Running...' });
});
