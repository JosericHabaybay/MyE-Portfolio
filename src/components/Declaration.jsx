import React from 'react';

const Declaration = () => {
  return (
    <section id="declaration" className="section">
      <div className="container">
        <h2 className="section-title">Declaration & Ethics</h2>
        <div className="declaration-content">
          <div className="declaration-badge">
            <i className="fas fa-certificate"></i>
          </div>
          
          <div className="declaration-main">
            <div className="declaration-card">
              <div className="declaration-card-header">
                <i className="fas fa-shield-alt"></i>
                <h3>Originality & Authenticity</h3>
              </div>
              <p>
                I hereby declare that all information, documents, and contents presented in this e-portfolio are my own original work. All tasks, records, and activities included were completed during my On-the-Job Training (OJT) experience. Proper acknowledgment and references have been provided where necessary.
              </p>
            </div>

            <div className="declaration-card">
              <div className="declaration-card-header">
                <i className="fas fa-lock"></i>
                <h3>Ethics & Privacy</h3>
              </div>
              <p>
                This e-portfolio was prepared in accordance with the principles of academic honesty, professional ethics, and data privacy policies. Confidential information has been handled responsibly, and personal data of individuals and the organization have been protected and used solely for educational purposes.
              </p>
            </div>
          </div>

          <div className="declaration-footer">
            <div className="declaration-signature">
              <div className="signature-line"></div>
              <p className="signature-name">Jose Ric Habaybay Jr.</p>
              <p className="signature-title">Portfolio Owner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Declaration;
