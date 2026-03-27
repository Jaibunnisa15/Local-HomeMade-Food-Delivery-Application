import React, { useEffect, useState } from 'react';
import axios from 'axios';

import { Users, ShoppingBag, Utensils, TrendingUp, Loader2 } from 'lucide-react';

const Analytics = () => {
  const [counts, setCounts] = useState({ recipes: 0, orders: 0, users: 0 });
  const [loading, setLoading] = useState(true);

  const loadCounts = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = { Authorization: token ? `Bearer ${token}` : '' };
      const [rRes, oRes, uRes] = await Promise.all([
        axios.get('http://localhost:5002/api/recipes', { headers }).catch(() => ({ data: [] })),
        axios.get('http://localhost:5003/api/orders', { headers }).catch(() => ({ data: [] })),
        axios.get('/api/users', { headers }).catch(() => ({ data: [] }))
      ]);
      setCounts({ 
        recipes: (rRes.data?.length || rRes.data?.recipes?.length || 0), 
        orders: (oRes.data?.orders?.length || oRes.data?.length || 0), 
        users: (uRes.data?.length || 0) 
      });
    } catch (err) {
      console.error('Analytics load failed', err);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadCounts(); }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-emerald-500 mb-4" size={40} />
        <p className="text-gray-500 font-medium">Calculating stats...</p>
      </div>
    );
  }

  const stats = [
    { label: 'Total Recipes', value: counts.recipes, icon: <Utensils size={24} />, color: 'bg-emerald-500', lightColor: 'bg-emerald-50', textColor: 'text-emerald-600' },
    { label: 'Active Orders', value: counts.orders, icon: <ShoppingBag size={24} />, color: 'bg-teal-500', lightColor: 'bg-teal-50', textColor: 'text-teal-600' },
    { label: 'Registered Users', value: counts.users, icon: <Users size={24} />, color: 'bg-sky-500', lightColor: 'bg-sky-50', textColor: 'text-sky-600' }
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Overview</h1>
          <p className="text-gray-500 font-medium">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="bg-white px-4 py-2 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-2 text-sm font-bold text-emerald-600">
          <TrendingUp size={18} />
          <span>Real-time Stats</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 hover:shadow-xl hover:shadow-emerald-500/5 transition-all group overflow-hidden relative">
            <div className={`absolute top-0 right-0 w-24 h-24 ${stat.lightColor} rounded-bl-full -mr-12 -mt-12 group-hover:scale-110 transition-transform`}></div>
            
            <div className={`${stat.lightColor} ${stat.textColor} w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>
              {stat.icon}
            </div>
            
            <div className="relative z-10">
              <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-4xl font-black text-gray-900 mt-2">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-slate-800 rounded-[2.5rem] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[100px] -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-teal-500/10 rounded-full blur-[100px] -ml-32 -mb-32"></div>
        
        <div className="relative z-10 max-w-lg">
          <h2 className="text-2xl font-bold mb-4 italic">"Good food is the foundation of genuine happiness."</h2>
          <p className="text-gray-400 font-medium leading-relaxed">
            Your marketplace is growing! More users are discovering the joy of homemade meals. Keep up the great work in managing the community.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
