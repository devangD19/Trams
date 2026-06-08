import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeatureSection from './components/FeatureSection';
import Services from './components/Services';
import Testimonial from './components/Testimonial';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -100px 0px', // Trigger slightly before entering screen
      threshold: 0.1
    };

    const handleIntersection = (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target); // Trigger only once
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(el => observer.observe(el));

    return () => {
      elements.forEach(el => observer.unobserve(el));
    };
  }, []);

  return (
    <>
      <Navbar />
      <main style={{ marginTop: '72px' }}> {/* Keep spacing under sticky navbar */}
        <div className="animate-on-scroll fade-in-section">
          <Hero />
        </div>
        <div className="animate-on-scroll fade-in-section">
          <FeatureSection />
        </div>
        <div className="animate-on-scroll fade-in-section">
          <Services />
        </div>
        <div className="animate-on-scroll fade-in-section">
          <Testimonial />
        </div>
        <div className="animate-on-scroll fade-in-section">
          <Newsletter />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
