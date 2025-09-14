import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import ProductPanel from './components/ProductPanel';
import CartPage from './components/CartPage.jsx';
import Contact from './components/Contact.jsx';
import Chatbox from './components/Chatbox.jsx';
import ProductDetails from './components/ProductDetails';
import Footer from './components/Footer';
import Banner from './components/Banner';
import { CartContext } from './contexts/CartContext';

export default function App() {
  const [cartItems, setCartItems] = useState([]);
  const [cartTotal, setCartTotal] = useState(0);
  const [lastAddedItemName, setLastAddedItemName] = useState('');

  const addToCart = useCallback((item) => {
    setCartItems((prev) => {
      const found = prev.find((p) => p.id === item.id);
      if (found) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + 1 } : p
        );
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setLastAddedItemName(item.name || 'Item');
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.qty, 0),
    [cartItems]
  );

  useEffect(() => {
    setCartTotal(cartCount);
  }, [cartCount]);

  useEffect(() => {
    if (!lastAddedItemName) return;
    const t = setTimeout(() => setLastAddedItemName(''), 2000);
    return () => clearTimeout(t);
  }, [lastAddedItemName]);

  const removeFromCart = useCallback((id) => {
    setCartItems((prev) => {
      const found = prev.find((p) => p.id === id);
      if (!found) return prev;
      if (found.qty > 1) {
        return prev.map((p) => (p.id === id ? { ...p, qty: p.qty - 1 } : p));
      }
      return prev.filter((p) => p.id !== id);
    });
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
    setCartTotal(0);
  }, []);

  const cartContextValue = { cartTotal, setCartTotal, clearCart };

  return (
    <CartContext.Provider value={cartContextValue}>
      <Router>
        <div className="app-root">
          <Banner />
          <Navbar cartCount={cartCount} addedItemName={lastAddedItemName} />
          <main>
            <Routes>
              <Route path="/" element={<HeroBanner />} />
              <Route path="/shop" element={<ProductPanel addToCart={addToCart} />} />
              <Route path="/cart" element={<CartPage items={cartItems} onRemove={removeFromCart} />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/product/:prodid" element={<ProductDetails />} />
            </Routes>
          </main>
          <Footer />
          <Chatbox />
        </div>
      </Router>
    </CartContext.Provider>
  );
}