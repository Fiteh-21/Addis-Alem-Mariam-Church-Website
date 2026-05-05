import React from "react";
import "./Footer.css";

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-top">
        <div className="footer-brand">
          <h2 className="church-font">ADDIS ALEM MARIAM</h2>
          <p>Reise Adbarat Wogedamat Dagmit Tsion</p>
        </div>
        <div className="footer-links">
          <h3>Explore</h3>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#about">Heritage</a>
            </li>
            <li>
              <a href="#services">Services</a>
            </li>
            <li>
              <a href="#gallery">Gallery</a>
            </li>
          </ul>
        </div>
        <div className="footer-links">
          {/* <h3>Contact Us</h3>
          <p>📍 Addis Alem, Oromia, Ethiopia</p>
          <p>📧 visitors@gmail.com</p>
          <div className="social-links">
            <a href="https://t.me/PilgrimPathway" target="_blank" rel="noreferrer">Telegram: @PilgrimPathway</a>
            <a href="https://tiktok.com/@SacredViews" target="_blank" rel="noreferrer">TikTok: @SacredViews</a>
          </div> */}
          <h3>Contact Us</h3>
          <ul>
            <li>
              <a href="mailto:email.com">
                <i className="fas fa-envelope"></i> addisalem@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+15551234567">
                <i className="fas fa-phone"></i> +1 (555) 123-4567
              </a>
            </li>

            <li>
              <a
                href="https://maps.app.goo.gl/tW9B5bQ7Mf2yhWQQ6"
                target="_blank"
                rel="noreferrer"
              >
                <i className="fas fa-map-marker-alt"></i> Addis Alem, Ethiopia
              </a>
            </li>
          </ul>
        </div>
        <div className="footer-newsletter">
          <h3>Stay Updated</h3>
          <div className="newsletter-form">
            <input type="email" placeholder="Your Email" />
            <button className="btn btn-primary">Subscribe</button>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>
          &copy; {new Date().getFullYear()} Addis Church. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
