import React, { useEffect, useState } from 'react';
import { getCart, clearCart } from '../utils/cart';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, MapPin, CreditCard, ChevronRight, ArrowLeft, ShieldCheck, Truck, Clock, Info, CheckCircle2 } from 'lucide-react';

const API = '/api';

const Checkout = () => {
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const navigate = useNavigate();

  useEffect(() => {
    const cartItems = getCart();
    if (cartItems.length === 0) {
      navigate('/cart');
      return;
    }
    setItems(cartItems);
  }, [navigate]);

  // Calculations
  const subtotal = items.reduce((acc, it) => acc + (it.price || 0) * (it.quantity || 1), 0);
  const deliveryFee = subtotal > 500 ? 0 : 49;
  const platformFee = 9;
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + deliveryFee + platformFee + gst;

  const handlePlaceOrder = async () => {
    if (items.length === 0) return;
    if (!address.trim()) {
      alert('Please provide a delivery address to proceed.');
      return;
    }

    setLoading(true);
    try {
      // Premium checkout simulation
      await new Promise(r => setTimeout(r, 2000));

      const token = localStorage.getItem('token');
      const userId = localStorage.getItem('userId') || 'guest';
      const userEmail = localStorage.getItem('userEmail') || '';

      // Create orders for each item
      for (const it of items) {
        await axios.post(`${API}/orders`, {
          userId,
          userEmail,
          recipeId: it.id,
          recipeTitle: it.title,
          quantity: it.quantity || 1,
          total: (it.price || 0) * (it.quantity || 1),
          address,
          paymentMethod,
          status: 'Placed'
        }, {
          headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
      }

      clearCart();
      navigate('/orders');
    } catch (err) {
      console.error('Checkout error', err);
      alert(err.response?.data?.message || 'Something went wrong during checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 lg:py-24">
      <div className="app-container">
        <div className="flex flex-col xl:flex-row gap-12 items-start">
          
          {/* Main Content Area */}
          <div className="flex-1 w-full space-y-10 animate-fade-in">
            <div className="flex items-center gap-6">
               <button onClick={() => navigate('/cart')} className="p-4 bg-white rounded-2xl border border-gray-100 text-gray-400 hover:text-emerald-600 transition-all shadow-sm hover:shadow-md active:scale-95">
                 <ArrowLeft size={24} />
               </button>
               <div>
                 <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Checkout</h1>
                 <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-1">Almost there! Just a few steps away from deliciousness.</p>
               </div>
            </div>

            {/* Order Review Card */}
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/[0.03] border border-gray-100 overflow-hidden">
               <div className="px-10 py-8 border-b border-gray-50 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="text-2xl font-black text-gray-900">Order Review</h2>
                  <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">
                    <CheckCircle2 size={16} /> {items.length} Items Selected
                  </div>
               </div>
               
               <div className="divide-y divide-gray-50 max-h-[400px] overflow-y-auto">
                 {items.map((it) => (
                   <div key={it.id} className="p-8 flex items-center gap-6 hover:bg-slate-50/80 transition-all duration-500">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden shadow-lg flex-shrink-0 relative">
                         <div 
                           className="w-full h-full bg-cover bg-center" 
                           style={{ backgroundImage: `url(${it.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200'})` }} 
                         />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-black text-gray-900 mb-1 truncate">{it.title}</h3>
                        <div className="flex items-center gap-3">
                           <span className="text-xs font-bold text-gray-400">Qty: {it.quantity}</span>
                           <span className="text-sm font-black text-emerald-600">₹{(it.price || 0) * (it.quantity || 1)}</span>
                        </div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>

            {/* Address Selection Card */}
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/[0.03] border border-gray-100 p-10 space-y-8 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-full -mr-16 -mt-16 opacity-30"></div>
               <div className="flex items-center gap-5">
                  <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-[1.25rem] flex items-center justify-center shadow-lg shadow-emerald-500/10">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h3 className="text-2xl font-black text-gray-900 tracking-tight">Delivery Address</h3>
                    <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px] mt-1">Specify your exact location for faster delivery</p>
                  </div>
               </div>
               <div className="relative group">
                  <textarea 
                    value={address} 
                    onChange={e => setAddress(e.target.value)} 
                    placeholder="Enter your complete delivery address here..." 
                    rows="4"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-[1.5rem] p-6 text-gray-800 font-bold text-lg outline-none focus:ring-8 focus:ring-emerald-500/5 focus:border-emerald-500 focus:bg-white transition-all resize-none shadow-inner"
                  />
                  <div className="absolute top-4 right-4 text-emerald-500 opacity-20 group-focus-within:opacity-100 transition-opacity">
                     <Info size={24} />
                  </div>
               </div>
            </div>
          </div>

          {/* Payment Section */}
          <div className="w-full xl:w-[450px] sticky top-28 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
             <div className="bg-[#111827] text-white rounded-[3rem] p-10 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                
                <h2 className="text-3xl font-black mb-10 tracking-tighter">Payment & Bill</h2>
                
                <div className="space-y-6 mb-10">
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span>Subtotal</span>
                     <span className="text-white">₹{subtotal}</span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span className="flex items-center gap-2">Delivery Partner Fee <Truck size={14} className="text-emerald-500" /></span>
                     <span className={deliveryFee === 0 ? 'text-emerald-400 font-black' : 'text-white'}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                     </span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span>Platform Fee</span>
                     <span className="text-white">₹{platformFee}</span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span>GST (5%)</span>
                     <span className="text-white">₹{gst}</span>
                   </div>
                   <div className="h-px bg-slate-800 my-4 shadow-inner"></div>
                   <div className="flex justify-between items-end">
                     <span className="text-2xl font-black uppercase tracking-tighter text-emerald-400">Total</span>
                     <div className="text-5xl font-black text-white">₹{total}</div>
                   </div>
                </div>

                <div className="space-y-6 pt-6 border-t border-slate-800 mb-10">
                   <div className="flex items-center justify-between">
                      <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-500">Select Method</h4>
                      <div className="h-[1px] flex-1 bg-slate-800 mx-4"></div>
                   </div>
                   <div className="grid grid-cols-2 gap-4">
                      <button 
                        onClick={() => setPaymentMethod('COD')}
                        className={`p-6 rounded-[1.5rem] border-2 transition-all flex flex-col items-center gap-3 active:scale-95 ${paymentMethod === 'COD' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-slate-800 text-slate-500 hover:border-slate-700'}`}
                      >
                         <ShoppingBag size={24} />
                         <span className="text-[10px] font-black uppercase tracking-widest">COD</span>
                      </button>
                      <button 
                        onClick={() => setPaymentMethod('Online')}
                        className={`p-6 rounded-[1.5rem] border-2 transition-all flex flex-col items-center gap-3 active:scale-95 ${paymentMethod === 'Online' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400' : 'border-slate-800 text-slate-500 hover:border-slate-700'}`}
                      >
                         <CreditCard size={24} />
                         <span className="text-[10px] font-black uppercase tracking-widest">Online</span>
                      </button>
                   </div>
                </div>

                <button 
                  onClick={handlePlaceOrder} 
                  disabled={loading} 
                  className={`w-full py-6 rounded-[1.75rem] text-white font-black text-2xl shadow-2xl transition-all flex items-center justify-center gap-4 active:scale-95 group ${loading ? 'bg-slate-700 cursor-wait' : 'bg-emerald-600 hover:bg-emerald-500 hover:shadow-emerald-500/40 relative overflow-hidden'}`}
                >
                  {loading ? (
                    <div className="flex items-center gap-3">
                       <div className="w-6 h-6 border-4 border-emerald-300 border-t-white rounded-full animate-spin"></div>
                       <span>Processing...</span>
                    </div>
                  ) : (
                    <>
                      <span>Pay ₹{total}</span>
                      <ChevronRight size={28} className="group-hover:translate-x-2 transition-transform" />
                    </>
                  )}
                </button>
                
                <div className="mt-8 flex items-center justify-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                   <ShieldCheck size={18} className="text-emerald-500" />
                   Secure Payment Gateways
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
