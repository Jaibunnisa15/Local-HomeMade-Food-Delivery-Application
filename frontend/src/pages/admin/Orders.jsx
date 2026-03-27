import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5003/api/orders', { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      setOrders(res.data.orders || res.data || []);
    } catch (err) {
      console.error('Error fetching orders', err);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadOrders(); }, []);

  const updateStatus = async (id, status, paid = undefined) => {
    try {
      const token = localStorage.getItem('token');
      const payload = { status };
      if (paid !== undefined) payload.paid = paid;
      if (status === 'delivered') payload.paid = true;

      await axios.put(`http://localhost:5003/api/orders/${id}/status`, payload, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      loadOrders();
    } catch (err) { console.error('Update status failed', err); alert('Update failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Orders</h1>

      {loading ? <p>Loading orders...</p> : (
        <div className="overflow-x-auto bg-white rounded p-4 shadow">
          <table className="w-full text-sm text-left">
            <thead>
              <tr className="text-gray-600">
                  <th className="p-2">Order ID</th>
                  <th className="p-2">User Email</th>
                  <th className="p-2">Address</th>
                  <th className="p-2">Items</th>
                  <th className="p-2">Total</th>
                  <th className="p-2">Payment</th>
                  <th className="p-2">Status</th>
                  <th className="p-2">Actions</th>
                </tr>
            </thead>
            <tbody>
              {orders.map(o => (
                <tr key={o._id} className="border-t">
                  <td className="p-2 align-top">{o._id}</td>
                  <td className="p-2 align-top">{o.userEmail || 'Unknown'}</td>
                  <td className="p-2 align-top">{o.address || '-'}</td>
                  <td className="p-2 align-top">{o.recipeTitle || o.recipeId} x{o.quantity}</td>
                  <td className="p-2 align-top">₹{o.totalPrice}</td>
                  <td className="p-2 align-top">
                    {o.paid ? (
                      <div className="text-sm text-emerald-700 font-semibold">Paid</div>
                    ) : (
                      <div className="text-sm text-rose-600 font-medium">Not paid</div>
                    )}
                    {o.paymentInfo && (
                      <div className="text-xs text-gray-500 mt-1">{o.paymentInfo.method || ''} {o.paymentInfo.transactionId ? `• ${o.paymentInfo.transactionId}` : ''}</div>
                    )}
                  </td>
                  <td className="p-2 align-top">
                    <select value={o.status} onChange={(e) => updateStatus(o._id, e.target.value)} className="p-2 border rounded">
                      <option value="placed">Pending</option>
                      <option value="preparing">Preparing</option>
                      <option value="delivered">Delivered</option>
                    </select>
                  </td>
                  <td className="p-2 align-top">
                    <button onClick={() => updateStatus(o._id, 'preparing')} className="px-3 py-1 bg-yellow-500 text-white rounded mr-2">Preparing</button>
                    <button onClick={() => updateStatus(o._id, 'delivered')} className="px-3 py-1 bg-emerald-600 text-white rounded">Delivered</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Orders;
