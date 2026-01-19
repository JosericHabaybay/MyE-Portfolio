import React from 'react';

const Reflection = () => {
  return (
    <section id="reflection" className="section">
      <div className="container">
        <h2 className="section-title">Reflection / Learning Journey</h2>
        <div className="reflection-content">
          <div className="reflection-intro">
            <p>
              My On-the-Job Training (OJT) experience at the electric cooperative was a valuable opportunity for me to apply the knowledge I gained in school to real workplace situations. The tasks assigned to me helped improve not only my technical skills but also my interpersonal and professional abilities.
            </p>
          </div>

          <div className="reflection-cards">
            <div className="reflection-card">
              <div className="reflection-card-icon">
                <i className="fas fa-download"></i>
              </div>
              <h3 className="reflection-card-title">Software Installation & Configuration</h3>
              <p className="reflection-card-text">
                One of my main responsibilities was installing and configuring software applications. Through this task, I learned the importance of accuracy, system compatibility, and following proper procedures to ensure that computers function efficiently. I also assisted in computer troubleshooting and maintenance, which enhanced my problem-solving skills and gave me hands-on experience in identifying and resolving common technical issues.
              </p>
            </div>

            <div className="reflection-card">
              <div className="reflection-card-icon">
                <i className="fas fa-database"></i>
              </div>
              <h3 className="reflection-card-title">Data Management & Documentation</h3>
              <p className="reflection-card-text">
                Another important task was encoding the names of new members and creating documents for new consumers of the electric cooperative. This helped me develop attention to detail, data accuracy, and proper document organization. I realized how crucial correct data entry is, as errors can affect records and services provided to consumers.
              </p>
            </div>

            <div className="reflection-card">
              <div className="reflection-card-icon">
                <i className="fas fa-users"></i>
              </div>
              <h3 className="reflection-card-title">Customer Service & Communication</h3>
              <p className="reflection-card-text">
                In addition, I assisted senior consumers during their transactions. This experience taught me patience, respect, and effective communication, especially when dealing with individuals who need extra assistance. It also helped me understand the importance of good customer service in a professional environment.
              </p>
            </div>
          </div>

          <div className="reflection-conclusion">
            <div className="reflection-conclusion-icon">
              <i className="fas fa-lightbulb"></i>
            </div>
            <h3 className="reflection-conclusion-title">Overall Experience</h3>
            <p className="reflection-conclusion-text">
              Overall, my OJT experience allowed me to grow both personally and professionally. I gained practical skills, workplace discipline, and confidence in handling real responsibilities. The learnings I acquired during my OJT will be useful in my future career, as they prepared me to work efficiently, responsibly, and respectfully in a professional setting.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Reflection;
