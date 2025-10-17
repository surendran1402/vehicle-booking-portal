import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import './AddRecord.css';

const AddRecord: React.FC = () => {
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
  const navigate = useNavigate();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileInput = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];

    if (!file) {
      alert("❌ No file selected!");
      return;
    }

    if (file.type !== "application/pdf") {
      alert("❌ Only PDF files are allowed!");
      return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
      alert("❌ File size must be under 5MB!");
      return;
    }

    setProof(file);
  };

  const submitRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    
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

    console.log("📤 Raw FormData Object:", submitData);
    submitData.forEach((value, key) => {
      console.log(`📤 ${key}:`, value);
    });

    try {
      const response = await axios.post('http://localhost:3001/api/facultyRecords', submitData);
      console.log("✅ Record added successfully:", response.data);
      alert("✅ Record added successfully!");
      navigate('/record-list');
    } catch (error) {
      console.error("❌ Error adding record:", error);
      alert("❌ Error adding record. Check console for details.");
    }
  };

  return (
    <div className="add-record-container">
      <div className="add-record-content">
        <h1>BOOK VEHICLE</h1>
        
        <form onSubmit={submitRecord} className="record-form">
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="facultyId">Faculty ID:</label>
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
              <label htmlFor="facultyName">Faculty Name:</label>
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
              <label htmlFor="department">Department:</label>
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
              <label htmlFor="purpose">Purpose:</label>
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
              <label htmlFor="modeOfTransport">Mode of Transport:</label>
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
                <option value="Train">Train</option>
                <option value="Flight">Flight</option>
                <option value="Other">Other</option>
              </select>
            </div>
            
            <div className="form-group">
              <label htmlFor="location">Location:</label>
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
              <label htmlFor="startDate">Start Date:</label>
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
              <label htmlFor="endDate">End Date:</label>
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
            <label htmlFor="proof">PDF Upload:</label>
            <div className="file-upload">
              <input
                type="file"
                id="proof"
                accept=".pdf"
                onChange={handleFileInput}
                required
              />
              <span className="file-text">No file chosen</span>
            </div>
            {proof && (
              <p className="file-info">Selected: {proof.name}</p>
            )}
          </div>

          <div className="form-actions">
            <button type="submit" className="submit-btn">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRecord;
