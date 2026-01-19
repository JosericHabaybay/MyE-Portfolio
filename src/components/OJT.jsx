import React from 'react';

const OJT = () => {
  return (
    <section id="ojt" className="section">
      <div className="container">
        <h2 className="section-title">
          <i className="fas fa-building"></i> OJT / Internship
        </h2>
        <div className="ojt-content">
          <div className="ojt-item">
            <div className="ojt-header">
              <div className="ojt-info-grid">
                <div className="ojt-info-item">
                  <span className="ojt-label">Company Name:</span>
                  <span className="ojt-value">CEBECO III ELECTRIC COOPERATIVE,&nbsp;INC.</span>
                </div>
                <div className="ojt-info-item">
                  <span className="ojt-label">Duration:</span>
                  <span className="ojt-value">486 HOURS</span>
                </div>
                <div className="ojt-info-item">
                  <span className="ojt-label">Position:</span>
                  <span className="ojt-value">IT Intern</span>
                </div>
              </div>
            </div>

            <div className="ojt-section">
              <h4 className="ojt-section-title">
                <i className="fas fa-tasks"></i> Tasks & Responsibilities:
              </h4>
              <ul className="ojt-tasks">
                <li>Installed and configured software applications</li>
                <li>Encoding the names of the new members of the electric cooperative</li>
                <li>Assisting the senior consumers in their transactions</li>
                <li>Assisted in computer troubleshooting and maintenance</li>
                <li>Making a document on the new consumers of the electric cooperative</li>
              </ul>
            </div>

            <div className="ojt-section">
              <h4 className="ojt-section-title">
                <i className="fas fa-tools"></i> Tools Used:
              </h4>
              <div className="ojt-tools">
                <span className="tool-tag">Microsoft Office</span>
                <span className="tool-tag">Google Workspace</span>
                <span className="tool-tag">LAN tools</span>
              </div>
            </div>

            <div className="ojt-reflection">
              <h4 className="ojt-section-title">
                <i className="fas fa-pencil-alt"></i> OJT Reflection
              </h4>
              <p className="reflection-text">
              My OJT experience gave me the opportunity to apply my classroom knowledge in a real workplace setting. 
              I learned the value of teamwork, time management, and effective communication. It also improved my technical skills, 
              particularly in basic troubleshooting and system operations, while helping me become more confident and responsible in handling real tasks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OJT;
