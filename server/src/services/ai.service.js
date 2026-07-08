const cropMultipliers = {
  rice: 1.08,
  tomato: 1.16,
  turmeric: 1.12,
  millet: 1.2,
  onion: 1.1
};

export function recommendPrice(crop = '', currentPrice = 1000, region = 'Karnataka') {
  const key = crop.toLowerCase().split(' ')[0];
  const trend = cropMultipliers[key] || 1.07;
  const regionalBoost = /karnataka|tamil|telangana/i.test(region) ? 1.03 : 1;
  return Math.round(Number(currentPrice || 1000) * trend * regionalBoost);
}

export function forecastDemand(region = 'South India') {
  return {
    region,
    topCrops: [
      { crop: 'Tomato', demandScore: 91, signal: 'Hotel and retail bulk buying' },
      { crop: 'Foxtail Millet', demandScore: 86, signal: 'Health food demand rising' },
      { crop: 'Rice', demandScore: 79, signal: 'Stable institutional demand' }
    ],
    generatedAt: new Date().toISOString()
  };
}

export function recommendCrop({ soil = 'red', rainfall = 40, season = 'kharif' }) {
  const lowRain = Number(rainfall) < 50;
  return {
    recommended: lowRain ? ['Foxtail Millet', 'Groundnut', 'Turmeric'] : ['Rice', 'Tomato', 'Sugarcane'],
    reason: `Mock AI matched ${soil} soil, ${rainfall}mm rainfall, and ${season} season.`,
    confidence: lowRain ? 0.82 : 0.78
  };
}

export function detectDisease(_imageBase64, crop = 'crop') {
  return {
    crop,
    disease: 'Leaf spot',
    confidence: 0.82,
    severity: 'medium',
    recommendation: 'Isolate affected plants, improve airflow, and apply approved copper-based treatment.'
  };
}

export function smartSuggestions(role) {
  if (role === 'buyer') {
    return ['Reserve tomatoes before weekend price spike', 'Compare Mandya rice lots for bulk discount', 'Add millet suppliers to wishlist'];
  }
  return ['Hold premium rice for 4 days', 'List tomatoes before evening buyer window', 'Upload disease scan to improve buyer trust'];
}

export function priceTrend(crop = 'rice', window = '30D') {
  const basePrices = {
    rice: 3250,
    tomato: 1850,
    turmeric: 8800,
    millet: 4200
  };
  const days = window === '7D' ? 7 : window === '90D' ? 9 : 10;
  const base = basePrices[crop] || 3000;
  const volatility = crop === 'tomato' ? 0.08 : 0.035;

  const points = Array.from({ length: days }, (_, index) => {
    const progress = index / Math.max(days - 1, 1);
    const market = Math.round(base * (0.9 + progress * 0.12 + Math.sin(index) * volatility));
    return {
      date: `T-${days - index - 1}`,
      market,
      ai: Math.round(market * (1.04 + progress * 0.05)),
      demand: Math.round(52 + progress * 38)
    };
  });

  return {
    crop,
    window,
    confidence: crop === 'tomato' ? 82 : 86,
    unit: 'quintal',
    points
  };
}
