import React from 'react';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Educational Background</h2>
        <div className="education-content">
          <div className="education-timeline">
            <div className="education-item">
              <div className="education-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="education-card">
                <div className="education-header">
                  <span className="education-year">2026 - Present</span>
                  <span className="education-badge">Current</span>
                </div>
                <h3 className="education-degree">Bachelor of Science in Information Technology</h3>
                <p className="education-institution">
                  <i className="fas fa-university"></i>
                  Consolatrix College of Toledo City Inc.
                </p>
                <p className="education-description">
                An Information Technology student focusing on web development and creating functional, user-friendly websites using modern tools and technologies.
                </p>
                <div className="education-tags">
                  <span className="education-tag">Web Development</span>
                  <span className="education-tag">HTML, CSS, JavaScript</span>
                  <span className="education-tag">UI/UX Design</span>
                </div>
              </div>
            </div>

            <div className="education-item">
              <div className="education-icon">
                <i className="fas fa-school"></i>
              </div>
              <div className="education-card">
                <div className="education-header">
                  <span className="education-year">2021 - 2022</span>
                </div>
                <h3 className="education-degree">Senior High School</h3>
                <p className="education-institution">
                  <i className="fas fa-university"></i>
                  Luray II National High School
                </p>
                <p className="education-description">
                  Completed senior high school with focus on Humanities and Social Sciences track graduated with skills in communication, creativity, and digital technology.
                </p>
                <div className="education-tags">
                  <span className="education-tag">HUMSS</span>
                  <span className="education-tag">Academic Excellence</span>
                </div>
              </div>
            </div>

            <div className="education-item">
              <div className="education-icon">
                <i className="fas fa-book"></i>
              </div>
              <div className="education-card">
                <div className="education-header">
                  <span className="education-year">2017 - 2020</span>
                </div>
                <h3 className="education-degree">Junior High School</h3>
                <p className="education-institution">
                  <i className="fas fa-university"></i>
                  Luray II National High School
                </p>
                <p className="education-description">
                  Completed junior high school with strong academic performance. 
                  Participated in various extracurricular activities and competitions.
                </p>
                <div className="education-tags">
                  <span className="education-tag">Academic Achievement</span>
                </div>
              </div>
            </div>

            <div className="education-item">
              <div className="education-icon">
                <i className="fas fa-pencil-alt"></i>
              </div>
              <div className="education-card">
                <div className="education-header">
                  <span className="education-year">2011 - 2016</span>
                </div>
                <h3 className="education-degree">Elementary School</h3>
                <p className="education-institution">
                  <i className="fas fa-university"></i>
                  South City Central School
                </p>
                <p className="education-description">
                  Completed elementary education with excellent academic standing. 
                  Developed fundamental skills in reading, writing, mathematics, and social studies. 
                  Participated in school activities and events.
                </p>
                <div className="education-tags">
                  <span className="education-tag">Foundation Learning</span>
                  <span className="education-tag">Academic Excellence</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
