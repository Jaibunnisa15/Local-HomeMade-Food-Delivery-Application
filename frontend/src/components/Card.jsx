import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { ShoppingCart, Star, Clock, Heart } from 'lucide-react';
import { addToCart, getCart, saveCart, removeFromCart } from '../utils/cart';

const Card = ({ recipe, onOrder }) => {
  const id = recipe._id || recipe.id;
  const API = '/api';
  const [isFav, setIsFav] = useState(false);
  const [qty, setQty] = useState(0);

  const updateQtyFromCart = () => {
    const items = getCart();
    const itemInCart = items.find(i => String(i.id) === String(id));
    setQty(itemInCart ? itemInCart.quantity || 0 : 0);
  };

  useEffect(() => {
    const checkFav = async () => {
      try {
        const userId = localStorage.getItem('userId');
        if (!userId) return;
        const res = await axios.get(`${API}/users/favorites/${userId}`);
        const favs = res.data.favorites || [];
        setIsFav(favs.includes(String(id)));
      } catch (err) { }
    };
    checkFav();
    updateQtyFromCart();

    window.addEventListener('cartUpdated', updateQtyFromCart);
    return () => window.removeEventListener('cartUpdated', updateQtyFromCart);
  }, [id]);

  const handleAdd = (e) => {
    e.preventDefault();
    addToCart(recipe);
  };

  const handleRemove = (e) => {
    e.preventDefault();
    const items = getCart();
    const existing = items.find(i => String(i.id) === String(id));
    if (existing && existing.quantity > 1) {
      const list = items.map(i => String(i.id) === String(id) ? { ...i, quantity: i.quantity - 1 } : i);
      saveCart(list);
      window.dispatchEvent(new Event('cartUpdated'));
    } else {
      removeFromCart(id);
    }
  };
  
  // High quality placeholder if no image
  const defaultImage = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  const imageToUse = recipe.image || defaultImage;

  const isNonVeg = /chicken|mutton|fish|egg|shrimp|prawn|meat/i.test((recipe.description || '') + ' ' + (recipe.title || ''));
  const derivedCategory = recipe.category || (isNonVeg ? 'Non-Veg' : 'Veg');

  return (
    <div className="card-shadow group relative bg-white rounded-2xl overflow-hidden flex flex-col h-full animate-fade-in border border-gray-100/50">
        <div className="absolute top-3 right-3 z-10 flex gap-2">
          <button
            onClick={async (e) => {
              e.preventDefault();
              const token = localStorage.getItem('token');
              const userId = localStorage.getItem('userId');
              if (!userId || !token) {
                alert('Please login to add favorites');
                return;
              }
              try {
                const res = await axios.post(`${API}/users/favorites`, { userId, recipeId: id }, { headers: { Authorization: `Bearer ${token}` } });
                setIsFav(res.data.action === 'added');
              } catch (err) {
                console.error('Favorite error', err);
              }
            }}
            className={`p-2 bg-white/90 backdrop-blur-md rounded-full shadow-sm shadow-black/5 transition-all active:scale-90 ${isFav ? 'text-rose-500' : 'text-gray-400 hover:text-rose-500'}`}
            title={isFav ? 'Remove favorite' : 'Add to favorites'}
          >
            <Heart size={18} fill={isFav ? 'currentColor' : 'none'} />
          </button>
        </div>

      <Link to={`/recipes/${id}`} className="block relative overflow-hidden h-48 sm:h-56">
        <div 
          className="w-full h-full bg-gray-200 transition-transform duration-700 ease-out group-hover:scale-110" 
          style={{ backgroundImage: `url(${imageToUse})`, backgroundSize: 'cover', backgroundPosition: 'center' }} 
        />
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {qty > 0 && (
          <div className="absolute top-3 left-3 bg-emerald-500 text-white text-[10px] font-bold px-2 py-1 rounded-lg shadow-lg animate-bounce">
            {qty} IN CART
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2 group-hover:px-1 transition-all">
          <Link to={`/recipes/${id}`}>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-emerald-600 transition-colors line-clamp-1">{recipe.title}</h3>
          </Link>
          <div className="flex items-center gap-1 bg-amber-50 px-2.5 py-1 rounded-full border border-amber-100 shadow-sm flex-shrink-0">
            <Star size={12} className="text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-amber-800">{recipe.averageRating ? recipe.averageRating.toFixed(1) : (recipe.rating || 4.5)}</span>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-4 line-clamp-2 leading-relaxed flex-grow">{recipe.description}</p>
        
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-5">
          <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-xl">
            <Clock size={12} className="text-gray-400" /> <span className="font-semibold">30 min</span>
          </div>
          <div className="flex items-center gap-1.5 bg-gray-50 px-2.5 py-1.5 rounded-xl font-semibold">
            <span className={`w-2 h-2 rounded-full ${isNonVeg ? 'bg-rose-500' : 'bg-emerald-500'}`}></span>
            <span className="text-gray-600">{derivedCategory}</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Price</span>
            <span className="text-xl font-black text-emerald-600">₹{recipe.price}</span>
          </div>

          {qty === 0 ? (
            <button 
              onClick={handleAdd} 
              className="group/btn flex items-center gap-2 bg-emerald-600 text-white pl-4 pr-5 py-2.5 rounded-2xl text-sm font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 hover:bg-emerald-500 transition-all active:scale-95 border border-emerald-500"
            >
              <ShoppingCart size={16} className="group-hover/btn:translate-x-1 transition-transform" />
              <span>Add</span>
            </button>
          ) : (
            <div className="flex items-center bg-gray-50 rounded-2xl border border-gray-200 overflow-hidden shadow-sm">
              <button 
                onClick={handleRemove}
                className="px-3 py-2 text-emerald-600 hover:bg-emerald-50 transition-colors font-bold text-lg"
              >-</button>
              <span className="px-3 py-2 text-sm font-black text-gray-800 border-x border-gray-200 bg-white min-w-[40px] text-center">
                {qty}
              </span>
              <button 
                onClick={handleAdd}
                className="px-3 py-2 text-emerald-600 hover:bg-emerald-50 transition-colors font-bold text-lg"
              >+</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Card;
