import React from 'react'
import { Link, useLocation } from 'react-router-dom';

const Checkout = ({totalamount}) => {

    const location = useLocation();

     const totalAmount = location.state?.totalAmount || 0;
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-8">Check Out Form</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: Address Form */}
          <form className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-gray-800 border-b border-gray-100 pb-3">Shipping Address</h2>
            
            {/* Added standard form field placeholders for visual reference */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex flex-col space-y-1">
                <label className="text-sm font-medium text-gray-600">First Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="John" />
              </div>
              <div className="flex flex-col space-y-1">
                <label className="text-sm font-medium text-gray-600">Last Name</label>
                <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="Doe" />
              </div>
            </div>

            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-600">Address Line</label>
              <input type="text" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition" placeholder="123 Main St, Apt 4B" />
            </div>
          </form>

          {/* Right Column: Order Summary Card (Sticky) */}
          <div className="lg:sticky lg:top-6 bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col space-y-6">
            <h2 className="text-xl font-bold text-gray-800 border-b border-gray-200 pb-3">Order Summary</h2>
            
            <div className="flex justify-between items-center text-lg font-semibold text-gray-900">
               <span>Total Amount :</span>
               <span className="text-2xl font-black text-blue-600">${totalAmount}</span>
            </div>

            <Link 
              to='/confrimOrder' 
              state={{totalAmount: totalAmount}}
              className="w-full block bg-blue-600 hover:bg-blue-700 text-white font-medium text-center py-3 rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-[0.98]"
            >
              Confirm Order
            </Link>
          </div>

        </div>
    </div>
  )
}

export default Checkout
