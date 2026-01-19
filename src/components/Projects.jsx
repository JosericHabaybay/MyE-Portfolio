import React, { useEffect, useRef, useState } from 'react';

const Projects = () => {
  const railRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);

 
  const getImageUrl = (imageUrl) => {
    if (!imageUrl || imageUrl === '#') return '';
    
    
    if (imageUrl.match(/\.(jpg|jpeg|png|gif|webp)$/i)) {
      return imageUrl;
    }
    
    
    if (imageUrl.includes('drive.google.com')) {
      const fileIdMatch = imageUrl.match(/\/d\/([a-zA-Z0-9_-]+)/);
      if (fileIdMatch) {
        const fileId = fileIdMatch[1];
        // Use Google Drive thumbnail service for images
        return `https://drive.google.com/thumbnail?id=${fileId}&sz=w1920`;
      }
    }
    
    return imageUrl;
  };


  const screenshots = [
    { id: 1, name: 'Home Page', url: 'https://drive.google.com/file/d/14mhRTyzYFT_uYCcTQE3PGdLCgQ5Zz2Ue/view?usp=sharing' },
    { id: 2, name: 'Calendar Page', url: 'https://drive.google.com/file/d/1SOtJ5SgILzxmFwFgXqFMoJJTSRtx2xsR/view?usp=sharing' }, 
    { id: 3, name: 'Notification Page', url: 'https://drive.google.com/file/d/1YJq1l3esKSsq5dYZMsXzpMKMwvO5fAgX/view?usp=sharing' }, 
    { id: 4, name: 'Profile Page', url: 'https://drive.google.com/file/d/1SMrVfxuE0Y3uPc239aXGk066mZ6SC3fV/view?usp=sharing' }, 
    { id: 5, name: 'Attendance Page', url: 'https://drive.google.com/file/d/1flRx6knTkzTQBpwySGdyijt4z-f9RxTf/view?usp=sharing' }  
  ];

  const scrollToIdx = (idx) => {
    const rail = railRef.current;
    if (!rail) return;
    const cards = Array.from(rail.querySelectorAll('.screenshot-card'));
    const card = cards[idx];
    if (!card) return;
    rail.scrollTo({
      left: card.offsetLeft - 16,
      behavior: 'smooth'
    });
    setActiveIdx(idx);
  };

  const onPrev = () => scrollToIdx((activeIdx - 1 + screenshots.length) % screenshots.length);
  const onNext = () => scrollToIdx((activeIdx + 1) % screenshots.length);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    const handleScroll = () => {
      const cards = Array.from(rail.querySelectorAll('.screenshot-card'));
      const railLeft = rail.scrollLeft;
      const railCenter = railLeft + rail.clientWidth / 2;

      for (let i = 0; i < cards.length; i++) {
        const card = cards[i];
        const cardCenter = card.offsetLeft + card.offsetWidth / 2;
        if (Math.abs(cardCenter - railCenter) < card.offsetWidth / 2) {
          setActiveIdx(i);
          break;
        }
      }
    };

    rail.addEventListener('scroll', handleScroll);
    return () => rail.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Projects & Capstone</h2>
        <div className="projects-content">
          <div className="project-card">
            <div className="project-header">
              <h3 className="project-title">EventEase</h3>
              <div className="project-roles">
                <span className="role-badge">Project Manager</span>
              </div>
            </div>

            <div className="project-screenshots">
              <h4 className="screenshots-title">Project Screenshots:</h4>
              <div className="screenshots-carousel">
                <button 
                  className="carousel-nav carousel-prev" 
                  onClick={onPrev}
                  aria-label="Previous screenshot"
                >
                  <i className="fas fa-chevron-left"></i>
                </button>
                <div className="screenshots-rail" ref={railRef}>
                  {screenshots.map((screenshot, idx) => (
                    <div 
                      key={screenshot.id} 
                      className={`screenshot-card ${idx === activeIdx ? 'active' : ''}`}
                    >
                      <div className="screenshot-image-wrapper">
                        <img 
                          src={getImageUrl(screenshot.url)} 
                          alt={screenshot.name}
                          className="screenshot-image"
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/800x600/1e293b/22d3ee?text=Add+Screenshot+' + screenshot.id;
                          }}
                        />
                      </div>
                      <p className="screenshot-name">{screenshot.name}</p>
                    </div>
                  ))}
                </div>
                <button 
                  className="carousel-nav carousel-next" 
                  onClick={onNext}
                  aria-label="Next screenshot"
                >
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            </div>

            <div className="project-technologies">
              <h4 className="tech-title">Technologies Used:</h4>
              <div className="tech-grid">
                <div className="tech-column">
                  <div className="tech-item">
                    <i className="fas fa-code"></i>
                    <span><strong>Languages:</strong> Javascript/Typescript, PHP, SQL, JSON, HTML, CSS</span>
                  </div>
                  <div className="tech-item">
                    <i className="fab fa-react"></i>
                    <span><strong>Framework:</strong> React Native, Expo, Laravel</span>
                  </div>
                  <div className="tech-item">
                    <i className="fas fa-desktop"></i>
                    <span><strong>Frontend:</strong> React Native, Expo, Typescript, NativeWind, Axious</span>
                  </div>
                </div>
                <div className="tech-column">
                  <div className="tech-item">
                    <i className="fas fa-server"></i>
                    <span><strong>Backend:</strong> Laravel, MySQL, Vite, Tailwind CSS</span>
                  </div>
                  <div className="tech-item">
                    <i className="fas fa-database"></i>
                    <span><strong>Database:</strong> MySQL</span>
                  </div>
                  <div className="tech-item">
                    <i className="fas fa-palette"></i>
                    <span><strong>Styling:</strong> CSS, React Native StyleSheet</span>
                  </div>
                  <div className="tech-item">
                    <i className="fas fa-tools"></i>
                    <span><strong>Tools:</strong> Git, VS Code</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="project-divider"></div>

            <div className="project-description">
              <h4 className="desc-title">Description:</h4>
              <p className="desc-text">
              EventEase is a mobile-based platform designed to streamline event management and scheduling for Consolatrix College of Toledo City Inc. 
It enables students, faculty, and administrators to efficiently organize, tracks, and participate in school events. 
The platform enhances communication by providing real-time notifications, event updates, and an interactive calendar.
              </p>
            </div>

            <div className="project-actions">
              <a href="https://youtu.be/QWpDtcbjTkQ?si=7tJ0CaQ_qN2vrEaS" className="project-btn btn-demo" target="_blank" rel="noopener noreferrer">
                <i className="fas fa-play"></i>
                Watch Demo
              </a>
              <a href="https://github.com/gennesisebonalo/EventEase-FINAL" className="project-btn btn-github" target="_blank" rel="noopener noreferrer">
                <i className="fab fa-github"></i>
                View GitHub
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
