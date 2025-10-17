import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './RecordList.css';

interface Record {
  _id: string;
  facultyId: string;
  facultyName: string;
  departName: string;
  purpose: string;
  status: string;
}

const RecordList: React.FC = () => {
  const [records, setRecords] = useState<Record[]>([]);
  const [userRole, setUserRole] = useState<string>('faculty');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [sortAscendingStatus, setSortAscendingStatus] = useState<boolean>(true);
  const [sortAscendingPurpose, setSortAscendingPurpose] = useState<boolean>(true);
  
  const pageOptions = [5, 10, 15];
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem('userRole') || 'faculty';
    setUserRole(role);
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      const response = await axios.get('http://localhost:3001/api/facultyRecords');
      const recordsWithStatus = response.data.map((record: any) => ({
        ...record,
        status: record.status || 'pending'
      }));
      setRecords(recordsWithStatus);
      setTotalPages(Math.ceil(recordsWithStatus.length / itemsPerPage));
    } catch (error) {
      alert("Error fetching records.");
    }
  };

  const updateStatus = async (recordId: string, newStatus: string) => {
    if (userRole !== 'admin') return;

    try {
      await axios.patch(`http://localhost:3001/api/updateStatus/${recordId}`, { status: newStatus });
      setRecords(records.map(record =>
        record._id === recordId ? { ...record, status: newStatus } : record
      ));
      sortRecordsByStatus();
      sortRecordsByPurpose();
    } catch (error) {
      alert("Error updating status.");
    }
  };

  const navigateToAddRecord = () => {
    console.log("🔄 Navigating to Add Record Page...");
    navigate('/add-record');
  };

  const updatePagination = () => {
    setTotalPages(Math.ceil(records.length / itemsPerPage));
  };

  const previousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const nextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const sortRecordsByStatus = () => {
    const order: { [key: string]: number } = { approved: 1, rejected: 2, pending: 3 };
    
    const sortedRecords = [...records].sort((a, b) => {
      const statusA = order[a.status] ?? 4;
      const statusB = order[b.status] ?? 4;
      return sortAscendingStatus ? statusA - statusB : statusB - statusA;
    });
    
    setRecords(sortedRecords);
    setSortAscendingStatus(!sortAscendingStatus);
  };

  const sortRecordsByPurpose = () => {
    const order: { [key: string]: number } = { 
      'Industrial Visit': 1, 
      'Chief Guest': 2, 
      'NSS': 3 
    };

    const sortedRecords = [...records].sort((a, b) => {
      const purposeA = order[a.purpose] ?? 4;
      const purposeB = order[b.purpose] ?? 4;
      return sortAscendingPurpose ? purposeA - purposeB : purposeB - purposeA;
    });

    setRecords(sortedRecords);
    setSortAscendingPurpose(!sortAscendingPurpose);
  };

  const toggleSortStatus = () => {
    sortRecordsByStatus();
  };

  const toggleSortPurpose = () => {
    sortRecordsByPurpose();
  };

  return (
    <div className="container">
      <div className="content">
        <h1>Booking Status</h1>

        <div className="top-bar">
          <input type="text" placeholder="Search" className="search-bar" />
          <button onClick={navigateToAddRecord} className="add-record-btn">Add Record</button>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Faculty</th>
                <th>Department</th>
                <th>Purpose</th>
                <th>Status</th>
              </tr>
            </thead>
            
            <tbody>
              {records.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage).map((record) => (
                <tr key={record._id}>
                  <td>{record.facultyId}</td>
                  <td>{record.facultyName}</td>
                  <td>{record.departName}</td>
                  <td>{record.purpose}</td>
                  <td>
                    {userRole === 'admin' ? (
                      record.status === 'pending' ? (
                        <>
                          <button onClick={() => updateStatus(record._id, 'approved')} className="accept-btn">Accept</button>
                          <button onClick={() => updateStatus(record._id, 'rejected')} className="reject-btn">Reject</button>
                        </>
                      ) : (
                        <button className={record.status === 'approved' ? 'approved-btn' : 'rejected-btn'}>
                          {record.status === 'approved' ? 'Approved' : 'Rejected'}
                        </button>
                      )
                    ) : (
                      <span className={record.status === 'pending' ? 'pending-text' : record.status === 'approved' ? 'approved-text' : 'rejected-text'}>
                        {record.status === 'pending' ? 'Pending' : record.status === 'approved' ? 'Approved' : 'Rejected'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="pagination">
          <div className="pagination-controls">
            <label htmlFor="itemsPerPage">Items per page:</label>
            <select id="itemsPerPage" value={itemsPerPage} onChange={(e) => {setItemsPerPage(Number(e.target.value)); updatePagination();}}>
              {pageOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>

          <div className="pagination-info">
            <button onClick={previousPage} disabled={currentPage === 1} className="pagination-btn">❮</button>
            <span className="page-number">{currentPage} of {totalPages} pages</span>
            <button onClick={nextPage} disabled={currentPage >= totalPages} className="pagination-btn">❯</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RecordList;
