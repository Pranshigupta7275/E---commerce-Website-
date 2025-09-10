import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext'; // Import the useAuth hook
import api from '../services/api';

const CartContext = createContext();

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const { user } = useAuth(); // Get the logged-in user from AuthContext

    // Fetch the user's cart from the backend when they log in
    useEffect(() => {
        const fetchCart = async () => {
            if (user) {
                try {
                    const { data } = await api.get('/cart');
                    setCartItems(data);
                } catch (error) {
                    console.error("Failed to fetch cart:", error);
                }
            } else {
                // Clear cart when user logs out
                setCartItems([]);
            }
        };

        fetchCart();
    }, [user]); // Re-run this effect when the user state changes

    // --- API-driven Cart Functions ---

    const addToCart = async (product) => {
        if (!user) {
            alert('Please log in to add items to your cart.');
            return;
        }
        try {
            const { data } = await api.post('/cart', {
                productId: product._id,
                quantity: 1,
            });
            setCartItems(data); // Update frontend state with response from backend
        } catch (error) {
            console.error('Failed to add to cart:', error);
        }
    };

    const removeFromCart = async (productId) => {
        try {
            const { data } = await api.delete(`/cart/${productId}`);
            setCartItems(data); // Update frontend state
        } catch (error) {
            console.error('Failed to remove from cart:', error);
        }
    };

    const cartCount = cartItems.reduce((count, item) => count + item.quantity, 0);

    const value = {
        cartItems,
        addToCart,
        removeFromCart,
        cartCount,
    };

    return (
        <CartContext.Provider value={value}>
            {children}
        </CartContext.Provider>
    );
};