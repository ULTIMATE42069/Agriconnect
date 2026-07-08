import {
  BadgeIndianRupee,
  BarChart3,
  Bell,
  BrainCircuit,
  CloudSun,
  Leaf,
  MapPin,
  ShieldCheck,
  ShoppingBasket,
  Sparkles,
  Sprout,
  Truck,
  Users,
  Wallet
} from 'lucide-react';

export const crops = [
  {
    id: 'rice-premium',
    name: 'Premium Sona Masoori Rice',
    farmer: 'Lakshmi Farms',
    location: 'Mandya, Karnataka',
    price: 3250,
    quantity: '4.5 tons',
    grade: 'A+',
    organic: true,
    harvestDate: '2026-04-24',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=1200&q=80',
    status: 'Live',
    rating: 4.8,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Bank UPI', 'Quality history'],
      trustScore: 94
    },
    traceability: {
      traceId: 'AGC-TR-RICE-1024',
      origin: 'Lakshmi Farms, Mandya',
      destination: 'Namma Stores, Bengaluru',
      harvestBatch: 'RICE-MDY-240426',
      packedOn: '2026-05-12',
      route: 'Mandya -> Ramanagara -> Bengaluru',
      qrPayload: 'agriconnect://trace/AGC-TR-RICE-1024'
    }
  },
  {
    id: 'tomato-organic',
    name: 'Organic Tomatoes',
    farmer: 'Green Valley Collective',
    location: 'Chikkaballapur, Karnataka',
    price: 1850,
    quantity: '900 kg',
    grade: 'A',
    organic: true,
    harvestDate: '2026-05-10',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=1200&q=80',
    status: 'Fast moving',
    rating: 4.7,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Organic certificate', 'Quality history'],
      trustScore: 91
    },
    traceability: {
      traceId: 'AGC-TR-TOM-1025',
      origin: 'Green Valley Collective, Chikkaballapur',
      destination: 'FreshKart Bengaluru',
      harvestBatch: 'TOM-CBK-100526',
      packedOn: '2026-05-13',
      route: 'Chikkaballapur -> Yelahanka -> Bengaluru',
      qrPayload: 'agriconnect://trace/AGC-TR-TOM-1025'
    }
  },
  {
    id: 'turmeric-grade-a',
    name: 'Salem Turmeric Fingers',
    farmer: 'Aarav Naturals',
    location: 'Erode, Tamil Nadu',
    price: 8800,
    quantity: '1.2 tons',
    grade: 'A',
    organic: false,
    harvestDate: '2026-03-28',
    image: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?auto=format&fit=crop&w=1200&q=80',
    status: 'Verified',
    rating: 4.6,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Trade license', 'Quality history'],
      trustScore: 88
    },
    traceability: {
      traceId: 'AGC-TR-TUR-1026',
      origin: 'Aarav Naturals, Erode',
      destination: 'SpiceHub Chennai',
      harvestBatch: 'TUR-ERD-280326',
      packedOn: '2026-05-11',
      route: 'Erode -> Salem -> Chennai',
      qrPayload: 'agriconnect://trace/AGC-TR-TUR-1026'
    }
  },
  {
    id: 'millet-pack',
    name: 'Foxtail Millet',
    farmer: 'Deccan Millets',
    location: 'Ballari, Karnataka',
    price: 4200,
    quantity: '2 tons',
    grade: 'A',
    organic: true,
    harvestDate: '2026-04-12',
    image: 'https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=1200&q=80',
    status: 'New',
    rating: 4.9,
    verifiedFarmer: false,
    verification: {
      badge: 'Verification pending',
      checks: ['Mobile OTP', 'Farm location pending'],
      trustScore: 72
    },
    traceability: {
      traceId: 'AGC-TR-MIL-1027',
      origin: 'Deccan Millets, Ballari',
      destination: 'Healthy Bowl Co., Hyderabad',
      harvestBatch: 'MIL-BLR-120426',
      packedOn: 'Pending',
      route: 'Ballari -> Kurnool -> Hyderabad',
      qrPayload: 'agriconnect://trace/AGC-TR-MIL-1027'
    }
  },
  {
    id: 'mango-alphonso',
    name: 'Alphonso Mangoes',
    farmer: 'Konkan Fruit Farms',
    location: 'Ratnagiri, Maharashtra',
    price: 6200,
    quantity: '750 kg',
    grade: 'A+',
    organic: false,
    harvestDate: '2026-05-08',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=1200&q=80',
    status: 'Seasonal',
    rating: 4.9,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'GI region proof', 'Quality history'],
      trustScore: 95
    },
    traceability: {
      traceId: 'AGC-TR-MAN-1028',
      origin: 'Konkan Fruit Farms, Ratnagiri',
      destination: 'Premium Fruit Co., Mumbai',
      harvestBatch: 'MAN-RTG-080526',
      packedOn: '2026-05-10',
      route: 'Ratnagiri -> Panvel -> Mumbai',
      qrPayload: 'agriconnect://trace/AGC-TR-MAN-1028'
    }
  },
  {
    id: 'banana-g9',
    name: 'G9 Bananas',
    farmer: 'Cauvery Banana Growers',
    location: 'Trichy, Tamil Nadu',
    price: 1450,
    quantity: '3 tons',
    grade: 'A',
    organic: false,
    harvestDate: '2026-05-12',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?auto=format&fit=crop&w=1200&q=80',
    status: 'Bulk ready',
    rating: 4.5,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Bank UPI', 'Quality history'],
      trustScore: 87
    },
    traceability: {
      traceId: 'AGC-TR-BAN-1029',
      origin: 'Cauvery Banana Growers, Trichy',
      destination: 'RetailHub Chennai',
      harvestBatch: 'BAN-TRY-120526',
      packedOn: '2026-05-13',
      route: 'Trichy -> Villupuram -> Chennai',
      qrPayload: 'agriconnect://trace/AGC-TR-BAN-1029'
    }
  },
  {
    id: 'grapes-seedless',
    name: 'Green Seedless Grapes',
    farmer: 'Nashik Vine Collective',
    location: 'Nashik, Maharashtra',
    price: 5400,
    quantity: '1.6 tons',
    grade: 'A',
    organic: true,
    harvestDate: '2026-05-06',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=1200&q=80',
    status: 'Premium',
    rating: 4.8,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Organic certificate', 'Cold chain ready'],
      trustScore: 92
    },
    traceability: {
      traceId: 'AGC-TR-GRP-1030',
      origin: 'Nashik Vine Collective, Nashik',
      destination: 'FruitKart Pune',
      harvestBatch: 'GRP-NSK-060526',
      packedOn: '2026-05-07',
      route: 'Nashik -> Sinnar -> Pune',
      qrPayload: 'agriconnect://trace/AGC-TR-GRP-1030'
    }
  },
  {
    id: 'potato-fresh',
    name: 'Fresh Table Potatoes',
    farmer: 'Hassan Root Crops',
    location: 'Hassan, Karnataka',
    price: 1650,
    quantity: '5 tons',
    grade: 'A',
    organic: false,
    harvestDate: '2026-05-02',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=1200&q=80',
    status: 'High stock',
    rating: 4.4,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Warehouse check', 'Quality history'],
      trustScore: 84
    },
    traceability: {
      traceId: 'AGC-TR-POT-1031',
      origin: 'Hassan Root Crops, Hassan',
      destination: 'Metro Wholesale Bengaluru',
      harvestBatch: 'POT-HSN-020526',
      packedOn: '2026-05-04',
      route: 'Hassan -> Nelamangala -> Bengaluru',
      qrPayload: 'agriconnect://trace/AGC-TR-POT-1031'
    }
  },
  {
    id: 'onion-red',
    name: 'Red Onions',
    farmer: 'North Karnataka Onion Co-op',
    location: 'Hubballi, Karnataka',
    price: 2100,
    quantity: '6 tons',
    grade: 'A',
    organic: false,
    harvestDate: '2026-04-30',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=1200&q=80',
    status: 'Wholesale',
    rating: 4.6,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Co-op verified', 'Quality history'],
      trustScore: 90
    },
    traceability: {
      traceId: 'AGC-TR-ONI-1032',
      origin: 'North Karnataka Onion Co-op, Hubballi',
      destination: 'KitchenKart Hyderabad',
      harvestBatch: 'ONI-HBL-300426',
      packedOn: '2026-05-03',
      route: 'Hubballi -> Raichur -> Hyderabad',
      qrPayload: 'agriconnect://trace/AGC-TR-ONI-1032'
    }
  },
  {
    id: 'chilli-byadgi',
    name: 'Byadgi Red Chilli',
    farmer: 'Haveri Spice Farmers',
    location: 'Haveri, Karnataka',
    price: 12400,
    quantity: '850 kg',
    grade: 'A+',
    organic: false,
    harvestDate: '2026-04-18',
    image: 'https://images.unsplash.com/photo-1526346698789-22fd84314424?auto=format&fit=crop&w=1200&q=80',
    status: 'Verified',
    rating: 4.8,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Spice grade proof', 'Quality history'],
      trustScore: 93
    },
    traceability: {
      traceId: 'AGC-TR-CHI-1033',
      origin: 'Haveri Spice Farmers, Haveri',
      destination: 'MasalaWorks Bengaluru',
      harvestBatch: 'CHI-HVR-180426',
      packedOn: '2026-05-01',
      route: 'Haveri -> Tumakuru -> Bengaluru',
      qrPayload: 'agriconnect://trace/AGC-TR-CHI-1033'
    }
  },
  {
    id: 'coconut-mature',
    name: 'Mature Coconuts',
    farmer: 'Coastal Coconut Producers',
    location: 'Udupi, Karnataka',
    price: 2850,
    quantity: '2,400 pieces',
    grade: 'A',
    organic: true,
    harvestDate: '2026-05-09',
    image: 'https://images.unsplash.com/photo-1580984969071-a8da5656c2fb?auto=format&fit=crop&w=1200&q=80',
    status: 'Live',
    rating: 4.7,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Organic certificate', 'Quality history'],
      trustScore: 89
    },
    traceability: {
      traceId: 'AGC-TR-COC-1034',
      origin: 'Coastal Coconut Producers, Udupi',
      destination: 'Coastal Retail Mangaluru',
      harvestBatch: 'COC-UDP-090526',
      packedOn: '2026-05-11',
      route: 'Udupi -> Surathkal -> Mangaluru',
      qrPayload: 'agriconnect://trace/AGC-TR-COC-1034'
    }
  },
  {
    id: 'apple-himachal',
    name: 'Himachal Apples',
    farmer: 'Shimla Orchard Group',
    location: 'Shimla, Himachal Pradesh',
    price: 7200,
    quantity: '1.1 tons',
    grade: 'A+',
    organic: false,
    harvestDate: '2026-05-01',
    image: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?auto=format&fit=crop&w=1200&q=80',
    status: 'Cold chain',
    rating: 4.9,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Cold chain ready', 'Quality history'],
      trustScore: 96
    },
    traceability: {
      traceId: 'AGC-TR-APL-1035',
      origin: 'Shimla Orchard Group, Shimla',
      destination: 'Premium Fruits Delhi',
      harvestBatch: 'APL-SML-010526',
      packedOn: '2026-05-03',
      route: 'Shimla -> Chandigarh -> Delhi',
      qrPayload: 'agriconnect://trace/AGC-TR-APL-1035'
    }
  },
  {
    id: 'wheat-sharbati',
    name: 'Sharbati Wheat',
    farmer: 'Malwa Grain Producers',
    location: 'Sehore, Madhya Pradesh',
    price: 2950,
    quantity: '8 tons',
    grade: 'A',
    organic: false,
    harvestDate: '2026-04-15',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1200&q=80',
    status: 'Bulk ready',
    rating: 4.6,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Warehouse check', 'Quality history'],
      trustScore: 88
    },
    traceability: {
      traceId: 'AGC-TR-WHT-1036',
      origin: 'Malwa Grain Producers, Sehore',
      destination: 'FlourMill Indore',
      harvestBatch: 'WHT-SHR-150426',
      packedOn: '2026-04-28',
      route: 'Sehore -> Dewas -> Indore',
      qrPayload: 'agriconnect://trace/AGC-TR-WHT-1036'
    }
  },
  {
    id: 'pomegranate-premium',
    name: 'Premium Pomegranates',
    farmer: 'Solapur Fruit Growers',
    location: 'Solapur, Maharashtra',
    price: 6800,
    quantity: '1 ton',
    grade: 'A',
    organic: true,
    harvestDate: '2026-05-07',
    image: 'https://images.unsplash.com/photo-1615485925600-97237c4fc1ec?auto=format&fit=crop&w=1200&q=80',
    status: 'Premium',
    rating: 4.8,
    verifiedFarmer: true,
    verification: {
      badge: 'Verified Farmer',
      checks: ['Mobile OTP', 'Farm location', 'Organic certificate', 'Quality history'],
      trustScore: 92
    },
    traceability: {
      traceId: 'AGC-TR-POM-1037',
      origin: 'Solapur Fruit Growers, Solapur',
      destination: 'FruitBasket Pune',
      harvestBatch: 'POM-SLP-070526',
      packedOn: '2026-05-09',
      route: 'Solapur -> Hadapsar -> Pune',
      qrPayload: 'agriconnect://trace/AGC-TR-POM-1037'
    }
  }
];

