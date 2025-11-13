// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

//  Components
import Header from "./components/Header";
import LandingPage from "./components/LandingPage";
import Home from "./components/Home";
import LoginPage from "./components/LoginPage";
import ProtectedRoute from "./components/ProtectedRoute";
import Cart from "./components/Cart"; //  optional cart page

//  Context Providers
import { AuthProvider } from "./components/AuthContext";
import { CartProvider } from "./components/CartContext";

function App() {
  return (
    //  AuthProvider handles login/logout and user authentication
    <AuthProvider>
      {/*  CartProvider keeps track of cart items globally */}
      <CartProvider>
        {/*  Header is always visible on all pages */}
        <Header />

        {/*  Route setup */}
        <Routes>
          {/* Landing Page — visible to everyone */}
          <Route path="/" element={<LandingPage />} />

          {/* Login Page */}
          <Route path="/login" element={<LoginPage />} />

          {/* Home Page — protected, visible only when logged in */}
          <Route
            path="/home"
            element={
              <ProtectedRoute>
                <Home />
              </ProtectedRoute>
            }
          />

          
          <Route path="/cart" element={<Cart />} />
        </Routes>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
