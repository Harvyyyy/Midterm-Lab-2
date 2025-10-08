import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="container">
      <div className="home-hero">
        
        {/* Main Title */}
        <h1 className="hero-title">
          Welcome to Pamantasan ng Cabuyao
        </h1>
        
        {/* Subtitle */}
        <p className="hero-subtitle">
          One of the leading local universities in the Philippines, committed to shaping future leaders through quality education.
        </p>
        
        {/* Action Buttons */}
        <div className="hero-buttons">
          <button 
            className="cta-button primary" 
            onClick={() => navigate('/mission-vision')}
          >
            Our Mission & Vision
          </button>
          <button 
            className="cta-button secondary" 
            onClick={() => navigate('/about')}
          >
            Meet the Team
          </button>
        </div>

      </div>
    </div>
  );
};

export default Home;