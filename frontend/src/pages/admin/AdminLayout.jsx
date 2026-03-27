import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { PlusSquare } from 'lucide-react';

const AdminLayout = () => {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <aside className="w-64 bg-white border-r min-h-screen p-4">
          <h3 className="text-xl font-bold mb-6">Admin</h3>
          <nav className="flex flex-col gap-2">
            <NavLink to="/admin" end className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-emerald-100 font-semibold' : 'text-gray-700'}`}>
              Dashboard
            </NavLink>
            <NavLink to="/admin/recipes" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-emerald-100 font-semibold' : 'text-gray-700'}`}>
              Recipes
            </NavLink>
            <NavLink to="/admin/orders" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-emerald-100 font-semibold' : 'text-gray-700'}`}>
              Orders
            </NavLink>
            <NavLink to="/admin/users" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-emerald-100 font-semibold' : 'text-gray-700'}`}>
              Users
            </NavLink>
            <NavLink to="/admin/analytics" className={({isActive}) => `px-3 py-2 rounded ${isActive ? 'bg-emerald-100 font-semibold' : 'text-gray-700'}`}>
              Analytics
            </NavLink>
            <div className="h-px bg-gray-200 my-2"></div>
            <NavLink to="/register?role=admin" className="px-3 py-2 rounded text-emerald-600 hover:bg-emerald-50 font-medium flex items-center gap-2">
              <PlusSquare size={18} />
              Create New Admin
            </NavLink>
          </nav>
        </aside>

        <main className="flex-1 p-6">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
