import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          Faith & <span className="highlight">Heritage</span>
        </h1>
        <p className="hero-subtitle">
          Welcome to Addis Alem Reise Adbarat Wegedamat Debre Tsion Mariam Church. A place where tradition meets spiritual growth, and every soul finds a home.
        </p>
        <div className="hero-btns">
          <a href="#services" className="btn btn-primary">Join Our Service</a>
          <a href="#about" className="btn btn-outline">Learn More</a>
        </div>
      </div>
      <div className="hero-scroll">
        <div className="mouse"></div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Hero;
