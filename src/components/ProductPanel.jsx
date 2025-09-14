import React from 'react';
import Product from './Product';
import './ProductPanel.css';

export default function ProductPanel({ addToCart }) {
  const products = [
    { id: 1, name: 'Laptop Pro', price: 59999, image: '/assets/laptop.png', stock: 5 },
    { id: 2, name: 'Smartphone X', price: 29999, image: '/assets/phone.png', stock: 3 },
    { id: 3, name: 'Wireless Headphones', price: 1999, image: '/assets/headphones.png', stock: 8 },
    { id: 4, name: 'Smartwatch', price: 4999, image: '/assets/smart watch.png', stock: 2 },
    { id: 5, name: 'Camera', price: 24999, image: '/assets/camera.png', stock: 4 },
    { id: 6, name: 'Bluetooth Speaker', price: 2999, image: '/assets/speaker.png', stock: 6 }
  ];

  return (
    <section className="product-panel" id="shop">
      <div className="panel-header">
        <h2>Featured Products</h2>
        <p className="panel-sub">Pick, add, and go — curated for you.</p>
      </div>
      <div className="product-grid">
        {products.map(p => (
          <Product key={p.id} product={p} onAdd={() => addToCart(p)} />
        ))}
      </div>
    </section>
  );
}