import React, { useState } from "react";
import ProductContext from "./productContext";
import { initialProducts } from "../data/productData";

const ProductState = (props) => {
  const productData = initialProducts;
  const [cartProducts, setCartProducts] = useState([]);

  const addToCart = (product) => {
    setCartProducts((prev) => {
      const existingProduct = prev.find((item) => item.id === product.id);

      if (existingProduct) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (product) => {
    setCartProducts((prev) => prev.filter((item) => item.id !== product.id));
  };

  const decreaseQty = (product) => {
    setCartProducts((prev) => {
      const existingProduct = prev.find((item) => item.id === product.id);

      if (existingProduct) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        );
      }
      
    });
  };

  return (
    <ProductContext.Provider
      value={{
        productData,
        addToCart,
        cartProducts,
        removeFromCart,
        decreaseQty,
      }}
    >
      {props.children}
    </ProductContext.Provider>
  );
};

export default ProductState;
