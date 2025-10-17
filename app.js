const express = require('express');
const mongoose = require('mongoose');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
const FacultyRecord = require('./models/FacultyRecord');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Ensure `uploads/` folder exists BEFORE file uploads
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

// ✅ Configure Multer for File Uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname);
    }
});
const upload = multer({ storage: storage });

// ✅ Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/vehicleBookingDB')
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB Connection Error:", err));

// ✅ API Route to Add a Record
app.post('/api/facultyRecords', upload.single('proof'), async (req, res) => {
    try {
        console.log("📩 Received request body:", req.body);
        console.log("📂 Received file:", req.file);

        // ❌ Check if a file was uploaded
        if (!req.file) {
            console.error("❌ File upload failed!");
            return res.status(400).json({ error: "File upload failed! Please upload a valid file." });
        }

        // ✅ Extract Data from Request Body
        const { facultyId, facultyName, departName, purpose, modeOfTransport, startDate, endDate, location } = req.body;

        // ❌ Check for missing required fields
        if (!facultyId || !facultyName || !departName || !purpose || !modeOfTransport || !startDate || !endDate || !location) {
            return res.status(400).json({ error: "Missing required fields. Please fill all fields." });
        }

        // ✅ Create a new record
        const newRecord = new FacultyRecord({
            facultyId,
            facultyName,
            departName,
            purpose,
            modeOfTransport,
            startDate: new Date(startDate),
            endDate: new Date(endDate),
            location,
            proof: req.file.filename, // ✅ Store only the filename
            status: "pending" // Default status is pending
        });

        // ✅ Save to Database
        await newRecord.save();
        console.log("✅ Record saved successfully:", newRecord);
        res.status(201).json({ message: "Record added successfully!", record: newRecord });

    } catch (error) {
        console.error("❌ Error adding record:", error);
        res.status(500).json({ error: error.message });
    }
});

// ✅ API Route to Get All Records
app.get('/api/facultyRecords', async (req, res) => {
    try {
        const records = await FacultyRecord.find();
        res.json(records);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ✅ API Route to Update Record Status
app.patch('/api/updateStatus/:id', async (req, res) => {
    try {
        const recordId = req.params.id;
        const { status } = req.body;

        if (!mongoose.Types.ObjectId.isValid(recordId)) {
            return res.status(400).json({ error: "Invalid Record ID" });
        }

        const updatedRecord = await FacultyRecord.findByIdAndUpdate(
            recordId,
            { status },
            { new: true } // Return the updated record
        );

        if (!updatedRecord) {
            return res.status(404).json({ error: "Record not found" });
        }

        console.log(`✅ Updated Record (${recordId}) Status:`, status);
        res.json({ message: "Status updated successfully!", updatedRecord });

    } catch (error) {
        console.error("❌ Error updating status:", error);
        res.status(500).json({ error: error.message });
    }
});

// ✅ Start the Server
const port = process.env.PORT || 3001;
app.listen(port, () => {
    console.log(`🚀 Server running on port ${port}`);
});
