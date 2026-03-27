import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';

const Recipes = () => {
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
  const [selected, setSelected] = useState(new Set());
  const navigate = useNavigate();

  const loadRecipes = async () => {
    setLoading(true);
    try {
      const token = localStorage.getItem('token');
      const headers = token ? { Authorization: `Bearer ${token}` } : {};
      const res = await axios.get('http://localhost:5002/api/admin/recipes', { headers });
      const data = Array.isArray(res.data) ? res.data : (res.data.recipes || []);
      setRecipes(data);
    } catch (err) {
      console.error('Error fetching admin recipes:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadRecipes(); }, []);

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

  const cancelEdit = () => { setEditingId(null); setEditTitle(''); setEditPrice(''); setEditDescription(''); };

  const saveEdit = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const payload = { title: editTitle, price: Number(editPrice), description: editDescription };
      await axios.put(`http://localhost:5002/api/admin/recipes/${id}`, payload, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
      cancelEdit(); loadRecipes();
    } catch (err) { console.error('Update failed', err); alert('Update failed'); }
  };

  const toggleSelect = (id) => {
    const s = new Set(selected);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelected(s);
  };

  const bulkDelete = async () => {
    if (selected.size === 0) return alert('No items selected');
    if (!window.confirm(`Delete ${selected.size} recipes?`)) return;
    try {
      const token = localStorage.getItem('token');
      await Promise.all(Array.from(selected).map(id => axios.delete(`http://localhost:5002/api/admin/recipes/${id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} })));
      setSelected(new Set());
      loadRecipes();
    } catch (err) { console.error('Bulk delete failed', err); alert('Bulk delete failed'); }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Recipes</h1>

      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-8 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-16 -mt-16 pointer-events-none"></div>
        
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center text-lg">+</span>
          Add New Dish
        </h2>
        
        <form onSubmit={addNew} className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Dish Name</label>
            <input 
              placeholder="e.g. Homemade Paneer Tikka" 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium text-gray-700" 
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Price (₹)</label>
            <input 
              placeholder="0.00" 
              value={price} 
              onChange={e => setPrice(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium text-gray-700" 
              type="number" 
            />
          </div>

          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Description</label>
            <textarea 
              placeholder="Describe the ingredients and taste..." 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 min-h-[120px] outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-medium text-gray-700" 
            />
          </div>

          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 md:col-span-2 pt-2">
            <div className="flex flex-col gap-2 w-full md:w-auto">
              <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Dish Image</label>
              <div className="relative group">
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={e => handleFile(e.target.files && e.target.files[0])} 
                  className="hidden" 
                  id="dish-image-upload"
                />
                <label 
                  htmlFor="dish-image-upload"
                  className="flex items-center gap-3 px-5 py-3 bg-gray-50 border border-dashed border-gray-200 rounded-2xl cursor-pointer group-hover:bg-emerald-50 group-hover:border-emerald-200 transition-all"
                >
                  <div className="w-8 h-8 bg-white rounded-lg shadow-sm flex items-center justify-center text-gray-400 group-hover:text-emerald-500">
                    <svg size={18} fill="none" stroke="currentColor" viewBox="0 0 24 24" className="w-5 h-5"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
                  </div>
                  <span className="text-sm font-semibold text-gray-500 group-hover:text-emerald-700">
                    {image ? 'Image selected ✅' : 'Choose a stunning photo'}
                  </span>
                </label>
              </div>
            </div>
            
            <button 
              type="submit" 
              disabled={adding} 
              className="w-full md:w-auto bg-gradient-to-r from-emerald-600 to-teal-500 text-white px-8 py-3.5 rounded-2xl font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 active:scale-95 transition-all text-sm flex items-center justify-center gap-2"
            >
              {adding ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>Creating Dish...</span>
                </>
              ) : (
                <>
                  <span>Publish Dish</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"></path></svg>
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">All Recipes</h2>
        <div>
          <button onClick={bulkDelete} className="px-3 py-1 bg-rose-500 text-white rounded mr-2">Delete Selected</button>
        </div>
      </div>

      {loading ? <p>Loading...</p> : (
        <div className="grid gap-4">
          {recipes.map(r => (
            <div key={r._id} className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row md:items-center justify-between gap-6 group">
              <div className="flex items-start gap-5 flex-1">
                <div className="pt-1">
                  <input 
                    type="checkbox" 
                    checked={selected.has(r._id)} 
                    onChange={() => toggleSelect(r._id)}
                    className="w-5 h-5 rounded-lg border-gray-200 text-emerald-500 focus:ring-emerald-500/20 transition-all cursor-pointer" 
                  />
                </div>
                
                <div className="flex-1">
                  {editingId === r._id ? (
                    <div className="space-y-4 max-w-xl">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Title</label>
                        <input 
                          value={editTitle} 
                          onChange={e => setEditTitle(e.target.value)} 
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-semibold text-gray-700" 
                        />
                      </div>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Price (₹)</label>
                          <input 
                            type="number"
                            value={editPrice} 
                            onChange={e => setEditPrice(e.target.value)} 
                            className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all font-semibold text-gray-700" 
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest ml-1">Description</label>
                        <textarea 
                          value={editDescription} 
                          onChange={e => setEditDescription(e.target.value)} 
                          className="w-full bg-gray-50 border border-gray-100 rounded-xl px-4 py-2.5 outline-none focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 transition-all text-sm text-gray-600 min-h-[80px]" 
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 group-hover:text-emerald-700 transition-colors uppercase tracking-tight">{r.title}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-emerald-600 font-bold text-lg">₹{r.price}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span className="text-gray-400 text-sm font-medium">Main Course</span>
                      </div>
                      {r.description && (
                        <p className="text-gray-500 text-sm mt-2 line-clamp-1 leading-relaxed">
                          {r.description}
                        </p>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button 
                  onClick={() => navigate(`/recipes/${r._id}`)} 
                  className="p-2.5 rounded-xl bg-gray-50 text-gray-400 hover:text-emerald-600 hover:bg-emerald-50 transition-all"
                  title="View Details"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                </button>
                
                {localStorage.getItem('userRole') === 'admin' && (
                  editingId === r._id ? (
                    <div className="flex gap-2"> 
                      <button 
                        onClick={() => saveEdit(r._id)} 
                        className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 active:scale-95 transition-all text-sm"
                      >
                        Save
                      </button>
                      <button 
                        onClick={cancelEdit} 
                        className="px-6 py-2.5 rounded-xl bg-gray-100 text-gray-600 font-bold hover:bg-gray-200 active:scale-95 transition-all text-sm"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => startEdit(r)} 
                        className="p-2.5 rounded-xl bg-amber-50 text-amber-600 hover:bg-amber-100 transition-all shadow-sm"
                        title="Edit Recipe"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path></svg>
                      </button>
                      <button 
                        onClick={async () => {
                          if (!window.confirm('Are you sure you want to delete this recipe?')) return;
                          try {
                            const token = localStorage.getItem('token');
                            await axios.delete(`http://localhost:5002/api/admin/recipes/${r._id}`, { headers: token ? { Authorization: `Bearer ${token}` } : {} });
                            loadRecipes();
                          } catch (err) { console.error('Delete failed', err); alert('Delete failed'); }
                        }} 
                        className="p-2.5 rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-100 transition-all shadow-sm"
                        title="Delete Recipe"
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
                      </button>
                    </div>
                  )
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Recipes;
