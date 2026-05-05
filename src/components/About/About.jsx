import React from "react";
import "./About.css";

const About = () => {
  return (
    <section id="about" className="about">
      <div className="about-grid">
        <div className="about-image">
          <img
            src="/images/photo_2_2025-06-27_05-08-02.jpg"
            alt="Church Bell Tower"
            className="glass-card"
          />
          <div className="experience-badge">
            <span className="years">100+</span>
            <span className="text">Years of Heritage</span>
          </div>
        </div>
        <div className="about-content">
          <div className="section-title" style={{ textAlign: "left" }}>
            <h2>A Sacred Legacy</h2>
            <p>Established during the reign of Emperor Menelik II.</p>
          </div>
          <p className="description">
            Reise Adbarat Wogedamat Dagmit Tsion Addis Alem Mariam Church is a
            historic testament to Ethiopia's deep-rooted Orthodox traditions.
            Originally envisioned by Emperor Menelik II as a spiritual hub for a
            potential new capital, the church features the repurposed royal
            Throne Hall, adding a regal touch to its spiritual ambiance.
          </p>
          <div className="stats-grid">
            <div className="stat-item">
              <h3>1900s</h3>
              <p>Foundation Era</p>
            </div>
            <div className="stat-item">
              <h3>Regal</h3>
              <p>Throne Hall</p>
            </div>
            <div className="stat-item">
              <h3>Sacred</h3>
              <p>Pilgrimage Site</p>
            </div>
          </div>
          <button className="btn btn-primary">
            <a
              href="https://web.facebook.com/p/%E1%88%AD%E1%8A%A5%E1%88%B0-%E1%8A%A0%E1%8B%B5%E1%89%A3%E1%88%AB%E1%89%B5-%E1%8B%88%E1%8C%88%E1%8B%B3%E1%88%9B%E1%89%B5-%E1%8B%B3%E1%8C%8D%E1%88%9A%E1%89%B5-%E1%8C%BD%E1%8B%AE%E1%8A%95-%E1%8A%A0%E1%8B%B2%E1%88%B5-%E1%8A%A0%E1%88%88%E1%88%9D-%E1%88%9B%E1%88%AD%E1%8B%AB%E1%88%9D-%E1%8B%A8%E1%8C%88%E1%8B%B3%E1%88%99-%E1%8A%A5%E1%8A%93-%E1%8B%A8%E1%8C%B8%E1%89%A0%E1%88%8D-%E1%89%A6%E1%89%B3%E1%8B%8B-%E1%88%9D%E1%88%B5%E1%8A%AD%E1%88%AD%E1%8A%90%E1%89%B5-%E1%88%98%E1%8C%8D%E1%88%88%E1%8C%AB-%E1%8D%94%E1%8C%85-100066234501538/?_rdc=1&_rdr#"
              target="_blank"
            >
              Discover More History
            </a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default About;
