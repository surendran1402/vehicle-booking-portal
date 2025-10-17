const mongoose = require('mongoose');

const FacultyRecordSchema = new mongoose.Schema({
    facultyId: { type: String, required: true },
    facultyName: { type: String, required: true },
    departName: { type: String, required: true },
    purpose: { type: String, required: true },
    modeOfTransport: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    location: { type: String, required: true },
    proof: { type: String, required: true },
    status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' }
});

module.exports = mongoose.model('FacultyRecord', FacultyRecordSchema);
