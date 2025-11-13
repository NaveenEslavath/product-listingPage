import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import LoginPage from "./LoginPage";
import { useAuth } from "./AuthContext";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "./CartContext";
import cartIcon from "../assets/shopping-cart.png";

const Header = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);
  const { user, logout } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();
  const dropdownRef = useRef(null);

  //  Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  //Logout handler
  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate("/"); // Redirect to landing page
  };

  // Dropdown toggle
  const handleProfileClick = () => {
    setShowDropdown((prev) => !prev);
  };

  //  Open login modal
  const handleLoginClick = () => {
    setShowDropdown(false);
    setShowLogin(true);
  };

  //  Navigate to cart
  const handleCartClick = () => {
    navigate("/cart");
  };

  return (
    <>
      {/* Header */}
      <header className="flex p-3 justify-between items-center bg-white shadow-md border-b border-gray-200 relative">
        {/*  Logo Section */}
        <div
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img src={logo} alt="logo" className="h-12 w-12 object-contain" />
          <h1 className="text-xl font-semibold text-blue-600">
            Product Listing
          </h1>
        </div>

        {/*  Right Section (Cart + Profile) */}
        <div className="flex items-center gap-6">
          {/*  Cart Icon */}
          <div
            className="relative cursor-pointer"
            onClick={handleCartClick}
            title="Go to Cart"
          >
            {/*  Cart Icon (Image inside Button) */}
<button
  onClick={handleCartClick}
  title="Go to Cart"
  className="relative bg-transparent border-none cursor-pointer hover:scale-110 transition-transform"
>
  <img
    src={cartIcon}
    alt="Cart"
    className="h-7 w-7 object-contain"
  />

  {/*  Cart item count */}
  {cartItems.length > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
      {cartItems.length}
    </span>
  )}
</button>
          </div>

          {/*  Profile Icon + Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleProfileClick}
              className="bg-gray-200 p-2 rounded-full cursor-pointer hover:bg-gray-300 transition flex items-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6 text-gray-700"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M5.121 17.804A13.937 13.937 0 0112 15c2.485 0 4.78.607 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              {user && (
                <span className="ml-2 text-sm font-medium text-gray-700">
                  {user.split("@")[0]}
                </span>
              )}
            </motion.div>

            {/* Dropdown Menu */}
            <AnimatePresence>
              {showDropdown && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 mt-2 w-44 bg-white shadow-lg border rounded-lg z-50"
                >
                  <div className="flex flex-col text-gray-700">
                    {user ? (
                      <button
                        onClick={handleLogout}
                        className="px-4 py-2 text-left hover:bg-gray-100 transition-all"
                      >
                         Logout
                      </button>
                    ) : (
                      <button
                        onClick={handleLoginClick}
                        className="px-4 py-2 text-left hover:bg-gray-100 transition-all"
                      >
                         Login / Register
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/*  Login Modal */}
      {showLogin && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <LoginPage closeModal={() => setShowLogin(false)} />
        </div>
      )}
    </>
  );
};

export default Header;
