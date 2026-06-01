import React from 'react';
import '../styles/Home.css'; 

const Home =() => {
  return (
    <div className="home-container">
      <div className="home-content">
        <h1 className="home-title">Welcome to Tech World</h1>
        <p className="home-subtitle">Your source for technology news and tutorials.</p>
        <img 
          src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80" 
          alt="Tech World Hero" 
          className="hero-image"
        />
      </div>
    </div>
  );
}

export default Home;