import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, CreditCard, Heart, MessageCircle, Phone, Search, ShoppingCart, Star } from 'lucide-react';
import { chatThreads, crops, orderHistory, paymentHistory } from '../data/mockData';

function HeaderBlock({ title, text }) {
  return <div><h1 className="page-title">{title}</h1><p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">{text}</p></div>;
}

function Panel({ title, icon: Icon, children }) {
  return <section className="glass rounded-2xl p-5"><div className="mb-4 flex items-center gap-2"><Icon className="text-leaf-700 dark:text-leaf-100" /><h2 className="text-lg font-bold">{title}</h2></div>{children}</section>;
}

function SearchFilters({ t }) {
  return (
    <Panel title={t.smartSearch} icon={Search}>
      <div className="grid gap-3 md:grid-cols-6">
        <input className="input md:col-span-2" placeholder="Search crop, farmer, location" />
        <select className="input"><option>Crop type</option><option>Rice</option><option>Tomato</option></select>
        <select className="input"><option>Price range</option><option>Under Rs 2,000</option><option>Rs 2,000-Rs 5,000</option></select>
        <select className="input"><option>Organic</option><option>Organic only</option><option>Non-organic</option></select>
        <select className="input"><option>Quantity</option><option>Bulk</option><option>Retail</option></select>
      </div>
    </Panel>
  );
}

function CropCard({ crop }) {
  return (
    <article className="glass overflow-hidden rounded-2xl transition hover:-translate-y-1">
      <img className="h-44 w-full object-cover" src={crop.image} alt={crop.name} />
      <div className="p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="rounded-full bg-leaf-100 px-2 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white">{crop.status}</span>
          <span className="flex items-center gap-1 text-xs font-bold text-harvest"><Star size={14} fill="currentColor" /> {crop.rating}</span>
        </div>
        <h3 className="font-bold text-leaf-900 dark:text-white">{crop.name}</h3>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-300">{crop.location}</p>
        <div className="mt-3 flex items-end justify-between gap-2">
          <div><p className="text-lg font-extrabold">Rs {crop.price.toLocaleString('en-IN')}</p><p className="text-xs text-slate-500 dark:text-slate-300">{crop.quantity}</p></div>
          <Link to={`/product/${crop.id}`} className="btn-primary !px-3 !py-2">View</Link>
        </div>
      </div>
    </article>
  );
}

function CropGrid() {
  return <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">{crops.map((crop) => <CropCard crop={crop} key={crop.id} />)}</div>;
}

function HistoryTable({ rows, type }) {
  return (
    <div className="overflow-hidden rounded-xl border border-leaf-700/10 dark:border-white/10">
      {rows.map((row) => (
        <div key={row.id} className="grid gap-3 border-b border-leaf-700/10 bg-white/60 p-3 text-sm last:border-b-0 dark:border-white/10 dark:bg-white/10 md:grid-cols-[1fr_1fr_auto]">
          <div>
            <p className="font-extrabold text-leaf-900 dark:text-white">{type === 'payment' ? row.id : row.crop}</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">{type === 'payment' ? row.orderId : `${row.id} · ${row.quantity}`}</p>
          </div>
          <div>
            <p className="font-semibold">{type === 'payment' ? row.method : row.party}</p>
            <p className="text-xs text-slate-500 dark:text-slate-300">{row.date}</p>
          </div>
          <div className="text-left md:text-right">
            <p className="font-extrabold">{row.amount}</p>
            <span className="inline-flex rounded-full bg-leaf-100 px-2 py-1 text-xs font-bold text-leaf-900 dark:bg-white/10 dark:text-white">{row.status}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function BuyerDashboard({ t }) {
  const [query, setQuery] = useState('');

  const recommendations = useMemo(() => crops.slice(0, 8), []);
  const supplierMatches = useMemo(() => {
    // derive unique farmers and sort by trustScore
    const byFarmer = {};
    crops.forEach((c) => {
      const name = c.farmer || 'Unknown';
      if (!byFarmer[name]) byFarmer[name] = { name, trust: c.verification?.trustScore || 0, sample: c };
      else byFarmer[name].trust = Math.max(byFarmer[name].trust, c.verification?.trustScore || 0);
    });
    return Object.values(byFarmer).sort((a, b) => b.trust - a.trust).slice(0, 5);
  }, []);

  const fraudAlerts = useMemo(() => paymentHistory.filter((p) => p.status && p.status !== 'Released').slice(0, 5), []);

  const semanticSuggestions = useMemo(() => {
    if (!query) return [];
    const q = query.toLowerCase();
    return crops.filter((c) => `${c.name} ${c.location} ${c.farmer}`.toLowerCase().includes(q)).slice(0, 6);
  }, [query]);

  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.buyerTitle} text={t.buyerText} />

      

      <div className="grid gap-4 md:grid-cols-3">
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-slate-500 dark:text-slate-300">Recommended crops</p>
          <p className="mt-2 text-2xl font-extrabold">{crops.length}</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-slate-500 dark:text-slate-300">Orders</p>
          <p className="mt-2 text-2xl font-extrabold">{orderHistory.length}</p>
        </div>
        <div className="glass rounded-2xl p-5">
          <p className="text-sm text-slate-500 dark:text-slate-300">Payments</p>
          <p className="mt-2 text-2xl font-extrabold">{paymentHistory.length}</p>
        </div>
      </div>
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
      <div className="grid gap-5 lg:grid-cols-2">
        <Panel title="Order history" icon={ShoppingCart}>
          <HistoryTable rows={orderHistory} type="order" />
        </Panel>
        <Panel title="Payment history" icon={CreditCard}>
          <HistoryTable rows={paymentHistory} type="payment" />
        </Panel>
      </div>
    </main>
  );
}
