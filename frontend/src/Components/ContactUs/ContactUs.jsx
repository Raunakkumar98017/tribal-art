import React, { useState } from 'react';
import './ContactUs.css';

const contactInfo = [
  { icon: '📍', title: 'Our Location', text: "India's Cultural Heritage Marketplace\nNew Delhi, India 110001" },
  { icon: '✉️', title: 'Email Us', text: 'info@tribalart.in\nsupport@tribalart.in' },
  { icon: '📞', title: 'Call Us', text: '+91 98765 43210\nMon–Sat, 9am – 6pm IST' },
  { icon: '🕐', title: 'Working Hours', text: 'Monday – Saturday\n9:00 AM – 6:00 PM IST' },
];

const ContactUs = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="contact-hero-inner">
          <span className="contact-hero-tag">✦ We'd Love to Hear from You</span>
          <h1>Get in <span>Touch</span></h1>
          <div className="contact-hero-divider"></div>
          <p>Whether you have a question about our artworks, artisans, or anything else — we're here for you.</p>
        </div>
      </div>

      <div className="contact-body">
        {/* Info Side */}
        <div className="contact-info-side">
          <h2>Contact <span>Information</span></h2>
          <div className="contact-gold-line"></div>
          <p>
            Our team is passionate about tribal art and always ready to assist you. 
            Reach out and we'll get back to you within 24 hours.
          </p>
          <div className="contact-info-cards">
            {contactInfo.map((info, i) => (
              <div key={i} className="contact-info-card">
                <div className="contact-card-icon">{info.icon}</div>
                <div className="contact-card-text">
                  <h4>{info.title}</h4>
                  <p style={{ whiteSpace: 'pre-line' }}>{info.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Form Side */}
        <div className="contact-form-side">
          {submitted ? (
            <div className="contact-success">
              <div className="contact-success-icon">🎉</div>
              <h3>Message Sent!</h3>
              <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <>
              <h3>Send Us a <span>Message</span></h3>
              <p>Fill out the form below and we'll be in touch soon.</p>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Full Name *</label>
                    <input id="name" name="name" type="text" placeholder="Your name" value={form.name} onChange={handleChange} required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address *</label>
                    <input id="email" name="email" type="email" placeholder="you@email.com" value={form.email} onChange={handleChange} required />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="subject">Subject</label>
                  <select id="subject" name="subject" value={form.subject} onChange={handleChange}>
                    <option value="">Select a subject</option>
                    <option>General Inquiry</option>
                    <option>Order Support</option>
                    <option>Artisan Partnership</option>
                    <option>Art Documentation</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="message">Message *</label>
                  <textarea id="message" name="message" placeholder="Write your message here..." value={form.message} onChange={handleChange} required />
                </div>
                <button type="submit" className="contact-submit-btn">Send Message →</button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
