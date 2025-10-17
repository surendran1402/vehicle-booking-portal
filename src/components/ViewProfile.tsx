import React from 'react';
import './ViewProfile.css';

const ViewProfile: React.FC = () => {
  const userRole = localStorage.getItem('userRole') || 'faculty';
  const isLoggedIn = localStorage.getItem('isLoggedIn');

  return (
    <div className="view-profile-container">
      <div className="view-profile-content">
        <h1>Profile</h1>
        
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              <i className="fa fa-user"></i>
            </div>
            <div className="profile-info">
              <h2>User Profile</h2>
              <p className="profile-role">{userRole.charAt(0).toUpperCase() + userRole.slice(1)}</p>
            </div>
          </div>
          
          <div className="profile-details">
            <div className="detail-item">
              <label>Role:</label>
              <span>{userRole}</span>
            </div>
            <div className="detail-item">
              <label>Status:</label>
              <span className="status-active">Active</span>
            </div>
            <div className="detail-item">
              <label>Login Status:</label>
              <span className={isLoggedIn ? 'status-logged-in' : 'status-logged-out'}>
                {isLoggedIn ? 'Logged In' : 'Logged Out'}
              </span>
            </div>
          </div>
          
          <div className="profile-actions">
            <button className="action-btn primary">
              <i className="fa fa-edit"></i> Edit Profile
            </button>
            <button className="action-btn secondary">
              <i className="fa fa-cog"></i> Settings
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewProfile;
