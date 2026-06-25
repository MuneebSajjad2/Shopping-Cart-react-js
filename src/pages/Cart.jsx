import React, { useState } from "react";
import { useContext } from "react";
import ProductContext from "../context/productContext";
import { Link } from "react-router-dom";

const Cart = () => {
  const { cartProducts, removeFromCart, addToCart, decreaseQty } =
    useContext(ProductContext);

  const totalAmount = cartProducts.reduce((acc, p) => {
    return acc + p.price * (p.quantity || 0);
  }, 0);

  console.log(totalAmount);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      {cartProducts.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border border-dashed border-gray-300">
          <p className="text-gray-500 mb-4">Your cart is currently empty.</p>
          <Link to="/" className="text-indigo-600 hover:text-indigo-500 font-medium">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Products List */}
          <div className="lg:col-span-2 space-y-4">
            {cartProducts.map((p) => {
              return (
                <div
                  key={p.id}
                  className="flex flex-col sm:flex-row items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100 gap-4"
                >
                  {/* Product Image & Info */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                    <img 
                      src={p.image} 
                      alt={p.name}
                      className="w-24 h-24 object-cover rounded-lg bg-gray-100" 
                    />
                    <div className="text-center sm:text-left">
                      <h3 className="font-semibold text-gray-800 text-lg">{p.name}</h3>
                      <p className="text-gray-500 font-medium mt-1">
                        ${p.price} each
                      </p>
                    </div>
                  </div>

                  {/* Quantity Actions & Price */}
                  <div className="flex flex-col sm:items-end justify-between gap-3 w-full sm:w-auto">
                    <div className="text-lg font-bold text-gray-900 text-center sm:text-right">
                      Total: ${p.price * p.quantity}
                    </div>
                    
                    <div className="flex items-center justify-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                        <button 
                          onClick={() => decreaseQty(p)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-200 transition rounded-l-lg font-bold"
                        >
                          -
                        </button>
                        <span className="px-3 font-semibold text-gray-800 min-w-[24px] text-center">
                          {p.quantity}
                        </span>
                        <button 
                          onClick={() => addToCart(p)}
                          className="px-3 py-1 text-gray-600 hover:bg-gray-200 transition rounded-r-lg font-bold"
                        >
                          +
                        </button>
                      </div>

                      {/* Remove Button */}
                      <button 
                        onClick={() => removeFromCart(p)}
                        className="text-sm font-medium text-red-600 hover:text-red-500 hover:underline"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary Sidebar */}
          <div className="bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Order Summary</h2>
            <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-4">
              <span className="text-gray-600">Subtotal</span>
              <span className="text-2xl font-black text-gray-900">${totalAmount}</span>
            </div>
            <Link 
              to="/checkout" 
              state={{ totalAmount: totalAmount }}
              className="block w-full text-center bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition shadow-md hover:shadow-lg"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
