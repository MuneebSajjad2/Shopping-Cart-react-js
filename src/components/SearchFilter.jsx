import React, { useState } from 'react'

const SearchFilter = ({onChangeSearch}) => {

  return (
    <div className="max-w-md mx-auto my-6 px-4">
      <div className="relative rounded-xl shadow-sm">
        {/* Search Icon Anchor */}
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <svg 
            className="h-5 w-5 text-gray-400" 
            xmlns="http://w3.org" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" 
            />
          </svg>
        </div>

        {/* Form Input */}
        <input 
          type="text"
          placeholder="Search High Value Products" 
          onChange={(e) => onChangeSearch(e.target.value)}
          className="block w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm transition shadow-inner"
        />
      </div>
    </div>
  )
}

export default SearchFilter
