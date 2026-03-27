import React from 'react';
import { useNavigate } from 'react-router-dom';

const RoleSelect = () => {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md text-center">
        <h2 className="text-2xl font-bold mb-6">Continue as</h2>
        <div className="grid gap-4">
          <button onClick={() => navigate('/login?role=admin')} className="py-3 px-4 rounded-xl bg-emerald-600 text-white font-semibold">Admin</button>
          <button onClick={() => navigate('/login?role=user')} className="py-3 px-4 rounded-xl bg-gray-100 text-gray-800 font-semibold">User</button>
        </div>
        <p className="text-xs text-gray-500 mt-6">Choose Admin to manage recipes and orders. Use User to browse and order food.</p>
      </div>
    </div>
  );
};

export default RoleSelect;
