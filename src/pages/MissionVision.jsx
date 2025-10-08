import React from 'react';
import '../styles/MissionVision.css'; 

const MissionVision = () => {
  return (
    <div className="container mt-5">
      <h2 className="page-header">PnC Mission and Vision</h2>

      <div className="vision-mission-container">
        {/* Mission Card */}
        <div className="card-item">
          <div className="card-header">
            <div className="card-icon">
              
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>

            </div>
            <h3 className="card-title">Mission</h3>
          </div>
          <p className="card-text">
            “As an institution of higher learning, PnC (UC) is committed to equip individuals with knowledge, skills, and values that will enable them to achieve their professional goals and provide leadership and service for national development.”
          </p>
        </div>

        {/* Vision Card */}
        <div className="card-item">
          <div className="card-header">
            <div className="card-icon">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            </div>
            <h3 className="card-title">Vision</h3>
          </div>
          <p className="card-text">
            “A premier institution of higher learning in Region IV, developing globally-competitive and value-laden professionals and leaders instrumental to community development and nation building.”
          </p>
        </div>
      </div>
    </div>
  );
};

export default MissionVision;