export const features = [
  { title: 'Direct farmer trade', text: 'Verified crop listings, transparent pricing, and zero middlemen.', icon: Users },
  { title: 'AI market intelligence', text: 'Mock predictions for price, demand, disease, and crop planning.', icon: BrainCircuit },
  { title: 'Secure payments', text: 'UPI and Stripe-ready checkout with order escrow flow.', icon: Wallet },
  { title: 'Delivery visibility', text: 'GPS-ready order tracking, live status, and buyer notifications.', icon: Truck }
];

export const stats = [
  ['12,800+', 'Farmers onboarded'],
  ['₹8.4Cr', 'Trade enabled'],
  ['34%', 'Average better margin'],
  ['21', 'Regional crop markets']
];

export const aiCards = [
  { title: 'AI Price Predictor', value: '₹3,420/qtl', trend: '+8.2% demand lift', icon: BadgeIndianRupee },
  { title: 'Demand Forecast', value: 'Tomato rising', trend: 'High buyer searches', icon: BarChart3 },
  { title: 'Crop Recommendation', value: 'Millet + Groundnut', trend: 'Low rainfall fit', icon: Sprout },
  { title: 'Disease Detection', value: 'Leaf spot: 82%', trend: 'Mock image scan', icon: Sparkles },
  { title: 'Personalized Suggestions', value: 'Hold rice 4 days', trend: 'Price likely to improve', icon: Bell },
  { title: 'Marketplace Insights', value: 'Bulk buyers active', trend: '3 requests nearby', icon: ShoppingBasket }
];

