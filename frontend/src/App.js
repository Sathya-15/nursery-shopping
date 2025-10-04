import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import PlantList from "./components/PlantList";
import CartPage from "./components/CartPage";
import CheckoutPage from "./components/CheckoutPage";
import './App.css';

function App() {
  return (
    <Router>
     <nav className="navbar p-2 d-flex justify-content-between" style={{ backgroundColor: "#28a745" }}>
  <Link to="/" className="brand-btn">🌱 PlantNest</Link>
  <Link to="/cart" className="nav-btn">🛒 Cart</Link>
</nav>


      <div className="container mt-3">
        <Routes>
          <Route path="/" element={<PlantList />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
