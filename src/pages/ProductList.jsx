import React from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import ProductContext from "../context/productContext";


const ProductList = () => {
  const [searchProducts, setSearchProducts] = useState("");
  const [categorisedProducts, setCategorisedProducts] = useState("");
  const { productData, addToCart } = useContext(ProductContext);

  const onChangeSearch = (e) => {
    setSearchProducts(e);
  };
  const onClickCategory = (e) => {
    setCategorisedProducts(e);
    console.log(e);
  };

  const filteredProducts = productData.filter(
    (p) =>
      p.name.toLowerCase().includes(searchProducts.toLowerCase()) &&
      p.category.toLowerCase().includes(categorisedProducts.toLowerCase()),
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Filters Section Wrapper */}
      <div className="bg-gray-50 border border-gray-200 p-4 rounded-2xl mb-8 space-y-2 shadow-sm">
        <SearchFilter onChangeSearch={onChangeSearch} />
        <CategoryFilter onClickCategory={onClickCategory} />

      </div>

      {/* Responsive Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts && filteredProducts.length > 0
          ? filteredProducts.map((fp) => {
              return (
                <div 
                  key={fp.id} 
                  className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden flex flex-col justify-between"
                >
                  {/* Clickable Image & Info Area */}
                  <Link to={`/ProductDetails/${fp.id}`} className="block overflow-hidden">
                    <div className="aspect-square bg-gray-50 overflow-hidden relative">
                      <img 
                        src={fp.image} 
                        alt={fp.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2.5 py-1 rounded-md inline-block mb-2">
                        {fp.category || "Product"}
                      </span>
                      <h3 className="font-semibold text-gray-800 text-base line-clamp-2 group-hover:text-indigo-600 transition-colors">
                        {fp.name}
                      </h3>
                      <p className="text-lg font-black text-gray-900 mt-2">${fp.price || "99"}</p>
                    </div>
                  </Link>

                  {/* Add to Cart Action */}
                  <div className="p-4 pt-0">
                    <button 
                      onClick={() => addToCart(fp)}
                      className="w-full bg-gray-900 hover:bg-indigo-600 text-white font-medium py-2.5 px-4 rounded-xl text-sm transition-all duration-200 shadow-sm active:scale-[0.98] cursor-pointer"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              );
            })
          : productData.map((p) => {
              return (
                <div 
                  key={p.id} 
                  className="group bg-white border border-gray-100 rounded-2xl shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden"
                >
                  <Link to={`/ProductDetails/${p.id}`} className="block">
                    <div className="aspect-square bg-gray-50 overflow-hidden">
                      <img 
                        src={p.image} 
                        alt={p.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-4">
                      <h3 className="font-semibold text-gray-800 text-base line-clamp-2">{p.name}</h3>
                      <p className="text-lg font-black text-gray-900 mt-2">${p.price || "99"}</p>
                    </div>
                  </Link>
                </div>
              );
            })}
      </div>

      {/* Empty Search Fallback */}
      {filteredProducts && filteredProducts.length === 0 && (
        <div className="text-center py-16 bg-gray-50 border border-dashed border-gray-200 rounded-2xl">
          <p className="text-gray-500 font-medium">No products found matching your active filters.</p>
        </div>
      )}
    </div>
  );
};

export default ProductList;