export const farmerMetrics = [
  { label: 'Revenue', value: '₹4.8L', icon: BadgeIndianRupee },
  { label: 'Orders', value: '42', icon: ShoppingBasket },
  { label: 'Weather', value: '29°C', icon: CloudSun },
  { label: 'Verified grade', value: '96%', icon: ShieldCheck }
];

export const chartData = [
  { month: 'Jan', revenue: 62000, demand: 48 },
  { month: 'Feb', revenue: 74000, demand: 54 },
  { month: 'Mar', revenue: 88000, demand: 72 },
  { month: 'Apr', revenue: 126000, demand: 81 },
  { month: 'May', revenue: 98000, demand: 69 }
];

export const priceTrendData = {
  rice: {
    label: 'Sona Masoori Rice',
    unit: 'quintal',
    confidence: 86,
    windows: {
      '7D': [
        { date: 'May 7', market: 3060, ai: 3120, demand: 68 },
        { date: 'May 8', market: 3110, ai: 3180, demand: 71 },
        { date: 'May 9', market: 3160, ai: 3225, demand: 74 },
        { date: 'May 10', market: 3190, ai: 3270, demand: 77 },
        { date: 'May 11', market: 3215, ai: 3310, demand: 81 },
        { date: 'May 12', market: 3250, ai: 3360, demand: 84 },
        { date: 'May 13', market: 3290, ai: 3420, demand: 87 }
      ],
      '30D': [
        { date: 'Apr 14', market: 2860, ai: 2910, demand: 58 },
        { date: 'Apr 19', market: 2920, ai: 2980, demand: 62 },
        { date: 'Apr 24', market: 3010, ai: 3060, demand: 66 },
        { date: 'Apr 29', market: 3090, ai: 3170, demand: 72 },
        { date: 'May 4', market: 3165, ai: 3260, demand: 78 },
        { date: 'May 9', market: 3220, ai: 3340, demand: 84 },
        { date: 'May 13', market: 3290, ai: 3420, demand: 87 }
      ],
      '90D': [
        { date: 'Feb', market: 2680, ai: 2740, demand: 51 },
        { date: 'Mar', market: 2790, ai: 2870, demand: 56 },
        { date: 'Apr', market: 3030, ai: 3140, demand: 70 },
        { date: 'May', market: 3290, ai: 3420, demand: 87 }
      ]
    }
  },
  tomato: {
    label: 'Organic Tomato',
    unit: 'quintal',
    confidence: 82,
    windows: {
      '7D': [
        { date: 'May 7', market: 1420, ai: 1490, demand: 58 },
        { date: 'May 8', market: 1510, ai: 1620, demand: 64 },
        { date: 'May 9', market: 1640, ai: 1770, demand: 72 },
        { date: 'May 10', market: 1780, ai: 1930, demand: 81 },
        { date: 'May 11', market: 1850, ai: 2020, demand: 86 },
        { date: 'May 12', market: 1920, ai: 2140, demand: 90 },
        { date: 'May 13', market: 1990, ai: 2260, demand: 93 }
      ],
      '30D': [
        { date: 'Apr 14', market: 1180, ai: 1240, demand: 46 },
        { date: 'Apr 19', market: 1270, ai: 1340, demand: 52 },
        { date: 'Apr 24', market: 1410, ai: 1530, demand: 61 },
        { date: 'Apr 29', market: 1560, ai: 1710, demand: 69 },
        { date: 'May 4', market: 1710, ai: 1900, demand: 78 },
        { date: 'May 9', market: 1850, ai: 2110, demand: 88 },
        { date: 'May 13', market: 1990, ai: 2260, demand: 93 }
      ],
      '90D': [
        { date: 'Feb', market: 980, ai: 1050, demand: 38 },
        { date: 'Mar', market: 1210, ai: 1310, demand: 50 },
        { date: 'Apr', market: 1540, ai: 1710, demand: 69 },
        { date: 'May', market: 1990, ai: 2260, demand: 93 }
      ]
    }
  },
  turmeric: {
    label: 'Salem Turmeric',
    unit: 'quintal',
    confidence: 79,
    windows: {
      '7D': [
        { date: 'May 7', market: 8400, ai: 8520, demand: 63 },
        { date: 'May 8', market: 8460, ai: 8610, demand: 64 },
        { date: 'May 9', market: 8520, ai: 8720, demand: 67 },
        { date: 'May 10', market: 8590, ai: 8830, demand: 69 },
        { date: 'May 11', market: 8640, ai: 8910, demand: 70 },
        { date: 'May 12', market: 8720, ai: 9020, demand: 73 },
        { date: 'May 13', market: 8800, ai: 9160, demand: 76 }
      ],
      '30D': [
        { date: 'Apr 14', market: 8120, ai: 8240, demand: 55 },
        { date: 'Apr 19', market: 8210, ai: 8340, demand: 57 },
        { date: 'Apr 24', market: 8310, ai: 8460, demand: 60 },
        { date: 'Apr 29', market: 8460, ai: 8660, demand: 65 },
        { date: 'May 4', market: 8580, ai: 8820, demand: 69 },
        { date: 'May 9', market: 8700, ai: 9010, demand: 73 },
        { date: 'May 13', market: 8800, ai: 9160, demand: 76 }
      ],
      '90D': [
        { date: 'Feb', market: 7900, ai: 8010, demand: 48 },
        { date: 'Mar', market: 8050, ai: 8190, demand: 53 },
        { date: 'Apr', market: 8420, ai: 8610, demand: 63 },
        { date: 'May', market: 8800, ai: 9160, demand: 76 }
      ]
    }
  }
};

