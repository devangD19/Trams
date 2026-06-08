import React from 'react';
import { MoveRight } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    id: 1,
    tag: 'Office of multiple interior content',
    title: 'Collaborative & partnership',
    link: '#contact'
  },
  {
    id: 2,
    tag: 'The merged US Airlines flights experimental',
    title: 'We talk about our weight',
    link: '#contact'
  },
  {
    id: 3,
    tag: 'Data/Asset format, visual, digital',
    title: 'Piloting digital confidence',
    link: '#contact',
    hasBadge: true,
    badgeUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&h=80&q=80'
  }
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="container services-container">
        {/* Section Title */}
        <div className="services-header">
          <h2 className="services-heading">
            What we <span className="highlight-pill-green">can</span> <br />
            offer you!
          </h2>
        </div>

        {/* Services List */}
        <div className="services-list">
          {servicesData.map((service) => (
            <a 
              key={service.id} 
              href={service.link} 
              className="service-row-link"
            >
              <div className="service-row">
                {/* Left side tag info */}
                <div className="service-tag-col">
                  <span className="service-tag">{service.tag}</span>
                </div>

                {/* Center title info */}
                <div className="service-title-col">
                  <h3 className="service-title">
                    {service.title}
                    {service.hasBadge && (
                      <span className="service-badge-inline animate-float">
                        <img src={service.badgeUrl} alt="Service badge decoration" />
                      </span>
                    )}
                  </h3>
                </div>

                {/* Right side arrow */}
                <div className="service-arrow-col">
                  <div className="arrow-wrapper">
                    <MoveRight size={24} className="service-arrow-icon" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
