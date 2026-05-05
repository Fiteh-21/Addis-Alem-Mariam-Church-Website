import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container">
        <a href="/" className="navbar-logo">
          <span className="church-font">ADDIS ALEM MARIAM</span> CHURCH
        </a>
        <ul className="nav-menu">
          <li><a href="#home">Home</a></li>
          <li><a href="#about">Heritage</a></li>
          <li><a href="#museum">Museum</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#giving">Giving</a></li>
        </ul>
        <div className="nav-cta">
          <a href="#contact" className="btn btn-primary">Visit Us</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
