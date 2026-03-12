import React, { useEffect, useState } from 'react';
import { Search, Plus, Filter, MoreHorizontal, Package } from 'lucide-react';
import { fetchInventory } from '../lib/api';

export default function Inventory() {
  const [inventoryData, setInventoryData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchInventory();
        setInventoryData(data || []);
      } catch (err: any) {
        setError(err.message || 'Failed to load inventory');
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Inventory Management</h1>
          <p className="text-slate-400 text-sm">Manage your products, view stock levels, and set alerts.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-900 rounded-lg text-sm font-medium transition-colors shadow-[0_0_15px_rgba(16,185,129,0.3)]">
          <Plus className="w-4 h-4" /> Add Product
        </button>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 rounded-xl overflow-hidden shadow-sm">
        <div className="p-4 border-b border-slate-800 flex flex-col sm:flex-row gap-4 justify-between items-center">
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input 
              type="text" 
              placeholder="Search products..." 
              className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-700 rounded-lg text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg text-sm font-medium text-slate-300 transition-colors">
            <Filter className="w-4 h-4" /> Filters
          </button>
        </div>

        <div className="overflow-x-auto min-h-[300px]">
          {loading ? (
            <div className="p-8 text-center text-slate-500">Loading inventory...</div>
          ) : error ? (
            <div className="p-8 text-center text-red-400">{error}</div>
          ) : inventoryData.length === 0 ? (
             <div className="p-8 text-center text-slate-500">No inventory items found. Add your first product!</div>
          ) : (
            <table className="w-full text-left text-sm whitespace-nowrap">
              <thead className="bg-slate-900 text-slate-400">
                <tr>
                  <th className="px-6 py-4 font-medium border-b border-slate-800 w-[40%]">Product Details</th>
                  <th className="px-6 py-4 font-medium border-b border-slate-800">Category</th>
                  <th className="px-6 py-4 font-medium border-b border-slate-800">Stock Level</th>
                  <th className="px-6 py-4 font-medium border-b border-slate-800">Status</th>
                  <th className="px-6 py-4 font-medium border-b border-slate-800">Price</th>
                  <th className="px-6 py-4 font-medium border-b border-slate-800 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {inventoryData.map((item) => {
                  const status = item.current_stock <= (item.min_threshold || 5) ? 'Critical' : 'In Stock';
                  return (
                  <tr key={item.id} className="hover:bg-slate-800/20 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center border border-slate-700 shrink-0">
                          <Package className="w-5 h-5 text-slate-400" />
                        </div>
                        <div>
                          <div className="font-medium text-white group-hover:text-emerald-400 transition-colors">{item.name}</div>
                          <div className="text-slate-500 text-xs">{item.sku}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-slate-300">Uncategorized</td>
                    <td className="px-6 py-4 text-slate-300">{item.current_stock} <span className="text-slate-500 text-xs ml-1">units</span></td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border
                        ${status === 'In Stock' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' : 
                          'bg-red-500/10 text-red-400 border-red-500/20'}`}
                      >
                        {status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-slate-300">${item.unit_cost?.toFixed(2) || '0.00'}</td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 text-slate-400 hover:text-white hover:bg-slate-800 rounded-md transition-colors">
                        <MoreHorizontal className="w-5 h-5" />
                      </button>
                    </td>
                  </tr>
                )})}
              </tbody>
            </table>
          )}
        </div>
        
        {!loading && !error && inventoryData.length > 0 && (
          <div className="p-4 border-t border-slate-800 flex items-center justify-between text-sm text-slate-400">
            <div>Showing {inventoryData.length} entries</div>
          </div>
        )}
      </div>
    </div>
  );
}
