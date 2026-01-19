import React from 'react';

const Home = () => {
  // Function to convert Google Drive link to displayable image URL
  const getImageUrl = (imageUrl) => {
    if (!imageUrl || imageUrl === '#') return '';
    
    if (imageUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
      return imageUrl;
    }
    
    if (imageUrl.includes('drive.google.com')) {
      const fileIdMatch = imageUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (fileIdMatch) {
        const fileId = fileIdMatch[1];
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1000`;
      }
    }
    
    return imageUrl;
  };

  const handleScroll = (e, sectionId) => {
    e.preventDefault();
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="home-section">
      <div className="container">
        <div className="home-content">
          <div className="text-content">
            <p className="eyebrow">Information Technology Student</p>
            <h1 className="greeting">Hello, my name is <span className="highlight">Jose Ric Habaybay Jr.</span></h1>
            <h2 className="role">I'm an aspiring web developer and designer.</h2>
            <p className="description">
              I love building clean, responsive, and user-friendly websites. This portfolio showcases my journey in IT,
              from academics to projects, internships, and continuous learning.
            </p>
            <div className="cta-section">
              <a 
                href="https://docs.google.com/document/d/1v1Z8bFiSt3mdWu7WappZQs_TiUHst5zw/export?format=pdf" 
                className="btn-primary"
                download="Jose_Ric_Habaybay_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Resume
              </a>
              <div className="social-links">
                <a href="https://www.facebook.com/jiji.dump.215793/" className="social-icon" aria-label="Facebook">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://mail.google.com/mail/u/0/#inbox" className="social-icon" aria-label="Email">
                  <i className="fas fa-envelope"></i>
                </a>
                <a href="https://github.com/JosericHabaybay" className="social-icon" aria-label="GitHub">
                  <i className="fab fa-github"></i>
                </a>
                
              </div>
            </div>
          </div>
          <div className="profile-section">
            <a 
              
            >
              <img 
                src={getImageUrl('https://drive.google.com/file/d/13zYjOM7iuCYUNYTARdEDwNCGc3ZGam4b/view?usp=drive_link')} 
                alt="Profile" 
                className="profile-image"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
