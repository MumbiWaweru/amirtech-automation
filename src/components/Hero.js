import React from 'react';
import './Hero.css';

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-tagline">
            <span className="tagline-badge">Innovating Retail Automation</span>
          </div>
          
          <h1 className="hero-title">
            Advanced Vending Solutions
            <span className="title-highlight"> & Solar Systems</span>
          </h1>
          
          <p className="hero-description">
            Amirtech Automation delivers premium automated vending systems and solar energy 
            solutions that empower businesses across Africa with efficiency, reliability, 
            and sustainable technology.
          </p>
          
          <div className="hero-actions">
            <a href="#products" className="btn btn-primary">
              View Our Products
            </a>
            <a href="#contact" className="btn btn-outline">
              Schedule Consultation
            </a>
          </div>
          
          <div className="hero-features">
            <div className="feature">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="feature-text">
                <h4>24/7 Operation</h4>
                <p>Round-the-clock automated service</p>
              </div>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="feature-text">
                <h4>Proven Reliability</h4>
                <p>99% uptime guarantee</p>
              </div>
            </div>
            
            <div className="feature">
              <div className="feature-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L3 7V12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12V7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 16C14.2091 16 16 14.2091 16 12C16 9.79086 14.2091 8 12 8C9.79086 8 8 9.79086 8 12C8 14.2091 9.79086 16 12 16Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div className="feature-text">
                <h4>Smart Monitoring</h4>
                <p>Real-time IoT tracking</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="visual-placeholder">
            <div className="machine-preview">
              <div className="machine-screen"></div>
              <div className="machine-buttons">
                <div className="button"></div>
                <div className="button"></div>
                <div className="button"></div>
              </div>
            </div>
            <div className="solar-panel"></div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;