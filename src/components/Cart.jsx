import React, { useContext, useEffect, useState, useRef } from 'react';
import { CartContext } from '../contexts/CartContext';
import { Link } from 'react-router-dom';
import './Cart.css';

export default function Cart({ cartCount = 0, addedItemName }) {
  const { cartTotal, clearCart } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  
  const cardNumberRef = useRef(null);
  const cvvRef = useRef(null);

  useEffect(() => {
    if (cartTotal > 0) {
      setShowCheckout(true);
    } else {
      setShowCheckout(false);
      setShowPaymentForm(false);
    }
  }, [cartTotal]);

  const handleCartClick = () => {
    setIsCartOpen(!isCartOpen);
  };

  const handleCheckoutClick = () => {
    setShowPaymentForm(true);
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    
    const cardNumber = cardNumberRef.current.value;
    const cvv = cvvRef.current.value;
    
    if (cardNumber && cvv) {
      const lastFourDigits = cardNumber.slice(-4);
      alert(`Payment has been initiated for card ending with ${lastFourDigits}`);
      setShowPaymentForm(false);
      clearCart(); // This will clear both cartItems and cartTotal
      cardNumberRef.current.value = '';
      cvvRef.current.value = '';
    } else {
      alert('Please fill in both Card Number and CVV fields');
    }
  };

  return (
    <div className="cart-container">
      <button className="btn primary cart-btn" onClick={handleCartClick}>
        <span className="cart-icon">🛒</span>
        <span className="cart-text">Cart ({cartCount})</span>
      </button>
      {addedItemName && (
        <div style={{ marginTop: 6, fontSize: 12, color: '#155724', background: '#d4edda', padding: '4px 8px', borderRadius: 6 }}>
          Added: {addedItemName}
        </div>
      )}
      
      {isCartOpen && (
        <div className="cart-dropdown">
          <div className="cart-header">
            <h3>Shopping Cart</h3>
            <button className="close-cart-btn" onClick={() => setIsCartOpen(false)}>×</button>
          </div>
          
          <div className="cart-content">
            <h4>Total items are {cartTotal}</h4>
            <div style={{ textAlign: 'center', marginBottom: '10px' }}>
              <Link to="/cart">View Cart Page</Link>
            </div>
            
            
            {showCheckout && !showPaymentForm && (
              <button className="checkout-btn" onClick={handleCheckoutClick}>
                Check Out Cart
              </button>
            )}
            
            {showPaymentForm && (
              <form className="payment-form" onSubmit={handlePaymentSubmit}>
                <h4>Payment Information</h4>
                <div className="form-group">
                  <label htmlFor="cardNumber">Card Number:</label>
                  <input
                    ref={cardNumberRef}
                    type="text"
                    id="cardNumber"
                    placeholder="Enter card number"
                    maxLength="16"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cvv">CVV:</label>
                  <input
                    ref={cvvRef}
                    type="text"
                    id="cvv"
                    placeholder="Enter CVV"
                    maxLength="4"
                    required
                  />
                </div>
                <div className="form-actions">
                  <button type="submit" className="submit-btn">Submit Payment</button>
                  <button 
                    type="button" 
                    className="cancel-btn" 
                    onClick={() => setShowPaymentForm(false)}
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
