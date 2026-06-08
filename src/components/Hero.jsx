import React from 'react';
import './Hero.css';

const avatars = [
  { id: 1, name: 'Alex', url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&h=150&q=80', offset: -15 },
  { id: 2, name: 'David', url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80', offset: 10 },
  { id: 3, name: 'Sarah', url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80', offset: -25 },
  { id: 4, name: 'Marcus', url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80', offset: 15 },
  { id: 5, name: 'Elena', url: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&h=150&q=80', offset: -10 },
  { id: 6, name: 'Jordan', url: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80', offset: 20 },
  { id: 7, name: 'Lisa', url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&h=150&q=80', offset: -5 }
];

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      {/* Decorative Wavy Lines - Left */}
      <div className="decor-wavy-left animate-float">
        <svg width="60" height="120" viewBox="0 0 60 120" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M10,10 C30,30 5,60 40,80 C60,95 20,110 30,115" stroke="#111111" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M20,5 C40,25 15,55 50,75 C70,90 30,105 40,110" stroke="#FF7B7B" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        </svg>
      </div>

      {/* Decorative Purple Half-circle - Right */}
      <div className="decor-purple-right animate-float" style={{ animationDelay: '1s' }}>
        <div className="purple-crescent"></div>
      </div>

      <div className="container hero-container">
        <div className="hero-content">
          <h1 className="hero-heading">
            The <span className="highlight-yellow">thinkers</span> and doers <br />
            were <span className="highlight-pink">changing</span> the <span className="highlight-green">status</span> Quo with
          </h1>
          
          <p className="hero-description">
            We are a team of strategists, designers, communications, researchers. Together, <br className="desktop-only" />
            we solve the complex problems that happen when you reduce it to the things that matter.
          </p>
        </div>

        {/* Floating Wavy Row of Avatars */}
        <div className="hero-avatars-wrapper">
          <div className="hero-avatars-row">
            {avatars.map((avatar, idx) => (
              <div 
                key={avatar.id} 
                className="avatar-item" 
                style={{ 
                  transform: `translateY(${avatar.offset}px)`,
                  animationDelay: `${idx * 0.2}s`
                }}
              >
                <img 
                  src={avatar.url} 
                  alt={avatar.name} 
                  className="avatar-image" 
                />
                <div className="avatar-tooltip">{avatar.name}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
