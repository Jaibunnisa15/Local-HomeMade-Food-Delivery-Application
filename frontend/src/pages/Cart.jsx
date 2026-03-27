import React, { useEffect, useState } from 'react';
import { getCart, saveCart, removeFromCart, addToCart, clearCart } from '../utils/cart';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingBag, Trash2, MapPin, CreditCard, ChevronRight, ArrowLeft, Plus, Minus, ShieldCheck, Truck, Clock, Info } from 'lucide-react';

const API = '/api';

const Cart = () => {
  const [items, setItems] = useState([]);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const navigate = useNavigate();

  useEffect(() => {
    const syncCart = () => setItems(getCart());
    syncCart();
    window.addEventListener('cartUpdated', syncCart);
    window.addEventListener('storage', syncCart);
    return () => {
      window.removeEventListener('cartUpdated', syncCart);
      window.removeEventListener('storage', syncCart);
    };
  }, []);

  const updateQty = (id, qty) => {
    if (qty < 1) {
      remove(id);
      return;
    }
    const list = items.map(i => String(i.id) === String(id) ? { ...i, quantity: qty } : i);
    saveCart(list);
    setItems(list);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  const remove = (id) => {
    const list = items.filter(i => String(i.id) !== String(id));
    saveCart(list);
    setItems(list);
    window.dispatchEvent(new Event('cartUpdated'));
  };

  // Modern calculation system
  const subtotal = items.reduce((acc, it) => acc + (it.price || 0) * (it.quantity || 1), 0);
  const deliveryFee = subtotal > 500 ? 0 : 49;
  const platformFee = 9;
  const gst = Math.round(subtotal * 0.05); // 5% GST
  const total = subtotal + deliveryFee + platformFee + gst;

  const handleCheckout = () => {
    if (items.length === 0) return;
    navigate('/checkout');
  };

  if (items.length === 0) return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="bg-white p-12 md:p-16 rounded-[3rem] shadow-2xl shadow-black/5 text-center max-w-xl w-full border border-gray-100 animate-fade-in relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-50 rounded-full -mr-20 -mt-20 opacity-50"></div>
        <div className="w-32 h-32 bg-emerald-100/50 rounded-full flex items-center justify-center mx-auto mb-10 transform -rotate-12">
           <ShoppingBag size={64} className="text-emerald-500" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter">Empty Kitchen!</h2>
        <p className="text-gray-500 mb-12 text-lg font-medium leading-relaxed">Your cart looks a bit lonely. Fill it with some delicious homemade treats from our expert chefs.</p>
        <button 
          onClick={() => navigate('/')} 
          className="w-full py-5 bg-emerald-600 text-white rounded-[1.5rem] font-black text-xl shadow-xl shadow-emerald-500/30 hover:shadow-emerald-500/50 hover:bg-emerald-500 transition-all hover:scale-[1.02] active:scale-95"
        >
          Explore Delicious Menu
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 py-12 lg:py-24">
      <div className="app-container">
        <div className="flex flex-col xl:flex-row gap-12 items-start">
          
          {/* Main Content Area */}
          <div className="flex-1 w-full space-y-10 animate-fade-in">
            <div className="flex items-center gap-6">
               <button onClick={() => navigate('/')} className="p-4 bg-white rounded-2xl border border-gray-100 text-gray-400 hover:text-emerald-600 transition-all shadow-sm hover:shadow-md active:scale-95">
                 <ArrowLeft size={24} />
               </button>
               <div>
                 <h1 className="text-5xl font-black text-gray-900 tracking-tighter">Your Plate</h1>
                 <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs font-black bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full uppercase tracking-widest">
                      {items.length} {items.length === 1 ? 'Chef Special' : 'Chef Specials'}
                    </span>
                 </div>
               </div>
            </div>

            {/* Cart Items Card */}
            <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-black/[0.03] border border-gray-100 overflow-hidden">
               <div className="px-10 py-8 border-b border-gray-50 bg-slate-50/50 flex justify-between items-center">
                  <h2 className="text-2xl font-black text-gray-900">Order Summary</h2>
                  <div className="flex items-center gap-2 text-emerald-600 bg-emerald-50 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest">
                    <ShieldCheck size={16} /> Secure
                  </div>
               </div>
               
               <div className="divide-y divide-gray-50">
                 {items.map((it, idx) => (
                   <div key={it.id} className="p-10 flex flex-col md:flex-row gap-10 group hover:bg-slate-50/80 transition-all duration-500">
                      <div className="w-full md:w-44 h-40 rounded-[2rem] overflow-hidden shadow-2xl shadow-black/10 flex-shrink-0 relative">
                         <div 
                           className="w-full h-full bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                           style={{ backgroundImage: `url(${it.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600'})` }} 
                         />
                         <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                      </div>
                      
                      <div className="flex-1 flex flex-col justify-between py-2">
                         <div className="flex justify-between items-start mb-4">
                            <div>
                               <h3 className="text-2xl font-black text-gray-900 mb-2 tracking-tight">{it.title}</h3>
                               <div className="flex items-center gap-3">
                                  <span className="flex items-center gap-1 text-[10px] font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-lg uppercase tracking-widest border border-amber-100">
                                    <Clock size={12}/> Freshly Made
                                  </span>
                                  <span className="text-xs font-bold text-gray-400">Qty: {it.quantity}</span>
                               </div>
                            </div>
                            <div className="text-right">
                               <div className="text-3xl font-black text-emerald-600">₹{(it.price || 0) * (it.quantity || 1)}</div>
                               <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest italic mt-1">₹{it.price} each</div>
                            </div>
                         </div>
                         
                         <div className="flex items-center justify-between mt-6">
                            <div className="flex items-center bg-white rounded-2xl shadow-sm border border-gray-100 p-1.5 overflow-hidden">
                               <button 
                                 onClick={() => updateQty(it.id, (it.quantity || 1) - 1)} 
                                 className="w-10 h-10 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                               >
                                 <Minus size={20} />
                               </button>
                               <span className="w-14 text-center text-xl font-black text-gray-800">{it.quantity || 1}</span>
                               <button 
                                 onClick={() => updateQty(it.id, (it.quantity || 1) + 1)} 
                                 className="w-10 h-10 flex items-center justify-center text-emerald-600 hover:bg-emerald-50 rounded-xl transition-all"
                               >
                                 <Plus size={20} />
                               </button>
                            </div>
                            <button 
                              onClick={() => remove(it.id)} 
                              className="w-12 h-12 flex items-center justify-center text-rose-400 bg-rose-50/50 hover:bg-rose-100 hover:text-rose-600 rounded-2xl transition-all duration-300 transform hover:rotate-12"
                              title="Remove item"
                            >
                               <Trash2 size={22} />
                            </button>
                         </div>
                      </div>
                   </div>
                 ))}
               </div>
            </div>
          </div>

          {/* Checkout Info Section */}
          <div className="w-full xl:w-[450px] sticky top-28 animate-slide-up" style={{ animationDelay: '200ms', animationFillMode: 'both' }}>
             <div className="bg-[#111827] text-white rounded-[3rem] p-10 shadow-[0_35px_60px_-15px_rgba(0,0,0,0.3)] border border-slate-800 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                
                <h2 className="text-3xl font-black mb-10 tracking-tighter">Bill Details</h2>
                
                <div className="space-y-6 mb-10">
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span>Subtotal</span>
                     <span className="text-white">₹{subtotal}</span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span className="flex items-center gap-2">Estimated Delivery Fee <Truck size={14} className="text-emerald-500" /></span>
                     <span className={deliveryFee === 0 ? 'text-emerald-400 font-black' : 'text-white'}>
                        {deliveryFee === 0 ? 'FREE' : `₹${deliveryFee}`}
                     </span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span>Platform Fee</span>
                     <span className="text-white">₹{platformFee}</span>
                   </div>
                   <div className="flex justify-between items-center text-slate-400 font-bold">
                     <span>Estimated GST (5%)</span>
                     <span className="text-white">₹{gst}</span>
                   </div>
                   <div className="h-px bg-slate-800 my-4 shadow-inner"></div>
                   <div className="flex justify-between items-end">
                     <span className="text-2xl font-black uppercase tracking-tighter text-emerald-400">Total Payable</span>
                     <div className="text-5xl font-black text-white">₹{total}</div>
                   </div>
                </div>

                <button 
                  onClick={handleCheckout} 
                  className="w-full py-6 rounded-[1.75rem] text-white font-black text-2xl shadow-2xl bg-emerald-600 hover:bg-emerald-500 hover:shadow-emerald-500/40 relative overflow-hidden transition-all flex items-center justify-center gap-4 active:scale-95 group"
                >
                  <span>Proceed to Checkout</span>
                  <ChevronRight size={28} className="group-hover:translate-x-2 transition-transform" />
                </button>
                
                <div className="mt-8 flex items-center justify-center gap-3 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
                   <ShieldCheck size={18} className="text-emerald-500" />
                   Review your order before payment
                </div>
             </div>

             {/* Dynamic Offer Card */}
             {subtotal < 500 && (
               <div className="mt-6 bg-amber-50 rounded-2xl p-6 border-2 border-amber-100 border-dashed animate-pulse">
                  <div className="flex gap-4">
                     <div className="p-2 bg-amber-100 rounded-xl text-amber-600 h-fit">
                        <ShoppingBag size={20}/>
                     </div>
                     <div>
                        <h4 className="text-amber-900 font-extrabold text-sm mb-1 uppercase tracking-tighter">Pro Tip!</h4>
                        <p className="text-amber-700 text-xs font-bold leading-relaxed">
                          Add ₹{500 - subtotal} more to your plate to unlock <span className="text-amber-900 underline decoration-2">FREE DELIVERY</span> on this order!
                        </p>
                     </div>
                  </div>
               </div>
             )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
