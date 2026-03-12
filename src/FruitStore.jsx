import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './FruitStore.css';

// img: '/images/fruits/mango.jpg'
// Using available images - Watermelon uses pineapple.jpg, Papaya uses guva.jpg
const fruits = [
  { id: 1, name: 'Apple', price: '₹250/kg', img: '/apple.jpg' },
  { id: 2, name: 'Banana', price: '₹50/kg', img: '/banana.jpg' },
  { id: 3, name: 'Mango', price: '₹200/kg', img: '/mango.jpg' },
  { id: 4, name: 'Orange', price: '₹120/kg', img: '/orange.jpg' },
  { id: 5, name: 'Grapes', price: '₹180/kg', img: '/grapes.jpg' },
  { id: 6, name: 'Pineapple', price: '₹45/kg', img: '/pineapple.jpg' },
  { id: 7, name: 'Watermelon', price: '₹40/kg', img: '/pineapple.jpg' },
  { id: 8, name: 'Papaya', price: '₹60/kg', img: '/guva.jpg' },
];

function FruitStore({ cart, setCart }) {
   const [showAddedMessage, setShowAddedMessage] = useState(null);
   const [imageErrors, setImageErrors] = useState({});

   const addToCart = (fruit) => {
    const existingFruit = cart.find((item) => item.id === fruit.id);
    if (existingFruit) {
      setCart(cart.map((item) => item.id === fruit.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...fruit, quantity: 1 }]);
    }
    // Show added message
    setShowAddedMessage(fruit.name);
    setTimeout(() => setShowAddedMessage(null), 1500);
  };

  // Handle image load error
  const handleImageError = (fruitId) => {
    setImageErrors(prev => ({ ...prev, [fruitId]: true }));
  };

  return (
    <div className="container">
      <h1>Fresh Fruits Store</h1>
      <div className="grid">
        {fruits.map((fruit) => (
          <div key={fruit.id} className="card" role="article" aria-label={`${fruit.name} - ${fruit.price}`}>
            {imageErrors[fruit.id] ? (
              <div className="alt-text" role="img" aria-label={`${fruit.name} image not available`}>
                {fruit.name} (Image not available)
              </div>
            ) : (
              <img 
                src={fruit.img} 
                alt={fruit.name}
                onError={() => handleImageError(fruit.id)}
                loading="lazy"
              />
            )}
            <span className="alt-text">{fruit.name} (Image not available)</span>
            <div className="card-content">
              <p>{fruit.name}</p>
              <p>{fruit.price}</p>
              <button 
                onClick={() => addToCart(fruit)}
                aria-label={`Add ${fruit.name} to cart`}
              >
                <FontAwesomeIcon icon="cart-shopping" /> Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
      {showAddedMessage && (
        <div className="added-message" role="alert" aria-live="polite">
          {showAddedMessage} added to cart!
        </div>
      )}
    </div>
  );
}
export default FruitStore;
