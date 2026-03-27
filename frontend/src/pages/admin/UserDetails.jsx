import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, User, Mail, Shield, MapPin, CreditCard, ShoppingBag, Save, Loader2 } from 'lucide-react';

const UserDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  // Edit states
  const [address, setAddress] = useState('');
  const [role, setRole] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const token = localStorage.getItem('token');
        const headers = { Authorization: token ? `Bearer ${token}` : '' };
        
        // Fetch user from USER_SERVICE (5001) and orders from ORDER_SERVICE (5003) via API_GATEWAY (4000)
        // Note: The API_GATEWAY routes /api/users to 5001 and /api/orders to 5003
        const [userRes, ordersRes] = await Promise.all([
          axios.get(`/api/users/${id}`, { headers }),
          axios.get(`http://localhost:5003/api/orders/${id}`, { headers })
        ]);

        setUser(userRes.data);
        setAddress(userRes.data.address || '');
        setRole(userRes.data.role || 'user');
        setOrders(ordersRes.data.orders || ordersRes.data || []);
      } catch (err) {
        console.error('Error fetching user data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSave = async () => {
    setSaving(true);
    setMessage('');
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put(`/api/users/${id}`, 
        { address, role }, 
        { headers: { Authorization: token ? `Bearer ${token}` : '' } }
      );
      setUser(res.data.user);
      setMessage('User information updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Update failed:', err);
      setMessage('Failed to update user information.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="animate-spin text-emerald-500 mb-4" size={40} />
        <p className="text-gray-500 font-medium">Loading user details...</p>
      </div>
    );
  }

  if (!user) return <div className="text-center p-10 bg-red-50 text-red-600 rounded-xl">User not found.</div>;

  return (
    <div className="max-w-5xl mx-auto pb-10">
      <button 
        onClick={() => navigate('/admin/users')}
        className="flex items-center gap-2 text-gray-500 hover:text-emerald-600 font-medium mb-6 transition-colors"
      >
        <ArrowLeft size={20} />
        Back to Users
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-col items-center text-center mb-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-50 rounded-full flex items-center justify-center text-emerald-600 mb-4">
                <User size={40} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900">{user.name}</h2>
              <p className="text-gray-500 text-sm">{user.email}</p>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm">
                  <Shield size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Role</p>
                  <select 
                    value={role} 
                    onChange={(e) => setRole(e.target.value)}
                    className="text-sm font-semibold text-gray-700 bg-transparent outline-none cursor-pointer"
                  >
                    <option value="user">User</option>
                    <option value="admin">Administrator</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-2xl">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-gray-400 shadow-sm">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">Contact</p>
                  <p className="text-sm font-semibold text-gray-700 truncate max-w-[150px]">{user.email}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-emerald-900 text-white rounded-3xl p-6 shadow-lg shadow-emerald-900/20">
            <h3 className="font-bold text-lg mb-2">Admin Note</h3>
            <p className="text-emerald-100/80 text-sm leading-relaxed">
              Use this dashboard to manage user roles and delivery addresses. Changes take effect immediately.
            </p>
          </div>
        </div>

        {/* Content Tabs */}
        <div className="lg:col-span-2 space-y-6">
          {/* Address & Payment */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                <MapPin className="text-emerald-500" size={24} />
                Delivery Information
              </h3>
              <button 
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-2 bg-emerald-600 text-white px-5 py-2.5 rounded-2xl font-bold hover:bg-emerald-700 transition-all disabled:opacity-50"
              >
                {saving ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />}
                {saving ? 'Saving...' : 'Save Changes'}
              </button>
            </div>

            {message && (
              <div className={`mb-6 p-4 rounded-2xl text-sm font-medium border ${message.includes('success') ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-red-50 text-red-700 border-red-100'}`}>
                {message}
              </div>
            )}

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Default Delivery Address</label>
                <textarea 
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="No address provided yet"
                  className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-4 min-h-[100px] outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all text-gray-700 font-medium"
                />
              </div>

              <div>
                <h4 className="text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                  <CreditCard size={18} className="text-gray-400" />
                  Saved Payment Methods
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {user.paymentMethods && user.paymentMethods.length > 0 ? (
                    user.paymentMethods.map((pm, idx) => (
                      <div key={idx} className="p-4 border border-gray-100 rounded-2xl bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-white rounded-xl shadow-sm flex items-center justify-center">
                            <CreditCard className="text-emerald-500" size={20} />
                          </div>
                          <div>
                            <p className="text-xs font-bold text-gray-900 capitalize">{pm.provider} {pm.type}</p>
                            <p className="text-[10px] text-gray-500 font-medium">•••• •••• •••• {pm.last4}</p>
                          </div>
                        </div>
                        {pm.isDefault && <span className="bg-emerald-100 text-emerald-700 text-[10px] px-2 py-0.5 rounded-full font-bold">Default</span>}
                      </div>
                    ))
                  ) : (
                    <div className="col-span-2 py-4 px-6 border border-dashed border-gray-200 rounded-2xl text-gray-400 text-center text-sm italic">
                      No saved payment methods
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Order History */}
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2 mb-6">
              <ShoppingBag className="text-emerald-500" size={24} />
              Recent Orders
            </h3>

            <div className="space-y-4">
              {orders.length > 0 ? (
                orders.map((o) => (
                  <div key={o._id} className="p-4 border border-gray-100 rounded-2xl hover:bg-gray-50 transition-colors flex items-center justify-between cursor-pointer group">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center group-hover:bg-emerald-100 transition-colors">
                        <ShoppingBag className="text-gray-400 group-hover:text-emerald-600" size={20} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">{o.recipeTitle || 'Multiple Items'}</p>
                        <p className="text-[10px] text-gray-400 font-medium">{new Date(o.createdAt).toLocaleDateString()} • {o._id.substring(0, 8)}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-gray-900">₹{o.totalPrice}</p>
                      <span className={`text-[10px] font-bold uppercase tracking-wider ${
                        o.status === 'delivered' ? 'text-emerald-600' : 
                        o.status === 'preparing' ? 'text-yellow-600' : 'text-rose-600'
                      }`}>
                        {o.status}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-10 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                  <ShoppingBag size={40} className="mx-auto text-gray-200 mb-3" />
                  <p className="text-gray-400 text-sm font-medium">No orders found for this user.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
