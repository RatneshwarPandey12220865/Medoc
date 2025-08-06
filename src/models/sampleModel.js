const mongoose = require('mongoose');

const sampleSchema = new mongoose.Schema({
  hospital: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: true
  },
  agent: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Agent',
    default: null
  },
  patientName: {
    type: String,
    required: true,
    trim: true
  },
  collectionTime: {
    type: Date,
    required: true
  },
  status: {
    type: String,
    enum: ['SCHEDULED', 'COLLECTED'],
    default: 'SCHEDULED'
  },
  collectedAt: {
    type: Date
  }
});

const Sample = mongoose.model('Sample', sampleSchema);
module.exports = Sample;