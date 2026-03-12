import React, { useState } from 'react';
import { 
  TrendingUp, 
  AlertCircle, 
  Package, 
  ArrowUpRight,
  ArrowDownRight,
  DollarSign,
  ShoppingCart,
  Sparkles
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { runForecast } from '../lib/api';

const data = [
  { name: 'Jan', revenue: 4000, expenses: 2400 },
  { name: 'Feb', revenue: 3000, expenses: 1398 },
  { name: 'Mar', revenue: 2000, expenses: 9800 },
  { name: 'Apr', revenue: 2780, expenses: 3908 },
  { name: 'May', revenue: 1890, expenses: 4800 },
  { name: 'Jun', revenue: 2390, expenses: 3800 },
  { name: 'Jul', revenue: 3490, expenses: 4300 },
];

export default function Dashboard() {
  const [prediction, setPrediction] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleRunForecast = async () => {
    setLoading(true);
    setError('');
    try {
      // Hardcoded itemId = 1 for dashboard test demo
      const result = await runForecast(1);
      setPrediction(result);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Dashboard Overview</h1>
          <p className="text-slate-400 text-sm">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-sm font-medium transition-colors border border-slate-700">
            Export Report
          </button>
          <button className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            New Prediction
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { title: 'Total Revenue', value: '$45,231.89', change: '+20.1%', isPos: true, icon: DollarSign },
          { title: 'Active Items', value: '2,350', change: '+180.1%', isPos: true, icon: Package },
          { title: 'Sales Saved', value: '$12,234.00', change: '+19%', isPos: true, icon: TrendingUp },
          { title: 'Critical Stock', value: '12 Items', change: '-4', isPos: true, icon: AlertCircle, color: 'text-red-400' },
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900/50 border border-slate-800 rounded-xl p-5 hover:border-slate-700 transition-colors">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center">
                <stat.icon className={`w-5 h-5 ${stat.color || 'text-emerald-400'}`} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-medium ${stat.isPos ? 'text-emerald-400' : 'text-red-400'}`}>
                {stat.isPos ? <ArrowUpRight className="w-4 h-4" /> : <ArrowDownRight className="w-4 h-4" />}
                {stat.change}
              </div>
            </div>
            <h3 className="text-3xl font-bold text-white mb-1">{stat.value}</h3>
            <p className="text-sm text-slate-400">{stat.title}</p>
          </div>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Chart Section */}
        <div className="lg:col-span-2 bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Revenue vs Prediction</h3>
              <p className="text-sm text-slate-400">Actual revenue compared to saved revenue from AI</p>
            </div>
            <select className="bg-slate-800 border-none text-sm text-white rounded-lg px-3 py-1.5 focus:ring-1 focus:ring-emerald-500 outline-none">
              <option>Last 7 months</option>
              <option>This Year</option>
            </select>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#colorRevenue)" />
                <Area type="monotone" dataKey="expenses" stroke="#0ea5e9" strokeWidth={2} fillOpacity={1} fill="url(#colorExpenses)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* AI Alerts Sidebar */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6 flex flex-col h-full">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
            <h3 className="text-lg font-semibold text-white">Chief AI</h3>
          </div>
          
          <div className="flex-1 flex flex-col justify-center items-center text-center p-6 border border-slate-800/50 bg-slate-900/50 rounded-xl mb-6">
            <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 relative shadow-[0_0_20px_rgba(16,185,129,0.15)]">
              <Sparkles className="w-8 h-8 text-emerald-400" />
            </div>
            
            <h4 className="text-xl font-bold text-white mb-2 tracking-tight">Gemini Active</h4>
            <p className="text-sm text-slate-400 mb-6">
              {prediction ? (
                <span>
                  Forecast: Stock will hit zero in <strong className="text-emerald-400">{prediction.days_until_stockout.toFixed(1)} days</strong>. 
                  (Confidence: {prediction.confidence}%)
                </span>
              ) : error ? (
                <span className="text-red-400">{error}</span>
              ) : (
                "Run a forecast to see powerful AI insights."
              )}
            </p>

            <button 
              onClick={handleRunForecast}
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-xl text-sm font-bold transition-all shadow-[0_0_15px_rgba(16,185,129,0.2)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Analyzing...' : 'Run Forecast (Item #1)'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
