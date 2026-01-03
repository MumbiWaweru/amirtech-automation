import React, { useState } from 'react';
import './Testimonials.css';

function Testimonials() {
  const testimonials = [
    {
      id: 1,
      name: 'David Kariuki',
      position: 'Retail Business Owner',
      company: 'QuickMart Supermarket',
      location: 'Nairobi, Kenya',
      content: 'The milk ATM installation has transformed our dairy section. Customer satisfaction increased by 40% and we\'ve reduced waste significantly. The 24/7 operation capability has been a game-changer for our business.',
      rating: 5
    },
    {
      id: 2,
      name: 'Sarah Mwangi',
      position: 'Operations Manager',
      company: 'Clean Water Solutions',
      location: 'Kisumu, Kenya',
      content: 'Our water refilling stations powered by Amirtech solar systems have been incredibly reliable. The smart monitoring system provides real-time insights that help us optimize operations and reduce downtime.',
      rating: 5
    },
    {
      id: 3,
      name: 'James Omondi',
      position: 'Restaurant Owner',
      company: 'Urban Kitchen',
      location: 'Mombasa, Kenya',
      content: 'The cooking oil dispenser has improved our kitchen efficiency and reduced costs by 35%. The hygiene benefits alone make it worth the investment. Professional installation and ongoing support have been excellent.',
      rating: 5
    },
    {
      id: 4,
      name: 'Grace Wanjiru',
      position: 'Facility Manager',
      company: 'Green Valley Mall',
      location: 'Nakuru, Kenya',
      content: 'We installed multiple Amirtech machines across our mall. The consistent performance and low maintenance requirements have exceeded our expectations. The ROI was faster than projected.',
      rating: 5
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  const goToTestimonial = (index) => {
    setCurrentIndex(index);
  };

  const renderStars = (rating) => {
    return (
      <div className="stars">
        {[...Array(5)].map((_, i) => (
          <span key={i} className={i < rating ? 'star filled' : 'star'}>
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <section className="testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Testimonials</div>
          <h2 className="section-title">Client Success Stories</h2>
          <p className="section-subtitle">
            Hear from businesses across Kenya that have transformed their 
            operations with our automation solutions.
          </p>
        </div>

        <div className="testimonial-carousel">
          <div className="carousel-controls">
            <button 
              className="carousel-button prev" 
              onClick={prevTestimonial}
              aria-label="Previous testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            
            <button 
              className="carousel-button next" 
              onClick={nextTestimonial}
              aria-label="Next testimonial"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          <div className="testimonial-wrapper">
            <div 
              className="testimonial-track" 
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {testimonials.map((testimonial) => (
                <div className="testimonial-slide" key={testimonial.id}>
                  <div className="testimonial-card">
                    <div className="quote-mark">"</div>
                    
                    <div className="testimonial-content">
                      <p className="testimonial-text">{testimonial.content}</p>
                      
                      <div className="testimonial-rating">
                        {renderStars(testimonial.rating)}
                        <span className="rating-text">Excellent Service</span>
                      </div>
                    </div>

                    <div className="testimonial-author">
                      <div className="author-avatar">
                        {testimonial.name.charAt(0)}
                      </div>
                      <div className="author-info">
                        <h4 className="author-name">{testimonial.name}</h4>
                        <p className="author-position">{testimonial.position}</p>
                        <div className="author-company">
                          <span className="company-name">{testimonial.company}</span>
                          <span className="company-location">{testimonial.location}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="carousel-indicators">
            {testimonials.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentIndex ? 'active' : ''}`}
                onClick={() => goToTestimonial(index)}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>

        <div className="testimonial-stats">
          <div className="stat">
            <div className="stat-number">98%</div>
            <div className="stat-label">Client Satisfaction Rate</div>
          </div>
          <div className="stat">
            <div className="stat-number">45+</div>
            <div className="stat-label">Cities Across Kenya</div>
          </div>
          <div className="stat">
            <div className="stat-number">500+</div>
            <div className="stat-label">Successful Installations</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;