import { StrictMode, useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import './fontAwesome' // Import Font Awesome configuration
import FruitHeader from './FruitHeader.jsx'
import FruitStore from './FruitStore.jsx'
import CartDetails from './cartdetails.jsx'
import "./App.css"

// LocalStorage key for cart persistence
const CART_STORAGE_KEY = 'fruitStoreCart';

function Main() {
  // Initialize cart from localStorage
  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch (error) {
      console.error('Error loading cart from localStorage:', error);
      return [];
    }
  });
  
  const [showCart, setShowCart] = useState(false);

  // Persist cart to localStorage whenever it changes
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error('Error saving cart to localStorage:', error);
    }
  }, [cart]);

  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <StrictMode>
      <FruitHeader onCartClick={() => setShowCart(true)} cartItemCount={cartItemCount} />
      <FruitStore cart={cart} setCart={setCart} />
      {showCart && (
        <div className="cart-modal" role="dialog" aria-modal="true" aria-label="Shopping cart">
          <div className="cart-modal-content">
            <button 
              className="close-cart" 
              onClick={() => setShowCart(false)}
              aria-label="Close cart"
            >
              ×
            </button>
            <CartDetails cart={cart} setCart={setCart} />
          </div>
        </div>
      )}
    </StrictMode>
  );
}

createRoot(document.getElementById('root')).render(<Main />)
