import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from 'recharts';
import { Bell, Bot, Leaf, Mic, Upload } from 'lucide-react';
import { chartData, farmerMetrics, notifications, crops } from '../data/mockData';

function HeaderBlock({ title, text }) {
  return <div><h1 className="page-title">{title}</h1><p className="mt-2 max-w-3xl text-slate-600 dark:text-slate-300">{text}</p></div>;
}

function Panel({ title, icon: Icon, children }) {
  return <section className="glass rounded-2xl p-5"><div className="mb-4 flex items-center gap-2"><Icon className="text-leaf-700 dark:text-leaf-100" /><h2 className="text-lg font-bold">{title}</h2></div>{children}</section>;
}

function Metric({ label, value, icon: Icon = Leaf }) {
  return <div className="glass rounded-2xl p-5"><div className="flex items-center justify-between"><p className="text-sm text-slate-500 dark:text-slate-300">{label}</p><Icon size={18} className="text-leaf-700 dark:text-leaf-100" /></div><p className="mt-2 text-2xl font-extrabold">{value}</p></div>;
}

function SalesChart() {
  return (
    <Panel title="Sales analytics" icon={Bot}>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Area dataKey="revenue" fill="#31a35455" stroke="#1b6d35" strokeWidth={3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Panel>
  );
}

export default function FarmerDashboard({ t }) {
  const farmer = crops.find((c) => c.verifiedFarmer) || crops[0];
  return (
    <main className="section space-y-6">
      <HeaderBlock title={t.farmerTitle} text={t.farmerText} />
      <div className="grid gap-4 md:grid-cols-4">
        <section className="glass rounded-2xl p-5 md:col-span-4">
          <h2 className="text-lg font-bold mb-2">About Farmer</h2>
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-bold text-xl">{farmer.farmer}</p>
              <p className="text-sm text-slate-600 dark:text-slate-300">{farmer.location}</p>
            </div>
            <div className="text-sm">
              <p className="font-semibold">{farmer.verification?.badge || 'Verification'}</p>
              <p className="text-slate-600 dark:text-slate-300">Trust score: {farmer.verification?.trustScore ?? 'N/A'}</p>
            </div>
            <div className="text-sm md:text-right">
              <p className="font-semibold">Recent listing</p>
              <p className="text-slate-600 dark:text-slate-300">{farmer.name} · {farmer.quantity}</p>
            </div>
          </div>
        </section>
      </div>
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
            {['29 C Temp', '18mm Rainfall', '74% Humidity'].map((w) => <div className="rounded-lg bg-white/70 p-4 text-center font-bold dark:bg-white/10" key={w}>{w}</div>)}
          </div>
          <div className="mt-4 space-y-2">{notifications.map((n) => <div className="rounded-lg border border-leaf-900/10 bg-leaf-50/80 px-3 py-2 text-sm dark:border-white/10 dark:bg-white/10" key={n}>{n}</div>)}</div>
        </Panel>
      </div>
      <SalesChart />
    </main>
  );
}
