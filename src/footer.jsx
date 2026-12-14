import React, { useState } from 'react';
import './Footer.css';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (agreeToTerms && email) {
      console.log('Subscribed with:', email);
      // Handle subscription logic here
      setEmail('');
      setAgreeToTerms(false);
    }
  };

  return (
    <footer className="traditional-footer">
      <div className="footer-container">
        {/* Main Header Section */}
        <div className="footer-header">
          <h1 className="footer-main-title">Traditional Recipes for Your Delight</h1>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Our Address:</strong>
              <span>256th North Neuwill Avenue, 19302, USA</span>
            </div>
            <div className="contact-item">
              <strong>Phone Number:</strong>
              <span>0-800-525-00-250</span>
            </div>
          </div>
        </div>

        <div className="footer-divider"></div>

        {/* Main Content Sections */}
        <div className="footer-content">
          {/* Left Section - Sakuri */}
          <div className="sakuri-section">
            <div className="sakuri-header">
              <h2 className="sakuri-title">
                <span className="email-icon"><img src="Images/Illustration/footer-logo.png" alt="" /></span>
                
              </h2>
            </div>
            <p className="sakuri-description">
              Unique sushi and rolls crafted with traditional Japanese recipes and a love for detail. 
              Discover the perfect blend of fresh ingredients and refined flavors in our menu.
            </p>
          </div>

          {/* Right Sections - Navigation Links */}
          <div className="footer-sections">
            {/* Explore Section */}
            <div className="footer-section">
              <h3 className="section-title">Explore</h3>
              <ul className="footer-links">
                <li><a href="#articles">AIRCLE5</a></li>
                <li><a href="#fad">FAD</a></li>
                <li><a href="#contacts">CONTACTS</a></li>
                <li><a href="#testimonials">TESTIMONIALS</a></li>
              </ul>
            </div>

            {/* Restaurant Section */}
            <div className="footer-section">
              <h3 className="section-title">Restaurant</h3>
              <ul className="footer-links">
                <li><a href="#products">PRODUCTS</a></li>
                <li><a href="#gallery">GALLERY</a></li>
                <li><a href="#about">ABOUT US</a></li>
                <li><a href="#blog">BLOG</a></li>
              </ul>
            </div>

            {/* Subscribe Section */}
            <div className="footer-section">
              <h3 className="section-title">Subscribe</h3>
              <form className="subscribe-form" onSubmit={handleSubmit}>
                <div className="email-input-container">
                  <input
                    type="email"
                    placeholder="Your email ..."
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="email-input"
                  />
                </div>
                <div className="terms-container">
                  <label className="terms-label">
                    <input
                      type="checkbox"
                      checked={agreeToTerms}
                      onChange={(e) => setAgreeToTerms(e.target.checked)}
                      className="terms-checkbox"
                    />
                    <span className="checkmark"></span>
                    I have read and agree to the terms & conditions
                  </label>
                </div>
                <button 
                  type="submit" 
                  className="subscribe-button"
                  disabled={!agreeToTerms || !email}
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;