import React from "react";
import { useCart } from "./CartContext";

const Cart = () => {
  const { cartItems, addToCart, removeFromCart, deleteFromCart, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="flex justify-center items-center h-screen text-gray-500">
        <h2>Your cart is empty</h2>
      </div>
    );
  }

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h2 className="text-2xl font-bold mb-4 text-center">Your Cart</h2>

      <div className="max-w-3xl mx-auto bg-white rounded-lg shadow p-4">
        {cartItems.map((item) => (
          <div
            key={item.id}
            className="flex justify-between items-center border-b py-3"
          >
            <div className="flex items-center gap-3">
              <img
                src={item.image}
                alt={item.title}
                className="w-12 h-12 object-cover rounded"
              />
              <div>
                <h3 className="font-semibold text-sm">{item.title}</h3>
                <p className="text-gray-500 text-xs">${item.price * item.quantity}</p>
                <div className="flex items-center gap-2 mt-1">
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="bg-yellow-400 text-white px-2 py-1 text-xs rounded hover:bg-yellow-500"
                  >
                    −
                  </button>
                  <span className="text-sm font-medium">{item.quantity}</span>
                  <button
                    onClick={() => addToCart(item)}
                    className="bg-green-500 text-white px-2 py-1 text-xs rounded hover:bg-green-600"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => deleteFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 text-xs rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          </div>
        ))}

        <div className="flex justify-between items-center mt-4">
          <button
            onClick={clearCart}
            className="text-red-500 text-sm hover:underline"
          >
            Clear Cart
          </button>
          <p className="font-semibold text-gray-700">
            Total Items: {cartItems.reduce((acc, item) => acc + item.quantity, 0)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
