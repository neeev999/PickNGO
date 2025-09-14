import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';
import Cart from './Cart';

export default function Navbar({ cartCount, addedItemName }) {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/"><img src="/assets/new logo.png" alt="Logo" /></Link>
      </div>
      <ul className="navbar-links">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/shop">Shop</Link></li>
        <li><Link to="/contact">Contact</Link></li>
        <li><Link to="/cart">Cart</Link></li>
      </ul>
      <div className="navbar-actions">
        <button>Login</button>
        <Cart cartCount={cartCount} addedItemName={addedItemName} />
        {addedItemName && (
          <span className="added-toast">Added: {addedItemName}</span>
        )}
      </div>
    </nav>
  );
}