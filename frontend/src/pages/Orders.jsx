import React, { useEffect, useState } from "react";
import axios from "axios";
import { ShoppingBag, Clock, CheckCircle2, Package, Search, ChevronRight, MapPin, CreditCard, Truck, Utensils } from "lucide-react";
import Spinner from "../components/Spinner";

const API = '/api';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const userId = localStorage.getItem('userId') || 'guest';

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get(`${API}/orders/${userId}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
        const ordersData = res.data.orders || [];

        // fetch recipe details for each order if available
        const withRecipe = await Promise.all(ordersData.map(async (o) => {
          try {
            const r = await axios.get(`${API}/recipes/${o.recipeId}`);
            return { ...o, recipe: r.data.recipe || null };
          } catch (err) {
            return { ...o, recipe: null };
          }
        }));
        
        // Sort by newest first
        withRecipe.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        setOrders(withRecipe);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
    // Poll for updates every 15 seconds to simulate real-time tracking
    const interval = setInterval(fetchOrders, 15000);
    return () => clearInterval(interval);
  }, [userId]);

  const getStatusStep = (status) => {
    const s = (status || 'Placed').toLowerCase();
    if (s.includes('delivered') || s.includes('completed')) return 4;
    if (s.includes('out') || s.includes('delivery')) return 3;
    if (s.includes('preparing') || s.includes('cook')) return 2;
    return 1; // Placed / Processing
  };

  const StatusTrack = ({ status }) => {
    const currentStep = getStatusStep(status);
    const steps = [
      { id: 1, label: 'Confirmed', icon: CheckCircle2 },
      { id: 2, label: 'Preparing', icon: Utensils },
      { id: 3, label: 'On the Way', icon: Truck },
      { id: 4, label: 'Delivered', icon: Package },
    ];

    return (
      <div className="w-full py-6">
        <div className="relative flex justify-between items-center px-2">
          {/* Progress Line */}
          <div className="absolute left-6 right-6 top-1/2 -translate-y-[1.2rem] h-1 bg-gray-100 -z-10">
            <div 
              className="h-full bg-emerald-500 transition-all duration-1000 ease-out" 
              style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
            ></div>
          </div>
          
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = currentStep >= step.id;
            const isActive = currentStep === step.id;
            
            return (
              <div key={step.id} className="flex flex-col items-center group">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 border-4 shadow-sm ${
                  isCompleted 
                    ? 'bg-emerald-500 border-emerald-100 text-white scale-110' 
                    : 'bg-white border-gray-50 text-gray-300'
                } ${isActive ? 'ring-4 ring-emerald-500/20' : ''}`}>
                  <Icon size={18} />
                </div>
                <span className={`text-[10px] font-black uppercase tracking-widest mt-3 transition-colors ${
                  isCompleted ? 'text-emerald-600' : 'text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  if (loading) return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center">
       <Spinner />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 lg:py-20">
      <div className="app-container max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex items-center gap-5">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-[1.5rem] flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <ShoppingBag size={32} />
            </div>
            <div>
              <h1 className="text-4xl font-black text-gray-900 tracking-tighter">Your Orders</h1>
              <p className="text-gray-500 font-bold uppercase tracking-widest text-xs mt-1">Real-time status tracking</p>
            </div>
          </div>
          <div className="flex items-center gap-2 bg-white px-5 py-3 rounded-2xl border border-gray-100 shadow-sm">
             <div className="w-2 h-2 bg-emerald-500 rounded-full animate-ping"></div>
             <span className="text-xs font-black text-gray-500 uppercase tracking-widest">Live Updates Enabled</span>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-24 bg-white rounded-[3rem] border border-gray-100 shadow-xl animate-fade-in">
            <div className="w-24 h-24 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Package size={48} className="text-emerald-400 opacity-50" />
            </div>
            <h3 className="text-2xl font-black text-gray-800 mb-2">No orders yet?</h3>
            <p className="text-gray-500 max-w-md mx-auto mb-10 text-lg font-medium leading-relaxed">It's a great time to discover some amazing homemade food in your neighborhood.</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="px-10 py-4 bg-emerald-600 text-white rounded-[1.25rem] font-black text-lg shadow-xl shadow-emerald-500/30 hover:scale-105 active:scale-95 transition-all"
            >
              Order Something Yummy
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10">
            {orders.map((o, i) => {
              const date = new Date(o.createdAt);
              const status = o.status || 'Placed';
              
              return (
                <div 
                  key={o._id || o.id || i} 
                  className="bg-white rounded-[2.5rem] shadow-xl shadow-black/5 border border-gray-100 overflow-hidden group hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 animate-slide-up"
                  style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}
                >
                  <div className="p-8 lg:p-10">
                    {/* Header: Order ID & Time */}
                    <div className="flex flex-col md:flex-row justify-between md:items-center gap-4 mb-8 pb-8 border-b border-gray-50">
                      <div className="flex items-center gap-4">
                        <div className="bg-slate-50 border border-gray-100 px-4 py-2 rounded-xl">
                           <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Order Ref</span>
                           <span className="text-sm font-black text-gray-800">#{(o._id || o.id).slice(-8).toUpperCase()}</span>
                        </div>
                        <div className="h-10 w-px bg-gray-100"></div>
                        <div>
                          <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Placed on</span>
                          <span className="text-sm font-bold text-gray-700">{date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at {date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                         <div className="text-right hidden sm:block">
                            <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest block mb-0.5">Payment Method</span>
                            <span className="text-xs font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-lg border border-emerald-100">{o.paymentMethod || 'COD'}</span>
                         </div>
                         <button className="p-3 bg-slate-50 rounded-xl text-gray-400 hover:text-emerald-500 hover:bg-emerald-50 transition-all">
                            <ChevronRight size={20} />
                         </button>
                      </div>
                    </div>

                    {/* Body: Recipe Details & Tracker */}
                    <div className="flex flex-col lg:flex-row gap-10 lg:items-center">
                      <div className="flex items-center gap-6 lg:w-1/3">
                        <div 
                          className="w-24 h-24 sm:w-32 sm:h-32 rounded-[2rem] bg-slate-100 flex-shrink-0 bg-cover bg-center shadow-lg border-4 border-white transform transition-transform group-hover:rotate-2 duration-500"
                          style={{ backgroundImage: `url(${o.recipe?.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400'})` }}
                        ></div>
                        <div className="min-w-0">
                          <h3 className="text-2xl font-black text-gray-900 mb-2 truncate group-hover:text-emerald-600 transition-colors">{o.recipe?.title || o.recipeId}</h3>
                          <div className="flex flex-col gap-1">
                            <span className="text-xs font-bold text-gray-400 flex items-center gap-1.5 uppercase tracking-widest">
                               <MapPin size={12} className="text-emerald-500" /> Deliver to Home
                            </span>
                            <span className="text-3xl font-black text-gray-900 mt-2">₹{o.totalPrice || o.total}</span>
                          </div>
                        </div>
                      </div>

                      {/* Status Tracker */}
                      <div className="flex-1 lg:pl-10 lg:border-l border-gray-50">
                        <StatusTrack status={status} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default Orders;