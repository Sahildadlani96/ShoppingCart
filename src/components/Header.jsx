import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import './Header.css';

const styles = {
  
};

export default function Header() {

    const selector = useSelector((state) => state.cart.items);
    console.log("selector",selector);

  return (
    <nav>
      <h2 className="header-heading">My Store</h2>

      <div>
        <Link className="links" to="/">Home</Link>
        <Link className="links" to="/products">Products</Link>
      </div>

      <div> <Link className="cart-icon" to="/cart"> 🛒 {selector.length}</Link></div>
    </nav>
  );
}