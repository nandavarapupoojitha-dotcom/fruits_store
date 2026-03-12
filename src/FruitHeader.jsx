import React, { useState, useEffect } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './FruitHeader.css';

// Fixed: Unique IDs and correct image/alt text mappings
const images = [
  { id: 1, src: '/apple.jpg', alt: 'Fresh Apple' },
  { id: 2, src: '/banana.jpg', alt: 'Fresh Banana' },
  { id: 3, src: '/mango.jpg', alt: 'Sweet Mango' },
  { id: 4, src: '/orange.jpg', alt: 'Juicy Orange' },
  { id: 5, src: '/grapes.jpg', alt: 'Fresh Grapes' },
  { id: 6, src: '/pineapple.jpg', alt: 'Tropical Pineapple' },
  { id: 7, src: '/guva.jpg', alt: 'Guava' },
];

const FruitHeader = ({ onCartClick, cartItemCount = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [isPaused]);

  return (
    <header className="header" role="banner">
      <div className="cart-button-container">
        <button 
          className="cart-button" 
          onClick={onCartClick}
          aria-label={`Shopping cart with ${cartItemCount} items`}
        >
          <FontAwesomeIcon icon="cart-shopping" /> Cart
          {cartItemCount > 0 && <span className="cart-count" aria-hidden="true">{cartItemCount}</span>}
        </button>
      </div>
      <div className="header-content">
        <p>Get the best quality fruits at your doorstep</p>
      </div>
      <div 
        className="header-slider"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        role="region"
        aria-label="Featured fruits carousel"
        aria-live="polite"
      >
        {images.map((image, index) => (
          <img
            key={image.id}
            src={image.src}
            alt={image.alt}
            className={`header-image ${index === currentIndex ? 'active' : ''}`}
            loading={index === 0 ? 'eager' : 'lazy'}
          />
        ))}
      </div>
    </header>
  );
};

export default FruitHeader;
