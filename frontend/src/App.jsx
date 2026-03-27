import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home.jsx";
import Orders from "./pages/Orders.jsx";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import RoleSelect from "./pages/RoleSelect.jsx";
import AddRecipe from "./pages/AddRecipe.jsx";
import RecipeDetail from "./pages/RecipeDetail.jsx";
import Cart from "./pages/Cart.jsx";
import Checkout from "./pages/Checkout.jsx";
import RequireAdmin from "./components/RequireAdmin.jsx";
import AdminLayout from "./pages/admin/AdminLayout.jsx";
import Recipes from "./pages/admin/Recipes.jsx";
import OrdersAdmin from "./pages/admin/Orders.jsx";
import UsersAdmin from "./pages/admin/Users.jsx";
import UserDetails from "./pages/admin/UserDetails.jsx";
import Analytics from "./pages/admin/Analytics.jsx";

import Header from "./components/Header.jsx";

function App() {
  const [token, setToken] = React.useState(localStorage.getItem('token'));

  // Sync state if localStorage changes (e.g., from other tabs or manual login)
  React.useEffect(() => {
    const handleStorageChange = () => {
      setToken(localStorage.getItem('token'));
    };
    window.addEventListener('storage', handleStorageChange);
    // Also poll for changes because simple navigate() doesn't fire 'storage' event in same window
    const interval = setInterval(() => {
      const currentToken = localStorage.getItem('token');
      if (currentToken !== token) setToken(currentToken);
    }, 500);
    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(interval);
    };
  }, [token]);

  if (!token) {
    // Not authenticated: show role select -> login/register
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RoleSelect />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<RoleSelect />} />
        </Routes>
      </BrowserRouter>
    );
  }

  return (
    <BrowserRouter>
      <Header />
      <main className="app-container main-offset">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/add-recipe" element={<RequireAdmin><AddRecipe /></RequireAdmin>} />
          <Route path="/recipes/:id" element={<RecipeDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/admin" element={<RequireAdmin><AdminLayout /></RequireAdmin>}>
            <Route index element={<Analytics />} />
            <Route path="recipes" element={<Recipes />} />
            <Route path="orders" element={<OrdersAdmin />} />
            <Route path="users" element={<UsersAdmin />} />
            <Route path="users/:id" element={<UserDetails />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;