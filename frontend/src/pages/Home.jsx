import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Search, ChefHat, Sparkles, TrendingUp, Filter, ShoppingBag, ArrowRight, Clock } from 'lucide-react';
import Card from '../components/Card';
import Spinner from '../components/Spinner';
import ErrorBox from '../components/ErrorBox';
import { cartCount, getCart } from '../utils/cart';

const API = '/api';

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [itemCount, setItemCount] = useState(0);
  const [cartTotal, setCartTotal] = useState(0);
  const navigate = useNavigate();

  const updateCartStatus = () => {
    setItemCount(cartCount());
    const total = getCart().reduce((acc, it) => acc + (it.price || 0) * (it.quantity || 1), 0);
    setCartTotal(total);
  };

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get(`${API}/recipes`);
        setRecipes(res.data.recipes || res.data || []);
      } catch (err) {
        console.error(err);
        setError('Failed to load recipes. Please ensure the backend microservices are running.');
      } finally {
        setLoading(false);
      }
    };
    fetchRecipes();
    updateCartStatus();
    window.addEventListener('cartUpdated', updateCartStatus);
    window.addEventListener('storage', updateCartStatus);
    return () => {
      window.removeEventListener('cartUpdated', updateCartStatus);
      window.removeEventListener('storage', updateCartStatus);
    };
  }, []);

  const matchesCategory = (r) => {
    if (category === 'All') return true;
    const desc = (r.description || '').toLowerCase();
    const title = (r.title || '').toLowerCase();
    const isNonVeg = /chicken|mutton|fish|egg|shrimp|prawn|meat/i.test(desc + ' ' + title);
    
    if (category === 'Veg') return !isNonVeg;
    if (category === 'Non-Veg') return isNonVeg;
    if (category === 'Fast Food') return /burger|pizza|fries|sandwich|roll|noodle|gobi/i.test(desc + ' ' + title);
    return true;
  };

  const filtered = recipes.filter(r => {
    const q = query.trim().toLowerCase();
    const matchesQuery = !q || (r.title || '').toLowerCase().includes(q) || (r.description || '').toLowerCase().includes(q);
    return matchesQuery && matchesCategory(r);
  });

  const categories = [
    { name: 'All', icon: Sparkles },
    { name: 'Veg', icon: ChefHat },
    { name: 'Non-Veg', icon: TrendingUp },
    { name: 'Fast Food', icon: Filter }
  ];

  return (
    <div className="min-h-screen bg-slate-50 pb-32 relative">
      {/* Hero Section - Swiggy/Zomato style */}
      <div className="relative overflow-hidden bg-[#0A192F] pt-20 pb-40">
        <div className="absolute inset-x-0 top-0 h-full bg-[url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=2000')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-50 via-transparent to-transparent"></div>
        
        <div className="app-container relative z-10">
          <div className="max-w-3xl animate-fade-in">
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-white/10 backdrop-blur-xl border border-white/20 text-emerald-400 text-xs font-black uppercase tracking-[0.2em] mb-8">
              <Sparkles size={14} />
              <span>Premium Home Kitchens</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white tracking-tighter mb-8 leading-[1]">
              Authentic <span className="text-emerald-400">Home Taste</span> <br />
              Delivered to your <span className="underline decoration-teal-500/50 underline-offset-8 decoration-8">Door</span>.
            </h1>
            <p className="text-xl text-slate-300 mb-10 max-w-xl font-medium leading-relaxed opacity-90">
              Skip the industrial kitchens. Savor meals prepared with love, tradition, and the freshest local ingredients by expert home chefs.
            </p>
            
            <div className="relative group max-w-2xl shadow-2xl shadow-black/40 rounded-[2rem] overflow-hidden">
              <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-500 transition-colors z-10">
                <Search size={24} />
              </div>
              <input 
                className="w-full bg-white text-gray-900 pl-16 pr-8 py-6 outline-none text-xl font-bold placeholder-gray-400 border-none" 
                placeholder="What would you like to eat today?" 
                value={query} 
                onChange={e => setQuery(e.target.value)} 
              />
              <button className="absolute right-3 top-3 bottom-3 bg-emerald-600 text-white px-8 rounded-2xl font-black hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/20">
                Search
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="app-container -mt-20 relative z-20">
        {/* Category Filters Bar */}
        <div className="bg-white/90 backdrop-blur-2xl rounded-[2rem] shadow-2xl shadow-black/5 border border-white/50 p-5 mb-16 flex flex-wrap gap-3 items-center justify-center md:justify-start">
          <span className="text-gray-400 text-[10px] font-black uppercase tracking-[0.2em] px-4 hidden lg:block border-r border-gray-100 mr-2 py-2">Discover</span>
          {categories.map(({name, icon: Icon}) => (
            <button 
              key={name} 
              className={`flex items-center gap-2.5 px-8 py-4 rounded-2xl font-black transition-all duration-500 transform active:scale-95 ${
                category === name 
                  ? 'bg-emerald-600 text-white shadow-xl shadow-emerald-500/40 -translate-y-1'
                  : 'bg-slate-50 text-gray-500 hover:bg-emerald-50 hover:text-emerald-600 border border-transparent hover:border-emerald-100'
              }`} 
              onClick={() => setCategory(name)}
            >
              <Icon size={18} />
              <span>{name}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-6 border-b border-gray-200">
          <div>
            <h2 className="text-4xl font-black tracking-tighter text-gray-900 mb-2">
              {query ? 'Search Results' : 'Recommended for You'}
            </h2>
            <div className="flex items-center gap-2 text-gray-500 font-bold uppercase tracking-widest text-xs">
               <ChefHat size={14} className="text-emerald-500" />
               <span>Top rated homemade delicacies</span>
            </div>
          </div>
          <div className="text-[10px] font-black text-emerald-600 bg-emerald-50 px-5 py-2.5 rounded-full border border-emerald-100 uppercase tracking-[0.2em] shadow-sm">
            {filtered.length} Delicious options
          </div>
        </div>

        {error && <ErrorBox message={error} />}
        {loading && <Spinner />}

        {!loading && !error && filtered.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[3rem] border border-gray-100 shadow-xl animate-fade-in mx-auto max-w-2xl">
            <div className="w-32 h-32 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
              <Search size={48} className="text-slate-300" />
            </div>
            <h3 className="text-3xl font-black text-gray-900 mb-4">No results found</h3>
            <p className="text-gray-500 text-lg font-medium max-w-sm mx-auto mb-10 leading-relaxed">We couldn't find any dishes matching your preference. Try another search or filter.</p>
            <button 
              onClick={() => { setQuery(''); setCategory('All'); }}
              className="px-8 py-4 bg-emerald-600 text-white rounded-2xl font-black shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/40 hover:scale-105 transition-all outline-none"
            >
              Show all dishes
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
          {filtered.map((r, i) => (
            <div key={r._id || r.id} className="animate-slide-up" style={{ animationDelay: `${i * 100}ms`, animationFillMode: 'both' }}>
              <Card recipe={r} />
            </div>
          ))}
        </div>
      </div>

      {/* Floating Checkout Bar (Swiggy / Zomato Style) */}
      {itemCount > 0 && (
        <div className="fixed bottom-8 left-0 right-0 z-50 px-6 animate-slide-up">
           <div className="max-w-3xl mx-auto bg-emerald-700/90 backdrop-blur-2xl text-white rounded-[2rem] p-5 flex items-center justify-between shadow-2xl shadow-emerald-900/50 border border-emerald-500/30">
             <div className="flex items-center gap-5 ml-2">
                <div className="bg-white/20 p-3.5 rounded-2xl transform rotate-3 shadow-lg">
                   <ShoppingBag size={28} />
                </div>
                <div>
                   <div className="text-[10px] font-black uppercase tracking-[0.3em] text-emerald-300 mb-0.5">{itemCount} {itemCount === 1 ? 'Item' : 'Items'} in Plate</div>
                   <div className="text-2xl font-black tracking-tight">₹{cartTotal} <span className="text-[10px] font-bold text-emerald-300/60 ml-2">PLUS TAXES</span></div>
                </div>
             </div>
             <button 
               onClick={() => navigate('/cart')}
               className="flex items-center gap-3 bg-white text-emerald-800 px-8 py-4 rounded-2xl font-black shadow-xl hover:bg-emerald-50 hover:scale-105 active:scale-95 transition-all"
             >
               Checkout Now <ArrowRight size={22} />
             </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Home;