export const orders = [
  { id: 'AGC-1024', crop: 'Organic Tomatoes', buyer: 'FreshKart Bengaluru', status: 'Packed', eta: '14 May 2026', amount: '₹48,200' },
  { id: 'AGC-1025', crop: 'Sona Masoori Rice', buyer: 'Namma Stores', status: 'In transit', eta: '15 May 2026', amount: '₹1,46,250' },
  { id: 'AGC-1026', crop: 'Foxtail Millet', buyer: 'Healthy Bowl Co.', status: 'Payment secured', eta: '16 May 2026', amount: '₹84,000' }
];

export const orderHistory = [
  { id: 'AGC-1018', crop: 'Alphonso Mangoes', party: 'Premium Fruit Co.', date: '09 May 2026', status: 'Delivered', quantity: '750 kg', amount: 'Rs 46,500' },
  { id: 'AGC-1019', crop: 'Red Onions', party: 'KitchenKart Hyderabad', date: '10 May 2026', status: 'In transit', quantity: '6 tons', amount: 'Rs 1,26,000' },
  { id: 'AGC-1020', crop: 'Organic Tomatoes', party: 'FreshKart Bengaluru', date: '12 May 2026', status: 'Packed', quantity: '900 kg', amount: 'Rs 48,200' },
  { id: 'AGC-1021', crop: 'Sona Masoori Rice', party: 'Namma Stores', date: '13 May 2026', status: 'Payment secured', quantity: '4.5 tons', amount: 'Rs 1,46,250' }
];

