import React from 'react';
import './Services.css';

function Services() {
  const services = [
    {
      id: 1,
      title: 'Solar System Installation',
      description: 'Complete off-grid and hybrid solar solutions for residential and commercial applications.',
      features: ['Custom system design', 'Professional installation', 'Grid-tie & off-grid options', 'Energy monitoring'],
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 17V19M12 21V19M12 19H10M12 19H14M4 12H2M6.31412 6.31412L4.8999 4.8999M17.6859 6.31412L19.1001 4.8999M22 12H20M17 12C17 14.7614 14.7614 17 12 17C9.23858 17 7 14.7614 7 12C7 9.23858 9.23858 7 12 7C14.7614 7 17 9.23858 17 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 2,
      title: 'Water Business Solutions',
      description: 'Solar-powered systems for water vending machines and purification plants.',
      features: ['Water ATM power solutions', 'RO system integration', 'Borehole solar pumps', '24/7 operation'],
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 16.58C21.0512 15.5308 21.0512 13.8692 20 12.82C18.9487 11.7708 18.9487 10.1092 20 9.06C21.0512 8.01083 21.0512 6.34917 20 5.3L14.42 10.88C15.4692 11.9312 17.1308 11.9312 18.18 10.88C19.2292 9.82875 19.2292 8.16708 18.18 7.12C17.1308 6.07292 15.4692 6.07292 14.42 7.12L9 12.54L3.58 7.12C2.53125 6.07292 0.869583 6.07292 -0.18 7.12C-1.22917 8.16708 -1.22917 9.82875 -0.18 10.88C0.869583 11.9312 2.53125 11.9312 3.58 10.88L9 16.3L11.88 13.42C10.8287 12.3708 10.8287 10.7092 11.88 9.66C12.9292 8.61083 14.5908 8.61083 15.64 9.66C16.6892 10.7092 16.6892 12.3708 15.64 13.42L12.76 16.3L14.42 17.96C15.4692 19.0092 17.1308 19.0092 18.18 17.96C19.2292 16.9108 19.2292 15.2492 18.18 14.2C17.1308 13.1508 15.4692 13.1508 14.42 14.2L9 19.62L7.34 17.96C6.29083 16.9108 4.62917 16.9108 3.58 17.96C2.53125 19.0092 2.53125 20.6708 3.58 21.72C4.62917 22.7692 6.29083 22.7692 7.34 21.72L9 20.06L10.66 21.72C11.7092 22.7692 13.3708 22.7692 14.42 21.72C15.4692 20.6708 15.4692 19.0092 14.42 17.96L12.76 16.3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 3,
      title: 'Maintenance & Support',
      description: 'Comprehensive maintenance packages and 24/7 technical support services.',
      features: ['Preventive maintenance', 'Emergency repairs', 'Remote monitoring', 'Spare parts supply'],
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 2H6C4.89543 2 4 2.89543 4 4V20C4 21.1046 4.89543 22 6 22H18C19.1046 22 20 21.1046 20 20V8L14 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M14 2V8H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 13H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M16 17H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M10 9H9H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
    {
      id: 4,
      title: 'System Upgrades',
      description: 'Expand and upgrade existing systems to meet growing energy demands.',
      features: ['Capacity expansion', 'Technology upgrades', 'Battery bank additions', 'Performance optimization'],
      icon: (
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M23 6L13.5 15.5L8.5 10.5L1 18M23 6H17M23 6V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      )
    },
  ];

  const packages = [
    { 
      name: 'Home Solar Kit', 
      capacity: '1-3 kW',
      features: ['Basic lighting', 'TV & entertainment', 'Phone charging', 'Small appliances'],
      price: 'From KES 180,000'
    },
    { 
      name: 'Business Package', 
      capacity: '3-5 kW',
      features: ['Shop lighting', 'POS systems', 'Refrigeration', 'Office equipment'],
      price: 'From KES 350,000'
    },
    { 
      name: 'Water Business', 
      capacity: '5-10 kW',
      features: ['Water ATMs', 'RO systems', 'Freezers', 'Pumping systems'],
      price: 'From KES 550,000'
    },
    { 
      name: 'Industrial', 
      capacity: '10+ kW',
      features: ['Borehole pumps', 'Manufacturing', 'Large facilities', '24/7 operations'],
      price: 'Custom Quote'
    },
  ];

  return (
    <section className="services" id="services">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Our Services</div>
          <h2 className="section-title">Solar Energy Solutions</h2>
          <p className="section-subtitle">
            Professional solar installations and maintenance services for homes, 
            businesses, and industrial applications across Kenya.
          </p>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div className="service-card" key={service.id}>
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
              <ul className="service-features">
                {service.features.map((feature, index) => (
                  <li key={index} className="feature">
                    <span className="feature-marker"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="service-action">
                <button className="service-button">
                  Learn More
                  <span className="button-arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="packages-section">
          <div className="packages-header">
            <h3 className="packages-title">Solar Packages</h3>
            <p className="packages-subtitle">Tailored solutions for different energy needs</p>
          </div>
          
          <div className="packages-grid">
            {packages.map((pkg, index) => (
              <div className="package-card" key={index}>
                <div className="package-header">
                  <h4 className="package-name">{pkg.name}</h4>
                  <div className="package-capacity">{pkg.capacity}</div>
                </div>
                <ul className="package-features">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="package-feature">
                      <span className="feature-check">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <div className="package-footer">
                  <div className="package-price">{pkg.price}</div>
                  <button className="package-button">Get Quote</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="benefits-section">
          <div className="benefits-content">
            <h3 className="benefits-title">Why Choose Our Solar Solutions</h3>
            <div className="benefits-grid">
              <div className="benefit">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4>Certified Quality</h4>
                <p>Tier-1 solar panels and certified installation standards</p>
              </div>
              <div className="benefit">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 15V3M12 15L8 11M12 15L16 11M2 17L2 21M22 17L22 21M18 17L18 21M6 17L6 21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4>Professional Installation</h4>
                <p>Clean, safe installations by trained technicians</p>
              </div>
              <div className="benefit">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4>24/7 Support</h4>
                <p>Round-the-clock technical support and maintenance</p>
              </div>
              <div className="benefit">
                <div className="benefit-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 1V23M17 5H9.5C8.57174 5 7.6815 5.36875 7.02513 6.02513C6.36875 6.6815 6 7.57174 6 8.5C6 9.42826 6.36875 10.3185 7.02513 10.9749C7.6815 11.6313 8.57174 12 9.5 12H14.5C15.4283 12 16.3185 12.3687 16.9749 13.0251C17.6313 13.6815 18 14.5717 18 15.5C18 16.4283 17.6313 17.3185 16.9749 17.9749C16.3185 18.6313 15.4283 19 14.5 19H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h4>Warranty Protection</h4>
                <p>Comprehensive warranty on equipment and workmanship</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;