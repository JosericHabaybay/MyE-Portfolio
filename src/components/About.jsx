import React from 'react';

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-intro">
            <p className="about-name-title">
              I'm <span className="about-name">Jose Ric Habaybay Jr.</span> and <span className="about-title">Web Developer</span>
            </p>
            <p className="about-description">
              Welcome to my portfolio! I'm an Information Technology student with a passion for web development 
              and technology. I enjoy creating innovative solutions and learning new technologies. My journey in IT 
              has been exciting, and I'm constantly seeking opportunities to grow and improve my skills.
            </p>
          </div>

          <div className="about-details-grid">
            <div className="personal-info">
              <h3 className="info-section-title">Personal Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <span className="info-label">Birthday:</span>
                  <span className="info-value">April 15, 2004</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Age:</span>
                  <span className="info-value">21</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Nickname:</span>
                  <span className="info-value">JiJi</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Email:</span>
                  <span className="info-value">josericdhabaybayjr@gmail.com</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Degree:</span>
                  <span className="info-value">BSIT</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Phone:</span>
                  <span className="info-value">09164842019</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Country:</span>
                  <span className="info-value">Philippines</span>
                </div>
                <div className="info-item">
                  <span className="info-label">Freelance:</span>
                  <span className="info-value">Available</span>
                </div>
              </div>
            </div>

            <div className="skills-progress">
              <h3 className="info-section-title">Skills</h3>
              <div className="progress-bars">
                <div className="progress-item">
                  <div className="progress-label">
                    <span>HTML</span>
                    <span className="progress-percent">95%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '95%' }}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <div className="progress-label">
                    <span>CSS</span>
                    <span className="progress-percent">90%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '90%' }}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <div className="progress-label">
                    <span>JavaScript</span>
                    <span className="progress-percent">75%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '75%' }}></div>
                  </div>
                </div>
                <div className="progress-item">
                  <div className="progress-label">
                    <span>React</span>
                    <span className="progress-percent">70%</span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: '70%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          
          </div>
        </div>
      
    </section>
  );
};

export default About;
