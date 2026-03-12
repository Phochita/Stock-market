import React from 'react';
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { Calendar, Download, RefreshCw } from 'lucide-react';

const accuracyData = [
  { name: 'Week 1', predicted: 400, actual: 410 },
  { name: 'Week 2', predicted: 300, actual: 315 },
  { name: 'Week 3', predicted: 200, actual: 195 },
  { name: 'Week 4', predicted: 278, actual: 280 },
  { name: 'Week 5', predicted: 189, actual: 190 },
];

const categoryData = [
  { name: 'Beverages', sales: 4000, expected: 3800 },
  { name: 'Bakery', sales: 3000, expected: 3200 },
  { name: 'Produce', sales: 2000, expected: 1900 },
  { name: 'Dairy', sales: 2780, expected: 2700 },
];

export default function Analytics() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">AI Analytics</h1>
          <p className="text-slate-400 text-sm">Deep dive into your prediction accuracy and sales trends.</p>
        </div>
        <div className="flex items-center gap-2">
           <button className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 transition-colors">
            <Calendar className="w-4 h-4" /> Last 30 Days
          </button>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 transition-colors">
            <Download className="w-4 h-4" /> Export
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Prediction Accuracy Chart */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Prediction vs Actual</h3>
              <p className="text-sm text-slate-400">Accuracy score: 94%</p>
            </div>
            <button className="p-1.5 text-slate-500 hover:text-white bg-slate-800/50 rounded-md">
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
          <div className="h-[300px] w-full mt-4">
             <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={accuracyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                   <linearGradient id="colorPredicted" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }}
                  itemStyle={{ color: '#e2e8f0' }}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                <Area type="monotone" dataKey="actual" name="Actual Stock Used" stroke="#cbd5e1" strokeWidth={2} fillOpacity={0} />
                <Area type="monotone" dataKey="predicted" name="AI Prediction" stroke="#22d3ee" strokeDasharray="5 5" strokeWidth={2} fillOpacity={1} fill="url(#colorPredicted)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Performance Chart */}
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
           <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-white">Category Performance</h3>
              <p className="text-sm text-slate-400">Sales vs Expected Demand</p>
            </div>
          </div>
          <div className="h-[300px] w-full mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                 <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', borderRadius: '8px', color: '#f1f5f9' }}
                  itemStyle={{ color: '#e2e8f0' }}
                  cursor={{fill: '#1e293b', opacity: 0.4}}
                />
                <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                <Bar dataKey="sales" name="Actual Sales" fill="#10b981" radius={[4, 4, 0, 0]} />
                <Bar dataKey="expected" name="Expected Demand" fill="#0ea5e9" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
