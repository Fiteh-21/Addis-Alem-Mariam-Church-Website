import React from 'react';
import './Giving.css';

const Giving = () => {
  return (
    <section id="giving" className="giving-section">
      <div className="giving-container glass-card">
        <div className="giving-content">
          <h2>Support Our Mission</h2>
          <p>
            Your generosity helps us maintain our heritage, support the community, and spread the message of faith. Every contribution, large or small, makes a difference.
          </p>
          <div className="giving-options">
            <div className="option">
              <h3>Tithe</h3>
              <p>Monthly spiritual contribution</p>
            </div>
            <div className="option">
              <h3>Projects</h3>
              <p>Restoration & building funds</p>
            </div>
            <div className="option">
              <h3>Charity</h3>
              <p>Supporting those in need</p>
            </div>
          </div>
          <button className="btn btn-primary">Give Online Now</button>
        </div>
      </div>
    </section>
  );
};

export default Giving;
