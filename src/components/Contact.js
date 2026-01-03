import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    interest: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real application, you would send this data to your backend
    console.log('Form submitted:', formData);
    setSubmitted(true);
    
    // Reset form after 3 seconds
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        interest: '',
        message: ''
      });
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section className="contact" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Contact Us</div>
          <h2 className="section-title">Get In Touch</h2>
          <p className="section-subtitle">
            Ready to transform your business with smart automation solutions? 
            Contact our team for expert consultation.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <div className="info-card">
              <h3 className="info-title">Contact Information</h3>
              <p className="info-description">
                Reach out to our team for sales inquiries, technical support, 
                or partnership opportunities.
              </p>
              
              <div className="contact-details">
                <div className="detail-item">
                  <div className="detail-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92H19C11.83 20.92 6 15.09 6 7.92V5.92C6 5.37 6.45 4.92 7 4.92H10C10.55 4.92 11 5.37 11 5.92V10.42C11 10.78 10.82 11.11 10.52 11.3L8.3 12.68C9.35 15.51 11.48 17.64 14.31 18.69L15.69 16.47C15.89 16.17 16.21 16 16.58 16H21C21.55 16 22 16.45 22 17V16.92Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="detail-content">
                    <h4 className="detail-label">Phone Number</h4>
                    <p className="detail-value">+254 700 123 456</p>
                    <p className="detail-note">Mon-Fri: 8AM-5PM, Sat: 9AM-2PM</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <div className="detail-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="detail-content">
                    <h4 className="detail-label">Email Address</h4>
                    <p className="detail-value">info@amirtechautomation.co.ke</p>
                    <p className="detail-note">Sales & General Inquiries</p>
                  </div>
                </div>
                
                <div className="detail-item">
                  <div className="detail-icon">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div className="detail-content">
                    <h4 className="detail-label">Office Location</h4>
                    <p className="detail-value">Nairobi, Kenya</p>
                    <p className="detail-note">Serving clients nationwide</p>
                  </div>
                </div>
              </div>
              
              <div className="contact-cta">
                <h4 className="cta-title">Prefer to call?</h4>
                <p className="cta-description">
                  Speak directly with our technical team for immediate assistance.
                </p>
                <a href="tel:+254700123456" className="cta-button">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M22 16.92V19.92C22 20.47 21.55 20.92 21 20.92H19C11.83 20.92 6 15.09 6 7.92V5.92C6 5.37 6.45 4.92 7 4.92H10C10.55 4.92 11 5.37 11 5.92V10.42C11 10.78 10.82 11.11 10.52 11.3L8.3 12.68C9.35 15.51 11.48 17.64 14.31 18.69L15.69 16.47C15.89 16.17 16.21 16 16.58 16H21C21.55 16 22 16.45 22 17V16.92Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Call Now: +254 700 123 456
                </a>
              </div>
            </div>
          </div>

          <div className="contact-form-section">
            <div className="form-card">
              <h3 className="form-title">Send Us a Message</h3>
              
              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <h4 className="success-title">Message Sent Successfully!</h4>
                  <p className="success-text">
                    Thank you for contacting Amirtech Automation. Our team will 
                    get back to you within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      className="form-input"
                      required
                    />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="email" className="form-label">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="your.email@example.com"
                        className="form-input"
                        required
                      />
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="phone" className="form-label">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+254 700 000 000"
                        className="form-input"
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="company" className="form-label">
                      Company Name
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Your company name (optional)"
                      className="form-input"
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="interest" className="form-label">
                      Area of Interest *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleChange}
                      className="form-select"
                      required
                    >
                      <option value="">Select an option</option>
                      <option value="milk-atm">Milk ATM Machines</option>
                      <option value="water-atm">Water ATM Machines</option>
                      <option value="oil-dispenser">Cooking Oil Dispensers</option>
                      <option value="solar">Solar Energy Systems</option>
                      <option value="maintenance">Maintenance Services</option>
                      <option value="other">Other Inquiry</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="message" className="form-label">
                      Your Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your requirements, timeline, and any specific needs..."
                      rows="5"
                      className="form-textarea"
                      required
                    />
                  </div>
                  
                  <button type="submit" className="submit-button">
                    Send Message
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M22 2L11 13M22 2L15 22L11 13M22 2L2 9L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                </form>
              )}
              
              <div className="form-note">
                <p className="note-text">
                  * Required fields. By submitting this form, you agree to our 
                  privacy policy and consent to being contacted by our team.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;