import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setMessage("🎉 Thank you for subscribing! Welcome to the tribe.");
      setEmail("");
    } else {
      setMessage("Please enter a valid email address.");
    }
  };

  return (
    <section className="newsletter-section">
      <div className="newsletter-inner">
        <span className="newsletter-tag">✦ Stay Connected</span>
        <h2>Subscribe to Our <span>Newsletter</span></h2>
        <div className="newsletter-divider"></div>
        <p>
          Join our community for exclusive updates, new arrivals, artisan stories, 
          and special offers delivered right to your inbox.
        </p>

        <form className="newsletter-form" onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-label="Email for newsletter"
            required
          />
          <button type="submit">Subscribe</button>
        </form>

        {message && <p className="newsletter-message">{message}</p>}
        <p className="newsletter-note">🔒 We respect your privacy. Unsubscribe anytime.</p>
      </div>
    </section>
  );
};

export default Newsletter;
