import React from 'react';
import './FeatureSection.css';

export default function FeatureSection() {
  return (
    <section className="features-wrapper">
      {/* Soft glowing background effect */}
      <div className="features-glow-bg"></div>

      {/* Decorative Red Connecting SVG Path (Desktop & Tablet) */}
      <div className="features-connecting-line">
        <svg width="100%" height="100%" viewBox="0 0 1440 800" fill="none" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
          <path 
            d="M 900 200 C 600 220, 300 150, 450 400 C 580 620, 850 450, 600 700" 
            stroke="#FF7B7B" 
            strokeWidth="1.5" 
            fill="none" 
            strokeDasharray="4 4"
            className="connecting-path"
          />
        </svg>
      </div>

      {/* Section 1: Tomorrow (Image Right) */}
      <div id="about" className="feature-section section-1 container">
        <div className="feature-text-col">
          <h2 className="feature-heading">
            Tomorrow should <br />
            be better than <span className="highlight-dark-underline">today</span>
          </h2>
          <p className="feature-description">
            We are a team of strategists, designers, communications, researchers. Together, we solve the complex problems that happen when you reduce it to the things that matter.
          </p>
          <a href="#services" className="read-more-link">
            Read more <span className="link-line"></span>
          </a>
        </div>

        <div className="feature-image-col">
          <div className="image-circle-container">
            {/* Triangle Accent 1 */}
            <div className="triangle-accent tr-1">
              <svg width="60" height="60" viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,60 L45,10 L60,60 Z" fill="#FF7B7B" />
              </svg>
            </div>
            
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&h=500&q=80" 
              alt="Team collaboration meeting" 
              className="circle-image img-1"
            />
          </div>
        </div>
      </div>

      {/* Section 2: Progress (Image Left) */}
      <div className="feature-section section-2 container">
        <div className="feature-image-col">
          <div className="image-circle-container">
            {/* Triangle Accent 2 - Top Left */}
            <div className="triangle-accent tr-2">
              <svg width="65" height="65" viewBox="0 0 65 65" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10,65 L55,5 L65,65 Z" fill="#FF7B7B" />
              </svg>
            </div>
            
            {/* Triangle Accent 3 - Bottom Right */}
            <div className="triangle-accent tr-3">
              <svg width="70" height="70" viewBox="0 0 70 70" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0,70 L35,15 L70,70 Z" fill="#FF7B7B" />
              </svg>
            </div>

            <img 
              src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=500&h=500&q=80" 
              alt="Team discussing project on laptop" 
              className="circle-image img-2"
            />
          </div>
        </div>

        <div className="feature-text-col">
          <h2 className="feature-heading">
            <span className="highlight-pill-green">See</span> how we can <br />
            help you <span className="highlight-yellow-underline">progress</span>
          </h2>
          <p className="feature-description">
            We add layers of fashion insight and options that dynamic design offers to accelerate the projects of a wide variety of sector clients, such as luxury design, digital, runway and retail research.
          </p>
          <a href="#services" className="read-more-link">
            Read more <span className="link-line"></span>
          </a>
        </div>
      </div>
    </section>
  );
}
