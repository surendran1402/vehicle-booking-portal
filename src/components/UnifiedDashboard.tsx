import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './UnifiedDashboard.css';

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

const UnifiedDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'book' | 'history'>('book');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [userRole, setUserRole] = useState<string>('faculty');
  const [formData, setFormData] = useState({
    facultyId: '',
    facultyName: '',
    department: '',
    purpose: '',
    modeOfTransport: '',
    startDate: '',
    endDate: '',
    location: ''
  });
  const [proof, setProof] = useState<File | null>(null);
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('userRole') || 'faculty';
    setUserRole(role);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed!");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size must be under 5MB!");
      return;
    }

    setProof(file);
  };

  const submitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const submitData = new FormData();
    submitData.append("facultyId", formData.facultyId);
    submitData.append("facultyName", formData.facultyName);
    submitData.append("departName", formData.department);
    submitData.append("purpose", formData.purpose);
    submitData.append("modeOfTransport", formData.modeOfTransport);
    submitData.append("startDate", formData.startDate);
    submitData.append("endDate", formData.endDate);
    submitData.append("location", formData.location);

    if (proof) {
      submitData.append("proof", proof);
    }

    try {
      await axios.post('http://localhost:3001/api/facultyRecords', submitData);
      alert("Booking request submitted successfully!");
      setFormData({
        facultyId: '',
        facultyName: '',
        department: '',
        purpose: '',
        modeOfTransport: '',
        startDate: '',
        endDate: '',
        location: ''
      });
      setProof(null);
      fetchBookings();
      setActiveTab('history');
    } catch (error) {
      console.error("Error submitting booking:", error);
      alert("Error submitting booking request.");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (bookingId: string, newStatus: string) => {
    if (userRole !== 'admin') return;
    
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

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.facultyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.facultyId.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.departName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || booking.status === statusFilter;
    
    // Faculty can only see their own bookings, admin can see all
    const isOwnBooking = userRole === 'admin' || booking.facultyId === formData.facultyId;
    
    return matchesSearch && matchesStatus && isOwnBooking;
  });

  const totalPages = Math.ceil(filteredBookings.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedBookings = filteredBookings.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="unified-dashboard">
      <div className={`sidebar ${sidebarCollapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-header">
          <h3>Vehicle Booking</h3>
          <button 
            className="sidebar-toggle"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          >
            {sidebarCollapsed ? '→' : '←'}
          </button>
        </div>
        
        <nav className="sidebar-nav">
          <button 
            className={`nav-item ${activeTab === 'book' ? 'active' : ''}`}
            onClick={() => setActiveTab('book')}
          >
            <span className="nav-icon">🚗</span>
            {!sidebarCollapsed && <span>Book Vehicle</span>}
          </button>
          
          <button 
            className={`nav-item ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            <span className="nav-icon">📋</span>
            {!sidebarCollapsed && <span>Booking History</span>}
          </button>
        </nav>
        
        <div className="sidebar-footer">
          <button className="logout-btn" onClick={logout}>
            <span className="nav-icon">🚪</span>
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>

      <div className="main-content">
        <header className="content-header">
          <h1>
            {activeTab === 'book' ? 'Book a Vehicle' : 'Booking History'}
            {userRole === 'admin' && ' - Admin View'}
          </h1>
        </header>

        <div className="content-body">
          {activeTab === 'book' && (
            <div className="booking-form-container">
              <div className="form-card">
                <form onSubmit={submitBooking} className="booking-form">
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="facultyId">Faculty ID</label>
                      <input
                        type="text"
                        id="facultyId"
                        name="facultyId"
                        value={formData.facultyId}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="facultyName">Faculty Name</label>
                      <input
                        type="text"
                        id="facultyName"
                        name="facultyName"
                        value={formData.facultyName}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="department">Department</label>
                      <select
                        id="department"
                        name="department"
                        value={formData.department}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Department</option>
                        <option value="IT">IT</option>
                        <option value="CSE">CSE</option>
                        <option value="AIML">AIML</option>
                        <option value="ECE">ECE</option>
                        <option value="EEE">EEE</option>
                        <option value="MECH">MECH</option>
                        <option value="CIVIL">CIVIL</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="purpose">Purpose</label>
                      <select
                        id="purpose"
                        name="purpose"
                        value={formData.purpose}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Purpose</option>
                        <option value="Industrial Visit">Industrial Visit</option>
                        <option value="Chief Guest">Chief Guest</option>
                        <option value="NSS">NSS</option>
                        <option value="Conference">Conference</option>
                        <option value="Workshop">Workshop</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="modeOfTransport">Mode of Transport</label>
                      <select
                        id="modeOfTransport"
                        name="modeOfTransport"
                        value={formData.modeOfTransport}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Transport</option>
                        <option value="Bus">Bus</option>
                        <option value="Car">Car</option>
                        <option value="Van">Van</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div className="form-group">
                      <label htmlFor="location">Location</label>
                      <input
                        type="text"
                        id="location"
                        name="location"
                        value={formData.location}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="startDate">Start Date</label>
                      <input
                        type="date"
                        id="startDate"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="endDate">End Date</label>
                      <input
                        type="date"
                        id="endDate"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleInputChange}
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="proof">Proof Document (PDF)</label>
                    <div className="file-upload">
                      <input
                        type="file"
                        id="proof"
                        accept=".pdf"
                        onChange={handleFileInput}
                        required
                      />
                      <span className="file-text">
                        {proof ? proof.name : 'Choose file'}
                      </span>
                    </div>
                  </div>

                  <button type="submit" className="submit-btn" disabled={loading}>
                    {loading ? 'Submitting...' : 'Submit Booking Request'}
                  </button>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'history' && (
            <div className="history-container">
              <div className="history-header">
                <div className="search-container">
                  <input
                    type="text"
                    placeholder="Search bookings..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="search-input"
                  />
                </div>
                {userRole === 'admin' && (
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
                )}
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
                        {userRole === 'admin' && <th>Actions</th>}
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
                          {userRole === 'admin' && (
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
                          )}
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
          )}
        </div>
      </div>
    </div>
  );
};

export default UnifiedDashboard;

