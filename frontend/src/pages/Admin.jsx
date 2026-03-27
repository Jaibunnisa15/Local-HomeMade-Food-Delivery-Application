import { useEffect, useState } from "react";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [description, setDescription] = useState('');
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPrice, setEditPrice] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const loadRecipes = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.get('http://localhost:5002/api/admin/recipes', { headers });
      // admin route returns array
      setRecipes(Array.isArray(res.data) ? res.data : (res.data.recipes || []));
    } catch (err) {
      console.error('Error fetching admin recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(f);
  };

  const addNew = async (e) => {
    e.preventDefault();
    if (!title || price === '') return alert('Title and price required');
    setAdding(true);
    try {
      const token = localStorage.getItem('token');
      const payload = { title, price: Number(price), image, description };
      await axios.post('http://localhost:5002/api/recipes', payload, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      setTitle(''); setPrice(''); setImage(''); setDescription('');
      loadRecipes();
    } catch (err) {
      console.error('Add recipe failed', err);
      alert('Add failed');
    } finally {
      setAdding(false);
    }
  };

  const startEdit = (r) => {
    setEditingId(r._id);
    setEditTitle(r.title || '');
    setEditPrice(String(r.price || ''));
    setEditDescription(r.description || '');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditTitle(''); setEditPrice(''); setEditDescription('');
  };

  const saveEdit = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const payload = { title: editTitle, price: Number(editPrice), description: editDescription };
      await axios.put(`http://localhost:5002/api/admin/recipes/${id}`, payload, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      cancelEdit();
      loadRecipes();
    } catch (err) {
      console.error('Update failed', err);
      alert('Update failed');
    }
  };

  useEffect(() => {
    loadRecipes();
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoadingOrders(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5003/api/orders', { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      setOrders(res.data.orders || []);
    } catch (err) {
      console.error('Error fetching orders', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const updateStatus = async (id, status) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`http://localhost:5003/api/orders/${id}/status`, { status }, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      loadOrders();
    } catch (err) {
      console.error('Update status failed', err);
      alert('Update failed');
    }
  };

  return (
    <div className="p-6 bg-gradient-to-br from-green-100 to-white min-h-screen">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>

        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">Add New Recipe</h2>
          <form onSubmit={addNew} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="p-3 border rounded" />
            <input placeholder="Price" value={price} onChange={e => setPrice(e.target.value)} className="p-3 border rounded" type="number" />
            <textarea placeholder="Description" value={description} onChange={e => setDescription(e.target.value)} className="p-3 border rounded md:col-span-2" />
            <div className="flex items-center gap-2 md:col-span-2">
              <input type="file" accept="image/*" onChange={e => handleFile(e.target.files && e.target.files[0])} />
              <button type="submit" disabled={adding} className="ml-auto bg-emerald-600 text-white px-4 py-2 rounded">{adding ? 'Adding...' : 'Add Recipe'}</button>
            </div>
          </form>
        </div>

        <div className="bg-white rounded-xl shadow p-6 mb-6">
          <h2 className="text-lg font-semibold mb-3">Orders Management</h2>
          {loadingOrders ? (
            <p>Loading orders...</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr className="text-gray-600">
                    <th className="p-2">Order ID</th>
                    <th className="p-2">User Email</th>
                    <th className="p-2">Address</th>
                    <th className="p-2">Items</th>
                    <th className="p-2">Total</th>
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

        {loading && <p>Loading recipes...</p>}

        {!loading && recipes.length === 0 && (
          <p>No recipes found</p>
        )}

        <div className="grid gap-4">
          {recipes.map((r) => (
            <div key={r._id} className="border p-3 rounded shadow bg-white flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div className="flex-1">
                {editingId === r._id ? (
                  <div className="flex flex-col gap-2">
                    <input value={editTitle} onChange={e => setEditTitle(e.target.value)} className="p-2 border rounded" />
                    <input value={editPrice} onChange={e => setEditPrice(e.target.value)} className="p-2 border rounded" type="number" />
                    <textarea value={editDescription} onChange={e => setEditDescription(e.target.value)} className="p-2 border rounded" />
                  </div>
                ) : (
                  <>
                    <h2 className="font-semibold">{r.title}</h2>
                    <p className="text-sm text-gray-600">{r.description}</p>
                    <p className="mt-1 font-medium">₹{r.price}</p>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button onClick={() => navigate(`/recipes/${r._id}`)} className="px-3 py-1 rounded bg-emerald-500 text-white">View</button>
                {localStorage.getItem('userRole') === 'admin' && (
                  editingId === r._id ? (
                    <>
                      <button onClick={() => saveEdit(r._id)} className="px-3 py-1 rounded bg-emerald-500 text-white">Save</button>
                      <button onClick={cancelEdit} className="px-3 py-1 rounded bg-gray-200">Cancel</button>
                    </>
                  ) : (
                    <>
                      <button onClick={() => startEdit(r)} className="px-3 py-1 rounded bg-yellow-500 text-white">Edit</button>
                      <button onClick={async () => {
                        const confirmed = window.confirm('Delete this recipe?');
                        if (!confirmed) return;
                        try {
                          const token = localStorage.getItem('token');
                          await axios.delete(`http://localhost:5002/api/admin/recipes/${r._id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
                          loadRecipes();
                        } catch (err) {
                          console.error('Delete failed', err);
                          alert('Delete failed');
                        }
                      }} className="px-3 py-1 rounded bg-rose-500 text-white">Delete</button>
                    </>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Admin;
