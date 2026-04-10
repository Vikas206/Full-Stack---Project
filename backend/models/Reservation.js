const mongoose = require('mongoose');

const reservationSchema = new mongoose.Schema({
  reservationId: {
    type: String,
    required: true,
    unique: true
  },
  riderId: {
    type: String,
    required: true
  },
  riderName: {
    type: String,
    required: true
  },
  bicycleId: {
    type: String,
    required: true
  },
  dockLocation: {
    type: String,
    required: true
  },
  rentalDuration: {
    type: Number, // in hours
    required: true
  },
  reservationDate: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['Open', 'Active', 'Closed'],
    default: 'Open'
  }
}, { timestamps: true });

module.exports = mongoose.model('Reservation', reservationSchema);
