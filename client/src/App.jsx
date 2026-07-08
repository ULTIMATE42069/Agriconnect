import { useEffect, useState, useMemo } from 'react';
import { Link, NavLink, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import {
  Bell,
  AlertTriangle,
  BadgeIndianRupee,
  Bot,
  CheckCircle2,
  CreditCard,
  Heart,
  Languages,
  Leaf,
  MapPin,
  MessageCircle,
  Menu,
  Mic,
  Moon,
  Phone,
  QrCode,
  Search,
  Send,
  Settings,
  ShieldCheck,
  ShoppingCart,
  Shield,
  Star,
  Sun,
  Upload,
  UserRound,
  X
} from 'lucide-react';
import {
  adminStats,
  adminQueues,
  adminTrendCards,
  adminTrendData,
  aiCards,
  chartData,
  chatThreads,
  contacts,
  crops,
  deliverySteps,
  farmerMetrics,
  features,
  gpsShipment,
  languages,
  notifications,
  orderHistory,
  orders,
  paymentHistory,
  priceTrendData,
  stats
} from './data/mockData';
import FarmerDashboardPage from './pages/FarmerDashboard.jsx';
import BuyerDashboardPage from './pages/BuyerDashboard.jsx';

const translations = {
  en: {
    languageName: 'English',
    nav: { dashboard: 'Dashboard', marketplace: 'Marketplace', farmer: 'Farmer', buyer: 'Buyer', chat: 'Chat', ai: 'AI Insights', orderHistory: 'Order History', paymentHistory: 'Payment History', orders: 'Orders', admin: 'Admin', contact: 'Contact', listingsModeration: 'Listings Moderation', fraudRisk: 'Fraud & Risk Alerts', aiInsights: 'AI Insights', support: 'Support', marketTrends: 'Market Trends' },
    settings: 'Settings',
    heroBadge: 'AI-powered direct crop trade',
    heroTitle: 'Empowering Farmers Through AI and Direct Trade',
    heroText: 'A secure digital agriculture platform that enables farmers to sell directly to verified buyers, supported by AI-driven price insights, demand forecasting, crop health analysis, and transparent delivery management.',
    sellCrops: 'Sell Crops',
    buyProduce: 'Buy Produce',
    adminLogin: 'Admin Login',
    farmerTitle: 'Farmer Dashboard',
    farmerText: 'Upload crops, watch AI price guidance, track weather, and manage buyer requests from one rural-friendly workspace.',
    buyerTitle: 'Buyer Dashboard',
    buyerText: 'Source verified crops, compare availability, request bulk orders, and complete secure UPI or Stripe-ready checkout.',
    authTitle: 'Login or register with OTP',
    authText: 'JWT-backed authentication flow for farmers, buyers, and admins. The demo backend uses a mock OTP, ready to connect to SMS providers.',
    marketplaceTitle: 'Crop Marketplace',
    marketplaceText: 'Browse fresh produce with AI-backed price context, quality grades, live stock, and direct farmer contact.',
    aiTitle: 'AI Insights Dashboard',
    aiText: 'Mock AI modules shaped like production features: price prediction, demand forecast, crop planning, disease scans, and smart buyer suggestions.',
    contactTitle: 'Contact AgriConnect',
    contactText: 'Connect with AgriConnect for onboarding assistance, verified produce sourcing, delivery coordination, payment support, and partnership inquiries.',
    adminTitle: 'Admin Dashboard',
    adminText: 'Manage users, listings, orders, analytics, fraud alerts, and platform health from one command center.',
    ordersTitle: 'Order Tracking',
    ordersText: 'Follow crop movement from order placement to delivery, settlement, rating, and review.',
    chatTitle: 'Farmer-Buyer Chat',
    chatText: 'Negotiate crop pricing, confirm quality details, share offers, and convert conversations into orders.',
    uploadListing: 'Upload crop listing',
    languageSupport: 'Language support',
    publishListing: 'Publish listing',
    voiceUpload: 'Voice crop upload',
    weatherNotifications: 'Weather and notifications',
    smartSearch: 'Smart search and filters'
  },
  hi: {
    languageName: 'हिंदी',
    nav: { dashboard: 'डैशबोर्ड', marketplace: 'बाज़ार', farmer: 'किसान', buyer: 'खरीदार', chat: 'चैट', ai: 'AI जानकारी', orderHistory: 'ऑर्डर इतिहास', paymentHistory: 'भुगतान इतिहास', orders: 'ऑर्डर', admin: 'एडमिन', contact: 'संपर्क', listingsModeration: 'लिस्टिंग मॉडरेशन', fraudRisk: 'धोखाधड़ी और जोखिम', aiInsights: 'AI जानकारी', support: 'सपोर्ट', marketTrends: 'बाज़ार रुझान' },
    settings: 'सेटिंग्स',
    heroBadge: 'AI आधारित सीधा फसल व्यापार',
    heroTitle: 'AI और सीधे व्यापार से किसानों को सशक्त बनाना',
    heroText: 'एक सुरक्षित डिजिटल कृषि प्लेटफ़ॉर्म जो किसानों को सत्यापित खरीदारों से सीधे जोड़ता है, AI आधारित मूल्य जानकारी, मांग पूर्वानुमान, फसल स्वास्थ्य विश्लेषण और पारदर्शी डिलीवरी प्रबंधन के साथ।',
    sellCrops: 'फसल बेचें',
    buyProduce: 'उपज खरीदें',
    adminLogin: 'एडमिन लॉगिन',
    farmerTitle: 'किसान डैशबोर्ड',
    farmerText: 'फसल अपलोड करें, AI कीमत सुझाव देखें, मौसम ट्रैक करें और खरीदार अनुरोध संभालें।',
    buyerTitle: 'खरीदार डैशबोर्ड',
    buyerText: 'सत्यापित फसलें खोजें, उपलब्धता देखें, bulk order करें और सुरक्षित भुगतान पूरा करें।',
    authTitle: 'OTP से लॉगिन या रजिस्टर',
    authText: 'किसानों, खरीदारों और एडमिन के लिए JWT आधारित mock OTP authentication flow.',
    marketplaceTitle: 'फसल बाज़ार',
    marketplaceText: 'AI कीमत संकेत, गुणवत्ता grade, live stock और किसान संपर्क के साथ ताज़ी उपज देखें।',
    aiTitle: 'AI जानकारी डैशबोर्ड',
    aiText: 'कीमत, मांग, फसल सुझाव, रोग जांच और smart buyer सुझाव के mock AI modules.',
    contactTitle: 'AgriConnect संपर्क',
    contactText: 'Onboarding सहायता, verified produce sourcing, delivery coordination, payment support और partnership inquiries के लिए AgriConnect से संपर्क करें।',
    adminTitle: 'एडमिन डैशबोर्ड',
    adminText: 'Users, listings, orders, analytics, fraud alerts और platform health manage करें।',
    ordersTitle: 'ऑर्डर ट्रैकिंग',
    ordersText: 'ऑर्डर से delivery, settlement, rating और review तक फसल movement देखें।',
    chatTitle: 'किसान-खरीदार चैट',
    chatText: 'फसल कीमत पर बातचीत करें, गुणवत्ता जानकारी पुष्टि करें, offers भेजें और बातचीत को order में बदलें।',
    uploadListing: 'फसल सूची अपलोड करें',
    languageSupport: 'भाषा समर्थन',
    publishListing: 'लिस्टिंग प्रकाशित करें',
    voiceUpload: 'आवाज़ से अपलोड',
    weatherNotifications: 'मौसम और सूचनाएं',
    smartSearch: 'Smart search और filters'
  },
  kn: {
    languageName: 'ಕನ್ನಡ',
    nav: { dashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', marketplace: 'ಮಾರುಕಟ್ಟೆ', farmer: 'ರೈತ', buyer: 'ಖರೀದಿದಾರ', chat: 'ಚಾಟ್', ai: 'AI ಮಾಹಿತಿ', orderHistory: 'ಆರ್ಡರ್ ಇತಿಹಾಸ', paymentHistory: 'ಪಾವತಿ ಇತಿಹಾಸ', orders: 'ಆರ್ಡರ್‌ಗಳು', admin: 'ನಿರ್ವಾಹಕ', contact: 'ಸಂಪರ್ಕ', listingsModeration: 'ಲಿಸ್ಟಿಂಗ್ ನಿರ್ವಹಣೆ', fraudRisk: 'ಫ್ರಾಡ್ ಮತ್ತು ರಿಸ್ಕ್', aiInsights: 'AI ಮಾಹಿತಿ', support: 'ಸಹಾಯ', marketTrends: 'ಮಾರುಕಟ್ಟೆ ಪ್ರವೃತ್ತಿಗಳು' },
    settings: 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    heroBadge: 'AI ಆಧಾರಿತ ನೇರ ಬೆಳೆ ವ್ಯಾಪಾರ',
    heroTitle: 'AI ಮತ್ತು ನೇರ ವ್ಯಾಪಾರದಿಂದ ರೈತರ ಸಬಲೀಕರಣ',
    heroText: 'ರೈತರನ್ನು ಪರಿಶೀಲಿತ ಖರೀದಿದಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸುವ ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಕೃಷಿ ವೇದಿಕೆ, AI ಆಧಾರಿತ ಬೆಲೆ ಮಾಹಿತಿ, ಬೇಡಿಕೆ ಮುನ್ಸೂಚನೆ, ಬೆಳೆ ಆರೋಗ್ಯ ವಿಶ್ಲೇಷಣೆ ಮತ್ತು ಪಾರದರ್ಶಕ ವಿತರಣಾ ನಿರ್ವಹಣೆಯೊಂದಿಗೆ.',
    sellCrops: 'ಬೆಳೆ ಮಾರಾಟ',
    buyProduce: 'ಉತ್ಪನ್ನ ಖರೀದಿ',
    adminLogin: 'ನಿರ್ವಾಹಕ ಲಾಗಿನ್',
    farmerTitle: 'ರೈತ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    farmerText: 'ಬೆಳೆ ಅಪ್ಲೋಡ್ ಮಾಡಿ, AI ಬೆಲೆ ಸಲಹೆ ನೋಡಿ, ಹವಾಮಾನ ಮತ್ತು ಖರೀದಿದಾರರ ವಿನಂತಿಗಳನ್ನು ನಿರ್ವಹಿಸಿ.',
    buyerTitle: 'ಖರೀದಿದಾರ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    buyerText: 'ಪರಿಶೀಲಿತ ಬೆಳೆಗಳನ್ನು ಹುಡುಕಿ, ಲಭ್ಯತೆ ಹೋಲಿಸಿ, bulk order ಮಾಡಿ ಮತ್ತು ಸುರಕ್ಷಿತ ಪಾವತಿ ಮಾಡಿ.',
    authTitle: 'OTP ಮೂಲಕ ಲಾಗಿನ್ ಅಥವಾ ನೋಂದಣಿ',
    authText: 'ರೈತರು, ಖರೀದಿದಾರರು ಮತ್ತು admin ಗಾಗಿ JWT ಆಧಾರಿತ mock OTP authentication flow.',
    marketplaceTitle: 'ಬೆಳೆ ಮಾರುಕಟ್ಟೆ',
    marketplaceText: 'AI ಬೆಲೆ ಮಾಹಿತಿ, ಗುಣಮಟ್ಟ grade, live stock ಮತ್ತು ರೈತ ಸಂಪರ್ಕದೊಂದಿಗೆ ತಾಜಾ ಉತ್ಪನ್ನ ನೋಡಿ.',
    aiTitle: 'AI ಮಾಹಿತಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    aiText: 'ಬೆಲೆ, ಬೇಡಿಕೆ, ಬೆಳೆ ಸಲಹೆ, ರೋಗ ಪತ್ತೆ ಮತ್ತು smart buyer suggestions ಗಾಗಿ mock AI modules.',
    contactTitle: 'AgriConnect ಸಂಪರ್ಕ',
    contactText: 'Onboarding ಸಹಾಯ, verified produce sourcing, delivery coordination, payment support ಮತ್ತು partnership inquiries ಗಾಗಿ AgriConnect ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    adminTitle: 'ನಿರ್ವಾಹಕ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    adminText: 'Users, listings, orders, analytics, fraud alerts ಮತ್ತು platform health ನಿರ್ವಹಿಸಿ.',
    ordersTitle: 'ಆರ್ಡರ್ ಟ್ರ್ಯಾಕಿಂಗ್',
    ordersText: 'ಆರ್ಡರ್‌ನಿಂದ delivery, settlement, rating ಮತ್ತು review ವರೆಗೆ ಬೆಳೆ ಚಲನೆ ನೋಡಿ.',
    chatTitle: 'ರೈತ-ಖರೀದಿದಾರ ಚಾಟ್',
    chatText: 'ಬೆಳೆ ಬೆಲೆ ಮಾತುಕತೆ ಮಾಡಿ, ಗುಣಮಟ್ಟ ವಿವರಗಳನ್ನು ದೃಢಪಡಿಸಿ, offers ಹಂಚಿ ಮತ್ತು order ಆಗಿ ಪರಿವರ್ತಿಸಿ.',
    uploadListing: 'ಬೆಳೆ ಲಿಸ್ಟಿಂಗ್ ಅಪ್ಲೋಡ್',
    languageSupport: 'ಭಾಷಾ ಬೆಂಬಲ',
    publishListing: 'ಲಿಸ್ಟಿಂಗ್ ಪ್ರಕಟಿಸಿ',
    voiceUpload: 'ಧ್ವನಿಯಿಂದ ಅಪ್ಲೋಡ್',
    weatherNotifications: 'ಹವಾಮಾನ ಮತ್ತು ಸೂಚನೆಗಳು',
    smartSearch: 'Smart search ಮತ್ತು filters'
  },
  te: {
    languageName: 'తెలుగు',
    nav: { dashboard: 'డాష్‌బోర్డ్', marketplace: 'మార్కెట్', farmer: 'రైతు', buyer: 'కొనుగోలుదారు', chat: 'చాట్', ai: 'AI సమాచారం', orderHistory: 'ఆర్డర్ చరిత్ర', paymentHistory: 'చెల్లింపు చరిత్ర', orders: 'ఆర్డర్లు', admin: 'అడ్మిన్', contact: 'సంప్రదించండి', listingsModeration: 'లిస్టింగ్ మోడ్', fraudRisk: 'చవకపాటు & రిస్క్', aiInsights: 'AI సమాచారం', support: 'సపోర్ట్', marketTrends: 'మార్కెట్ ట్రెండ్స్' },
    settings: 'సెట్టింగ్‌లు',
    heroBadge: 'AI ఆధారిత నేరుగా పంట వ్యాపారం',
    heroTitle: 'AI మరియు ప్రత్యక్ష వాణిజ్యంతో రైతులకు శక్తి',
    heroText: 'రైతులను ధృవీకరించిన కొనుగోలుదారులతో నేరుగా కలిపే సురక్షిత డిజిటల్ వ్యవసాయ వేదిక, AI ఆధారిత ధర సమాచారం, డిమాండ్ అంచనా, పంట ఆరోగ్య విశ్లేషణ మరియు పారదర్శక డెలివరీ నిర్వహణతో.',
    sellCrops: 'పంటలు అమ్మండి',
    buyProduce: 'ఉత్పత్తి కొనండి',
    adminLogin: 'అడ్మిన్ లాగిన్',
    farmerTitle: 'రైతు డ్యాష్‌బోర్డ్',
    farmerText: 'పంటలు అప్లోడ్ చేయండి, AI ధర సూచనలు చూడండి, వాతావరణం మరియు buyer requests నిర్వహించండి.',
    buyerTitle: 'కొనుగోలుదారు డ్యాష్‌బోర్డ్',
    buyerText: 'ధృవీకరించిన పంటలు వెతకండి, availability పోల్చండి, bulk order చేయండి మరియు secure payment పూర్తి చేయండి.',
    authTitle: 'OTP తో లాగిన్ లేదా రిజిస్టర్',
    authText: 'రైతులు, కొనుగోలుదారులు మరియు admin కోసం JWT ఆధారిత mock OTP authentication flow.',
    marketplaceTitle: 'పంట మార్కెట్',
    marketplaceText: 'AI ధర సమాచారం, quality grade, live stock మరియు farmer contact తో తాజా ఉత్పత్తి చూడండి.',
    aiTitle: 'AI సమాచారం డ్యాష్‌బోర్డ్',
    aiText: 'ధర, demand, crop recommendation, disease detection మరియు smart buyer suggestions కోసం mock AI modules.',
    contactTitle: 'AgriConnect సంప్రదించండి',
    contactText: 'Onboarding సహాయం, verified produce sourcing, delivery coordination, payment support మరియు partnership inquiries కోసం AgriConnect ను సంప్రదించండి.',
    adminTitle: 'అడ్మిన్ డ్యాష్‌బోర్డ్',
    adminText: 'Users, listings, orders, analytics, fraud alerts మరియు platform health నిర్వహించండి.',
    ordersTitle: 'ఆర్డర్ ట్రాకింగ్',
    ordersText: 'Order placement నుండి delivery, settlement, rating మరియు review వరకు crop movement చూడండి.',
    chatTitle: 'రైతు-కొనుగోలుదారు చాట్',
    chatText: 'పంట ధరపై చర్చించండి, quality వివరాలు నిర్ధారించండి, offers పంపండి మరియు conversations ను orders గా మార్చండి.',
    uploadListing: 'పంట లిస్టింగ్ అప్లోడ్',
    languageSupport: 'భాషా మద్దతు',
    publishListing: 'లిస్టింగ్ ప్రచురించండి',
    voiceUpload: 'వాయిస్ అప్లోడ్',
    weatherNotifications: 'వాతావరణం మరియు నోటిఫికేషన్లు',
    smartSearch: 'Smart search మరియు filters'
  }
};

const navItems = [
  ['dashboard', '/buyer'],
  ['marketplace', '/marketplace'],
  ['chat', '/chat'],
  ['ai', '/ai'],
  ['orderHistory', '/order-history'],
  ['paymentHistory', '/payment-history'],
  ['orders', '/orders'],
  ['contact', '/contact']
];

const adminNavItems = [
  ['dashboard', '/admin'],
  ['listingsModeration', '/admin/listings'],
  ['fraudRisk', '/admin/fraud'],
  ['aiInsights', '/ai'],
  ['support', '/admin/support'],
  ['marketTrends', '/admin/market-trends']
];

const farmerNavItems = [
  ['dashboard', '/farmer'],
  ['chat', '/chat'],
  ['ai', '/ai'],
  ['orderHistory', '/order-history'],
  ['paymentHistory', '/payment-history'],
  ['orders', '/orders'],
  ['contact', '/contact']
];

function Shell() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('agriconnect-theme') === 'dark');
  const [language, setLanguage] = useState('en');
  const location = useLocation();
  const isHome = location.pathname === '/';
  const activeRole = localStorage.getItem('agriconnect-role');
  const pageNavItems = activeRole === 'farmer' || location.pathname.startsWith('/farmer') ? farmerNavItems : (activeRole === 'admin' || location.pathname.startsWith('/admin') ? adminNavItems : navItems);
  const t = translations[language];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('agriconnect-theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <div>
      <div className="min-h-screen text-slate-900 dark:text-slate-100">
        <header className="sticky top-0 z-40 border-b border-white/40 bg-white/76 backdrop-blur-xl dark:border-white/10 dark:bg-leaf-900/80">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
            <Link to="/" className="flex items-center gap-2 font-extrabold text-leaf-900 dark:text-white">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-leaf-700 text-white">
                <Leaf size={22} />
              </span>
              AgriConnect
            </Link>
            {!isHome && (
              <nav className="hidden items-center gap-1 lg:flex">
                {pageNavItems.map(([key, path]) => (
                  <NavLink key={path} to={path} className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-medium transition ${isActive ? 'bg-leaf-100 text-leaf-900 dark:bg-white/15 dark:text-white' : 'text-slate-600 hover:bg-white/70 dark:text-slate-200 dark:hover:bg-white/10'}`}>
                    {t.nav[key]}
                  </NavLink>
                ))}
              </nav>
            )}
            <div className="flex items-center gap-2">
              <label className="btn-secondary !gap-2 !px-2" aria-label="Change language">
                <Languages size={18} />
                <select value={language} onChange={(event) => setLanguage(event.target.value)} className="bg-transparent text-sm font-semibold outline-none">
                  {Object.entries(translations).map(([code, item]) => <option key={code} value={code}>{item.languageName}</option>)}
                </select>
              </label>
              <button className="btn-secondary !px-3" aria-label="Toggle dark mode" onClick={() => setDark(!dark)}>
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <Link className="btn-primary hidden sm:inline-flex" to="/settings">
                <Settings size={18} /> {t.settings}
              </Link>
              {!isHome && <button className="btn-secondary !px-3 lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Open menu">
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>}
            </div>
          </div>
          {menuOpen && !isHome && (
            <div className="border-t border-leaf-900/10 px-4 pb-4 lg:hidden dark:border-white/10">
              {pageNavItems.map(([key, path]) => (
                <NavLink key={path} to={path} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-leaf-50 dark:hover:bg-white/10">
                  {t.nav[key]}
                </NavLink>
              ))}
            </div>
          )}
        </header>
        <Routes>
          <Route path="/" element={<Landing t={t} />} />
          <Route path="/farmer" element={<FarmerDashboardPage t={t} />} />
          <Route path="/admin/listings" element={<ListingsModeration t={t} />} />
          <Route path="/admin/fraud" element={<AdminFraudAlerts t={t} />} />
          <Route path="/admin/support" element={<AdminSupport t={t} />} />
          <Route path="/admin/market-trends" element={<MarketTrends t={t} />} />
          <Route path="/sell-crops" element={<RoleLogin role="farmer" nextPath="/farmer" />} />
          <Route path="/buyer" element={<BuyerDashboardPage t={t} />} />
          <Route path="/buy-produce" element={<RoleLogin role="buyer" nextPath="/buyer" />} />
          <Route path="/admin-login" element={<RoleLogin role="admin" nextPath="/admin" />} />
          <Route path="/chat" element={<ChatPage t={t} />} />
          <Route path="/auth" element={<AuthPage t={t} />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/marketplace" element={<Marketplace t={t} />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/ai" element={<AIInsights t={t} />} />
          <Route path="/order-history" element={<HistoryPage type="order" />} />
          <Route path="/payment-history" element={<HistoryPage type="payment" />} />
          <Route path="/contact" element={<Contact t={t} />} />
          <Route path="/admin" element={<AdminDashboard t={t} />} />
          <Route path="/orders" element={<OrderTracking t={t} />} />
        </Routes>
        <Footer />
      </div>
    </div>
  );
}

function Landing({ t }) {
  return (
    <>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1800&q=80')] bg-cover bg-center" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-leaf-900/88 via-leaf-900/55 to-transparent" />
        <div className="section flex min-h-[76vh] items-center">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl py-14 text-white">
            <span className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-sm font-semibold backdrop-blur">{t.heroBadge}</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-6xl">{t.heroTitle}</h1>
            <p className="mt-5 max-w-2xl text-lg text-white/88">{t.heroText}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/sell-crops" className="btn-primary bg-harvest text-leaf-900 hover:bg-yellow-300"><Upload size={18} /> {t.sellCrops}</Link>
              <Link to="/buy-produce" className="btn-primary bg-harvest text-leaf-900 hover:bg-yellow-300"><ShoppingCart size={18} /> {t.buyProduce}</Link>
              <Link to="/admin-login" className="btn-primary bg-harvest text-leaf-900 hover:bg-yellow-300"><Shield size={18} /> {t.adminLogin}</Link>
            </div>
          </motion.div>
        </div>
      </section>
      <section className="section grid gap-4 md:grid-cols-4">
        {features.map((item) => <InfoCard key={item.title} {...item} />)}
      </section>
      <section className="section grid gap-4 md:grid-cols-4">
        {stats.map(([value, label]) => <Metric key={label} label={label} value={value} />)}
      </section>
      <section className="section grid gap-5 lg:grid-cols-2">
        <Panel title="AI benefits for rural trade" icon={Bot}>
          <div className="grid gap-3 sm:grid-cols-2">
            {aiCards.slice(0, 4).map((card) => <MiniAi key={card.title} {...card} />)}
          </div>
        </Panel>
        <Panel title="Farmer voices" icon={Star}>
          <div className="space-y-4">
            {['We sold tomatoes directly to a hotel buyer in one day.', 'The mock price predictor helped us time our rice listing.', 'Regional language controls make the app easy for our field team.'].map((quote, index) => (
              <div className="rounded-lg bg-leaf-50/80 p-4 dark:bg-white/10" key={quote}>
                <div className="mb-2 flex text-harvest">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={16} fill="currentColor" />)}</div>
                <p className="text-sm text-slate-700 dark:text-slate-200">"{quote}"</p>
                <p className="mt-2 text-xs font-bold text-leaf-700 dark:text-leaf-100">Pilot farmer {index + 1}</p>
              </div>
            ))}
          </div>
        </Panel>
      </section>
    </>
  );
}

function FarmerDashboard({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.farmerTitle} text={t.farmerText} />
      <div className="grid gap-4 md:grid-cols-4">{farmerMetrics.map((m) => <Metric key={m.label} {...m} />)}</div>
      <div className="grid gap-5 xl:grid-cols-[1.05fr_0.95fr]">
        <Panel title={t.uploadListing} icon={Upload}>
          <div className="grid gap-3 sm:grid-cols-2">
            {['Crop name', 'Quantity', 'Price', 'Harvest date', 'Quality grade', 'Location'].map((field) => <input key={field} className="input" placeholder={field} />)}
            <label className="input flex cursor-pointer items-center gap-2 sm:col-span-2"><Upload size={18} /> Upload crop images</label>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="btn-primary"><Leaf size={18} /> {t.publishListing}</button>
            <button className="btn-secondary"><Mic size={18} /> {t.voiceUpload}</button>
          </div>
        </Panel>
        <Panel title={t.weatherNotifications} icon={Bell}>
          <div className="grid gap-3 sm:grid-cols-3">
            {['29°C Temp', '18mm Rainfall', '74% Humidity'].map((w) => <div className="rounded-lg bg-white/70 p-4 text-center font-bold dark:bg-white/10" key={w}>{w}</div>)}
          </div>
          <div className="mt-4 space-y-2">{notifications.map((n) => <div className="rounded-lg border border-leaf-900/10 bg-leaf-50/80 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/10" key={n}>{n}</div>)}</div>
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <ChartPanel title="Sales analytics" type="area" />
        <Panel title="AI disease detection" icon={SparkIcon}>
          <div className="rounded-xl border border-dashed border-leaf-700/30 bg-white/60 p-6 text-center dark:border-white/20 dark:bg-white/10">
            <Upload className="mx-auto text-leaf-700 dark:text-leaf-100" />
            <p className="mt-3 font-semibold">Upload leaf image for mock AI scan</p>
            <p className="text-sm text-slate-500 dark:text-slate-300">Result: Leaf spot detected, 82% confidence. Suggested treatment: copper-based spray and isolation.</p>
          </div>
          <p className="mt-4 text-sm font-bold text-leaf-900 dark:text-white">{t.languageSupport}</p>
          <div className="mt-3 flex flex-wrap gap-2">{languages.map((lang) => <span key={lang} className="rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white">{lang}</span>)}</div>
        </Panel>
      </div>
    </main>
  );
}

function BuyerDashboard({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.buyerTitle} text={t.buyerText} />
      <SearchFilters t={t} />
      <Panel title="Recommended produce for buyers" icon={ShoppingCart}>
        <CropGrid />
      </Panel>
      <div className="grid gap-5 lg:grid-cols-3">
        {['Direct farmer contact', 'Wishlist and cart', 'Live availability'].map((title, index) => <Panel key={title} title={title} icon={[Phone, Heart, CheckCircle2][index]}><p className="text-sm text-slate-600 dark:text-slate-300">Built-in workflow for buyer negotiation, saved produce, bulk requests, and payment confirmation.</p></Panel>)}
      </div>
      <Panel title="Active crop negotiations" icon={MessageCircle}>
        <div className="grid gap-3 lg:grid-cols-3">
          {chatThreads.map((thread) => (
            <Link to="/chat" key={thread.id} className="rounded-xl bg-white/70 p-4 transition hover:bg-leaf-50 dark:bg-white/10 dark:hover:bg-white/15">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-leaf-900 dark:text-white">{thread.crop}</p>
                {thread.unread > 0 && <span className="rounded-full bg-harvest px-2 py-0.5 text-xs font-bold text-leaf-900">{thread.unread}</span>}
              </div>
              <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{thread.buyer}</p>
              <p className="mt-3 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{thread.lastMessage}</p>
            </Link>
          ))}
        </div>
      </Panel>
    </main>
  );
}

function ChatPage({ t }) {
  const [threads, setThreads] = useState(chatThreads);
  const [activeId, setActiveId] = useState(chatThreads[0].id);
  const [draft, setDraft] = useState('');
  const [chatStatus, setChatStatus] = useState('');
  const activeThread = threads.find((thread) => thread.id === activeId) || threads[0];
  const activeCrop = crops.find((crop) => crop.id === activeThread.cropId) || crops[0];

  function addChatMessage(type = 'message') {
    const text = draft.trim();
    if (!text) {
      setChatStatus('Type a message before sending.');
      return;
    }

    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newMessage = {
      from: 'buyer',
      name: 'You',
      text,
      time: now,
      type
    };

    setThreads((currentThreads) => currentThreads.map((thread) => (
      thread.id === activeId
        ? {
            ...thread,
            status: type === 'offer' ? 'Offer sent' : thread.status,
            lastMessage: text,
            unread: 0,
            messages: [...thread.messages, newMessage]
          }
        : thread
    )));
    setDraft('');
    setChatStatus(type === 'offer' ? 'Offer sent to farmer.' : 'Message sent.');
  }

  const quickReplies = [
    'Can you confirm harvest date and grade?',
    'Please share your best price for full quantity.',
    'Accepted. Convert this negotiation into an order.',
    'Can pickup be arranged today?'
  ];

  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.chatTitle} text={t.chatText} />
      <div className="grid gap-5 xl:grid-cols-[340px_1fr]">
        <Panel title="Conversations" icon={MessageCircle}>
          <div className="space-y-3">
            {threads.map((thread) => (
              <button
                key={thread.id}
                onClick={() => setActiveId(thread.id)}
                className={`w-full rounded-xl p-3 text-left transition ${activeId === thread.id ? 'bg-leaf-700 text-white' : 'bg-white/70 hover:bg-leaf-50 dark:bg-white/10 dark:hover:bg-white/15'}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-bold">{thread.crop}</p>
                    <p className={`text-xs ${activeId === thread.id ? 'text-white/75' : 'text-slate-500 dark:text-slate-300'}`}>{thread.buyer}</p>
                  </div>
                  <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${activeId === thread.id ? 'bg-white/20 text-white' : 'bg-harvest text-leaf-900'}`}>{thread.status}</span>
                </div>
                <p className={`mt-3 line-clamp-2 text-sm ${activeId === thread.id ? 'text-white/80' : 'text-slate-600 dark:text-slate-300'}`}>{thread.lastMessage}</p>
              </button>
            ))}
          </div>
        </Panel>

        <Panel title={`${activeThread.crop} negotiation`} icon={MessageCircle}>
          <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_280px]">
            <div className="rounded-xl bg-leaf-50/80 p-4 dark:bg-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-500 dark:text-slate-300">Farmer</p>
                  <p className="font-extrabold text-leaf-900 dark:text-white">{activeThread.farmer}</p>
                </div>
                <VerifiedFarmerBadge crop={activeCrop} />
              </div>
              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">{activeCrop.quantity} available from {activeCrop.location}. Listed at Rs {activeCrop.price.toLocaleString('en-IN')} per quintal.</p>
            </div>
            <div className="rounded-xl bg-white/70 p-4 dark:bg-white/10">
              <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Current offer</p>
              <p className="mt-1 text-xl font-extrabold text-leaf-900 dark:text-white">Rs {activeThread.offer.farmerCounter.toLocaleString('en-IN')}/qtl</p>
              <p className="text-sm text-slate-500 dark:text-slate-300">Buyer offered Rs {activeThread.offer.buyerPrice.toLocaleString('en-IN')} for {activeThread.offer.quantity}</p>
            </div>
          </div>

          <div className="max-h-[430px] space-y-3 overflow-y-auto rounded-2xl bg-white/50 p-4 dark:bg-white/5">
            {activeThread.messages.map((message, index) => (
              <div key={`${message.time}-${index}`} className={`flex ${message.from === 'farmer' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[82%] rounded-2xl px-4 py-3 shadow-sm ${message.from === 'farmer' ? 'bg-leaf-700 text-white' : 'bg-white text-slate-800 dark:bg-white/10 dark:text-white'} ${message.type === 'offer' || message.type === 'counter' ? 'border-2 border-harvest' : ''}`}>
                  <p className="text-xs font-bold opacity-75">{message.name} · {message.time}</p>
                  <p className="mt-1 text-sm">{message.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {quickReplies.map((reply) => <button key={reply} onClick={() => setDraft(reply)} className="rounded-full bg-leaf-100 px-3 py-1.5 text-xs font-bold text-leaf-900 transition hover:bg-leaf-200 dark:bg-white/10 dark:text-white dark:hover:bg-white/15">{reply}</button>)}
          </div>

          <div className="mt-4 grid gap-3 md:grid-cols-[1fr_auto_auto]">
            <input value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => { if (event.key === 'Enter') addChatMessage(); }} className="input" placeholder="Type a message or negotiation update" />
            <button type="button" onClick={() => addChatMessage('offer')} className="btn-secondary"><BadgeIndianRupee size={18} /> Send offer</button>
            <button type="button" onClick={() => addChatMessage()} className="btn-primary"><Send size={18} /> Send</button>
          </div>
          {chatStatus && <p className="mt-2 text-sm font-semibold text-leaf-700 dark:text-leaf-100">{chatStatus}</p>}
        </Panel>
      </div>
    </main>
  );
}

function AuthPage({ t }) {
  return (
    <main className="section grid min-h-[72vh] items-center gap-6 lg:grid-cols-2">
      <div>
        <h1 className="page-title">{t.authTitle}</h1>
        <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">{t.authText}</p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {['Farmer registration', 'Buyer registration', 'Forgot password', 'Profile management'].map((item) => <div className="glass rounded-xl p-4 font-semibold" key={item}>{item}</div>)}
        </div>
      </div>
      <Panel title="Secure access" icon={ShieldCheck}>
        <div className="space-y-3">
          <input className="input" placeholder="Full name" />
          <input className="input" placeholder="Mobile number" />
          <select className="input"><option>Farmer</option><option>Buyer</option><option>Admin</option></select>
          <input className="input" placeholder="OTP code" />
          <button className="btn-primary w-full">Verify OTP and continue</button>
          <button className="btn-secondary w-full">Send OTP</button>
        </div>
      </Panel>
    </main>
  );
}

function RoleLogin({ role, nextPath }) {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [status, setStatus] = useState('');
  const isFarmer = role === 'farmer';
  const isAdmin = role === 'admin';

  function handleLogin(event) {
    event.preventDefault();
    if (!form.identifier.trim() || !form.password.trim()) {
      setStatus('Please enter your email or phone number and password.');
      return;
    }
    localStorage.setItem('agriconnect-role', role);
    setStatus('Login successful. Redirecting...');
    setTimeout(() => window.location.assign(nextPath), 500);
  }

  return (
    <main className="section grid min-h-[72vh] items-center gap-6 lg:grid-cols-[0.9fr_1.1fr]">
      <div>
        <span className="inline-flex rounded-full bg-leaf-100 px-3 py-1 text-sm font-bold text-leaf-900 dark:bg-white/10 dark:text-white">
          {isFarmer ? 'Farmer access' : isAdmin ? 'Admin access' : 'Buyer access'}
        </span>
        <h1 className="page-title mt-4">{isFarmer ? 'Login to sell crops' : isAdmin ? 'Login to manage platform' : 'Login to buy produce'}</h1>
        <p className="mt-3 max-w-xl text-slate-600 dark:text-slate-300">
          {isFarmer
            ? 'Access your farmer dashboard to upload crop listings, view AI price guidance, manage buyer requests, and track orders.'
            : isAdmin
              ? 'Access the admin dashboard to manage users, listings, orders, fraud alerts, platform analytics, and verification queues.'
            : 'Access your buyer dashboard to browse verified produce, chat with farmers, place bulk orders, and track deliveries.'}
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {(isFarmer ? ['Crop listing', 'AI pricing', 'Buyer chat', 'Sales analytics'] : isAdmin ? ['Manage users', 'Verify listings', 'Fraud alerts', 'Analytics'] : ['Marketplace', 'Smart filters', 'Farmer chat', 'Order tracking']).map((item) => (
            <div key={item} className="glass rounded-xl p-4 font-semibold">{item}</div>
          ))}
        </div>
      </div>
      <Panel title={isFarmer ? 'Farmer login' : isAdmin ? 'Admin login' : 'Buyer login'} icon={isAdmin ? Shield : UserRound}>
        <form onSubmit={handleLogin} className="space-y-3">
          <input
            className="input"
            placeholder="Email or phone number"
            value={form.identifier}
            onChange={(event) => setForm({ ...form, identifier: event.target.value })}
          />
          <input
            className="input"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
          />
          <div className="flex items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
              <input type="checkbox" className="h-4 w-4 accent-leaf-700" />
              Remember me
            </label>
            <button type="button" className="font-bold text-leaf-700 dark:text-leaf-100">Forgot password?</button>
          </div>
          {status && <div className="rounded-lg bg-leaf-50 px-3 py-2 text-sm font-semibold text-leaf-700 dark:bg-white/10 dark:text-leaf-100">{status}</div>}
          <button className="btn-primary w-full" type="submit">{isFarmer ? 'Login as Farmer' : isAdmin ? 'Login as Admin' : 'Login as Buyer'}</button>
          {!isAdmin && <button className="btn-secondary w-full" type="button">Create new {isFarmer ? 'farmer' : 'buyer'} account</button>}
        </form>
      </Panel>
    </main>
  );
}

function SettingsPage() {
  const [activeRole, setActiveRole] = useState(() => localStorage.getItem('agriconnect-role') || 'farmer');
  const isFarmer = activeRole === 'farmer';
  const preferences = isFarmer
    ? ['Auto price recommendation', 'Weather alerts', 'Buyer request notifications', 'Voice crop upload']
    : ['Bulk order alerts', 'Wishlist price drops', 'Delivery GPS updates', 'Verified farmer only'];

  function switchRole(role) {
    setActiveRole(role);
    localStorage.setItem('agriconnect-role', role);
  }

  return (
    <main className="section space-y-6">
      <HeaderBlock
        title={isFarmer ? 'Farmer Settings' : 'Buyer Settings'}
        text={isFarmer
          ? 'Manage farmer account preferences, language, notifications, security, crop listing defaults, and buyer request alerts.'
          : 'Manage buyer account preferences, language, marketplace filters, sourcing alerts, payments, and delivery updates.'}
      />
      <div className="grid gap-3 sm:grid-cols-2">
        <button onClick={() => switchRole('farmer')} className={`rounded-2xl p-5 text-left transition ${isFarmer ? 'bg-leaf-700 text-white shadow-glow' : 'glass'}`}>
          <Leaf />
          <p className="mt-3 text-xl font-extrabold">Farmer settings</p>
          <p className={`mt-1 text-sm ${isFarmer ? 'text-white/80' : 'text-slate-600 dark:text-slate-300'}`}>Crop listings, AI guidance, weather, buyer requests, and sales analytics.</p>
        </button>
        <button onClick={() => switchRole('buyer')} className={`rounded-2xl p-5 text-left transition ${!isFarmer ? 'bg-leaf-700 text-white shadow-glow' : 'glass'}`}>
          <ShoppingCart />
          <p className="mt-3 text-xl font-extrabold">Buyer settings</p>
          <p className={`mt-1 text-sm ${!isFarmer ? 'text-white/80' : 'text-slate-600 dark:text-slate-300'}`}>Marketplace filters, sourcing alerts, payments, and delivery updates.</p>
        </button>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <Panel title={isFarmer ? 'Farmer profile' : 'Buyer profile'} icon={Settings}>
          <div className="grid gap-3 sm:grid-cols-2">
            <input className="input" placeholder={isFarmer ? 'Farm / farmer name' : 'Business / buyer name'} />
            <input className="input" placeholder="Email or phone number" />
            <select className="input">{languages.map((language) => <option key={language}>{language}</option>)}</select>
            <input className="input" placeholder="Default location" />
          </div>
          <button className="btn-primary mt-4">Save profile settings</button>
        </Panel>
        <Panel title="Security" icon={ShieldCheck}>
          <div className="space-y-3">
            <input className="input" type="password" placeholder="Current password" />
            <input className="input" type="password" placeholder="New password" />
            <label className="flex items-center justify-between rounded-xl bg-white/70 p-3 text-sm font-bold dark:bg-white/10">
              OTP verification
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-leaf-700" />
            </label>
            <button className="btn-secondary w-full">Update security</button>
          </div>
        </Panel>
      </div>

      <Panel title="Notification preferences" icon={Bell}>
        <div className="grid gap-3 md:grid-cols-4">
          {preferences.map((item) => (
            <label key={item} className="flex min-h-24 flex-col justify-between rounded-xl bg-white/70 p-4 font-bold dark:bg-white/10">
              <span>{item}</span>
              <input type="checkbox" defaultChecked className="h-5 w-5 accent-leaf-700" />
            </label>
          ))}
        </div>
      </Panel>
    </main>
  );
}

function Marketplace({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.marketplaceTitle} text={t.marketplaceText} />
      <SearchFilters t={t} />
      <CropGrid />
    </main>
  );
}

function ProductDetails() {
  const { id } = useParams();
  const crop = crops.find((item) => item.id === id) || crops[0];
  return (
    <main className="section grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <img src={crop.image} alt={crop.name} className="h-full min-h-[360px] w-full rounded-2xl object-cover shadow-glow" />
      <Panel title={crop.name} icon={Leaf}>
        <div className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <VerifiedFarmerBadge crop={crop} />
          <p className="text-2xl font-extrabold text-leaf-900 dark:text-white">₹{crop.price.toLocaleString('en-IN')} per quintal</p>
          <p>{crop.quantity} available from {crop.farmer} in {crop.location}.</p>
          <p>Quality grade {crop.grade}. Harvested on {crop.harvestDate}. Organic: {crop.organic ? 'Yes' : 'No'}.</p>
          <div className="rounded-xl border border-leaf-700/15 bg-leaf-50/80 p-4 dark:border-white/10 dark:bg-white/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="font-bold text-leaf-900 dark:text-white">Farmer trust score</p>
                <p className="text-sm text-slate-500 dark:text-slate-300">KYC, farm location, payment, and trade history checks</p>
              </div>
              <p className="text-2xl font-extrabold text-leaf-700 dark:text-leaf-100">{crop.verification.trustScore}/100</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {crop.verification.checks.map((check) => <span key={check} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white">{check}</span>)}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {['AI suggested fair price', 'Disease scan clear', 'GPS pickup enabled', 'Escrow payment ready'].map((item) => <div className="rounded-lg bg-leaf-50 p-3 font-semibold dark:bg-white/10" key={item}>{item}</div>)}
          </div>
          <div className="flex flex-wrap gap-3 pt-3">
            <button className="btn-primary"><ShoppingCart size={18} /> Add to cart</button>
            <button className="btn-secondary"><Phone size={18} /> Contact farmer</button>
            <Link to="/chat" className="btn-secondary"><MessageCircle size={18} /> Chat now</Link>
            <button className="btn-secondary"><CreditCard size={18} /> Pay with UPI/Stripe</button>
          </div>
        </div>
      </Panel>
      <div className="lg:col-span-2">
        <PriceTrendGraph compact defaultCrop={crop.id.includes('tomato') ? 'tomato' : crop.id.includes('turmeric') ? 'turmeric' : 'rice'} />
      </div>
      <div className="lg:col-span-2">
        <TraceabilityCard crop={crop} />
      </div>
    </main>
  );
}

function AIInsights({ t }) {
  const [aiQuery, setAiQuery] = useState('');
  const recommendationsAi = useMemo(() => crops.slice(0, 8), []);
  const supplierMatchesAi = useMemo(() => {
    const byFarmer = {};
    crops.forEach((c) => {
      const name = c.farmer || 'Unknown';
      if (!byFarmer[name]) byFarmer[name] = { name, trust: c.verification?.trustScore || 0, sample: c };
      else byFarmer[name].trust = Math.max(byFarmer[name].trust, c.verification?.trustScore || 0);
    });
    return Object.values(byFarmer).sort((a, b) => b.trust - a.trust).slice(0, 5);
  }, []);
  const fraudAlertsAi = useMemo(() => paymentHistory.filter((p) => p.status && p.status !== 'Released').slice(0, 5), []);
  const semanticSuggestionsAi = useMemo(() => {
    if (!aiQuery) return [];
    const q = aiQuery.toLowerCase();
    return crops.filter((c) => `${c.name} ${c.location} ${c.farmer}`.toLowerCase().includes(q)).slice(0, 6);
  }, [aiQuery]);
  const buyerInsightCards = [
    {
      title: 'AI Best Buy Recommendation',
      value: 'Organic Tomatoes',
      trend: 'Best mix of price, freshness, verified farmer score, and delivery distance.',
      icon: ShoppingCart
    },
    {
      title: 'Price Fairness Score',
      value: 'Fair: 91/100',
      trend: 'Listed price is 4% below predicted local market average.',
      icon: BadgeIndianRupee
    },
    {
      title: 'Bulk Order Matching',
      value: '3 farmer match',
      trend: 'Can fulfill 5 tons near Bengaluru within 24 hours.',
      icon: Search
    },
    {
      title: 'Quality Risk Score',
      value: 'Low risk',
      trend: 'A grade, verified farmer, recent harvest, strong review history.',
      icon: ShieldCheck
    },
    {
      title: 'AI Negotiation Assistant',
      value: 'Offer Rs 1,840/qtl',
      trend: 'Recommended counter range: Rs 1,840 - Rs 1,870 per quintal.',
      icon: MessageCircle
    }
  ];

  return (
    <main className="section space-y-6">
      <HeaderBlock title="Buyer AI Insights" text="AI tools for smarter sourcing, fair pricing, bulk procurement, quality risk checks, and buyer-farmer negotiation." />
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">{buyerInsightCards.map((card) => <MiniAi key={card.title} {...card} />)}</div>

      {/* AI panels moved from Buyer Dashboard */}
      <div className="grid gap-4 md:grid-cols-4 mt-4">
        <section className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">Price Predictor</p>
              <p className="mt-2 text-base font-semibold">Top picks (next 7 days)</p>
            </div>
            <BadgeIndianRupee className="text-leaf-700" />
          </div>
          <div className="mt-3 space-y-2">
            {recommendationsAi.slice(0,3).map((c) => (
              <div key={c.id} className="flex items-center justify-between">
                <div className="text-sm">
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{c.location}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold">Rs {(Math.round(c.price * (1 + (Math.random() - 0.5) * 0.1))).toLocaleString('en-IN')}</p>
                  <p className="text-xs text-slate-500">±5%</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">Semantic Search</p>
              <p className="mt-2 text-base font-semibold">Natural language suggestions</p>
            </div>
            <Search />
          </div>
          <div className="mt-3">
            <input value={aiQuery} onChange={(e) => setAiQuery(e.target.value)} placeholder="Try: organic tomatoes under 2k" className="input w-full" />
            <div className="mt-2 space-y-2">
              {semanticSuggestionsAi.map((s) => (
                <Link key={s.id} to={`/product/${s.id}`} className="block rounded-lg px-3 py-2 hover:bg-leaf-50">{s.name} · {s.location}</Link>
              ))}
            </div>
          </div>
        </section>

        <section className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">Supplier Match</p>
              <p className="mt-2 text-base font-semibold">Trusted sellers</p>
            </div>
            <ShieldCheck />
          </div>
          <div className="mt-3 space-y-2">
            {supplierMatchesAi.map((s) => (
              <div key={s.name} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{s.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">Sample: {s.sample.name}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold">{s.trust}%</p>
                  <p className="text-xs text-slate-500">Trust score</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="glass rounded-2xl p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-500 dark:text-slate-300">Fraud / Payment Risk</p>
              <p className="mt-2 text-base font-semibold">Recent alerts</p>
            </div>
            <AlertTriangle className="text-harvest" />
          </div>
          <div className="mt-3 space-y-2">
            {fraudAlertsAi.length === 0 && <p className="text-sm text-slate-500">No recent alerts</p>}
            {fraudAlertsAi.map((p) => (
              <div key={p.id} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{p.id}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{p.method} · {p.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold">{p.amount}</p>
                  <p className="text-xs text-harvest">{p.status}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
        <Panel title="AI best buy recommendation" icon={ShoppingCart}>
          <div className="grid gap-4 md:grid-cols-[180px_1fr]">
            <img src={crops[1].image} alt={crops[1].name} className="h-40 w-full rounded-xl object-cover" />
            <div>
              <p className="text-2xl font-extrabold text-leaf-900 dark:text-white">{crops[1].name}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Recommended because it has strong freshness, verified farmer status, low delivery distance, and high demand turnover.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {[
                  ['Match score', '94/100'],
                  ['Freshness', 'Excellent'],
                  ['Distance', '58 km']
                ].map(([label, value]) => <div className="rounded-xl bg-white/70 p-3 dark:bg-white/10" key={label}><p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{label}</p><p className="mt-1 font-bold">{value}</p></div>)}
              </div>
            </div>
          </div>
        </Panel>
        <Panel title="Price fairness score" icon={BadgeIndianRupee}>
          <div className="rounded-xl bg-white/70 p-5 dark:bg-white/10">
            <div className="flex items-end justify-between gap-3">
              <div>
                <p className="text-sm font-bold text-slate-500 dark:text-slate-300">Organic Tomatoes</p>
                <p className="text-4xl font-extrabold text-leaf-900 dark:text-white">91</p>
              </div>
              <span className="rounded-full bg-leaf-100 px-3 py-1 text-sm font-bold text-leaf-900 dark:bg-white/10 dark:text-white">Fair price</span>
            </div>
            <div className="mt-4 h-3 rounded-full bg-leaf-100 dark:bg-white/10">
              <div className="h-full w-[91%] rounded-full bg-leaf-700" />
            </div>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">Listed at Rs 1,850/qtl. AI fair range is Rs 1,820 - Rs 1,910/qtl.</p>
          </div>
        </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel title="Bulk order matching" icon={Search}>
          <div className="space-y-3">
            <input className="input" placeholder="Required crop: Tomato" />
            <input className="input" placeholder="Quantity: 5 tons" />
            <input className="input" placeholder="Delivery location: Bengaluru" />
            <button className="btn-primary w-full">Find farmer matches</button>
            <div className="rounded-xl bg-leaf-50 p-3 text-sm font-semibold text-leaf-900 dark:bg-white/10 dark:text-white">Best match: 3 verified farmers can fulfill within 24 hours.</div>
          </div>
        </Panel>
        <Panel title="Quality risk score" icon={ShieldCheck}>
          <div className="space-y-3">
            {[
              ['Farmer trust', '91/100'],
              ['Harvest age', '2 days'],
              ['Grade', 'A'],
              ['Risk level', 'Low']
            ].map(([label, value]) => <div className="flex items-center justify-between rounded-xl bg-white/70 p-3 dark:bg-white/10" key={label}><span className="text-sm font-semibold">{label}</span><span className="font-extrabold text-leaf-700 dark:text-leaf-100">{value}</span></div>)}
          </div>
        </Panel>
        <Panel title="AI negotiation assistant" icon={MessageCircle}>
          <div className="space-y-3">
            <div className="rounded-xl bg-white/70 p-4 dark:bg-white/10">
              <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Suggested offer</p>
              <p className="mt-1 text-2xl font-extrabold text-leaf-900 dark:text-white">Rs 1,840/qtl</p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">AI suggests opening slightly below list price while staying inside the fair range.</p>
            </div>
            <button className="btn-primary w-full">Send suggested offer</button>
            <button className="btn-secondary w-full">Open farmer chat</button>
          </div>
        </Panel>
      </div>
    </main>
  );
}

function HistoryPage({ type }) {
  const isPayment = type === 'payment';
  const rows = isPayment ? paymentHistory : orderHistory;
  return (
    <main className="section space-y-6">
      <HeaderBlock
        title={isPayment ? 'Payment History' : 'Order History'}
        text={isPayment ? 'Review payment status, escrow movement, settlement method, and transaction amounts.' : 'Review past and active crop orders with quantities, parties, delivery status, and order value.'}
      />
      <Panel title={isPayment ? 'Recent payments' : 'Recent orders'} icon={isPayment ? CreditCard : ShoppingCart}>
        <div className="overflow-hidden rounded-xl border border-leaf-700/10 dark:border-white/10">
          {rows.map((row) => (
            <div key={row.id} className="grid gap-3 border-b border-leaf-700/10 bg-white/60 p-4 text-sm last:border-b-0 dark:border-white/10 dark:bg-white/10 md:grid-cols-[1fr_1fr_auto]">
              <div>
                <p className="font-extrabold text-leaf-900 dark:text-white">{isPayment ? row.id : row.crop}</p>
                <p className="text-xs text-slate-500 dark:text-slate-300">{isPayment ? row.orderId : `${row.id} · ${row.quantity}`}</p>
              </div>
              <div>
                <p className="font-semibold">{isPayment ? row.method : row.party}</p>
                <p className="text-xs text-slate-500 dark:text-slate-300">{row.date}</p>
              </div>
              <div className="text-left md:text-right">
                <p className="font-extrabold">{row.amount}</p>
                <span className="inline-flex rounded-full bg-leaf-100 px-2 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white">{row.status}</span>
              </div>
            </div>
          ))}
        </div>
      </Panel>
    </main>
  );
}

function Contact({ t }) {
  const [form, setForm] = useState({ name: '', contact: '', role: 'Farmer', category: 'General inquiry', language: 'English', urgency: 'Normal', message: '' });
  const [status, setStatus] = useState({ type: '', text: '' });

  async function handleSubmit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.contact.trim() || !form.message.trim()) {
      setStatus({ type: 'error', text: 'Please fill in your name, contact details, and message.' });
      return;
    }

    setStatus({ type: 'loading', text: 'Submitting your inquiry...' });
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      setForm({ name: '', contact: '', role: 'Farmer', category: 'General inquiry', language: 'English', urgency: 'Normal', message: '' });
      setStatus({ type: 'success', text: 'Inquiry submitted. The AgriConnect team will contact you shortly.' });
    } catch {
      setStatus({ type: 'success', text: 'Inquiry captured locally. Please keep the dev server running for API storage.' });
    }
  }

  return (
    <main className="section space-y-6">
      <div className="grid gap-6 lg:grid-cols-2">
      <div className="space-y-5">
        <HeaderBlock title={t.contactTitle} text={t.contactText} />
        <div className="grid gap-3">{contacts.map((c) => <InfoCard key={c.label} title={c.label} text={c.value} icon={c.icon} />)}</div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[
            ['Farmer onboarding', 'KYC, crop listing, price guidance'],
            ['Buyer procurement', 'Bulk orders, verified lots, invoices'],
            ['Delivery support', 'GPS tracking, pickup, delay alerts'],
            ['Payments', 'UPI, Stripe, escrow, settlement']
          ].map(([title, text]) => (
            <div key={title} className="glass rounded-2xl p-4">
              <p className="font-bold text-leaf-900 dark:text-white">{title}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{text}</p>
            </div>
          ))}
        </div>
      </div>
      <Panel title="Send a message" icon={Phone}>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input className="input" placeholder="Name" value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          <input className="input" placeholder="Phone or email" value={form.contact} onChange={(event) => setForm({ ...form, contact: event.target.value })} />
          <div className="grid gap-3 sm:grid-cols-2">
            <select className="input" value={form.role} onChange={(event) => setForm({ ...form, role: event.target.value })}>
              <option>Farmer</option>
              <option>Buyer</option>
              <option>Delivery partner</option>
              <option>Admin / Institution</option>
            </select>
            <select className="input" value={form.category} onChange={(event) => setForm({ ...form, category: event.target.value })}>
              <option>General inquiry</option>
              <option>Crop listing support</option>
              <option>Bulk buying</option>
              <option>Payment issue</option>
              <option>Delivery tracking</option>
              <option>Partnership</option>
            </select>
            <select className="input" value={form.language} onChange={(event) => setForm({ ...form, language: event.target.value })}>
              {languages.map((language) => <option key={language}>{language}</option>)}
            </select>
            <select className="input" value={form.urgency} onChange={(event) => setForm({ ...form, urgency: event.target.value })}>
              <option>Normal</option>
              <option>Urgent</option>
              <option>Critical order issue</option>
            </select>
          </div>
          <textarea className="input min-h-32" placeholder="How can we help?" value={form.message} onChange={(event) => setForm({ ...form, message: event.target.value })} />
          {status.text && (
            <div className={`rounded-lg px-3 py-2 text-sm font-semibold ${status.type === 'error' ? 'bg-red-50 text-red-700 dark:bg-red-500/15 dark:text-red-100' : 'bg-leaf-50 text-leaf-700 dark:bg-white/10 dark:text-leaf-100'}`}>
              {status.type === 'success' && <CheckCircle2 className="mr-2 inline" size={16} />}
              {status.text}
            </div>
          )}
          <button className="btn-primary w-full" disabled={status.type === 'loading'}>
            {status.type === 'loading' ? 'Submitting...' : 'Submit inquiry'}
          </button>
        </form>
      </Panel>
      </div>
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Support hours" icon={Bell}>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              ['Trade desk', '8 AM - 8 PM'],
              ['Delivery desk', '24/7 active orders'],
              ['Language support', 'English, Hindi, Kannada, Telugu']
            ].map(([label, value]) => <div className="rounded-xl bg-white/70 p-4 dark:bg-white/10" key={label}><p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{label}</p><p className="mt-1 font-extrabold">{value}</p></div>)}
          </div>
        </Panel>
        <Panel title="Frequently asked" icon={MessageCircle}>
          <div className="space-y-3">
            {[
              ['How fast do you respond?', 'Urgent order and delivery requests are prioritized first.'],
              ['Can farmers get listing help?', 'Yes, support can help with crop photos, grade, price, and location.'],
              ['Can buyers request bulk sourcing?', 'Yes, buyers can share quantity, location, and quality needs.']
            ].map(([q, a]) => <div className="rounded-xl bg-white/70 p-3 dark:bg-white/10" key={q}><p className="font-bold">{q}</p><p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{a}</p></div>)}
          </div>
        </Panel>
      </div>
    </main>
  );
}

function AdminDashboard({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.adminTitle} text={t.adminText} />
      <div className="grid gap-4 md:grid-cols-4">{adminStats.map((s) => <Metric key={s.label} {...s} />)}</div>
      <div className="grid gap-5 lg:grid-cols-[1.2fr_0.8fr]">
        <AdminTrendsPanel />
        <Panel title="Fraud detection alerts" icon={ShieldCheck}>
          {['Unusual bulk order velocity from new buyer', 'Duplicate listing image detected', 'Payment mismatch awaiting review'].map((alert) => <div className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 dark:bg-red-500/15 dark:text-red-100" key={alert}>{alert}</div>)}
        </Panel>
      </div>
      <Panel title="Management queues" icon={UserRound}>
        <div className="grid gap-4 xl:grid-cols-4">
          {adminQueues.map((queue) => <AdminQueueCard key={queue.title} queue={queue} />)}
        </div>
      </Panel>
    </main>
  );
}

function AdminTrendsPanel() {
  return (
    <Panel title="Platform trends" icon={BarIcon}>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {adminTrendCards.map((trend) => {
          const Icon = trend.icon;
          return (
            <div key={trend.label} className="rounded-xl bg-white/70 p-3 dark:bg-white/10">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{trend.label}</p>
                <Icon size={16} className="text-leaf-700 dark:text-leaf-100" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-leaf-900 dark:text-white">{trend.value}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-300">{trend.detail}</p>
            </div>
          );
        })}
      </div>
      <div className="mt-5 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={adminTrendData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="week" />
            <YAxis />
            <Tooltip />
            <Line dataKey="users" name="New users" stroke="#1b6d35" strokeWidth={3} />
            <Line dataKey="listings" name="Listings" stroke="#f0b429" strokeWidth={3} />
            <Line dataKey="orders" name="Orders" stroke="#8a5a2b" strokeWidth={3} />
            <Line dataKey="disputes" name="Disputes" stroke="#dc2626" strokeWidth={2} strokeDasharray="6 4" />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        {[
          ['Fastest growing crop', 'Tomatoes +24%'],
          ['Top buyer region', 'Bengaluru urban'],
          ['Risk signal', 'Duplicate listing images down 31%']
        ].map(([label, value]) => (
          <div key={label} className="rounded-xl bg-leaf-50 p-3 dark:bg-white/10">
            <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{label}</p>
            <p className="mt-1 font-extrabold text-leaf-900 dark:text-white">{value}</p>
          </div>
        ))}
      </div>
    </Panel>
  );
}

function ListingsModeration({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title="Listings Moderation" text="Review and moderate new crop listings before they go live." />
      <Panel title="Moderation queue" icon={Leaf}>
        <p className="text-sm text-slate-600 dark:text-slate-300">This is a placeholder moderation queue. Integrate with `Crop` moderation API to approve/reject listings.</p>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {crops.slice(0,6).map((c) => (
            <article key={c.id} className="rounded-xl border border-leaf-700/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/10">
              <div className="flex items-start gap-3">
                <img src={c.image} alt="" className="h-20 w-28 rounded-md object-cover" />
                <div className="flex-1">
                  <p className="font-bold">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.farmer} · {c.location}</p>
                  <div className="mt-3 flex gap-2">
                    <button className="btn-primary">Approve</button>
                    <button className="btn-secondary">Reject</button>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Panel>
    </main>
  );
}

function AdminFraudAlerts({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title="Fraud & Risk Alerts" text="Monitor flagged payments, suspicious behavior, and take action." />
      <Panel title="Recent alerts" icon={ShieldCheck}>
        {paymentHistory.filter((p) => p.status && p.status !== 'Released').map((p) => (
          <div key={p.id} className="mb-3 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 dark:bg-red-500/15 dark:text-red-100">{p.id} — {p.amount} — {p.status}</div>
        ))}
      </Panel>
    </main>
  );
}

function AdminSupport({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title="Support & Communications" text="Inbox for buyer and farmer inquiries; assign to agents." />
      <Panel title="Contact inquiries" icon={MessageCircle}>
        <p className="text-sm text-slate-600 dark:text-slate-300">Placeholder: integrate with `ContactInquiry` model to list and assign tickets.</p>
      </Panel>
    </main>
  );
}

function MarketTrends({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title="Regional Market Trends" text="Per-crop regional pricing heatmaps and demand spikes." />
      <Panel title="Price heatmap" icon={BadgeIndianRupee}>
        <p className="text-sm text-slate-600 dark:text-slate-300">Placeholder map/heatmap — integrate with historical price data and map visualization.</p>
      </Panel>
    </main>
  );
}

function AdminQueueCard({ queue }) {
  const Icon = queue.icon;
  return (
    <article className="rounded-2xl border border-leaf-700/10 bg-white/70 p-4 dark:border-white/10 dark:bg-white/10">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-300">{queue.title}</p>
          <p className="mt-1 text-3xl font-extrabold text-leaf-900 dark:text-white">{queue.count}</p>
        </div>
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-leaf-100 text-leaf-700 dark:bg-white/10 dark:text-leaf-100">
          <Icon size={22} />
        </span>
      </div>
      <p className="mt-3 rounded-lg bg-harvest/25 px-3 py-2 text-xs font-extrabold text-leaf-900 dark:text-harvest">{queue.urgency}</p>
      <div className="mt-3 space-y-2">
        {queue.items.map((item) => (
          <div key={item} className="flex gap-2 text-sm text-slate-600 dark:text-slate-300">
            <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-leaf-700 dark:text-leaf-100" />
            <span>{item}</span>
          </div>
        ))}
      </div>
      <button className="btn-secondary mt-4 w-full">{queue.action}</button>
    </article>
  );
}

function OrderTracking({ t }) {
  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.ordersTitle} text={t.ordersText} />
      <div className="grid gap-4 lg:grid-cols-3">{orders.map((order) => <OrderCard key={order.id} order={order} />)}</div>
      <TraceabilityCard crop={crops[1]} order={orders[0]} />
      <GpsTrackingCard shipment={gpsShipment} />
      <Panel title="Delivery timeline" icon={TruckIcon}>
        <div className="grid gap-3 md:grid-cols-5">{deliverySteps.map(([title, text]) => <div className="rounded-xl bg-white/70 p-4 dark:bg-white/10" key={title}><CheckCircle2 className="text-leaf-700 dark:text-leaf-100" /><p className="mt-2 font-bold">{title}</p><p className="text-xs text-slate-500 dark:text-slate-300">{text}</p></div>)}</div>
      </Panel>
    </main>
  );
}

function SearchFilters({ t }) {
  return (
    <Panel title={t.smartSearch} icon={Search}>
      <div className="grid gap-3 md:grid-cols-6">
        <input className="input md:col-span-2" placeholder="Search crop, farmer, location" />
        <select className="input"><option>Crop type</option><option>Rice</option><option>Tomato</option></select>
        <select className="input"><option>Price range</option><option>Under ₹2,000</option><option>₹2,000-₹5,000</option></select>
        <select className="input"><option>Organic</option><option>Organic only</option><option>Non-organic</option></select>
        <select className="input"><option>Quantity</option><option>Bulk</option><option>Retail</option></select>
      </div>
    </Panel>
  );
}

function TraceabilityCard({ crop, order }) {
  const trace = crop.traceability;
  const traceRows = [
    ['Trace ID', trace.traceId],
    ['Farmer origin', trace.origin],
    ['Buyer destination', order?.buyer || trace.destination],
    ['Harvest batch', trace.harvestBatch],
    ['Harvest date', crop.harvestDate],
    ['Packed on', trace.packedOn],
    ['Route', trace.route],
    ['Quality grade', crop.grade]
  ];

  return (
    <Panel title="Farm-to-buyer traceability QR" icon={QrCode}>
      <div className="grid gap-5 lg:grid-cols-[260px_1fr]">
        <div className="rounded-2xl bg-white p-4 text-slate-950 shadow-inner dark:bg-slate-100">
          <FakeQr payload={trace.qrPayload} />
          <p className="mt-3 text-center text-xs font-extrabold tracking-wide">{trace.traceId}</p>
          <p className="text-center text-[11px] font-semibold text-slate-500">Scan to view source, batch, route, and quality proof</p>
        </div>
        <div>
          <div className="mb-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white"><ShieldCheck size={14} /> Farmer verified</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white"><Leaf size={14} /> Batch locked</span>
            <span className="inline-flex items-center gap-1 rounded-full bg-leaf-100 px-3 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white"><CheckCircle2 size={14} /> Buyer visible</span>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            {traceRows.map(([label, value]) => (
              <div key={label} className="rounded-xl border border-leaf-700/10 bg-white/70 p-3 dark:border-white/10 dark:bg-white/10">
                <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{label}</p>
                <p className="mt-1 text-sm font-semibold text-leaf-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function FakeQr({ payload }) {
  const cells = Array.from({ length: 121 }, (_, index) => {
    const code = payload.charCodeAt(index % payload.length);
    const row = Math.floor(index / 11);
    const col = index % 11;
    const finder = (row < 3 && col < 3) || (row < 3 && col > 7) || (row > 7 && col < 3);
    return finder || ((code + row * 7 + col * 11) % 5 < 2);
  });

  return (
    <div className="grid aspect-square grid-cols-11 gap-1 rounded-xl border-4 border-slate-950 bg-white p-3">
      {cells.map((filled, index) => <span key={index} className={filled ? 'rounded-sm bg-slate-950' : 'rounded-sm bg-white'} />)}
    </div>
  );
}

function GpsTrackingCard({ shipment }) {
  return (
    <Panel title="Live GPS goods tracking" icon={MapPin}>
      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl border border-leaf-700/10 bg-[#dfeeda] p-5 dark:border-white/10 dark:bg-leaf-900/40">
          <div className="absolute inset-0 opacity-45 [background-image:linear-gradient(90deg,rgba(27,109,53,.18)_1px,transparent_1px),linear-gradient(rgba(27,109,53,.18)_1px,transparent_1px)] [background-size:34px_34px]" />
          <div className="absolute left-[10%] top-[22%] h-28 w-52 rounded-full border-8 border-white/70" />
          <div className="absolute bottom-[12%] right-[8%] h-36 w-64 rounded-full border-8 border-white/70" />
          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 700 380" preserveAspectRatio="none">
            <path d="M70 290 C170 210, 240 300, 330 190 S510 120, 630 80" fill="none" stroke="#8a5a2b" strokeWidth="14" strokeLinecap="round" opacity="0.35" />
            <path d="M70 290 C170 210, 240 300, 330 190 S510 120, 630 80" fill="none" stroke="#1b6d35" strokeWidth="6" strokeLinecap="round" strokeDasharray="16 14" />
          </svg>
          <MapMarker className="left-[8%] top-[71%]" label="Pickup" tone="bg-harvest text-leaf-900" />
          <MapMarker className="left-[45%] top-[45%]" label="Live" tone="bg-leaf-700 text-white animate-pulse" />
          <MapMarker className="right-[8%] top-[16%]" label="Drop" tone="bg-white text-leaf-900" />
          <div className="absolute bottom-5 left-5 right-5 rounded-xl bg-white/85 p-4 backdrop-blur dark:bg-leaf-900/85">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{shipment.shipmentId}</p>
                <p className="text-lg font-extrabold text-leaf-900 dark:text-white">{shipment.current.label}</p>
              </div>
              <div className="text-sm font-bold text-leaf-700 dark:text-leaf-100">ETA {shipment.eta}</div>
            </div>
            <div className="mt-3 h-2 rounded-full bg-leaf-100 dark:bg-white/10">
              <div className="h-full rounded-full bg-leaf-700" style={{ width: `${shipment.progress}%` }} />
            </div>
          </div>
        </div>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              ['Status', shipment.status],
              ['Vehicle', shipment.vehicle],
              ['Driver', shipment.driver],
              ['Updated', shipment.lastUpdated]
            ].map(([label, value]) => (
              <div key={label} className="rounded-xl bg-white/70 p-3 dark:bg-white/10">
                <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{label}</p>
                <p className="mt-1 text-sm font-extrabold text-leaf-900 dark:text-white">{value}</p>
              </div>
            ))}
          </div>
          <div className="rounded-xl bg-white/70 p-4 dark:bg-white/10">
            <p className="text-sm font-bold text-leaf-900 dark:text-white">GPS coordinates</p>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">Current: {shipment.current.lat}, {shipment.current.lng}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Pickup: {shipment.pickup.lat}, {shipment.pickup.lng}</p>
            <p className="text-sm text-slate-600 dark:text-slate-300">Drop: {shipment.drop.lat}, {shipment.drop.lng}</p>
          </div>
          <div className="space-y-2">
            {shipment.checkpoints.map((point) => (
              <div key={point.label} className="flex items-center gap-3 rounded-xl bg-white/70 p-3 dark:bg-white/10">
                <span className={`h-3 w-3 rounded-full ${point.status === 'completed' ? 'bg-leaf-700' : point.status === 'live' ? 'bg-harvest' : 'bg-slate-300'}`} />
                <div className="flex-1">
                  <p className="text-sm font-bold">{point.label}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-300">{point.time}</p>
                </div>
                <span className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">{point.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}

function MapMarker({ className, label, tone }) {
  return (
    <div className={`absolute z-10 -translate-x-1/2 -translate-y-1/2 ${className}`}>
      <div className={`rounded-full px-3 py-1 text-xs font-extrabold shadow-lg ${tone}`}>{label}</div>
      <div className="mx-auto mt-1 h-4 w-4 rotate-45 rounded-br-full bg-current text-leaf-700" />
    </div>
  );
}

function PriceTrendGraph({ defaultCrop = 'rice', compact = false }) {
  const [cropKey, setCropKey] = useState(defaultCrop);
  const [windowKey, setWindowKey] = useState('30D');
  const trend = priceTrendData[cropKey];
  const data = trend.windows[windowKey];
  const latest = data[data.length - 1];
  const first = data[0];
  const change = Math.round(((latest.ai - first.market) / first.market) * 100);
  const cropOptions = Object.entries(priceTrendData);

  return (
    <Panel title="AI crop price trend graph" icon={Bot}>
      <div className="mb-4 grid gap-3 lg:grid-cols-[1fr_auto_auto]">
        <div>
          <p className="text-sm font-semibold text-slate-500 dark:text-slate-300">Predicted best selling price</p>
          <p className="text-2xl font-extrabold text-leaf-900 dark:text-white">Rs {latest.ai.toLocaleString('en-IN')} / {trend.unit}</p>
          <p className="text-sm text-leaf-700 dark:text-leaf-100">{change}% AI upside signal, {trend.confidence}% confidence</p>
        </div>
        <select value={cropKey} onChange={(event) => setCropKey(event.target.value)} className="input min-w-48">
          {cropOptions.map(([key, item]) => <option key={key} value={key}>{item.label}</option>)}
        </select>
        <div className="grid grid-cols-3 gap-2">
          {['7D', '30D', '90D'].map((item) => (
            <button
              key={item}
              onClick={() => setWindowKey(item)}
              className={`rounded-lg px-3 py-2 text-sm font-bold transition ${windowKey === item ? 'bg-leaf-700 text-white' : 'bg-white/70 text-leaf-900 hover:bg-leaf-50 dark:bg-white/10 dark:text-white dark:hover:bg-white/15'}`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className={compact ? 'h-72' : 'h-80'}>
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 16, bottom: 0, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis yAxisId="price" />
            <YAxis yAxisId="demand" orientation="right" domain={[0, 100]} />
            <Tooltip formatter={(value, name) => [name === 'demand' ? `${value}%` : `Rs ${Number(value).toLocaleString('en-IN')}`, name === 'ai' ? 'AI predicted price' : name === 'market' ? 'Market price' : 'Demand score']} />
            <Line yAxisId="price" type="monotone" dataKey="market" stroke="#8a5a2b" strokeWidth={3} dot={{ r: 4 }} />
            <Line yAxisId="price" type="monotone" dataKey="ai" stroke="#31a354" strokeWidth={3} dot={{ r: 4 }} />
            <Line yAxisId="demand" type="monotone" dataKey="demand" stroke="#f0b429" strokeWidth={2} strokeDasharray="6 4" dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <div className="rounded-lg bg-white/70 p-3 dark:bg-white/10">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">AI advice</p>
          <p className="text-sm font-semibold">Hold or negotiate above current market when demand score is rising.</p>
        </div>
        <div className="rounded-lg bg-white/70 p-3 dark:bg-white/10">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Market price</p>
          <p className="text-sm font-semibold">Rs {latest.market.toLocaleString('en-IN')} / {trend.unit}</p>
        </div>
        <div className="rounded-lg bg-white/70 p-3 dark:bg-white/10">
          <p className="text-xs font-bold uppercase text-slate-500 dark:text-slate-300">Demand score</p>
          <p className="text-sm font-semibold">{latest.demand}/100 buyer activity signal</p>
        </div>
      </div>
    </Panel>
  );
}

function CropGrid({ limit }) {
  const shown = limit ? crops.slice(0, limit) : crops;
  return <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{shown.map((crop) => <CropCard crop={crop} key={crop.id} />)}</div>;
}

function CropCard({ crop }) {
  return (
    <motion.article whileHover={{ y: -4 }} className="glass overflow-hidden rounded-2xl">
      <div className="relative">
        <img className="h-44 w-full object-cover" src={crop.image} alt={crop.name} />
        <div className="absolute left-3 top-3">
          <VerifiedFarmerBadge crop={crop} compact />
        </div>
      </div>
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-leaf-100 px-2 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white">{crop.status}</span>
          <span className="flex items-center gap-1 text-xs font-bold text-harvest"><Star size={14} fill="currentColor" /> {crop.rating}</span>
        </div>
        <h3 className="font-bold text-leaf-900 dark:text-white">{crop.name}</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{crop.location}</p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div><p className="text-lg font-extrabold">₹{crop.price.toLocaleString('en-IN')}</p><p className="text-xs text-slate-500 dark:text-slate-300">{crop.quantity}</p></div>
          <Link to={`/product/${crop.id}`} className="btn-primary !px-3 !py-2">View</Link>
        </div>
      </div>
    </motion.article>
  );
}

function VerifiedFarmerBadge({ crop, compact = false }) {
  const verified = crop.verifiedFarmer;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-extrabold shadow-sm ${verified ? 'border-leaf-700/20 bg-leaf-700 text-white' : 'border-harvest/40 bg-harvest text-leaf-900'} ${compact ? 'backdrop-blur' : ''}`}>
      <ShieldCheck size={compact ? 14 : 16} />
      {compact ? (verified ? 'Verified' : 'Pending') : crop.verification.badge}
    </span>
  );
}

function ChartPanel({ title, type }) {
  const chart = type === 'bar'
    ? <BarChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Bar dataKey="revenue" fill="#31a354" radius={[6, 6, 0, 0]} /></BarChart>
    : type === 'line'
      ? <LineChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Line dataKey="demand" stroke="#f0b429" strokeWidth={3} /></LineChart>
      : <AreaChart data={chartData}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip /><Area dataKey="revenue" fill="#31a35455" stroke="#1b6d35" strokeWidth={3} /></AreaChart>;
  return <Panel title={title} icon={BarIcon}><div className="h-72"><ResponsiveContainer width="100%" height="100%">{chart}</ResponsiveContainer></div></Panel>;
}

function InfoCard({ title, text, icon: Icon }) {
  return <div className="glass rounded-2xl p-5"><Icon className="text-leaf-700 dark:text-leaf-100" /><h3 className="mt-4 font-bold">{title}</h3><p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{text}</p></div>;
}

function Metric({ label, value, icon: Icon = Leaf }) {
  return <div className="glass rounded-2xl p-5"><div className="flex items-center justify-between"><p className="text-sm text-slate-500 dark:text-slate-300">{label}</p><Icon size={18} className="text-leaf-700 dark:text-leaf-100" /></div><p className="mt-2 text-2xl font-extrabold">{value}</p></div>;
}

function MiniAi({ title, value, trend, icon: Icon }) {
  return <div className="glass rounded-2xl p-5"><Icon className="text-leaf-700 dark:text-leaf-100" /><p className="mt-3 text-sm font-semibold text-slate-500 dark:text-slate-300">{title}</p><p className="text-xl font-extrabold">{value}</p><p className="text-sm text-leaf-700 dark:text-leaf-100">{trend}</p></div>;
}

function Panel({ title, icon: Icon, children }) {
  return <section className="glass rounded-2xl p-5"><div className="mb-4 flex items-center gap-2"><Icon className="text-leaf-700 dark:text-leaf-100" /><h2 className="text-lg font-bold">{title}</h2></div>{children}</section>;
}

function HeaderBlock({ title, text }) {
  return <div><h1 className="page-title">{title}</h1><p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">{text}</p></div>;
}

function OrderCard({ order }) {
  return <div className="glass rounded-2xl p-5"><p className="text-sm font-bold text-leaf-700 dark:text-leaf-100">{order.id}</p><h3 className="mt-2 font-extrabold">{order.crop}</h3><p className="text-sm text-slate-500 dark:text-slate-300">{order.buyer}</p><p className="mt-4 text-sm">Status: <b>{order.status}</b></p><p className="text-sm">ETA: <b>{order.eta}</b></p><p className="mt-3 text-xl font-extrabold">{order.amount}</p></div>;
}

function Footer() {
  return <footer className="mt-10 border-t border-leaf-900/10 bg-white/60 dark:border-white/10 dark:bg-leaf-900/60"><div className="section flex flex-col justify-between gap-4 py-6 md:flex-row"><p className="font-bold">AgriConnect</p><p className="text-sm text-slate-500 dark:text-slate-300">Social: LinkedIn · X · Instagram · YouTube</p></div></footer>;
}

function SparkIcon(props) { return <Bot {...props} />; }
function TruckIcon(props) { return <ShoppingCart {...props} />; }
function BarIcon(props) { return <Bot {...props} />; }

export default Shell;
