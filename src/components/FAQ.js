import React, { useState } from 'react';
import './FAQ.css';

function FAQ() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: 'What is the typical installation timeline for your vending machines?',
      answer: 'Most installations are completed within 1-2 business days. This includes site assessment, machine delivery, installation, testing, and operator training. Solar system installations typically take 3-5 days depending on system size.'
    },
    {
      question: 'Do you provide maintenance and support services?',
      answer: 'Yes, we offer comprehensive maintenance packages including preventive maintenance every 6 months, 24/7 emergency support, spare parts supply, and remote monitoring services. All our machines come with a standard 12-month warranty.'
    },
    {
      question: 'Can the machines operate in areas with unreliable electricity?',
      answer: 'Absolutely. Our machines are designed with energy efficiency in mind and can be paired with solar power systems or backup generators. We offer hybrid solutions that ensure 24/7 operation even in areas with inconsistent power supply.'
    },
    {
      question: 'What payment methods do you accept for machine purchases?',
      answer: 'We accept multiple payment methods including M-Pesa, bank transfers, and cash. For larger purchases, we offer flexible financing options and payment plans to make our solutions accessible to growing businesses.'
    },
    {
      question: 'Do you provide training for machine operators?',
      answer: 'Yes, comprehensive training is included with every installation. We train your staff on machine operation, basic troubleshooting, daily maintenance procedures, and best practices for maximizing efficiency and profitability.'
    },
    {
      question: 'What is the expected return on investment for your machines?',
      answer: 'Most clients achieve ROI within 6-12 months depending on location and usage. Our machines are designed for high efficiency and low operating costs, with typical profit margins of 40-60% on dispensed products.'
    },
    {
      question: 'Can you customize machines for specific business needs?',
      answer: 'Yes, we offer customization options including branding, capacity modifications, payment system integrations, and specialized configurations for unique business requirements. Contact our engineering team to discuss custom solutions.'
    },
    {
      question: 'What regions do you serve in Kenya?',
      answer: 'We serve clients nationwide across all major counties including Nairobi, Mombasa, Kisumu, Nakuru, Eldoret, and beyond. Our installation and support teams are strategically located to ensure timely service across Kenya.'
    }
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-header">
          <div className="section-label">FAQ</div>
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-subtitle">
            Find answers to common questions about our products, services, 
            and business partnership opportunities.
          </p>
        </div>

        <div className="faq-grid">
          <div className="faq-content">
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <div 
                  className={`faq-item ${activeIndex === index ? 'active' : ''}`} 
                  key={index}
                >
                  <button 
                    className="faq-question"
                    onClick={() => toggleFAQ(index)}
                    aria-expanded={activeIndex === index}
                  >
                    <span className="question-text">{faq.question}</span>
                    <span className="faq-icon">
                      {activeIndex === index ? (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      ) : (
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      )}
                    </span>
                  </button>
                  <div className="faq-answer">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="faq-sidebar">
            <div className="sidebar-card">
              <h3 className="sidebar-title">Still Have Questions?</h3>
              <p className="sidebar-description">
                Our technical team is ready to answer any specific questions 
                about our products and services.
              </p>
              
              <div className="contact-info">
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92H19C11.83 20.92 6 15.09 6 7.92V5.92C6 5.37 6.45 4.92 7 4.92H10C10.55 4.92 11 5.37 11 5.92V10.42C11 10.78 10.82 11.11 10.52 11.3L8.3 12.68C9.35 15.51 11.48 17.64 14.31 18.69L15.69 16.47C15.89 16.17 16.21 16 16.58 16H21C21.55 16 22 16.45 22 17V16.92Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <div className="contact-label">Call Us</div>
                    <div className="contact-value">+254 700 123 456</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <div className="contact-label">Email Us</div>
                    <div className="contact-value">info@amirtechautomation.co.ke</div>
                  </div>
                </div>
                
                <div className="contact-item">
                  <div className="contact-icon">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="contact-details">
                    <div className="contact-label">Business Hours</div>
                    <div className="contact-value">Mon-Fri: 8AM-5PM</div>
                    <div className="contact-value">Sat: 9AM-2PM</div>
                  </div>
                </div>
              </div>
              
              <a href="#contact" className="sidebar-button">
                Contact Support Team
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FAQ;