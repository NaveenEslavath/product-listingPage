// src/components/LoginPage.jsx
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

const Loginpage = ({ closeModal }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [users, setUsers] = useState(() => {
    const savedUsers = localStorage.getItem("users");
    return savedUsers ? JSON.parse(savedUsers) : [];
  });
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");

  const { user, login } = useAuth();
  const navigate = useNavigate();

  //  When user logs in, close modal & navigate
  useEffect(() => {
    if (user) {
      if (closeModal) closeModal(); // close modal version
      navigate("/home"); // navigate always
    }
  }, [user]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const toggleMode = () => {
    setIsLogin((prev) => !prev);
    setMessage("");
    setFormData({ email: "", password: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.email || !formData.password) {
      setMessage(" Please fill in all fields.");
      return;
    }

    if (isLogin) {
      const existingUser = users.find(
        (u) => u.email === formData.email && u.password === formData.password
      );

      if (existingUser) {
        login(formData.email); //  sets user context
        setMessage("Login successful!");
      } else {
        setMessage("Invalid email or password.");
      }
    } else {
      const alreadyExists = users.some((u) => u.email === formData.email);
      if (alreadyExists) {
        setMessage("User already exists. Try logging in.");
      } else {
        const updatedUsers = [...users, formData];
        setUsers(updatedUsers);
        localStorage.setItem("users", JSON.stringify(updatedUsers));
        setMessage("Registered successfully! Please log in.");
        setIsLogin(true);
      }
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-100 to-indigo-200">
      <motion.div
        className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 relative"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 120 }}
      >
        {/* Close Button (only for modal use) */}
        {closeModal && (
          <button
            onClick={closeModal}
            className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 text-xl"
          >
            ✕
          </button>
        )}

        <motion.h2
          key={isLogin ? "login" : "register"}
          className="text-2xl font-semibold text-center text-blue-600 mb-6"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {isLogin ? "Login to Your Account" : "Create an Account"}
        </motion.h2>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="email"
            name="email"
            placeholder="example@mail.com"
            value={formData.email}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={formData.password}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <motion.button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-all"
            whileTap={{ scale: 0.97 }}
          >
            {isLogin ? "Login" : "Register"}
          </motion.button>
        </form>

        {message && (
          <p
            className={`text-center mt-4 text-sm ${
              message.includes("included")
                ? "text-green-600"
                : message.includes("not included")
                ? "text-yellow-600"
                : "text-red-600"
            }`}
          >
            {message}
          </p>
        )}

        <motion.p
          className="text-center mt-6 text-blue-600 text-sm cursor-pointer hover:underline"
          onClick={toggleMode}
          whileHover={{ scale: 1.05 }}
        >
          {isLogin
            ? "Don’t have an account? Register"
            : "Already have an account? Login"}
        </motion.p>
      </motion.div>
    </div>
  );
};

export default Loginpage;
