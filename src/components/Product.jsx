import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Product.css';

export default function Product({ product, onAdd }) {
  const { name, price, image, stock } = product;
  const [currentStock, setCurrentStock] = useState(stock);

  const handleBuy = () => {
    if (currentStock > 0) {
      setCurrentStock(currentStock - 1);
      if (onAdd) onAdd();
    }
  };

  return (
    <article className={`product-card ${currentStock === 0 ? 'out-of-stock' : ''}`}>
      <div className="product-media">
        <img src={image} alt={name} />
        {currentStock === 0 && <div className="out-of-stock-overlay">Out of Stock</div>}
      </div>
      <div className="product-body">
        <h3 className="product-title">{name}</h3>
        <div className="product-bottom">
          <span className="product-price">₹{price.toLocaleString()}</span>
          <button
            className={`btn small ${currentStock === 0 ? 'disabled' : 'primary'}`}
            onClick={handleBuy}
            disabled={currentStock === 0}
          >
            {currentStock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </button>
        </div>
        <div className={`stock-info ${currentStock === 0 ? 'out-of-stock-text' : 'in-stock-text'}`}>
          {currentStock > 0
            ? `In Stock: ${currentStock}`
            : 'Product is out of stock!'}
        </div>
        <nav className="product-actions">
          <Link to={`/product/${product.id}`} className="view-details-link">
            View Product Details
          </Link>
        </nav>
      </div>
    </article>
  );
}