require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const Reservation = require('./models/Reservation');

const app = express();
const PORT = process.env.PORT || 5005;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/smart_bicycle';

// Middleware
app.use(cors({
    origin: true, // Frontend URL (dynamically reflects origin)
    credentials: true
}));
app.use(express.json());
app.use(cookieParser());
app.use(session({
    secret: 'secret-key-123',
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // Set to true if using https
}));

// MongoDB Connection
mongoose.connect(MONGODB_URI)
.then(() => console.log('MongoDB successfully connected'))
.catch(err => console.error('MongoDB connection error:', err));

// Routes

// 1. Seed Database securely
app.post('/api/seed', async (req, res) => {
    try {
        await Reservation.deleteMany({}); // Clear existing

        const sampleRecords = [
            { reservationId: 'RES-001', riderId: 'R-101', riderName: 'Alice Johnson', bicycleId: 'B-01', dockLocation: 'Downtown Station', rentalDuration: 2, status: 'Open' },
            { reservationId: 'RES-002', riderId: 'R-102', riderName: 'Bob Williams', bicycleId: 'B-02', dockLocation: 'Uptown Park', rentalDuration: 4, status: 'Active' },
            { reservationId: 'RES-003', riderId: 'R-103', riderName: 'Charlie Brown', bicycleId: 'B-03', dockLocation: 'University Campus', rentalDuration: 1, status: 'Closed' }
        ];

        await Reservation.insertMany(sampleRecords);
        res.json({ message: 'Database seeded successfully with sample records.', data: sampleRecords });
    } catch (err) {
        res.status(500).json({ error: 'Server error during seeding.' });
    }
});

// 2. Validate and Search Record
app.post('/api/reservations/validate', async (req, res) => {
    try {
        const { reservationId, riderId } = req.body;
        
        if (!reservationId || !riderId) {
            return res.status(400).json({ error: 'Reservation ID and Rider ID are required.' });
        }

        const record = await Reservation.findOne({ reservationId, riderId });

        if (!record) {
            return res.status(404).json({ error: 'Record not found or invalid identifiers provided.' });
        }

        // Setup session or cookie to indicate successful validation if needed
        req.session.validatedRecord = record._id;

        res.json({ message: 'Record validated and retrieved successfully.', data: record });
    } catch (err) {
        console.error("Validation Error:", err);
        res.status(500).json({ error: 'An internal server error occurred.' });
    }
});

// 3. Update Record
app.patch('/api/reservations/:id', async (req, res) => {
    try {
        const recordId = req.params.id;
        const { dockLocation, rentalDuration } = req.body;

        const record = await Reservation.findById(recordId);

        if (!record) {
            throw new Error('RECORD_NOT_FOUND');
        }

        // Business Rule Exception Verification
        if (record.status === 'Closed') {
            throw new Error('UPDATE_NOT_PERMITTED');
        }

        // Apply updates
        if (dockLocation) record.dockLocation = dockLocation;
        if (rentalDuration) record.rentalDuration = rentalDuration;

        await record.save();

        res.json({ message: 'Record updated successfully.', data: record });
    } catch (err) {
        if (err.message === 'RECORD_NOT_FOUND') {
            return res.status(404).json({ error: 'Record not found.' });
        } else if (err.message === 'UPDATE_NOT_PERMITTED') {
            return res.status(403).json({ error: 'Update not permitted: Reservation is already closed.' });
        }
        res.status(500).json({ error: 'An internal server error occurred during update.' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
