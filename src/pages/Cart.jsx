import React, { useState } from "react";
import { useContext } from "react";
import ProductContext from "../context/productContext";
import {Link} from 'react-router-dom'

const Cart = () => {
  const { cartProducts, removeFromCart, addToCart, decreaseQty } =
    useContext(ProductContext);


  const totalAmount = cartProducts.reduce((acc, p) => {
    
    return acc + p.price * (p.quantity || 0);
  }, 0);

  console.log(totalAmount);

  return (
    <div>
      {cartProducts.map((p) => {
        return (
          <div key={p.id}>
            <img src={p.image} />
            <p>{p.name}</p>
            <p>{p.price}</p>
            <button onClick={() => removeFromCart(p)}>Remove from Cart</button>
            <button onClick={() => decreaseQty(p)}>-</button>
            <span>{p.quantity}</span>
            <button onClick={() => addToCart(p)}>+</button>
          </div>
        );
      })}

      <div>Total Amount : {totalAmount}</div>

      <Link to="/checkout" state={{ totalAmount: totalAmount }}> Check Out </Link>

    </div>
  );
};

export default Cart;
