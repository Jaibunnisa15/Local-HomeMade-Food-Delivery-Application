import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { Camera, Image as ImageIcon, IndianRupee, FileText, Check, AlertCircle } from 'lucide-react';
import Spinner from '../components/Spinner';

const API = '/api';

const AddRecipe = () => {
  const [title, setTitle] = useState('');
  const [price, setPrice] = useState('');
  const [image, setImage] = useState('');
  const [category, setCategory] = useState("Non-Veg");
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    handleFile(f);
  };

  const handleFile = (f) => {
    if (!f) return;
    if (!f.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result);
    reader.readAsDataURL(f);
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!title || !price || !description) {
      setErrorMsg('Please fill in all required fields');
      return;
    }
    
    setErrorMsg('');
    setLoading(true);
    
    try {
      const createdBy = localStorage.getItem('userId') || 'anonymous';
      const token = localStorage.getItem('token');
      
      const payload = { 
        title, 
        price: Number(price), 
        image, 
        description, 
        category,
        createdBy 
      };
      
      const res = await axios.post(`${API}/recipes`, payload, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      
      if (res.data && res.data.recipe) {
        setSuccess(true);
        setTimeout(() => navigate('/'), 2000);
      } else {
        setErrorMsg('Failed to add recipe. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('Server error. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 py-12 px-4">
      <div className="app-container max-w-3xl">
        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden animate-slide-up">
          
          <div className="bg-gradient-to-r from-emerald-600 to-teal-500 p-8 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <h2 className="text-3xl font-extrabold tracking-tight relative z-10 flex items-center gap-3">
              <Camera size={32} className="opacity-90" />
              Add New Recipe
            </h2>
            <p className="mt-2 text-emerald-50 font-medium relative z-10 opacity-90 text-lg">
              Share your homemade masterpiece with the community
            </p>
          </div>

          <div className="p-8">
            {errorMsg && (
              <div className="mb-6 flex items-center gap-3 p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium border border-red-100 animate-fade-in">
                <AlertCircle size={20} className="flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            {success && (
              <div className="mb-6 flex items-center gap-3 p-4 bg-emerald-50 text-emerald-700 rounded-xl text-sm font-semibold border border-emerald-100 animate-fade-in">
                <Check size={20} className="flex-shrink-0" />
                <span>Recipe added successfully! Redirecting...</span>
              </div>
            )}

            <form onSubmit={submit} className="flex flex-col gap-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-1.5">
                    Dish Name <span className="text-red-500">*</span>
                  </label>
                  <input 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3.5 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white outline-none transition-all font-medium text-gray-900" 
                    placeholder="E.g. Spicy Chicken Curry" 
                    value={title} 
                    onChange={e => setTitle(e.target.value)} 
                    required
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-1.5">
                    Price (₹) <span className="text-red-500">*</span>
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-emerald-500 transition-colors">
                      <IndianRupee size={18} />
                    </div>
                    <input 
                      type="number"
                      className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white outline-none transition-all font-medium text-gray-900" 
                      placeholder="E.g. 250" 
                      value={price} 
                      onChange={e => setPrice(e.target.value)} 
                      min="1"
                      required
                    />
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-1.5">
                  Category
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Veg', 'Non-Veg', 'Fast Food'].map(cat => (
                    <button
                      type="button"
                      key={cat}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all border ${
                        category === cat 
                          ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' 
                          : 'bg-white border-gray-200 text-gray-600 hover:bg-gray-50 hover:border-emerald-200'
                      }`}
                      onClick={() => setCategory(cat)}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-1.5">
                  Food Image <span className="text-gray-400 font-normal">(Optional)</span>
                </label>
                <div 
                  className={`border-2 border-dashed ${image ? 'border-emerald-400 bg-emerald-50/30' : 'border-gray-200 bg-gray-50 hover:bg-emerald-50 hover:border-emerald-200'} rounded-2xl p-2 transition-colors relative overflow-hidden group`}
                  onDragOver={handleDragOver}
                  onDrop={handleDrop}
                >
                  <label className="flex flex-col items-center justify-center gap-3 cursor-pointer w-full h-48">
                    <input type="file" accept="image/*" className="hidden" onChange={e => handleFile(e.target.files && e.target.files[0])} />
                    
                    {!image && (
                      <div className="flex flex-col items-center text-center animate-fade-in">
                        <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center text-emerald-500 mb-3 group-hover:scale-110 transition-transform duration-300">
                          <ImageIcon size={28} />
                        </div>
                        <span className="font-semibold text-gray-700 text-base">Click to upload or drag & drop</span>
                        <span className="text-sm text-gray-400 mt-1">SVG, PNG, JPG or GIF (max. 5MB)</span>
                      </div>
                    )}
                    
                    {image && (
                      <div className="absolute inset-0 w-full h-full p-2">
                        <div className="w-full h-full rounded-xl overflow-hidden relative">
                          <img src={image} alt="preview" className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                            <span className="text-white font-semibold bg-black/50 px-4 py-2 rounded-full backdrop-blur-sm mx-auto">Change Image</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </label>
                </div>
              </div>

              <div className="flex flex-col gap-1.5 mt-2">
                <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-1.5">
                  Description <span className="text-red-500">*</span>
                </label>
                <div className="relative group">
                  <div className="absolute top-4 left-0 pl-4 flex items-start pointer-events-none text-gray-400 group-focus-within:text-emerald-500 transition-colors">
                    <FileText size={18} />
                  </div>
                  <textarea 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-12 pr-4 py-3.5 focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 focus:bg-white outline-none transition-all font-medium text-gray-900 resize-y min-h-[120px]" 
                    placeholder="Describe the ingredients, cooking method, and what makes it special..." 
                    value={description} 
                    onChange={e => setDescription(e.target.value)} 
                    required
                  />
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 mt-2 flex justify-end">
                <button 
                  type="submit" 
                  disabled={loading || success}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/40 transition-all active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      <span>Saving...</span>
                    </>
                  ) : success ? (
                    <>
                      <Check size={20} />
                      <span>Added!</span>
                    </>
                  ) : (
                    <span>Publish Recipe</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddRecipe;
