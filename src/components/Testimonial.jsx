import React from 'react';
import './Testimonial.css';

const floatingCustomers = [
  { id: 1, url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&h=100&q=80', className: 'cust-top-left', delay: '0.2s', size: 55 },
  { id: 2, url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=100&h=100&q=80', className: 'cust-mid-left', delay: '1.5s', size: 68 },
  { id: 3, url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=100&h=100&q=80', className: 'cust-bot-left', delay: '0.7s', size: 48 },
  { id: 4, url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&w=100&h=100&q=80', className: 'cust-top-right', delay: '2.1s', size: 50 },
  { id: 5, url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&h=100&q=80', className: 'cust-mid-right', delay: '1.1s', size: 52 },
  { id: 6, url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80', className: 'cust-bot-right', delay: '0.1s', size: 90 }
];

export default function Testimonial() {
  return (
    <section id="testimonials" className="testimonial-section">
      <div className="container testimonial-container">
        
        {/* Section Heading */}
        <h2 className="testimonial-heading">
          <span className="highlight-pill-green">What</span> our customer <br />
          says <span className="highlight-dark-underline">About Us</span>
        </h2>

        {/* Testimonial Wrapper holding Card and Floating Avatars */}
        <div className="testimonial-card-wrapper">
          
          {/* Floating Customer Avatars */}
          {floatingCustomers.map((cust) => (
            <div 
              key={cust.id} 
              className={`floating-avatar ${cust.className}`}
              style={{
                width: `${cust.size}px`,
                height: `${cust.size}px`,
                animationDelay: cust.delay
              }}
            >
              <img src={cust.url} alt="Client avatar" />
            </div>
          ))}

          {/* Testimonial Card */}
          <div className="testimonial-card">
            {/* Opening Quote Icon */}
            <span className="quote-mark open-quote">“</span>
            
            <p className="testimonial-text">
              Elementary delivered the site with all the features as they requested. After launch, the client faced a 50% increase in traffic within days of launch. They reported an increase in ability to use technologies that the company didn't work with before and proved to be easy to use and reliable.
            </p>
            
            {/* Closing Quote Icon */}
            <span className="quote-mark close-quote">”</span>
          </div>

        </div>
      </div>
    </section>
  );
}
