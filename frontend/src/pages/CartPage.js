import React from 'react';
import { useCart } from '../context/CartContext';
import './CartPage.css';

const CartPage = () => {
  // Get cart data and functions from the context
  const { cartItems, removeFromCart, updateQuantity } = useCart();

  // Calculate the total price
  const totalPrice = cartItems.reduce((total, item) => {
    // Note: The product details are nested in the 'product' property
    return total + item.product.price * item.quantity;
  }, 0);

  return (
    <div className="cart-page">
      <h1 className="cart-title">Your Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <p className="empty-cart-message">Your cart is empty.</p>
      ) : (
        <div className="cart-container">
          <div className="cart-items">
            {cartItems.map(item => (
              // The key should be the unique product ID
              <div key={item.product._id} className="cart-item">
                <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <h2 className="cart-item-name">{item.product.name}</h2>
                  <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
                  <div className="cart-item-quantity">
                    <span>Quantity: </span>
                    {/* The updateQuantity function from the previous step can be used here */}
                    <button onClick={() => updateQuantity(item.product._id, -1)} className="quantity-btn">-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.product._id, 1)} className="quantity-btn">+</button>
                  </div>
                  <button onClick={() => removeFromCart(item.product._id)} className="remove-btn">
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="cart-summary">
            <h2 className="summary-title">Order Summary</h2>
            <div className="summary-total">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>
            <button className="checkout-button">Proceed to Checkout</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;