export const paymentHistory = [
  { id: 'PAY-9012', orderId: 'AGC-1018', method: 'UPI escrow', date: '09 May 2026', status: 'Released', amount: 'Rs 46,500' },
  { id: 'PAY-9013', orderId: 'AGC-1019', method: 'Stripe', date: '10 May 2026', status: 'Secured', amount: 'Rs 1,26,000' },
  { id: 'PAY-9014', orderId: 'AGC-1020', method: 'UPI escrow', date: '12 May 2026', status: 'Pending release', amount: 'Rs 48,200' },
  { id: 'PAY-9015', orderId: 'AGC-1021', method: 'UPI', date: '13 May 2026', status: 'Processing', amount: 'Rs 1,46,250' }
];

export const notifications = [
  'Bulk request: 2 tons tomatoes near Bengaluru',
  'Weather alert: light rainfall expected tonight',
  'Market update: rice demand up 8% this week',
  'Buyer message from FreshKart Bengaluru'
];

export const chatThreads = [
  {
    id: 'chat-tomato-freshkart',
    cropId: 'tomato-organic',
    crop: 'Organic Tomatoes',
    farmer: 'Green Valley Collective',
    buyer: 'FreshKart Bengaluru',
    status: 'Negotiating',
    lastMessage: 'We can confirm pickup today if the rate is Rs 1,920/qtl.',
    unread: 2,
    offer: { buyerPrice: 1850, farmerCounter: 1920, quantity: '900 kg' },
    messages: [
      { from: 'buyer', name: 'FreshKart Bengaluru', text: 'Is the full 900 kg lot available for pickup today?', time: '10:12 AM' },
      { from: 'farmer', name: 'Green Valley Collective', text: 'Yes, harvested yesterday and packed this morning. Grade A, organic certificate available.', time: '10:18 AM' },
      { from: 'buyer', name: 'FreshKart Bengaluru', text: 'We can offer Rs 1,850 per quintal for the full quantity.', time: '10:24 AM', type: 'offer' },
      { from: 'farmer', name: 'Green Valley Collective', text: 'AI demand is high today. We can confirm pickup today if the rate is Rs 1,920/qtl.', time: '10:31 AM', type: 'counter' }
    ]
  },
  {
    id: 'chat-rice-namma',
    cropId: 'rice-premium',
    crop: 'Premium Sona Masoori Rice',
    farmer: 'Lakshmi Farms',
    buyer: 'Namma Stores',
    status: 'Payment pending',
    lastMessage: 'Please share UPI escrow confirmation after placing the order.',
    unread: 0,
    offer: { buyerPrice: 3250, farmerCounter: 3360, quantity: '4.5 tons' },
    messages: [
      { from: 'buyer', name: 'Namma Stores', text: 'Can we reserve 4.5 tons for Bengaluru delivery?', time: 'Yesterday' },
      { from: 'farmer', name: 'Lakshmi Farms', text: 'Yes. Quality grade A+ and moisture level is within buyer standard.', time: 'Yesterday' },
      { from: 'buyer', name: 'Namma Stores', text: 'Accepted at Rs 3,360/qtl. Please proceed with order.', time: '9:45 AM', type: 'offer' },
      { from: 'farmer', name: 'Lakshmi Farms', text: 'Please share UPI escrow confirmation after placing the order.', time: '9:50 AM' }
    ]
  },
  {
    id: 'chat-mango-premium',
    cropId: 'mango-alphonso',
    crop: 'Alphonso Mangoes',
    farmer: 'Konkan Fruit Farms',
    buyer: 'Premium Fruit Co., Mumbai',
    status: 'Quality query',
    lastMessage: 'Can you share box count and expected ripeness window?',
    unread: 1,
    offer: { buyerPrice: 6100, farmerCounter: 6200, quantity: '750 kg' },
    messages: [
      { from: 'buyer', name: 'Premium Fruit Co., Mumbai', text: 'Can you share box count and expected ripeness window?', time: '8:30 AM' },
      { from: 'farmer', name: 'Konkan Fruit Farms', text: 'Around 150 boxes. Ripeness window is 3-5 days, suitable for premium retail.', time: '8:42 AM' }
    ]
  }
];

