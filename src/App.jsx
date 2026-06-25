import React from "react";
import ProductList from "./pages/ProductList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductDetails from "./pages/ProductDetails";
import ProductState from "./context/ProductState";
import Cart from "./pages/Cart"
import Checkout from "./pages/Checkout";
import ConfirmOrder from "./pages/ConfirmOrder";

const App = () => {
  return (
    <>
      <ProductState >
        <Router>
          <Navbar />

          <Routes >
            <Route path="/" element={<ProductList />} />
            <Route path="/ProductDetails/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/confrimOrder" element={<ConfirmOrder />} />
          </Routes>
        </Router>
      </ProductState>
    </>
  );
};

export default App;
