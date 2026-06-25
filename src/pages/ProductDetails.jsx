import React from 'react'
import {useLocation, useParams} from 'react-router-dom'
import { useContext } from "react";
import ProductContext from "../context/productContext";

const ProductDetails = () => {
  const {id} = useParams()
  const {productData} = useContext(ProductContext)
const { addToCart } = useContext(ProductContext);
  const matchedProduct = productData.filter(product => product.id == id)
  
  

  return (
    <>

      <div className="text-2xl font-bold text-gray-800 my-6 px-4 max-w-6xl mx-auto">Product Details</div>

      {matchedProduct.map((p)=> {
        return <div key={p.id} className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        
        {/* Image Wrapper */}
        <div className="w-full bg-gray-50 p-4 rounded-xl flex justify-center items-center border border-gray-100 shadow-sm">
          <img src={p.image} alt={p.name} className="max-h-[450px] object-contain rounded-lg w-full h-auto" />
        </div>
        

        {/* Content Wrapper */}
        <div className="flex flex-col space-y-4 pt-2">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">{p.name}</h1>
          
          {/* Description Section */}
          <div className="text-base text-gray-600 leading-relaxed border-t border-b border-gray-100 py-4">
            {p.description}
          </div>
          
          <div className="pt-4">
            <button onClick={() => addToCart(p)} className="w-full md:w-auto px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 active:scale-95 text-center"> 
              Add to Cart
            </button>
          </div>
        </div>

        </div>
      })}     
      
      
    </>
  )
}

export default ProductDetails
