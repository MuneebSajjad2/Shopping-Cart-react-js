import React from "react";
import ProductList from "./pages/ProductList";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ProductDetails from "./pages/ProductDetails";
import ProductState from "./context/ProductState";

const App = () => {
  return (
    <>
      <ProductState>
        <Router>
          <Navbar />

          <Routes>
            <Route path="/" element={<ProductList />} />
            <Route path="/ProductDetails/:id" element={<ProductDetails />} />
          </Routes>
        </Router>
      </ProductState>
    </>
  );
};

export default App;
