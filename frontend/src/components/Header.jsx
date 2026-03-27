import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Search, Home, Menu, ShoppingBag, PlusSquare, LogOut, User, Menu as MenuIcon, X, ShoppingCart } from 'lucide-react';
import { cartCount } from '../utils/cart';

const Header = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('token');
  const userName = localStorage.getItem('userName');
  const userRole = localStorage.getItem('userRole');
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [recipes, setRecipes] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [cartItems, setCartItems] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const res = await axios.get('http://localhost:4000/api/recipes');
        setRecipes(res.data.recipes || []);
      } catch (err) {
        console.error('Failed to prefetch recipes for search autocomplete', err);
      }
    };
    fetchRecipes();
    setCartItems(cartCount());

    const onCart = () => setCartItems(cartCount());
    window.addEventListener('cartUpdated', onCart);
    window.addEventListener('storage', onCart);
    return () => { window.removeEventListener('cartUpdated', onCart); window.removeEventListener('storage', onCart); };
  }, []);

  const suggestions = searchQuery.trim() === '' ? [] : recipes.filter(r => 
    (r.title || '').toLowerCase().includes(searchQuery.toLowerCase()) || 
    (r.description || '').toLowerCase().includes(searchQuery.toLowerCase())
  ).slice(0, 5);

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('userName');
    localStorage.removeItem('userRole');
    navigate('/');
  };

  const NavLink = ({ to, icon: Icon, children }) => {
    const isActive = location.pathname === to;
    return (
      <Link 
        to={to} 
        className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all duration-300 ${
          isActive 
            ? 'text-emerald-600 bg-emerald-50 font-medium' 
            : 'text-gray-600 hover:text-emerald-600 hover:bg-gray-50'
        }`}
      >
        {Icon && <Icon size={18} />}
        <span>{children}</span>
      </Link>
    );
  };

  return (
    <>
      <header 
        className={`w-full fixed top-0 left-0 z-50 transition-all duration-300 ${
          scrolled ? 'glassmorphism border-b border-gray-100 py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="app-container flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 shrink-0">
            <div 
              className="logo-brand cursor-pointer flex items-center gap-2" 
              onClick={() => navigate('/')}
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg">
                <ShoppingBag size={18} className="text-white" />
              </div>
              <span className="hidden sm:block">Homemade</span>
            </div>
          </div>

          <div className="hidden md:flex flex-1 justify-center max-w-md px-4">
            <div className="relative w-full group">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 group-hover:text-emerald-500 transition-colors">
                <Search size={18} />
              </div>
              <input
                className="w-full bg-white/80 backdrop-blur-sm border border-gray-200 rounded-full pl-10 pr-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 shadow-sm transition-all"
                placeholder="Search for dishes, e.g. curry, soup..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setShowSuggestions(false)}
                onClick={() => { if(location.pathname !== '/') navigate('/'); setShowSuggestions(true); }}
              />
              
              {showSuggestions && suggestions.length > 0 && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden z-50">
                  {suggestions.map(s => (
                    <div 
                      key={s._id || s.id} 
                      className="flex items-center gap-3 p-3 hover:bg-emerald-50 cursor-pointer transition-colors border-b border-gray-50 last:border-0"
                      onMouseDown={(e) => { 
                        e.preventDefault(); 
                        setSearchQuery(''); 
                        setShowSuggestions(false);
                        navigate(`/recipes/${s._id || s.id}`);
                      }}
                    >
                      <div className="w-10 h-10 rounded-lg bg-gray-100 bg-cover bg-center shrink-0" style={{ backgroundImage: `url(${s.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100'})` }}></div>
                      <div className="flex flex-col min-w-0">
                        <span className="text-sm font-bold text-gray-900 truncate">{s.title}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center justify-end gap-2 shrink-0">
            <NavLink to="/" icon={Home}>Home</NavLink>
            <NavLink to="/orders" icon={ShoppingBag}>Orders</NavLink>
            {userRole === 'admin' && (
              <>
                <NavLink to="/add-recipe" icon={PlusSquare}>Add</NavLink>
                <NavLink to="/admin" icon={User}>Admin</NavLink>
              </>
            )}
            
            <div className="w-px h-6 bg-gray-200 mx-2"></div>
            <button onClick={() => navigate('/cart')} className="relative p-2 rounded-full hover:bg-gray-50 transition-colors">
              <ShoppingCart size={18} />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 text-[10px] font-bold bg-rose-600 text-white w-5 h-5 rounded-full flex items-center justify-center">{cartItems}</span>
              )}
            </button>
            
            {!token ? (
              <div className="flex items-center gap-2">
                <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-emerald-600 px-3 py-2 transition-colors">Log in</Link>
                <Link to="/register" className="text-sm font-medium bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-5 py-2 rounded-full hover:shadow-lg hover:shadow-emerald-500/30 transition-all">Sign up</Link>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-full">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-xs font-bold">
                    {userName ? userName.charAt(0).toUpperCase() : 'U'}
                  </div>
                  <span className="text-sm font-medium text-gray-700">{userName || 'User'}</span>
                </div>
                <button 
                  className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-full transition-colors" 
                  onClick={handleLogout}
                  title="Logout"
                >
                  <LogOut size={18} />
                </button>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
             <div className="bg-white/80 p-2 rounded-full shadow-sm text-emerald-600" onClick={() => { if(location.pathname !== '/') navigate('/'); }}>
               <Search size={20} />
             </div>
             <button 
                onClick={() => setOpen(!open)} 
                className="p-2 rounded-xl bg-white shadow-sm text-gray-700 active:scale-95 transition-transform"
             >
                {open ? <X size={24} /> : <MenuIcon size={24} />}
             </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        <div className={`md:hidden absolute top-full left-0 w-full bg-white/95 backdrop-blur-xl border-b shadow-lg transition-all duration-300 origin-top ${open ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0'}`}>
          <div className="flex flex-col p-4 gap-1">
            <Link to="/" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 hover:bg-emerald-50 rounded-xl transition-colors">
              <Home size={18} className="text-emerald-600" /> <span className="font-medium">Home</span>
            </Link>
            <Link to="/orders" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 hover:bg-emerald-50 rounded-xl transition-colors">
              <ShoppingBag size={18} className="text-emerald-600" /> <span className="font-medium">Orders</span>
            </Link>
            <Link to="/cart" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 hover:bg-emerald-50 rounded-xl transition-colors">
              <ShoppingCart size={18} className="text-emerald-600" /> <span className="font-medium">Cart ({cartItems})</span>
            </Link>
            {userRole === 'admin' && (
              <Link to="/add-recipe" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 hover:bg-emerald-50 rounded-xl transition-colors">
                <PlusSquare size={18} className="text-emerald-600" /> <span className="font-medium">Add Recipe</span>
              </Link>
            )}
                {userRole === 'admin' && (
                  <Link to="/admin" onClick={() => setOpen(false)} className="flex items-center gap-3 p-3 text-gray-700 hover:bg-emerald-50 rounded-xl transition-colors">
                    <User size={18} className="text-emerald-600" /> <span className="font-medium">Admin</span>
                  </Link>
                )}
            
            <div className="h-px bg-gray-100 my-2"></div>
            
            {!token ? (
              <div className="flex flex-col gap-2 mt-2">
                <Link to="/login" onClick={() => setOpen(false)} className="w-full text-center p-3 text-emerald-600 font-medium border border-emerald-100 rounded-xl">Log in</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="w-full text-center p-3 text-white bg-gradient-to-r from-emerald-600 to-teal-500 rounded-xl shadow-md font-medium">Sign up</Link>
              </div>
            ) : (
              <div className="flex flex-col gap-2 mt-2">
                <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl border border-gray-100 text-gray-700">
                  <User size={18} className="text-emerald-600" /> <span className="font-medium">Hi, {userName || 'User'}</span>
                </div>
                <button 
                  className="flex items-center justify-center gap-2 w-full text-center p-3 text-red-500 font-medium hover:bg-red-50 rounded-xl border border-red-100 transition-colors" 
                  onClick={() => { setOpen(false); handleLogout(); }}
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </header>
      
      {/* Spacer to prevent content from going under fixed header */}
      <div className="h-20"></div>

      {/* Modern floating mobile bottom nav */}
      <nav className="fixed bottom-6 left-1/2 transform -translate-x-1/2 md:hidden z-40 w-[90%] max-w-[300px]">
        <div className="glassmorphism rounded-full px-6 py-3 flex items-center justify-between">
          <Link to="/" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname==='/' ? 'text-emerald-600' : 'text-gray-400'}`}>
            <Home size={20} />
            <span className="text-[10px] font-medium">Home</span>
          </Link>
          {userRole === 'admin' && (
            <Link to="/add-recipe" className="flex flex-col items-center group -mt-6">
              <div className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white p-3 rounded-full shadow-lg shadow-emerald-500/40 group-active:scale-95 transition-transform">
                <PlusSquare size={24} />
              </div>
              <span className="text-[10px] font-medium mt-1 text-gray-700">Add</span>
            </Link>
          )}
          <Link to="/orders" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname==='/orders' ? 'text-emerald-600' : 'text-gray-400'}`}>
            <ShoppingBag size={20} />
            <span className="text-[10px] font-medium">Orders</span>
          </Link>
          <Link to="/cart" className={`flex flex-col items-center gap-1 transition-colors ${location.pathname==='/cart' ? 'text-emerald-600' : 'text-gray-400'}`}>
            <div className="relative">
              <ShoppingCart size={20} />
              {cartItems > 0 && (
                <span className="absolute -top-1 -right-1 text-[8px] font-bold bg-rose-600 text-white w-3.5 h-3.5 rounded-full flex items-center justify-center">{cartItems}</span>
              )}
            </div>
            <span className="text-[10px] font-medium">Cart</span>
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Header;

