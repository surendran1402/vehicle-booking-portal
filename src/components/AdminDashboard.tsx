import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AdminDashboard.css';
import { faAlignCenter } from '@fortawesome/free-solid-svg-icons';
import { getPositionOfLineAndCharacter } from 'typescript';

interface BookingRecord {
  _id: string;
  facultyId: string;
  facultyName: string;
  departName: string;
  purpose: string;
  modeOfTransport: string;
  startDate: string;
  endDate: string;
  location: string;
  status: string;
  createdAt: string;
}

const AdminDashboard: React.FC = () => {
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/facultyRecords');
      setBookings(response.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
  };

  const updateStatus = async (bookingId: string, newStatus: string) => {
    setLoading(true);
    try {
      await axios.patch(`http://localhost:3001/api/updateStatus/${bookingId}`, { status: newStatus });
      setBookings(bookings.map(booking =>
        booking._id === bookingId ? { ...booking, status: newStatus } : booking
      ));
    } catch (error) {
      console.error('Error updating status:', error);
      alert('Error updating booking status');
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('isLoggedIn');
    navigate('/login');
  };

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.facultyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.facultyId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.departName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBookings = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return '#10b981';
      case 'rejected': return '#ef4444';
      case 'pending': return '#f59e0b';
      default: return '#6b7280';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'approved': return 'Approved';
      case 'rejected': return 'Rejected';
      case 'pending': return 'Pending';
      default: return 'Unknown';
    }
  };

  return (
    <div className="admin-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Vehicle Booking Portal - Admin</h1>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-header-section">
          <h2>All Booking Requests</h2>
          <div className="stats-container">
            <div className="stat-card">
              <div className="stat-number">{bookings.length}</div>
              <div className="stat-label1">Total Requests</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{bookings.filter(b => b.status === 'pending').length}</div>
              <div className="stat-label">Pending</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{bookings.filter(b => b.status === 'approved').length}</div>
              <div className="stat-label">Approved</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">{bookings.filter(b => b.status === 'rejected').length}</div>
              <div className="stat-label">Rejected</div>
            </div>
          </div>
        </div>

        <div className="filters-section">
          <div className="search-container">
            <input
              type="text"
              placeholder="Search by faculty name, ID, or department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>
          <div className="filter-container">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        <div className="table-container">
          <div className="table-card">
            <table className="bookings-table">
              <thead>
                <tr>
                  <th>Faculty ID</th>
                  <th>Faculty Name</th>
                  <th>Department</th>
                  <th>Purpose</th>
                  <th>Transport</th>
                  <th>Location</th>
                  <th>Start Date</th>
                  <th>End Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {paginatedBookings.map((booking) => (
                  <tr key={booking._id}>
                    <td>{booking.facultyId}</td>
                    <td>{booking.facultyName}</td>
                    <td>{booking.departName}</td>
                    <td>{booking.purpose}</td>
                    <td>{booking.modeOfTransport}</td>
                    <td>{booking.location}</td>
                    <td>{new Date(booking.startDate).toLocaleDateString()}</td>
                    <td>{new Date(booking.endDate).toLocaleDateString()}</td>
                    <td>
                      <span 
                        className="status-badge"
                        style={{ backgroundColor: getStatusColor(booking.status) }}
                      >
                        {getStatusText(booking.status)}
                      </span>
                    </td>
                    <td>
                      {booking.status === 'pending' ? (
                        <div className="action-buttons">
                          <button
                            onClick={() => updateStatus(booking._id, 'approved')}
                            className="approve-btn"
                            disabled={loading}
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => updateStatus(booking._id, 'rejected')}
                            className="reject-btn"
                            disabled={loading}
                          >
                            Reject
                          </button>
                        </div>
                      ) : (
                        <span className="action-completed">
                          {getStatusText(booking.status)}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {paginatedBookings.length === 0 && (
              <div className="empty-state">
                <p>No booking requests found.</p>
              </div>
            )}
          </div>

          {totalPages > 1 && (
            <div className="pagination">
              <button
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="pagination-btn"
              >
                Previous
              </button>
              <span className="pagination-info">
                Page {currentPage} of {totalPages}
              </span>
              <button
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
                className="pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
