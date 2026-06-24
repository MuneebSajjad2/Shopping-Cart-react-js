import React from 'react'
import {useLocation, useParams} from 'react-router-dom'

import { useContext } from "react";
import ProductContext from "../context/productContext";

const ProductDetails = () => {
  const {id} = useParams()
  const {productData} = useContext(ProductContext)

  const matchedProduct = productData.filter(product => product.id == id)
  
  

  return (
    <>

      <div>Product Details</div>

      {matchedProduct.map((p)=> {
        return <div>
        {p.name}
         <button> Add to Cart</button>
        </div>
      })}     
      
      
    </>
  )
}

export default ProductDetails
