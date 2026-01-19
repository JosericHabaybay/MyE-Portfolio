import React from 'react';

const Resume = () => {
  return (
    <section id="resume" className="section">
      <div className="container">
        <h2 className="section-title">Resume & Contact</h2>
        <div className="resume-content">
          <div className="resume-section">
            <div className="resume-header">
              <h3 className="resume-subtitle">Download My Resume</h3>
              <p className="resume-description">
                Get a detailed overview of my experience, skills, and achievements
              </p>
            </div>
            <div className="resume-download">
              <a 
                href="https://docs.google.com/document/d/1v1Z8bFiSt3mdWu7WappZQs_TiUHst5zw/export?format=pdf" 
                className="btn-primary"
                download="Jose_Ric_Habaybay_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fas fa-download"></i>
                Download Resume PDF
              </a>
            </div>
          </div>

          <div className="contact-section">
            <div className="contact-header">
              <h3 className="contact-title">Get In Touch</h3>
              <p className="contact-subtitle">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-info-card">
                <div className="contact-icon-wrapper">
                  <i className="fas fa-envelope"></i>
                </div>
                <h4 className="contact-label">Email</h4>
                <a href="https://mail.google.com/mail/u/0/#inbox" className="contact-value">
                  josericdhabaybayjr@gmail.com
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon-wrapper">
                  <i className="fas fa-phone"></i>
                </div>
                <h4 className="contact-label">Phone</h4>
                <a href="tel:09164842019" className="contact-value">
                  09164842019
                </a>
              </div>

              <div className="contact-info-card">
                <div className="contact-icon-wrapper">
                  <i className="fas fa-map-marker-alt"></i>
                </div>
                <h4 className="contact-label">Location</h4>
                <p className="contact-value">Philippines</p>
              </div>

              
            </div>

            <div className="social-section">
              <h4 className="social-title">Connect With Me</h4>
              <div className="social-links-grid">
                <a 
                  href="https://www.facebook.com/jiji.dump.215793/" 
                  className="social-link-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-facebook-f"></i>
                  <span>Facebook</span>
                </a>
                <a 
                  href="https://github.com/JosericHabaybay" 
                  className="social-link-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fab fa-github"></i>
                  <span>GitHub</span>
                </a>
                <a 
                  href="https://mail.google.com/mail/u/0/#inbox" 
                  className="social-link-card"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="fas fa-envelope"></i>
                  <span>Gmail</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
