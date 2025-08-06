const Sample = require('../models/sampleModel');
const Hospital = require('../models/hospitalModel');

const addSample = async (req, res) => {
  try {
    const { hospitalId, patientName, collectionTime } = req.body;
    if (!hospitalId || !patientName || !collectionTime) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({ error: 'Hospital not found.' });
    }
    const sample = new Sample({
      hospital: hospitalId,
      patientName,
      collectionTime
    });
    await sample.save();
    res.status(201).json({ message: 'Sample added.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

const markCollected = async (req, res) => {
  try {
    const { id } = req.params;
    const sample = await Sample.findById(id);
    if (!sample) {
      return res.status(404).json({ error: 'Sample not found.' });
    }
    sample.status = 'COLLECTED';
    sample.collectedAt = new Date();
    await sample.save();
    res.json({ message: 'Sample marked as collected.' });
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

const getAgentSamples = async (req, res) => {
  try {
    const agentId = req.agent._id;
    const samples = await Sample.find({ agent: agentId });
    res.json(samples);
  } catch (err) {
    res.status(500).json({ error: 'Server error.' });
  }
};

module.exports = { addSample, markCollected, getAgentSamples };