import React from 'react';
import { useCart } from '../context/CartContext';
import './ProductCard.css';

const ProductCard = ({ item }) => {
  // Get the addToCart function from the context
  const { addToCart } = useCart();

  // Safety check to prevent errors if item data is missing
  if (!item) {
    return null;
  }

  // Async handler for the button click
  const handleAddToCart = async () => {
    await addToCart(item);
  };

  return (
    <div className="product-card">
      <img
        src={item.imageUrl || 'https://via.placeholder.com/250'}
        alt={item.name}
        className="product-image"
      />
      <h3 className="product-name">{item.name}</h3>
      <p className="product-price">${item.price.toFixed(2)}</p>
      <button className="add-to-cart-btn" onClick={handleAddToCart}>
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;