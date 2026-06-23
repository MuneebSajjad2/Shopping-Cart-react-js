import React from 'react'
import { initialProducts } from '../data/productData'


const CategoryFilter = ({onClickCategory}) => {
   
     const uniqueCategories = [...new Set(initialProducts.map(item => item.category))];



  return (
    <div>
        {uniqueCategories.map((category)=> {
            return <div >

                  <button onClick={(e)=> onClickCategory(category)}>{category} </button>

                 </div>
        })}

            <button  onClick={(e)=> onClickCategory('')} >Clear Category Filter</button>
      
    </div>
  )
}

export default CategoryFilter
