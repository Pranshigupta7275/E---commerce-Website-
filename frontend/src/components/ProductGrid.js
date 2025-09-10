import React, { useEffect, useState } from 'react';
import ProductCard from './ProductCard';
import api from '../services/api';
import './ProductGrid.css';

// FIX: Accept filters as a prop
const ProductGrid = ({ filters }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    // FIX: Re-run this effect whenever the filters change
    useEffect(() => {
        const fetchProducts = async () => {
            setLoading(true);
            try {
                // FIX: Pass filters as query parameters to the API
                const response = await api.get('/products', { params: filters });
                setProducts(response.data);
            } catch (err) {
                console.error("Failed to fetch products:", err);
                setError("Failed to load products. Please check the console.");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, [filters]); // Dependency array now includes filters

    if (loading) return <p>Loading products...</p>;
    if (error) return <p style={{ color: 'red' }}>{error}</p>;
    if (products.length === 0) return <p>No products found.</p>;

    return (
        <div className="product-grid">
            {products.map(product => (
                <ProductCard key={product._id} item={product} />
            ))}
        </div>
    );
};

export default ProductGrid;