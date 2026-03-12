import React, { useEffect, useState } from 'react';
import { Users, CreditCard, ShieldAlert } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';
import { useNavigate } from 'react-router-dom';

const ADMIN_EMAIL = 'YOUR_EMAIL@example.com'; // Replace with the actual admin email

export default function Admin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [stats, setStats] = useState({ totalUsers: 0, proUsers: 0, revenue: 0 });

  useEffect(() => {
    async function checkAdminAndLoadData() {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        
        if (!session?.user || session.user.email !== ADMIN_EMAIL) {
           setError('Access Denied. You are not authorized to view this page.');
           setLoading(false);
           return;
        }

        // Fetch user stats from profiles
        const { data: profiles, error: profileErr } = await supabase
          .from('profiles')
          .select('is_pro');

        if (profileErr) throw profileErr;

        const totalUsers = profiles.length;
        const proUsers = profiles.filter((p) => p.is_pro).length;
        // Hypothetical monthly price: $15
        const revenue = proUsers * 15;

        setStats({ totalUsers, proUsers, revenue });
      } catch (err: any) {
        setError(err.message || 'Failed to load admin data');
      } finally {
        setLoading(false);
      }
    }

    checkAdminAndLoadData();
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Loading admin dashboard...</div>;
  }

  if (error) {
    return (
      <div className="p-8 max-w-xl mx-auto mt-12 bg-slate-900 border border-red-500/50 rounded-xl flex flex-col items-center justify-center text-center">
        <ShieldAlert className="w-12 h-12 text-red-400 mb-4" />
        <h2 className="text-xl font-bold text-white mb-2">Access Denied</h2>
        <p className="text-slate-400 mb-6">{error}</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg transition-colors"
        >
          Return to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Admin Dashboard</h1>
          <p className="text-slate-400 text-sm">System overview and revenue metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-500/10 text-blue-400 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Total Users</p>
              <h3 className="text-2xl font-bold text-white">{stats.totalUsers}</h3>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 rounded-xl flex items-center justify-center">
              <CreditCard className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Pro Subscriptions</p>
              <h3 className="text-2xl font-bold text-white">{stats.proUsers}</h3>
            </div>
          </div>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-purple-500/10 text-purple-400 rounded-xl flex items-center justify-center">
              <span className="text-xl font-bold">$</span>
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Monthly Revenue (MRR)</p>
              <h3 className="text-2xl font-bold text-white">${stats.revenue.toFixed(2)}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
