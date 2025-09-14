import React from 'react';
import { Link } from 'react-router-dom';
import './HeroBanner.css';

export default function HeroBanner() {
  return (
    <section className="hero">
      <h1>Welcome to Our Store</h1>
      <p>Discover the best products at unbeatable prices.</p>
      <Link to="/shop" className="hero-btn">Shop</Link>
    </section>
  );
}