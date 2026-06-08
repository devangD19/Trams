import React from 'react';
import './Footer.css';

export default function Footer() {
  return (
    <footer id="contact" className="footer-section">
      <div className="container footer-container">
        
        {/* Column 1: Company Links */}
        <div className="footer-column">
          <h4 className="footer-title">Company</h4>
          <ul className="footer-links">
            <li><a href="#hero">Home</a></li>
            <li><a href="#about">Studio</a></li>
            <li><a href="#services">Service</a></li>
            <li><a href="#blog">Blog</a></li>
          </ul>
        </div>

        {/* Column 2: Terms & Policies */}
        <div className="footer-column">
          <h4 className="footer-title">Terms & Policies</h4>
          <ul className="footer-links">
            <li><a href="#privacy">Privacy Policy</a></li>
            <li><a href="#terms">Terms & Conditions</a></li>
            <li><a href="#partner">Partner</a></li>
            <li><a href="#accessibility">Accessibility</a></li>
          </ul>
        </div>

        {/* Column 3: Follow Us */}
        <div className="footer-column">
          <h4 className="footer-title">Follow Us</h4>
          <ul className="footer-links">
            <li><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a></li>
            <li><a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
            <li><a href="https://dribbble.com" target="_blank" rel="noopener noreferrer">Dribbble</a></li>
            <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a></li>
          </ul>
        </div>

        {/* Column 4: Contact */}
        <div className="footer-column">
          <h4 className="footer-title">Terms & Policies</h4> {/* Wait, in the design this column header says Contact/Terms & Policies. We'll label it Contact/Office details */}
          <address className="footer-address">
            <p className="address-line">349-D, Sunrise Ave,</p>
            <p className="address-line">230 High St, NY, USA</p>
            <p className="phone-line"><a href="tel:8894320980">889-4320980</a></p>
            <p className="email-line"><a href="mailto:info@assignment.com">info@assignment.com</a></p>
          </address>
        </div>

      </div>

      {/* Copyright Bar */}
      <div className="footer-copyright">
        <div className="container copyright-container">
          <p>© 2026 Assignment. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
