import express from 'express';
import { detectDisease, forecastDemand, priceTrend, recommendCrop, recommendPrice, smartSuggestions } from '../services/ai.service.js';

const router = express.Router();

router.post('/price', (req, res) => {
  res.json({ recommendedPrice: recommendPrice(req.body.crop, req.body.currentPrice, req.body.region), confidence: 0.84 });
});

router.get('/demand', (req, res) => {
  res.json(forecastDemand(req.query.region));
});

router.get('/price-trends', (req, res) => {
  res.json(priceTrend(req.query.crop, req.query.window));
});

router.post('/crop-recommendation', (req, res) => {
  res.json(recommendCrop(req.body));
});

router.post('/disease-detection', (req, res) => {
  res.json(detectDisease(req.body.imageBase64, req.body.crop));
});

router.get('/suggestions', (req, res) => {
  res.json(smartSuggestions(req.query.role || 'farmer'));
});

export default router;
