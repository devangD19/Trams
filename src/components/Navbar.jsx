import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDrawer = () => {
    setIsDrawerOpen(!isDrawerOpen);
  };

  return (
    <>
      <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <div className="navbar-left">
            <button 
              className="menu-toggle-btn" 
              onClick={toggleDrawer}
              aria-label="Toggle Navigation Menu"
              aria-expanded={isDrawerOpen}
            >
              <Menu size={24} color="#ffffff" />
            </button>
          </div>
          
          <div className="navbar-center">
            <a href="/" className="navbar-logo">Assignment</a>
          </div>

          <div className="navbar-right">
            <a href="#contact" className="nav-contact-link">Get in Touch</a>
          </div>
        </div>
      </header>

      {/* Drawer Overlay */}
      <div 
        className={`drawer-overlay ${isDrawerOpen ? 'open' : ''}`} 
        onClick={toggleDrawer}
      ></div>

      {/* Slide-out Navigation Drawer */}
      <nav className={`nav-drawer ${isDrawerOpen ? 'open' : ''}`}>
        <div className="drawer-header">
          <span className="drawer-title">Navigation</span>
          <button 
            className="close-drawer-btn" 
            onClick={toggleDrawer}
            aria-label="Close Menu"
          >
            <X size={24} color="#111111" />
          </button>
        </div>

        <ul className="drawer-links">
          <li><a href="#hero" onClick={toggleDrawer}>Home</a></li>
          <li><a href="#about" onClick={toggleDrawer}>Studio</a></li>
          <li><a href="#services" onClick={toggleDrawer}>Service</a></li>
          <li><a href="#testimonials" onClick={toggleDrawer}>Testimonials</a></li>
          <li><a href="#newsletter" onClick={toggleDrawer}>Newsletter</a></li>
          <li><a href="#contact" onClick={toggleDrawer}>Contact</a></li>
        </ul>

        <div className="drawer-footer">
          <p>© 2026 Assignment. All rights reserved.</p>
        </div>
      </nav>
    </>
  );
}
