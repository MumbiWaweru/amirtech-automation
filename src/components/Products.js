import React from 'react';
import './Products.css';

function Products() {
  const products = [
    {
      id: 1,
      name: 'Milk ATM System',
      category: 'Vending Solutions',
      description: 'Automated milk dispensing with precise temperature control and hygiene management.',
      features: ['Large capacity storage', 'Automated dispensing', 'Temperature controlled', 'Digital payment ready'],
      price: 'KES 65,000',
      specs: ['Capacity: 200L', 'Power: 220V', 'Warranty: 12 months']
    },
    {
      id: 2,
      name: 'Water ATM Machine',
      category: 'Water Solutions',
      description: 'Fully automatic water refilling station with smart sensor technology.',
      features: ['Fully automatic operation', 'Smart sensor technology', 'Auto-shutoff feature', 'Payment system ready'],
      price: 'KES 110,000',
      specs: ['Capacity: 500L', 'Flow Rate: 60L/min', 'Warranty: 18 months']
    },
    {
      id: 3,
      name: 'Cooking Oil Dispenser',
      category: 'Food Service',
      description: 'Hygienic oil dispensing system with calibrated measurements and contamination prevention.',
      features: ['Prevents contamination', 'Calibrated measurements', 'Space-saving design', 'Easy to operate'],
      price: 'KES 30,000',
      specs: ['Capacity: 100L', 'Accuracy: ±10ml', 'Material: Food-grade']
    },
    {
      id: 4,
      name: 'RO Purification System',
      category: 'Water Treatment',
      description: 'Advanced reverse osmosis system for commercial-grade water purification.',
      features: ['Removes 99.9% impurities', 'Commercial grade', 'High flow rates', 'Energy efficient'],
      price: 'KES 450,000',
      specs: ['Capacity: 250LPH', 'Recovery: 60%', 'Filters: 6-stage']
    },
  ];

  return (
    <section className="products" id="products">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Our Products</div>
          <h2 className="section-title">Smart Vending Solutions</h2>
          <p className="section-subtitle">
            Premium automated systems engineered for reliability, efficiency, 
            and maximum return on investment.
          </p>
        </div>
        
        <div className="products-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <div className="product-header">
                <div className="product-category">{product.category}</div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
              </div>
              
              <div className="product-features">
                <h4 className="features-title">Key Features</h4>
                <ul className="features-list">
                  {product.features.map((feature, index) => (
                    <li key={index} className="feature-item">
                      <span className="feature-icon"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="product-specs">
                <h4 className="specs-title">Specifications</h4>
                <div className="specs-grid">
                  {product.specs.map((spec, index) => (
                    <div key={index} className="spec-item">
                      {spec}
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="product-footer">
                <div className="price-section">
                  <div className="price-label">Starting from</div>
                  <div className="price">{product.price}</div>
                </div>
                <button className="product-button">
                  Request Quote
                  <span className="button-arrow">→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="products-cta">
          <p>Need a customized solution for your business?</p>
          <a href="#contact" className="cta-button">
            Contact Our Engineering Team
          </a>
        </div>
      </div>
    </section>
  );
}

export default Products;