import React, { useState, useEffect } from 'react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'education', label: 'Educational Background' },
    { id: 'skills', label: 'Technical Skills' },
    { id: 'projects', label: 'Projects & Capstone' },
    { id: 'ojt', label: 'OJT / Internship' },
    { id: 'certifications', label: 'Certifications & Trainings' },
    { id: 'reflection', label: 'Reflection / Learning Journey' },
    { id: 'resume', label: 'Resume & Contact' },
    { id: 'declaration', label: 'Declaration & Ethics' }
  ];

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
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems
        .map(item => document.getElementById(item.id))
        .filter(Boolean);
      const scrollPosition = window.pageYOffset + 100;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="header">
      <div className="container">
        <div className="logo">
          <span className="logo-text">MY<span className="logo-highlight">E-Portfolio</span></span>
        </div>
        <nav className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={(e) => handleScroll(e, item.id)}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <div className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <i className="fas fa-bars"></i>
        </div>
      </div>
    </header>
  );
};

export default Header;
