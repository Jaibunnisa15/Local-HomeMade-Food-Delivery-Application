import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import { Star, MessageSquare } from 'lucide-react';
import Spinner from '../components/Spinner';

const API = '/api';

const RecipeDetail = () => {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await axios.get(`${API}/recipes/${id}`);
        setRecipe(res.data.recipe || res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const submitReview = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    const userId = localStorage.getItem('userId');
    const userName = localStorage.getItem('userName');
    
    if (!token || !userId) {
      alert("Please login to submit a review.");
      return;
    }

    try {
      setSubmitting(true);
      const res = await axios.post(`${API}/recipes/${id}/reviews`, {
        userId,
        userName,
        rating,
        comment
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      setRecipe(res.data.recipe);
      setComment('');
      setRating(5);
      alert("Review submitted successfully!");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to submit review.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <div className="app-container mt-20"><Spinner /></div>;
  if (!recipe) return <div className="app-container mt-20">Recipe not found</div>;

  const defaultImage = "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80";
  const imageToUse = recipe.image || defaultImage;

  return (
    <div className="app-container mt-20">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="h-64 md:h-96 bg-gray-100" style={{ backgroundImage: `url(${imageToUse})`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">{recipe.title}</h1>
          <div className="flex items-center gap-4 mb-4">
            <div className="text-emerald-600 font-semibold text-lg">₹{recipe.price}</div>
            <div className="flex items-center gap-1 bg-amber-50 px-3 py-1 rounded-full border border-amber-100">
              <Star size={16} className="text-amber-500 fill-amber-500" />
              <span className="text-sm font-bold text-amber-900">{recipe.averageRating ? recipe.averageRating.toFixed(1) : (recipe.rating || 4.5)}</span>
              <span className="text-xs text-amber-700 ml-1">({recipe.numReviews || 0} reviews)</span>
            </div>
          </div>
          <p className="text-gray-700 mb-6 leading-relaxed">{recipe.description}</p>
          <div className="mt-6">
            <h3 className="font-semibold mb-2">Instructions</h3>
            <p className="text-sm text-gray-600">(Seller-provided instructions will appear here.)</p>
          </div>
        </div>
      </div>

      <div className="mt-8 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-20">
        <div className="p-6 md:p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <MessageSquare className="text-emerald-500" />
            Reviews & Ratings
          </h2>

          {/* Review Form */}
          <div className="bg-slate-50 rounded-xl p-6 mb-8 border border-gray-100">
            <h3 className="font-semibold text-gray-800 mb-4">Write a Review</h3>
            <form onSubmit={submitReview}>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      className="focus:outline-none transition-transform hover:scale-110"
                    >
                      <Star 
                        size={28} 
                        className={star <= rating ? "text-amber-500 fill-amber-500" : "text-gray-300"} 
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Comment</label>
                <textarea
                  rows="3"
                  className="w-full bg-white border border-gray-200 rounded-xl p-3 outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                  placeholder="Share your thoughts about this completely homemade dish..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  required
                ></textarea>
              </div>
              <button 
                type="submit" 
                disabled={submitting}
                className="bg-gradient-to-r from-emerald-600 to-teal-500 text-white font-semibold py-2.5 px-6 rounded-xl shadow-md hover:shadow-lg transition-all disabled:opacity-70"
              >
                {submitting ? 'Submitting...' : 'Post Review'}
              </button>
            </form>
          </div>

          {/* Reviews List */}
          <div className="space-y-6">
            {!recipe.reviews || recipe.reviews.length === 0 ? (
              <p className="text-gray-500 italic text-center py-4">No reviews yet. Be the first to review!</p>
            ) : (
              recipe.reviews.map((rev, index) => (
                <div key={rev._id || index} className="border-b border-gray-100 pb-6 last:border-0">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
                        {rev.userName ? rev.userName.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <div>
                        <div className="font-semibold text-gray-900">{rev.userName || 'User'}</div>
                        <div className="text-xs text-gray-500">{new Date(rev.createdAt || Date.now()).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-md">
                      <Star size={14} className="text-amber-500 fill-amber-500" />
                      <span className="text-sm font-bold text-amber-900">{rev.rating}</span>
                    </div>
                  </div>
                  <p className="text-gray-700 mt-3 pl-13 text-sm leading-relaxed">{rev.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
