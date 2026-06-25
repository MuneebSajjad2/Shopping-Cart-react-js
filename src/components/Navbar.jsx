import React from "react";
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <nav className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Brand Name */}
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-xl font-black tracking-tight text-gray-900 group-hover:text-indigo-600 transition">
              Shop<span className="text-indigo-600">Cart</span>
            </span>
          </Link>

          {/* Action Navigation */}
          <div className="flex items-center gap-4">
            <Link to="/cart">
              <button className="relative flex items-center gap-2 bg-gray-50 hover:bg-gray-100 text-gray-700 font-medium px-4 py-2 rounded-xl border border-gray-200 transition focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2">
                {/* Cart Shopping Icon */}
                <svg 
                  className="w-5 h-5 text-gray-500 group-hover:text-indigo-600" 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24" 
                  xmlns="http://w3.org"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                  />
                </svg>
                <span className="text-sm">Cart</span>
              </button>
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
};

export default Navbar;
