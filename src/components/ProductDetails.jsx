import React from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductDetails.css';

export default function ProductDetails() {
  const { prodid } = useParams();

  // Product data with additional details
  const products = [
    { 
      id: 1, 
      name: 'Laptop Pro', 
      price: 59999, 
      image: '/assets/laptop.png', 
      stock: 5,
      description: 'High-performance laptop with cutting-edge technology for professionals and gamers.',
      manufacturer: 'TechCorp',
      category: 'Electronics',
      specifications: {
        processor: 'Intel Core i7-12700H',
        memory: '16GB DDR4 RAM',
        storage: '512GB SSD',
        display: '15.6" 4K OLED',
        graphics: 'NVIDIA RTX 3070',
        battery: '8 hours',
        weight: '2.1 kg'
      },
      features: [
        '4K OLED Display',
        'RGB Backlit Keyboard',
        'Thunderbolt 4 Ports',
        'Wi-Fi 6E Support',
        'Premium Build Quality'
      ]
    },
    { 
      id: 2, 
      name: 'Smartphone X', 
      price: 29999, 
      image: '/assets/phone.png', 
      stock: 8,
      description: 'Latest flagship smartphone with advanced camera system and 5G connectivity.',
      manufacturer: 'MobileTech',
      category: 'Electronics',
      specifications: {
        processor: 'Snapdragon 8 Gen 2',
        memory: '12GB RAM',
        storage: '256GB',
        display: '6.7" AMOLED 120Hz',
        camera: '108MP Triple Camera',
        battery: '5000mAh',
        weight: '195g'
      },
      features: [
        '5G Connectivity',
        'Wireless Charging',
        'IP68 Water Resistance',
        'Face ID & Fingerprint',
        'Premium Glass Design'
      ]
    },
    { 
      id: 3, 
      name: 'Wireless Headphones', 
      price: 1999, 
      image: '/assets/headphones.png', 
      stock: 12,
      description: 'Premium wireless headphones with active noise cancellation and superior sound quality.',
      manufacturer: 'AudioPro',
      category: 'Electronics',
      specifications: {
        driver: '40mm Dynamic',
        frequency: '20Hz - 20kHz',
        battery: '30 hours',
        charging: 'USB-C',
        connectivity: 'Bluetooth 5.0',
        weight: '250g'
      },
      features: [
        'Active Noise Cancellation',
        '30-Hour Battery Life',
        'Quick Charge',
        'Comfortable Earcups',
        'Premium Sound Quality'
      ]
    },
    { 
      id: 4, 
      name: 'Smartwatch', 
      price: 4999, 
      image: '/assets/smart watch.png', 
      stock: 3,
      description: 'Advanced smartwatch with health monitoring, GPS, and water resistance.',
      manufacturer: 'WatchTech',
      category: 'Electronics',
      specifications: {
        display: '1.9" AMOLED',
        battery: '7 days',
        connectivity: 'Bluetooth 5.0',
        sensors: 'Heart Rate, GPS, Accelerometer',
        water: '5ATM Water Resistant',
        weight: '45g'
      },
      features: [
        'Health Monitoring',
        'GPS Tracking',
        'Water Resistant',
        'Customizable Watch Faces',
        'Long Battery Life'
      ]
    },
    { 
      id: 5, 
      name: 'Camera', 
      price: 24999, 
      image: '/assets/camera.png', 
      stock: 6,
      description: 'Professional DSLR camera with 4K video recording and advanced autofocus system.',
      manufacturer: 'PhotoPro',
      category: 'Electronics',
      specifications: {
        sensor: '24.2MP APS-C',
        video: '4K 30fps',
        iso: '100-51200',
        autofocus: '45-point AF',
        display: '3" Touchscreen',
        weight: '650g'
      },
      features: [
        '4K Video Recording',
        'Advanced Autofocus',
        'Touchscreen Display',
        'Wi-Fi Connectivity',
        'Professional Quality'
      ]
    },
    { 
      id: 6, 
      name: 'Bluetooth Speaker', 
      price: 2999, 
      image: '/assets/speaker.png', 
      stock: 10,
      description: 'Portable Bluetooth speaker with 360-degree sound and waterproof design.',
      manufacturer: 'SoundWave',
      category: 'Electronics',
      specifications: {
        power: '20W RMS',
        battery: '12 hours',
        connectivity: 'Bluetooth 5.0',
        range: '30 meters',
        water: 'IPX7 Waterproof',
        weight: '600g'
      },
      features: [
        '360-Degree Sound',
        'Waterproof Design',
        'Long Battery Life',
        'Voice Assistant',
        'Portable & Durable'
      ]
    }
  ];

  const product = products.find(p => p.id === parseInt(prodid));

  if (!product) {
    return (
      <div className="product-details-container">
        <div className="product-not-found">
          <h2>Product Not Found</h2>
          <p>The product you're looking for doesn't exist.</p>
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-details-container">
      <div className="product-details">
        <div className="product-image-section">
          <img src={product.image} alt={product.name} className="product-detail-image" />
        </div>
        
        <div className="product-info-section">
          <div className="product-header">
            <h1 className="product-title">{product.name}</h1>
            <p className="product-manufacturer">by {product.manufacturer}</p>
            <p className="product-category">{product.category}</p>
          </div>

          <div className="product-price-section">
            <span className="product-price">₹{product.price.toLocaleString()}</span>
            <span className="product-stock">In Stock: {product.stock}</span>
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>{product.description}</p>
          </div>

          <div className="product-specifications">
            <h3>Specifications</h3>
            <div className="specs-grid">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="spec-item">
                  <span className="spec-label">{key.charAt(0).toUpperCase() + key.slice(1)}:</span>
                  <span className="spec-value">{value}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="product-features">
            <h3>Key Features</h3>
            <ul className="features-list">
              {product.features.map((feature, index) => (
                <li key={index} className="feature-item">✓ {feature}</li>
              ))}
            </ul>
          </div>

          <div className="product-actions">
            <button className="btn primary add-to-cart-btn">Add to Cart</button>
            <Link to="/" className="btn secondary back-to-home-btn">← Back to Products</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

