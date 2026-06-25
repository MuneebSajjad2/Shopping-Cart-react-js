import React from 'react'
import { initialProducts } from '../data/productData'

const CategoryFilter = ({onClickCategory}) => {
   
  const uniqueCategories = [...new Set(initialProducts.map(item => item.category))];

  return (
    <div className="flex justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 my-6 ">
      {/* Scrollable Row with smooth snapping and styling */}
      <div className="flex items-center space-x-3 overflow-x-auto pb-3 pt-1 scrollbar-thin scrollbar-thumb-gray-200 snap-x sm:justify-start">
        
        {/* All / Reset Action Pill */}
        <button  
          onClick={() => onClickCategory('')} 
          className="flex-shrink-0 snap-start px-5 py-2.5 text-xs font-bold uppercase tracking-wider rounded-xl bg-gradient-to-r from-indigo-50 to-blue-50 text-indigo-700 border border-indigo-200/60 shadow-sm transition-all duration-200 hover:from-indigo-600 hover:to-blue-600 hover:text-white hover:border-transparent hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 cursor-pointer"
        >
          All Products
        </button>

        {/* Dynamic Category Buttons */}
        {uniqueCategories.map((category) => {
          return (
            <div key={category} className="flex-shrink-0 snap-start">
              <button 
                onClick={() => onClickCategory(category)}
                className="px-5 py-2.5 text-sm font-semibold rounded-xl bg-white text-gray-700 border border-gray-200 shadow-sm transition-all duration-200 hover:bg-gray-900 hover:text-white hover:border-gray-900 hover:shadow-md active:scale-95 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2 capitalize cursor-pointer"
              >
                {category}
              </button>
            </div>
          )
        })}

      </div>
    </div>
  )
}

export default CategoryFilter
