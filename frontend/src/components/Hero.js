import React from 'react';
import './Hero.css';
import heroImage from '../assets/hero_bg.jpg';

// 1. Accept the onShopNowClick prop from HomePage.js
const Hero = ({ onShopNowClick }) => {
  return (
    <section 
      className="hero-section" 
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-content">
        <h2 className="hero-title">Fall Fashion Is Here</h2>
        <p className="hero-subtitle">
          Discover the latest trends and collections for this season.
        </p>
        {/* 2. Add the onClick handler to the button */}
        <button className="shop-now-button" onClick={onShopNowClick}>
          SHOP NOW
        </button>
      </div>
    </section>
  );
};

export default Hero;