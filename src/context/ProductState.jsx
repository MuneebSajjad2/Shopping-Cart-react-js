import React from "react";
import ProductContext from "./productContext";
import { initialProducts } from "../data/productData";

const ProductState = (props) => {
  const productData = initialProducts;

  return (
    <ProductContext.Provider value={productData}>
      {props.children}
    </ProductContext.Provider>
  );
};

export default ProductState;
