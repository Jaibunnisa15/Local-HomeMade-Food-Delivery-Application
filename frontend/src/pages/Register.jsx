import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, User as UserIcon, ArrowRight } from 'lucide-react';

const API = '/api';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [adminSecret, setAdminSecret] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const isAdminRequest = params.get('role') === 'admin';

  useEffect(() => {
    if (isAdminRequest) {
      setAdminSecret('adminsecret');
    }
  }, [isAdminRequest]);

  const submit = async (e) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setErrorMsg('Please fill in all fields.');
      return;
    }
    setLoading(true);
    setErrorMsg('');
    try {
      const payload = { 
        name, 
        email, 
        password, 
        adminSecret: adminSecret.trim() 
      };
      const res = await axios.post(`${API}/users/register`, payload);
      if (res.data && res.data.user) {
        const isUserAdmin = res.data.user.role === 'admin';
        alert(`Registered successfully as ${isUserAdmin ? 'an Administrator' : 'a User'}. Please log in.`);
        navigate('/login');
      } else {
        setErrorMsg('Registration failed. Please check your details.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg(err.response?.data?.message || 'Registration failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute top-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-300/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-teal-300/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white relative z-10 animate-slide-up">
        
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-white mb-4 shadow-lg shadow-emerald-500/30">
            <UserIcon size={28} />
          </div>
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">{isAdminRequest ? 'Create Admin' : 'Create Account'}</h2>
          <p className="text-gray-500 mt-2 font-medium">{isAdminRequest ? 'Register a new administrator for the marketplace' : 'Sign up to order delicious home-cooked meals'}</p>
        </div>

        {errorMsg && (
          <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 animate-fade-in text-center">
            {errorMsg}
          </div>
        )}

        <form className="flex flex-col gap-5" onSubmit={submit}>
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-500 transition-colors">
              <UserIcon size={18} />
            </div>
            <input 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all text-sm font-medium" 
              placeholder="Full Name" 
              value={name} 
              onChange={e => setName(e.target.value)} 
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-500 transition-colors">
              <Mail size={18} />
            </div>
            <input 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all text-sm font-medium" 
              placeholder="Email address" 
              type="email"
              value={email} 
              onChange={e => setEmail(e.target.value)} 
            />
          </div>

          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-500 transition-colors">
              <Lock size={18} />
            </div>
            <input 
              className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all text-sm font-medium" 
              placeholder="Password" 
              type="password" 
              value={password} 
              onChange={e => setPassword(e.target.value)} 
            />
          </div>

          {!isAdminRequest && (
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 transition-colors">
                <Lock size={18} />
              </div>
              <input 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white transition-all text-sm font-medium" 
                placeholder="Admin secret (optional)"
                type="password"
                value={adminSecret}
                onChange={e => setAdminSecret(e.target.value)}
              />
              <p className="text-xs text-gray-400 mt-2">Only provide this if you are creating an admin account.</p>
            </div>
          )}

          <button 
            type="submit"
            disabled={loading} 
            className="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-4 py-3.5 rounded-xl font-bold hover:shadow-lg hover:shadow-emerald-500/30 active:scale-[0.98] transition-all mt-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <span className="flex items-center gap-2">{isAdminRequest ? 'Creating Admin...' : 'Creating account...'}</span>
            ) : (
              <>
                <span>{isAdminRequest ? 'Register Admin' : 'Sign up'}</span>
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </>
            )}
          </button>
        </form>

        <p className="mt-8 text-center text-sm font-medium text-gray-500">
          Already have an account?{' '}
          <Link to="/login" className="text-emerald-600 hover:text-emerald-700 underline underline-offset-4 transition-colors">
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
