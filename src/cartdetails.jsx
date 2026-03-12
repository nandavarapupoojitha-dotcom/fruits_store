

import React, { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import './cartdetails.css';

const CartDetails = ({ cart, setCart }) => {
  const [orderPlaced, setOrderPlaced] = useState(false);
  
  const totalPrice = cart.reduce((total, item) => {
    const price = parseFloat(item.price.replace(/[^0-9.]/g, ''));
    return total + (price * item.quantity);
  }, 0);

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const updateQuantity = (id, change) => {
    setCart(cart.map((item) => {
      if (item.id === id) {
        const newQuantity = item.quantity + change;
        return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
      }
      return item;
    }));
  };

  const handleCheckout = () => {
    setOrderPlaced(true);
    setCart([]);
  };

  if (cart.length === 0) {
    return (
      <div className="cart-details cart-empty">
        <h2>Your Cart</h2>
        {orderPlaced ? (
          <div className="order-success" role="alert">
            <FontAwesomeIcon icon="check" className="success-icon" />
            <h3>Order Placed Successfully!</h3>
            <p>Thank you for your order. Your fresh fruits will be delivered soon!</p>
            <button 
              className="continue-shopping-btn"
              onClick={() => setOrderPlaced(false)}
            >
              <FontAwesomeIcon icon="arrow-left" /> Continue Shopping
            </button>
          </div>
        ) : (
          <p><FontAwesomeIcon icon="cart-shopping" /> Your cart is empty. Add some fruits to get started!</p>
        )}
      </div>
    );
  }

  return (
    <div className="cart-details">
      <h2>Your Cart</h2>
      <div className="cart-items">
        {cart.map((item) => (
          <div key={item.id} className="cart-item">
            <img 
              src={item.img} 
              alt={item.name} 
              className="cart-item-image"
              loading="lazy"
            />
            <div className="cart-item-info">
              <h3>{item.name}</h3>
              <p className="cart-item-price">{item.price}</p>
            </div>
            <div className="cart-item-quantity">
              <button 
                onClick={() => updateQuantity(item.id, -1)}
                className="quantity-btn"
                aria-label={`Decrease ${item.name} quantity`}
              >
                <FontAwesomeIcon icon="minus" />
              </button>
              <span className="quantity-value">{item.quantity}</span>
              <button 
                onClick={() => updateQuantity(item.id, 1)}
                className="quantity-btn"
                aria-label={`Increase ${item.name} quantity`}
              >
                <FontAwesomeIcon icon="plus" />
              </button>
            </div>
            <button 
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
              aria-label={`Remove ${item.name} from cart`}
            >
              <FontAwesomeIcon icon="trash" /> Remove
            </button>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>Total: ₹{totalPrice.toFixed(2)}</h3>
        <button 
          className="checkout-btn"
          onClick={handleCheckout}
          aria-label="Proceed to checkout"
        >
          <FontAwesomeIcon icon="shopping-cart" /> Checkout
        </button>
      </div>
    </div>
  );
};

export default CartDetails;
