import React from 'react';
import './ContactSection.css';

const ContactSection = () => {
  return (
    <section className="contact-section">
      <div className="contact-container">
        <div className="contact-text">
          <h2>Get in Touch</h2>
          <p>We’d love to hear from you! Feel free to reach out with any questions or inquiries.</p>
        </div>
        <a href="/contact" className="contact-btn">Contact Us</a>
      </div>
    </section>
  );
};

export default ContactSection;
