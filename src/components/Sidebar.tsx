import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Sidebar.css';

const Sidebar: React.FC = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const navigate = useNavigate();

  const expandSidebar = () => {
    setIsExpanded(true);
  };

  const collapseSidebar = () => {
    setIsExpanded(false);
  };

  const logout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  return (
    <div className="sidebar">
      <nav className="sidebar-nav">
        <button
          className="nav-btn"
          onClick={() => navigate('/dashboard')}
        >
          Dashboard
        </button>
        <button
          className="nav-btn"
          onClick={() => navigate('/add-record')}
        >
          Book vehicle
        </button>
        <button
          className="nav-btn active"
          onClick={() => navigate('/record-list')}
        >
          Record List
        </button>
        <button
          className="nav-btn logout-btn"
          onClick={logout}
        >
          Logout
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
