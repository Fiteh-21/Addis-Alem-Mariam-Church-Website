import React from 'react';
import './ServiceInfo.css';

const ServiceInfo = () => {
  const services = [
    {
      title: 'Sunday Liturgy',
      time: '6:00 AM - 11:00 AM',
      desc: 'Experience the deep-rooted Orthodox chant (Mezmur) and liturgical traditions in our weekly Sunday worship.',
      icon: '⛪'
    },
    {
      title: 'Religious School',
      time: 'Daily Sessions',
      desc: 'Training in liturgy, hymnography (Zema), biblical studies, and the ancient Ge\'ez language.',
      icon: '🏫'
    },
    {
      title: 'Pilgrimage',
      time: 'Year-round',
      desc: 'A place of prayer and celebration, especially during major festivals like Hidar Tsion.',
      icon: '🧭'
    }
  ];

  return (
    <section id="services" className="services-section">
      <div className="section-title">
        <h2>Join Our Services</h2>
        <p>Experience the divine presence in our community gatherings.</p>
      </div>
      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card glass-card">
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <span className="service-time">{service.time}</span>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceInfo;
