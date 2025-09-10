import React, { useState, useRef } from 'react'; // 1. Import useRef
import Hero from '../components/Hero';
import ProductGrid from '../components/ProductGrid';
import './HomePage.css';

const HomePage = () => {
    // This is your existing state for filters
    const [filters, setFilters] = useState({ category: '' });
    
    // 2. Create a ref to attach to the products section
    const productsSectionRef = useRef(null);

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    // 3. Create the function that scrolls the page
    const handleShopNowClick = () => {
        productsSectionRef.current.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="homepage">
            {/* 4. Pass the click handler function as a prop to Hero */}
            <Hero onShopNowClick={handleShopNowClick} />
            
            {/* 5. Attach the ref to your products section */}
            <section ref={productsSectionRef} className="featured-products-section">
                <h2 className="section-title">Featured Products</h2>

                <div className="filters">
                    <select name="category" onChange={handleFilterChange}>
                        <option value="">All Categories</option>
                        <option value="Apparel">Apparel</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Footwear">Footwear</option>
                        <option value="Beauty">Beauty</option>
                    </select>
                </div>
                
                <ProductGrid filters={filters} />
            </section>
        </div>
    );
};

export default HomePage;