export const languages = ['English', 'Hindi', 'Kannada', 'Telugu'];

export const adminStats = [
  { label: 'Users', value: '18,450', icon: Users },
  { label: 'Listings', value: '4,192', icon: Leaf },
  { label: 'Orders', value: '9,871', icon: ShoppingBasket },
  { label: 'Fraud alerts', value: '12', icon: ShieldCheck }
];

export const adminQueues = [
  {
    title: 'User verification',
    count: 28,
    urgency: '12 pending KYC',
    action: 'Review users',
    icon: Users,
    items: ['6 farmer KYC documents awaiting review', '4 buyer GST profiles need approval', '2 duplicate mobile accounts flagged']
  },
  {
    title: 'Listing approvals',
    count: 43,
    urgency: '9 high-value lots',
    action: 'Approve listings',
    icon: Leaf,
    items: ['Alphonso mango batch needs image check', 'Byadgi chilli grade certificate uploaded', 'Foxtail millet farm location pending']
  },
  {
    title: 'Order operations',
    count: 17,
    urgency: '5 delayed pickups',
    action: 'Track orders',
    icon: Truck,
    items: ['AGC-1024 pickup delayed by 18 minutes', 'AGC-1025 escrow payment secured', 'AGC-1026 delivery OTP pending']
  },
  {
    title: 'Review moderation',
    count: 31,
    urgency: '3 disputes',
    action: 'Moderate reviews',
    icon: ShieldCheck,
    items: ['Quality complaint has photo evidence', 'Low rating requires admin response', 'Positive review ready for publishing']
  }
];

