import React from "react";
import { useLocation } from "react-router-dom";

const ConfirmOrder = () => {
  const location = useLocation();
  const totalAmount = location.state?.totalAmount || 0;
  
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="border-b border-gray-200 pb-5 mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Confirm Your Order</h1>
        <p className="mt-2 text-sm text-gray-500">Please review your delivery details and order total before finalizing.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Side: Address Details Mockup */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-4">Shipping Address</h2>
            
            {/* Visual placeholder layout for address information */}
            <div className="space-y-3 text-gray-600 text-sm">
              <p className="font-semibold text-gray-800 text-base">John Doe</p>
              <p>123 Elements Way, Suite 404</p>
              <p>Tech City, CA 94016</p>
              <p>United States</p>
              <p className="pt-2 text-xs text-gray-400">ℹ️ Address details are currently loaded from user profile state.</p>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Payment Method</h2>
            <div className="flex items-center gap-3 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg border border-gray-100">
              <span className="text-xl">💳</span>
              <div>
                <p className="font-medium text-gray-800">Visa ending in 4242</p>
                <p className="text-xs text-gray-400">Expires 12/28</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Side: Order Summary & Action */}
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 shadow-sm flex flex-col justify-between h-fit">
          <div>
            <h2 className="text-lg font-bold text-gray-900 mb-4">Summary</h2>
            <div className="space-y-3 border-b border-gray-200 pb-4 mb-4 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>${totalAmount}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className="text-green-600 font-medium">Free</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span>$0.00</span>
              </div>
            </div>
            <div className="flex justify-between items-baseline mb-6">
              <span className="text-base font-medium text-gray-900">Total Amount</span>
              <span className="text-2xl font-black text-gray-900">${totalAmount}</span>
            </div>
          </div>

          <button 
            type="button"
            onClick={() => alert("Order successfully placed! Logic logic logic.")}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-4 rounded-lg transition shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Place Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmOrder;
