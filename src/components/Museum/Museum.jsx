import React from 'react';
import './Museum.css';

const Museum = () => {
  return (
    <section id="museum" className="museum-section">
      <div className="museum-grid">
        <div className="museum-content">
          <div className="section-title" style={{ textAlign: 'left' }}>
            <h2>Imperial Museum</h2>
            <p>A glimpse into the imperial and ecclesiastical history.</p>
          </div>
          <p className="description">
            Located adjacent to the church, our museum houses a unique collection of sacred and royal artifacts. From the crowns and robes of Emperor Menelik II to ancient religious manuscripts and ceremonial crosses, the museum preserves the spiritual legacy of the region.
          </p>
          <ul className="museum-features">
            <li><span>👑</span> Royal Crowns & Robes of Menelik II</li>
            <li><span>📜</span> Ancient Religious Manuscripts</li>
            <li><span>✝</span> Historic Ceremonial Crosses</li>
            <li><span>🏡</span> 1900s Historical Residences</li>
          </ul>
        </div>
        <div className="museum-gallery">
          <div className="museum-card glass-card">
            <img src="/images/photo_7_2025-06-27_05-08-02.jpg" alt="Historical Museum" />
            <div className="card-info">
              <h3>Church Museum</h3>
              <p>Housing the royal and spiritual treasures of the church.</p>
            </div>
          </div>
          <div className="museum-card glass-card">
            <img src="/images/photo_12_2025-06-27_05-08-02.jpg" alt="Sacred Artifacts" />
            <div className="card-info">
              <h3>Sacred Artifacts</h3>
              <p>Preserving centuries of Orthodox tradition.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Museum;