export const adminTrendCards = [
  { label: 'GMV growth', value: '+18.4%', detail: 'Direct trade value increased this month', icon: BadgeIndianRupee },
  { label: 'Fulfillment rate', value: '94.2%', detail: 'Orders delivered without dispute', icon: Truck },
  { label: 'Verification SLA', value: '6.5 hrs', detail: 'Average listing approval time', icon: ShieldCheck },
  { label: 'Repeat buyers', value: '41%', detail: 'Buyers with 2+ completed orders', icon: Users }
];

export const adminTrendData = [
  { week: 'W1', users: 320, listings: 84, orders: 142, disputes: 9 },
  { week: 'W2', users: 410, listings: 102, orders: 166, disputes: 7 },
  { week: 'W3', users: 460, listings: 118, orders: 191, disputes: 6 },
  { week: 'W4', users: 540, listings: 137, orders: 228, disputes: 5 },
  { week: 'W5', users: 620, listings: 151, orders: 244, disputes: 4 },
  { week: 'W6', users: 700, listings: 169, orders: 286, disputes: 6 }
];

export const deliverySteps = [
  ['Order placed', 'Buyer payment secured through escrow'],
  ['Quality verified', 'Farmer uploaded grade and harvest proof'],
  ['Packed', 'Produce packed for pickup'],
  ['In transit', 'GPS handoff to delivery partner'],
  ['Delivered', 'Buyer review and settlement']
];

export const gpsShipment = {
  shipmentId: 'GPS-AGC-1024',
  orderId: 'AGC-1024',
  driver: 'Ravi Kumar',
  vehicle: 'KA-05-AG-2147',
  status: 'In transit',
  progress: 64,
  eta: '42 minutes',
  lastUpdated: '13 May 2026, 7:48 PM',
  current: { lat: 13.0827, lng: 77.5877, label: 'Yelahanka bypass' },
  pickup: { lat: 13.4355, lng: 77.7315, label: 'Chikkaballapur farm gate' },
  drop: { lat: 12.9716, lng: 77.5946, label: 'FreshKart Bengaluru hub' },
  checkpoints: [
    { label: 'Farm pickup', time: '5:40 PM', status: 'completed' },
    { label: 'Quality seal scanned', time: '5:52 PM', status: 'completed' },
    { label: 'Highway checkpoint', time: '6:38 PM', status: 'completed' },
    { label: 'Yelahanka bypass', time: '7:48 PM', status: 'live' },
    { label: 'Buyer delivery hub', time: '8:30 PM', status: 'pending' }
  ]
};

export const contacts = [
  { label: 'Bengaluru Agri Hub', value: 'Krishi Nagar, Bengaluru', icon: MapPin },
  { label: 'Support', value: '+91 90000 12345', icon: Bell },
  { label: 'Trade Desk', value: 'trade@agriconnect.local', icon: Wallet }
];
