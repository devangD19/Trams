import React from 'react';
import './Newsletter.css';

export default function Newsletter() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for subscribing!');
  };

  return (
    <section id="newsletter" className="newsletter-section">
      {/* Decorative Wavy Lines on Top */}
      <div className="newsletter-decor-top">
        <svg width="120" height="30" viewBox="0 0 120 30" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M5,15 C25,5 45,25 65,15 C85,5 105,25 115,15" stroke="#FF7B7B" strokeWidth="2" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Decorative Purple Half-circle on Bottom Right */}
      <div className="newsletter-decor-right animate-float">
        <div className="purple-crescent-tilt"></div>
      </div>

      <div className="container newsletter-container">
        <div className="newsletter-content">
          <h2 className="newsletter-heading">
            Subscribe to <br />
            our newsletter
          </h2>
          
          <p className="newsletter-description">
            To make your day special and work more memorable.
          </p>

          <form onSubmit={handleSubmit} className="newsletter-form">
            <div className="input-group">
              <input 
                type="email" 
                placeholder="Enter your email address..." 
                className="email-input"
                required 
                aria-label="Email Address"
              />
              <button type="submit" className="subscribe-btn">
                Subscribe Now
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
