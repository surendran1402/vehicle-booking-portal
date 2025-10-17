import React from 'react';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  return (
    <div className="dashboard">
      <div className="dashboard-content">
        <h1>Dashboard</h1>
        <div className="dashboard-cards">
          <div className="card">
            <h3>Total Records</h3>
            <p>Welcome to the Vehicle Booking System Dashboard</p>
          </div>
          <div className="card">
            <h3>Pending Requests</h3>
            <p>Manage your booking requests</p>
          </div>
          <div className="card">
            <h3>Approved Requests</h3>
            <p>View approved bookings</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
