import React from "react";
import SearchFilter from "../components/SearchFilter";
import CategoryFilter from "../components/CategoryFilter";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useContext } from "react";
import ProductContext from "../context/productContext";
import PriceFilter from "../components/PriceFilter";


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
    <>
      <SearchFilter onChangeSearch={onChangeSearch} />
      <CategoryFilter onClickCategory={onClickCategory} />
      <PriceFilter />

      {filteredProducts
        ? filteredProducts.map((fp) => {
            return (
              <div>
              <Link to={`/ProductDetails/${fp.id}`}>
                <div>{fp.name}</div>
              </Link>
              <button onClick={() => addToCart(fp)}>Add to Cart</button>
              </div>
            );
          })
        : productData.map((p) => {
            return (
              <Link to={`/ProductDetails/${p.id}`}>
                <div>{p.name}</div>
              </Link>
            );
          })}
    </>
  );
};

export default ProductList;
